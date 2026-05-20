# Faah AI Apply - Chrome Extension

AI-powered job application autofill extension. Automatically fills forms using your saved profile and AI-generated answers via Groq or Gemini API.

## Features

- **One-click autofill** — detects and fills name, email, phone, LinkedIn, GitHub, skills, etc.
- **AI-generated answers** — uses Groq (Llama 3.1) or Gemini to answer open-ended questions
- **BYOK** — Bring Your Own Key. Supports Groq (free) and Google Gemini
- **Resume parsing** — upload PDF, extract text for AI context
- **Smart field detection** — scoring-based matching using labels, placeholders, aria-labels
- **Never auto-submits** — only fills fields, never clicks submit
- **Works on** — LinkedIn, Indeed, Naukri, Greenhouse, Lever, Workday, and any job portal

## How to Run

### 1. Install Dependencies

```bash
cd "d:\faheel projects\faheelai browser agent\faa ai extension"
npm install
```

### 2. Build the Extension

```bash
npm run build
```

This generates the `dist/` folder — the fully built, ready-to-load extension.

### 3. Load in Chrome

1. Open Chrome → go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top-right)
3. Click **"Load unpacked"**
4. Select the `dist/` folder from this project

### 4. Set Up Your Profile

1. Click the extension icon in Chrome toolbar
2. Click **Settings** or **Profile**
3. Fill in your personal & professional info
4. Upload your resume PDF (optional — improves AI answers)
5. API key is pre-configured (Groq). You can change it in Settings tab.

### 5. Use It

1. Go to any job application page (LinkedIn, Indeed, etc.)
2. Click the extension icon
3. Click **"Fill Form"** → fills basic fields from your profile
4. Click **"Generate AI Answers"** → AI fills open-ended questions

## API Key Setup

Your Groq API key is pre-configured. To use your own or switch providers:

| Provider | Key Prefix | Get Key |
|----------|-----------|---------|
| **Groq** (recommended, free) | `gsk_...` | [console.groq.com/keys](https://console.groq.com/keys) |
| **Google Gemini** | `AI...` | [aistudio.google.com](https://aistudio.google.com/app/apikey) |

The provider is auto-detected from the key prefix.

## Development

```bash
# Watch mode (rebuilds on file changes)
npm run dev

# After changes, reload the extension in chrome://extensions/
```

## Project Structure

```
src/
  popup/        → Extension popup UI (React)
  options/      → Settings/profile page (React)
  content/      → Content script (field detection + filling)
  background/   → Service worker (AI API calls)
  ai/           → Gemini/Groq API integration
  utils/        → Resume parser, helpers
  storage/      → Chrome storage utilities
  styles/       → Tailwind CSS
public/
  manifest.json → Chrome Extension manifest
  icons/        → Extension icons
```

## Tech Stack

- React 18 + Vite 5
- Tailwind CSS
- Chrome Extension Manifest V3
- Groq API (Llama 3.1 8B Instant) / Gemini 2.0 Flash
- pdfjs-dist (resume parsing)
- esbuild (content/background bundling)
