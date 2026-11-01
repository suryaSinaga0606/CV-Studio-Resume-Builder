/**
 * CV Studio - Main Application Controller
 */
import { store } from './state.js';
import { storage } from './storage.js';
import { formController } from './form.js';
import { previewManager } from './preview.js';
import { pdfExporter } from './pdf-export.js';
import { TEMPLATES } from './config.js';

class App {
  constructor() {
    this.currentView = 'landing'; // 'landing' | 'builder'
    this.currentMobileTab = 'form'; // 'form' | 'preview'
  }

  init() {
    this.setupTheme();
    this.setupNavigation();
    this.setupMobileTabs();
    this.setupToolbarActions();
    this.setupModals();
    this.setupAutoSaveIndicator();

    // Initialize modules
    formController.init();
    previewManager.init('#preview-viewport', '#cv-sheet', '#preview-page-indicator');
    formController.populateAllFields();

    // Handle deep link / hash navigation
    if (window.location.hash === '#builder') {
      this.switchView('builder');
    }

    // Refresh lucide icons
    if (window.lucide) {
      window.lucide.createIcons();
    }

    console.log('CV Studio initialized successfully.');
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
      // Rerender icons and preview
      setTimeout(() => {
        previewManager.render();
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

    const toggleBtns = document.querySelectorAll('.btn-theme-toggle');
    toggleBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        this.applyTheme(next);
        storage.setTheme(next);
        this.showToast(`Beralih ke mode ${next === 'dark' ? 'Gelap' : 'Terang'}`);
      });
    });
  }

  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const icons = document.querySelectorAll('.theme-icon');
    icons.forEach(icon => {
      icon.setAttribute('data-lucide', theme === 'dark' ? 'sun' : 'moon');
    });
    if (window.lucide) window.lucide.createIcons();
  }

  // --- ROUTING & NAVIGATION ---
  setupNavigation() {
    // Links to open Builder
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

    // Back to Landing Page
    document.querySelectorAll('.btn-back-home').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        this.switchView('landing');
      });
    });

    // Smooth scroll in landing page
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

  // --- MOBILE RESPONSIVE TABS ---
  setupMobileTabs() {
    const tabForm = document.getElementById('mobile-tab-form');
    const tabPreview = document.getElementById('mobile-tab-preview');
    const leftPanel = document.querySelector('.builder-left-panel');
    const rightPanel = document.querySelector('.builder-right-panel');

    if (!tabForm || !tabPreview) return;

    tabForm.addEventListener('click', () => {
      this.currentMobileTab = 'form';
      tabForm.classList.add('active');
      tabPreview.classList.remove('active');
      leftPanel.classList.remove('mobile-hidden');
      rightPanel.classList.add('mobile-hidden');
    });

    tabPreview.addEventListener('click', () => {
      this.currentMobileTab = 'preview';
      tabPreview.classList.add('active');
      tabForm.classList.remove('active');
      leftPanel.classList.add('mobile-hidden');
      rightPanel.classList.remove('mobile-hidden');
      // Re-trigger layout calculation
      previewManager.render();
    });
  }

  // --- TOOLBAR & ACTION BUTTONS ---
  setupToolbarActions() {
    // Zoom Controls
    document.getElementById('btn-zoom-in')?.addEventListener('click', () => previewManager.zoomIn());
    document.getElementById('btn-zoom-out')?.addEventListener('click', () => previewManager.zoomOut());
    document.getElementById('btn-zoom-reset')?.addEventListener('click', () => previewManager.zoomReset());

    // Print Button
    document.getElementById('btn-print-cv')?.addEventListener('click', () => {
      pdfExporter.print();
    });

    // Download PDF Button
    const downloadBtns = document.querySelectorAll('.btn-download-pdf');
    downloadBtns.forEach(btn => {
      btn.addEventListener('click', async () => {
        const originalContent = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = `<span class="spinner-sm"></span> Mengunduh PDF...`;

        try {
          const filename = await pdfExporter.exportPDF((loading, message) => {
            this.showToast(message, loading ? 'info' : 'success');
          });
          this.showToast(`Berhasil mengunduh ${filename}`, 'success');
        } catch (err) {
          this.showToast('Gagal membuat PDF. Coba gunakan fitur Cetak (Print).', 'error');
        } finally {
          btn.disabled = false;
          btn.innerHTML = originalContent;
          if (window.lucide) window.lucide.createIcons();
        }
      });
    });

    // Manual Save Button
    document.getElementById('btn-save-cv')?.addEventListener('click', () => {
      const success = storage.saveData(store.getState());
      if (success) {
        this.showToast('Data CV berhasil disimpan di browser Anda.', 'success');
      } else {
        this.showToast('Gagal menyimpan data.', 'error');
      }
    });

    // Load Demo Data Button
    document.getElementById('btn-load-demo')?.addEventListener('click', () => {
      this.showConfirm(
        'Muat Contoh Data?',
        'Data formulir Anda saat ini akan ditimpa dengan data contoh profil profesional. Lanjutkan?',
        () => {
          const demo = storage.loadDemo();
          store.setState(demo);
          this.showToast('Data contoh profesional berhasil dimuat!', 'success');
        }
      );
    });

    // Clear CV Button
    document.getElementById('btn-clear-cv')?.addEventListener('click', () => {
      this.showConfirm(
        'Kosongkan Seluruh Data CV?',
        'Seluruh informasi formulir Anda akan dihapus dan kembali ke keadaan kosong. Tindakan ini tidak dapat dibatalkan.',
        () => {
          const empty = storage.clearData();
          store.setState(empty);
          this.showToast('Seluruh formulir telah dibersihkan.', 'info');
        }
      );
    });

    // Backup JSON Export & Import
    document.getElementById('btn-export-json')?.addEventListener('click', () => {
      const ok = storage.exportJSON(store.getState());
      if (ok) this.showToast('File backup JSON berhasil diunduh.', 'success');
    });

    const fileInput = document.getElementById('input-import-json');
    if (fileInput) {
      document.getElementById('btn-import-json')?.addEventListener('click', () => {
        fileInput.click();
      });

      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const parsed = JSON.parse(event.target.result);
            if (parsed.personal) {
              store.setState(parsed);
              this.showToast('Data backup berhasil diimpor!', 'success');
            } else {
              this.showToast('Format file JSON tidak valid.', 'error');
            }
          } catch (err) {
            this.showToast('Gagal membaca file JSON.', 'error');
          }
        };
        reader.readAsText(file);
        fileInput.value = '';
      });
    }
  }

  // --- MODALS & DIALOGS ---
  setupModals() {
    // Template Chooser Modal
    const templateModal = document.getElementById('template-modal');
    const openTemplateBtns = document.querySelectorAll('.btn-open-template-modal');
    const closeTemplateBtn = document.getElementById('btn-close-template-modal');

    openTemplateBtns.forEach(b => {
      b.addEventListener('click', () => {
        this.renderTemplateModalGrid();
        templateModal.classList.add('open');
      });
    });

    if (closeTemplateBtn) {
      closeTemplateBtn.addEventListener('click', () => {
        templateModal.classList.remove('open');
      });
    }

    // Close on backdrop click
    templateModal?.addEventListener('click', (e) => {
      if (e.target === templateModal) {
        templateModal.classList.remove('open');
      }
    });

    // Confirmation Modal handlers
    const confirmModal = document.getElementById('confirm-modal');
    document.getElementById('btn-cancel-confirm')?.addEventListener('click', () => {
      confirmModal.classList.remove('open');
    });
  }

  renderTemplateModalGrid() {
    const grid = document.getElementById('template-modal-grid');
    if (!grid) return;
    const currentTemplate = store.getState().settings?.template || 'modern';

    grid.innerHTML = TEMPLATES.map(t => `
      <div class="template-card-modal ${currentTemplate === t.id ? 'active' : ''}" data-template="${t.id}">
        <div class="template-card-preview">
          <img src="${t.thumbnail}" alt="${t.name}" loading="lazy" />
          ${currentTemplate === t.id ? `<span class="selected-badge"><i data-lucide="check"></i> Sedang Dipakai</span>` : ''}
        </div>
        <div class="template-card-info">
          <h4>${t.name}</h4>
          <p>${t.tagline}</p>
          <span class="template-category-tag">${t.badge}</span>
        </div>
      </div>
    `).join('');

    grid.querySelectorAll('.template-card-modal').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.template;
        store.updateSetting('template', id);
        formController.renderCustomizerSettings();
        document.getElementById('template-modal').classList.remove('open');
        this.showToast(`Template diubah ke: ${TEMPLATES.find(x => x.id === id)?.name}`, 'info');
      });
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

  // --- AUTO-SAVE STATUS ---
  setupAutoSaveIndicator() {
    const statusEl = document.getElementById('autosave-status');
    window.addEventListener('cv_data_saved', () => {
      if (!statusEl) return;
      statusEl.innerHTML = `<i data-lucide="check-check"></i> <span>Tersimpan otomatis</span>`;
      statusEl.classList.add('saved');
      if (window.lucide) window.lucide.createIcons();
      setTimeout(() => {
        statusEl.classList.remove('saved');
      }, 2500);
    });
  }

  // --- TOAST NOTIFICATION ---
  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast-pill toast-${type}`;
    
    let iconName = 'info';
    if (type === 'success') iconName = 'check-circle-2';
    if (type === 'error') iconName = 'alert-triangle';

    toast.innerHTML = `
      <i data-lucide="${iconName}"></i>
      <span class="toast-text">${message}</span>
    `;

    container.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    // Fade out and remove
    setTimeout(() => {
      toast.classList.add('show');
    }, 10);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }
}

// Bootstrap on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  window.cvApp = new App();
  window.cvApp.init();
});
