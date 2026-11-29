/**
 * CV Studio - Storage Management & Robust Multi-Profile Engine
 */
import { EMPTY_CV_DATA, DEMO_CV_DATA } from './config.js';

const STORAGE_KEY = 'cv_studio_data_v2';
const LEGACY_STORAGE_KEY = 'cv_studio_data_v1';
const PROFILES_KEY = 'cv_studio_profiles_index';
const ACTIVE_PROFILE_KEY = 'cv_studio_active_profile';
const THEME_KEY = 'cv_studio_theme';

export const storage = {
  /**
   * Migrate and load CV data from LocalStorage
   */
  loadData() {
    try {
      let raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
        if (legacyRaw) {
          raw = legacyRaw;
        } else {
          this.saveData(DEMO_CV_DATA);
          return JSON.parse(JSON.stringify(DEMO_CV_DATA));
        }
      }
      const parsed = JSON.parse(raw);
      return this.sanitizeData(parsed);
    } catch (err) {
      console.error('Error reading localStorage:', err);
      return JSON.parse(JSON.stringify(DEMO_CV_DATA));
    }
  },

  sanitizeData(parsed) {
    const merged = {
      ...EMPTY_CV_DATA,
      ...(parsed || {}),
      personal: { ...EMPTY_CV_DATA.personal, ...(parsed?.personal || {}) },
      experience: Array.isArray(parsed?.experience) ? parsed.experience : [],
      education: Array.isArray(parsed?.education) ? parsed.education : [],
      skills: Array.isArray(parsed?.skills) ? parsed.skills : [],
      projects: Array.isArray(parsed?.projects) ? parsed.projects : [],
      certifications: Array.isArray(parsed?.certifications) ? parsed.certifications : [],
      languages: Array.isArray(parsed?.languages) ? parsed.languages : [],
      awards: Array.isArray(parsed?.awards) ? parsed.awards : [],
      organizations: Array.isArray(parsed?.organizations) ? parsed.organizations : [],
      volunteering: Array.isArray(parsed?.volunteering) ? parsed.volunteering : [],
      publications: Array.isArray(parsed?.publications) ? parsed.publications : [],
      references: Array.isArray(parsed?.references) ? parsed.references : [],
      customSections: Array.isArray(parsed?.customSections) ? parsed.customSections : [],
      settings: {
        ...EMPTY_CV_DATA.settings,
        ...(parsed?.settings || {}),
        language: parsed?.settings?.language === 'en' ? 'en' : 'id',
        showPhoto: typeof parsed?.settings?.showPhoto === 'boolean' ? parsed.settings.showPhoto : true,
        density: ['compact', 'normal', 'relaxed'].includes(parsed?.settings?.density)
          ? parsed.settings.density
          : (['compact', 'normal', 'relaxed'].includes(parsed?.settings?.spacing) ? parsed.settings.spacing : 'normal')
      }
    };

    const validTemplateIds = [
      'ats-classic', 'ats-modern', 'ats-executive', 'ats-graduate',
      'corp-elite', 'corp-business', 'corp-modern', 'corp-senior',
      'creative-editorial', 'creative-studio', 'creative-tech', 'creative-contemporary',
      'spec-academic', 'spec-engineering', 'spec-international', 'spec-entry'
    ];
    if (!validTemplateIds.includes(merged.settings.template)) {
      const mapOld = {
        minimalist: 'ats-classic',
        modern: 'corp-modern',
        professional: 'corp-elite',
        creative: 'creative-tech'
      };
      merged.settings.template = mapOld[merged.settings.template] || 'corp-elite';
    }

    return merged;
  },

  saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      window.dispatchEvent(new CustomEvent('cv_data_saved', { detail: { timestamp: new Date() } }));
      return true;
    } catch (err) {
      console.error('Error saving to localStorage:', err);
      return false;
    }
  },

  clearData() {
    try {
      const empty = JSON.parse(JSON.stringify(EMPTY_CV_DATA));
      this.saveData(empty);
      return empty;
    } catch (err) {
      console.error('Error clearing data:', err);
      return null;
    }
  },

  loadDemo() {
    const demo = JSON.parse(JSON.stringify(DEMO_CV_DATA));
    this.saveData(demo);
    return demo;
  },

  exportJSON(data) {
    try {
      const jsonStr = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const name = (data.personal?.fullName || 'CV').replace(/[^a-zA-Z0-9]/g, '_');
      const a = document.createElement('a');
      a.href = url;
      a.download = `${name}_CV_Backup.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      return true;
    } catch (err) {
      console.error('Export JSON error:', err);
      return false;
    }
  },

  /* Multi-Profile Management */
  getProfilesList() {
    try {
      const raw = localStorage.getItem(PROFILES_KEY);
      if (!raw) {
        return [{ id: 'default', name: 'Profil Utama' }];
      }
      const list = JSON.parse(raw);
      return Array.isArray(list) && list.length > 0 ? list : [{ id: 'default', name: 'Profil Utama' }];
    } catch (e) {
      return [{ id: 'default', name: 'Profil Utama' }];
    }
  },

  saveProfileList(list) {
    localStorage.setItem(PROFILES_KEY, JSON.stringify(list));
  },

  getActiveProfileId() {
    return localStorage.getItem(ACTIVE_PROFILE_KEY) || 'default';
  },

  setActiveProfileId(id) {
    localStorage.setItem(ACTIVE_PROFILE_KEY, id);
  },

  switchProfile(targetProfileId, currentData) {
    const currentActive = this.getActiveProfileId();
    // Save current active profile data first
    if (currentData) {
      this.saveCurrentProfileData(currentActive, currentData);
    }

    this.setActiveProfileId(targetProfileId);
    const key = `cv_profile_data_${targetProfileId}`;
    const raw = localStorage.getItem(key);
    if (raw) {
      try {
        const data = this.sanitizeData(JSON.parse(raw));
        this.saveData(data);
        return data;
      } catch (e) {
        console.error('Error parsing profile data:', e);
      }
    }

    // If profile has no specific saved data yet, copy current data as base
    if (currentData) {
      this.saveCurrentProfileData(targetProfileId, currentData);
      this.saveData(currentData);
      return currentData;
    }
    return this.loadData();
  },

  saveCurrentProfileData(profileId, data) {
    if (!profileId) return;
    localStorage.setItem(`cv_profile_data_${profileId}`, JSON.stringify(data));
  },

  getTheme() {
    return localStorage.getItem(THEME_KEY) || 'light';
  },

  setTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
  }
};
