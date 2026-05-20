import { callAI, extractProfileFromResume } from '../ai/gemini.js';
import { buildQuestionPrompt, buildCoverLetterPrompt, buildSummaryPrompt } from '../ai/prompts.js';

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
    chrome.storage.local.get(['faah_api_key', 'faah_profile'], (result) => {
      sendResponse({
        hasApiKey: !!result.faah_api_key,
        hasProfile: !!result.faah_profile?.fullName,
      });
    });
    return true;
  }
});

async function handleGenerateAnswer(data) {
  const { question, profile, resumeText, jobDescription, apiKey } = data;
  const prompt = buildQuestionPrompt(question, profile, resumeText, jobDescription);
  return await callAI(prompt, apiKey);
}

async function handleCoverLetter(data) {
  const { profile, resumeText, jobDescription, apiKey } = data;
  const prompt = buildCoverLetterPrompt(profile, resumeText, jobDescription);
  return await callAI(prompt, apiKey);
}

async function handleSummary(data) {
  const { profile, resumeText, jobDescription, apiKey } = data;
  const prompt = buildSummaryPrompt(profile, resumeText, jobDescription);
  return await callAI(prompt, apiKey);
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
