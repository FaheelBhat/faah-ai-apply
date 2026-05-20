const QUESTION_PATTERNS = [
  'tell me about yourself',
  'tell us about yourself',
  'about yourself',
  'describe yourself',
  'introduce yourself',
  'why do you want this role',
  'why do you want this job',
  'why do you want to work',
  'why are you interested',
  'why this company',
  'why this role',
  'why should we hire you',
  'what makes you a good fit',
  'what makes you the right candidate',
  'cover letter',
  'motivation letter',
  'letter of motivation',
  'career goals',
  'career objectives',
  'professional goals',
  'strengths and weaknesses',
  'your strengths',
  'your weaknesses',
  'greatest strength',
  'greatest weakness',
  'what are your strengths',
  'salary expectations',
  'expected salary',
  'desired compensation',
  'notice period',
  'availability',
  'when can you start',
  'earliest start date',
  'why are you leaving',
  'reason for leaving',
  'additional information',
  'anything else',
  'is there anything else',
  'what motivates you',
  'where do you see yourself',
  'five years',
  'professional summary',
  'summary',
  'bio',
  'about me',
  'personal statement',
  'work authorization',
  'authorized to work',
  'visa sponsorship',
  'relevant experience',
  'describe your experience',
  'what interests you about',
  'how did you hear about',
  'what do you know about',
];

function normalize(text) {
  return (text || '').toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
}

function getQuestionContext(element) {
  const texts = [];

  const label = element.closest('label') || document.querySelector(`label[for="${element.id}"]`);
  if (label) texts.push(label.textContent);
  if (element.placeholder) texts.push(element.placeholder);
  if (element.getAttribute('aria-label')) texts.push(element.getAttribute('aria-label'));

  const container = element.closest(
    '.form-group, .field, .question, [class*="question"], [class*="field"], [class*="form-group"]'
  ) || element.parentElement?.parentElement || element.parentElement;

  if (container) {
    const headings = container.querySelectorAll('label, h1, h2, h3, h4, h5, p, span, legend, div');
    headings.forEach((el) => {
      if (el !== element && el.textContent && el.textContent.length < 300 && el.textContent.length > 5) {
        texts.push(el.textContent);
      }
    });
  }

  return texts.filter(Boolean).join(' ');
}

function isLongAnswerField(element) {
  if (element.tagName === 'TEXTAREA') return true;
  if (element.getAttribute('contenteditable') === 'true') return true;

  const rows = parseInt(element.getAttribute('rows') || '1');
  if (rows > 2) return true;

  const style = window.getComputedStyle(element);
  const height = parseInt(style.height);
  if (height > 60) return true;

  return false;
}

export function detectQuestions() {
  const elements = document.querySelectorAll('textarea, [contenteditable="true"], input[type="text"]');
  const questions = [];

  elements.forEach((element) => {
    if (!isElementVisible(element)) return;
    if (element.disabled || element.readOnly) return;
    if (!isLongAnswerField(element) && element.tagName !== 'TEXTAREA') return;

    const contextText = getQuestionContext(element);
    const normalizedContext = normalize(contextText);

    let matchedQuestion = null;
    let matchScore = 0;

    for (const pattern of QUESTION_PATTERNS) {
      if (normalizedContext.includes(normalize(pattern))) {
        const score = pattern.length;
        if (score > matchScore) {
          matchScore = score;
          matchedQuestion = pattern;
        }
      }
    }

    if (matchedQuestion && !element.value?.trim()) {
      questions.push({
        element,
        question: contextText.trim().slice(0, 300),
        matchedPattern: matchedQuestion,
        score: matchScore,
      });
    }
  });

  return questions;
}

function isElementVisible(el) {
  if (!el) return false;
  const style = window.getComputedStyle(el);
  return (
    style.display !== 'none' &&
    style.visibility !== 'hidden' &&
    style.opacity !== '0' &&
    el.offsetWidth > 0 &&
    el.offsetHeight > 0
  );
}

export { QUESTION_PATTERNS, getQuestionContext };
