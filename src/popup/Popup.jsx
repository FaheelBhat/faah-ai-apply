import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ActionButtons from './components/ActionButtons';
import StatusArea from './components/StatusArea';
import Notification from './components/Notification';

export default function Popup() {
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [notification, setNotification] = useState(null);
  const [hasProfile, setHasProfile] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [tokenUsage, setTokenUsage] = useState({ totalPrompt: 0, totalCompletion: 0, totalCalls: 0 });
  const [tokenLimit, setTokenLimit] = useState(100000);

  useEffect(() => {
    checkSetup();
  }, []);

  async function checkSetup() {
    try {
      const result = await chrome.storage.local.get(['faah_profile', 'faah_api_key', 'faah_token_usage', 'faah_settings']);
      setHasProfile(!!result.faah_profile?.fullName);
      setHasApiKey(!!result.faah_api_key);
      if (result.faah_token_usage) setTokenUsage(result.faah_token_usage);
      if (result.faah_settings?.tokenLimit) setTokenLimit(result.faah_settings.tokenLimit);
    } catch {
      setHasProfile(false);
      setHasApiKey(false);
    }
  }

  function showNotification(type, message) {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 4000);
  }

  async function ensureContentScript(tabId) {
    try {
      await chrome.tabs.sendMessage(tabId, { action: 'PING' });
    } catch {
      await chrome.scripting.executeScript({
        target: { tabId },
        files: ['content.js'],
      });
      await new Promise((r) => setTimeout(r, 200));
    }
  }

  async function handleFillForm() {
    if (!hasProfile) {
      showNotification('error', 'Please set up your profile first.');
      return;
    }

    setStatus({ type: 'loading', message: 'Filling form fields...' });

    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab) throw new Error('No active tab found');

      await ensureContentScript(tab.id);
      const response = await chrome.tabs.sendMessage(tab.id, { action: 'FILL_FORM' });

      if (response?.success) {
        const msg = `Filled ${response.filledCount} of ${response.totalDetected} fields`;
        setStatus({ type: 'success', message: msg });
        showNotification('success', msg);
      } else {
        setStatus({ type: 'error', message: response?.error || 'No fields found on this page' });
        showNotification('error', response?.error || 'No fillable fields found.');
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Could not connect to page' });
      showNotification('error', 'Cannot access this page. Try refreshing.');
    }
  }

  async function handleGenerateAI() {
    if (!hasProfile) {
      showNotification('error', 'Please set up your profile first.');
      return;
    }
    if (!hasApiKey) {
      showNotification('error', 'Please add your API key in settings.');
      return;
    }

    setStatus({ type: 'loading', message: 'Generating AI answers...' });

    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab) throw new Error('No active tab found');

      await ensureContentScript(tab.id);
      const response = await chrome.tabs.sendMessage(tab.id, { action: 'GENERATE_AI_ANSWERS' });

      if (response?.success) {
        setStatus({ type: 'success', message: `Generated ${response.answeredCount} AI answers` });
        showNotification('success', `Generated ${response.answeredCount} AI answers!`);
      } else {
        setStatus({ type: 'error', message: response?.error || 'No questions found on this page' });
        showNotification('error', response?.error || 'No open-ended questions detected.');
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Could not connect to page' });
      showNotification('error', 'Cannot access this page. Try refreshing.');
    }
  }

  async function handleSmartFill() {
    if (!hasProfile) {
      showNotification('error', 'Please set up your profile first.');
      return;
    }

    setStatus({ type: 'loading', message: 'Smart filling...' });

    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab) throw new Error('No active tab found');

      await ensureContentScript(tab.id);
      const response = await chrome.tabs.sendMessage(tab.id, { action: 'SMART_FILL' });

      if (response?.success) {
        const parts = [];
        if (response.filledCount) parts.push(`${response.filledCount} fields filled`);
        if (response.answeredCount) parts.push(`${response.answeredCount} AI answers`);
        const msg = parts.join(', ');
        setStatus({ type: 'success', message: msg });
        showNotification('success', msg);
      } else {
        setStatus({ type: 'error', message: response?.error || 'Nothing to fill' });
        showNotification('error', response?.error || 'No fields or questions found.');
      }
    } catch (error) {
      setStatus({ type: 'error', message: 'Could not connect to page' });
      showNotification('error', 'Cannot access this page. Try refreshing.');
    }
  }

  function handleOpenSettings() {
    chrome.runtime.openOptionsPage();
  }

  async function handleSaveProfile() {
    chrome.runtime.openOptionsPage();
  }

  return (
    <div className="w-[380px] min-h-[520px] bg-dark-950 text-white flex flex-col">
      <Header />

      <div className="flex-1 px-4 pb-4 flex flex-col gap-3">
        <div className="card animate-fade-in">
          <div className="flex items-center gap-2 mb-3">
            <div
              className={`w-2 h-2 rounded-full ${
                hasProfile && hasApiKey
                  ? 'bg-emerald-400'
                  : hasProfile
                    ? 'bg-yellow-400'
                    : 'bg-red-400'
              }`}
            />
            <span className="text-sm text-dark-300">
              {hasProfile && hasApiKey
                ? 'Ready to fill forms'
                : hasProfile
                  ? 'API key not configured'
                  : 'Profile not set up'}
            </span>
          </div>
          <StatusArea status={status} />
        </div>

        <ActionButtons
          onFillForm={handleFillForm}
          onGenerateAI={handleGenerateAI}
          onSmartFill={handleSmartFill}
          onSaveProfile={handleSaveProfile}
          onOpenSettings={handleOpenSettings}
          isLoading={status.type === 'loading'}
        />

        <div className="mt-auto pt-2">
          <div className="card !p-2.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg className="w-3.5 h-3.5 text-dark-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
              </svg>
              <span className="text-xs text-dark-400">
                Tokens: <span className="text-dark-200 font-medium">{((tokenUsage?.totalPrompt || 0) + (tokenUsage?.totalCompletion || 0)).toLocaleString()}</span>
                <span className="text-dark-600"> / {(tokenLimit / 1000).toFixed(0)}k</span>
              </span>
            </div>
            <span className="text-xs text-dark-500">{(tokenUsage?.totalCalls || 0)} calls</span>
          </div>
          <p className="text-xs text-dark-600 text-center mt-1.5">
            Faah AI Apply v1.0.0
          </p>
        </div>
      </div>

      {notification && (
        <Notification type={notification.type} message={notification.message} />
      )}
    </div>
  );
}
