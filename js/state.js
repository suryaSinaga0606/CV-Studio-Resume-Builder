/**
 * CV Studio - Reactive State Management
 */
import { storage } from './storage.js';

class StateStore {
  constructor() {
    this.data = storage.loadData();
    this.subscribers = new Set();
    this.activeSection = 'personal';
    this.zoomLevel = 100;
    this.previewMode = 'desktop'; // 'desktop' or 'mobile-preview'
    this.autoSaveTimer = null;
  }

  getState() {
    return this.data;
  }

  subscribe(callback) {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  notify(source = 'general') {
    this.subscribers.forEach(cb => cb(this.data, source));
    this.triggerAutoSave();
  }

  triggerAutoSave() {
    if (this.autoSaveTimer) clearTimeout(this.autoSaveTimer);
    this.autoSaveTimer = setTimeout(() => {
      storage.saveData(this.data);
      const activeId = storage.getActiveProfileId();
      storage.saveCurrentProfileData(activeId, this.data);
    }, 400);
  }

  updatePersonal(field, value) {
    if (!this.data.personal) this.data.personal = {};
    this.data.personal[field] = value;
    this.notify('personal');
  }

  updateSummary(value) {
    this.data.summary = value;
    this.notify('summary');
  }

  updateSetting(field, value) {
    if (!this.data.settings) this.data.settings = {};
    this.data.settings[field] = value;
    this.notify('settings');
  }

  // Generic dynamic list manipulation
  addListItem(listKey, itemData) {
    const newItem = {
      id: `${listKey.slice(0, 3)}-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      ...itemData
    };
    if (!Array.isArray(this.data[listKey])) {
      this.data[listKey] = [];
    }
    this.data[listKey].push(newItem);
    this.notify(listKey);
    return newItem;
  }

  updateListItem(listKey, id, field, value) {
    const item = this.data[listKey]?.find(i => i.id === id);
    if (item) {
      item[field] = value;
      this.notify(listKey);
    }
  }

  removeListItem(listKey, id) {
    if (Array.isArray(this.data[listKey])) {
      this.data[listKey] = this.data[listKey].filter(i => i.id !== id);
      this.notify(listKey);
    }
  }

  moveListItem(listKey, id, direction) {
    if (!Array.isArray(this.data[listKey])) return;
    const index = this.data[listKey].findIndex(i => i.id === id);
    if (index === -1) return;
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= this.data[listKey].length) return;

    const items = [...this.data[listKey]];
    const [moved] = items.splice(index, 1);
    items.splice(targetIndex, 0, moved);
    this.data[listKey] = items;
    this.notify(listKey);
  }

  // Profile Completion Percentage Calculator (0% - 100%)
  calculateCompletionRate() {
    let score = 0;
    const d = this.data;

    // Personal info (max 30 pts)
    if (d.personal?.fullName?.trim()) score += 8;
    if (d.personal?.jobTitle?.trim()) score += 6;
    if (d.personal?.email?.trim()) score += 6;
    if (d.personal?.phone?.trim()) score += 5;
    if (d.personal?.location?.trim()) score += 5;

    // Summary (max 15 pts)
    if (d.summary?.trim() && d.summary.length > 30) score += 15;
    else if (d.summary?.trim()) score += 8;

    // Experience (max 25 pts)
    if (d.experience?.length >= 2) score += 25;
    else if (d.experience?.length === 1) score += 15;

    // Education (max 15 pts)
    if (d.education?.length >= 1) score += 15;

    // Skills (max 10 pts)
    if (d.skills?.length >= 4) score += 10;
    else if (d.skills?.length >= 1) score += 5;

    // Bonus items (Projects, Certifications, Awards, etc: max 5 pts)
    const hasBonus = (d.projects?.length || 0) + (d.certifications?.length || 0) + (d.awards?.length || 0);
    if (hasBonus > 0) score += 5;

    return Math.min(100, score);
  }

  // Load new state completely with sanitization
  setState(newData) {
    this.data = storage.sanitizeData(JSON.parse(JSON.stringify(newData)));
    storage.saveData(this.data);
    this.notify('all');
  }
}

export const store = new StateStore();
