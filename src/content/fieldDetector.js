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
    patterns: ['phone', 'mobile', 'telephone', 'cell', 'contact number', 'phone number', 'whatsapp', 'contact no', 'mobile no', 'mobile number', 'tel', 'phone no'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  address: {
    patterns: ['address', 'street address', 'mailing address', 'street', 'address line 1', 'address 1', 'permanent address', 'home address', 'residential address', 'current address'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  city: {
    patterns: ['city', 'town', 'city town', 'city / town', 'current city'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  state: {
    patterns: ['state', 'province', 'territory', 'region', 'state region', 'state / region', 'state territory province'],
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
    patterns: ['skills', 'key skills', 'technical skills', 'core skills', 'primary skills', 'skill set', 'skillset', 'it skills', 'tech skills', 'hard skills'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  experience: {
    patterns: ['work experience', 'professional experience', 'employment history', 'experience summary'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  education: {
    patterns: ['education attainment', 'education level', 'highest education', 'highest qualification', 'qualification', 'education', 'academic qualification'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  preferredLocation: {
    patterns: ['preferred location', 'desired location', 'location preference', 'preferred city', 'preferred work location'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  school: {
    patterns: ['school', 'university', 'college', 'institute', 'institution', 'school university', 'college name', 'university name', 'institute name', 'institution name', 'alma mater'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  major: {
    patterns: ['major', 'subject', 'field of study', 'discipline', 'specialization', 'course', 'major subject', 'branch', 'stream', 'concentration', 'department', 'area of study', 'focus area'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  currentCompany: {
    patterns: ['current company', 'present employer', 'current employer', 'company name', 'company'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  currentRole: {
    patterns: ['current role', 'current title', 'job title', 'current position', 'designation', 'current designation', 'role', 'position title'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  yearsOfExperience: {
    patterns: ['years of experience', 'total experience', 'yoe', 'years experience', 'how many years', 'total work experience', 'work experience', 'experience years'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  currentCTC: {
    patterns: ['current ctc', 'current salary', 'present salary', 'current compensation', 'annual salary', 'current annual'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  expectedCTC: {
    patterns: ['expected ctc', 'expected salary', 'salary expectation', 'desired salary', 'desired ctc', 'expected compensation', 'expected annual'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  salaryExpectations: {
    patterns: ['salary', 'compensation', 'ctc', 'pay'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  noticePeriod: {
    patterns: ['notice period', 'notice', 'joining time', 'when can you start', 'enter number', 'notice period days', 'availability'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  workAuthorization: {
    patterns: ['work authorization', 'authorized to work', 'visa status', 'sponsorship', 'right to work', 'work permit', 'legally authorized', 'citizenship status', 'sponsorship required'],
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

  // === EXTENDED PERSONAL ===
  nickname: {
    patterns: ['nickname', 'preferred name', 'display name', 'known as', 'goes by', 'nick name'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  alternateEmail: {
    patterns: ['alternate email', 'secondary email', 'other email', 'backup email', 'alt email', 'work email', 'personal email'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  alternatePhone: {
    patterns: ['alternate phone', 'secondary phone', 'other phone', 'backup phone', 'emergency contact', 'secondary contact', 'alternate mobile'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  age: {
    patterns: ['age', 'your age', 'current age'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  pronouns: {
    patterns: ['pronouns', 'preferred pronouns', 'gender pronouns', 'your pronouns'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  maritalStatus: {
    patterns: ['marital status', 'marriage status', 'married single', 'relationship status'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  nationality: {
    patterns: ['nationality', 'national origin', 'citizen of', 'citizenship'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },

  // === EXTENDED ADDRESS ===
  addressLine2: {
    patterns: ['address line 2', 'address 2', 'apt', 'suite', 'apartment', 'unit', 'floor', 'building'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  landmark: {
    patterns: ['landmark', 'nearby landmark', 'near by', 'nearest landmark'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  hometown: {
    patterns: ['hometown', 'home town', 'native place', 'native city', 'origin city'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  timezone: {
    patterns: ['timezone', 'time zone', 'your timezone', 'preferred timezone'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },

  // === EXTENDED PROFESSIONAL LINKS ===
  behance: {
    patterns: ['behance', 'behance url', 'behance portfolio', 'behance profile'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  dribbble: {
    patterns: ['dribbble', 'dribble', 'dribbble url', 'dribbble profile'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  kaggle: {
    patterns: ['kaggle', 'kaggle url', 'kaggle profile'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  medium: {
    patterns: ['medium', 'medium blog', 'medium url', 'blog url', 'blog'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  devto: {
    patterns: ['dev.to', 'devto', 'dev profile', 'dev blog'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  stackoverflow: {
    patterns: ['stackoverflow', 'stack overflow', 'so profile', 'stackoverflow url'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  leetcode: {
    patterns: ['leetcode', 'leet code', 'leetcode profile', 'leetcode url'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  hackerrank: {
    patterns: ['hackerrank', 'hacker rank', 'hackerrank profile', 'hackerrank url'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  codechef: {
    patterns: ['codechef', 'code chef', 'codechef profile'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  codeforces: {
    patterns: ['codeforces', 'code forces', 'codeforces profile'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  youtube: {
    patterns: ['youtube', 'youtube channel', 'youtube url', 'yt channel'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },

  // === EXTENDED EDUCATION ===
  degree: {
    patterns: ['degree', 'degree type', 'degree name', 'academic degree', 'qualification degree', 'degree title'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  cgpa: {
    patterns: ['cgpa', 'gpa', 'grade point', 'cpi', 'sgpa', 'cumulative gpa', 'grade point average'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  percentage: {
    patterns: ['percentage', 'percent', 'marks percentage', 'score', 'aggregate', 'marks obtained'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  graduationYear: {
    patterns: ['graduation year', 'passing year', 'year of graduation', 'year of passing', 'completion year', 'batch', 'pass out year'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  achievements: {
    patterns: ['achievements', 'accomplishments', 'awards', 'honors', 'recognition', 'accolades'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },

  // === EXTENDED EXPERIENCE ===
  employmentType: {
    patterns: ['employment type', 'job type', 'work type', 'type of employment', 'full time part time', 'contract permanent'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  experienceMonths: {
    patterns: ['experience months', 'months experience', 'months of experience', 'total months'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  responsibilities: {
    patterns: ['responsibilities', 'duties', 'job responsibilities', 'key responsibilities', 'job duties', 'role description'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },

  // === EXTENDED SKILLS ===
  softSkills: {
    patterns: ['soft skills', 'interpersonal skills', 'people skills', 'communication skills', 'leadership skills'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  programmingLanguages: {
    patterns: ['programming languages', 'coding languages', 'programming skills', 'languages known', 'coding skills'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  frameworks: {
    patterns: ['frameworks', 'libraries', 'tech stack', 'technology stack', 'frameworks used'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  tools: {
    patterns: ['tools', 'developer tools', 'software tools', 'tools used', 'software used', 'devops tools'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },

  // === JOB PREFERENCES ===
  relocation: {
    patterns: ['relocation', 'willing to relocate', 'open to relocation', 'relocate', 'can you relocate'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  workMode: {
    patterns: ['work mode', 'working mode', 'remote hybrid onsite', 'remote work', 'work from home', 'wfh', 'hybrid', 'onsite'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  shiftPreference: {
    patterns: ['shift', 'shift preference', 'preferred shift', 'work shift', 'working hours', 'shift timing'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  expectedJoiningDate: {
    patterns: ['expected joining', 'joining date', 'available from', 'earliest start', 'expected joining date', 'when can you join', 'start date'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  preferredIndustry: {
    patterns: ['preferred industry', 'desired industry', 'industry preference', 'target industry', 'industry'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },

  // === LEGAL ===
  drivingLicense: {
    patterns: ['driving license', 'driver license', 'dl number', 'driving licence', 'driver licence', 'license number'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },

  // === EEO / DEMOGRAPHIC ===
  ethnicity: {
    patterns: ['ethnicity', 'ethnic background', 'ethnic origin', 'race', 'racial background'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  disabilityStatus: {
    patterns: ['disability', 'disability status', 'differently abled', 'person with disability', 'pwd', 'handicapped'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  veteranStatus: {
    patterns: ['veteran', 'veteran status', 'military veteran', 'ex military', 'armed forces', 'military service'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },

  // === SOCIAL / PERSONAL ===
  hobbies: {
    patterns: ['hobbies', 'hobby', 'interests', 'hobbies interests', 'personal interests', 'extracurricular', 'activities', 'extra curricular'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  volunteerWork: {
    patterns: ['volunteer', 'volunteering', 'volunteer work', 'community service', 'social work', 'ngo'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },

  // === REFERENCES ===
  referenceName: {
    patterns: ['reference name', 'referral name', 'referrer name', 'referee name', 'reference 1 name'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  referenceEmail: {
    patterns: ['reference email', 'referral email', 'referrer email', 'referee email', 'reference 1 email'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  referencePhone: {
    patterns: ['reference phone', 'referral phone', 'referrer phone', 'referee phone', 'reference contact'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  referenceCompany: {
    patterns: ['reference company', 'referrer company', 'reference organization', 'referee company'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  referenceRelationship: {
    patterns: ['reference relationship', 'relationship with reference', 'how do you know', 'relation', 'referee relationship'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  referralCode: {
    patterns: ['referral code', 'referral', 'employee referral', 'referral id', 'referral source', 'how did you hear'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },

  // === ADDITIONAL ===
  additionalInfo: {
    patterns: ['additional information', 'additional info', 'anything else', 'other information', 'comments', 'remarks', 'additional comments'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },

  // === CHECKBOXES ===
  agreeTerms: {
    patterns: ['agree', 'terms', 'terms and conditions', 'i agree', 'accept terms', 'terms of service', 'terms of use'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  willingToRelocate: {
    patterns: ['willing to relocate', 'open to relocation', 'relocation ok'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  willingToTravel: {
    patterns: ['willing to travel', 'travel required', 'business travel', 'open to travel'],
    score: { label: 10, placeholder: 5, ariaLabel: 8, name: 6, id: 4 },
  },
  consentBackgroundCheck: {
    patterns: ['background check', 'consent background', 'authorize background check', 'agree to background'],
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
    'input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="file"]):not([type="image"]), textarea, select, [contenteditable="true"]'
  );

  const visibleElements = Array.from(elements).filter((el) => isVisible(el) && !el.disabled);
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
    'nationality', 'maritalStatus', 'pronouns', 'age',
    'currentCompany', 'currentRole', 'preferredRole',
    'yearsOfExperience', 'noticePeriod', 'currentCTC', 'expectedCTC',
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
