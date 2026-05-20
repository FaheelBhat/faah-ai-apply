import { detectFields } from './fieldDetector.js';
import { fillField, getProfileValue } from './fieldFiller.js';
import { detectQuestions } from './questionDetector.js';
import { extractJobDescription } from './jobExtractor.js';
import { initSidebar } from './sidebar.js';

let isProcessing = false;

// Initialize AI sidebar
try { initSidebar(); } catch (e) { console.warn('[Faah AI] Sidebar init failed:', e); }

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'FILL_FORM') {
    handleFillForm().then(sendResponse);
    return true;
  }

  if (message.action === 'GENERATE_AI_ANSWERS') {
    handleGenerateAI().then(sendResponse);
    return true;
  }

  if (message.action === 'SMART_FILL') {
    handleSmartFill().then(sendResponse);
    return true;
  }

  if (message.action === 'PING') {
    sendResponse({ alive: true });
    return true;
  }
});

function scrollToElement(element) {
  element.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function isDropdownField(element) {
  if (element.tagName === 'SELECT') return true;
  if (element.getAttribute('role') === 'combobox') return true;
  if (element.getAttribute('aria-autocomplete')) return true;
  if (element.getAttribute('aria-haspopup')) return true;
  let parent = element.parentElement;
  for (let i = 0; i < 4; i++) {
    if (!parent) break;
    const cls = (parent.className || '').toString().toLowerCase();
    if (cls.includes('select') || cls.includes('dropdown') || cls.includes('combobox') || cls.includes('__control') || cls.includes('react-select')) {
      return true;
    }
    parent = parent.parentElement;
  }
  return false;
}

async function scrollAndCollectFields() {
  // Collect all fields found across scrolling passes
  const allFields = [];
  const seenElements = new Set();

  // First: detect what's already in the DOM (including off-screen)
  const initialFields = detectFields();
  for (const f of initialFields) {
    if (!seenElements.has(f.element)) {
      seenElements.add(f.element);
      allFields.push(f);
    }
  }

  // Scroll down the page in chunks to trigger lazy-loaded sections
  const scrollHeight = document.documentElement.scrollHeight;
  const viewportHeight = window.innerHeight;
  const scrollStep = viewportHeight * 0.7;
  let currentScroll = 0;

  while (currentScroll < scrollHeight) {
    currentScroll += scrollStep;
    window.scrollTo({ top: currentScroll, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 300));

    // Re-detect after scroll (catches lazy-rendered fields)
    const newFields = detectFields();
    for (const f of newFields) {
      if (!seenElements.has(f.element)) {
        seenElements.add(f.element);
        allFields.push(f);
      }
    }

    // Stop if we've reached the bottom
    if (currentScroll >= document.documentElement.scrollHeight - viewportHeight) break;
  }

  // Scroll back to top
  window.scrollTo({ top: 0, behavior: 'instant' });
  await new Promise((r) => setTimeout(r, 200));

  return allFields;
}

async function handleFillForm() {
  if (isProcessing) {
    return { success: false, error: 'Already processing' };
  }

  isProcessing = true;

  try {
    const result = await chrome.storage.local.get(['faah_profile', 'faah_settings']);
    const profile = result.faah_profile;
    const settings = result.faah_settings || { humanLikeTyping: true, autofillDelay: 100 };

    if (!profile || !profile.fullName) {
      return { success: false, error: 'Profile not configured. Open settings to set up.' };
    }

    // Scroll through page and collect all fields
    const allFields = await scrollAndCollectFields();

    if (allFields.length === 0) {
      return { success: false, error: 'No fillable fields detected on this page.' };
    }

    let filledCount = 0;

    for (const field of allFields) {
      const value = getProfileValue(field.fieldType, profile);
      if (value) {
        // Scroll field into view before filling
        scrollToElement(field.element);
        await new Promise((r) => setTimeout(r, 200));

        const filled = await fillField(field.element, value, settings);
        if (filled) {
          filledCount++;
          highlightField(field.element);
          // Longer delay for dropdown fields so they close before next fill
          const fieldDelay = isDropdownField(field.element) ? 300 : (settings.autofillDelay || 100);
          await new Promise((r) => setTimeout(r, fieldDelay));
        }
      }
    }

    // Scroll back to top when done
    window.scrollTo({ top: 0, behavior: 'smooth' });

    return { success: true, filledCount, totalDetected: allFields.length };
  } catch (error) {
    return { success: false, error: error.message };
  } finally {
    isProcessing = false;
  }
}

async function handleGenerateAI() {
  if (isProcessing) {
    return { success: false, error: 'Already processing' };
  }

  isProcessing = true;

  try {
    const result = await chrome.storage.local.get([
      'faah_profile',
      'faah_resume_text',
      'faah_api_key',
      'faah_settings',
      'faah_token_usage',
    ]);

    const profile = result.faah_profile;
    const resumeText = result.faah_resume_text || '';
    const apiKey = result.faah_api_key;
    const settings = result.faah_settings || {};
    const usage = result.faah_token_usage || { totalPrompt: 0, totalCompletion: 0 };
    const tokenLimit = settings.tokenLimit || 100000;

    if (!profile || !profile.fullName) {
      return { success: false, error: 'Profile not configured.' };
    }

    if (!apiKey) {
      return { success: false, error: 'API key not configured. Add it in settings.' };
    }

    if (!settings.enableAI && settings.enableAI !== undefined) {
      return { success: false, error: 'AI answers disabled in settings.' };
    }

    // Token limit enforcement
    const currentTokens = (usage.totalPrompt || 0) + (usage.totalCompletion || 0);
    if (currentTokens >= tokenLimit) {
      return { success: false, error: `Token limit reached (${currentTokens.toLocaleString()}/${tokenLimit.toLocaleString()}). Reset in settings.` };
    }

    const questions = detectQuestions();

    if (questions.length === 0) {
      return { success: false, error: 'No open-ended questions detected on this page.' };
    }

    const jobDescription = extractJobDescription();
    let answeredCount = 0;

    for (const q of questions) {
      try {
        const response = await chrome.runtime.sendMessage({
          action: 'GENERATE_AI_ANSWER',
          data: {
            question: q.question,
            profile,
            resumeText,
            jobDescription,
            apiKey,
          },
        });

        if (response?.answer) {
          await fillField(q.element, response.answer, settings);
          highlightField(q.element, 'ai');
          answeredCount++;
          await new Promise((r) => setTimeout(r, 300));
        }
      } catch (err) {
        console.warn('[Faah AI] Failed to generate answer for:', q.question, err);
      }
    }

    return { success: true, answeredCount, totalQuestions: questions.length };
  } catch (error) {
    return { success: false, error: error.message };
  } finally {
    isProcessing = false;
  }
}

async function handleSmartFill() {
  const fillResult = await handleFillForm();
  const aiResult = await handleGenerateAI();

  const filledCount = fillResult.filledCount || 0;
  const answeredCount = aiResult.answeredCount || 0;
  const totalDone = filledCount + answeredCount;

  if (totalDone === 0) {
    const error = fillResult.error || aiResult.error || 'No fields or questions found on this page.';
    return { success: false, error };
  }

  return {
    success: true,
    filledCount,
    answeredCount,
    totalDetected: fillResult.totalDetected || 0,
  };
}

function highlightField(element, type = 'profile') {
  const color = type === 'ai' ? '#10b981' : '#6366f1';
  const originalOutline = element.style.outline;
  const originalTransition = element.style.transition;

  element.style.transition = 'outline 0.3s ease';
  element.style.outline = `2px solid ${color}`;

  setTimeout(() => {
    element.style.outline = originalOutline;
    element.style.transition = originalTransition;
  }, 2000);
}
