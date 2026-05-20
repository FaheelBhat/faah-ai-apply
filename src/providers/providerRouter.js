// Provider Router — routes AI requests based on mode, provider, and task type
// Supports both API mode and Browser Session mode

import { callAI } from '../ai/gemini.js';
import { sendToBrowserAI, findAnyAITab, findAITab, getAvailableProviders } from './browserSession.js';

// Smart routing: map task types to best providers
const TASK_ROUTING = {
  'job-application': ['gemini', 'chatgpt', 'claude'],
  'coding': ['chatgpt', 'claude', 'gemini'],
  'research': ['perplexity', 'gemini', 'chatgpt'],
  'reasoning': ['claude', 'chatgpt', 'gemini'],
  'writing': ['claude', 'gemini', 'chatgpt'],
  'cover-letter': ['gemini', 'claude', 'chatgpt'],
  'summarize': ['gemini', 'chatgpt', 'claude'],
  'rewrite': ['claude', 'chatgpt', 'gemini'],
  'general': ['gemini', 'chatgpt', 'claude', 'perplexity'],
};

// Detect task type from prompt content
function detectTaskType(prompt) {
  const lower = (prompt || '').toLowerCase();

  if (lower.includes('cover letter') || lower.includes('application letter')) return 'cover-letter';
  if (lower.includes('job') || lower.includes('application') || lower.includes('hiring') || lower.includes('resume')) return 'job-application';
  if (lower.includes('code') || lower.includes('function') || lower.includes('algorithm') || lower.includes('debug') || lower.includes('programming')) return 'coding';
  if (lower.includes('research') || lower.includes('find') || lower.includes('search') || lower.includes('latest')) return 'research';
  if (lower.includes('analyze') || lower.includes('reason') || lower.includes('why') || lower.includes('explain')) return 'reasoning';
  if (lower.includes('summarize') || lower.includes('summary') || lower.includes('tldr')) return 'summarize';
  if (lower.includes('rewrite') || lower.includes('rephrase') || lower.includes('improve')) return 'rewrite';
  if (lower.includes('write') || lower.includes('draft') || lower.includes('compose')) return 'writing';

  return 'general';
}

// Find best available provider for a task type
async function findBestProvider(taskType) {
  const preferredOrder = TASK_ROUTING[taskType] || TASK_ROUTING['general'];

  for (const provider of preferredOrder) {
    const tab = await findAITab(provider);
    if (tab) return provider;
  }

  // Fallback: any available tab
  const any = await findAnyAITab();
  return any?.provider || null;
}

// Main routing function
export async function routeAIRequest(prompt, settings, apiKey) {
  const aiMode = settings?.aiMode || 'api';
  const aiProvider = settings?.aiProvider || 'auto';

  // --- API MODE (existing behavior) ---
  if (aiMode === 'api') {
    if (!apiKey) {
      throw new Error('No API key configured. Go to extension Settings and add your Groq or Gemini API key, or switch to Browser Session mode.');
    }
    return await callAI(prompt, apiKey);
  }

  // --- BROWSER SESSION MODE ---
  if (aiMode === 'browser') {
    let provider = aiProvider;

    // Auto: smart route based on task type
    if (provider === 'auto') {
      const taskType = detectTaskType(prompt);
      provider = await findBestProvider(taskType);

      if (!provider) {
        // Fallback to API if key available
        if (apiKey) {
          console.log('[Faah AI] No AI tab found, falling back to API mode.');
          return await callAI(prompt, apiKey);
        }
        throw new Error(
          'No AI tab found. Open Gemini, ChatGPT, Claude, or Perplexity in a browser tab and log in.'
        );
      }
    } else {
      // Specific provider requested — verify it's available
      const tab = await findAITab(provider);
      if (!tab) {
        // Fallback to API if key available
        if (apiKey) {
          console.log(`[Faah AI] No ${provider} tab found, falling back to API mode.`);
          return await callAI(prompt, apiKey);
        }
        throw new Error(
          `No ${provider} tab found. Open it in a browser tab and log in first.`
        );
      }
    }

    try {
      return await sendToBrowserAI(provider, prompt);
    } catch (browserErr) {
      // If browser session fails and API key is available, fallback
      if (apiKey) {
        console.warn('[Faah AI] Browser session failed, falling back to API:', browserErr.message);
        return await callAI(prompt, apiKey);
      }
      throw browserErr;
    }
  }

  // Fallback to API
  if (!apiKey) {
    throw new Error('No API key configured and no AI mode set. Configure settings in the extension options.');
  }
  return await callAI(prompt, apiKey);
}

export { detectTaskType, findBestProvider, getAvailableProviders };
