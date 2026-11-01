/**
 * CV Studio - Dynamic Form Controller
 */
import { store } from './state.js';
import { COLOR_PALETTES, FONT_OPTIONS, TEMPLATES } from './config.js';

export const formController = {
  init() {
    this.bindPersonalForm();
    this.bindSummaryForm();
    this.renderExperienceList();
    this.renderEducationList();
    this.renderSkillsList();
    this.renderProjectsList();
    this.renderCertificationsList();
    this.renderLanguagesList();
    this.renderCustomizerSettings();
    this.bindSectionAccordions();
    this.bindAddButtons();

    // Re-render dynamic lists when state updates from outside (like load demo / clear)
    store.subscribe((data, source) => {
      if (source === 'all') {
        this.populateAllFields();
      }
    });
  },

  populateAllFields() {
    const data = store.getState();
    // Personal fields
    Object.keys(data.personal || {}).forEach(k => {
      const input = document.getElementById(`field-${k}`);
      if (input && input.type !== 'file') {
        input.value = data.personal[k] || '';
      }
    });
    this.updatePhotoPreview(data.personal?.photo || '');

    // Summary
    const summaryInput = document.getElementById('field-summary');
    if (summaryInput) summaryInput.value = data.summary || '';

    // Lists
    this.renderExperienceList();
    this.renderEducationList();
    this.renderSkillsList();
    this.renderProjectsList();
    this.renderCertificationsList();
    this.renderLanguagesList();
    this.renderCustomizerSettings();
  },

  bindPersonalForm() {
    const personalFields = ['fullName', 'jobTitle', 'email', 'phone', 'location', 'linkedin', 'github', 'website'];
    personalFields.forEach(field => {
      const el = document.getElementById(`field-${field}`);
      if (el) {
        el.addEventListener('input', (e) => {
          store.updatePersonal(field, e.target.value);
        });
      }
    });

    // Photo file upload
    const photoInput = document.getElementById('field-photo');
    const photoRemoveBtn = document.getElementById('btn-remove-photo');

    if (photoInput) {
      photoInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 2 * 1024 * 1024) {
          alert('Ukuran foto maksimal 2MB.');
          return;
        }

        const reader = new FileReader();
        reader.onload = (event) => {
          const base64 = event.target.result;
          store.updatePersonal('photo', base64);
          this.updatePhotoPreview(base64);
        };
        reader.readAsDataURL(file);
      });
    }

    if (photoRemoveBtn) {
      photoRemoveBtn.addEventListener('click', () => {
        store.updatePersonal('photo', '');
        if (photoInput) photoInput.value = '';
        this.updatePhotoPreview('');
      });
    }
  },

  updatePhotoPreview(base64) {
    const previewImg = document.getElementById('photo-preview-img');
    const placeholder = document.getElementById('photo-placeholder');
    const removeBtn = document.getElementById('btn-remove-photo');

    if (base64) {
      if (previewImg) {
        previewImg.src = base64;
        previewImg.classList.remove('hidden');
      }
      if (placeholder) placeholder.classList.add('hidden');
      if (removeBtn) removeBtn.classList.remove('hidden');
    } else {
      if (previewImg) {
        previewImg.src = '';
        previewImg.classList.add('hidden');
      }
      if (placeholder) placeholder.classList.remove('hidden');
      if (removeBtn) removeBtn.classList.add('hidden');
    }
  },

  bindSummaryForm() {
    const summaryInput = document.getElementById('field-summary');
    if (summaryInput) {
      summaryInput.addEventListener('input', (e) => {
        store.updateSummary(e.target.value);
      });
    }
  },

  bindSectionAccordions() {
    document.querySelectorAll('.accordion-header').forEach(header => {
      header.addEventListener('click', () => {
        const item = header.closest('.accordion-item');
        const wasOpen = item.classList.contains('active');
        document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
        if (!wasOpen) {
          item.classList.add('active');
        }
      });
    });
  },

  bindAddButtons() {
    // Add Experience
    document.getElementById('btn-add-experience')?.addEventListener('click', () => {
      store.addListItem('experience', {
        company: '',
        position: '',
        startDate: '',
        endDate: '',
        isCurrent: false,
        description: ''
      });
      this.renderExperienceList();
    });

    // Add Education
    document.getElementById('btn-add-education')?.addEventListener('click', () => {
      store.addListItem('education', {
        institution: '',
        degree: '',
        field: '',
        startYear: '',
        endYear: '',
        gpa: '',
        description: ''
      });
      this.renderEducationList();
    });

    // Add Skill
    document.getElementById('btn-add-skill')?.addEventListener('click', () => {
      const nameInput = document.getElementById('quick-skill-name');
      const catInput = document.getElementById('quick-skill-cat');
      const lvlInput = document.getElementById('quick-skill-level');

      const name = nameInput ? nameInput.value.trim() : '';
      if (!name) return;

      store.addListItem('skills', {
        name: name,
        category: catInput ? catInput.value.trim() : 'Teknis',
        level: lvlInput ? lvlInput.value : 'Advanced'
      });

      if (nameInput) nameInput.value = '';
      this.renderSkillsList();
    });

    // Add Project
    document.getElementById('btn-add-project')?.addEventListener('click', () => {
      store.addListItem('projects', {
        name: '',
        description: '',
        technologies: '',
        projectUrl: '',
        githubUrl: ''
      });
      this.renderProjectsList();
    });

    // Add Certification
    document.getElementById('btn-add-certification')?.addEventListener('click', () => {
      store.addListItem('certifications', {
        name: '',
        issuer: '',
        issueDate: '',
        credentialUrl: ''
      });
      this.renderCertificationsList();
    });

    // Add Language
    document.getElementById('btn-add-language')?.addEventListener('click', () => {
      const nameInput = document.getElementById('quick-lang-name');
      const lvlInput = document.getElementById('quick-lang-level');
      const name = nameInput ? nameInput.value.trim() : '';
      if (!name) return;

      store.addListItem('languages', {
        name: name,
        level: lvlInput ? lvlInput.value : 'Professional'
      });

      if (nameInput) nameInput.value = '';
      this.renderLanguagesList();
    });
  },

  // RENDER DYNAMIC LISTS
  renderExperienceList() {
    const container = document.getElementById('experience-list');
    if (!container) return;
    const items = store.getState().experience || [];

    if (items.length === 0) {
      container.innerHTML = `<div class="empty-list-notice">Belum ada pengalaman kerja. Klik tombol di bawah untuk menambahkan.</div>`;
      return;
    }

    container.innerHTML = items.map((exp, index) => `
      <div class="dynamic-card" data-id="${exp.id}">
        <div class="card-top-row">
          <span class="card-badge-num">Pengalaman #${index + 1}</span>
          <button type="button" class="btn-icon-danger btn-remove-item" data-type="experience" data-id="${exp.id}" title="Hapus">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Posisi / Pekerjaan</label>
            <input type="text" class="input-ctrl" data-field="position" value="${escapeVal(exp.position)}" placeholder="Cth: Lead Frontend Developer" />
          </div>
          <div class="form-group">
            <label>Perusahaan / Institusi</label>
            <input type="text" class="input-ctrl" data-field="company" value="${escapeVal(exp.company)}" placeholder="Cth: PT Teknologi Modern" />
          </div>
        </div>
        <div class="grid-3">
          <div class="form-group">
            <label>Tanggal Mulai</label>
            <input type="month" class="input-ctrl" data-field="startDate" value="${escapeVal(exp.startDate)}" />
          </div>
          <div class="form-group">
            <label>Tanggal Selesai</label>
            <input type="month" class="input-ctrl" data-field="endDate" value="${escapeVal(exp.endDate)}" ${exp.isCurrent ? 'disabled' : ''} />
          </div>
          <div class="form-group checkbox-align">
            <label class="checkbox-label">
              <input type="checkbox" data-field="isCurrent" ${exp.isCurrent ? 'checked' : ''} />
              <span>Masih Bekerja Di Sini</span>
            </label>
          </div>
        </div>
        <div class="form-group">
          <label>Deskripsi & Pencapaian (Gunakan bullet point per baris)</label>
          <textarea class="textarea-ctrl" rows="3" data-field="description" placeholder="• Mengembangkan fitur X yang meningkatkan konversi 20%&#10;• Memimpin tim 5 orang">${escapeVal(exp.description)}</textarea>
        </div>
      </div>
    `).join('');

    this.bindDynamicCardEvents(container, 'experience');
  },

  renderEducationList() {
    const container = document.getElementById('education-list');
    if (!container) return;
    const items = store.getState().education || [];

    if (items.length === 0) {
      container.innerHTML = `<div class="empty-list-notice">Belum ada riwayat pendidikan. Klik tombol di bawah untuk menambahkan.</div>`;
      return;
    }

    container.innerHTML = items.map((edu, index) => `
      <div class="dynamic-card" data-id="${edu.id}">
        <div class="card-top-row">
          <span class="card-badge-num">Pendidikan #${index + 1}</span>
          <button type="button" class="btn-icon-danger btn-remove-item" data-type="education" data-id="${edu.id}" title="Hapus">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Nama Universitas / Sekolah</label>
            <input type="text" class="input-ctrl" data-field="institution" value="${escapeVal(edu.institution)}" placeholder="Cth: Universitas Indonesia" />
          </div>
          <div class="form-group">
            <label>Gelar (Degree)</label>
            <input type="text" class="input-ctrl" data-field="degree" value="${escapeVal(edu.degree)}" placeholder="Cth: Sarjana Komputer (S.Kom)" />
          </div>
        </div>
        <div class="grid-3">
          <div class="form-group">
            <label>Bidang Studi / Jurusan</label>
            <input type="text" class="input-ctrl" data-field="field" value="${escapeVal(edu.field)}" placeholder="Cth: Teknik Informatika" />
          </div>
          <div class="form-group">
            <label>Tahun Mulai - Lulus</label>
            <div class="input-group-split">
              <input type="text" class="input-ctrl" data-field="startYear" value="${escapeVal(edu.startYear)}" placeholder="2016" />
              <input type="text" class="input-ctrl" data-field="endYear" value="${escapeVal(edu.endYear)}" placeholder="2020" />
            </div>
          </div>
          <div class="form-group">
            <label>IPK / Nilai (Opsional)</label>
            <input type="text" class="input-ctrl" data-field="gpa" value="${escapeVal(edu.gpa)}" placeholder="3.85 / 4.00" />
          </div>
        </div>
        <div class="form-group">
          <label>Catatan / Prestasi (Opsional)</label>
          <textarea class="textarea-ctrl" rows="2" data-field="description" placeholder="Aktivitas organisasi, beasiswa, atau judul skripsi">${escapeVal(edu.description)}</textarea>
        </div>
      </div>
    `).join('');

    this.bindDynamicCardEvents(container, 'education');
  },

  renderSkillsList() {
    const container = document.getElementById('skills-chips-container');
    if (!container) return;
    const items = store.getState().skills || [];

    if (items.length === 0) {
      container.innerHTML = `<div class="empty-list-notice">Belum ada keahlian ditambahkan.</div>`;
      return;
    }

    container.innerHTML = items.map(skill => `
      <div class="skill-editor-chip">
        <span class="chip-title">${escapeVal(skill.name)}</span>
        <span class="chip-badge">${escapeVal(skill.level || 'Expert')}</span>
        <button type="button" class="btn-remove-chip" data-id="${skill.id}" title="Hapus Skill">
          <i data-lucide="x"></i>
        </button>
      </div>
    `).join('');

    container.querySelectorAll('.btn-remove-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        store.removeListItem('skills', btn.dataset.id);
        this.renderSkillsList();
      });
    });

    if (window.lucide) window.lucide.createIcons();
  },

  renderProjectsList() {
    const container = document.getElementById('projects-list');
    if (!container) return;
    const items = store.getState().projects || [];

    if (items.length === 0) {
      container.innerHTML = `<div class="empty-list-notice">Belum ada portofolio proyek. Klik tombol di bawah untuk menambahkan.</div>`;
      return;
    }

    container.innerHTML = items.map((proj, index) => `
      <div class="dynamic-card" data-id="${proj.id}">
        <div class="card-top-row">
          <span class="card-badge-num">Proyek #${index + 1}</span>
          <button type="button" class="btn-icon-danger btn-remove-item" data-type="projects" data-id="${proj.id}" title="Hapus">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
        <div class="form-group">
          <label>Nama Proyek</label>
          <input type="text" class="input-ctrl" data-field="name" value="${escapeVal(proj.name)}" placeholder="Cth: E-Commerce Mobile App" />
        </div>
        <div class="form-group">
          <label>Deskripsi Singkat</label>
          <textarea class="textarea-ctrl" rows="2" data-field="description" placeholder="Jelaskan tujuan proyek dan kontribusi Anda">${escapeVal(proj.description)}</textarea>
        </div>
        <div class="form-group">
          <label>Teknologi yang Digunakan</label>
          <input type="text" class="input-ctrl" data-field="technologies" value="${escapeVal(proj.technologies)}" placeholder="React, Node.js, PostgreSQL" />
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Live URL / Demo</label>
            <input type="url" class="input-ctrl" data-field="projectUrl" value="${escapeVal(proj.projectUrl)}" placeholder="https://..." />
          </div>
          <div class="form-group">
            <label>Repository GitHub</label>
            <input type="url" class="input-ctrl" data-field="githubUrl" value="${escapeVal(proj.githubUrl)}" placeholder="https://github.com/..." />
          </div>
        </div>
      </div>
    `).join('');

    this.bindDynamicCardEvents(container, 'projects');
  },

  renderCertificationsList() {
    const container = document.getElementById('certifications-list');
    if (!container) return;
    const items = store.getState().certifications || [];

    if (items.length === 0) {
      container.innerHTML = `<div class="empty-list-notice">Belum ada sertifikasi.</div>`;
      return;
    }

    container.innerHTML = items.map((c, index) => `
      <div class="dynamic-card" data-id="${c.id}">
        <div class="card-top-row">
          <span class="card-badge-num">Sertifikasi #${index + 1}</span>
          <button type="button" class="btn-icon-danger btn-remove-item" data-type="certifications" data-id="${c.id}" title="Hapus">
            <i data-lucide="trash-2"></i>
          </button>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Nama Sertifikat</label>
            <input type="text" class="input-ctrl" data-field="name" value="${escapeVal(c.name)}" placeholder="AWS Certified Solutions Architect" />
          </div>
          <div class="form-group">
            <label>Lembaga Penerbit</label>
            <input type="text" class="input-ctrl" data-field="issuer" value="${escapeVal(c.issuer)}" placeholder="Amazon Web Services" />
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Tanggal Terbit</label>
            <input type="month" class="input-ctrl" data-field="issueDate" value="${escapeVal(c.issueDate)}" />
          </div>
          <div class="form-group">
            <label>URL Kredensial / Verifikasi</label>
            <input type="url" class="input-ctrl" data-field="credentialUrl" value="${escapeVal(c.credentialUrl)}" placeholder="https://..." />
          </div>
        </div>
      </div>
    `).join('');

    this.bindDynamicCardEvents(container, 'certifications');
  },

  renderLanguagesList() {
    const container = document.getElementById('languages-chips-container');
    if (!container) return;
    const items = store.getState().languages || [];

    if (items.length === 0) {
      container.innerHTML = `<div class="empty-list-notice">Belum ada bahasa ditambahkan.</div>`;
      return;
    }

    container.innerHTML = items.map(lang => `
      <div class="skill-editor-chip">
        <span class="chip-title">${escapeVal(lang.name)}</span>
        <span class="chip-badge">${escapeVal(lang.level || 'Fluent')}</span>
        <button type="button" class="btn-remove-chip" data-id="${lang.id}" title="Hapus Bahasa">
          <i data-lucide="x"></i>
        </button>
      </div>
    `).join('');

    container.querySelectorAll('.btn-remove-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        store.removeListItem('languages', btn.dataset.id);
        this.renderLanguagesList();
      });
    });

    if (window.lucide) window.lucide.createIcons();
  },

  bindDynamicCardEvents(container, listKey) {
    // Inputs inside cards
    container.querySelectorAll('.input-ctrl, .textarea-ctrl').forEach(input => {
      input.addEventListener('input', (e) => {
        const card = e.target.closest('.dynamic-card');
        const id = card.dataset.id;
        const field = e.target.dataset.field;
        store.updateListItem(listKey, id, field, e.target.value);
      });
    });

    // Checkboxes (like isCurrent)
    container.querySelectorAll('input[type="checkbox"]').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const card = e.target.closest('.dynamic-card');
        const id = card.dataset.id;
        const field = e.target.dataset.field;
        const isChecked = e.target.checked;
        store.updateListItem(listKey, id, field, isChecked);

        // If current job, disable endDate input
        const endDateInput = card.querySelector('input[data-field="endDate"]');
        if (endDateInput) {
          endDateInput.disabled = isChecked;
          if (isChecked) {
            endDateInput.value = '';
            store.updateListItem(listKey, id, 'endDate', '');
          }
        }
      });
    });

    // Remove buttons
    container.querySelectorAll('.btn-remove-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        store.removeListItem(listKey, id);
        if (listKey === 'experience') this.renderExperienceList();
        if (listKey === 'education') this.renderEducationList();
        if (listKey === 'projects') this.renderProjectsList();
        if (listKey === 'certifications') this.renderCertificationsList();
      });
    });

    if (window.lucide) window.lucide.createIcons();
  },

  renderCustomizerSettings() {
    const settings = store.getState().settings || {};

    // 1. Color Palettes
    const colorContainer = document.getElementById('palette-picker-container');
    if (colorContainer) {
      colorContainer.innerHTML = COLOR_PALETTES.map(p => `
        <button type="button" class="color-palette-btn ${settings.accentColor === p.value ? 'active' : ''}" 
          style="background-color: ${p.value}" 
          title="${p.name}" 
          data-color="${p.value}">
        </button>
      `).join('');

      colorContainer.querySelectorAll('.color-palette-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          store.updateSetting('accentColor', btn.dataset.color);
          this.renderCustomizerSettings();
        });
      });
    }

    // 2. Font Selector
    const fontSelect = document.getElementById('font-family-select');
    if (fontSelect) {
      fontSelect.innerHTML = FONT_OPTIONS.map(f => `
        <option value="${f.id}" ${settings.fontFamily === f.id ? 'selected' : ''}>${f.name}</option>
      `).join('');

      fontSelect.onchange = (e) => {
        store.updateSetting('fontFamily', e.target.value);
      };
    }

    // 3. Template Cards in Toolbar / Modal
    document.querySelectorAll('.template-choice-btn').forEach(btn => {
      const templateId = btn.dataset.template;
      btn.classList.toggle('active', settings.template === templateId);
      btn.onclick = () => {
        store.updateSetting('template', templateId);
        this.renderCustomizerSettings();
      };
    });
  }
};

function escapeVal(v) {
  if (v === undefined || v === null) return '';
  return String(v).replace(/"/g, '&quot;');
}
