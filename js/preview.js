/**
 * CV Studio - Live Preview Manager
 */
import { store } from './state.js';
import { templates } from './templates.js';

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

    // Set accent color
    const accent = settings.accentColor || '#4f46e5';
    this.sheetElement.style.setProperty('--cv-accent', accent);
    
    // Calculate light tint for backgrounds
    this.sheetElement.style.setProperty('--cv-accent-soft', `${accent}15`);
    this.sheetElement.style.setProperty('--cv-accent-medium', `${accent}35`);

    // Set Font Family
    const font = settings.fontFamily || 'Inter';
    this.sheetElement.style.fontFamily = `'${font}', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`;

    // Set Font Size multiplier
    const fontSizeMap = {
      small: '13px',
      medium: '14.5px',
      large: '16px'
    };
    this.sheetElement.style.fontSize = fontSizeMap[settings.fontSize] || '14.5px';

    // Set Spacing
    const spacingMap = {
      compact: '0.85',
      normal: '1',
      relaxed: '1.2'
    };
    this.sheetElement.style.setProperty('--cv-spacing-scale', spacingMap[settings.spacing] || '1');
  }

  render() {
    if (!this.sheetElement) return;
    const state = store.getState();
    const templateName = state.settings?.template || 'modern';

    this.applyStyles(state.settings || {});

    const renderer = templates[templateName] || templates.modern;
    this.sheetElement.innerHTML = renderer(state);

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

