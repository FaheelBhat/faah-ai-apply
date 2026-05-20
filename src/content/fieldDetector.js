const FIELD_PATTERNS = {
  fullName: {
    patterns: ['full name', 'your name', 'applicant name', 'legal name', 'candidate name'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  firstName: {
    patterns: ['first name', 'given name', 'fname', 'first'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  middleName: {
    patterns: ['middle name', 'middle initial', 'mname', 'middle'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  lastName: {
    patterns: ['last name', 'surname', 'family name', 'lname', 'last'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  email: {
    patterns: ['email', 'e-mail', 'email address', 'mail'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  phone: {
    patterns: ['phone', 'mobile', 'telephone', 'cell', 'contact number', 'phone number'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  address: {
    patterns: ['address', 'street address', 'mailing address', 'street'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  city: {
    patterns: ['city', 'town'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  state: {
    patterns: ['state', 'province', 'territory', 'region', 'state territory province'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  postalCode: {
    patterns: ['postal code', 'zip code', 'zip', 'pincode', 'pin code', 'postcode', 'post code'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  country: {
    patterns: ['country', 'nation'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  gender: {
    patterns: ['gender', 'sex', 'select gender'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  bio: {
    patterns: ['bio', 'about me', 'about yourself', 'summary', 'professional summary', 'personal statement', 'introduction', 'profile summary', 'objective'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  preferredRole: {
    patterns: ['preferred role', 'desired role', 'desired position', 'preferred position', 'role preference', 'job preference', 'preferred job', 'enter preferred role'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  linkedin: {
    patterns: ['linkedin', 'linked in', 'linkedin url', 'linkedin profile'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  github: {
    patterns: ['github', 'git hub', 'github url', 'github profile', 'git repository', 'git repo'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  portfolio: {
    patterns: ['portfolio', 'personal site', 'personal website', 'portfolio url', 'web url'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  instagram: {
    patterns: ['instagram', 'insta', 'instagram url', 'ig'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  facebook: {
    patterns: ['facebook', 'fb', 'facebook url', 'facebook profile'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  twitter: {
    patterns: ['twitter', 'x handle', 'x url', 'twitter url', 'twitter handle'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  skills: {
    patterns: ['skills', 'key skills', 'technical skills', 'core skills'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  experience: {
    patterns: ['work experience', 'professional experience', 'employment history', 'experience summary'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  education: {
    patterns: ['education attainment', 'education level', 'highest education', 'education'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  school: {
    patterns: ['school', 'university', 'college', 'institute', 'institution', 'school university'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  major: {
    patterns: ['major', 'subject', 'field of study', 'discipline', 'specialization', 'course', 'major subject'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  currentCompany: {
    patterns: ['current company', 'present employer', 'current employer', 'company name', 'company'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  currentRole: {
    patterns: ['current role', 'current title', 'job title', 'current position', 'designation', 'role', 'position title'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  yearsOfExperience: {
    patterns: ['years of experience', 'total experience', 'yoe', 'years experience', 'how many years'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  salaryExpectations: {
    patterns: ['salary', 'expected salary', 'salary expectation', 'compensation', 'ctc', 'expected ctc', 'desired salary'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  noticePeriod: {
    patterns: ['notice period', 'notice', 'joining time', 'when can you start', 'enter number'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  workAuthorization: {
    patterns: ['work authorization', 'authorized to work', 'visa status', 'sponsorship', 'right to work', 'work permit'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  certifications: {
    patterns: ['certifications', 'certificates', 'professional certifications', 'certification'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  communicationChannel: {
    patterns: ['communication channel', 'preferred communication', 'contact method', 'how to reach', 'preferred contact'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  languages: {
    patterns: ['language', 'languages', 'first language', 'spoken language', 'language proficiency', 'additional language'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  dateOfBirth: {
    patterns: ['date of birth', 'birthday', 'birth date', 'dob'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  website: {
    patterns: ['website', 'web site', 'website url', 'personal url'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
};

function normalize(text) {
  return (text || '').toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, ' ').trim();
}

function getFieldContext(element) {
  const context = {
    label: '',
    placeholder: '',
    ariaLabel: '',
    name: '',
    id: '',
    nearby: '',
  };

  // 1. Try label[for] association
  if (element.id) {
    const directLabel = document.querySelector(`label[for="${element.id}"]`);
    if (directLabel) context.label = directLabel.textContent || '';
  }

  // 2. Try wrapping <label>
  if (!context.label) {
    const closestLabel = element.closest('label');
    if (closestLabel) {
      const inputsInLabel = closestLabel.querySelectorAll('input, textarea, select');
      if (inputsInLabel.length <= 1) {
        context.label = closestLabel.textContent || '';
      }
    }
  }

  context.placeholder = element.placeholder || '';
  context.ariaLabel = element.getAttribute('aria-label') || '';
  context.name = element.name || '';
  context.id = element.id || '';

  // 3. Collect nearby text from ancestors (up to 5 levels) — picks up labels in react-select / container-based layouts
  const nearbyTexts = [];
  let current = element;
  for (let depth = 0; depth < 5; depth++) {
    const parent = current.parentElement;
    if (!parent) break;

    // Check preceding siblings at this level (labels above inputs)
    let sibling = current.previousElementSibling;
    while (sibling) {
      if (sibling.tagName !== 'INPUT' && sibling.tagName !== 'TEXTAREA' && sibling.tagName !== 'SELECT') {
        const text = (sibling.textContent || '').trim();
        if (text.length > 0 && text.length < 120) {
          nearbyTexts.push(text);
        }
      }
      sibling = sibling.previousElementSibling;
    }

    // Check direct children of parent that are NOT inputs (label-like elements)
    for (const child of parent.children) {
      if (child === current) continue;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(child.tagName)) continue;
      const tagName = child.tagName;
      if (['LABEL', 'SPAN', 'P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'LEGEND', 'DIV'].includes(tagName)) {
        const text = (child.textContent || '').trim();
        if (text.length > 0 && text.length < 120 && !nearbyTexts.includes(text)) {
          nearbyTexts.push(text);
        }
      }
    }

    current = parent;
  }
  context.nearby = nearbyTexts.join(' ');

  // 4. If still no label, check aria-labelledby
  if (!context.label && element.getAttribute('aria-labelledby')) {
    const labelEl = document.getElementById(element.getAttribute('aria-labelledby'));
    if (labelEl) context.label = labelEl.textContent || '';
  }

  return context;
}

function scoreField(context, fieldConfig) {
  let maxScore = 0;

  for (const pattern of fieldConfig.patterns) {
    const norm = normalize(pattern);
    let score = 0;

    if (normalize(context.label).includes(norm)) score += fieldConfig.score.label;
    if (normalize(context.placeholder).includes(norm)) score += fieldConfig.score.placeholder;
    if (normalize(context.ariaLabel).includes(norm)) score += fieldConfig.score.ariaLabel;
    if (normalize(context.name).includes(norm)) score += fieldConfig.score.name;
    if (normalize(context.id).includes(norm)) score += fieldConfig.score.id;
    if (normalize(context.nearby).includes(norm)) score += 3;

    maxScore = Math.max(maxScore, score);
  }

  return maxScore;
}

// Detect sibling text inputs that share a parent — treat them as first/middle/last name
function detectNameGroup(elements) {
  const groups = new Map();

  elements.forEach((el) => {
    if (el.tagName !== 'INPUT' || (el.type && el.type !== 'text')) return;
    const parent = el.parentElement?.parentElement || el.parentElement;
    if (!parent) return;
    if (!groups.has(parent)) groups.set(parent, []);
    groups.get(parent).push(el);
  });

  const nameAssignments = new Map();

  groups.forEach((inputs) => {
    if (inputs.length < 2 || inputs.length > 4) return;

    // Check if the group's container mentions "name"
    const container = inputs[0].parentElement?.parentElement || inputs[0].parentElement;
    const containerText = normalize(container?.textContent || '');
    const hasNameLabel = containerText.includes('name') && !containerText.includes('company') && !containerText.includes('email');

    if (!hasNameLabel) return;

    // Check none of these inputs have strong individual field matches for non-name fields
    const allAreGeneric = inputs.every((inp) => {
      const ctx = getFieldContext(inp);
      let hasStrongNonName = false;
      for (const [type, config] of Object.entries(FIELD_PATTERNS)) {
        if (['fullName', 'firstName', 'middleName', 'lastName'].includes(type)) continue;
        if (scoreField(ctx, config) >= 8) hasStrongNonName = true;
      }
      return !hasStrongNonName;
    });

    if (!allAreGeneric) return;

    if (inputs.length === 2) {
      nameAssignments.set(inputs[0], 'firstName');
      nameAssignments.set(inputs[1], 'lastName');
    } else if (inputs.length === 3) {
      nameAssignments.set(inputs[0], 'firstName');
      nameAssignments.set(inputs[1], 'middleName');
      nameAssignments.set(inputs[2], 'lastName');
    }
  });

  return nameAssignments;
}

export function detectFields() {
  const elements = document.querySelectorAll(
    'input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="file"]):not([type="image"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable="true"]'
  );

  const visibleElements = Array.from(elements).filter((el) => isVisible(el) && !el.disabled && !el.readOnly);
  const nameAssignments = detectNameGroup(visibleElements);
  const usedTypes = new Set();
  const detectedFields = [];

  // First pass: assign name-group fields
  visibleElements.forEach((element) => {
    if (nameAssignments.has(element)) {
      const fieldType = nameAssignments.get(element);
      if (!usedTypes.has(fieldType)) {
        usedTypes.add(fieldType);
        detectedFields.push({
          element,
          fieldType,
          score: 20,
          context: getFieldContext(element),
        });
      }
    }
  });

  // Fields that should be unique (only fill once per form)
  const UNIQUE_FIELDS = new Set([
    'fullName', 'firstName', 'middleName', 'lastName',
    'email', 'phone', 'bio', 'gender', 'dateOfBirth',
    'country', 'state', 'city', 'postalCode', 'address',
  ]);

  // Second pass: detect remaining fields via scoring
  visibleElements.forEach((element) => {
    if (nameAssignments.has(element)) return; // already handled

    const context = getFieldContext(element);
    let bestMatch = null;
    let bestScore = 0;

    for (const [fieldType, config] of Object.entries(FIELD_PATTERNS)) {
      // Only enforce uniqueness for certain fields
      if (UNIQUE_FIELDS.has(fieldType) && usedTypes.has(fieldType)) continue;
      const score = scoreField(context, config);
      if (score > bestScore && score >= 5) {
        bestScore = score;
        bestMatch = fieldType;
      }
    }

    if (bestMatch) {
      usedTypes.add(bestMatch);
      detectedFields.push({
        element,
        fieldType: bestMatch,
        score: bestScore,
        context,
      });
    }
  });

  // Third pass: fallback for generic "name" field if no name-related field was found
  const hasAnyName = usedTypes.has('fullName') || usedTypes.has('firstName') || usedTypes.has('lastName');
  if (!hasAnyName) {
    for (const element of visibleElements) {
      if (nameAssignments.has(element)) continue;
      if (detectedFields.some((f) => f.element === element)) continue;

      const context = getFieldContext(element);
      const allContext = normalize([context.label, context.placeholder, context.ariaLabel, context.name, context.id].join(' '));

      // Match generic standalone "name" only if no other name type matched
      if (/\bname\b/.test(allContext) && !/email|company|user|file|last|first|middle/.test(allContext)) {
        usedTypes.add('fullName');
        detectedFields.push({
          element,
          fieldType: 'fullName',
          score: 6,
          context,
        });
        break;
      }
    }
  }

  return detectedFields;
}

function isVisible(el) {
  if (!el) return false;
  const style = window.getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false;
  // Allow elements that exist in DOM but are off-screen (below fold)
  // Only reject truly zero-sized elements (collapsed/hidden containers)
  if (el.offsetWidth === 0 && el.offsetHeight === 0) {
    // Double-check: element might be in a scrollable container and just not laid out yet
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return false;
  }
  return true;
}

export { FIELD_PATTERNS, getFieldContext, scoreField };
