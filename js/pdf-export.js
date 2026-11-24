/**
 * CV Studio - PDF Export & Print Engine
 */
import { store } from './state.js';

export const pdfExporter = {
  /**
   * Export the CV container directly to a crisp A4 PDF using html2pdf
   */
  async exportPDF(onProgress) {
    const element = document.getElementById('cv-sheet');
    if (!element) {
      throw new Error('Element CV Sheet tidak ditemukan');
    }

    const state = store.getState();
    const rawName = state.personal?.fullName?.trim() || 'CV_Studio';
    const cleanName = rawName.replace(/[^a-zA-Z0-9_\-]/g, '_');
    const filename = `${cleanName}_CV.pdf`;

    if (typeof onProgress === 'function') {
      onProgress(true, 'Menyiapkan layout dokumen A4...');
    }

    // Save previous inline styles
    const prevTransform = element.style.getPropertyValue('transform');
    const prevTransformPriority = element.style.getPropertyPriority('transform');
    const prevOrigin = element.style.transformOrigin;

    // Apply strict export formatting
    element.classList.add('is-exporting-pdf');
    element.style.setProperty('transform', 'none', 'important');
    element.style.transformOrigin = 'top left';

    try {
      // Configuration for html2pdf
      const opt = {
        margin: 0, // Zero margin; exact A4 margins handled inside templates
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: 2, // 2x resolution for retina-sharp text and graphics
          useCORS: true,
          letterRendering: true,
          scrollY: 0,
          scrollX: 0,
          windowWidth: 794 // Exact standard A4 width at 96 DPI
        },
        jsPDF: {
          unit: 'mm',
          format: 'a4',
          orientation: 'portrait',
          compress: true
        },
        pagebreak: {
          mode: ['avoid-all', 'css', 'legacy']
        }
      };

      if (window.html2pdf) {
        await window.html2pdf().set(opt).from(element).save();
      } else {
        // Fallback to browser print dialog
        window.print();
      }

      if (typeof onProgress === 'function') {
        onProgress(false, 'PDF berhasil diunduh!');
      }
      return filename;
    } catch (err) {
      console.error('PDF generation error:', err);
      if (typeof onProgress === 'function') {
        onProgress(false, 'Terjadi kesalahan saat mengekspor PDF.');
      }
      throw err;
    } finally {
      // Restore view transforms
      element.classList.remove('is-exporting-pdf');
      if (prevTransform) {
        element.style.setProperty('transform', prevTransform, prevTransformPriority);
      } else {
        element.style.removeProperty('transform');
      }
      element.style.transformOrigin = prevOrigin;
    }
  },

  /**
   * Print directly with browser native print dialog
   */
  print() {
    window.print();
  }
};

