// Browser Session AI Handler
// Uses chrome.tabs + chrome.scripting to interact with AI websites via logged-in sessions

import { GEMINI_CONFIG } from './geminiWeb.js';
import { CHATGPT_CONFIG } from './chatgptWeb.js';
import { CLAUDE_CONFIG } from './claudeWeb.js';
import { PERPLEXITY_CONFIG } from './perplexityWeb.js';

const ALL_CONFIGS = {
  gemini: GEMINI_CONFIG,
  chatgpt: CHATGPT_CONFIG,
  claude: CLAUDE_CONFIG,
  perplexity: PERPLEXITY_CONFIG,
};

// Find an open tab for the given AI provider
export async function findAITab(provider) {
  const config = ALL_CONFIGS[provider];
  if (!config) return null;

  for (const pattern of config.urlPatterns) {
    try {
      const tabs = await chrome.tabs.query({ url: pattern });
      if (tabs.length > 0) {
        return tabs.sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0))[0];
      }
    } catch { /* pattern might be invalid */ }
  }
  return null;
}

// Find any available AI tab (used by Auto mode)
export async function findAnyAITab() {
  const order = ['gemini', 'chatgpt', 'claude', 'perplexity'];
  for (const provider of order) {
    const tab = await findAITab(provider);
    if (tab) return { tab, provider };
  }
  return null;
}

// Get list of available (open) AI tabs
export async function getAvailableProviders() {
  const available = [];
  for (const [name, config] of Object.entries(ALL_CONFIGS)) {
    const tab = await findAITab(name);
    if (tab) available.push({ name, label: config.label, tabId: tab.id });
  }
  return available;
}

// Send prompt to an AI tab and wait for response
export async function sendToBrowserAI(provider, prompt) {
  const tab = await findAITab(provider);
  if (!tab) {
    throw new Error(
      `No ${ALL_CONFIGS[provider]?.label || provider} tab found. Open it in a browser tab and log in first.`
    );
  }

  const config = ALL_CONFIGS[provider];

  // Inject the handler function into the AI tab
  let results;
  try {
    results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: injectedBrowserSessionHandler,
      args: [
        {
          selectors: config.selectors,
          inputMethod: config.inputMethod,
          responseTimeout: config.responseTimeout,
          pollInterval: config.pollInterval,
        },
        prompt,
      ],
    });
  } catch (execErr) {
    throw new Error(
      `Cannot inject into ${config.label} tab (${tab.url?.substring(0, 50)}). ` +
      `Make sure the AI chat page is fully loaded and not a restricted page. Error: ${execErr.message}`
    );
  }

  const result = results?.[0]?.result;
  if (!result) {
    throw new Error(
      `No response from ${config.label} tab. Make sure the AI chat is open and the page is fully loaded.`
    );
  }
  if (result.error) throw new Error(result.error);

  return { answer: result.response };
}

// ======================================================================
// This function is SERIALIZED and injected into the AI tab.
// It MUST be fully self-contained — no imports, no external references.
// ======================================================================
async function injectedBrowserSessionHandler(config, prompt) {
  try {
    const { selectors, inputMethod, responseTimeout = 60000, pollInterval = 500 } = config;

    // --- Helper: find first matching element from selector list ---
    function findEl(selectorList) {
      for (const sel of selectorList) {
        try {
          const el = document.querySelector(sel);
          if (el && el.offsetHeight > 0) return el;
        } catch { /* invalid selector */ }
      }
      // Fallback: try even hidden ones
      for (const sel of selectorList) {
        try {
          const el = document.querySelector(sel);
          if (el) return el;
        } catch { /* skip */ }
      }
      return null;
    }

    // --- Helper: find ALL matching elements (for responses) ---
    function findAllEls(selectorList) {
      const results = [];
      for (const sel of selectorList) {
        try {
          const els = document.querySelectorAll(sel);
          if (els.length > 0) {
            results.push(...Array.from(els));
            break;
          }
        } catch { /* skip */ }
      }
      return results;
    }

    // --- Helper: delay ---
    function delay(ms) {
      return new Promise((r) => setTimeout(r, ms));
    }

    // --- Step 1: Count existing response messages ---
    const existingResponses = findAllEls(selectors.response);
    const existingCount = existingResponses.length;

    // --- Step 2: Find and focus the input ---
    const input = findEl(selectors.input);
    if (!input) {
      return { error: 'AI chat input not found. Make sure the AI chat page is open and visible.' };
    }

    // Scroll input into view and focus
    input.scrollIntoView({ behavior: 'instant', block: 'center' });
    input.focus();
    await delay(200);

    // --- Step 3: Clear existing text and type the prompt ---
    if (inputMethod === 'contenteditable') {
      // For contenteditable divs (Gemini, ChatGPT, Claude)
      input.innerHTML = '';
      input.focus();
      await delay(50);

      // Use insertText command for React-based editors
      document.execCommand('selectAll', false, null);
      document.execCommand('delete', false, null);
      await delay(50);

      // Insert text using execCommand (triggers React state updates)
      document.execCommand('insertText', false, prompt);
      await delay(100);

      // Also dispatch events
      input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    } else {
      // For textarea inputs (Perplexity)
      const nativeSetter = Object.getOwnPropertyDescriptor(
        window.HTMLTextAreaElement.prototype, 'value'
      )?.set;
      if (nativeSetter) {
        nativeSetter.call(input, prompt);
      } else {
        input.value = prompt;
      }
      input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    }

    await delay(300);

    // --- Step 4: Click send button ---
    const sendBtn = findEl(selectors.send);
    if (sendBtn) {
      sendBtn.click();
      sendBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    } else {
      // Fallback: press Enter
      const enterEvent = new KeyboardEvent('keydown', {
        key: 'Enter',
        code: 'Enter',
        keyCode: 13,
        which: 13,
        bubbles: true,
        cancelable: true,
      });
      input.dispatchEvent(enterEvent);
    }

    await delay(1000);

    // --- Step 5: Wait for new response using polling + MutationObserver ---
    const startTime = Date.now();

    const response = await new Promise((resolve, reject) => {
      let lastText = '';
      let stableCount = 0;
      const STABLE_THRESHOLD = 3; // Response must be stable for 3 polls

      const checkResponse = () => {
        if (Date.now() - startTime > responseTimeout) {
          resolve(lastText || null);
          return true;
        }

        const allResponses = findAllEls(selectors.response);
        // Look for new response (appeared after we sent)
        if (allResponses.length > existingCount) {
          const newResponse = allResponses[allResponses.length - 1];
          const text = (newResponse.innerText || newResponse.textContent || '').trim();

          if (text && text.length > 0) {
            // Check if response is still streaming
            const isThinking = selectors.thinking.some((sel) => {
              try { return document.querySelector(sel) !== null; } catch { return false; }
            });

            if (text === lastText) {
              stableCount++;
            } else {
              stableCount = 0;
              lastText = text;
            }

            // Response is complete when stable and not thinking
            if (!isThinking && stableCount >= STABLE_THRESHOLD && text.length > 5) {
              resolve(text);
              return true;
            }
          }
        }

        return false;
      };

      // Poll for response
      const interval = setInterval(() => {
        if (checkResponse()) {
          clearInterval(interval);
        }
      }, pollInterval);

      // Safety timeout
      setTimeout(() => {
        clearInterval(interval);
        resolve(lastText || null);
      }, responseTimeout);
    });

    if (!response) {
      return { error: 'No response received from AI. The page may need to be refreshed.' };
    }

    return { response };
  } catch (err) {
    return { error: `Browser session error: ${err.message}` };
  }
}

export { ALL_CONFIGS };
