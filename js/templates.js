/**
 * CV Studio - 16 Professional Template HTML Renderers
 * Pure Semantic, High-Precision HTML for 16 Distinct Layouts Across 4 Categories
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

function safeUrl(url) {
  if (!url) return '#';
  const str = String(url).trim();
  if (/^(javascript|vbscript|data):/i.test(str)) {
    return '#';
  }
  return escapeHtml(str);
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
  /* =========================================================================
     KATEGORI A: ATS-FRIENDLY (1 - 4)
     ========================================================================= */

  /**
   * 1. ATS CLASSIC
   * 100% text-standard, single column, clean linear flow, no parsing barriers
   */
  'ats-classic'(data) {
    const { personal, summary, experience, education, skills, projects, certifications, languages, awards, organizations } = data;
    return `
      <div class="cv-template tmpl-ats-classic">
        <header class="ats-header">
          <h1 class="ats-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
          <div class="ats-title">${escapeHtml(personal.jobTitle || 'Profesi / Posisi')}</div>
          <div class="ats-contact-line">
            ${personal.email ? `<span>${escapeHtml(personal.email)}</span>` : ''}
            ${personal.phone ? `<span>• ${escapeHtml(personal.phone)}</span>` : ''}
            ${personal.location ? `<span>• ${escapeHtml(personal.location)}</span>` : ''}
            ${personal.linkedin ? `<span>• <a href="${safeUrl(personal.linkedin)}" target="_blank">${escapeHtml(personal.linkedin.replace(/^https?:\/\/(www\.)?/, ''))}</a></span>` : ''}
            ${personal.github ? `<span>• <a href="${safeUrl(personal.github)}" target="_blank">${escapeHtml(personal.github.replace(/^https?:\/\/(www\.)?/, ''))}</a></span>` : ''}
          </div>
        </header>

        ${summary ? `
          <section class="ats-section">
            <h2 class="ats-section-title">PROFESSIONAL SUMMARY</h2>
            <p class="ats-paragraph">${escapeHtml(summary)}</p>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="ats-section">
            <h2 class="ats-section-title">WORK EXPERIENCE</h2>
            <div class="ats-entries">
              ${experience.map(exp => `
                <div class="ats-entry">
                  <div class="ats-entry-row">
                    <span class="ats-entry-role"><strong>${escapeHtml(exp.position)}</strong>, ${escapeHtml(exp.company)}</span>
                    <span class="ats-entry-date">${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Present' : formatDate(exp.endDate)}</span>
                  </div>
                  <div class="ats-entry-desc">${renderDescription(exp.description)}</div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="ats-section">
            <h2 class="ats-section-title">EDUCATION</h2>
            <div class="ats-entries">
              ${education.map(edu => `
                <div class="ats-entry">
                  <div class="ats-entry-row">
                    <span class="ats-entry-role"><strong>${escapeHtml(edu.degree)}</strong> ${edu.field ? `in ${escapeHtml(edu.field)}` : ''}, ${escapeHtml(edu.institution)}</span>
                    <span class="ats-entry-date">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                  </div>
                  ${edu.gpa ? `<div class="ats-meta">GPA / IPK: ${escapeHtml(edu.gpa)}</div>` : ''}
                  ${edu.description ? `<div class="ats-entry-desc">${renderDescription(edu.description)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="ats-section">
            <h2 class="ats-section-title">TECHNICAL & PROFESSIONAL SKILLS</h2>
            <p class="ats-skills-line">
              ${skills.map(s => `<strong>${escapeHtml(s.name)}</strong>${s.level ? ` (${escapeHtml(s.level)})` : ''}`).join(' • ')}
            </p>
          </section>
        ` : ''}

        ${projects?.length > 0 ? `
          <section class="ats-section">
            <h2 class="ats-section-title">KEY PROJECTS</h2>
            <div class="ats-entries">
              ${projects.map(proj => `
                <div class="ats-entry">
                  <div class="ats-entry-row">
                    <span class="ats-entry-role"><strong>${escapeHtml(proj.name)}</strong></span>
                    ${proj.projectUrl ? `<span class="ats-entry-date">${escapeHtml(proj.projectUrl)}</span>` : ''}
                  </div>
                  <p class="ats-paragraph">${escapeHtml(proj.description || '')}</p>
                  ${proj.technologies ? `<div class="ats-meta">Technologies: ${escapeHtml(proj.technologies)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${certifications?.length > 0 ? `
          <section class="ats-section">
            <h2 class="ats-section-title">CERTIFICATIONS</h2>
            <ul class="ats-bullet-list">
              ${certifications.map(c => `<li><strong>${escapeHtml(c.name)}</strong> — ${escapeHtml(c.issuer)} (${formatDate(c.issueDate)})</li>`).join('')}
            </ul>
          </section>
        ` : ''}

        ${awards?.length > 0 ? `
          <section class="ats-section">
            <h2 class="ats-section-title">HONORS & AWARDS</h2>
            <ul class="ats-bullet-list">
              ${awards.map(a => `<li><strong>${escapeHtml(a.title)}</strong>, ${escapeHtml(a.issuer)} (${escapeHtml(a.year)})</li>`).join('')}
            </ul>
          </section>
        ` : ''}

        ${languages?.length > 0 ? `
          <section class="ats-section">
            <h2 class="ats-section-title">LANGUAGES</h2>
            <p class="ats-paragraph">${languages.map(l => `${escapeHtml(l.name)} (${escapeHtml(l.level || 'Fluent')})`).join(', ')}</p>
          </section>
        ` : ''}
      </div>
    `;
  },

  /**
   * 2. ATS MODERN
   * Clean divider lines, right-aligned dates, category-grouped skills
   */
  'ats-modern'(data) {
    const { personal, summary, experience, education, skills, projects, certifications, languages } = data;
    return `
      <div class="cv-template tmpl-ats-modern">
        <header class="ats-mod-header">
          <h1 class="ats-mod-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
          <p class="ats-mod-title">${escapeHtml(personal.jobTitle || 'Profesi / Posisi')}</p>
          <div class="ats-mod-contacts">
            ${personal.email ? `<span>${escapeHtml(personal.email)}</span>` : ''}
            ${personal.phone ? `<span>| ${escapeHtml(personal.phone)}</span>` : ''}
            ${personal.location ? `<span>| ${escapeHtml(personal.location)}</span>` : ''}
            ${personal.linkedin ? `<span>| LinkedIn: ${escapeHtml(personal.linkedin.replace(/^https?:\/\/(www\.)?/, ''))}</span>` : ''}
          </div>
        </header>

        ${summary ? `
          <section class="ats-mod-section">
            <h2 class="ats-mod-sec-title"><span>SUMMARY</span></h2>
            <p class="ats-mod-text">${escapeHtml(summary)}</p>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="ats-mod-section">
            <h2 class="ats-mod-sec-title"><span>EXPERIENCE</span></h2>
            ${experience.map(exp => `
              <div class="ats-mod-item">
                <div class="ats-mod-top">
                  <div class="ats-mod-role"><strong>${escapeHtml(exp.position)}</strong> | ${escapeHtml(exp.company)}</div>
                  <div class="ats-mod-date">${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Present' : formatDate(exp.endDate)}</div>
                </div>
                <div class="ats-mod-body">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="ats-mod-section">
            <h2 class="ats-mod-sec-title"><span>EDUCATION</span></h2>
            ${education.map(edu => `
              <div class="ats-mod-item">
                <div class="ats-mod-top">
                  <div class="ats-mod-role"><strong>${escapeHtml(edu.degree)}</strong> ${edu.field ? `in ${escapeHtml(edu.field)}` : ''} | ${escapeHtml(edu.institution)}</div>
                  <div class="ats-mod-date">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</div>
                </div>
                ${edu.gpa ? `<div class="ats-mod-meta">IPK / GPA: ${escapeHtml(edu.gpa)}</div>` : ''}
                ${edu.description ? `<div class="ats-mod-body">${renderDescription(edu.description)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="ats-mod-section">
            <h2 class="ats-mod-sec-title"><span>SKILLS</span></h2>
            <div class="ats-mod-skills-grid">
              ${skills.map(s => `<div class="ats-mod-skill-item"><strong>${escapeHtml(s.name)}</strong>: ${escapeHtml(s.level || 'Competent')}</div>`).join('')}
            </div>
          </section>
        ` : ''}

        ${(certifications?.length > 0 || languages?.length > 0) ? `
          <div class="ats-mod-two-col">
            ${certifications?.length > 0 ? `
              <div>
                <h3 class="ats-mod-sub-title">CERTIFICATIONS</h3>
                <ul class="ats-mod-list">
                  ${certifications.map(c => `<li><strong>${escapeHtml(c.name)}</strong> (${escapeHtml(c.issuer)})</li>`).join('')}
                </ul>
              </div>
            ` : ''}
            ${languages?.length > 0 ? `
              <div>
                <h3 class="ats-mod-sub-title">LANGUAGES</h3>
                <ul class="ats-mod-list">
                  ${languages.map(l => `<li><strong>${escapeHtml(l.name)}</strong>: ${escapeHtml(l.level || 'Fluent')}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </div>
        ` : ''}
      </div>
    `;
  },

  /**
   * 3. EXECUTIVE ATS
   * High-level managerial ATS resume with Core Competencies Matrix
   */
  'ats-executive'(data) {
    const { personal, summary, experience, education, skills, certifications, awards, references } = data;
    return `
      <div class="cv-template tmpl-ats-executive">
        <header class="ats-exec-header">
          <h1 class="ats-exec-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
          <div class="ats-exec-title">${escapeHtml(personal.jobTitle || 'Executive Title')}</div>
          <div class="ats-exec-contacts">
            <span>${escapeHtml(personal.location || '')}</span> •
            <span>${escapeHtml(personal.email || '')}</span> •
            <span>${escapeHtml(personal.phone || '')}</span> •
            <span>${escapeHtml(personal.linkedin || '')}</span>
          </div>
        </header>

        ${summary ? `
          <section class="ats-exec-sec">
            <h2 class="ats-exec-heading">EXECUTIVE LEADERSHIP PROFILE</h2>
            <p class="ats-exec-summary">${escapeHtml(summary)}</p>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="ats-exec-sec">
            <h2 class="ats-exec-heading">CORE COMPETENCIES & EXPERTISE</h2>
            <div class="ats-exec-competencies">
              ${skills.map(s => `<div class="comp-box"><span>■</span> ${escapeHtml(s.name)}</div>`).join('')}
            </div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="ats-exec-sec">
            <h2 class="ats-exec-heading">EXECUTIVE EXPERIENCE & CAREER TRAJECTORY</h2>
            ${experience.map(exp => `
              <div class="ats-exec-item">
                <div class="ats-exec-top">
                  <div><strong class="ats-exec-role">${escapeHtml(exp.position)}</strong> | <span class="ats-exec-co">${escapeHtml(exp.company)}</span></div>
                  <div class="ats-exec-time">${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Present' : formatDate(exp.endDate)}</div>
                </div>
                <div class="ats-exec-desc">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="ats-exec-sec">
            <h2 class="ats-exec-heading">EDUCATION & CREDENTIALS</h2>
            ${education.map(edu => `
              <div class="ats-exec-item">
                <div class="ats-exec-top">
                  <div><strong>${escapeHtml(edu.degree)}</strong> ${edu.field ? `in ${escapeHtml(edu.field)}` : ''} | ${escapeHtml(edu.institution)}</div>
                  <div class="ats-exec-time">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</div>
                </div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${awards?.length > 0 ? `
          <section class="ats-exec-sec">
            <h2 class="ats-exec-heading">HONORS & LEADERSHIP AWARDS</h2>
            <ul class="ats-bullet-list">
              ${awards.map(a => `<li><strong>${escapeHtml(a.title)}</strong> — ${escapeHtml(a.issuer)} (${escapeHtml(a.year)})</li>`).join('')}
            </ul>
          </section>
        ` : ''}

        ${references?.length > 0 ? `
          <section class="ats-exec-sec">
            <h2 class="ats-exec-heading">PROFESSIONAL REFERENCES</h2>
            <div class="ats-exec-competencies">
              ${references.map(r => `<div><strong>${escapeHtml(r.name)}</strong> (${escapeHtml(r.position)} - ${escapeHtml(r.company)})</div>`).join('')}
            </div>
          </section>
        ` : ''}
      </div>
    `;
  },

  /**
   * 4. GRADUATE ATS
   * Education and campus achievements positioned at the top for early-career
   */
  'ats-graduate'(data) {
    const { personal, summary, education, experience, skills, projects, organizations, certifications } = data;
    return `
      <div class="cv-template tmpl-ats-graduate">
        <header class="ats-grad-header">
          <h1 class="ats-grad-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
          <div class="ats-grad-title">${escapeHtml(personal.jobTitle || 'Graduate Candidate')}</div>
          <div class="ats-grad-contact">
            <span>${escapeHtml(personal.email || '')}</span> |
            <span>${escapeHtml(personal.phone || '')}</span> |
            <span>${escapeHtml(personal.location || '')}</span> |
            <span>${escapeHtml(personal.linkedin || '')}</span>
          </div>
        </header>

        ${summary ? `
          <section class="ats-grad-sec">
            <h2 class="ats-grad-sec-title">CAREER OBJECTIVE</h2>
            <p class="ats-grad-text">${escapeHtml(summary)}</p>
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="ats-grad-sec">
            <h2 class="ats-grad-sec-title">EDUCATION & ACADEMIC BACKGROUND</h2>
            ${education.map(edu => `
              <div class="ats-grad-item">
                <div class="ats-grad-row">
                  <strong>${escapeHtml(edu.institution)}</strong>
                  <span>${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                </div>
                <div class="ats-grad-sub">${escapeHtml(edu.degree)} ${edu.field ? `in ${escapeHtml(edu.field)}` : ''} ${edu.gpa ? `(IPK/GPA: <strong>${escapeHtml(edu.gpa)}</strong>)` : ''}</div>
                ${edu.description ? `<div class="ats-grad-desc">${renderDescription(edu.description)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="ats-grad-sec">
            <h2 class="ats-grad-sec-title">INTERNSHIP & WORK EXPERIENCE</h2>
            ${experience.map(exp => `
              <div class="ats-grad-item">
                <div class="ats-grad-row">
                  <strong>${escapeHtml(exp.position)}</strong> — ${escapeHtml(exp.company)}
                  <span>${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Present' : formatDate(exp.endDate)}</span>
                </div>
                <div class="ats-grad-desc">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${projects?.length > 0 ? `
          <section class="ats-grad-sec">
            <h2 class="ats-grad-sec-title">ACADEMIC & CAPSTONE PROJECTS</h2>
            ${projects.map(proj => `
              <div class="ats-grad-item">
                <div class="ats-grad-row">
                  <strong>${escapeHtml(proj.name)}</strong>
                  ${proj.projectUrl ? `<span>${escapeHtml(proj.projectUrl)}</span>` : ''}
                </div>
                <p class="ats-grad-text">${escapeHtml(proj.description || '')}</p>
                ${proj.technologies ? `<div class="ats-grad-meta">Tech Stack: ${escapeHtml(proj.technologies)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="ats-grad-sec">
            <h2 class="ats-grad-sec-title">CORE SKILLS</h2>
            <div class="ats-grad-skills">
              ${skills.map(s => `<span class="grad-skill-chip">${escapeHtml(s.name)}</span>`).join('')}
            </div>
          </section>
        ` : ''}

        ${organizations?.length > 0 ? `
          <section class="ats-grad-sec">
            <h2 class="ats-grad-sec-title">CAMPUS ORGANIZATIONS & LEADERSHIP</h2>
            ${organizations.map(org => `
              <div class="ats-grad-item">
                <div class="ats-grad-row">
                  <strong>${escapeHtml(org.role)}</strong>, ${escapeHtml(org.name)}
                  <span>${escapeHtml(org.startYear || '')} – ${escapeHtml(org.endYear || '')}</span>
                </div>
                <p class="ats-grad-text">${escapeHtml(org.description || '')}</p>
              </div>
            `).join('')}
          </section>
        ` : ''}
      </div>
    `;
  },


  /* =========================================================================
     KATEGORI B: CORPORATE (5 - 8)
     ========================================================================= */

  /**
   * 5. CORPORATE ELITE
   * Deep navy header strip, crisp serif/sans contrast, executive presence
   */
  'corp-elite'(data) {
    const { personal, summary, experience, education, skills, projects, certifications, languages, awards } = data;
    return `
      <div class="cv-template tmpl-corp-elite">
        <header class="elite-header">
          <div class="elite-header-content">
            ${personal.photo ? `<div class="elite-avatar"><img src="${escapeHtml(personal.photo)}" alt="${escapeHtml(personal.fullName)}" /></div>` : ''}
            <div>
              <h1 class="elite-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
              <div class="elite-title">${escapeHtml(personal.jobTitle || 'Executive Title')}</div>
            </div>
          </div>
          <div class="elite-contact-strip">
            ${personal.email ? `<span><i data-lucide="mail"></i>${escapeHtml(personal.email)}</span>` : ''}
            ${personal.phone ? `<span><i data-lucide="phone"></i>${escapeHtml(personal.phone)}</span>` : ''}
            ${personal.location ? `<span><i data-lucide="map-pin"></i>${escapeHtml(personal.location)}</span>` : ''}
            ${personal.linkedin ? `<span><i data-lucide="linkedin"></i>${escapeHtml(personal.linkedin.replace(/^https?:\/\/(www\.)?/, ''))}</span>` : ''}
          </div>
        </header>

        <div class="elite-body">
          ${summary ? `
            <section class="elite-sec">
              <h2 class="elite-sec-title">RINGKASAN EKSEKUTIF</h2>
              <p class="elite-summary-text">${escapeHtml(summary)}</p>
            </section>
          ` : ''}

          ${experience?.length > 0 ? `
            <section class="elite-sec">
              <h2 class="elite-sec-title">PENGALAMAN PROFESIONAL</h2>
              <div class="elite-entries">
                ${experience.map(exp => `
                  <div class="elite-entry">
                    <div class="elite-entry-top">
                      <span class="elite-role">${escapeHtml(exp.position)}</span>
                      <span class="elite-date">${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Sekarang' : formatDate(exp.endDate)}</span>
                    </div>
                    <div class="elite-co">${escapeHtml(exp.company)}</div>
                    <div class="elite-desc">${renderDescription(exp.description)}</div>
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          ${education?.length > 0 ? `
            <section class="elite-sec">
              <h2 class="elite-sec-title">RIWAYAT PENDIDIKAN</h2>
              <div class="elite-entries">
                ${education.map(edu => `
                  <div class="elite-entry">
                    <div class="elite-entry-top">
                      <span class="elite-role">${escapeHtml(edu.degree)} ${edu.field ? `— ${escapeHtml(edu.field)}` : ''}</span>
                      <span class="elite-date">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                    </div>
                    <div class="elite-co">${escapeHtml(edu.institution)} ${edu.gpa ? `• IPK: ${escapeHtml(edu.gpa)}` : ''}</div>
                    ${edu.description ? `<div class="elite-desc">${renderDescription(edu.description)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          <div class="elite-two-col">
            ${skills?.length > 0 ? `
              <div class="elite-col-item">
                <h3 class="elite-col-title">KEAHLIAN &amp; KOMPETENSI</h3>
                <div class="elite-skill-tags">
                  ${skills.map(s => `<span class="elite-pill">${escapeHtml(s.name)}${s.level ? ` (${escapeHtml(s.level)})` : ''}</span>`).join('')}
                </div>
              </div>
            ` : ''}

            ${(certifications?.length > 0 || awards?.length > 0) ? `
              <div class="elite-col-item">
                <h3 class="elite-col-title">SERTIFIKASI &amp; PENGHARGAAN</h3>
                <ul class="elite-bullet-list">
                  ${(certifications || []).map(c => `<li><strong>${escapeHtml(c.name)}</strong> — ${escapeHtml(c.issuer)}</li>`).join('')}
                  ${(awards || []).map(a => `<li><strong>${escapeHtml(a.title)}</strong> (${escapeHtml(a.year)})</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  },

  /**
   * 6. BUSINESS PROFESSIONAL
   * Corporate 2-column with high information density for consulting & finance
   */
  'corp-business'(data) {
    const { personal, summary, experience, education, skills, projects, certifications, languages } = data;
    return `
      <div class="cv-template tmpl-corp-biz tmpl-corp-business">
        <aside class="biz-sidebar">
          ${personal.photo ? `<div class="biz-avatar"><img src="${escapeHtml(personal.photo)}" alt="" /></div>` : ''}
          
          <div class="biz-side-sec">
            <h3 class="biz-side-title">KONTAK</h3>
            <ul class="biz-contact-list">
              ${personal.email ? `<li><i data-lucide="mail"></i><span>${escapeHtml(personal.email)}</span></li>` : ''}
              ${personal.phone ? `<li><i data-lucide="phone"></i><span>${escapeHtml(personal.phone)}</span></li>` : ''}
              ${personal.location ? `<li><i data-lucide="map-pin"></i><span>${escapeHtml(personal.location)}</span></li>` : ''}
              ${personal.linkedin ? `<li><i data-lucide="linkedin"></i><a href="${safeUrl(personal.linkedin)}" target="_blank">LinkedIn</a></li>` : ''}
            </ul>
          </div>

          ${skills?.length > 0 ? `
            <div class="biz-side-sec">
              <h3 class="biz-side-title">KOMPETENSI</h3>
              <div class="biz-skill-list">
                ${skills.map(s => `
                  <div class="biz-skill-item">
                    <span>${escapeHtml(s.name)}</span>
                    <small>${escapeHtml(s.level || '')}</small>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          ${languages?.length > 0 ? `
            <div class="biz-side-sec">
              <h3 class="biz-side-title">BAHASA</h3>
              <ul class="biz-lang-list">
                ${languages.map(l => `<li><strong>${escapeHtml(l.name)}</strong>: ${escapeHtml(l.level || 'Aktif')}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          ${certifications?.length > 0 ? `
            <div class="biz-side-sec">
              <h3 class="biz-side-title">SERTIFIKASI</h3>
              <ul class="biz-cert-list">
                ${certifications.map(c => `<li><strong>${escapeHtml(c.name)}</strong><br><small>${escapeHtml(c.issuer)}</small></li>`).join('')}
              </ul>
            </div>
          ` : ''}
        </aside>

        <main class="biz-main">
          <header class="biz-header">
            <h1 class="biz-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
            <div class="biz-title">${escapeHtml(personal.jobTitle || 'Profesi / Posisi')}</div>
          </header>

          ${summary ? `
            <section class="biz-sec">
              <h2 class="biz-sec-title">PROFIL PROFESIONAL</h2>
              <p class="biz-p">${escapeHtml(summary)}</p>
            </section>
          ` : ''}

          ${experience?.length > 0 ? `
            <section class="biz-sec">
              <h2 class="biz-sec-title">RIWAYAT KARIER</h2>
              ${experience.map(exp => `
                <div class="biz-entry">
                  <div class="biz-entry-header">
                    <strong>${escapeHtml(exp.position)}</strong>
                    <span class="biz-entry-date">${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Sekarang' : formatDate(exp.endDate)}</span>
                  </div>
                  <div class="biz-entry-co">${escapeHtml(exp.company)}</div>
                  <div class="biz-entry-desc">${renderDescription(exp.description)}</div>
                </div>
              `).join('')}
            </section>
          ` : ''}

          ${education?.length > 0 ? `
            <section class="biz-sec">
              <h2 class="biz-sec-title">PENDIDIKAN</h2>
              ${education.map(edu => `
                <div class="biz-entry">
                  <div class="biz-entry-header">
                    <strong>${escapeHtml(edu.degree)} ${edu.field ? `— ${escapeHtml(edu.field)}` : ''}</strong>
                    <span class="biz-entry-date">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                  </div>
                  <div class="biz-entry-co">${escapeHtml(edu.institution)} ${edu.gpa ? `• IPK: ${escapeHtml(edu.gpa)}` : ''}</div>
                  ${edu.description ? `<div class="biz-entry-desc">${renderDescription(edu.description)}</div>` : ''}
                </div>
              `).join('')}
            </section>
          ` : ''}
        </main>
      </div>
    `;
  },

  /**
   * 7. MODERN CORPORATE
   * Clean corporate layout with subtle vertical rule and timeline flow
   */
  'corp-modern'(data) {
    const { personal, summary, experience, education, skills, projects, certifications, languages } = data;
    return `
      <div class="cv-template tmpl-corp-mod tmpl-corp-modern">
        <header class="modcorp-header">
          <div class="modcorp-header-left">
            <h1 class="modcorp-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
            <p class="modcorp-title">${escapeHtml(personal.jobTitle || 'Profesi / Posisi')}</p>
          </div>
          <div class="modcorp-header-right">
            ${personal.email ? `<div><i data-lucide="mail"></i>${escapeHtml(personal.email)}</div>` : ''}
            ${personal.phone ? `<div><i data-lucide="phone"></i>${escapeHtml(personal.phone)}</div>` : ''}
            ${personal.location ? `<div><i data-lucide="map-pin"></i>${escapeHtml(personal.location)}</div>` : ''}
          </div>
        </header>

        ${summary ? `
          <section class="modcorp-sec">
            <h2 class="modcorp-sec-head">RINGKASAN EKSEKUTIF</h2>
            <p class="modcorp-text">${escapeHtml(summary)}</p>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="modcorp-sec">
            <h2 class="modcorp-sec-head">PENGALAMAN KERJA</h2>
            <div class="modcorp-timeline">
              ${experience.map(exp => `
                <div class="modcorp-item">
                  <div class="modcorp-point"></div>
                  <div class="modcorp-card">
                    <div class="modcorp-top">
                      <span class="modcorp-role">${escapeHtml(exp.position)}</span>
                      <span class="modcorp-date">${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Sekarang' : formatDate(exp.endDate)}</span>
                    </div>
                    <div class="modcorp-co">${escapeHtml(exp.company)}</div>
                    <div class="modcorp-desc">${renderDescription(exp.description)}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="modcorp-sec">
            <h2 class="modcorp-sec-head">PENDIDIKAN</h2>
            <div class="modcorp-timeline">
              ${education.map(edu => `
                <div class="modcorp-item">
                  <div class="modcorp-point"></div>
                  <div class="modcorp-card">
                    <div class="modcorp-top">
                      <span class="modcorp-role">${escapeHtml(edu.degree)} ${edu.field ? `— ${escapeHtml(edu.field)}` : ''}</span>
                      <span class="modcorp-date">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                    </div>
                    <div class="modcorp-co">${escapeHtml(edu.institution)} ${edu.gpa ? `• IPK: ${escapeHtml(edu.gpa)}` : ''}</div>
                    ${edu.description ? `<div class="modcorp-desc">${renderDescription(edu.description)}</div>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="modcorp-sec">
            <h2 class="modcorp-sec-head">KEAHLIAN &amp; KOMPETENSI</h2>
            <div class="modcorp-skills">
              ${skills.map(s => `<span class="modcorp-chip">${escapeHtml(s.name)}${s.level ? ` (${escapeHtml(s.level)})` : ''}</span>`).join('')}
            </div>
          </section>
        ` : ''}
      </div>
    `;
  },

  /**
   * 8. SENIOR EXECUTIVE
   * C-Level & Boardroom format with executive summary and key metrics
   */
  'corp-senior'(data) {
    const { personal, summary, experience, education, skills, organizations, references } = data;
    return `
      <div class="cv-template tmpl-corp-senior">
        <header class="senior-header">
          <div class="senior-crest">EXECUTIVE RESUME</div>
          <h1 class="senior-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
          <div class="senior-sub">${escapeHtml(personal.jobTitle || 'Chief Executive Officer / VP')}</div>
          <div class="senior-contacts">
            <span>${escapeHtml(personal.location || '')}</span> |
            <span>${escapeHtml(personal.email || '')}</span> |
            <span>${escapeHtml(personal.phone || '')}</span> |
            <span>${escapeHtml(personal.linkedin || '')}</span>
          </div>
        </header>

        ${summary ? `
          <section class="senior-sec">
            <h2 class="senior-sec-title">EXECUTIVE PROFILE & STRATEGIC VISION</h2>
            <p class="senior-summary">${escapeHtml(summary)}</p>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="senior-sec">
            <h2 class="senior-sec-title">AREAS OF EXPERTISE & BOARD COMPETENCIES</h2>
            <div class="senior-comp-grid">
              ${skills.map(s => `<div class="senior-comp-item">• <strong>${escapeHtml(s.name)}</strong></div>`).join('')}
            </div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="senior-sec">
            <h2 class="senior-sec-title">EXECUTIVE LEADERSHIP & ACHIEVEMENTS</h2>
            ${experience.map(exp => `
              <div class="senior-item">
                <div class="senior-item-head">
                  <div>
                    <h3 class="senior-role">${escapeHtml(exp.position)}</h3>
                    <div class="senior-co">${escapeHtml(exp.company)}</div>
                  </div>
                  <span class="senior-time">${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Present' : formatDate(exp.endDate)}</span>
                </div>
                <div class="senior-desc">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="senior-sec">
            <h2 class="senior-sec-title">EDUCATION & POST-GRADUATE QUALIFICATIONS</h2>
            ${education.map(edu => `
              <div class="senior-item">
                <div class="senior-item-head">
                  <div>
                    <h3 class="senior-role">${escapeHtml(edu.degree)} ${edu.field ? `— ${escapeHtml(edu.field)}` : ''}</h3>
                    <div class="senior-co">${escapeHtml(edu.institution)}</div>
                  </div>
                  <span class="senior-time">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                </div>
              </div>
            `).join('')}
          </section>
        ` : ''}
      </div>
    `;
  },


  /* =========================================================================
     KATEGORI C: MODERN & CREATIVE (9 - 12)
     ========================================================================= */

  /**
   * 9. EDITORIAL MINIMAL
   * Inspired by high-end design editorial with serif typography and generous white space
   */
  'creative-editorial'(data) {
    const { personal, summary, experience, education, skills, projects, languages } = data;
    return `
      <div class="cv-template tmpl-creative-editorial">
        <header class="edit-header">
          <div class="edit-meta-num">N° 01 / RESUME</div>
          <h1 class="edit-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
          <p class="edit-title">${escapeHtml(personal.jobTitle || 'Creative & Strategy Lead')}</p>
          <div class="edit-contact-line">
            ${personal.email ? `<span>${escapeHtml(personal.email)}</span>` : ''}
            ${personal.phone ? `<span>${escapeHtml(personal.phone)}</span>` : ''}
            ${personal.location ? `<span>${escapeHtml(personal.location)}</span>` : ''}
            ${personal.website ? `<span>${escapeHtml(personal.website)}</span>` : ''}
          </div>
        </header>

        ${summary ? `
          <section class="edit-sec">
            <div class="edit-sec-label">PROFIL</div>
            <div class="edit-sec-content">
              <p class="edit-large-p">${escapeHtml(summary)}</p>
            </div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="edit-sec">
            <div class="edit-sec-label">PENGALAMAN</div>
            <div class="edit-sec-content">
              ${experience.map(exp => `
                <div class="edit-entry">
                  <div class="edit-entry-top">
                    <span class="edit-pos"><strong>${escapeHtml(exp.position)}</strong></span>
                    <span class="edit-dates">${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Present' : formatDate(exp.endDate)}</span>
                  </div>
                  <div class="edit-inst">${escapeHtml(exp.company)}</div>
                  <div class="edit-desc">${renderDescription(exp.description)}</div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="edit-sec">
            <div class="edit-sec-label">PENDIDIKAN</div>
            <div class="edit-sec-content">
              ${education.map(edu => `
                <div class="edit-entry">
                  <div class="edit-entry-top">
                    <span class="edit-pos"><strong>${escapeHtml(edu.degree)}</strong> ${edu.field ? `in ${escapeHtml(edu.field)}` : ''}</span>
                    <span class="edit-dates">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                  </div>
                  <div class="edit-inst">${escapeHtml(edu.institution)}</div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="edit-sec">
            <div class="edit-sec-label">KEAHLIAN</div>
            <div class="edit-sec-content">
              <div class="edit-skills-row">
                ${skills.map(s => `<span class="edit-skill-badge">${escapeHtml(s.name)}</span>`).join('')}
              </div>
            </div>
          </section>
        ` : ''}
      </div>
    `;
  },

  /**
   * 10. CREATIVE STUDIO
   * Asymmetric studio card format with highlighted project showcase
   */
  'creative-studio'(data) {
    const { personal, summary, experience, education, skills, projects, certifications } = data;
    return `
      <div class="cv-template tmpl-creative-studio">
        <header class="studio-header">
          <div class="studio-top">
            <div>
              <span class="studio-badge">PORTFOLIO &amp; RESUME</span>
              <h1 class="studio-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
              <div class="studio-role">${escapeHtml(personal.jobTitle || 'Creative Director')}</div>
            </div>
            ${personal.photo ? `<div class="studio-avatar"><img src="${escapeHtml(personal.photo)}" alt="" /></div>` : ''}
          </div>
          <div class="studio-contacts">
            ${personal.email ? `<span class="studio-chip"><i data-lucide="mail"></i>${escapeHtml(personal.email)}</span>` : ''}
            ${personal.location ? `<span class="studio-chip"><i data-lucide="map-pin"></i>${escapeHtml(personal.location)}</span>` : ''}
            ${personal.website ? `<span class="studio-chip"><i data-lucide="globe"></i>${escapeHtml(personal.website)}</span>` : ''}
          </div>
        </header>

        ${summary ? `
          <section class="studio-sec">
            <div class="studio-head">ABOUT ME</div>
            <p class="studio-text">${escapeHtml(summary)}</p>
          </section>
        ` : ''}

        ${projects?.length > 0 ? `
          <section class="studio-sec">
            <div class="studio-head">FEATURED WORKS</div>
            <div class="studio-projects-grid">
              ${projects.map(proj => `
                <div class="studio-proj-card">
                  <div class="studio-proj-top">
                    <h4>${escapeHtml(proj.name)}</h4>
                    ${proj.projectUrl ? `<a href="${safeUrl(proj.projectUrl)}" target="_blank"><i data-lucide="external-link"></i></a>` : ''}
                  </div>
                  <p>${escapeHtml(proj.description || '')}</p>
                  ${proj.technologies ? `<div class="studio-tags">${proj.technologies.split(',').map(t => `<span>${escapeHtml(t.trim())}</span>`).join('')}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="studio-sec">
            <div class="studio-head">EXPERIENCE</div>
            <div class="studio-entries">
              ${experience.map(exp => `
                <div class="studio-item">
                  <div class="studio-item-top">
                    <strong>${escapeHtml(exp.position)}</strong>
                    <span class="studio-pill">${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Present' : formatDate(exp.endDate)}</span>
                  </div>
                  <div class="studio-co">${escapeHtml(exp.company)}</div>
                  <div class="studio-desc">${renderDescription(exp.description)}</div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="studio-sec">
            <div class="studio-head">TOOLBOX &amp; SKILLS</div>
            <div class="studio-skills-cloud">
              ${skills.map(s => `<span class="studio-skill-tag">${escapeHtml(s.name)}</span>`).join('')}
            </div>
          </section>
        ` : ''}
      </div>
    `;
  },

  /**
   * 11. TECH PROFESSIONAL
   * Software Engineer / Architect format with code style, GitHub badges, and tech stack lines
   */
  'creative-tech'(data) {
    const { personal, summary, experience, education, skills, projects, certifications, languages } = data;
    return `
      <div class="cv-template tmpl-creative-tech">
        <header class="tech-header">
          <div class="tech-header-left">
            <div class="tech-terminal-badge">&gt; dev.resume // 2026</div>
            <h1 class="tech-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
            <p class="tech-title">${escapeHtml(personal.jobTitle || 'Full Stack Engineer')}</p>
            <div class="tech-contact-row">
              ${personal.email ? `<span><i data-lucide="mail"></i>${escapeHtml(personal.email)}</span>` : ''}
              ${personal.location ? `<span><i data-lucide="map-pin"></i>${escapeHtml(personal.location)}</span>` : ''}
              ${personal.github ? `<span><i data-lucide="github"></i><a href="${safeUrl(personal.github)}" target="_blank">${escapeHtml(personal.github.replace(/^https?:\/\/(www\.)?/, ''))}</a></span>` : ''}
              ${personal.website ? `<span><i data-lucide="globe"></i>${escapeHtml(personal.website)}</span>` : ''}
            </div>
          </div>
        </header>

        ${summary ? `
          <section class="tech-sec">
            <h2 class="tech-heading"><span class="tech-icon">#</span> OVERVIEW</h2>
            <p class="tech-summary">${escapeHtml(summary)}</p>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="tech-sec">
            <h2 class="tech-heading"><span class="tech-icon">#</span> TECH STACK &amp; CAPABILITIES</h2>
            <div class="tech-chips-wrap">
              ${skills.map(s => `<span class="tech-chip"><code>${escapeHtml(s.name)}</code>${s.level ? `<small>${escapeHtml(s.level)}</small>` : ''}</span>`).join('')}
            </div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="tech-sec">
            <h2 class="tech-heading"><span class="tech-icon">#</span> WORK HISTORY</h2>
            ${experience.map(exp => `
              <div class="tech-card">
                <div class="tech-card-top">
                  <div>
                    <h3 class="tech-role">${escapeHtml(exp.position)}</h3>
                    <div class="tech-co">@${escapeHtml(exp.company)}</div>
                  </div>
                  <span class="tech-badge-date">${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Current' : formatDate(exp.endDate)}</span>
                </div>
                <div class="tech-body">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${projects?.length > 0 ? `
          <section class="tech-sec">
            <h2 class="tech-heading"><span class="tech-icon">#</span> FEATURED REPOSITORIES &amp; PROJECTS</h2>
            <div class="tech-grid-proj">
              ${projects.map(proj => `
                <div class="tech-proj-box">
                  <div class="proj-head">
                    <strong>${escapeHtml(proj.name)}</strong>
                    <div class="proj-links">
                      ${proj.projectUrl ? `<a href="${safeUrl(proj.projectUrl)}" target="_blank"><i data-lucide="external-link"></i></a>` : ''}
                      ${proj.githubUrl ? `<a href="${safeUrl(proj.githubUrl)}" target="_blank"><i data-lucide="github"></i></a>` : ''}
                    </div>
                  </div>
                  <p>${escapeHtml(proj.description || '')}</p>
                  ${proj.technologies ? `<div class="tech-stack-tag">stack: [${escapeHtml(proj.technologies)}]</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="tech-sec">
            <h2 class="tech-heading"><span class="tech-icon">#</span> EDUCATION</h2>
            ${education.map(edu => `
              <div class="tech-edu-line">
                <strong>${escapeHtml(edu.degree)} ${edu.field ? `in ${escapeHtml(edu.field)}` : ''}</strong> — ${escapeHtml(edu.institution)} (${escapeHtml(edu.startYear || '')} - ${escapeHtml(edu.endYear || '')})
              </div>
            `).join('')}
          </section>
        ` : ''}
      </div>
    `;
  },

  /**
   * 12. CONTEMPORARY
   * Clean modern split layout with contrast header and fluid typography
   */
  'creative-contemporary'(data) {
    const { personal, summary, experience, education, skills, projects, certifications, languages } = data;
    return `
      <div class="cv-template tmpl-creative-contemp tmpl-creative-contemporary">
        <aside class="contemp-sidebar">
          ${personal.photo ? `<div class="contemp-avatar"><img src="${escapeHtml(personal.photo)}" alt="" /></div>` : ''}
          <h2 class="contemp-side-head">CONTACT</h2>
          <div class="contemp-contacts">
            ${personal.email ? `<div>${escapeHtml(personal.email)}</div>` : ''}
            ${personal.phone ? `<div>${escapeHtml(personal.phone)}</div>` : ''}
            ${personal.location ? `<div>${escapeHtml(personal.location)}</div>` : ''}
            ${personal.linkedin ? `<div><a href="${safeUrl(personal.linkedin)}" target="_blank">LinkedIn</a></div>` : ''}
          </div>

          ${skills?.length > 0 ? `
            <h2 class="contemp-side-head">SKILLS</h2>
            <div class="contemp-skills">
              ${skills.map(s => `<div class="contemp-skill-item"><span>${escapeHtml(s.name)}</span><small>${escapeHtml(s.level || '')}</small></div>`).join('')}
            </div>
          ` : ''}

          ${languages?.length > 0 ? `
            <h2 class="contemp-side-head">LANGUAGES</h2>
            <div class="contemp-contacts">
              ${languages.map(l => `<div><strong>${escapeHtml(l.name)}</strong>: ${escapeHtml(l.level || 'Fluent')}</div>`).join('')}
            </div>
          ` : ''}
        </aside>

        <main class="contemp-main">
          <header class="contemp-header">
            <h1 class="contemp-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
            <div class="contemp-title">${escapeHtml(personal.jobTitle || 'Creative Professional')}</div>
          </header>

          ${summary ? `
            <section class="contemp-sec">
              <h2 class="contemp-sec-title">PROFILE</h2>
              <p class="contemp-p">${escapeHtml(summary)}</p>
            </section>
          ` : ''}

          ${experience?.length > 0 ? `
            <section class="contemp-sec">
              <h2 class="contemp-sec-title">EXPERIENCE</h2>
              ${experience.map(exp => `
                <div class="contemp-entry">
                  <div class="contemp-top">
                    <strong>${escapeHtml(exp.position)}</strong>
                    <span>${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Present' : formatDate(exp.endDate)}</span>
                  </div>
                  <div class="contemp-co">${escapeHtml(exp.company)}</div>
                  <div class="contemp-desc">${renderDescription(exp.description)}</div>
                </div>
              `).join('')}
            </section>
          ` : ''}

          ${education?.length > 0 ? `
            <section class="contemp-sec">
              <h2 class="contemp-sec-title">EDUCATION</h2>
              ${education.map(edu => `
                <div class="contemp-entry">
                  <div class="contemp-top">
                    <strong>${escapeHtml(edu.degree)}</strong>
                    <span>${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                  </div>
                  <div class="contemp-co">${escapeHtml(edu.institution)}</div>
                </div>
              `).join('')}
            </section>
          ` : ''}
        </main>
      </div>
    `;
  },


  /* =========================================================================
     KATEGORI D: SPECIALIZED (13 - 16)
     ========================================================================= */

  /**
   * 13. ACADEMIC CV
   * Complete academic curriculum vitae format: Publications, Research, Honors
   */
  'spec-academic'(data) {
    const { personal, summary, education, experience, publications, awards, certifications, languages } = data;
    return `
      <div class="cv-template tmpl-spec-academic">
        <header class="acad-header">
          <h1 class="acad-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}, Ph.D.</h1>
          <div class="acad-title">${escapeHtml(personal.jobTitle || 'Faculty Member & Senior Researcher')}</div>
          <div class="acad-contact">
            ${personal.location ? `<span>${escapeHtml(personal.location)}</span> • ` : ''}
            ${personal.email ? `<span>Email: ${escapeHtml(personal.email)}</span> • ` : ''}
            ${personal.phone ? `<span>Tel: ${escapeHtml(personal.phone)}</span> • ` : ''}
            ${personal.website ? `<span>Website: ${escapeHtml(personal.website)}</span>` : ''}
          </div>
        </header>

        ${summary ? `
          <section class="acad-sec">
            <h2 class="acad-sec-title">RESEARCH STATEMENT & INTERESTS</h2>
            <p class="acad-p">${escapeHtml(summary)}</p>
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="acad-sec">
            <h2 class="acad-sec-title">EDUCATION</h2>
            ${education.map(edu => `
              <div class="acad-entry">
                <div class="acad-entry-top">
                  <strong>${escapeHtml(edu.degree)} ${edu.field ? `in ${escapeHtml(edu.field)}` : ''}</strong>
                  <span>${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                </div>
                <div class="acad-sub">${escapeHtml(edu.institution)} ${edu.gpa ? `(GPA: ${escapeHtml(edu.gpa)})` : ''}</div>
                ${edu.description ? `<div class="acad-desc">${renderDescription(edu.description)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="acad-sec">
            <h2 class="acad-sec-title">ACADEMIC & TEACHING APPOINTMENTS</h2>
            ${experience.map(exp => `
              <div class="acad-entry">
                <div class="acad-entry-top">
                  <strong>${escapeHtml(exp.position)}</strong>
                  <span>${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Present' : formatDate(exp.endDate)}</span>
                </div>
                <div class="acad-sub">${escapeHtml(exp.company)}</div>
                <div class="acad-desc">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${publications?.length > 0 ? `
          <section class="acad-sec">
            <h2 class="acad-sec-title">PEER-REVIEWED PUBLICATIONS</h2>
            <ol class="acad-ordered-list">
              ${publications.map(pub => `
                <li>
                  "${escapeHtml(pub.title)}", <em>${escapeHtml(pub.publisher)}</em>, ${escapeHtml(pub.date)}.
                  ${pub.url ? `<a href="${safeUrl(pub.url)}" target="_blank">[DOI / Link]</a>` : ''}
                </li>
              `).join('')}
            </ol>
          </section>
        ` : ''}

        ${awards?.length > 0 ? `
          <section class="acad-sec">
            <h2 class="acad-sec-title">HONORS, AWARDS & FELLOWSHIPS</h2>
            <ul class="acad-bullet-list">
              ${awards.map(a => `<li><strong>${escapeHtml(a.title)}</strong>, ${escapeHtml(a.issuer)} (${escapeHtml(a.year)})</li>`).join('')}
            </ul>
          </section>
        ` : ''}

        ${languages?.length > 0 ? `
          <section class="acad-sec">
            <h2 class="acad-sec-title">LANGUAGES</h2>
            <p class="acad-p">${languages.map(l => `${escapeHtml(l.name)} (${escapeHtml(l.level || 'Fluent')})`).join(', ')}</p>
          </section>
        ` : ''}
      </div>
    `;
  },

  /**
   * 14. ENGINEERING
   * Structured technical format with engineering discipline, project specs, & patents
   */
  'spec-engineering'(data) {
    const { personal, summary, experience, education, skills, projects, certifications } = data;
    return `
      <div class="cv-template tmpl-spec-eng tmpl-spec-engineering">
        <header class="eng-header">
          <div class="eng-header-top">
            <div>
              <h1 class="eng-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
              <div class="eng-disc">${escapeHtml(personal.jobTitle || 'Lead Systems / DevOps Engineer')}</div>
            </div>
            ${personal.photo ? `<div class="eng-avatar"><img src="${escapeHtml(personal.photo)}" alt="" /></div>` : ''}
          </div>
          <div class="eng-specs-strip">
            <span><strong>EMAIL:</strong> ${escapeHtml(personal.email || '')}</span>
            <span><strong>TEL:</strong> ${escapeHtml(personal.phone || '')}</span>
            <span><strong>LOCATION:</strong> ${escapeHtml(personal.location || '')}</span>
            ${personal.github ? `<span><strong>REPO:</strong> ${escapeHtml(personal.github.replace(/^https?:\/\/(www\.)?/, ''))}</span>` : ''}
          </div>
        </header>

        ${summary ? `
          <section class="eng-sec">
            <div class="eng-sec-bar">TECHNICAL PROFILE &amp; CORE FOCUS</div>
            <p class="eng-summary">${escapeHtml(summary)}</p>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="eng-sec">
            <div class="eng-sec-bar">ENGINEERING SKILLS MATRIX</div>
            <div class="eng-matrix">
              ${skills.map(s => `
                <div class="eng-matrix-cell">
                  <strong>${escapeHtml(s.name)}</strong>
                  <span>${escapeHtml(s.level || 'Proficient')}</span>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="eng-sec">
            <div class="eng-sec-bar">ENGINEERING &amp; PRODUCTION EXPERIENCE</div>
            ${experience.map(exp => `
              <div class="eng-entry">
                <div class="eng-entry-head">
                  <span class="eng-role">${escapeHtml(exp.position)}</span>
                  <span class="eng-dates">${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Present' : formatDate(exp.endDate)}</span>
                </div>
                <div class="eng-co">${escapeHtml(exp.company)}</div>
                <div class="eng-desc">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${projects?.length > 0 ? `
          <section class="eng-sec">
            <div class="eng-sec-bar">KEY ENGINEERING PROJECTS &amp; ARCHITECTURES</div>
            ${projects.map(proj => `
              <div class="eng-proj-card">
                <div class="eng-proj-top">
                  <strong>${escapeHtml(proj.name)}</strong>
                  ${proj.projectUrl ? `<span>${escapeHtml(proj.projectUrl)}</span>` : ''}
                </div>
                <p>${escapeHtml(proj.description || '')}</p>
                ${proj.technologies ? `<div class="eng-spec-line">Spec / Tools: ${escapeHtml(proj.technologies)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="eng-sec">
            <div class="eng-sec-bar">ACADEMIC DEGREES</div>
            ${education.map(edu => `
              <div class="eng-entry">
                <div class="eng-entry-head">
                  <span class="eng-role">${escapeHtml(edu.degree)} ${edu.field ? `in ${escapeHtml(edu.field)}` : ''}</span>
                  <span class="eng-dates">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                </div>
                <div class="eng-co">${escapeHtml(edu.institution)} ${edu.gpa ? `• GPA: ${escapeHtml(edu.gpa)}` : ''}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}
      </div>
    `;
  },

  /**
   * 15. INTERNATIONAL
   * Global/Europass compliant standard with multilingual matrix and international mobility
   */
  'spec-international'(data) {
    const { personal, summary, experience, education, languages, skills, certifications } = data;
    return `
      <div class="cv-template tmpl-spec-intl tmpl-spec-international">
        <header class="intl-header">
          <div class="intl-title-block">
            <div class="intl-flag-text">GLOBAL MOBILITY RESUME</div>
            <h1 class="intl-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
            <div class="intl-role">${escapeHtml(personal.jobTitle || 'International Business Specialist')}</div>
          </div>
          ${personal.photo ? `<div class="intl-avatar"><img src="${escapeHtml(personal.photo)}" alt="" /></div>` : ''}
        </header>

        <div class="intl-meta-grid">
          <div><strong>Address / Location:</strong> ${escapeHtml(personal.location || '')}</div>
          <div><strong>Email:</strong> ${escapeHtml(personal.email || '')}</div>
          <div><strong>Telephone:</strong> ${escapeHtml(personal.phone || '')}</div>
          <div><strong>LinkedIn:</strong> ${escapeHtml(personal.linkedin || '')}</div>
        </div>

        ${summary ? `
          <section class="intl-sec">
            <h2 class="intl-sec-title">PROFESSIONAL PROFILE</h2>
            <p class="intl-p">${escapeHtml(summary)}</p>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="intl-sec">
            <h2 class="intl-sec-title">OCCUPATIONAL EXPERIENCE</h2>
            ${experience.map(exp => `
              <div class="intl-entry">
                <div class="intl-time-col">${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Present' : formatDate(exp.endDate)}</div>
                <div class="intl-content-col">
                  <strong>${escapeHtml(exp.position)}</strong>
                  <div class="intl-co">${escapeHtml(exp.company)}</div>
                  <div class="intl-desc">${renderDescription(exp.description)}</div>
                </div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="intl-sec">
            <h2 class="intl-sec-title">EDUCATION &amp; TRAINING</h2>
            ${education.map(edu => `
              <div class="intl-entry">
                <div class="intl-time-col">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</div>
                <div class="intl-content-col">
                  <strong>${escapeHtml(edu.degree)} ${edu.field ? `(${escapeHtml(edu.field)})` : ''}</strong>
                  <div class="intl-co">${escapeHtml(edu.institution)}</div>
                  ${edu.description ? `<div class="intl-desc">${renderDescription(edu.description)}</div>` : ''}
                </div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${languages?.length > 0 ? `
          <section class="intl-sec">
            <h2 class="intl-sec-title">LANGUAGE COMPETENCES</h2>
            <div class="intl-lang-table">
              ${languages.map(l => `
                <div class="intl-lang-row">
                  <span class="l-name"><strong>${escapeHtml(l.name)}</strong></span>
                  <span class="l-level">${escapeHtml(l.level || 'Fluent')}</span>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="intl-sec">
            <h2 class="intl-sec-title">DIGITAL &amp; TECHNICAL SKILLS</h2>
            <div class="intl-skills-cloud">
              ${skills.map(s => `<span class="intl-badge">${escapeHtml(s.name)}</span>`).join('')}
            </div>
          </section>
        ` : ''}
      </div>
    `;
  },

  /**
   * 16. ENTRY-LEVEL
   * Fresh graduate / early-career format emphasizing education, projects, & volunteering
   */
  'spec-entry'(data) {
    const { personal, summary, education, experience, projects, skills, organizations, volunteering } = data;
    return `
      <div class="cv-template tmpl-spec-entry">
        <header class="entry-header-card">
          <h1 class="entry-name">${escapeHtml(personal.fullName || 'Nama Lengkap')}</h1>
          <div class="entry-target">${escapeHtml(personal.jobTitle || 'Entry-Level Associate')}</div>
          <div class="entry-contacts">
            <span>${escapeHtml(personal.email || '')}</span> •
            <span>${escapeHtml(personal.phone || '')}</span> •
            <span>${escapeHtml(personal.location || '')}</span>
          </div>
        </header>

        ${summary ? `
          <section class="entry-sec">
            <h2 class="entry-sec-title">RINGKASAN &amp; TUJUAN KARIER</h2>
            <p class="entry-p">${escapeHtml(summary)}</p>
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="entry-sec">
            <h2 class="entry-sec-title">PENDIDIKAN UTAMA</h2>
            ${education.map(edu => `
              <div class="entry-card-item">
                <div class="entry-card-head">
                  <strong>${escapeHtml(edu.institution)}</strong>
                  <span>${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                </div>
                <div class="entry-card-sub">${escapeHtml(edu.degree)} ${edu.field ? `— ${escapeHtml(edu.field)}` : ''} ${edu.gpa ? `(IPK: <strong>${escapeHtml(edu.gpa)}</strong>)` : ''}</div>
                ${edu.description ? `<div class="entry-card-desc">${renderDescription(edu.description)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="entry-sec">
            <h2 class="entry-sec-title">PENGALAMAN MAGANG &amp; KERJA</h2>
            ${experience.map(exp => `
              <div class="entry-card-item">
                <div class="entry-card-head">
                  <strong>${escapeHtml(exp.position)}</strong>, ${escapeHtml(exp.company)}
                  <span>${formatDate(exp.startDate)} – ${exp.isCurrent ? 'Sekarang' : formatDate(exp.endDate)}</span>
                </div>
                <div class="entry-card-desc">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${projects?.length > 0 ? `
          <section class="entry-sec">
            <h2 class="entry-sec-title">PROYEK &amp; TUGAS AKHIR</h2>
            ${projects.map(proj => `
              <div class="entry-card-item">
                <div class="entry-card-head">
                  <strong>${escapeHtml(proj.name)}</strong>
                  ${proj.projectUrl ? `<span>${escapeHtml(proj.projectUrl)}</span>` : ''}
                </div>
                <p class="entry-p">${escapeHtml(proj.description || '')}</p>
                ${proj.technologies ? `<div class="entry-meta">Perkakas: ${escapeHtml(proj.technologies)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="entry-sec">
            <h2 class="entry-sec-title">KEAHLIAN UTAMA</h2>
            <div class="entry-skills-wrap">
              ${skills.map(s => `<span class="entry-skill-pill">${escapeHtml(s.name)}</span>`).join('')}
            </div>
          </section>
        ` : ''}

        ${organizations?.length > 0 ? `
          <section class="entry-sec">
            <h2 class="entry-sec-title">PENGALAMAN ORGANISASI</h2>
            ${organizations.map(org => `
              <div class="entry-card-item">
                <div class="entry-card-head">
                  <strong>${escapeHtml(org.role)}</strong>, ${escapeHtml(org.name)}
                  <span>${escapeHtml(org.startYear || '')} – ${escapeHtml(org.endYear || '')}</span>
                </div>
                <p class="entry-p">${escapeHtml(org.description || '')}</p>
              </div>
            `).join('')}
          </section>
        ` : ''}
      </div>
    `;
  }
};
