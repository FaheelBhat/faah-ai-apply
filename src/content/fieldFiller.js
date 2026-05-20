function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function setNativeValue(element, value) {
  const nativeInputSetter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype, 'value'
  )?.set;
  const nativeTextareaSetter = Object.getOwnPropertyDescriptor(
    window.HTMLTextAreaElement.prototype, 'value'
  )?.set;

  if (element.tagName === 'TEXTAREA' && nativeTextareaSetter) {
    nativeTextareaSetter.call(element, value);
  } else if (nativeInputSetter) {
    nativeInputSetter.call(element, value);
  } else {
    element.value = value;
  }

  element.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
  element.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
  element.dispatchEvent(new Event('blur', { bubbles: true, composed: true }));
}

async function simulateTyping(element, text, typingDelay = 30) {
  element.focus();
  element.value = '';
  element.dispatchEvent(new Event('focus', { bubbles: true }));

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    element.value += char;

    element.dispatchEvent(new KeyboardEvent('keydown', { key: char, bubbles: true }));
    element.dispatchEvent(new KeyboardEvent('keypress', { key: char, bubbles: true }));
    element.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    element.dispatchEvent(new KeyboardEvent('keyup', { key: char, bubbles: true }));

    if (typingDelay > 0) {
      await delay(Math.random() * typingDelay + 10);
    }
  }

  element.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
  element.dispatchEvent(new Event('blur', { bubbles: true }));
}

function fillContentEditable(element, text) {
  element.focus();
  element.innerHTML = '';
  element.textContent = text;
  element.dispatchEvent(new Event('input', { bubbles: true }));
  element.dispatchEvent(new Event('change', { bubbles: true }));
  element.dispatchEvent(new Event('blur', { bubbles: true }));
}

function fillSelect(element, value) {
  const normalizedValue = value.toLowerCase().trim();
  const options = Array.from(element.options);

  // Exact match first
  let match = options.find(
    (opt) => opt.value.toLowerCase() === normalizedValue || opt.textContent.toLowerCase().trim() === normalizedValue
  );

  // Partial/contains match
  if (!match) {
    match = options.find(
      (opt) =>
        opt.value.toLowerCase().includes(normalizedValue) ||
        opt.textContent.toLowerCase().includes(normalizedValue) ||
        normalizedValue.includes(opt.value.toLowerCase()) ||
        normalizedValue.includes(opt.textContent.toLowerCase().trim())
    );
  }

  // Word-boundary fuzzy match (for gender: "male" matches "Male", etc.)
  if (!match) {
    const words = normalizedValue.split(/\s+/);
    match = options.find((opt) => {
      const optText = opt.textContent.toLowerCase().trim();
      return words.some((w) => w.length > 2 && optText.includes(w));
    });
  }

  if (match && match.value) {
    element.value = match.value;
    element.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    element.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    return true;
  }
  return false;
}

// Find the react-select container element by walking up the DOM
function findReactSelectContainer(element) {
  let current = element;
  for (let i = 0; i < 6; i++) {
    if (!current) return null;
    const cls = (current.className || '').toString().toLowerCase();
    // react-select class patterns: __control, __value-container, -container, css-*-container
    if (cls.includes('__control') || cls.includes('-container') || cls.includes('select-container') ||
        cls.includes('css-') || current.getAttribute('class')?.match(/__control|selectcontainer|react-select/i)) {
      // Walk one more level up to get the actual container that we click
      if (cls.includes('__input') || cls.includes('__value')) {
        current = current.parentElement;
        continue;
      }
      return current;
    }
    current = current.parentElement;
  }
  return null;
}

function findBestOption(options, value) {
  const normalizedValue = value.toLowerCase().trim();
  const words = normalizedValue.split(/[\s,]+/).filter((w) => w.length > 1);

  // Score each option
  let bestOpt = null;
  let bestScore = 0;

  for (const opt of options) {
    const optText = (opt.textContent || '').toLowerCase().trim();
    if (!optText || optText.length === 0) continue;

    let score = 0;
    // Exact match
    if (optText === normalizedValue) score = 100;
    // Option contains value or value contains option
    else if (optText.includes(normalizedValue)) score = 80;
    else if (normalizedValue.includes(optText)) score = 70;
    // Word match
    else {
      const matchedWords = words.filter((w) => optText.includes(w));
      if (matchedWords.length > 0) score = 30 + (matchedWords.length / words.length) * 40;
    }

    if (score > bestScore) {
      bestScore = score;
      bestOpt = opt;
    }
  }

  return bestScore >= 30 ? bestOpt : null;
}

