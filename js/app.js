/**
 * CV Studio - Main Application Controller (Stage 1 Enhanced)
 * Integrates 16 Template Gallery Filtering, Multi-Profiles, FAQ Accordions, and Modal Switcher
 */
import { store } from './state.js';
import { storage } from './storage.js';
import { formController } from './form.js';
import { previewManager } from './preview.js';
import { pdfExporter } from './pdf-export.js';
import { TEMPLATES, TEMPLATE_CATEGORIES } from './config.js';

class App {
  constructor() {
    this.currentView = 'landing';
    this.currentMobileTab = 'form';
    this.activeGalleryCategory = 'all';
    this.activeModalCategory = 'all';
  }

  init() {
    this.setupTheme();
    this.setupNavigation();
    this.setupMobileTabs();
    this.setupToolbarActions();
    this.setupModals();
    this.setupAutoSaveIndicator();
    this.setupLandingTemplateGallery();
    this.setupFAQ();
    this.setupProfileSwitcher();

    // Initialize form and preview
    formController.init();
    previewManager.init('#preview-viewport', '#cv-sheet', '#preview-page-indicator');
    formController.populateAllFields();

    // Hash routing
    if (window.location.hash === '#builder') {
      this.switchView('builder');
    }

    if (window.lucide) {
      window.lucide.createIcons();
    }

    console.log('CV Studio Stage 1 initialized successfully.');
  }

