/**
 * CV Studio - Storage Management
 */
import { EMPTY_CV_DATA, DEMO_CV_DATA } from './config.js';

const STORAGE_KEY = 'cv_studio_data_v1';
const THEME_KEY = 'cv_studio_theme';

export const storage = {
  /**
   * Load CV data from LocalStorage or initialize with DEMO_CV_DATA on first visit
   */
  loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        // First visit: load demo data so user immediately sees a rich preview
        this.saveData(DEMO_CV_DATA);
        return JSON.parse(JSON.stringify(DEMO_CV_DATA));
      }
      const parsed = JSON.parse(raw);
      // Merge with default schema to avoid missing fields
      return {
        ...EMPTY_CV_DATA,
        ...parsed,
        personal: { ...EMPTY_CV_DATA.personal, ...(parsed.personal || {}) },
        settings: { ...EMPTY_CV_DATA.settings, ...(parsed.settings || {}) }
      };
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
   * Clear CV data and reset to empty state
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
      a.download = `${name}_backup.json`;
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
   * Get theme (dark/light)
   */
  getTheme() {
    return localStorage.getItem(THEME_KEY) || 'light';
  },

  /**
   * Save theme (dark/light)
   */
  setTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
  }
};
