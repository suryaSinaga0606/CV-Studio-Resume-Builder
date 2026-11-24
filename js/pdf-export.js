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

    // Save previous transform (zoom)
    const originalTransform = element.style.transform;
    element.style.transform = 'none';

    try {
      // Configuration for html2pdf
      const opt = {
        margin: [0, 0, 0, 0], // Margins handled inside CV templates for exact edge-to-edge layouts
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: 2, // 2x resolution for retina-sharp text and graphics
          useCORS: true,
          letterRendering: true,
          scrollY: 0
        },
        jsPDF: {
          unit: 'mm',
          format: 'a4',
          orientation: 'portrait'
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
      // Restore zoom transform
      element.style.transform = originalTransform;
    }
  },

  /**
   * Print directly with browser native print dialog
   */
  print() {
    window.print();
  }
};

