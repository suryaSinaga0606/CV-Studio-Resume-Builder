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
    }, 400);
  }

  updatePersonal(field, value) {
    this.data.personal[field] = value;
    this.notify('personal');
  }

  updateSummary(value) {
    this.data.summary = value;
    this.notify('summary');
  }

  updateSetting(field, value) {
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

  reorderList(listKey, fromIndex, toIndex) {
    if (!this.data[listKey] || fromIndex < 0 || toIndex < 0) return;
    const items = [...this.data[listKey]];
    const [moved] = items.splice(fromIndex, 1);
    items.splice(toIndex, 0, moved);
    this.data[listKey] = items;
    this.notify(listKey);
  }

  // Load new state
  setState(newData) {
    this.data = JSON.parse(JSON.stringify(newData));
    storage.saveData(this.data);
    this.notify('all');
  }
}

export const store = new StateStore();
