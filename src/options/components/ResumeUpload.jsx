import React, { useRef, useState } from 'react';
import { extractTextFromPDF } from '../../utils/resumeParser';

export default function ResumeUpload({ resumeText, onResumeTextChange, showNotification, onAutoFillProfile }) {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [fileName, setFileName] = useState('');

  async function handleFileUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setFileName(file.name);

    try {
      const text = await extractTextFromPDF(file);
      onResumeTextChange(text);
      showNotification('success', `Resume parsed: ${text.split(' ').length} words extracted`);
    } catch (error) {
      showNotification('error', error.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleExtractProfile() {
    if (!resumeText?.trim()) {
      showNotification('error', 'Upload or paste resume text first.');
      return;
    }

    setExtracting(true);
    try {
      const result = await chrome.storage.local.get(['faah_api_key']);
      const apiKey = result.faah_api_key;
      if (!apiKey) {
        showNotification('error', 'API key not set. Go to Settings tab first.');
        return;
      }

      const response = await chrome.runtime.sendMessage({
        action: 'EXTRACT_PROFILE_FROM_RESUME',
        data: { resumeText, apiKey },
      });

      if (response?.error) {
        showNotification('error', response.error);
        return;
      }

      if (response?.fullName !== undefined) {
        onAutoFillProfile(response);
        showNotification('success', 'Profile auto-filled from resume!');
      } else if (response?.answer) {
        try {
          const parsed = typeof response.answer === 'string' ? JSON.parse(response.answer) : response.answer;
          if (parsed.fullName !== undefined) {
            onAutoFillProfile(parsed);
            showNotification('success', 'Profile auto-filled from resume!');
            return;
          }
        } catch { /* fall through */ }
        showNotification('error', 'Could not parse profile from resume. Try again.');
      } else {
        showNotification('error', 'Could not extract profile. Try again.');
      }
    } catch (error) {
      showNotification('error', error.message || 'Failed to extract profile.');
    } finally {
      setExtracting(false);
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-white mb-4">Resume</h2>

      <div className="card border-dashed border-2 border-dark-700 hover:border-brand-500 transition-colors">
        <div className="text-center py-6">
          <svg className="w-10 h-10 mx-auto text-dark-500 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m6.75 12l-3-3m0 0l-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
          </svg>
          <p className="text-dark-300 text-sm mb-2">
            {fileName || 'Upload your PDF resume'}
          </p>
          <p className="text-dark-500 text-xs mb-4">PDF files up to 10MB</p>
          <div className="flex gap-2 justify-center">
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading || extracting}
              className="btn-primary inline-flex"
            >
              {uploading ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Parsing...
                </>
              ) : (
                'Choose PDF File'
              )}
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={handleFileUpload}
          />
        </div>
      </div>

      {resumeText && (
        <button
          onClick={handleExtractProfile}
          disabled={extracting}
          className="btn-success w-full"
        >
          {extracting ? (
            <>
              <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Extracting with AI...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
              </svg>
              Auto-fill Profile from Resume (AI)
            </>
          )}
        </button>
      )}

      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="input-label mb-0">Extracted Resume Text</label>
          {resumeText && (
            <span className="text-xs text-dark-500">
              {resumeText.split(' ').length} words
            </span>
          )}
        </div>
        <textarea
          className="input-field min-h-[200px] font-mono text-xs"
          placeholder="Resume text will appear here after upload, or paste manually..."
          value={resumeText}
          onChange={(e) => onResumeTextChange(e.target.value)}
        />
        <p className="text-xs text-dark-500 mt-1">
          You can also paste your resume text manually here.
        </p>
      </div>
    </div>
  );
}
