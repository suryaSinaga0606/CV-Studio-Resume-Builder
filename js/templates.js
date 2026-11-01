/**
 * CV Studio - Template HTML Renderers
 * Generates semantic, high-precision HTML for each of the 4 CV templates
 */

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  if (dateStr.length === 4) return dateStr; // Just year
  const parts = dateStr.split('-');
  if (parts.length >= 2) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const monthIndex = parseInt(parts[1], 10) - 1;
    if (monthIndex >= 0 && monthIndex < 12) {
      return `${months[monthIndex]} ${parts[0]}`;
    }
  }
  return dateStr;
}

function renderDescription(desc) {
  if (!desc) return '';
  const lines = desc.split('\n').filter(l => l.trim().length > 0);
  if (lines.length === 1 && !lines[0].startsWith('•') && !lines[0].startsWith('-')) {
    return `<p class="desc-text">${escapeHtml(lines[0])}</p>`;
  }
  const lis = lines.map(line => {
    const clean = line.replace(/^[•\-\*]\s*/, '').trim();
    return `<li>${escapeHtml(clean)}</li>`;
  }).join('');
  return `<ul class="desc-list">${lis}</ul>`;
}

export const templates = {
  /**
   * 1. MINIMALIST CLEAN TEMPLATE
   */
  minimalist(data) {
    const { personal, summary, experience, education, skills, projects, certifications, languages } = data;
    
    // Group skills by category if any
    const skillsByCategory = {};
    skills.forEach(s => {
      const cat = s.category || 'General';
      if (!skillsByCategory[cat]) skillsByCategory[cat] = [];
      skillsByCategory[cat].push(s);
    });

    return `
      <div class="cv-template template-minimalist">
        <!-- Header -->
        <header class="cv-header">
          <div class="header-main">
            ${personal.photo ? `<div class="cv-photo-container"><img src="${escapeHtml(personal.photo)}" alt="${escapeHtml(personal.fullName)}" class="cv-avatar" /></div>` : ''}
            <div class="header-text">
              <h1 class="cv-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
              <p class="cv-title">${escapeHtml(personal.jobTitle || 'Profesi / Posisi')}</p>
            </div>
          </div>
          <div class="cv-contact-row">
            ${personal.email ? `<span class="contact-item"><i data-lucide="mail"></i>${escapeHtml(personal.email)}</span>` : ''}
            ${personal.phone ? `<span class="contact-item"><i data-lucide="phone"></i>${escapeHtml(personal.phone)}</span>` : ''}
            ${personal.location ? `<span class="contact-item"><i data-lucide="map-pin"></i>${escapeHtml(personal.location)}</span>` : ''}
            ${personal.linkedin ? `<span class="contact-item"><i data-lucide="linkedin"></i><a href="${escapeHtml(personal.linkedin)}" target="_blank">${escapeHtml(personal.linkedin.replace(/^https?:\/\/(www\.)?/, ''))}</a></span>` : ''}
            ${personal.github ? `<span class="contact-item"><i data-lucide="github"></i><a href="${escapeHtml(personal.github)}" target="_blank">${escapeHtml(personal.github.replace(/^https?:\/\/(www\.)?/, ''))}</a></span>` : ''}
            ${personal.website ? `<span class="contact-item"><i data-lucide="globe"></i><a href="${escapeHtml(personal.website)}" target="_blank">${escapeHtml(personal.website.replace(/^https?:\/\/(www\.)?/, ''))}</a></span>` : ''}
          </div>
        </header>

        <!-- Summary -->
        ${summary ? `
          <section class="cv-section">
            <h2 class="section-title"><span>Ringkasan Profesional</span></h2>
            <p class="section-paragraph">${escapeHtml(summary)}</p>
          </section>
        ` : ''}

        <!-- Work Experience -->
        ${experience && experience.length > 0 ? `
          <section class="cv-section">
            <h2 class="section-title"><span>Pengalaman Kerja</span></h2>
            <div class="section-list">
              ${experience.map(exp => `
                <div class="entry-item">
                  <div class="entry-header">
                    <div>
                      <h3 class="entry-title">${escapeHtml(exp.position || 'Posisi')}</h3>
                      <div class="entry-subtitle">${escapeHtml(exp.company || 'Perusahaan')}</div>
                    </div>
                    <div class="entry-meta">
                      ${formatDate(exp.startDate)} — ${exp.isCurrent ? 'Sekarang' : formatDate(exp.endDate)}
                    </div>
                  </div>
                  <div class="entry-content">
                    ${renderDescription(exp.description)}
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Education -->
        ${education && education.length > 0 ? `
          <section class="cv-section">
            <h2 class="section-title"><span>Pendidikan</span></h2>
            <div class="section-list">
              ${education.map(edu => `
                <div class="entry-item">
                  <div class="entry-header">
                    <div>
                      <h3 class="entry-title">${escapeHtml(edu.degree || 'Gelar')} ${edu.field ? `— ${escapeHtml(edu.field)}` : ''}</h3>
                      <div class="entry-subtitle">${escapeHtml(edu.institution || 'Institusi Pendidikan')}</div>
                    </div>
                    <div class="entry-meta">
                      ${escapeHtml(edu.startYear || '')} ${edu.endYear ? `— ${escapeHtml(edu.endYear)}` : ''}
                    </div>
                  </div>
                  ${edu.gpa ? `<div class="entry-gpa">IPK: <strong>${escapeHtml(edu.gpa)}</strong></div>` : ''}
                  ${edu.description ? `<div class="entry-content">${renderDescription(edu.description)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Projects -->
        ${projects && projects.length > 0 ? `
          <section class="cv-section">
            <h2 class="section-title"><span>Proyek Unggulan</span></h2>
            <div class="section-list">
              ${projects.map(proj => `
                <div class="entry-item">
                  <div class="entry-header">
                    <h3 class="entry-title">${escapeHtml(proj.name)}</h3>
                    <div class="project-links">
                      ${proj.projectUrl ? `<a href="${escapeHtml(proj.projectUrl)}" target="_blank" class="proj-link"><i data-lucide="external-link"></i> Demo</a>` : ''}
                      ${proj.githubUrl ? `<a href="${escapeHtml(proj.githubUrl)}" target="_blank" class="proj-link"><i data-lucide="github"></i> Code</a>` : ''}
                    </div>
                  </div>
                  ${proj.description ? `<div class="entry-content"><p>${escapeHtml(proj.description)}</p></div>` : ''}
                  ${proj.technologies ? `<div class="tech-stack-line"><strong>Teknologi:</strong> ${escapeHtml(proj.technologies)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Skills -->
        ${skills && skills.length > 0 ? `
          <section class="cv-section">
            <h2 class="section-title"><span>Keahlian & Kompetensi</span></h2>
            <div class="skills-wrap">
              ${Object.keys(skillsByCategory).map(cat => `
                <div class="skill-category-group">
                  ${Object.keys(skillsByCategory).length > 1 ? `<span class="category-name">${escapeHtml(cat)}:</span>` : ''}
                  <div class="skill-tags">
                    ${skillsByCategory[cat].map(s => `
                      <span class="skill-pill">
                        ${escapeHtml(s.name)}
                        ${s.level ? `<small class="skill-level-text">(${escapeHtml(s.level)})</small>` : ''}
                      </span>
                    `).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        <!-- Certifications & Languages Grid -->
        ${(certifications?.length > 0 || languages?.length > 0) ? `
          <div class="cv-grid-two">
            ${certifications?.length > 0 ? `
              <section class="cv-section">
                <h2 class="section-title"><span>Sertifikasi</span></h2>
                <div class="cert-list">
                  ${certifications.map(c => `
                    <div class="cert-item">
                      <div class="cert-name">${escapeHtml(c.name)}</div>
                      <div class="cert-org">${escapeHtml(c.issuer)} ${c.issueDate ? `(${formatDate(c.issueDate)})` : ''}</div>
                      ${c.credentialUrl ? `<a href="${escapeHtml(c.credentialUrl)}" target="_blank" class="cert-link">Verifikasi Kredensial &rarr;</a>` : ''}
                    </div>
                  `).join('')}
                </div>
              </section>
            ` : ''}

            ${languages?.length > 0 ? `
              <section class="cv-section">
                <h2 class="section-title"><span>Bahasa</span></h2>
                <div class="lang-list">
                  ${languages.map(l => `
                    <div class="lang-item">
                      <span class="lang-name">${escapeHtml(l.name)}</span>
                      <span class="lang-level">${escapeHtml(l.level || 'Aktif')}</span>
                    </div>
                  `).join('')}
                </div>
              </section>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  },

  /**
   * 2. MODERN SPLIT TEMPLATE (Two-column with colored sidebar)
   */
  modern(data) {
    const { personal, summary, experience, education, skills, projects, certifications, languages } = data;

    return `
      <div class="cv-template template-modern">
        <!-- Left Sidebar -->
        <aside class="modern-sidebar">
          ${personal.photo ? `
            <div class="sidebar-avatar-wrap">
              <img src="${escapeHtml(personal.photo)}" alt="${escapeHtml(personal.fullName)}" class="sidebar-avatar" />
            </div>
          ` : `
            <div class="sidebar-avatar-wrap placeholder">
              <div class="avatar-initials">${(personal.fullName || 'CV').split(' ').map(n => n[0]).slice(0, 2).join('')}</div>
            </div>
          `}

          <!-- Contact in Sidebar -->
          <div class="sidebar-section">
            <h3 class="sidebar-title">Kontak</h3>
            <ul class="sidebar-contact-list">
              ${personal.email ? `<li><i data-lucide="mail"></i><span>${escapeHtml(personal.email)}</span></li>` : ''}
              ${personal.phone ? `<li><i data-lucide="phone"></i><span>${escapeHtml(personal.phone)}</span></li>` : ''}
              ${personal.location ? `<li><i data-lucide="map-pin"></i><span>${escapeHtml(personal.location)}</span></li>` : ''}
              ${personal.linkedin ? `<li><i data-lucide="linkedin"></i><a href="${escapeHtml(personal.linkedin)}" target="_blank">LinkedIn Profile</a></li>` : ''}
              ${personal.github ? `<li><i data-lucide="github"></i><a href="${escapeHtml(personal.github)}" target="_blank">GitHub Profile</a></li>` : ''}
              ${personal.website ? `<li><i data-lucide="globe"></i><a href="${escapeHtml(personal.website)}" target="_blank">Portfolio Site</a></li>` : ''}
            </ul>
          </div>

          <!-- Skills in Sidebar -->
          ${skills && skills.length > 0 ? `
            <div class="sidebar-section">
              <h3 class="sidebar-title">Keahlian</h3>
              <div class="sidebar-skills-list">
                ${skills.map(s => `
                  <div class="sidebar-skill-item">
                    <div class="skill-label-row">
                      <span>${escapeHtml(s.name)}</span>
                      ${s.level ? `<small>${escapeHtml(s.level)}</small>` : ''}
                    </div>
                    <div class="skill-bar-track">
                      <div class="skill-bar-fill" style="width: ${
                        s.level === 'Expert' ? '95%' :
                        s.level === 'Advanced' ? '80%' :
                        s.level === 'Intermediate' ? '65%' : '50%'
                      };"></div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          <!-- Languages in Sidebar -->
          ${languages && languages.length > 0 ? `
            <div class="sidebar-section">
              <h3 class="sidebar-title">Bahasa</h3>
              <ul class="sidebar-languages">
                ${languages.map(l => `
                  <li>
                    <span class="lang-title">${escapeHtml(l.name)}</span>
                    <span class="lang-sub">${escapeHtml(l.level || 'Fluent')}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}

          <!-- Certifications in Sidebar -->
          ${certifications && certifications.length > 0 ? `
            <div class="sidebar-section">
              <h3 class="sidebar-title">Sertifikasi</h3>
              <div class="sidebar-certs">
                ${certifications.map(c => `
                  <div class="sidebar-cert-card">
                    <div class="cert-title">${escapeHtml(c.name)}</div>
                    <div class="cert-meta">${escapeHtml(c.issuer)} ${c.issueDate ? `(${formatDate(c.issueDate)})` : ''}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
        </aside>

        <!-- Right Main Column -->
        <main class="modern-main">
          <header class="main-header">
            <h1 class="cv-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
            <p class="cv-title">${escapeHtml(personal.jobTitle || 'Profesi / Posisi')}</p>
          </header>

          ${summary ? `
            <section class="main-section">
              <h2 class="main-section-title">Profil Profesional</h2>
              <p class="summary-paragraph">${escapeHtml(summary)}</p>
            </section>
          ` : ''}

          ${experience && experience.length > 0 ? `
            <section class="main-section">
              <h2 class="main-section-title">Pengalaman Kerja</h2>
              <div class="timeline-wrap">
                ${experience.map(exp => `
                  <div class="timeline-item">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                      <div class="timeline-header">
                        <div>
                          <h3 class="timeline-role">${escapeHtml(exp.position)}</h3>
                          <div class="timeline-company">${escapeHtml(exp.company)}</div>
                        </div>
                        <div class="timeline-date">
                          ${formatDate(exp.startDate)} — ${exp.isCurrent ? 'Sekarang' : formatDate(exp.endDate)}
                        </div>
                      </div>
                      <div class="timeline-body">
                        ${renderDescription(exp.description)}
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          ${education && education.length > 0 ? `
            <section class="main-section">
              <h2 class="main-section-title">Pendidikan</h2>
              <div class="timeline-wrap">
                ${education.map(edu => `
                  <div class="timeline-item">
                    <div class="timeline-dot"></div>
                    <div class="timeline-content">
                      <div class="timeline-header">
                        <div>
                          <h3 class="timeline-role">${escapeHtml(edu.degree)} ${edu.field ? `— ${escapeHtml(edu.field)}` : ''}</h3>
                          <div class="timeline-company">${escapeHtml(edu.institution)}</div>
                        </div>
                        <div class="timeline-date">
                          ${escapeHtml(edu.startYear || '')} ${edu.endYear ? `— ${escapeHtml(edu.endYear)}` : ''}
                        </div>
                      </div>
                      ${edu.gpa ? `<div class="timeline-gpa">IPK: <strong>${escapeHtml(edu.gpa)}</strong></div>` : ''}
                      ${edu.description ? `<div class="timeline-body">${renderDescription(edu.description)}</div>` : ''}
                    </div>
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          ${projects && projects.length > 0 ? `
            <section class="main-section">
              <h2 class="main-section-title">Proyek Unggulan</h2>
              <div class="projects-cards">
                ${projects.map(proj => `
                  <div class="project-box">
                    <div class="project-header">
                      <h4 class="proj-title">${escapeHtml(proj.name)}</h4>
                      <div class="proj-links">
                        ${proj.projectUrl ? `<a href="${escapeHtml(proj.projectUrl)}" target="_blank"><i data-lucide="external-link"></i> Live</a>` : ''}
                        ${proj.githubUrl ? `<a href="${escapeHtml(proj.githubUrl)}" target="_blank"><i data-lucide="github"></i> Code</a>` : ''}
                      </div>
                    </div>
                    <p class="proj-desc">${escapeHtml(proj.description || '')}</p>
                    ${proj.technologies ? `<div class="proj-tech"><strong>Tech:</strong> ${escapeHtml(proj.technologies)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}
        </main>
      </div>
    `;
  },

  /**
   * 3. CORPORATE EXECUTIVE (PROFESSIONAL) TEMPLATE
   */
  professional(data) {
    const { personal, summary, experience, education, skills, projects, certifications, languages } = data;

    return `
      <div class="cv-template template-professional">
        <!-- Top Bar Header -->
        <header class="prof-header">
          <div class="prof-header-inner">
            ${personal.photo ? `
              <div class="prof-photo-box">
                <img src="${escapeHtml(personal.photo)}" alt="${escapeHtml(personal.fullName)}" class="prof-photo" />
              </div>
            ` : ''}
            <div class="prof-header-text">
              <h1 class="prof-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
              <div class="prof-title">${escapeHtml(personal.jobTitle || 'Profesi / Posisi')}</div>
            </div>
          </div>
        </header>

        <!-- Contact Banner Strip -->
        <div class="prof-contact-strip">
          ${personal.email ? `<span><i data-lucide="mail"></i>${escapeHtml(personal.email)}</span>` : ''}
          ${personal.phone ? `<span><i data-lucide="phone"></i>${escapeHtml(personal.phone)}</span>` : ''}
          ${personal.location ? `<span><i data-lucide="map-pin"></i>${escapeHtml(personal.location)}</span>` : ''}
          ${personal.linkedin ? `<span><i data-lucide="linkedin"></i><a href="${escapeHtml(personal.linkedin)}" target="_blank">LinkedIn</a></span>` : ''}
          ${personal.github ? `<span><i data-lucide="github"></i><a href="${escapeHtml(personal.github)}" target="_blank">GitHub</a></span>` : ''}
          ${personal.website ? `<span><i data-lucide="globe"></i><a href="${escapeHtml(personal.website)}" target="_blank">Portfolio</a></span>` : ''}
        </div>

        <div class="prof-body">
          <!-- Summary -->
          ${summary ? `
            <section class="prof-section">
              <div class="prof-section-header">
                <h2>RINGKASAN EKSEKUTIF</h2>
              </div>
              <p class="prof-summary-text">${escapeHtml(summary)}</p>
            </section>
          ` : ''}

          <!-- Experience -->
          ${experience && experience.length > 0 ? `
            <section class="prof-section">
              <div class="prof-section-header">
                <h2>PENGALAMAN PROFESIONAL</h2>
              </div>
              <div class="prof-entries">
                ${experience.map(exp => `
                  <div class="prof-entry">
                    <div class="prof-entry-top">
                      <div class="prof-entry-title">${escapeHtml(exp.position)}</div>
                      <div class="prof-entry-dates">${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Sekarang' : formatDate(exp.endDate)}</div>
                    </div>
                    <div class="prof-entry-sub">${escapeHtml(exp.company)}</div>
                    <div class="prof-entry-desc">${renderDescription(exp.description)}</div>
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          <!-- Education -->
          ${education && education.length > 0 ? `
            <section class="prof-section">
              <div class="prof-section-header">
                <h2>RIWAYAT PENDIDIKAN</h2>
              </div>
              <div class="prof-entries">
                ${education.map(edu => `
                  <div class="prof-entry">
                    <div class="prof-entry-top">
                      <div class="prof-entry-title">${escapeHtml(edu.degree)} ${edu.field ? `di bidang ${escapeHtml(edu.field)}` : ''}</div>
                      <div class="prof-entry-dates">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</div>
                    </div>
                    <div class="prof-entry-sub">${escapeHtml(edu.institution)} ${edu.gpa ? `(IPK: ${escapeHtml(edu.gpa)})` : ''}</div>
                    ${edu.description ? `<div class="prof-entry-desc">${renderDescription(edu.description)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          <!-- Key Projects -->
          ${projects && projects.length > 0 ? `
            <section class="prof-section">
              <div class="prof-section-header">
                <h2>PROYEK UTAMA</h2>
              </div>
              <div class="prof-entries">
                ${projects.map(proj => `
                  <div class="prof-entry">
                    <div class="prof-entry-top">
                      <div class="prof-entry-title">${escapeHtml(proj.name)}</div>
                      <div class="prof-entry-dates">
                        ${proj.projectUrl ? `<a href="${escapeHtml(proj.projectUrl)}" target="_blank" class="prof-link">Link Proyek &rarr;</a>` : ''}
                      </div>
                    </div>
                    <p class="prof-desc-plain">${escapeHtml(proj.description || '')}</p>
                    ${proj.technologies ? `<div class="prof-tech-badge">Teknologi: <em>${escapeHtml(proj.technologies)}</em></div>` : ''}
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          <!-- Skills, Certifications, and Languages -->
          <div class="prof-columns">
            ${skills && skills.length > 0 ? `
              <div class="prof-col-item">
                <div class="prof-section-header small">
                  <h2>KEAHLIAN TEKNIS</h2>
                </div>
                <div class="prof-skill-grid">
                  ${skills.map(s => `
                    <div class="prof-skill-badge">
                      <strong>${escapeHtml(s.name)}</strong>
                      ${s.level ? `<span>• ${escapeHtml(s.level)}</span>` : ''}
                    </div>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            ${(certifications?.length > 0 || languages?.length > 0) ? `
              <div class="prof-col-item">
                ${certifications?.length > 0 ? `
                  <div class="prof-section-header small">
                    <h2>SERTIFIKASI</h2>
                  </div>
                  <ul class="prof-bullet-list">
                    ${certifications.map(c => `
                      <li>
                        <strong>${escapeHtml(c.name)}</strong> — ${escapeHtml(c.issuer)} ${c.issueDate ? `(${formatDate(c.issueDate)})` : ''}
                      </li>
                    `).join('')}
                  </ul>
                ` : ''}

                ${languages?.length > 0 ? `
                  <div class="prof-section-header small" style="margin-top: 12px;">
                    <h2>BAHASA</h2>
                  </div>
                  <div class="prof-lang-grid">
                    ${languages.map(l => `
                      <span class="prof-lang-pill"><strong>${escapeHtml(l.name)}:</strong> ${escapeHtml(l.level || 'Aktif')}</span>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  },

  /**
   * 4. CREATIVE TECH TEMPLATE
   */
  creative(data) {
    const { personal, summary, experience, education, skills, projects, certifications, languages } = data;

    return `
      <div class="cv-template template-creative">
        <!-- Accent Stripe Edge -->
        <div class="creative-accent-stripe"></div>

        <div class="creative-content-wrapper">
          <!-- Top Creative Header -->
          <header class="creative-header">
            <div class="creative-header-left">
              <span class="creative-status-badge">Available for Work</span>
              <h1 class="creative-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
              <p class="creative-title">${escapeHtml(personal.jobTitle || 'Profesi / Posisi')}</p>

              <div class="creative-contacts">
                ${personal.email ? `<span class="creative-chip"><i data-lucide="mail"></i>${escapeHtml(personal.email)}</span>` : ''}
                ${personal.phone ? `<span class="creative-chip"><i data-lucide="phone"></i>${escapeHtml(personal.phone)}</span>` : ''}
                ${personal.location ? `<span class="creative-chip"><i data-lucide="map-pin"></i>${escapeHtml(personal.location)}</span>` : ''}
                ${personal.linkedin ? `<span class="creative-chip"><i data-lucide="linkedin"></i><a href="${escapeHtml(personal.linkedin)}" target="_blank">LinkedIn</a></span>` : ''}
                ${personal.github ? `<span class="creative-chip"><i data-lucide="github"></i><a href="${escapeHtml(personal.github)}" target="_blank">GitHub</a></span>` : ''}
                ${personal.website ? `<span class="creative-chip"><i data-lucide="globe"></i><a href="${escapeHtml(personal.website)}" target="_blank">Portfolio</a></span>` : ''}
              </div>
            </div>

            ${personal.photo ? `
              <div class="creative-avatar-box">
                <img src="${escapeHtml(personal.photo)}" alt="${escapeHtml(personal.fullName)}" class="creative-avatar" />
              </div>
            ` : ''}
          </header>

          ${summary ? `
            <section class="creative-section">
              <div class="creative-heading">
                <div class="heading-indicator"></div>
                <h2>Tentang Saya</h2>
              </div>
              <p class="creative-summary">${escapeHtml(summary)}</p>
            </section>
          ` : ''}

          <!-- Experience Section -->
          ${experience && experience.length > 0 ? `
            <section class="creative-section">
              <div class="creative-heading">
                <div class="heading-indicator"></div>
                <h2>Pengalaman Karier</h2>
              </div>
              <div class="creative-timeline">
                ${experience.map(exp => `
                  <div class="creative-card">
                    <div class="card-head">
                      <div>
                        <h3 class="card-title">${escapeHtml(exp.position)}</h3>
                        <span class="card-company">${escapeHtml(exp.company)}</span>
                      </div>
                      <span class="card-badge">
                        ${formatDate(exp.startDate)} — ${exp.isCurrent ? 'Present' : formatDate(exp.endDate)}
                      </span>
                    </div>
                    <div class="card-body">
                      ${renderDescription(exp.description)}
                    </div>
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          <!-- Projects Section -->
          ${projects && projects.length > 0 ? `
            <section class="creative-section">
              <div class="creative-heading">
                <div class="heading-indicator"></div>
                <h2>Proyek Unggulan</h2>
              </div>
              <div class="creative-projects-grid">
                ${projects.map(proj => `
                  <div class="creative-project-card">
                    <div class="proj-top">
                      <h4 class="proj-title">${escapeHtml(proj.name)}</h4>
                      <div class="proj-icons">
                        ${proj.projectUrl ? `<a href="${escapeHtml(proj.projectUrl)}" target="_blank"><i data-lucide="external-link"></i></a>` : ''}
                        ${proj.githubUrl ? `<a href="${escapeHtml(proj.githubUrl)}" target="_blank"><i data-lucide="github"></i></a>` : ''}
                      </div>
                    </div>
                    <p class="proj-desc">${escapeHtml(proj.description || '')}</p>
                    ${proj.technologies ? `<div class="creative-tags">${proj.technologies.split(',').map(t => `<span class="tech-tag">${escapeHtml(t.trim())}</span>`).join('')}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          <!-- Education Section -->
          ${education && education.length > 0 ? `
            <section class="creative-section">
              <div class="creative-heading">
                <div class="heading-indicator"></div>
                <h2>Pendidikan & Kualifikasi</h2>
              </div>
              <div class="creative-cards-row">
                ${education.map(edu => `
                  <div class="creative-mini-card">
                    <div class="card-head">
                      <h4 class="card-title">${escapeHtml(edu.degree)} ${edu.field ? `(${escapeHtml(edu.field)})` : ''}</h4>
                      <span class="card-badge">${escapeHtml(edu.startYear || '')} - ${escapeHtml(edu.endYear || '')}</span>
                    </div>
                    <div class="card-company">${escapeHtml(edu.institution)} ${edu.gpa ? `• IPK ${escapeHtml(edu.gpa)}` : ''}</div>
                    ${edu.description ? `<p class="mini-desc">${escapeHtml(edu.description)}</p>` : ''}
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          <!-- Skills Section -->
          ${skills && skills.length > 0 ? `
            <section class="creative-section">
              <div class="creative-heading">
                <div class="heading-indicator"></div>
                <h2>Keahlian & Perkakas</h2>
              </div>
              <div class="creative-skill-cloud">
                ${skills.map(s => `
                  <div class="creative-skill-badge">
                    <span class="name">${escapeHtml(s.name)}</span>
                    ${s.level ? `<span class="level">${escapeHtml(s.level)}</span>` : ''}
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          <!-- Certifications & Languages -->
          ${(certifications?.length > 0 || languages?.length > 0) ? `
            <div class="creative-bottom-grid">
              ${certifications?.length > 0 ? `
                <div class="creative-subcol">
                  <div class="creative-heading small">
                    <div class="heading-indicator"></div>
                    <h2>Sertifikasi</h2>
                  </div>
                  <div class="creative-cert-list">
                    ${certifications.map(c => `
                      <div class="creative-cert-item">
                        <span class="c-title">${escapeHtml(c.name)}</span>
                        <span class="c-sub">${escapeHtml(c.issuer)} ${c.issueDate ? `(${formatDate(c.issueDate)})` : ''}</span>
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              ${languages?.length > 0 ? `
                <div class="creative-subcol">
                  <div class="creative-heading small">
                    <div class="heading-indicator"></div>
                    <h2>Bahasa</h2>
                  </div>
                  <div class="creative-lang-list">
                    ${languages.map(l => `
                      <div class="creative-lang-chip">
                        <strong>${escapeHtml(l.name)}</strong>: ${escapeHtml(l.level || 'Fluent')}
                      </div>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }
};
