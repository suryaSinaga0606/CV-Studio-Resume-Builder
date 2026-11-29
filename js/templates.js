/**
 * CV Studio - 16 Professional Template HTML Renderers
 * Pure Semantic, High-Precision HTML for 16 Distinct Layouts Across 4 Categories
 * Features: XSS-Safe Rich Text (**Bold** & Bullets), EN/ID Localization, Show Photo Toggle
 */
import { CV_LABELS } from './config.js';

export function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export function safeUrl(url) {
  if (!url) return '#';
  const str = String(url).trim();
  if (/^(javascript|vbscript|data):/i.test(str)) {
    return '#';
  }
  return escapeHtml(str);
}

/**
 * Apply inline **Bold** after strict XSS escaping
 */
export function formatInlineRichText(text) {
  if (!text) return '';
  const escaped = escapeHtml(text);
  return escaped.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

/**
 * XSS-Safe Rich Text Formatter:
 * 1. Escapes all HTML entities via escapeHtml() FIRST.
 * 2. Converts **text** into <strong>text</strong>.
 * 3. Groups consecutive lines starting with "• ", "- ", or "* " into <ul class="desc-list"><li>...</li></ul>.
 */
export function formatRichText(text) {
  if (!text) return '';
  const rawLines = String(text).split('\n');
  const blocks = [];
  let currentList = [];

  const flushList = () => {
    if (currentList.length > 0) {
      blocks.push(`<ul class="desc-list">${currentList.map(item => `<li>${item}</li>`).join('')}</ul>`);
      currentList = [];
    }
  };

  rawLines.forEach(rawLine => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushList();
      return;
    }

    const bulletMatch = trimmed.match(/^[•\-\*]\s*(.+)$/);
    if (bulletMatch) {
      const formattedItem = formatInlineRichText(bulletMatch[1].trim());
      currentList.push(formattedItem);
    } else {
      flushList();
      blocks.push(`<p class="desc-text">${formatInlineRichText(trimmed)}</p>`);
    }
  });

  flushList();
  return blocks.join('');
}

function renderDescription(desc) {
  return formatRichText(desc);
}

function getTemplateContext(data) {
  const langCode = data?.settings?.language === 'en' ? 'en' : 'id';
  const L = CV_LABELS[langCode] || CV_LABELS.id;
  const showPhoto = data?.settings?.showPhoto !== false;
  const photoUrl = showPhoto && data?.personal?.photo ? data.personal.photo : '';
  return { langCode, L, showPhoto, photoUrl };
}

function formatDate(dateStr, L) {
  if (!dateStr) return '';
  if (dateStr.length === 4) return dateStr; // Just year
  const parts = dateStr.split('-');
  if (parts.length >= 2) {
    const months = L?.months || ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const monthIndex = parseInt(parts[1], 10) - 1;
    if (monthIndex >= 0 && monthIndex < 12) {
      return `${months[monthIndex]} ${parts[0]}`;
    }
  }
  return escapeHtml(dateStr);
}

function tSkill(level, L) {
  if (!level) return '';
  return L?.skillLevels?.[level] || level;
}

function tLang(level, L) {
  if (!level) return '';
  return L?.langLevels?.[level] || level;
}

