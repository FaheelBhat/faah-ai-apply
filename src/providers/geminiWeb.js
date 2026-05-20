// Gemini Web (gemini.google.com) - Browser session provider config

export const GEMINI_CONFIG = {
  name: 'gemini',
  label: 'Gemini',
  urlPatterns: ['https://gemini.google.com/*'],
  selectors: {
    // Multiple fallback selectors for resilience against UI changes
    input: [
      '.ql-editor[contenteditable="true"]',
      'div[contenteditable="true"].input-area',
      '[data-placeholder*="Enter a prompt"]',
      'div.text-input-field[contenteditable="true"]',
      'div[role="textbox"][contenteditable="true"]',
      'rich-textarea div[contenteditable="true"]',
      'div[contenteditable="true"]',
    ],
    send: [
      'button[aria-label*="Send"]',
      'button[aria-label*="send"]',
      'button[data-at="send"]',
      'button.send-button',
      '.send-button-container button',
      'button[mattooltip*="Send"]',
    ],
    response: [
      '.response-container .markdown',
      '.model-response-text .markdown',
      'message-content .markdown',
      '.conversation-container .model-response-text',
      '.response-container-content',
      '.message-content',
    ],
    thinking: [
      '.loading-indicator',
      '.thinking-indicator',
      '.response-loading',
      '[class*="loading"]',
      '[class*="thinking"]',
    ],
    newChat: [
      'a[href="/app"]',
      'button[aria-label*="New chat"]',
      '[data-test-id="new-chat"]',
    ],
  },
  // How to set content in the input
  inputMethod: 'contenteditable', // 'textarea' | 'contenteditable'
  // Max wait for response in ms
  responseTimeout: 60000,
  // Polling interval for response check
  pollInterval: 500,
  // Best for these task types (used by smart routing)
  strengths: ['job-application', 'general', 'writing'],
};
