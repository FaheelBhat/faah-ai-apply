export function extractJobDescription() {
  const jobData = {
    title: '',
    company: '',
    description: '',
    requirements: '',
    responsibilities: '',
  };

  jobData.title = extractJobTitle();
  jobData.company = extractCompanyName();
  jobData.description = extractDescription();

  const fullText = [jobData.title, jobData.company, jobData.description].filter(Boolean).join('\n\n');
  return fullText.trim() ? fullText : '';
}

function extractJobTitle() {
  const selectors = [
    'h1.job-title',
    'h1[class*="title"]',
    'h1[class*="job"]',
    '.job-title',
    '.posting-headline h2',
    '[data-testid="jobTitle"]',
    'h1',
    '.jobs-unified-top-card__job-title',
    '.topcard__title',
  ];

  for (const selector of selectors) {
    const el = document.querySelector(selector);
    if (el && el.textContent.trim().length > 3 && el.textContent.trim().length < 200) {
      return el.textContent.trim();
    }
  }

  return '';
}

function extractCompanyName() {
  const selectors = [
    '[class*="company-name"]',
    '[class*="companyName"]',
    '.jobs-unified-top-card__company-name',
    '.topcard__org-name-link',
    'a[data-testid="company-name"]',
    '.company-name',
    '[class*="employer"]',
  ];

  for (const selector of selectors) {
    const el = document.querySelector(selector);
    if (el && el.textContent.trim().length > 1 && el.textContent.trim().length < 100) {
      return el.textContent.trim();
    }
  }

  return '';
}

function extractDescription() {
  const selectors = [
    '.jobs-description__content',
    '.job-description',
    '[class*="description"]',
    '[class*="job-details"]',
    '.posting-page',
    '#job-details',
    '.jobs-box__html-content',
    'article',
    '[data-testid="job-description"]',
    '.content-payload',
  ];

  for (const selector of selectors) {
    const el = document.querySelector(selector);
    if (el && el.textContent.trim().length > 100) {
      return el.textContent.trim().slice(0, 3000);
    }
  }

  const body = document.body.textContent || '';
  const jobKeywords = ['responsibilities', 'requirements', 'qualifications', 'experience', 'skills'];
  const hasJobContent = jobKeywords.some((kw) => body.toLowerCase().includes(kw));

  if (hasJobContent) {
    const mainContent = document.querySelector('main, [role="main"], .content, #content');
    if (mainContent) {
      return mainContent.textContent.trim().slice(0, 3000);
    }
  }

  return '';
}
