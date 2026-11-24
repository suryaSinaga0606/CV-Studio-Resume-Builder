/**
 * CV Studio - Dynamic Form Controller (Stage 1 Enhanced)
 * Supports 12 Dynamic Sections, Reordering, Validation, and Profile Completion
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
    this.renderAwardsList();
    this.renderOrganizationsList();
    this.renderVolunteeringList();
    this.renderPublicationsList();
    this.renderReferencesList();
    this.renderCustomSectionsList();
    this.renderCustomizerSettings();
    this.bindSectionAccordions();
    this.bindAddButtons();
    this.updateCompletionIndicator();

    // Re-render when store updates
    store.subscribe((data, source) => {
      this.updateCompletionIndicator();
      if (source === 'all') {
        this.populateAllFields();
      } else if (source === 'settings') {
        this.renderCustomizerSettings();
      }
    });
  },

  updateCompletionIndicator() {
    const rate = store.calculateCompletionRate();
    const bar = document.getElementById('profile-completion-bar');
    const text = document.getElementById('profile-completion-text');
    if (bar) bar.style.width = `${rate}%`;
    if (text) text.textContent = `${rate}% Lengkap`;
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

    // Render all dynamic lists
    this.renderExperienceList();
    this.renderEducationList();
    this.renderSkillsList();
    this.renderProjectsList();
    this.renderCertificationsList();
    this.renderLanguagesList();
    this.renderAwardsList();
    this.renderOrganizationsList();
    this.renderVolunteeringList();
    this.renderPublicationsList();
    this.renderReferencesList();
    this.renderCustomSectionsList();
    this.renderCustomizerSettings();
    this.updateCompletionIndicator();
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

        if (!file.type.startsWith('image/')) {
          alert('Format file tidak didukung. Harap pilih file gambar (JPEG, PNG, WebP).');
          return;
        }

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
      header.onclick = () => {
        const item = header.closest('.accordion-item');
        const wasOpen = item.classList.contains('active');
        item.classList.toggle('active', !wasOpen);
      };
    });
  },

  bindAddButtons() {
    // Experience
    document.getElementById('btn-add-experience')?.addEventListener('click', () => {
      store.addListItem('experience', { company: '', position: '', startDate: '', endDate: '', isCurrent: false, description: '' });
      this.renderExperienceList();
    });

    // Education
    document.getElementById('btn-add-education')?.addEventListener('click', () => {
      store.addListItem('education', { institution: '', degree: '', field: '', startYear: '', endYear: '', gpa: '', description: '' });
      this.renderEducationList();
    });

    // Skills
    document.getElementById('btn-add-skill')?.addEventListener('click', () => {
      const nameInput = document.getElementById('quick-skill-name');
      const lvlInput = document.getElementById('quick-skill-level');
      const name = nameInput ? nameInput.value.trim() : '';
      if (!name) return;

      store.addListItem('skills', { name, level: lvlInput ? lvlInput.value : 'Advanced' });
      if (nameInput) nameInput.value = '';
      this.renderSkillsList();
    });

    // Projects
    document.getElementById('btn-add-project')?.addEventListener('click', () => {
      store.addListItem('projects', { name: '', description: '', technologies: '', projectUrl: '', githubUrl: '' });
      this.renderProjectsList();
    });

    // Certifications
    document.getElementById('btn-add-certification')?.addEventListener('click', () => {
      store.addListItem('certifications', { name: '', issuer: '', issueDate: '', credentialUrl: '' });
      this.renderCertificationsList();
    });

    // Languages
    document.getElementById('btn-add-language')?.addEventListener('click', () => {
      const nameInput = document.getElementById('quick-lang-name');
      const lvlInput = document.getElementById('quick-lang-level');
      const name = nameInput ? nameInput.value.trim() : '';
      if (!name) return;

      store.addListItem('languages', { name, level: lvlInput ? lvlInput.value : 'Professional' });
      if (nameInput) nameInput.value = '';
      this.renderLanguagesList();
    });

    // Awards
    document.getElementById('btn-add-award')?.addEventListener('click', () => {
      store.addListItem('awards', { title: '', issuer: '', year: '', description: '' });
      this.renderAwardsList();
    });

    // Organizations
    document.getElementById('btn-add-organization')?.addEventListener('click', () => {
      store.addListItem('organizations', { name: '', role: '', startYear: '', endYear: '', description: '' });
      this.renderOrganizationsList();
    });

    // Volunteering
    document.getElementById('btn-add-volunteer')?.addEventListener('click', () => {
      store.addListItem('volunteering', { organization: '', role: '', startYear: '', endYear: '', description: '' });
      this.renderVolunteeringList();
    });

    // Publications
    document.getElementById('btn-add-publication')?.addEventListener('click', () => {
      store.addListItem('publications', { title: '', publisher: '', date: '', url: '', description: '' });
      this.renderPublicationsList();
    });

    // References
    document.getElementById('btn-add-reference')?.addEventListener('click', () => {
      store.addListItem('references', { name: '', company: '', position: '', email: '', phone: '' });
      this.renderReferencesList();
    });

    // Custom Section
    document.getElementById('btn-add-custom-sec')?.addEventListener('click', () => {
      store.addListItem('customSections', { title: 'Section Baru', content: '' });
      this.renderCustomSectionsList();
    });
  },

  /* RENDER METHODS */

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
          <div class="card-actions-group">
            <button type="button" class="btn-move-item" data-type="experience" data-id="${exp.id}" data-dir="up" title="Pindah Naik"><i data-lucide="chevron-up"></i></button>
            <button type="button" class="btn-move-item" data-type="experience" data-id="${exp.id}" data-dir="down" title="Pindah Turun"><i data-lucide="chevron-down"></i></button>
            <button type="button" class="btn-icon-danger btn-remove-item" data-type="experience" data-id="${exp.id}" title="Hapus"><i data-lucide="trash-2"></i></button>
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Posisi / Pekerjaan</label>
            <input type="text" class="input-ctrl" data-field="position" value="${escapeVal(exp.position)}" placeholder="Cth: Lead Systems Engineer" />
          </div>
          <div class="form-group">
            <label>Perusahaan / Institusi</label>
            <input type="text" class="input-ctrl" data-field="company" value="${escapeVal(exp.company)}" placeholder="Cth: PT Teknologi Global" />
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
              <span>Pekerjaan Saat Ini</span>
            </label>
          </div>
        </div>
        <div class="form-group">
          <label>Deskripsi &amp; Pencapaian (Gunakan bullet point per baris)</label>
          <textarea class="textarea-ctrl" rows="3" data-field="description" placeholder="• Mengurangi waktu build pipelines sebesar 40%&#10;• Memimpin tim engineering 8 orang">${escapeVal(exp.description)}</textarea>
        </div>
      </div>
    `).join('');

    this.bindCardEvents(container, 'experience');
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
          <div class="card-actions-group">
            <button type="button" class="btn-move-item" data-type="education" data-id="${edu.id}" data-dir="up"><i data-lucide="chevron-up"></i></button>
            <button type="button" class="btn-move-item" data-type="education" data-id="${edu.id}" data-dir="down"><i data-lucide="chevron-down"></i></button>
            <button type="button" class="btn-icon-danger btn-remove-item" data-type="education" data-id="${edu.id}"><i data-lucide="trash-2"></i></button>
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Institusi / Universitas</label>
            <input type="text" class="input-ctrl" data-field="institution" value="${escapeVal(edu.institution)}" placeholder="Cth: Universitas Indonesia" />
          </div>
          <div class="form-group">
            <label>Gelar (Degree)</label>
            <input type="text" class="input-ctrl" data-field="degree" value="${escapeVal(edu.degree)}" placeholder="Cth: Sarjana Ilmu Komputer (S.Kom)" />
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
              <input type="text" class="input-ctrl" data-field="startYear" value="${escapeVal(edu.startYear)}" placeholder="2015" />
              <input type="text" class="input-ctrl" data-field="endYear" value="${escapeVal(edu.endYear)}" placeholder="2019" />
            </div>
          </div>
          <div class="form-group">
            <label>IPK / Nilai</label>
            <input type="text" class="input-ctrl" data-field="gpa" value="${escapeVal(edu.gpa)}" placeholder="3.88 / 4.00" />
          </div>
        </div>
        <div class="form-group">
          <label>Catatan Prestasi Akademik (Opsional)</label>
          <textarea class="textarea-ctrl" rows="2" data-field="description" placeholder="Cum Laude, skripsi, beasiswa, atau kegiatan kampus">${escapeVal(edu.description)}</textarea>
        </div>
      </div>
    `).join('');

    this.bindCardEvents(container, 'education');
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
        <span>${escapeVal(skill.name)}</span>
        <span class="chip-badge">${escapeVal(skill.level || 'Advanced')}</span>
        <button type="button" class="btn-remove-chip" data-id="${skill.id}"><i data-lucide="x"></i></button>
      </div>
    `).join('');

    container.querySelectorAll('.btn-remove-chip').forEach(btn => {
      btn.onclick = () => {
        store.removeListItem('skills', btn.dataset.id);
        this.renderSkillsList();
      };
    });

    if (window.lucide) window.lucide.createIcons();
  },

  renderProjectsList() {
    const container = document.getElementById('projects-list');
    if (!container) return;
    const items = store.getState().projects || [];

    if (items.length === 0) {
      container.innerHTML = `<div class="empty-list-notice">Belum ada proyek ditambahkan.</div>`;
      return;
    }

    container.innerHTML = items.map((proj, index) => `
      <div class="dynamic-card" data-id="${proj.id}">
        <div class="card-top-row">
          <span class="card-badge-num">Proyek #${index + 1}</span>
          <div class="card-actions-group">
            <button type="button" class="btn-move-item" data-type="projects" data-id="${proj.id}" data-dir="up"><i data-lucide="chevron-up"></i></button>
            <button type="button" class="btn-move-item" data-type="projects" data-id="${proj.id}" data-dir="down"><i data-lucide="chevron-down"></i></button>
            <button type="button" class="btn-icon-danger btn-remove-item" data-type="projects" data-id="${proj.id}"><i data-lucide="trash-2"></i></button>
          </div>
        </div>
        <div class="form-group">
          <label>Nama Proyek</label>
          <input type="text" class="input-ctrl" data-field="name" value="${escapeVal(proj.name)}" placeholder="Cth: CloudFlow Task Orchestrator" />
        </div>
        <div class="form-group">
          <label>Deskripsi Proyek</label>
          <textarea class="textarea-ctrl" rows="2" data-field="description" placeholder="Jelaskan kontribusi & hasil konkret proyek">${escapeVal(proj.description)}</textarea>
        </div>
        <div class="form-group">
          <label>Teknologi yang Digunakan</label>
          <input type="text" class="input-ctrl" data-field="technologies" value="${escapeVal(proj.technologies)}" placeholder="TypeScript, Node.js, Redis" />
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Live URL / Demo</label>
            <input type="url" class="input-ctrl" data-field="projectUrl" value="${escapeVal(proj.projectUrl)}" placeholder="https://..." />
          </div>
          <div class="form-group">
            <label>GitHub Repository</label>
            <input type="url" class="input-ctrl" data-field="githubUrl" value="${escapeVal(proj.githubUrl)}" placeholder="https://github.com/..." />
          </div>
        </div>
      </div>
    `).join('');

    this.bindCardEvents(container, 'projects');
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
          <button type="button" class="btn-icon-danger btn-remove-item" data-type="certifications" data-id="${c.id}"><i data-lucide="trash-2"></i></button>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Nama Sertifikat</label>
            <input type="text" class="input-ctrl" data-field="name" value="${escapeVal(c.name)}" placeholder="AWS Solutions Architect" />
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
            <label>URL Verifikasi (Opsional)</label>
            <input type="url" class="input-ctrl" data-field="credentialUrl" value="${escapeVal(c.credentialUrl)}" placeholder="https://..." />
          </div>
        </div>
      </div>
    `).join('');

    this.bindCardEvents(container, 'certifications');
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
        <span>${escapeVal(lang.name)}</span>
        <span class="chip-badge">${escapeVal(lang.level || 'Fluent')}</span>
        <button type="button" class="btn-remove-chip" data-id="${lang.id}"><i data-lucide="x"></i></button>
      </div>
    `).join('');

    container.querySelectorAll('.btn-remove-chip').forEach(btn => {
      btn.onclick = () => {
        store.removeListItem('languages', btn.dataset.id);
        this.renderLanguagesList();
      };
    });

    if (window.lucide) window.lucide.createIcons();
  },

  renderAwardsList() {
    const container = document.getElementById('awards-list');
    if (!container) return;
    const items = store.getState().awards || [];

    if (items.length === 0) {
      container.innerHTML = `<div class="empty-list-notice">Belum ada penghargaan ditambahkan.</div>`;
      return;
    }

    container.innerHTML = items.map((a, index) => `
      <div class="dynamic-card" data-id="${a.id}">
        <div class="card-top-row">
          <span class="card-badge-num">Penghargaan #${index + 1}</span>
          <button type="button" class="btn-icon-danger btn-remove-item" data-type="awards" data-id="${a.id}"><i data-lucide="trash-2"></i></button>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Nama Penghargaan / Prestasi</label>
            <input type="text" class="input-ctrl" data-field="title" value="${escapeVal(a.title)}" placeholder="Cth: Juara 1 Hackathon Nasional" />
          </div>
          <div class="form-group">
            <label>Penyelenggara / Lembaga</label>
            <input type="text" class="input-ctrl" data-field="issuer" value="${escapeVal(a.issuer)}" placeholder="Cth: Kominfo" />
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Tahun</label>
            <input type="text" class="input-ctrl" data-field="year" value="${escapeVal(a.year)}" placeholder="2023" />
          </div>
          <div class="form-group">
            <label>Keterangan Singkat</label>
            <input type="text" class="input-ctrl" data-field="description" value="${escapeVal(a.description)}" placeholder="Cth: Inovasi sistem microservices" />
          </div>
        </div>
      </div>
    `).join('');

    this.bindCardEvents(container, 'awards');
  },

  renderOrganizationsList() {
    const container = document.getElementById('organizations-list');
    if (!container) return;
    const items = store.getState().organizations || [];

    if (items.length === 0) {
      container.innerHTML = `<div class="empty-list-notice">Belum ada pengalaman organisasi.</div>`;
      return;
    }

    container.innerHTML = items.map((org, index) => `
      <div class="dynamic-card" data-id="${org.id}">
        <div class="card-top-row">
          <span class="card-badge-num">Organisasi #${index + 1}</span>
          <button type="button" class="btn-icon-danger btn-remove-item" data-type="organizations" data-id="${org.id}"><i data-lucide="trash-2"></i></button>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Nama Organisasi</label>
            <input type="text" class="input-ctrl" data-field="name" value="${escapeVal(org.name)}" placeholder="Cth: Himpunan Mahasiswa Informatika" />
          </div>
          <div class="form-group">
            <label>Jabatan / Peran</label>
            <input type="text" class="input-ctrl" data-field="role" value="${escapeVal(org.role)}" placeholder="Cth: Ketua Divisi Riset" />
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Periode (Tahun)</label>
            <input type="text" class="input-ctrl" data-field="startYear" value="${escapeVal(org.startYear)}" placeholder="2021 - 2022" />
          </div>
          <div class="form-group">
            <label>Kontribusi &amp; Tanggung Jawab</label>
            <input type="text" class="input-ctrl" data-field="description" value="${escapeVal(org.description)}" placeholder="Memimpin 15 anggota..." />
          </div>
        </div>
      </div>
    `).join('');

    this.bindCardEvents(container, 'organizations');
  },

  renderVolunteeringList() {
    const container = document.getElementById('volunteering-list');
    if (!container) return;
    const items = store.getState().volunteering || [];

    if (items.length === 0) {
      container.innerHTML = `<div class="empty-list-notice">Belum ada kegiatan relawan.</div>`;
      return;
    }

    container.innerHTML = items.map((vol, index) => `
      <div class="dynamic-card" data-id="${vol.id}">
        <div class="card-top-row">
          <span class="card-badge-num">Relawan #${index + 1}</span>
          <button type="button" class="btn-icon-danger btn-remove-item" data-type="volunteering" data-id="${vol.id}"><i data-lucide="trash-2"></i></button>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Organisasi / Program Relawan</label>
            <input type="text" class="input-ctrl" data-field="organization" value="${escapeVal(vol.organization)}" />
          </div>
          <div class="form-group">
            <label>Peran Relawan</label>
            <input type="text" class="input-ctrl" data-field="role" value="${escapeVal(vol.role)}" />
          </div>
        </div>
        <div class="form-group">
          <label>Deskripsi Kontribusi</label>
          <input type="text" class="input-ctrl" data-field="description" value="${escapeVal(vol.description)}" />
        </div>
      </div>
    `).join('');

    this.bindCardEvents(container, 'volunteering');
  },

  renderPublicationsList() {
    const container = document.getElementById('publications-list');
    if (!container) return;
    const items = store.getState().publications || [];

    if (items.length === 0) {
      container.innerHTML = `<div class="empty-list-notice">Belum ada publikasi ilmiah / artikel.</div>`;
      return;
    }

    container.innerHTML = items.map((pub, index) => `
      <div class="dynamic-card" data-id="${pub.id}">
        <div class="card-top-row">
          <span class="card-badge-num">Publikasi #${index + 1}</span>
          <button type="button" class="btn-icon-danger btn-remove-item" data-type="publications" data-id="${pub.id}"><i data-lucide="trash-2"></i></button>
        </div>
        <div class="form-group">
          <label>Judul Publikasi / Paper</label>
          <input type="text" class="input-ctrl" data-field="title" value="${escapeVal(pub.title)}" />
        </div>
        <div class="grid-3">
          <div class="form-group">
            <label>Penerbit / Jurnal</label>
            <input type="text" class="input-ctrl" data-field="publisher" value="${escapeVal(pub.publisher)}" />
          </div>
          <div class="form-group">
            <label>Tanggal / Tahun</label>
            <input type="text" class="input-ctrl" data-field="date" value="${escapeVal(pub.date)}" />
          </div>
          <div class="form-group">
            <label>URL / DOI</label>
            <input type="url" class="input-ctrl" data-field="url" value="${escapeVal(pub.url)}" />
          </div>
        </div>
      </div>
    `).join('');

    this.bindCardEvents(container, 'publications');
  },

  renderReferencesList() {
    const container = document.getElementById('references-list');
    if (!container) return;
    const items = store.getState().references || [];

    if (items.length === 0) {
      container.innerHTML = `<div class="empty-list-notice">Belum ada kontak referensi profesional.</div>`;
      return;
    }

    container.innerHTML = items.map((r, index) => `
      <div class="dynamic-card" data-id="${r.id}">
        <div class="card-top-row">
          <span class="card-badge-num">Referensi #${index + 1}</span>
          <button type="button" class="btn-icon-danger btn-remove-item" data-type="references" data-id="${r.id}"><i data-lucide="trash-2"></i></button>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Nama Lengkap Referensi</label>
            <input type="text" class="input-ctrl" data-field="name" value="${escapeVal(r.name)}" placeholder="Cth: Budi Prasetyo" />
          </div>
          <div class="form-group">
            <label>Posisi / Perusahaan</label>
            <input type="text" class="input-ctrl" data-field="position" value="${escapeVal(r.position)}" placeholder="Cth: VP of Engineering" />
          </div>
        </div>
        <div class="grid-2">
          <div class="form-group">
            <label>Alamat Email</label>
            <input type="email" class="input-ctrl" data-field="email" value="${escapeVal(r.email)}" />
          </div>
          <div class="form-group">
            <label>Nomor Telepon</label>
            <input type="tel" class="input-ctrl" data-field="phone" value="${escapeVal(r.phone)}" />
          </div>
        </div>
      </div>
    `).join('');

    this.bindCardEvents(container, 'references');
  },

  renderCustomSectionsList() {
    const container = document.getElementById('custom-sections-list');
    if (!container) return;
    const items = store.getState().customSections || [];

    if (items.length === 0) {
      container.innerHTML = `<div class="empty-list-notice">Belum ada bagian kustom. Anda dapat membuat bagian dengan judul bebas.</div>`;
      return;
    }

    container.innerHTML = items.map((sec, index) => `
      <div class="dynamic-card" data-id="${sec.id}">
        <div class="card-top-row">
          <span class="card-badge-num">Bagian Kustom #${index + 1}</span>
          <button type="button" class="btn-icon-danger btn-remove-item" data-type="customSections" data-id="${sec.id}"><i data-lucide="trash-2"></i></button>
        </div>
        <div class="form-group">
          <label>Judul Bagian</label>
          <input type="text" class="input-ctrl" data-field="title" value="${escapeVal(sec.title)}" placeholder="Cth: Minat Riset / Seminar" />
        </div>
        <div class="form-group">
          <label>Isi Konten</label>
          <textarea class="textarea-ctrl" rows="3" data-field="content" placeholder="Tuliskan informasi bebas...">${escapeVal(sec.content)}</textarea>
        </div>
      </div>
    `).join('');

    this.bindCardEvents(container, 'customSections');
  },

  bindCardEvents(container, listKey) {
    // Inputs & textareas
    container.querySelectorAll('.input-ctrl, .textarea-ctrl').forEach(input => {
      input.addEventListener('input', (e) => {
        const card = e.target.closest('.dynamic-card');
        store.updateListItem(listKey, card.dataset.id, e.target.dataset.field, e.target.value);
      });
    });

    // Checkboxes (isCurrent)
    container.querySelectorAll('input[type="checkbox"]').forEach(chk => {
      chk.addEventListener('change', (e) => {
        const card = e.target.closest('.dynamic-card');
        const id = card.dataset.id;
        const isChecked = e.target.checked;
        store.updateListItem(listKey, id, 'isCurrent', isChecked);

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

    // Reorder buttons (Move Up / Down)
    container.querySelectorAll('.btn-move-item').forEach(btn => {
      btn.onclick = () => {
        store.moveListItem(listKey, btn.dataset.id, btn.dataset.dir);
        this.refreshList(listKey);
      };
    });

    // Remove buttons
    container.querySelectorAll('.btn-remove-item').forEach(btn => {
      btn.onclick = () => {
        store.removeListItem(listKey, btn.dataset.id);
        this.refreshList(listKey);
      };
    });

    if (window.lucide) window.lucide.createIcons();
  },

  refreshList(listKey) {
    if (listKey === 'experience') this.renderExperienceList();
    else if (listKey === 'education') this.renderEducationList();
    else if (listKey === 'skills') this.renderSkillsList();
    else if (listKey === 'projects') this.renderProjectsList();
    else if (listKey === 'certifications') this.renderCertificationsList();
    else if (listKey === 'languages') this.renderLanguagesList();
    else if (listKey === 'awards') this.renderAwardsList();
    else if (listKey === 'organizations') this.renderOrganizationsList();
    else if (listKey === 'volunteering') this.renderVolunteeringList();
    else if (listKey === 'publications') this.renderPublicationsList();
    else if (listKey === 'references') this.renderReferencesList();
    else if (listKey === 'customSections') this.renderCustomSectionsList();
  },

  renderCustomizerSettings() {
    const settings = store.getState().settings || {};

    // 1. Color Palettes
    const colorContainer = document.getElementById('palette-picker-container');
    if (colorContainer) {
      const isPresetActive = COLOR_PALETTES.some(p => p.value === settings.accentColor);
      colorContainer.innerHTML = COLOR_PALETTES.map(p => `
        <button type="button" class="color-palette-btn ${settings.accentColor === p.value ? 'active' : ''}" 
          style="background-color: ${p.value}" 
          title="${p.name}" 
          data-color="${p.value}">
        </button>
      `).join('') + `
        <label class="color-palette-btn color-custom-btn ${!isPresetActive && settings.accentColor ? 'active' : ''}" title="Warna Kustom">
          <input type="color" id="custom-accent-color" value="${settings.accentColor || '#1e3a8a'}" />
        </label>
      `;

      colorContainer.querySelectorAll('.color-palette-btn[data-color]').forEach(btn => {
        btn.onclick = () => {
          store.updateSetting('accentColor', btn.dataset.color);
        };
      });

      const customInput = document.getElementById('custom-accent-color');
      if (customInput) {
        customInput.oninput = (e) => {
          store.updateSetting('accentColor', e.target.value);
        };
      }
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
  }
};

function escapeVal(v) {
  if (v === undefined || v === null) return '';
  return String(v).replace(/"/g, '&quot;');
}
