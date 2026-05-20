function compact(profile) {
  if (!profile) return '';
  const f = [
    ['Name', profile.fullName],
    ['Role', profile.currentRole],
    ['Company', profile.currentCompany],
    ['YOE', profile.yearsOfExperience],
    ['Skills', profile.skills],
    ['Exp', profile.experience],
    ['Edu', profile.education],
    ['Certs', profile.certifications],
    ['Location', [profile.city, profile.country].filter(Boolean).join(', ')],
    ['Salary', profile.salaryExpectations],
    ['Notice', profile.noticePeriod],
    ['Auth', profile.workAuthorization],
  ];
  return f.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
}

function trimResume(text, maxChars = 1500) {
  if (!text) return '';
  return text.length > maxChars ? text.slice(0, maxChars) + '...' : text;
}

function trimJob(text, maxChars = 800) {
  if (!text) return '';
  return text.length > maxChars ? text.slice(0, maxChars) + '...' : text;
}

function base(profile, resumeText, jobDescription) {
  return `You are a job applicant writing answers for an application form. Write in first person. Be concise, natural, ATS-friendly. No filler. Tailor to the job. Return ONLY valid JSON: {"answer":"..."}\n\nPROFILE:\n${compact(profile)}\n\nRESUME:\n${trimResume(resumeText)}\n\nJOB:\n${trimJob(jobDescription)}`;
}

export function buildSystemPrompt(profile, resumeText, jobDescription) {
  return base(profile, resumeText, jobDescription);
}

export function buildQuestionPrompt(question, profile, resumeText, jobDescription) {
  return `${base(profile, resumeText, jobDescription)}\n\nQ: "${question}"\nAnswer in 50-150 words. JSON only: {"answer":"..."}`;
}

export function buildCoverLetterPrompt(profile, resumeText, jobDescription) {
  return `${base(profile, resumeText, jobDescription)}\n\nWrite a 250-word cover letter. Opening + 2 key qualifications + enthusiasm + closing. No date/address. JSON only: {"answer":"..."}`;
}

export function buildSummaryPrompt(profile, resumeText, jobDescription) {
  return `${base(profile, resumeText, jobDescription)}\n\nWrite an 80-word professional summary. JSON only: {"answer":"..."}`;
}
