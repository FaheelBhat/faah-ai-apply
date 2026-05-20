// Perplexity Web (perplexity.ai) - Browser session provider config

export const PERPLEXITY_CONFIG = {
  name: 'perplexity',
  label: 'Perplexity',
  urlPatterns: ['https://www.perplexity.ai/*', 'https://perplexity.ai/*'],
  selectors: {
    input: [
      'textarea[placeholder*="Ask"]',
      'textarea[placeholder*="ask"]',
      'textarea[autofocus]',
      'div[contenteditable="true"][role="textbox"]',
      'textarea.overflow-auto',
      'textarea',
    ],
    send: [
      'button[aria-label="Submit"]',
      'button[aria-label*="Send"]',
      'button[type="submit"]',
      'button[class*="submit"]',
      'button svg[class*="arrow"]',
    ],
    response: [
      '.prose.dark\\:prose-invert',
      '[class*="answer"] .prose',
      '.markdown-content',
      '[class*="response"] .prose',
      '.prose',
    ],
    thinking: [
      '[class*="searching"]',
      '[class*="loading"]',
      '.animate-pulse',
      '[class*="progress"]',
    ],
    newChat: [
      'a[href="/"]',
      'a[href="/search"]',
      'button[aria-label*="New"]',
    ],
  },
  inputMethod: 'textarea',
  responseTimeout: 60000,
  pollInterval: 500,
  strengths: ['research', 'factual', 'current-events'],
};
