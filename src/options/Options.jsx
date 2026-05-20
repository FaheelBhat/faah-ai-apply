import React, { useState, useEffect } from 'react';
import TabNavigation from './components/TabNavigation';
import PersonalForm from './components/PersonalForm';
import ProfessionalForm from './components/ProfessionalForm';
import ResumeUpload from './components/ResumeUpload';
import SettingsForm from './components/SettingsForm';

const TABS = ['Personal', 'Professional', 'Resume', 'Settings'];

export default function Options() {
  const [activeTab, setActiveTab] = useState('Personal');
  const [profile, setProfile] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    country: '',
    gender: '',
    dateOfBirth: '',
    bio: '',
    preferredRole: '',
    linkedin: '',
    github: '',
    portfolio: '',
    instagram: '',
    facebook: '',
    twitter: '',
    skills: '',
    experience: '',
    education: '',
    school: '',
    major: '',
    certifications: '',
    currentCompany: '',
    currentRole: '',
    yearsOfExperience: '',
    salaryExpectations: '',
    currentCTC: '',
    expectedCTC: '',
    preferredLocation: '',
    noticePeriod: '',
    workAuthorization: '',
    languages: '',
    age: '',
    pronouns: '',
    maritalStatus: '',
    nationality: '',
    addressLine2: '',
    landmark: '',
    hometown: '',
    timezone: '',
    degree: '',
    cgpa: '',
    percentage: '',
    graduationYear: '',
    achievements: '',
    employmentType: '',
    experienceMonths: '',
    responsibilities: '',
    softSkills: '',
    programmingLanguages: '',
    frameworks: '',
    tools: '',
    relocation: '',
    workMode: '',
    shiftPreference: '',
    expectedJoiningDate: '',
    preferredIndustry: '',
    drivingLicense: '',
    ethnicity: '',
    disabilityStatus: '',
    veteranStatus: '',
    hobbies: '',
    volunteerWork: '',
    referenceName: '',
    referenceEmail: '',
    referencePhone: '',
    referenceCompany: '',
    referenceRelationship: '',
    referralCode: '',
    additionalInfo: '',
    behance: '',
    dribbble: '',
    kaggle: '',
    medium: '',
    devto: '',
    stackoverflow: '',
    leetcode: '',
    hackerrank: '',
    codechef: '',
    codeforces: '',
    youtube: '',
  });
  const [resumeText, setResumeText] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [settings, setSettings] = useState({
    autofillDelay: 100,
    enableAI: true,
    humanLikeTyping: true,
    tokenLimit: 100000,
  });
  const [notification, setNotification] = useState(null);
  const [saving, setSaving] = useState(false);
  const [tokenUsage, setTokenUsage] = useState({ totalPrompt: 0, totalCompletion: 0, totalCalls: 0 });

  useEffect(() => {
    loadData();
    loadTokenUsage();
  }, []);

  async function loadTokenUsage() {
    try {
      const result = await chrome.storage.local.get(['faah_token_usage']);
      if (result.faah_token_usage) setTokenUsage(result.faah_token_usage);
    } catch { /* ignore */ }
  }

  async function loadData() {
    try {
      const result = await chrome.storage.local.get([
        'faah_profile',
        'faah_resume_text',
        'faah_api_key',
        'faah_settings',
      ]);

      if (result.faah_profile) {
        setProfile((prev) => ({ ...prev, ...result.faah_profile }));
      }
      if (result.faah_resume_text) {
        setResumeText(result.faah_resume_text);
      }
      if (result.faah_api_key) {
        setApiKey(result.faah_api_key);
      }
      if (result.faah_settings) {
        setSettings((prev) => ({ ...prev, ...result.faah_settings }));
      }
    } catch (err) {
      showNotification('error', 'Failed to load saved data.');
    }
  }

  function showNotification(type, message) {
    setNotification({ type, message });
    setTimeout(() => setNotification(null), 3000);
  }

  function updateProfile(field, value) {
    setProfile((prev) => ({ ...prev, [field]: value }));
  }

  function updateSettings(field, value) {
    setSettings((prev) => ({ ...prev, [field]: value }));
  }

  function autoFillFromResume(extractedProfile) {
    setProfile((prev) => {
      const merged = { ...prev };
      for (const [key, val] of Object.entries(extractedProfile)) {
        if (val && typeof val === 'string' && val.trim() && key in merged) {
          merged[key] = val.trim();
        }
      }
      return merged;
    });
    setActiveTab('Personal');
  }

  async function handleResetUsage() {
    try {
      await chrome.runtime.sendMessage({ action: 'RESET_TOKEN_USAGE' });
      setTokenUsage({ totalPrompt: 0, totalCompletion: 0, totalCalls: 0, history: [] });
      showNotification('success', 'Token usage reset.');
    } catch { showNotification('error', 'Failed to reset usage.'); }
  }

  async function handleSave() {
    setSaving(true);
    try {
      await chrome.storage.local.set({
        faah_profile: profile,
        faah_resume_text: resumeText,
        faah_api_key: apiKey,
        faah_settings: settings,
      });
      showNotification('success', 'All data saved successfully!');
    } catch (err) {
      showNotification('error', 'Failed to save data. Please try again.');
    } finally {
      setSaving(false);
    }
  }

  async function handleClearData() {
    if (window.confirm('Are you sure you want to clear all saved data? This cannot be undone.')) {
      try {
        await chrome.storage.local.clear();
        setProfile({
          fullName: '',
          email: '',
          phone: '',
          address: '',
          city: '',
          state: '',
          postalCode: '',
          country: '',
          gender: '',
          dateOfBirth: '',
          bio: '',
          preferredRole: '',
          linkedin: '',
          github: '',
          portfolio: '',
          instagram: '',
          facebook: '',
          twitter: '',
          skills: '',
          experience: '',
          education: '',
          school: '',
          major: '',
          certifications: '',
          currentCompany: '',
          currentRole: '',
          yearsOfExperience: '',
          salaryExpectations: '',
          currentCTC: '',
          expectedCTC: '',
          preferredLocation: '',
          noticePeriod: '',
          workAuthorization: '',
          languages: '',
          age: '',
          pronouns: '',
          maritalStatus: '',
          nationality: '',
          addressLine2: '',
          landmark: '',
          hometown: '',
          timezone: '',
          degree: '',
          cgpa: '',
          percentage: '',
          graduationYear: '',
          achievements: '',
          employmentType: '',
          experienceMonths: '',
          responsibilities: '',
          softSkills: '',
          programmingLanguages: '',
          frameworks: '',
          tools: '',
          relocation: '',
          workMode: '',
          shiftPreference: '',
          expectedJoiningDate: '',
          preferredIndustry: '',
          drivingLicense: '',
          ethnicity: '',
          disabilityStatus: '',
          veteranStatus: '',
          hobbies: '',
          volunteerWork: '',
          referenceName: '',
          referenceEmail: '',
          referencePhone: '',
          referenceCompany: '',
          referenceRelationship: '',
          referralCode: '',
          additionalInfo: '',
          behance: '',
          dribbble: '',
          kaggle: '',
          medium: '',
          devto: '',
          stackoverflow: '',
          leetcode: '',
          hackerrank: '',
          codechef: '',
          codeforces: '',
          youtube: '',
        });
        setResumeText('');
        setApiKey('');
        setSettings({ autofillDelay: 100, enableAI: true, humanLikeTyping: true, tokenLimit: 100000 });
        showNotification('success', 'All data cleared.');
      } catch {
        showNotification('error', 'Failed to clear data.');
      }
    }
  }

  return (
    <div className="min-h-screen bg-dark-950 text-white">
      <div className="max-w-3xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center shadow-lg shadow-brand-600/30">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Faah AI Apply Settings</h1>
            <p className="text-dark-400 text-sm">Configure your profile and preferences</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <TabNavigation tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Tab Content */}
        <div className="mt-6 animate-fade-in">
          {activeTab === 'Personal' && (
            <PersonalForm profile={profile} onUpdate={updateProfile} />
          )}
          {activeTab === 'Professional' && (
            <ProfessionalForm profile={profile} onUpdate={updateProfile} />
          )}
          {activeTab === 'Resume' && (
            <ResumeUpload
              resumeText={resumeText}
              onResumeTextChange={setResumeText}
              showNotification={showNotification}
              onAutoFillProfile={autoFillFromResume}
            />
          )}
          {activeTab === 'Settings' && (
            <SettingsForm
              settings={settings}
              onUpdateSettings={updateSettings}
              apiKey={apiKey}
              onApiKeyChange={setApiKey}
              tokenUsage={tokenUsage}
              onResetUsage={handleResetUsage}
            />
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 mt-8 pt-6 border-t border-dark-800">
          <button onClick={handleSave} disabled={saving} className="btn-primary flex-1">
            {saving ? (
              <>
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Saving...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                Save All
              </>
            )}
          </button>
          <button onClick={handleClearData} className="btn-danger">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
            </svg>
            Clear Data
          </button>
        </div>
      </div>

      {/* Notification Toast */}
      {notification && (
        <div
          className={`fixed bottom-6 right-6 px-5 py-3 rounded-lg shadow-2xl text-white text-sm flex items-center gap-2 animate-slide-up z-50 ${
            notification.type === 'success' ? 'bg-emerald-600' : 'bg-red-600'
          }`}
        >
          {notification.type === 'success' ? (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          ) : (
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
          )}
          {notification.message}
        </div>
      )}
    </div>
  );
}
