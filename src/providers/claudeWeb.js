// Claude Web (claude.ai) - Browser session provider config

export const CLAUDE_CONFIG = {
  name: 'claude',
  label: 'Claude',
  urlPatterns: ['https://claude.ai/*'],
  selectors: {
    input: [
      'div[contenteditable="true"].ProseMirror',
      'div[contenteditable="true"][data-placeholder]',
      'fieldset div[contenteditable="true"]',
      'div[contenteditable="true"]',
      'div[role="textbox"]',
    ],
    send: [
      'button[aria-label="Send Message"]',
      'button[aria-label*="Send"]',
      'button[type="submit"]',
      'fieldset button:last-child',
      'button[class*="send"]',
    ],
    response: [
      '[data-is-streaming] .font-claude-message',
      '.font-claude-message',
      '[class*="assistant-message"]',
      '[class*="response"] .prose',
      '.prose',
    ],
    thinking: [
      '[data-is-streaming="true"]',
      '[class*="streaming"]',
      '[class*="loading"]',
      '.animate-pulse',
    ],
    newChat: [
      'a[href="/new"]',
      'button[aria-label*="New"]',
    ],
  },
  inputMethod: 'contenteditable',
  responseTimeout: 120000,
  pollInterval: 500,
  strengths: ['reasoning', 'writing', 'analysis', 'long-form'],
};
