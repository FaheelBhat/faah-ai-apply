export function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function randomDelay(min = 50, max = 150) {
  const ms = Math.floor(Math.random() * (max - min + 1)) + min;
  return delay(ms);
}

export async function simulateTyping(element, text, delayMs = 30) {
  element.focus();
  element.value = '';
  for (let i = 0; i < text.length; i++) {
    element.value += text[i];
    element.dispatchEvent(new Event('input', { bubbles: true }));
    if (delayMs > 0) {
      await delay(Math.floor(Math.random() * delayMs) + 10);
    }
  }
  element.dispatchEvent(new Event('change', { bubbles: true }));
  element.dispatchEvent(new Event('blur', { bubbles: true }));
}

export function setNativeValue(element, value) {
  const valueSetter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    'value'
  )?.set;
  const textAreaSetter = Object.getOwnPropertyDescriptor(
    window.HTMLTextAreaElement.prototype,
    'value'
  )?.set;

  if (element.tagName === 'TEXTAREA' && textAreaSetter) {
    textAreaSetter.call(element, value);
  } else if (valueSetter) {
    valueSetter.call(element, value);
  } else {
    element.value = value;
  }

  element.dispatchEvent(new Event('input', { bubbles: true }));
  element.dispatchEvent(new Event('change', { bubbles: true }));
}

export function triggerReactChange(element, value) {
  const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    'value'
  )?.set;
  const nativeTextareaValueSetter = Object.getOwnPropertyDescriptor(
    window.HTMLTextAreaElement.prototype,
    'value'
  )?.set;

  if (element.tagName === 'TEXTAREA' && nativeTextareaValueSetter) {
    nativeTextareaValueSetter.call(element, value);
  } else if (nativeInputValueSetter) {
    nativeInputValueSetter.call(element, value);
  }

  element.dispatchEvent(new Event('input', { bubbles: true }));
  element.dispatchEvent(new Event('change', { bubbles: true }));
  element.dispatchEvent(new Event('blur', { bubbles: true }));
}

export function normalizeText(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function matchesAny(text, patterns) {
  const normalized = normalizeText(text);
  return patterns.some((pattern) => normalized.includes(normalizeText(pattern)));
}

export function getVisibleText(element) {
  if (!element) return '';
  const texts = [];

  const label = element.closest('label') || document.querySelector(`label[for="${element.id}"]`);
  if (label) texts.push(label.textContent);

  if (element.placeholder) texts.push(element.placeholder);
  if (element.getAttribute('aria-label')) texts.push(element.getAttribute('aria-label'));
  if (element.name) texts.push(element.name);
  if (element.id) texts.push(element.id);
  if (element.title) texts.push(element.title);

  const parent = element.parentElement;
  if (parent) {
    const prevSibling = parent.previousElementSibling;
    if (prevSibling) texts.push(prevSibling.textContent);

    const spans = parent.querySelectorAll('span, p, div, h1, h2, h3, h4, h5, h6');
    spans.forEach((s) => {
      if (s.textContent && s.textContent.length < 200) {
        texts.push(s.textContent);
      }
    });
  }

  return texts.filter(Boolean).join(' ');
}

export function debounce(fn, wait) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn.apply(this, args), wait);
  };
}

export function truncateText(text, maxLength = 500) {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

export function isVisible(element) {
  if (!element) return false;
  const style = window.getComputedStyle(element);
  return (
    style.display !== 'none' &&
    style.visibility !== 'hidden' &&
    style.opacity !== '0' &&
    element.offsetParent !== null
  );
}

export function autoResizeTextarea(textarea) {
  if (!textarea) return;
  textarea.style.height = 'auto';
  textarea.style.height = textarea.scrollHeight + 'px';
}

export const DEFAULT_PROFILE = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  country: '',
  city: '',
  linkedin: '',
  github: '',
  portfolio: '',
  skills: '',
  experience: '',
  education: '',
  certifications: '',
  currentCompany: '',
  currentRole: '',
  yearsOfExperience: '',
  salaryExpectations: '',
  noticePeriod: '',
  workAuthorization: '',
};
