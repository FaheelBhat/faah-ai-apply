const PROVIDERS = {
  groq: {
    url: 'https://api.groq.com/openai/v1/chat/completions',
    model: 'llama-3.1-8b-instant',
    authHeader: (key) => ({ Authorization: `Bearer ${key}` }),
  },
  gemini: {
    url: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
    authHeader: () => ({}),
  },
};

const MAX_RETRIES = 3;
const RETRY_DELAY = 1000;

function detectProvider(apiKey) {
  if (!apiKey) return null;
  if (apiKey.startsWith('gsk_')) return 'groq';
  if (apiKey.startsWith('AI') || apiKey.length === 39) return 'gemini';
  return 'groq';
}

function estimateTokens(text) {
  return Math.ceil((text || '').length / 4);
}

async function trackUsage(promptTokens, completionTokens, provider) {
  try {
    const result = await chrome.storage.local.get(['faah_token_usage']);
    const usage = result.faah_token_usage || { totalPrompt: 0, totalCompletion: 0, totalCalls: 0, history: [] };
    usage.totalPrompt += promptTokens;
    usage.totalCompletion += completionTokens;
    usage.totalCalls += 1;
    usage.history.push({
      time: Date.now(),
      prompt: promptTokens,
      completion: completionTokens,
      provider,
    });
    // Keep last 100 entries only
    if (usage.history.length > 100) usage.history = usage.history.slice(-100);
    await chrome.storage.local.set({ faah_token_usage: usage });
  } catch { /* non-critical */ }
}

async function callGroqAPI(prompt, apiKey) {
  const config = PROVIDERS.groq;

  const response = await fetch(config.url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...config.authHeader(apiKey),
    },
    body: JSON.stringify({
      model: config.model,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      max_tokens: 1024,
      response_format: { type: 'json_object' },
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(`Groq API error (${response.status}): ${err.error?.message || response.statusText}`);
  }

  const data = await response.json();
  const rawText = data.choices?.[0]?.message?.content || '';

  // Track real usage from API response
  const promptTok = data.usage?.prompt_tokens || estimateTokens(prompt);
  const completionTok = data.usage?.completion_tokens || estimateTokens(rawText);
  await trackUsage(promptTok, completionTok, 'groq');

  return parseResponse(rawText);
}

async function callGeminiAPI(prompt, apiKey) {
  const config = PROVIDERS.gemini;

  const response = await fetch(`${config.url}?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 1024,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(`Gemini API error (${response.status}): ${err.error?.message || response.statusText}`);
  }

  const data = await response.json();
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';

  const promptTok = data.usageMetadata?.promptTokenCount || estimateTokens(prompt);
  const completionTok = data.usageMetadata?.candidatesTokenCount || estimateTokens(rawText);
  await trackUsage(promptTok, completionTok, 'gemini');

  return parseResponse(rawText);
}

function parseResponse(rawText) {
  try {
    const parsed = JSON.parse(rawText);
    if (parsed.answer !== undefined) return parsed;
    return { answer: typeof parsed === 'string' ? parsed : JSON.stringify(parsed) };
  } catch {
    const jsonMatch = rawText.match(/\{[\s\S]*"answer"\s*:\s*"[\s\S]*?"\s*\}/);
    if (jsonMatch) {
      try { return JSON.parse(jsonMatch[0]); } catch { /* fall through */ }
    }
    const clean = rawText.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
    try {
      const p = JSON.parse(clean);
      if (p.answer !== undefined) return p;
    } catch { /* fall through */ }
    return { answer: clean || rawText };
  }
}

export async function callAI(prompt, apiKey, providerOverride) {
  if (!apiKey) {
    throw new Error('API key not configured. Add it in extension settings.');
  }

  const provider = providerOverride || detectProvider(apiKey);
  let lastError = null;

  for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
    try {
      if (provider === 'gemini') {
        return await callGeminiAPI(prompt, apiKey);
      }
      return await callGroqAPI(prompt, apiKey);
    } catch (error) {
      lastError = error;
      if (error.message.includes('429') && attempt < MAX_RETRIES - 1) {
        await new Promise((r) => setTimeout(r, RETRY_DELAY * Math.pow(2, attempt)));
        continue;
      }
      if (attempt === MAX_RETRIES - 1) throw lastError;
    }
  }
  throw lastError || new Error('AI request failed');
}

export async function extractProfileFromResume(resumeText, apiKey, providerOverride) {
  const prompt = `Extract ALL structured profile data from this resume. Return ONLY valid JSON with these exact keys (use empty string "" if not found, never null):
{"fullName":"","email":"","phone":"","address":"","city":"","state":"","postalCode":"","country":"","gender":"","dateOfBirth":"","bio":"","preferredRole":"","linkedin":"","github":"","portfolio":"","instagram":"","facebook":"","twitter":"","skills":"","experience":"","education":"","school":"","major":"","certifications":"","currentCompany":"","currentRole":"","yearsOfExperience":"","salaryExpectations":"","noticePeriod":"","workAuthorization":"","languages":""}

Rules:
- "bio" should be a 2-3 sentence professional summary
- "skills" should be comma-separated
- "experience" should summarize work history
- "education" should include degree, institution, year
- "school" is the university/college name only
- "major" is the field of study only
- "languages" should be comma-separated
- Extract ALL social links found (linkedin, github, portfolio, etc.)

RESUME TEXT:
${(resumeText || '').slice(0, 3000)}`;

  const result = await callAI(prompt, apiKey, providerOverride);

  // The result may come as {answer: "..."} or as the profile object directly
  if (result.answer) {
    try {
      const parsed = typeof result.answer === 'string' ? JSON.parse(result.answer) : result.answer;
      if (parsed.fullName !== undefined) return parsed;
    } catch { /* fall through */ }
    return result;
  }

  // Check if result itself is the profile object
  if (result.fullName !== undefined) return result;
  return result;
}

export async function generateAnswer(question, profile, resumeText, jobDescription, apiKey, provider) {
  const { buildQuestionPrompt } = await import('./prompts.js');
  const prompt = buildQuestionPrompt(question, profile, resumeText, jobDescription);
  return callAI(prompt, apiKey, provider);
}

export async function generateCoverLetter(profile, resumeText, jobDescription, apiKey, provider) {
  const { buildCoverLetterPrompt } = await import('./prompts.js');
  const prompt = buildCoverLetterPrompt(profile, resumeText, jobDescription);
  return callAI(prompt, apiKey, provider);
}

export async function generateSummary(profile, resumeText, jobDescription, apiKey, provider) {
  const { buildSummaryPrompt } = await import('./prompts.js');
  const prompt = buildSummaryPrompt(profile, resumeText, jobDescription);
  return callAI(prompt, apiKey, provider);
}
