/**
 * CV Studio - Storage Management & Multi-Profile Support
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
        // Try migrating from legacy v1 key
        const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
        if (legacyRaw) {
          raw = legacyRaw;
        } else {
          // First visit: initialize with rich demo data
          this.saveData(DEMO_CV_DATA);
          return JSON.parse(JSON.stringify(DEMO_CV_DATA));
        }
      }
      const parsed = JSON.parse(raw);
      // Clean merge with default empty schema to guarantee all new sections exist
      const merged = {
        ...EMPTY_CV_DATA,
        ...parsed,
        personal: { ...EMPTY_CV_DATA.personal, ...(parsed.personal || {}) },
        experience: Array.isArray(parsed.experience) ? parsed.experience : [],
        education: Array.isArray(parsed.education) ? parsed.education : [],
        skills: Array.isArray(parsed.skills) ? parsed.skills : [],
        projects: Array.isArray(parsed.projects) ? parsed.projects : [],
        certifications: Array.isArray(parsed.certifications) ? parsed.certifications : [],
        languages: Array.isArray(parsed.languages) ? parsed.languages : [],
        awards: Array.isArray(parsed.awards) ? parsed.awards : (DEMO_CV_DATA.awards || []),
        organizations: Array.isArray(parsed.organizations) ? parsed.organizations : (DEMO_CV_DATA.organizations || []),
        volunteering: Array.isArray(parsed.volunteering) ? parsed.volunteering : [],
        publications: Array.isArray(parsed.publications) ? parsed.publications : [],
        references: Array.isArray(parsed.references) ? parsed.references : [],
        customSections: Array.isArray(parsed.customSections) ? parsed.customSections : [],
        settings: { ...EMPTY_CV_DATA.settings, ...(parsed.settings || {}) }
      };

      // Ensure template exists in our catalog, fallback to 'corp-elite' if old template id
      const validTemplateIds = [
        'ats-classic', 'ats-modern', 'ats-executive', 'ats-graduate',
        'corp-elite', 'corp-business', 'corp-modern', 'corp-senior',
        'creative-editorial', 'creative-studio', 'creative-tech', 'creative-contemporary',
        'spec-academic', 'spec-engineering', 'spec-international', 'spec-entry'
      ];
      if (!validTemplateIds.includes(merged.settings.template)) {
        // map old 4 templates to new counterparts
        const mapOld = {
          minimalist: 'ats-classic',
          modern: 'corp-modern',
          professional: 'corp-elite',
          creative: 'creative-tech'
        };
        merged.settings.template = mapOld[merged.settings.template] || 'corp-elite';
      }

      return merged;
    } catch (err) {
      console.error('Error reading localStorage:', err);
      return JSON.parse(JSON.stringify(DEMO_CV_DATA));
    }
  },

  /**
   * Save CV data to LocalStorage
   */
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

  /**
   * Reset CV data to empty state
   */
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

  /**
   * Load clean Demo Data
   */
  loadDemo() {
    const demo = JSON.parse(JSON.stringify(DEMO_CV_DATA));
    this.saveData(demo);
    return demo;
  },

  /**
   * Export current CV data as JSON file
   */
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

  /**
   * Multiple CV Profiles Management
   */
  getProfilesList() {
    try {
      const raw = localStorage.getItem(PROFILES_KEY);
      if (!raw) {
        return [{ id: 'default', name: 'Profil Utama' }];
      }
      return JSON.parse(raw);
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

  switchProfile(profileId) {
    const key = `cv_profile_data_${profileId}`;
    const raw = localStorage.getItem(key);
    if (raw) {
      const data = JSON.parse(raw);
      this.saveData(data);
      this.setActiveProfileId(profileId);
      return data;
    }
    // If not found, use current data as base
    this.setActiveProfileId(profileId);
    return this.loadData();
  },

  saveCurrentProfileData(profileId, data) {
    localStorage.setItem(`cv_profile_data_${profileId}`, JSON.stringify(data));
  },

  /**
   * Theme preferences
   */
  getTheme() {
    return localStorage.getItem(THEME_KEY) || 'light';
  },

  setTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
  }
};