// Handle react-select and custom searchable dropdowns
async function fillSearchableDropdown(element, value) {
  try {
    // 1. Find and click the react-select control container to open menu
    const container = findReactSelectContainer(element);
    if (container) {
      container.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true }));
      container.click();
      await delay(200);
    }

    // 2. Focus and type into the input to search
    element.focus();
    element.dispatchEvent(new Event('focus', { bubbles: true }));
    await delay(100);

    // Clear existing value first
    const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value')?.set;
    if (nativeSetter) nativeSetter.call(element, '');
    element.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    await delay(50);

    // Type the value character by character to trigger search filtering
    const searchText = value.substring(0, 30); // Limit search to first 30 chars
    for (let i = 0; i < searchText.length; i++) {
      const currentVal = searchText.substring(0, i + 1);
      if (nativeSetter) nativeSetter.call(element, currentVal);
      else element.value = currentVal;
      element.dispatchEvent(new KeyboardEvent('keydown', { key: searchText[i], bubbles: true }));
      element.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
      element.dispatchEvent(new KeyboardEvent('keyup', { key: searchText[i], bubbles: true }));
      await delay(30);

      // After 3 characters, check if options appeared and if a good match exists
      if (i >= 2) {
        await delay(150);
        const earlyMatch = findDropdownOption(value);
        if (earlyMatch) {
          earlyMatch.click();
          earlyMatch.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
          await delay(100);
          return true;
        }
      }
    }

    // 3. Wait for dropdown options to render
    await delay(400);

    // 4. Find and click the best matching option
    const match = findDropdownOption(value);
    if (match) {
      match.click();
      match.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
      await delay(100);
      return true;
    }

    // 5. If no dropdown option found, try pressing Enter to accept typed value
    element.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, bubbles: true }));
    element.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', keyCode: 13, bubbles: true }));
    await delay(100);

    element.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    element.dispatchEvent(new Event('blur', { bubbles: true }));
    return true;
  } catch (err) {
    console.warn('[Faah AI] Dropdown fill failed:', err);
    return false;
  }
}

function findDropdownOption(value) {
  // Search for visible dropdown options using multiple selector strategies
  const selectors = [
    '[class*="__option"]',           // react-select: __option
    '[class*="-option"]',            // react-select CSS modules
    '[role="option"]',               // ARIA role
    '[role="listbox"] > *',          // ARIA listbox children
    '[class*="__menu"] [class*="option"]',  // react-select menu > option
    '[class*="menu-list"] > div',    // react-select menu-list
    '.dropdown-item',                // Bootstrap-style
    '[class*="dropdown"] li',
    'li[class*="option"]',
  ];

  const allOptions = new Set();
  for (const sel of selectors) {
    try {
      const opts = document.querySelectorAll(sel);
      for (const opt of opts) {
        // Only include visible options (from an open dropdown)
        if (opt.offsetHeight > 0 && opt.offsetWidth > 0) {
          allOptions.add(opt);
        }
      }
    } catch { /* invalid selector */ }
  }

  if (allOptions.size === 0) return null;
  return findBestOption(Array.from(allOptions), value);
}

function autoResizeTextarea(textarea) {
  textarea.style.height = 'auto';
  textarea.style.height = Math.max(textarea.scrollHeight, 60) + 'px';
}

function isSearchableDropdown(element) {
  if (element.getAttribute('role') === 'combobox') return true;
  if (element.getAttribute('aria-autocomplete')) return true;
  if (element.getAttribute('aria-haspopup') === 'listbox') return true;
  if (element.getAttribute('aria-haspopup') === 'true') return true;

  // Walk up to 4 levels checking for react-select / custom dropdown containers
  let current = element.parentElement;
  for (let i = 0; i < 4; i++) {
    if (!current) break;
    const cls = (current.className || '').toString().toLowerCase();
    if (cls.includes('select') || cls.includes('dropdown') || cls.includes('combobox') ||
        cls.includes('autocomplete') || cls.includes('__control') || cls.includes('__value') ||
        cls.includes('css-') || cls.includes('react-select')) {
      return true;
    }
    // Also check for data attributes
    if (current.dataset?.testid?.includes('select') || current.dataset?.name?.includes('select')) {
      return true;
    }
    current = current.parentElement;
  }
  return false;
}

export async function fillField(element, value, settings = {}) {
  if (!element) return false;

  const { humanLikeTyping = false, autofillDelay = 50 } = settings;

  try {
    // Handle checkboxes and radio buttons
    if (element.type === 'checkbox' || element.type === 'radio') {
      if (!element.checked) {
        element.click();
        element.dispatchEvent(new Event('change', { bubbles: true }));
      }
      return true;
    }

    if (!value) return false;

    if (element.getAttribute('contenteditable') === 'true') {
      fillContentEditable(element, value);
      return true;
    }

    if (element.tagName === 'SELECT') {
      return fillSelect(element, value);
    }

    // Detect searchable dropdown inputs
    if (element.tagName === 'INPUT' && isSearchableDropdown(element)) {
      return await fillSearchableDropdown(element, value);
    }

    if (humanLikeTyping && value.length < 200) {
      await simulateTyping(element, value, autofillDelay);
    } else {
      setNativeValue(element, value);
    }

    if (element.tagName === 'TEXTAREA') {
      autoResizeTextarea(element);
    }

    return true;
  } catch (error) {
    console.warn('[Faah AI] Failed to fill field:', error);
    return false;
  }
}

