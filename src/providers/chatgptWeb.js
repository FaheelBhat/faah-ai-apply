// ChatGPT Web (chatgpt.com) - Browser session provider config

export const CHATGPT_CONFIG = {
  name: 'chatgpt',
  label: 'ChatGPT',
  urlPatterns: ['https://chatgpt.com/*', 'https://chat.openai.com/*'],
  selectors: {
    input: [
      '#prompt-textarea',
      'div#prompt-textarea[contenteditable="true"]',
      'textarea[placeholder*="Message"]',
      'div[contenteditable="true"][data-placeholder]',
      'div[id="prompt-textarea"]',
      'div[contenteditable="true"].ProseMirror',
    ],
    send: [
      'button[data-testid="send-button"]',
      'button[aria-label="Send prompt"]',
      'button[aria-label*="Send"]',
      'form button[type="submit"]',
      'button.btn-send',
    ],
    response: [
      '[data-message-author-role="assistant"] .markdown',
      '[data-message-author-role="assistant"]',
      '.agent-turn .markdown',
      '.message-content .markdown',
      '.prose',
    ],
    thinking: [
      '.result-thinking',
      '.text-token-text-primary .animate-spin',
      '[class*="streaming"]',
      '[class*="typing"]',
      '.progress-bar',
    ],
    newChat: [
      'a[href="/"]',
      'nav a[href="/"]',
      'button[aria-label*="New chat"]',
    ],
  },
  inputMethod: 'contenteditable',
  responseTimeout: 120000,
  pollInterval: 500,
  strengths: ['coding', 'technical', 'analysis'],
};
