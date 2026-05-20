import { callAI, extractProfileFromResume } from '../ai/gemini.js';
import { buildQuestionPrompt, buildCoverLetterPrompt, buildSummaryPrompt } from '../ai/prompts.js';
import { routeAIRequest, getAvailableProviders } from '../providers/providerRouter.js';

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'GENERATE_AI_ANSWER') {
    handleGenerateAnswer(message.data).then(sendResponse).catch((err) => {
      sendResponse({ error: err.message });
    });
    return true;
  }

  if (message.action === 'GENERATE_COVER_LETTER') {
    handleCoverLetter(message.data).then(sendResponse).catch((err) => {
      sendResponse({ error: err.message });
    });
    return true;
  }

  if (message.action === 'GENERATE_SUMMARY') {
    handleSummary(message.data).then(sendResponse).catch((err) => {
      sendResponse({ error: err.message });
    });
    return true;
  }

  if (message.action === 'EXTRACT_PROFILE_FROM_RESUME') {
    extractProfileFromResume(message.data.resumeText, message.data.apiKey)
      .then(sendResponse)
      .catch((err) => sendResponse({ error: err.message }));
    return true;
  }

  if (message.action === 'GET_TOKEN_USAGE') {
    chrome.storage.local.get(['faah_token_usage'], (result) => {
      sendResponse(result.faah_token_usage || { totalPrompt: 0, totalCompletion: 0, totalCalls: 0, history: [] });
    });
    return true;
  }

  if (message.action === 'RESET_TOKEN_USAGE') {
    chrome.storage.local.set({ faah_token_usage: { totalPrompt: 0, totalCompletion: 0, totalCalls: 0, history: [] } }, () => {
      sendResponse({ success: true });
    });
    return true;
  }

  if (message.action === 'GET_API_STATUS') {
    chrome.storage.local.get(['faah_api_key', 'faah_profile', 'faah_settings'], (result) => {
      sendResponse({
        hasApiKey: !!result.faah_api_key,
        hasProfile: !!result.faah_profile?.fullName,
        aiMode: result.faah_settings?.aiMode || 'api',
      });
    });
    return true;
  }

  // Sidebar AI request — generic prompt routing
  if (message.action === 'SIDEBAR_AI_REQUEST') {
    handleSidebarAIRequest(message.data).then(sendResponse).catch((err) => {
      sendResponse({ error: err.message });
    });
    return true;
  }

  // Get available browser session providers
  if (message.action === 'GET_AI_PROVIDERS') {
    getAvailableProviders().then(sendResponse).catch(() => sendResponse([]));
    return true;
  }
});

async function getSettingsAndKey() {
  const result = await chrome.storage.local.get(['faah_settings', 'faah_api_key']);
  return {
    settings: result.faah_settings || {},
    apiKey: result.faah_api_key || '',
  };
}

async function handleGenerateAnswer(data) {
  const { question, profile, resumeText, jobDescription, apiKey } = data;
  const prompt = buildQuestionPrompt(question, profile, resumeText, jobDescription);
  const { settings } = await getSettingsAndKey();
  return await routeAIRequest(prompt, settings, apiKey);
}

async function handleCoverLetter(data) {
  const { profile, resumeText, jobDescription, apiKey } = data;
  const prompt = buildCoverLetterPrompt(profile, resumeText, jobDescription);
  const { settings } = await getSettingsAndKey();
  return await routeAIRequest(prompt, settings, apiKey);
}

async function handleSummary(data) {
  const { profile, resumeText, jobDescription, apiKey } = data;
  const prompt = buildSummaryPrompt(profile, resumeText, jobDescription);
  const { settings } = await getSettingsAndKey();
  return await routeAIRequest(prompt, settings, apiKey);
}

async function handleSidebarAIRequest(data) {
  const { prompt, apiKey: overrideKey } = data;
  if (!prompt) throw new Error('No prompt provided.');
  const { settings, apiKey } = await getSettingsAndKey();
  return await routeAIRequest(prompt, settings, overrideKey || apiKey);
}

chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    chrome.storage.local.set({
      faah_api_key: '',
      faah_settings: {
        autofillDelay: 100,
        enableAI: true,
        humanLikeTyping: true,
        tokenLimit: 100000,
        aiMode: 'api',
        aiProvider: 'auto',
      },
    });
  }
});

// Keyboard shortcut handler
chrome.commands.onCommand.addListener(async (command) => {
  if (command === 'smart-fill') {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab) return;

      // Ensure content script is loaded
      try {
        await chrome.tabs.sendMessage(tab.id, { action: 'PING' });
      } catch {
        await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          files: ['content.js'],
        });
        await new Promise((r) => setTimeout(r, 200));
      }

      await chrome.tabs.sendMessage(tab.id, { action: 'SMART_FILL' });
    } catch (err) {
      console.warn('[Faah AI] Keyboard shortcut failed:', err);
    }
  }
});