export function getProfileValue(fieldType, profile) {
  const nameParts = (profile.fullName || '').trim().split(/\s+/);
  const first = nameParts[0] || '';
  const last = nameParts.length > 1 ? nameParts[nameParts.length - 1] : '';
  const middle = nameParts.length > 2 ? nameParts.slice(1, -1).join(' ') : '';

  const map = {
    fullName: profile.fullName,
    firstName: first,
    middleName: middle,
    lastName: last,
    email: profile.email,
    phone: profile.phone,
    address: profile.address,
    city: profile.city,
    state: profile.state,
    postalCode: profile.postalCode,
    country: profile.country,
    gender: profile.gender,
    bio: profile.bio,
    preferredRole: profile.preferredRole || profile.currentRole,
    linkedin: profile.linkedin,
    github: profile.github,
    portfolio: profile.portfolio,
    instagram: profile.instagram,
    facebook: profile.facebook,
    twitter: profile.twitter,
    website: profile.portfolio,
    skills: profile.skills,
    experience: profile.experience,
    education: profile.education,
    school: profile.school,
    major: profile.major,
    currentCompany: profile.currentCompany,
    currentRole: profile.currentRole,
    yearsOfExperience: profile.yearsOfExperience,
    salaryExpectations: profile.salaryExpectations,
    currentCTC: profile.currentCTC || profile.salaryExpectations,
    expectedCTC: profile.expectedCTC || profile.salaryExpectations,
    preferredLocation: profile.preferredLocation || profile.city,
    noticePeriod: profile.noticePeriod,
    workAuthorization: profile.workAuthorization,
    certifications: profile.certifications,
    communicationChannel: profile.communicationChannel || 'Email',
    languages: profile.languages,
    dateOfBirth: profile.dateOfBirth,

    // Extended personal
    nickname: profile.fullName,
    alternateEmail: profile.email,
    alternatePhone: profile.phone,
    age: profile.age || '',
    pronouns: profile.pronouns || '',
    maritalStatus: profile.maritalStatus || '',
    nationality: profile.nationality || profile.country,

    // Extended address
    addressLine2: profile.addressLine2 || '',
    landmark: profile.landmark || '',
    hometown: profile.hometown || profile.city,
    timezone: profile.timezone || '',

    // Extended professional links
    behance: profile.behance || '',
    dribbble: profile.dribbble || '',
    kaggle: profile.kaggle || '',
    medium: profile.medium || '',
    devto: profile.devto || '',
    stackoverflow: profile.stackoverflow || '',
    leetcode: profile.leetcode || '',
    hackerrank: profile.hackerrank || '',
    codechef: profile.codechef || '',
    codeforces: profile.codeforces || '',
    youtube: profile.youtube || '',

    // Extended education
    degree: profile.degree || profile.education,
    cgpa: profile.cgpa || '',
    percentage: profile.percentage || profile.cgpa || '',
    graduationYear: profile.graduationYear || '',
    achievements: profile.achievements || '',

    // Extended experience
    employmentType: profile.employmentType || 'Full Time',
    experienceMonths: profile.experienceMonths || '',
    responsibilities: profile.responsibilities || '',

    // Extended skills
    softSkills: profile.softSkills || '',
    programmingLanguages: profile.programmingLanguages || profile.skills,
    frameworks: profile.frameworks || '',
    tools: profile.tools || '',

    // Job preferences
    relocation: profile.relocation || 'Yes',
    workMode: profile.workMode || '',
    shiftPreference: profile.shiftPreference || '',
    expectedJoiningDate: profile.expectedJoiningDate || profile.noticePeriod,
    preferredIndustry: profile.preferredIndustry || '',

    // Legal
    drivingLicense: profile.drivingLicense || '',

    // EEO / Demographic
    ethnicity: profile.ethnicity || '',
    disabilityStatus: profile.disabilityStatus || '',
    veteranStatus: profile.veteranStatus || '',

    // Social
    hobbies: profile.hobbies || '',
    volunteerWork: profile.volunteerWork || '',

    // References
    referenceName: profile.referenceName || '',
    referenceEmail: profile.referenceEmail || '',
    referencePhone: profile.referencePhone || '',
    referenceCompany: profile.referenceCompany || '',
    referenceRelationship: profile.referenceRelationship || '',
    referralCode: profile.referralCode || '',

    // Additional
    additionalInfo: profile.additionalInfo || '',

    // Checkboxes (always return truthy to trigger checking)
    agreeTerms: 'yes',
    willingToRelocate: profile.relocation || 'yes',
    willingToTravel: 'yes',
    consentBackgroundCheck: 'yes',
  };

  return map[fieldType] || '';
}
