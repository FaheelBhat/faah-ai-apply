import React from 'react';

export default function SettingsForm({ settings, onUpdateSettings, apiKey, onApiKeyChange, tokenUsage, onResetUsage }) {
  const detectedProvider = apiKey
    ? apiKey.startsWith('gsk_')
      ? 'Groq (Llama 3.1 8B Instant)'
      : apiKey.startsWith('AI')
        ? 'Google Gemini 2.0 Flash'
        : 'Groq (auto-detected)'
    : 'None';

  const totalTokens = (tokenUsage?.totalPrompt || 0) + (tokenUsage?.totalCompletion || 0);
  const tokenLimit = settings.tokenLimit || 100000;
  const usagePercent = Math.min((totalTokens / tokenLimit) * 100, 100);
  const barColor = usagePercent > 80 ? 'bg-red-500' : usagePercent > 50 ? 'bg-yellow-500' : 'bg-emerald-500';

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold text-white mb-4">Settings</h2>

      {/* AI Mode Section */}
      <div className="card">
        <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <svg className="w-4 h-4 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
          </svg>
          AI Mode
        </h3>
        <p className="text-xs text-dark-400 mb-3">
          Choose how AI answers are generated. API mode uses your API key. Browser Session uses your logged-in AI tabs.
        </p>

        <div className="grid grid-cols-2 gap-2 mb-4">
          <button
            onClick={() => onUpdateSettings('aiMode', 'api')}
            className={`p-3 rounded-lg border text-sm font-medium transition-all text-left ${
              (settings.aiMode || 'api') === 'api'
                ? 'border-brand-500 bg-brand-500/10 text-brand-400'
                : 'border-dark-700 bg-dark-800 text-dark-400 hover:border-dark-600'
            }`}
          >
            <span className="block font-semibold">API Mode</span>
            <span className="text-xs opacity-70">Use API key (Groq / Gemini)</span>
          </button>
          <button
            onClick={() => onUpdateSettings('aiMode', 'browser')}
            className={`p-3 rounded-lg border text-sm font-medium transition-all text-left ${
              settings.aiMode === 'browser'
                ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400'
                : 'border-dark-700 bg-dark-800 text-dark-400 hover:border-dark-600'
            }`}
          >
            <span className="block font-semibold">Browser Session</span>
            <span className="text-xs opacity-70">Use logged-in AI tabs</span>
          </button>
        </div>

        {settings.aiMode === 'browser' && (
          <div>
            <label className="input-label">AI Provider</label>
            <select
              className="input-field"
              value={settings.aiProvider || 'auto'}
              onChange={(e) => onUpdateSettings('aiProvider', e.target.value)}
            >
              <option value="auto">Auto (Smart Routing)</option>
              <option value="gemini">Gemini</option>
              <option value="chatgpt">ChatGPT</option>
              <option value="claude">Claude</option>
              <option value="perplexity">Perplexity</option>
            </select>
            <p className="text-xs text-dark-500 mt-1">
              {(settings.aiProvider || 'auto') === 'auto'
                ? 'Auto routes: Job apps → Gemini, Coding → ChatGPT, Research → Perplexity, Reasoning → Claude'
                : `Will use your open ${settings.aiProvider} tab. Make sure you're logged in.`}
            </p>
            <div className="mt-3 p-3 bg-dark-800 rounded-lg">
              <p className="text-xs text-dark-400 leading-relaxed">
                <strong className="text-emerald-400">How it works:</strong> Open any supported AI website in a browser tab and stay logged in.
                The extension will inject prompts into the chat and capture responses — <strong className="text-dark-200">no API key needed</strong>.
                <br /><br />
                <strong className="text-dark-200">Supported:</strong> Gemini, ChatGPT, Claude, Perplexity
              </p>
            </div>
          </div>
        )}
      </div>

      {/* API Key Section — shown prominently in API mode, compact in browser mode */}
      <div className="card">
        <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <svg className="w-4 h-4 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25a3 3 0 013 3m3 0a6 6 0 01-7.029 5.912c-.563-.097-1.159.026-1.563.43L10.5 17.25H8.25v2.25H6v2.25H2.25v-2.818c0-.597.237-1.17.659-1.591l6.499-6.499c.404-.404.527-1 .43-1.563A6 6 0 1121.75 8.25z" />
          </svg>
          API Provider {settings.aiMode === 'browser' && <span className="text-xs text-dark-500 font-normal">(fallback)</span>}
        </h3>
        {settings.aiMode !== 'browser' && (
          <p className="text-xs text-dark-400 mb-3">
            Bring Your Own Key — supports Groq (free, fast) and Google Gemini. Provider is auto-detected from key prefix.
          </p>
        )}
        <div>
          <label className="input-label">API Key</label>
          <input
            type="password"
            className="input-field font-mono"
            placeholder="gsk_... (Groq) or AI... (Gemini)"
            value={apiKey}
            onChange={(e) => onApiKeyChange(e.target.value)}
          />
        </div>
        <div className="mt-2 flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${apiKey ? 'bg-emerald-400' : 'bg-dark-600'}`} />
          <span className="text-xs text-dark-400">
            Provider: <span className="text-dark-200">{detectedProvider}</span>
          </span>
        </div>
        {settings.aiMode !== 'browser' && (
          <div className="mt-3 p-3 bg-dark-800 rounded-lg">
            <p className="text-xs text-dark-400 leading-relaxed">
              <strong className="text-dark-200">Groq (recommended):</strong> Free tier, fast inference, low cost. Get key at{' '}
              <a href="https://console.groq.com/keys" target="_blank" rel="noreferrer" className="text-brand-400 hover:underline">
                console.groq.com/keys
              </a>
              <br />
              <strong className="text-dark-200">Gemini:</strong> Google AI, free tier available. Get key at{' '}
              <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noreferrer" className="text-brand-400 hover:underline">
                aistudio.google.com
              </a>
            </p>
          </div>
        )}
      </div>

      {/* Token Usage Section */}
      <div className="card">
        <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <svg className="w-4 h-4 text-brand-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
          </svg>
          Token Usage
        </h3>

        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-dark-400">
                {totalTokens.toLocaleString()} / {tokenLimit.toLocaleString()} tokens
              </span>
              <span className="text-dark-400">{usagePercent.toFixed(1)}%</span>
            </div>
            <div className="h-2 bg-dark-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all ${barColor}`}
                style={{ width: `${usagePercent}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-2 bg-dark-800 rounded-lg">
              <p className="text-lg font-bold text-white">{(tokenUsage?.totalCalls || 0).toLocaleString()}</p>
              <p className="text-xs text-dark-500">API Calls</p>
            </div>
            <div className="text-center p-2 bg-dark-800 rounded-lg">
              <p className="text-lg font-bold text-blue-400">{(tokenUsage?.totalPrompt || 0).toLocaleString()}</p>
              <p className="text-xs text-dark-500">Prompt Tokens</p>
            </div>
            <div className="text-center p-2 bg-dark-800 rounded-lg">
              <p className="text-lg font-bold text-emerald-400">{(tokenUsage?.totalCompletion || 0).toLocaleString()}</p>
              <p className="text-xs text-dark-500">Completion Tokens</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <label className="input-label mb-0">Token Limit</label>
              <p className="text-xs text-dark-500">AI calls stop when limit is reached</p>
            </div>
            <input
              type="number"
              className="input-field w-32 text-right"
              min="10000"
              max="1000000"
              step="10000"
              value={settings.tokenLimit || 100000}
              onChange={(e) => onUpdateSettings('tokenLimit', parseInt(e.target.value) || 100000)}
            />
          </div>

          <button
            onClick={onResetUsage}
            className="text-xs text-dark-500 hover:text-dark-300 transition-colors"
          >
            Reset usage counter
          </button>
        </div>
      </div>

      {/* Behavior Settings */}
      <div className="card">
        <h3 className="text-sm font-semibold text-white mb-3">Autofill Behavior</h3>

        <div className="space-y-4">
          <div>
            <label className="input-label">Typing Delay (ms)</label>
            <input
              type="number"
              className="input-field w-32"
              min="0"
              max="500"
              value={settings.autofillDelay}
              onChange={(e) => onUpdateSettings('autofillDelay', parseInt(e.target.value) || 0)}
            />
            <p className="text-xs text-dark-500 mt-1">
              Delay between keystrokes for human-like behavior. Set 0 for instant fill.
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white">Enable AI Answers</p>
              <p className="text-xs text-dark-500">Use AI for open-ended questions</p>
            </div>
            <button
              onClick={() => onUpdateSettings('enableAI', !settings.enableAI)}
              className={`w-11 h-6 rounded-full transition-colors relative ${
                settings.enableAI ? 'bg-brand-600' : 'bg-dark-700'
              }`}
            >
              <div
                className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${
                  settings.enableAI ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white">Human-like Typing</p>
              <p className="text-xs text-dark-500">Simulate natural typing speed</p>
            </div>
            <button
              onClick={() => onUpdateSettings('humanLikeTyping', !settings.humanLikeTyping)}
              className={`w-11 h-6 rounded-full transition-colors relative ${
                settings.humanLikeTyping ? 'bg-brand-600' : 'bg-dark-700'
              }`}
            >
              <div
                className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-transform ${
                  settings.humanLikeTyping ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
