const STORAGE_KEYS = {
  PROFILE: 'faah_profile',
  RESUME_TEXT: 'faah_resume_text',
  API_KEY: 'faah_api_key',
  SETTINGS: 'faah_settings',
  LAST_FILLED: 'faah_last_filled',
};

export async function saveProfile(profile) {
  return new Promise((resolve, reject) => {
    try {
      chrome.storage.local.set({ [STORAGE_KEYS.PROFILE]: profile }, () => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve(true);
        }
      });
    } catch (err) {
      reject(err);
    }
  });
}

export async function getProfile() {
  return new Promise((resolve, reject) => {
    try {
      chrome.storage.local.get([STORAGE_KEYS.PROFILE], (result) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve(result[STORAGE_KEYS.PROFILE] || null);
        }
      });
    } catch (err) {
      reject(err);
    }
  });
}

export async function saveResumeText(text) {
  return new Promise((resolve, reject) => {
    try {
      chrome.storage.local.set({ [STORAGE_KEYS.RESUME_TEXT]: text }, () => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve(true);
        }
      });
    } catch (err) {
      reject(err);
    }
  });
}

export async function getResumeText() {
  return new Promise((resolve, reject) => {
    try {
      chrome.storage.local.get([STORAGE_KEYS.RESUME_TEXT], (result) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve(result[STORAGE_KEYS.RESUME_TEXT] || '');
        }
      });
    } catch (err) {
      reject(err);
    }
  });
}

export async function saveApiKey(apiKey) {
  return new Promise((resolve, reject) => {
    try {
      chrome.storage.local.set({ [STORAGE_KEYS.API_KEY]: apiKey }, () => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve(true);
        }
      });
    } catch (err) {
      reject(err);
    }
  });
}

export async function getApiKey() {
  return new Promise((resolve, reject) => {
    try {
      chrome.storage.local.get([STORAGE_KEYS.API_KEY], (result) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve(result[STORAGE_KEYS.API_KEY] || '');
        }
      });
    } catch (err) {
      reject(err);
    }
  });
}

export async function saveSettings(settings) {
  return new Promise((resolve, reject) => {
    try {
      chrome.storage.local.set({ [STORAGE_KEYS.SETTINGS]: settings }, () => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve(true);
        }
      });
    } catch (err) {
      reject(err);
    }
  });
}

export async function getSettings() {
  return new Promise((resolve, reject) => {
    try {
      chrome.storage.local.get([STORAGE_KEYS.SETTINGS], (result) => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve(
            result[STORAGE_KEYS.SETTINGS] || {
              autofillDelay: 100,
              enableAI: true,
              humanLikeTyping: true,
            }
          );
        }
      });
    } catch (err) {
      reject(err);
    }
  });
}

export async function clearAllData() {
  return new Promise((resolve, reject) => {
    try {
      chrome.storage.local.clear(() => {
        if (chrome.runtime.lastError) {
          reject(new Error(chrome.runtime.lastError.message));
        } else {
          resolve(true);
        }
      });
    } catch (err) {
      reject(err);
    }
  });
}

export { STORAGE_KEYS };