  // --- VIEW SWITCHING ---
  switchView(viewName) {
    this.currentView = viewName;
    const landingSection = document.getElementById('landing-page');
    const builderSection = document.getElementById('builder-dashboard');

    if (viewName === 'builder') {
      landingSection.classList.add('hidden');
      builderSection.classList.remove('hidden');
      window.location.hash = '#builder';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        previewManager.render();
        formController.updateCompletionIndicator();
        if (window.lucide) window.lucide.createIcons();
      }, 50);
    } else {
      builderSection.classList.add('hidden');
      landingSection.classList.remove('hidden');
      history.pushState(null, '', window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (window.lucide) window.lucide.createIcons();
    }
  }

  // --- THEME MANAGEMENT ---
  setupTheme() {
    const savedTheme = storage.getTheme();
    this.applyTheme(savedTheme);

    document.querySelectorAll('.btn-theme-toggle').forEach(btn => {
      btn.onclick = () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        this.applyTheme(next);
        storage.setTheme(next);
        this.showToast(`Mode ${next === 'dark' ? 'Gelap' : 'Terang'} aktif`);
      };
    });
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    document.querySelectorAll('.theme-icon').forEach(icon => {
      icon.setAttribute('data-lucide', theme === 'dark' ? 'sun' : 'moon');
    });
    if (window.lucide) window.lucide.createIcons();
  }

  // --- ROUTING & NAVIGATION ---
  setupNavigation() {
    document.querySelectorAll('.btn-open-builder').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const template = btn.dataset.template;
        if (template) {
          store.updateSetting('template', template);
          formController.renderCustomizerSettings();
        }
        this.switchView('builder');
      });
    });

    document.querySelectorAll('.btn-back-home').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.switchView('landing');
      });
    });

    document.querySelectorAll('a[href^="#"]:not([href="#builder"]):not([href="#"])').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = anchor.getAttribute('href').substring(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          if (this.currentView !== 'landing') {
            this.switchView('landing');
          }
          setTimeout(() => {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        }
      });
    });
  }

  // --- LANDING PAGE TEMPLATE GALLERY FILTERING ---
  setupLandingTemplateGallery() {
    const filterContainer = document.getElementById('template-filter-tabs');
    const galleryGrid = document.getElementById('templates-gallery-grid');
    if (!filterContainer || !galleryGrid) return;

    // Render filter buttons
    filterContainer.innerHTML = TEMPLATE_CATEGORIES.map(cat => `
      <button type="button" class="filter-tab-btn ${this.activeGalleryCategory === cat.id ? 'active' : ''}" data-category="${cat.id}">
        ${cat.name}
      </button>
    `).join('');

    filterContainer.querySelectorAll('.filter-tab-btn').forEach(btn => {
      btn.onclick = () => {
        this.activeGalleryCategory = btn.dataset.category;
        filterContainer.querySelectorAll('.filter-tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.renderLandingGalleryGrid();
      };
    });

    this.renderLandingGalleryGrid();
  }

  renderLandingGalleryGrid() {
    const galleryGrid = document.getElementById('templates-gallery-grid');
    if (!galleryGrid) return;

    const filtered = this.activeGalleryCategory === 'all'
      ? TEMPLATES
      : TEMPLATES.filter(t => t.category === this.activeGalleryCategory);

    galleryGrid.innerHTML = filtered.map(t => `
      <div class="template-card" data-template="${t.id}">
        <div class="template-thumb-wrap">
          <img src="${t.thumbnail}" alt="${t.name}" loading="lazy" />
          <span class="template-badge">${t.badge}</span>
        </div>
        <div class="template-info">
          <div>
            <h3 class="template-name">${t.name}</h3>
            <p class="template-desc">${t.tagline}</p>
          </div>
          <button type="button" class="btn btn-outline btn-sm btn-open-builder" data-template="${t.id}" style="width: 100%;">
            Gunakan Template Ini &rarr;
          </button>
        </div>
      </div>
    `).join('');

    // Rebind open builder buttons in gallery
    galleryGrid.querySelectorAll('.btn-open-builder').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        store.updateSetting('template', btn.dataset.template);
        formController.renderCustomizerSettings();
        this.switchView('builder');
      };
    });
  }

  // --- FAQ SECTION ---
  setupFAQ() {
    document.querySelectorAll('.faq-question').forEach(q => {
      q.onclick = () => {
        const item = q.closest('.faq-item');
        const wasActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
        if (!wasActive) item.classList.add('active');
      };
    });
  }

  // --- MULTI-PROFILE MANAGEMENT ---
  setupProfileSwitcher() {
    const select = document.getElementById('profile-switcher-select');
    if (!select) return;

    const renderSelect = () => {
      const list = storage.getProfilesList();
      const active = storage.getActiveProfileId();
      select.innerHTML = `
        ${list.map(p => `<option value="${p.id}" ${p.id === active ? 'selected' : ''}>${p.name}</option>`).join('')}
        <option value="__create_new__">+ Buat Profil Baru...</option>
      `;
    };

    renderSelect();

    select.onchange = () => {
      if (select.value === '__create_new__') {
        const name = prompt('Masukkan nama profil baru (misal: Resume Manager / IT Specialist):');
        if (name && name.trim()) {
          const list = storage.getProfilesList();
          const newId = `profile_${Date.now()}`;
          list.push({ id: newId, name: name.trim() });
          storage.saveProfileList(list);
          storage.setActiveProfileId(newId);
          // Save current state as baseline for new profile
          storage.saveCurrentProfileData(newId, store.getState());
          renderSelect();
          this.showToast(`Profil "${name.trim()}" berhasil dibuat.`, 'success');
        } else {
          renderSelect();
        }
      } else {
        const newProfileData = storage.switchProfile(select.value);
        store.setState(newProfileData);
        this.showToast(`Beralih ke profil: ${select.options[select.selectedIndex].text}`, 'info');
      }
    };
  }

  // --- MOBILE RESPONSIVE TABS ---
  setupMobileTabs() {
    const tabForm = document.getElementById('mobile-tab-form');
    const tabPreview = document.getElementById('mobile-tab-preview');
    const leftPanel = document.querySelector('.builder-left-panel');
    const rightPanel = document.querySelector('.builder-right-panel');

    if (!tabForm || !tabPreview) return;

    tabForm.onclick = () => {
      this.currentMobileTab = 'form';
      tabForm.classList.add('active');
      tabPreview.classList.remove('active');
      leftPanel.classList.remove('mobile-hidden');
      rightPanel.classList.add('mobile-hidden');
    };

    tabPreview.onclick = () => {
      this.currentMobileTab = 'preview';
      tabPreview.classList.add('active');
      tabForm.classList.remove('active');
      leftPanel.classList.add('mobile-hidden');
      rightPanel.classList.remove('mobile-hidden');
      previewManager.render();
    };
  }

  // --- TOOLBAR & ACTIONS ---
  setupToolbarActions() {
    document.getElementById('btn-zoom-in')?.addEventListener('click', () => previewManager.zoomIn());
    document.getElementById('btn-zoom-out')?.addEventListener('click', () => previewManager.zoomOut());
    document.getElementById('btn-zoom-reset')?.addEventListener('click', () => previewManager.zoomReset());

    document.getElementById('btn-print-cv')?.addEventListener('click', () => {
      pdfExporter.print();
    });

    document.querySelectorAll('.btn-download-pdf').forEach(btn => {
      btn.onclick = async () => {
        const originalContent = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = `<span class="spinner-sm"></span> Membuat PDF...`;

        try {
          const filename = await pdfExporter.exportPDF((loading, message) => {
            this.showToast(message, loading ? 'info' : 'success');
          });
          this.showToast(`Berhasil mengunduh ${filename}`, 'success');
        } catch (err) {
          this.showToast('Gagal membuat PDF. Coba gunakan tombol Cetak (Print).', 'error');
        } finally {
          btn.disabled = false;
          btn.innerHTML = originalContent;
          if (window.lucide) window.lucide.createIcons();
        }
      };
    });

    document.getElementById('btn-save-cv')?.addEventListener('click', () => {
      const ok = storage.saveData(store.getState());
      if (ok) this.showToast('Data CV berhasil disimpan.', 'success');
    });

    document.getElementById('btn-load-demo')?.addEventListener('click', () => {
      this.showConfirm(
        'Muat Contoh Data Profesional?',
        'Formulir saat ini akan ditimpa dengan profil eksekutif lengkap (16 template, sertifikasi, publikasi, dll).',
        () => {
          const demo = storage.loadDemo();
          store.setState(demo);
          this.showToast('Data profil eksekutif berhasil dimuat!', 'success');
        }
      );
    });

    document.getElementById('btn-clear-cv')?.addEventListener('click', () => {
      this.showConfirm(
        'Kosongkan Seluruh Formulir?',
        'Seluruh data isian akan direset menjadi formulir kosong.',
        () => {
          const empty = storage.clearData();
          store.setState(empty);
          this.showToast('Formulir berhasil dibersihkan.', 'info');
        }
      );
    });

    document.getElementById('btn-export-json')?.addEventListener('click', () => {
      storage.exportJSON(store.getState());
      this.showToast('File backup JSON berhasil diunduh.', 'success');
    });

    const fileInput = document.getElementById('input-import-json');
    if (fileInput) {
      document.getElementById('btn-import-json')?.addEventListener('click', () => fileInput.click());
      fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const parsed = JSON.parse(event.target.result);
            if (parsed.personal) {
              store.setState(parsed);
              this.showToast('Data cadangan berhasil diimpor!', 'success');
            } else {
              this.showToast('Format JSON tidak sesuai.', 'error');
            }
          } catch (err) {
            this.showToast('Gagal membaca file JSON.', 'error');
          }
        };
        reader.readAsText(file);
        fileInput.value = '';
      };
    }
  }

  // --- MODALS & DIALOGS ---
  setupModals() {
    const templateModal = document.getElementById('template-modal');
    const openBtns = document.querySelectorAll('.btn-open-template-modal');
    const closeBtn = document.getElementById('btn-close-template-modal');

    openBtns.forEach(b => {
      b.onclick = () => {
        this.renderTemplateModal();
        templateModal.classList.add('open');
      };
    });

    if (closeBtn) closeBtn.onclick = () => templateModal.classList.remove('open');
    templateModal?.addEventListener('click', (e) => {
      if (e.target === templateModal) templateModal.classList.remove('open');
    });

    const confirmModal = document.getElementById('confirm-modal');
    document.getElementById('btn-cancel-confirm')?.addEventListener('click', () => {
      confirmModal.classList.remove('open');
    });
  }

  renderTemplateModal() {
    const modalBody = document.querySelector('.modal-body');
    if (!modalBody) return;

    modalBody.innerHTML = `
      <div class="modal-filter-bar">
        ${TEMPLATE_CATEGORIES.map(c => `
          <button type="button" class="modal-filter-btn ${this.activeModalCategory === c.id ? 'active' : ''}" data-cat="${c.id}">
            ${c.name}
          </button>
        `).join('')}
      </div>
      <div id="template-modal-grid" class="template-modal-grid"></div>
    `;

    modalBody.querySelectorAll('.modal-filter-btn').forEach(btn => {
      btn.onclick = () => {
        this.activeModalCategory = btn.dataset.cat;
        modalBody.querySelectorAll('.modal-filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.renderModalGrid();
      };
    });

    this.renderModalGrid();
  }

  renderModalGrid() {
    const grid = document.getElementById('template-modal-grid');
    if (!grid) return;
    const current = store.getState().settings?.template || 'corp-elite';

    const filtered = this.activeModalCategory === 'all'
      ? TEMPLATES
      : TEMPLATES.filter(t => t.category === this.activeModalCategory);

    grid.innerHTML = filtered.map(t => `
      <div class="template-card-modal ${current === t.id ? 'active' : ''}" data-template="${t.id}">
        <div class="template-card-preview">
          <img src="${t.thumbnail}" alt="${t.name}" loading="lazy" />
          ${current === t.id ? `<span class="selected-badge"><i data-lucide="check"></i> Aktif</span>` : ''}
        </div>
        <div class="template-card-info">
          <h4>${t.name}</h4>
          <p>${t.tagline}</p>
          <span class="template-category-tag">${t.categoryName}</span>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.template-card-modal').forEach(card => {
      card.onclick = () => {
        const id = card.dataset.template;
        store.updateSetting('template', id);
        formController.renderCustomizerSettings();
        document.getElementById('template-modal').classList.remove('open');
        this.showToast(`Template diubah: ${TEMPLATES.find(x => x.id === id)?.name}`, 'info');
      };
    });

    if (window.lucide) window.lucide.createIcons();
  }

  showConfirm(title, message, onConfirm) {
    const modal = document.getElementById('confirm-modal');
    const titleEl = document.getElementById('confirm-modal-title');
    const msgEl = document.getElementById('confirm-modal-msg');
    const confirmBtn = document.getElementById('btn-ok-confirm');

    if (!modal) return;
    titleEl.textContent = title;
    msgEl.textContent = message;
    modal.classList.add('open');

    const handleConfirm = () => {
      modal.classList.remove('open');
      confirmBtn.removeEventListener('click', handleConfirm);
      if (typeof onConfirm === 'function') onConfirm();
    };

    confirmBtn.onclick = handleConfirm;
  }

  setupAutoSaveIndicator() {
    const statusEl = document.getElementById('autosave-status');
    window.addEventListener('cv_data_saved', () => {
      if (!statusEl) return;
      statusEl.innerHTML = `<i data-lucide="check"></i> <span>Tersimpan</span>`;
      statusEl.classList.add('saved');
      if (window.lucide) window.lucide.createIcons();
      setTimeout(() => {
        statusEl.classList.remove('saved');
      }, 2000);
    });
  }

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast-pill toast-${type}`;
    
    let iconName = 'info';
    if (type === 'success') iconName = 'check-circle-2';
    if (type === 'error') iconName = 'alert-triangle';

    toast.innerHTML = `<i data-lucide="${iconName}"></i><span>${message}</span>`;
    container.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 250);
    }, 3200);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.cvApp = new App();
  window.cvApp.init();
});