function renderSupplementarySections(data, L, secClass = 'ats-section', titleClass = 'ats-section-title') {
  const { volunteering, customSections } = data;
  let html = '';

  if (volunteering?.length > 0) {
    html += `
      <section class="${secClass}">
        <h2 class="${titleClass}">${L.volunteering}</h2>
        <div class="ats-entries">
          ${volunteering.map(vol => `
            <div class="ats-entry">
              <div class="ats-entry-row">
                <span class="ats-entry-role"><strong>${escapeHtml(vol.role)}</strong>${vol.organization ? `, ${escapeHtml(vol.organization)}` : ''}</span>
                ${(vol.startYear || vol.endYear) ? `<span class="ats-entry-date">${escapeHtml(vol.startYear || '')}${vol.endYear ? ` – ${escapeHtml(vol.endYear)}` : ''}</span>` : ''}
              </div>
              ${vol.description ? `<div class="ats-entry-desc">${formatRichText(vol.description)}</div>` : ''}
            </div>
          `).join('')}
        </div>
      </section>
    `;
  }

  if (customSections?.length > 0) {
    customSections.forEach(sec => {
      if (!sec.title && !sec.content) return;
      html += `
        <section class="${secClass}">
          <h2 class="${titleClass}">${escapeHtml((sec.title || 'Custom Section').toUpperCase())}</h2>
          <div class="ats-entry-desc">${formatRichText(sec.content)}</div>
        </section>
      `;
    });
  }

  return html;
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
    const { personal = {}, summary, experience, education, skills, projects, certifications, languages, awards, organizations } = data;
    const { L } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-ats-classic">
        <header class="ats-header">
          <h1 class="ats-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
          <div class="ats-title">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</div>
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
            <h2 class="ats-section-title">${L.summary}</h2>
            <div class="ats-paragraph">${formatRichText(summary)}</div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="ats-section">
            <h2 class="ats-section-title">${L.experience}</h2>
            <div class="ats-entries">
              ${experience.map(exp => `
                <div class="ats-entry">
                  <div class="ats-entry-row">
                    <span class="ats-entry-role"><strong>${escapeHtml(exp.position)}</strong>, ${escapeHtml(exp.company)}</span>
                    <span class="ats-entry-date">${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</span>
                  </div>
                  <div class="ats-entry-desc">${renderDescription(exp.description)}</div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="ats-section">
            <h2 class="ats-section-title">${L.education}</h2>
            <div class="ats-entries">
              ${education.map(edu => `
                <div class="ats-entry">
                  <div class="ats-entry-row">
                    <span class="ats-entry-role"><strong>${escapeHtml(edu.degree)}</strong> ${edu.field ? `${L.inField} ${escapeHtml(edu.field)}` : ''}, ${escapeHtml(edu.institution)}</span>
                    <span class="ats-entry-date">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                  </div>
                  ${edu.gpa ? `<div class="ats-meta">${L.gpa}: ${escapeHtml(edu.gpa)}</div>` : ''}
                  ${edu.description ? `<div class="ats-entry-desc">${renderDescription(edu.description)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="ats-section">
            <h2 class="ats-section-title">${L.skills}</h2>
            <p class="ats-skills-line">
              ${skills.map(s => `<strong>${escapeHtml(s.name)}</strong>${s.level ? ` (${escapeHtml(tSkill(s.level, L))})` : ''}`).join(' • ')}
            </p>
          </section>
        ` : ''}

        ${projects?.length > 0 ? `
          <section class="ats-section">
            <h2 class="ats-section-title">${L.projects}</h2>
            <div class="ats-entries">
              ${projects.map(proj => `
                <div class="ats-entry">
                  <div class="ats-entry-row">
                    <span class="ats-entry-role"><strong>${escapeHtml(proj.name)}</strong></span>
                    ${proj.projectUrl ? `<span class="ats-entry-date">${escapeHtml(proj.projectUrl)}</span>` : ''}
                  </div>
                  <div class="ats-entry-desc">${formatRichText(proj.description || '')}</div>
                  ${proj.technologies ? `<div class="ats-meta">${L.techStack}: ${escapeHtml(proj.technologies)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${certifications?.length > 0 ? `
          <section class="ats-section">
            <h2 class="ats-section-title">${L.certifications}</h2>
            <ul class="ats-bullet-list">
              ${certifications.map(c => `<li><strong>${escapeHtml(c.name)}</strong> — ${escapeHtml(c.issuer)} (${formatDate(c.issueDate, L)})</li>`).join('')}
            </ul>
          </section>
        ` : ''}

        ${awards?.length > 0 ? `
          <section class="ats-section">
            <h2 class="ats-section-title">${L.awards}</h2>
            <ul class="ats-bullet-list">
              ${awards.map(a => `<li><strong>${escapeHtml(a.title)}</strong>, ${escapeHtml(a.issuer)} (${escapeHtml(a.year)})</li>`).join('')}
            </ul>
          </section>
        ` : ''}

        ${organizations?.length > 0 ? `
          <section class="ats-section">
            <h2 class="ats-section-title">${L.organizations}</h2>
            <div class="ats-entries">
              ${organizations.map(org => `
                <div class="ats-entry">
                  <div class="ats-entry-row">
                    <span class="ats-entry-role"><strong>${escapeHtml(org.role)}</strong>, ${escapeHtml(org.name)}</span>
                    <span class="ats-entry-date">${escapeHtml(org.startYear || '')}${org.endYear ? ` – ${escapeHtml(org.endYear)}` : ''}</span>
                  </div>
                  ${org.description ? `<div class="ats-entry-desc">${formatRichText(org.description)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${languages?.length > 0 ? `
          <section class="ats-section">
            <h2 class="ats-section-title">${L.languages}</h2>
            <p class="ats-paragraph">${languages.map(l => `${escapeHtml(l.name)} (${escapeHtml(tLang(l.level || 'Fluent', L))})`).join(', ')}</p>
          </section>
        ` : ''}

        ${renderSupplementarySections(data, L, 'ats-section', 'ats-section-title')}
      </div>
    `;
  },

  /**
   * 2. ATS MODERN
   * Clean divider lines, right-aligned dates, category-grouped skills
   */
  'ats-modern'(data) {
    const { personal = {}, summary, experience, education, skills, projects, certifications, languages } = data;
    const { L } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-ats-modern">
        <header class="ats-mod-header">
          <h1 class="ats-mod-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
          <p class="ats-mod-title">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</p>
          <div class="ats-mod-contacts">
            ${personal.email ? `<span>${escapeHtml(personal.email)}</span>` : ''}
            ${personal.phone ? `<span>| ${escapeHtml(personal.phone)}</span>` : ''}
            ${personal.location ? `<span>| ${escapeHtml(personal.location)}</span>` : ''}
            ${personal.linkedin ? `<span>| LinkedIn: ${escapeHtml(personal.linkedin.replace(/^https?:\/\/(www\.)?/, ''))}</span>` : ''}
          </div>
        </header>

        ${summary ? `
          <section class="ats-mod-section">
            <h2 class="ats-mod-sec-title"><span>${L.summary}</span></h2>
            <div class="ats-mod-text">${formatRichText(summary)}</div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="ats-mod-section">
            <h2 class="ats-mod-sec-title"><span>${L.experience}</span></h2>
            ${experience.map(exp => `
              <div class="ats-mod-item">
                <div class="ats-mod-top">
                  <div class="ats-mod-role"><strong>${escapeHtml(exp.position)}</strong> | ${escapeHtml(exp.company)}</div>
                  <div class="ats-mod-date">${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</div>
                </div>
                <div class="ats-mod-body">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="ats-mod-section">
            <h2 class="ats-mod-sec-title"><span>${L.education}</span></h2>
            ${education.map(edu => `
              <div class="ats-mod-item">
                <div class="ats-mod-top">
                  <div class="ats-mod-role"><strong>${escapeHtml(edu.degree)}</strong> ${edu.field ? `${L.inField} ${escapeHtml(edu.field)}` : ''} | ${escapeHtml(edu.institution)}</div>
                  <div class="ats-mod-date">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</div>
                </div>
                ${edu.gpa ? `<div class="ats-mod-meta">${L.gpa}: ${escapeHtml(edu.gpa)}</div>` : ''}
                ${edu.description ? `<div class="ats-mod-body">${renderDescription(edu.description)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${projects?.length > 0 ? `
          <section class="ats-mod-section">
            <h2 class="ats-mod-sec-title"><span>${L.projects}</span></h2>
            ${projects.map(proj => `
              <div class="ats-mod-item">
                <div class="ats-mod-top">
                  <div class="ats-mod-role"><strong>${escapeHtml(proj.name)}</strong></div>
                  ${proj.projectUrl ? `<div class="ats-mod-date">${escapeHtml(proj.projectUrl)}</div>` : ''}
                </div>
                <div class="ats-mod-body">${formatRichText(proj.description || '')}</div>
                ${proj.technologies ? `<div class="ats-mod-meta">${L.techStack}: ${escapeHtml(proj.technologies)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="ats-mod-section">
            <h2 class="ats-mod-sec-title"><span>${L.skills}</span></h2>
            <div class="ats-mod-skills-grid">
              ${skills.map(s => `<div class="ats-mod-skill-item"><strong>${escapeHtml(s.name)}</strong>: ${escapeHtml(tSkill(s.level || 'Advanced', L))}</div>`).join('')}
            </div>
          </section>
        ` : ''}

        ${(certifications?.length > 0 || languages?.length > 0) ? `
          <div class="ats-mod-two-col">
            ${certifications?.length > 0 ? `
              <div>
                <h3 class="ats-mod-sub-title">${L.certifications}</h3>
                <ul class="ats-mod-list">
                  ${certifications.map(c => `<li><strong>${escapeHtml(c.name)}</strong> (${escapeHtml(c.issuer)})</li>`).join('')}
                </ul>
              </div>
            ` : ''}
            ${languages?.length > 0 ? `
              <div>
                <h3 class="ats-mod-sub-title">${L.languages}</h3>
                <ul class="ats-mod-list">
                  ${languages.map(l => `<li><strong>${escapeHtml(l.name)}</strong>: ${escapeHtml(tLang(l.level || 'Fluent', L))}</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </div>
        ` : ''}

        ${renderSupplementarySections(data, L, 'ats-mod-section', 'ats-mod-sec-title')}
      </div>
    `;
  },

  /**
   * 3. EXECUTIVE ATS
   * High-level managerial ATS resume with Core Competencies Matrix
   */
  'ats-executive'(data) {
    const { personal = {}, summary, experience, education, skills, certifications, awards, references } = data;
    const { L } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-ats-executive">
        <header class="ats-exec-header">
          <h1 class="ats-exec-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
          <div class="ats-exec-title">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</div>
          <div class="ats-exec-contacts">
            <span>${escapeHtml(personal.location || '')}</span> •
            <span>${escapeHtml(personal.email || '')}</span> •
            <span>${escapeHtml(personal.phone || '')}</span> •
            <span>${escapeHtml(personal.linkedin || '')}</span>
          </div>
        </header>

        ${summary ? `
          <section class="ats-exec-sec">
            <h2 class="ats-exec-heading">${L.executiveSummary}</h2>
            <div class="ats-exec-summary">${formatRichText(summary)}</div>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="ats-exec-sec">
            <h2 class="ats-exec-heading">${L.coreCompetencies}</h2>
            <div class="ats-exec-competencies">
              ${skills.map(s => `<div class="comp-box"><span>■</span> ${escapeHtml(s.name)}</div>`).join('')}
            </div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="ats-exec-sec">
            <h2 class="ats-exec-heading">${L.executiveExperience}</h2>
            ${experience.map(exp => `
              <div class="ats-exec-item">
                <div class="ats-exec-top">
                  <div><strong class="ats-exec-role">${escapeHtml(exp.position)}</strong> | <span class="ats-exec-co">${escapeHtml(exp.company)}</span></div>
                  <div class="ats-exec-time">${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</div>
                </div>
                <div class="ats-exec-desc">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="ats-exec-sec">
            <h2 class="ats-exec-heading">${L.educationCredentials}</h2>
            ${education.map(edu => `
              <div class="ats-exec-item">
                <div class="ats-exec-top">
                  <div><strong>${escapeHtml(edu.degree)}</strong> ${edu.field ? `${L.inField} ${escapeHtml(edu.field)}` : ''} | ${escapeHtml(edu.institution)}</div>
                  <div class="ats-exec-time">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</div>
                </div>
                ${edu.description ? `<div class="ats-exec-desc">${renderDescription(edu.description)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${(awards?.length > 0 || certifications?.length > 0) ? `
          <section class="ats-exec-sec">
            <h2 class="ats-exec-heading">${L.leadershipAwards}</h2>
            <ul class="ats-bullet-list">
              ${(awards || []).map(a => `<li><strong>${escapeHtml(a.title)}</strong> — ${escapeHtml(a.issuer)} (${escapeHtml(a.year)})</li>`).join('')}
              ${(certifications || []).map(c => `<li><strong>${escapeHtml(c.name)}</strong> — ${escapeHtml(c.issuer)}</li>`).join('')}
            </ul>
          </section>
        ` : ''}

        ${references?.length > 0 ? `
          <section class="ats-exec-sec">
            <h2 class="ats-exec-heading">${L.references}</h2>
            <div class="ats-exec-competencies">
              ${references.map(r => `<div><strong>${escapeHtml(r.name)}</strong> (${escapeHtml(r.position)}${r.company ? ` - ${escapeHtml(r.company)}` : ''})</div>`).join('')}
            </div>
          </section>
        ` : ''}

        ${renderSupplementarySections(data, L, 'ats-exec-sec', 'ats-exec-heading')}
      </div>
    `;
  },

  /**
   * 4. GRADUATE ATS
   * Education and campus achievements positioned at the top for early-career
   */
  'ats-graduate'(data) {
    const { personal = {}, summary, education, experience, skills, projects, organizations } = data;
    const { L } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-ats-graduate">
        <header class="ats-grad-header">
          <h1 class="ats-grad-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
          <div class="ats-grad-title">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</div>
          <div class="ats-grad-contact">
            <span>${escapeHtml(personal.email || '')}</span> |
            <span>${escapeHtml(personal.phone || '')}</span> |
            <span>${escapeHtml(personal.location || '')}</span> |
            <span>${escapeHtml(personal.linkedin || '')}</span>
          </div>
        </header>

        ${summary ? `
          <section class="ats-grad-sec">
            <h2 class="ats-grad-sec-title">${L.careerObjective}</h2>
            <div class="ats-grad-text">${formatRichText(summary)}</div>
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="ats-grad-sec">
            <h2 class="ats-grad-sec-title">${L.educationAcademic}</h2>
            ${education.map(edu => `
              <div class="ats-grad-item">
                <div class="ats-grad-row">
                  <strong>${escapeHtml(edu.institution)}</strong>
                  <span>${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                </div>
                <div class="ats-grad-sub">${escapeHtml(edu.degree)} ${edu.field ? `${L.inField} ${escapeHtml(edu.field)}` : ''} ${edu.gpa ? `(${L.gpa}: <strong>${escapeHtml(edu.gpa)}</strong>)` : ''}</div>
                ${edu.description ? `<div class="ats-grad-desc">${renderDescription(edu.description)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="ats-grad-sec">
            <h2 class="ats-grad-sec-title">${L.internshipExperience}</h2>
            ${experience.map(exp => `
              <div class="ats-grad-item">
                <div class="ats-grad-row">
                  <strong>${escapeHtml(exp.position)}</strong> — ${escapeHtml(exp.company)}
                  <span>${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</span>
                </div>
                <div class="ats-grad-desc">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${projects?.length > 0 ? `
          <section class="ats-grad-sec">
            <h2 class="ats-grad-sec-title">${L.academicProjects}</h2>
            ${projects.map(proj => `
              <div class="ats-grad-item">
                <div class="ats-grad-row">
                  <strong>${escapeHtml(proj.name)}</strong>
                  ${proj.projectUrl ? `<span>${escapeHtml(proj.projectUrl)}</span>` : ''}
                </div>
                <div class="ats-grad-desc">${formatRichText(proj.description || '')}</div>
                ${proj.technologies ? `<div class="ats-grad-meta">${L.techStack}: ${escapeHtml(proj.technologies)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="ats-grad-sec">
            <h2 class="ats-grad-sec-title">${L.coreSkills}</h2>
            <div class="ats-grad-skills">
              ${skills.map(s => `<span class="grad-skill-chip">${escapeHtml(s.name)}</span>`).join('')}
            </div>
          </section>
        ` : ''}

        ${organizations?.length > 0 ? `
          <section class="ats-grad-sec">
            <h2 class="ats-grad-sec-title">${L.campusOrganizations}</h2>
            ${organizations.map(org => `
              <div class="ats-grad-item">
                <div class="ats-grad-row">
                  <strong>${escapeHtml(org.role)}</strong>, ${escapeHtml(org.name)}
                  <span>${escapeHtml(org.startYear || '')}${org.endYear ? ` – ${escapeHtml(org.endYear)}` : ''}</span>
                </div>
                ${org.description ? `<div class="ats-grad-desc">${formatRichText(org.description)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${renderSupplementarySections(data, L, 'ats-grad-sec', 'ats-grad-sec-title')}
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
    const { personal = {}, summary, experience, education, skills, projects, certifications, awards, organizations } = data;
    const { L, photoUrl } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-corp-elite">
        <header class="elite-header">
          <div class="elite-header-content">
            ${photoUrl ? `<div class="elite-avatar"><img src="${escapeHtml(photoUrl)}" alt="${escapeHtml(personal.fullName)}" /></div>` : ''}
            <div>
              <h1 class="elite-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
              <div class="elite-title">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</div>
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
              <h2 class="elite-sec-title">${L.summary}</h2>
              <div class="elite-summary-text">${formatRichText(summary)}</div>
            </section>
          ` : ''}

          ${experience?.length > 0 ? `
            <section class="elite-sec">
              <h2 class="elite-sec-title">${L.experience}</h2>
              <div class="elite-entries">
                ${experience.map(exp => `
                  <div class="elite-entry">
                    <div class="elite-entry-top">
                      <span class="elite-role">${escapeHtml(exp.position)}</span>
                      <span class="elite-date">${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</span>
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
              <h2 class="elite-sec-title">${L.education}</h2>
              <div class="elite-entries">
                ${education.map(edu => `
                  <div class="elite-entry">
                    <div class="elite-entry-top">
                      <span class="elite-role">${escapeHtml(edu.degree)} ${edu.field ? `${L.inField} ${escapeHtml(edu.field)}` : ''}</span>
                      <span class="elite-date">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                    </div>
                    <div class="elite-co">${escapeHtml(edu.institution)} ${edu.gpa ? `• ${L.gpa}: ${escapeHtml(edu.gpa)}` : ''}</div>
                    ${edu.description ? `<div class="elite-desc">${renderDescription(edu.description)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          ${projects?.length > 0 ? `
            <section class="elite-sec">
              <h2 class="elite-sec-title">${L.projects}</h2>
              <div class="elite-entries">
                ${projects.map(proj => `
                  <div class="elite-entry">
                    <div class="elite-entry-top">
                      <span class="elite-role">${escapeHtml(proj.name)}</span>
                      ${proj.projectUrl ? `<span class="elite-date">${escapeHtml(proj.projectUrl)}</span>` : ''}
                    </div>
                    ${proj.technologies ? `<div class="elite-co">${L.techStack}: ${escapeHtml(proj.technologies)}</div>` : ''}
                    <div class="elite-desc">${formatRichText(proj.description || '')}</div>
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          <div class="elite-two-col">
            ${skills?.length > 0 ? `
              <div class="elite-col-item">
                <h3 class="elite-col-title">${L.skills}</h3>
                <div class="elite-skill-tags">
                  ${skills.map(s => `<span class="elite-pill">${escapeHtml(s.name)}${s.level ? ` (${escapeHtml(tSkill(s.level, L))})` : ''}</span>`).join('')}
                </div>
              </div>
            ` : ''}

            ${(certifications?.length > 0 || awards?.length > 0) ? `
              <div class="elite-col-item">
                <h3 class="elite-col-title">${L.certificationsAwards}</h3>
                <ul class="elite-bullet-list">
                  ${(certifications || []).map(c => `<li><strong>${escapeHtml(c.name)}</strong> — ${escapeHtml(c.issuer)}</li>`).join('')}
                  ${(awards || []).map(a => `<li><strong>${escapeHtml(a.title)}</strong> (${escapeHtml(a.year)})</li>`).join('')}
                </ul>
              </div>
            ` : ''}
          </div>

          ${organizations?.length > 0 ? `
            <section class="elite-sec" style="margin-top: 16px;">
              <h2 class="elite-sec-title">${L.organizations}</h2>
              <div class="elite-entries">
                ${organizations.map(org => `
                  <div class="elite-entry">
                    <div class="elite-entry-top">
                      <span class="elite-role">${escapeHtml(org.role)} — ${escapeHtml(org.name)}</span>
                      <span class="elite-date">${escapeHtml(org.startYear || '')}${org.endYear ? ` – ${escapeHtml(org.endYear)}` : ''}</span>
                    </div>
                    ${org.description ? `<div class="elite-desc">${formatRichText(org.description)}</div>` : ''}
                  </div>
                `).join('')}
              </div>
            </section>
          ` : ''}

          ${renderSupplementarySections(data, L, 'elite-sec', 'elite-sec-title')}
        </div>
      </div>
    `;
  },

  /**
   * 6. BUSINESS PROFESSIONAL
   * Corporate 2-column with high information density for consulting & finance
   */
  'corp-business'(data) {
    const { personal = {}, summary, experience, education, skills, projects, certifications, languages } = data;
    const { L, photoUrl } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-corp-biz tmpl-corp-business">
        <aside class="biz-sidebar">
          ${photoUrl ? `<div class="biz-avatar"><img src="${escapeHtml(photoUrl)}" alt="" /></div>` : ''}
          
          <div class="biz-side-sec">
            <h3 class="biz-side-title">${L.contact}</h3>
            <ul class="biz-contact-list">
              ${personal.email ? `<li><i data-lucide="mail"></i><span>${escapeHtml(personal.email)}</span></li>` : ''}
              ${personal.phone ? `<li><i data-lucide="phone"></i><span>${escapeHtml(personal.phone)}</span></li>` : ''}
              ${personal.location ? `<li><i data-lucide="map-pin"></i><span>${escapeHtml(personal.location)}</span></li>` : ''}
              ${personal.linkedin ? `<li><i data-lucide="linkedin"></i><a href="${safeUrl(personal.linkedin)}" target="_blank">LinkedIn</a></li>` : ''}
            </ul>
          </div>

          ${skills?.length > 0 ? `
            <div class="biz-side-sec">
              <h3 class="biz-side-title">${L.coreSkills}</h3>
              <div class="biz-skill-list">
                ${skills.map(s => `
                  <div class="biz-skill-item">
                    <span>${escapeHtml(s.name)}</span>
                    <small>${escapeHtml(tSkill(s.level || '', L))}</small>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          ${languages?.length > 0 ? `
            <div class="biz-side-sec">
              <h3 class="biz-side-title">${L.languages}</h3>
              <ul class="biz-lang-list">
                ${languages.map(l => `<li><strong>${escapeHtml(l.name)}</strong>: ${escapeHtml(tLang(l.level || 'Fluent', L))}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          ${certifications?.length > 0 ? `
            <div class="biz-side-sec">
              <h3 class="biz-side-title">${L.certifications}</h3>
              <ul class="biz-cert-list">
                ${certifications.map(c => `<li><strong>${escapeHtml(c.name)}</strong><br><small>${escapeHtml(c.issuer)}</small></li>`).join('')}
              </ul>
            </div>
          ` : ''}
        </aside>

        <main class="biz-main">
          <header class="biz-header">
            <h1 class="biz-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
            <div class="biz-title">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</div>
          </header>

          ${summary ? `
            <section class="biz-sec">
              <h2 class="biz-sec-title">${L.summary}</h2>
              <div class="biz-p">${formatRichText(summary)}</div>
            </section>
          ` : ''}

          ${experience?.length > 0 ? `
            <section class="biz-sec">
              <h2 class="biz-sec-title">${L.experience}</h2>
              ${experience.map(exp => `
                <div class="biz-entry">
                  <div class="biz-entry-header">
                    <strong>${escapeHtml(exp.position)}</strong>
                    <span class="biz-entry-date">${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</span>
                  </div>
                  <div class="biz-entry-co">${escapeHtml(exp.company)}</div>
                  <div class="biz-entry-desc">${renderDescription(exp.description)}</div>
                </div>
              `).join('')}
            </section>
          ` : ''}

          ${education?.length > 0 ? `
            <section class="biz-sec">
              <h2 class="biz-sec-title">${L.education}</h2>
              ${education.map(edu => `
                <div class="biz-entry">
                  <div class="biz-entry-header">
                    <strong>${escapeHtml(edu.degree)} ${edu.field ? `${L.inField} ${escapeHtml(edu.field)}` : ''}</strong>
                    <span class="biz-entry-date">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                  </div>
                  <div class="biz-entry-co">${escapeHtml(edu.institution)} ${edu.gpa ? `• ${L.gpa}: ${escapeHtml(edu.gpa)}` : ''}</div>
                  ${edu.description ? `<div class="biz-entry-desc">${renderDescription(edu.description)}</div>` : ''}
                </div>
              `).join('')}
            </section>
          ` : ''}

          ${projects?.length > 0 ? `
            <section class="biz-sec">
              <h2 class="biz-sec-title">${L.projects}</h2>
              ${projects.map(proj => `
                <div class="biz-entry">
                  <div class="biz-entry-header">
                    <strong>${escapeHtml(proj.name)}</strong>
                    ${proj.projectUrl ? `<span class="biz-entry-date">${escapeHtml(proj.projectUrl)}</span>` : ''}
                  </div>
                  ${proj.technologies ? `<div class="biz-entry-co">${L.techStack}: ${escapeHtml(proj.technologies)}</div>` : ''}
                  <div class="biz-entry-desc">${formatRichText(proj.description || '')}</div>
                </div>
              `).join('')}
            </section>
          ` : ''}

          ${renderSupplementarySections(data, L, 'biz-sec', 'biz-sec-title')}
        </main>
      </div>
    `;
  },

  /**
   * 7. MODERN CORPORATE
   * Clean corporate layout with subtle vertical rule and timeline flow
   */
  'corp-modern'(data) {
    const { personal = {}, summary, experience, education, skills, projects } = data;
    const { L } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-corp-mod tmpl-corp-modern">
        <header class="modcorp-header">
          <div class="modcorp-header-left">
            <h1 class="modcorp-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
            <p class="modcorp-title">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</p>
          </div>
          <div class="modcorp-header-right">
            ${personal.email ? `<div><i data-lucide="mail"></i>${escapeHtml(personal.email)}</div>` : ''}
            ${personal.phone ? `<div><i data-lucide="phone"></i>${escapeHtml(personal.phone)}</div>` : ''}
            ${personal.location ? `<div><i data-lucide="map-pin"></i>${escapeHtml(personal.location)}</div>` : ''}
          </div>
        </header>

        ${summary ? `
          <section class="modcorp-sec">
            <h2 class="modcorp-sec-head">${L.summary}</h2>
            <div class="modcorp-text">${formatRichText(summary)}</div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="modcorp-sec">
            <h2 class="modcorp-sec-head">${L.experience}</h2>
            <div class="modcorp-timeline">
              ${experience.map(exp => `
                <div class="modcorp-item">
                  <div class="modcorp-point"></div>
                  <div class="modcorp-card">
                    <div class="modcorp-top">
                      <span class="modcorp-role">${escapeHtml(exp.position)}</span>
                      <span class="modcorp-date">${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</span>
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
            <h2 class="modcorp-sec-head">${L.education}</h2>
            <div class="modcorp-timeline">
              ${education.map(edu => `
                <div class="modcorp-item">
                  <div class="modcorp-point"></div>
                  <div class="modcorp-card">
                    <div class="modcorp-top">
                      <span class="modcorp-role">${escapeHtml(edu.degree)} ${edu.field ? `${L.inField} ${escapeHtml(edu.field)}` : ''}</span>
                      <span class="modcorp-date">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                    </div>
                    <div class="modcorp-co">${escapeHtml(edu.institution)} ${edu.gpa ? `• ${L.gpa}: ${escapeHtml(edu.gpa)}` : ''}</div>
                    ${edu.description ? `<div class="modcorp-desc">${renderDescription(edu.description)}</div>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${projects?.length > 0 ? `
          <section class="modcorp-sec">
            <h2 class="modcorp-sec-head">${L.projects}</h2>
            <div class="modcorp-timeline">
              ${projects.map(proj => `
                <div class="modcorp-item">
                  <div class="modcorp-point"></div>
                  <div class="modcorp-card">
                    <div class="modcorp-top">
                      <span class="modcorp-role">${escapeHtml(proj.name)}</span>
                      ${proj.projectUrl ? `<span class="modcorp-date">${escapeHtml(proj.projectUrl)}</span>` : ''}
                    </div>
                    ${proj.technologies ? `<div class="modcorp-co">${L.techStack}: ${escapeHtml(proj.technologies)}</div>` : ''}
                    <div class="modcorp-desc">${formatRichText(proj.description || '')}</div>
                  </div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="modcorp-sec">
            <h2 class="modcorp-sec-head">${L.skills}</h2>
            <div class="modcorp-skills">
              ${skills.map(s => `<span class="modcorp-chip">${escapeHtml(s.name)}${s.level ? ` (${escapeHtml(tSkill(s.level, L))})` : ''}</span>`).join('')}
            </div>
          </section>
        ` : ''}

        ${renderSupplementarySections(data, L, 'modcorp-sec', 'modcorp-sec-head')}
      </div>
    `;
  },

  /**
   * 8. SENIOR EXECUTIVE
   * C-Level & Boardroom format with executive summary and key metrics
   */
  'corp-senior'(data) {
    const { personal = {}, summary, experience, education, skills } = data;
    const { L } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-corp-senior">
        <header class="senior-header">
          <div class="senior-crest">EXECUTIVE RESUME</div>
          <h1 class="senior-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
          <div class="senior-sub">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</div>
          <div class="senior-contacts">
            <span>${escapeHtml(personal.location || '')}</span> |
            <span>${escapeHtml(personal.email || '')}</span> |
            <span>${escapeHtml(personal.phone || '')}</span> |
            <span>${escapeHtml(personal.linkedin || '')}</span>
          </div>
        </header>

        ${summary ? `
          <section class="senior-sec">
            <h2 class="senior-sec-title">${L.executiveSummary}</h2>
            <div class="senior-summary">${formatRichText(summary)}</div>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="senior-sec">
            <h2 class="senior-sec-title">${L.coreCompetencies}</h2>
            <div class="senior-comp-grid">
              ${skills.map(s => `<div class="senior-comp-item">• <strong>${escapeHtml(s.name)}</strong></div>`).join('')}
            </div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="senior-sec">
            <h2 class="senior-sec-title">${L.executiveExperience}</h2>
            ${experience.map(exp => `
              <div class="senior-item">
                <div class="senior-item-head">
                  <div>
                    <h3 class="senior-role">${escapeHtml(exp.position)}</h3>
                    <div class="senior-co">${escapeHtml(exp.company)}</div>
                  </div>
                  <span class="senior-time">${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</span>
                </div>
                <div class="senior-desc">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="senior-sec">
            <h2 class="senior-sec-title">${L.educationCredentials}</h2>
            ${education.map(edu => `
              <div class="senior-item">
                <div class="senior-item-head">
                  <div>
                    <h3 class="senior-role">${escapeHtml(edu.degree)} ${edu.field ? `${L.inField} ${escapeHtml(edu.field)}` : ''}</h3>
                    <div class="senior-co">${escapeHtml(edu.institution)}</div>
                  </div>
                  <span class="senior-time">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                </div>
                ${edu.description ? `<div class="senior-desc">${renderDescription(edu.description)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${renderSupplementarySections(data, L, 'senior-sec', 'senior-sec-title')}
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
    const { personal = {}, summary, experience, education, skills, projects } = data;
    const { L } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-creative-editorial">
        <header class="edit-header">
          <div class="edit-meta-num">N° 01 / RESUME</div>
          <h1 class="edit-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
          <p class="edit-title">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</p>
          <div class="edit-contact-line">
            ${personal.email ? `<span>${escapeHtml(personal.email)}</span>` : ''}
            ${personal.phone ? `<span>${escapeHtml(personal.phone)}</span>` : ''}
            ${personal.location ? `<span>${escapeHtml(personal.location)}</span>` : ''}
            ${personal.website ? `<span>${escapeHtml(personal.website)}</span>` : ''}
          </div>
        </header>

        ${summary ? `
          <section class="edit-sec">
            <div class="edit-sec-label">${L.profile}</div>
            <div class="edit-sec-content">
              <div class="edit-large-p">${formatRichText(summary)}</div>
            </div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="edit-sec">
            <div class="edit-sec-label">${L.experience}</div>
            <div class="edit-sec-content">
              ${experience.map(exp => `
                <div class="edit-entry">
                  <div class="edit-entry-top">
                    <span class="edit-pos"><strong>${escapeHtml(exp.position)}</strong></span>
                    <span class="edit-dates">${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</span>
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
            <div class="edit-sec-label">${L.education}</div>
            <div class="edit-sec-content">
              ${education.map(edu => `
                <div class="edit-entry">
                  <div class="edit-entry-top">
                    <span class="edit-pos"><strong>${escapeHtml(edu.degree)}</strong> ${edu.field ? `${L.inField} ${escapeHtml(edu.field)}` : ''}</span>
                    <span class="edit-dates">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                  </div>
                  <div class="edit-inst">${escapeHtml(edu.institution)}</div>
                  ${edu.description ? `<div class="edit-desc">${renderDescription(edu.description)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${projects?.length > 0 ? `
          <section class="edit-sec">
            <div class="edit-sec-label">${L.projects}</div>
            <div class="edit-sec-content">
              ${projects.map(proj => `
                <div class="edit-entry">
                  <div class="edit-entry-top">
                    <span class="edit-pos"><strong>${escapeHtml(proj.name)}</strong></span>
                    ${proj.projectUrl ? `<span class="edit-dates">${escapeHtml(proj.projectUrl)}</span>` : ''}
                  </div>
                  ${proj.technologies ? `<div class="edit-inst">${escapeHtml(proj.technologies)}</div>` : ''}
                  <div class="edit-desc">${formatRichText(proj.description || '')}</div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="edit-sec">
            <div class="edit-sec-label">${L.coreSkills}</div>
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
    const { personal = {}, summary, experience, education, skills, projects } = data;
    const { L, photoUrl } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-creative-studio">
        <header class="studio-header">
          <div class="studio-top">
            <div>
              <span class="studio-badge">PORTFOLIO &amp; RESUME</span>
              <h1 class="studio-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
              <div class="studio-role">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</div>
            </div>
            ${photoUrl ? `<div class="studio-avatar"><img src="${escapeHtml(photoUrl)}" alt="" /></div>` : ''}
          </div>
          <div class="studio-contacts">
            ${personal.email ? `<span class="studio-chip"><i data-lucide="mail"></i>${escapeHtml(personal.email)}</span>` : ''}
            ${personal.location ? `<span class="studio-chip"><i data-lucide="map-pin"></i>${escapeHtml(personal.location)}</span>` : ''}
            ${personal.website ? `<span class="studio-chip"><i data-lucide="globe"></i>${escapeHtml(personal.website)}</span>` : ''}
          </div>
        </header>

        ${summary ? `
          <section class="studio-sec">
            <div class="studio-head">${L.aboutMe}</div>
            <div class="studio-text">${formatRichText(summary)}</div>
          </section>
        ` : ''}

        ${projects?.length > 0 ? `
          <section class="studio-sec">
            <div class="studio-head">${L.featuredWorks}</div>
            <div class="studio-projects-grid">
              ${projects.map(proj => `
                <div class="studio-proj-card">
                  <div class="studio-proj-top">
                    <h4>${escapeHtml(proj.name)}</h4>
                    ${proj.projectUrl ? `<a href="${safeUrl(proj.projectUrl)}" target="_blank"><i data-lucide="external-link"></i></a>` : ''}
                  </div>
                  <div class="studio-desc">${formatRichText(proj.description || '')}</div>
                  ${proj.technologies ? `<div class="studio-tags">${proj.technologies.split(',').map(t => `<span>${escapeHtml(t.trim())}</span>`).join('')}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="studio-sec">
            <div class="studio-head">${L.experience}</div>
            <div class="studio-entries">
              ${experience.map(exp => `
                <div class="studio-item">
                  <div class="studio-item-top">
                    <strong>${escapeHtml(exp.position)}</strong>
                    <span class="studio-pill">${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</span>
                  </div>
                  <div class="studio-co">${escapeHtml(exp.company)}</div>
                  <div class="studio-desc">${renderDescription(exp.description)}</div>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="studio-sec">
            <div class="studio-head">${L.education}</div>
            <div class="studio-entries">
              ${education.map(edu => `
                <div class="studio-item">
                  <div class="studio-item-top">
                    <strong>${escapeHtml(edu.degree)} ${edu.field ? `${L.inField} ${escapeHtml(edu.field)}` : ''}</strong>
                    <span class="studio-pill">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                  </div>
                  <div class="studio-co">${escapeHtml(edu.institution)}</div>
                  ${edu.description ? `<div class="studio-desc">${renderDescription(edu.description)}</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="studio-sec">
            <div class="studio-head">${L.toolboxSkills}</div>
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
    const { personal = {}, summary, experience, education, skills, projects } = data;
    const { L } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-creative-tech">
        <header class="tech-header">
          <div class="tech-header-left">
            <div class="tech-terminal-badge">&gt; dev.resume // 2026</div>
            <h1 class="tech-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
            <p class="tech-title">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</p>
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
            <h2 class="tech-heading"><span class="tech-icon">#</span> ${L.overview}</h2>
            <div class="tech-summary">${formatRichText(summary)}</div>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="tech-sec">
            <h2 class="tech-heading"><span class="tech-icon">#</span> ${L.techStackCaps}</h2>
            <div class="tech-chips-wrap">
              ${skills.map(s => `<span class="tech-chip"><code>${escapeHtml(s.name)}</code>${s.level ? `<small>${escapeHtml(tSkill(s.level, L))}</small>` : ''}</span>`).join('')}
            </div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="tech-sec">
            <h2 class="tech-heading"><span class="tech-icon">#</span> ${L.workHistory}</h2>
            ${experience.map(exp => `
              <div class="tech-card">
                <div class="tech-card-top">
                  <div>
                    <h3 class="tech-role">${escapeHtml(exp.position)}</h3>
                    <div class="tech-co">@${escapeHtml(exp.company)}</div>
                  </div>
                  <span class="tech-badge-date">${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</span>
                </div>
                <div class="tech-body">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${projects?.length > 0 ? `
          <section class="tech-sec">
            <h2 class="tech-heading"><span class="tech-icon">#</span> ${L.featuredRepos}</h2>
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
                  <div class="tech-body">${formatRichText(proj.description || '')}</div>
                  ${proj.technologies ? `<div class="tech-stack-tag">stack: [${escapeHtml(proj.technologies)}]</div>` : ''}
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="tech-sec">
            <h2 class="tech-heading"><span class="tech-icon">#</span> ${L.education}</h2>
            ${education.map(edu => `
              <div class="tech-edu-line">
                <strong>${escapeHtml(edu.degree)} ${edu.field ? `${L.inField} ${escapeHtml(edu.field)}` : ''}</strong> — ${escapeHtml(edu.institution)} (${escapeHtml(edu.startYear || '')} - ${escapeHtml(edu.endYear || '')})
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
    const { personal = {}, summary, experience, education, skills, projects, languages } = data;
    const { L, photoUrl } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-creative-contemp tmpl-creative-contemporary">
        <aside class="contemp-sidebar">
          ${photoUrl ? `<div class="contemp-avatar"><img src="${escapeHtml(photoUrl)}" alt="" /></div>` : ''}
          <h2 class="contemp-side-head">${L.contact}</h2>
          <div class="contemp-contacts">
            ${personal.email ? `<div>${escapeHtml(personal.email)}</div>` : ''}
            ${personal.phone ? `<div>${escapeHtml(personal.phone)}</div>` : ''}
            ${personal.location ? `<div>${escapeHtml(personal.location)}</div>` : ''}
            ${personal.linkedin ? `<div><a href="${safeUrl(personal.linkedin)}" target="_blank">LinkedIn</a></div>` : ''}
          </div>

          ${skills?.length > 0 ? `
            <h2 class="contemp-side-head">${L.coreSkills}</h2>
            <div class="contemp-skills">
              ${skills.map(s => `<div class="contemp-skill-item"><span>${escapeHtml(s.name)}</span><small>${escapeHtml(tSkill(s.level || '', L))}</small></div>`).join('')}
            </div>
          ` : ''}

          ${languages?.length > 0 ? `
            <h2 class="contemp-side-head">${L.languages}</h2>
            <div class="contemp-contacts">
              ${languages.map(l => `<div><strong>${escapeHtml(l.name)}</strong>: ${escapeHtml(tLang(l.level || 'Fluent', L))}</div>`).join('')}
            </div>
          ` : ''}
        </aside>

        <main class="contemp-main">
          <header class="contemp-header">
            <h1 class="contemp-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
            <div class="contemp-title">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</div>
          </header>

          ${summary ? `
            <section class="contemp-sec">
              <h2 class="contemp-sec-title">${L.profile}</h2>
              <div class="contemp-p">${formatRichText(summary)}</div>
            </section>
          ` : ''}

          ${experience?.length > 0 ? `
            <section class="contemp-sec">
              <h2 class="contemp-sec-title">${L.experience}</h2>
              ${experience.map(exp => `
                <div class="contemp-entry">
                  <div class="contemp-top">
                    <strong>${escapeHtml(exp.position)}</strong>
                    <span>${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</span>
                  </div>
                  <div class="contemp-co">${escapeHtml(exp.company)}</div>
                  <div class="contemp-desc">${renderDescription(exp.description)}</div>
                </div>
              `).join('')}
            </section>
          ` : ''}

          ${education?.length > 0 ? `
            <section class="contemp-sec">
              <h2 class="contemp-sec-title">${L.education}</h2>
              ${education.map(edu => `
                <div class="contemp-entry">
                  <div class="contemp-top">
                    <strong>${escapeHtml(edu.degree)} ${edu.field ? `${L.inField} ${escapeHtml(edu.field)}` : ''}</strong>
                    <span>${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                  </div>
                  <div class="contemp-co">${escapeHtml(edu.institution)}</div>
                  ${edu.description ? `<div class="contemp-desc">${renderDescription(edu.description)}</div>` : ''}
                </div>
              `).join('')}
            </section>
          ` : ''}

          ${projects?.length > 0 ? `
            <section class="contemp-sec">
              <h2 class="contemp-sec-title">${L.projects}</h2>
              ${projects.map(proj => `
                <div class="contemp-entry">
                  <div class="contemp-top">
                    <strong>${escapeHtml(proj.name)}</strong>
                    ${proj.projectUrl ? `<span>${escapeHtml(proj.projectUrl)}</span>` : ''}
                  </div>
                  ${proj.technologies ? `<div class="contemp-co">${L.techStack}: ${escapeHtml(proj.technologies)}</div>` : ''}
                  <div class="contemp-desc">${formatRichText(proj.description || '')}</div>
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
    const { personal = {}, summary, education, experience, publications, awards, languages } = data;
    const { L } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-spec-academic">
        <header class="acad-header">
          <h1 class="acad-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
          <div class="acad-title">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</div>
          <div class="acad-contact">
            ${personal.location ? `<span>${escapeHtml(personal.location)}</span> • ` : ''}
            ${personal.email ? `<span>Email: ${escapeHtml(personal.email)}</span> • ` : ''}
            ${personal.phone ? `<span>Tel: ${escapeHtml(personal.phone)}</span> • ` : ''}
            ${personal.website ? `<span>Website: ${escapeHtml(personal.website)}</span>` : ''}
          </div>
        </header>

        ${summary ? `
          <section class="acad-sec">
            <h2 class="acad-sec-title">${L.researchStatement}</h2>
            <div class="acad-p">${formatRichText(summary)}</div>
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="acad-sec">
            <h2 class="acad-sec-title">${L.education}</h2>
            ${education.map(edu => `
              <div class="acad-entry">
                <div class="acad-entry-top">
                  <strong>${escapeHtml(edu.degree)} ${edu.field ? `${L.inField} ${escapeHtml(edu.field)}` : ''}</strong>
                  <span>${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                </div>
                <div class="acad-sub">${escapeHtml(edu.institution)} ${edu.gpa ? `(${L.gpa}: ${escapeHtml(edu.gpa)})` : ''}</div>
                ${edu.description ? `<div class="acad-desc">${renderDescription(edu.description)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="acad-sec">
            <h2 class="acad-sec-title">${L.academicAppointments}</h2>
            ${experience.map(exp => `
              <div class="acad-entry">
                <div class="acad-entry-top">
                  <strong>${escapeHtml(exp.position)}</strong>
                  <span>${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</span>
                </div>
                <div class="acad-sub">${escapeHtml(exp.company)}</div>
                <div class="acad-desc">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${publications?.length > 0 ? `
          <section class="acad-sec">
            <h2 class="acad-sec-title">${L.publications}</h2>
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
            <h2 class="acad-sec-title">${L.honorsFellowships}</h2>
            <ul class="acad-bullet-list">
              ${awards.map(a => `<li><strong>${escapeHtml(a.title)}</strong>, ${escapeHtml(a.issuer)} (${escapeHtml(a.year)})</li>`).join('')}
            </ul>
          </section>
        ` : ''}

        ${languages?.length > 0 ? `
          <section class="acad-sec">
            <h2 class="acad-sec-title">${L.languages}</h2>
            <p class="acad-p">${languages.map(l => `${escapeHtml(l.name)} (${escapeHtml(tLang(l.level || 'Fluent', L))})`).join(', ')}</p>
          </section>
        ` : ''}

        ${renderSupplementarySections(data, L, 'acad-sec', 'acad-sec-title')}
      </div>
    `;
  },

  /**
   * 14. ENGINEERING
   * Structured technical format with engineering discipline, project specs, & patents
   */
  'spec-engineering'(data) {
    const { personal = {}, summary, experience, education, skills, projects } = data;
    const { L, photoUrl } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-spec-eng tmpl-spec-engineering">
        <header class="eng-header">
          <div class="eng-header-top">
            <div>
              <h1 class="eng-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
              <div class="eng-disc">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</div>
            </div>
            ${photoUrl ? `<div class="eng-avatar"><img src="${escapeHtml(photoUrl)}" alt="" /></div>` : ''}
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
            <div class="eng-sec-bar">${L.technicalProfile}</div>
            <div class="eng-summary">${formatRichText(summary)}</div>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="eng-sec">
            <div class="eng-sec-bar">${L.skillsMatrix}</div>
            <div class="eng-matrix">
              ${skills.map(s => `
                <div class="eng-matrix-cell">
                  <strong>${escapeHtml(s.name)}</strong>
                  <span>${escapeHtml(tSkill(s.level || 'Advanced', L))}</span>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="eng-sec">
            <div class="eng-sec-bar">${L.engineeringExperience}</div>
            ${experience.map(exp => `
              <div class="eng-entry">
                <div class="eng-entry-head">
                  <span class="eng-role">${escapeHtml(exp.position)}</span>
                  <span class="eng-dates">${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</span>
                </div>
                <div class="eng-co">${escapeHtml(exp.company)}</div>
                <div class="eng-desc">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${projects?.length > 0 ? `
          <section class="eng-sec">
            <div class="eng-sec-bar">${L.engineeringProjects}</div>
            ${projects.map(proj => `
              <div class="eng-proj-card">
                <div class="eng-proj-top">
                  <strong>${escapeHtml(proj.name)}</strong>
                  ${proj.projectUrl ? `<span>${escapeHtml(proj.projectUrl)}</span>` : ''}
                </div>
                <div class="eng-desc">${formatRichText(proj.description || '')}</div>
                ${proj.technologies ? `<div class="eng-spec-line">${L.techStack}: ${escapeHtml(proj.technologies)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="eng-sec">
            <div class="eng-sec-bar">${L.academicDegrees}</div>
            ${education.map(edu => `
              <div class="eng-entry">
                <div class="eng-entry-head">
                  <span class="eng-role">${escapeHtml(edu.degree)} ${edu.field ? `${L.inField} ${escapeHtml(edu.field)}` : ''}</span>
                  <span class="eng-dates">${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                </div>
                <div class="eng-co">${escapeHtml(edu.institution)} ${edu.gpa ? `• ${L.gpa}: ${escapeHtml(edu.gpa)}` : ''}</div>
                ${edu.description ? `<div class="eng-desc">${renderDescription(edu.description)}</div>` : ''}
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
    const { personal = {}, summary, experience, education, languages, skills } = data;
    const { L, photoUrl } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-spec-intl tmpl-spec-international">
        <header class="intl-header">
          <div class="intl-title-block">
            <div class="intl-flag-text">GLOBAL MOBILITY RESUME</div>
            <h1 class="intl-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
            <div class="intl-role">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</div>
          </div>
          ${photoUrl ? `<div class="intl-avatar"><img src="${escapeHtml(photoUrl)}" alt="" /></div>` : ''}
        </header>

        <div class="intl-meta-grid">
          <div><strong>Location:</strong> ${escapeHtml(personal.location || '')}</div>
          <div><strong>Email:</strong> ${escapeHtml(personal.email || '')}</div>
          <div><strong>Phone:</strong> ${escapeHtml(personal.phone || '')}</div>
          <div><strong>LinkedIn:</strong> ${escapeHtml(personal.linkedin || '')}</div>
        </div>

        ${summary ? `
          <section class="intl-sec">
            <h2 class="intl-sec-title">${L.summary}</h2>
            <div class="intl-p">${formatRichText(summary)}</div>
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="intl-sec">
            <h2 class="intl-sec-title">${L.occupationalExperience}</h2>
            ${experience.map(exp => `
              <div class="intl-entry">
                <div class="intl-time-col">${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</div>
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
            <h2 class="intl-sec-title">${L.educationTraining}</h2>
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
            <h2 class="intl-sec-title">${L.languageCompetences}</h2>
            <div class="intl-lang-table">
              ${languages.map(l => `
                <div class="intl-lang-row">
                  <span class="l-name"><strong>${escapeHtml(l.name)}</strong></span>
                  <span class="l-level">${escapeHtml(tLang(l.level || 'Fluent', L))}</span>
                </div>
              `).join('')}
            </div>
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="intl-sec">
            <h2 class="intl-sec-title">${L.digitalSkills}</h2>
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
    const { personal = {}, summary, education, experience, projects, skills, organizations } = data;
    const { L } = getTemplateContext(data);
    return `
      <div class="cv-template tmpl-spec-entry">
        <header class="entry-header-card">
          <h1 class="entry-name">${escapeHtml(personal.fullName || L.fullNamePlaceholder)}</h1>
          <div class="entry-target">${escapeHtml(personal.jobTitle || L.jobTitlePlaceholder)}</div>
          <div class="entry-contacts">
            <span>${escapeHtml(personal.email || '')}</span> •
            <span>${escapeHtml(personal.phone || '')}</span> •
            <span>${escapeHtml(personal.location || '')}</span>
          </div>
        </header>

        ${summary ? `
          <section class="entry-sec">
            <h2 class="entry-sec-title">${L.careerObjective}</h2>
            <div class="entry-p">${formatRichText(summary)}</div>
          </section>
        ` : ''}

        ${education?.length > 0 ? `
          <section class="entry-sec">
            <h2 class="entry-sec-title">${L.education}</h2>
            ${education.map(edu => `
              <div class="entry-card-item">
                <div class="entry-card-head">
                  <strong>${escapeHtml(edu.institution)}</strong>
                  <span>${escapeHtml(edu.startYear || '')} – ${escapeHtml(edu.endYear || '')}</span>
                </div>
                <div class="entry-card-sub">${escapeHtml(edu.degree)} ${edu.field ? `${L.inField} ${escapeHtml(edu.field)}` : ''} ${edu.gpa ? `(${L.gpa}: <strong>${escapeHtml(edu.gpa)}</strong>)` : ''}</div>
                ${edu.description ? `<div class="entry-card-desc">${renderDescription(edu.description)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${experience?.length > 0 ? `
          <section class="entry-sec">
            <h2 class="entry-sec-title">${L.internshipExperience}</h2>
            ${experience.map(exp => `
              <div class="entry-card-item">
                <div class="entry-card-head">
                  <strong>${escapeHtml(exp.position)}</strong>, ${escapeHtml(exp.company)}
                  <span>${formatDate(exp.startDate, L)} – ${exp.isCurrent ? L.present : formatDate(exp.endDate, L)}</span>
                </div>
                <div class="entry-card-desc">${renderDescription(exp.description)}</div>
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${projects?.length > 0 ? `
          <section class="entry-sec">
            <h2 class="entry-sec-title">${L.academicProjects}</h2>
            ${projects.map(proj => `
              <div class="entry-card-item">
                <div class="entry-card-head">
                  <strong>${escapeHtml(proj.name)}</strong>
                  ${proj.projectUrl ? `<span>${escapeHtml(proj.projectUrl)}</span>` : ''}
                </div>
                <div class="entry-card-desc">${formatRichText(proj.description || '')}</div>
                ${proj.technologies ? `<div class="entry-meta">${L.techStack}: ${escapeHtml(proj.technologies)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${skills?.length > 0 ? `
          <section class="entry-sec">
            <h2 class="entry-sec-title">${L.coreSkills}</h2>
            <div class="entry-skills-wrap">
              ${skills.map(s => `<span class="entry-skill-pill">${escapeHtml(s.name)}</span>`).join('')}
            </div>
          </section>
        ` : ''}

        ${organizations?.length > 0 ? `
          <section class="entry-sec">
            <h2 class="entry-sec-title">${L.organizations}</h2>
            ${organizations.map(org => `
              <div class="entry-card-item">
                <div class="entry-card-head">
                  <strong>${escapeHtml(org.role)}</strong>, ${escapeHtml(org.name)}
                  <span>${escapeHtml(org.startYear || '')}${org.endYear ? ` – ${escapeHtml(org.endYear)}` : ''}</span>
                </div>
                ${org.description ? `<div class="entry-card-desc">${formatRichText(org.description)}</div>` : ''}
              </div>
            `).join('')}
          </section>
        ` : ''}

        ${renderSupplementarySections(data, L, 'entry-sec', 'entry-sec-title')}
      </div>
    `;
  }
};
