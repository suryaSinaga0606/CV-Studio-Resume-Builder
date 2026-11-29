/**
 * CV Studio - Live Preview Manager
 */
import { store } from './state.js';
import { templates } from './templates.js';
import { FONT_OPTIONS, DENSITY_OPTIONS } from './config.js';

class PreviewManager {
  constructor() {
    this.container = null;
    this.sheetElement = null;
    this.zoom = 100;
    this.pageIndicator = null;
  }

  init(containerSelector, sheetSelector, pageIndicatorSelector) {
    this.container = document.querySelector(containerSelector);
    this.sheetElement = document.querySelector(sheetSelector);
    this.pageIndicator = document.querySelector(pageIndicatorSelector);

    // Subscribe to state updates
    store.subscribe(() => {
      this.render();
    });

    this.render();
  }

  setZoom(percent) {
    this.zoom = Math.max(50, Math.min(150, percent));
    if (this.sheetElement) {
      this.sheetElement.style.transform = `scale(${this.zoom / 100})`;
      this.sheetElement.style.transformOrigin = 'top center';
    }
    const zoomText = document.getElementById('zoom-percentage');
    if (zoomText) {
      zoomText.textContent = `${this.zoom}%`;
    }
  }

  zoomIn() {
    this.setZoom(this.zoom + 10);
  }

  zoomOut() {
    this.setZoom(this.zoom - 10);
  }

  zoomReset() {
    this.setZoom(100);
  }

  applyStyles(settings) {
    if (!this.sheetElement) return;

    // 1. Accent color
    const accent = settings.accentColor || '#1e3a8a';
    this.sheetElement.style.setProperty('--cv-accent', accent);
    this.sheetElement.style.setProperty('--cv-accent-soft', `${accent}18`);
    this.sheetElement.style.setProperty('--cv-accent-medium', `${accent}38`);

    // 2. Font family
    const font = settings.fontFamily || 'Inter';
    const fontObj = FONT_OPTIONS.find(f => f.id === font);
    const fontVal = fontObj ? fontObj.fontFamily : `'${font}', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;

    this.sheetElement.style.fontFamily = fontVal;
    this.sheetElement.style.setProperty('--cv-font-family', fontVal);
    this.sheetElement.style.setProperty('--font-sans', fontVal);
    this.sheetElement.style.setProperty('--font-heading', fontVal);
    this.sheetElement.style.setProperty('--font-serif', fontVal);

    // 3. Density Control (--cv-font-scale & --cv-spacing-scale)
    const densityId = settings.density || settings.spacing || 'normal';
    const densityObj = DENSITY_OPTIONS.find(d => d.id === densityId) || DENSITY_OPTIONS[1];

    this.sheetElement.style.fontSize = densityObj.fontSize;
    this.sheetElement.style.setProperty('--cv-font-scale', densityObj.fontScale);
    this.sheetElement.style.setProperty('--cv-spacing-scale', densityObj.spacingScale);
    this.sheetElement.setAttribute('data-density', densityObj.id);
  }

  render() {
    if (!this.sheetElement) return;
    const state = store.getState();
    const templateName = state.settings?.template || 'ats-classic';

    const renderer = templates[templateName] || templates['corp-elite'] || templates['ats-classic'];
    if (typeof renderer === 'function') {
      this.sheetElement.innerHTML = renderer(state);
    }

    // Apply styles to sheet container and inner template
    this.applyStyles(state.settings || {});

    const innerTmpl = this.sheetElement.querySelector('.cv-template');
    if (innerTmpl) {
      const accent = state.settings?.accentColor || '#1e3a8a';
      const font = state.settings?.fontFamily || 'Inter';
      const fontObj = FONT_OPTIONS.find(f => f.id === font);
      const fontVal = fontObj ? fontObj.fontFamily : `'${font}', -apple-system, sans-serif`;
      const densityId = state.settings?.density || state.settings?.spacing || 'normal';
      const densityObj = DENSITY_OPTIONS.find(d => d.id === densityId) || DENSITY_OPTIONS[1];

      innerTmpl.style.setProperty('--cv-accent', accent);
      innerTmpl.style.setProperty('--cv-accent-soft', `${accent}18`);
      innerTmpl.style.setProperty('--cv-accent-medium', `${accent}38`);
      innerTmpl.style.setProperty('--cv-font-family', fontVal);
      innerTmpl.style.setProperty('--font-sans', fontVal);
      innerTmpl.style.setProperty('--font-heading', fontVal);
      innerTmpl.style.setProperty('--font-serif', fontVal);
      innerTmpl.style.setProperty('--cv-font-scale', densityObj.fontScale);
      innerTmpl.style.setProperty('--cv-spacing-scale', densityObj.spacingScale);
      innerTmpl.style.fontFamily = fontVal;
      innerTmpl.setAttribute('data-density', densityObj.id);
    }

    // Refresh Lucide icons inside preview
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons({
        attrs: {
          'stroke-width': 1.8
        },
        nameAttr: 'data-lucide'
      });
    }

    this.calculatePages();
  }

  calculatePages() {
    if (!this.sheetElement || !this.pageIndicator) return;

    // Real A4 height in px at standard 96 DPI: 297mm ≈ 1122.5px
    const a4HeightPx = 1122.5;
    const currentHeight = this.sheetElement.scrollHeight;
    const pageCount = Math.max(1, Math.ceil((currentHeight + 10) / a4HeightPx));

    if (this.pageIndicator) {
      this.pageIndicator.innerHTML = `
        <span class="page-badge">
          <i data-lucide="file-text"></i> ${pageCount} Halaman (A4)
        </span>
      `;
      if (window.lucide) {
        window.lucide.createIcons();
      }
    }
  }
}

export const previewManager = new PreviewManager();

