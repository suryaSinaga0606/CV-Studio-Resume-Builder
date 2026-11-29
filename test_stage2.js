/**
 * Comprehensive Stage 2 QA & Verification Test Suite
 * CV Studio - Professional Resume Builder
 */
import fs from 'fs';
import path from 'path';

let passedTests = 0;
let totalTests = 0;

function assert(condition, message) {
  totalTests++;
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    process.exitCode = 1;
  } else {
    passedTests++;
    console.log(`✅ PASSED: ${message}`);
  }
}

console.log('====================================================');
console.log('🚀 STAGE 2 QA: VERIFICATION & AUDIT SUITE');
console.log('====================================================\n');

// 1. Check all modules exist
const requiredFiles = [
  'index.html',
  'css/base.css',
  'css/builder.css',
  'css/landing.css',
  'css/templates.css',
  'css/print.css',
  'js/app.js',
  'js/config.js',
  'js/form.js',
  'js/pdf-export.js',
  'js/preview.js',
  'js/state.js',
  'js/storage.js',
  'js/templates.js'
];

requiredFiles.forEach(file => {
  assert(fs.existsSync(file), `File exists: ${file}`);
});

// 2. Load configurations and templates
import { TEMPLATES, DENSITY_OPTIONS, CV_LABELS, EMPTY_CV_DATA } from './js/config.js';
import { templates, formatRichText } from './js/templates.js';

assert(TEMPLATES.length === 16, `Exactly 16 templates configured in config.js (found ${TEMPLATES.length})`);
assert(DENSITY_OPTIONS.length === 3, 'DENSITY_OPTIONS has 3 density levels (compact, normal, relaxed)');
assert(CV_LABELS.en && CV_LABELS.id, 'CV_LABELS dictionary contains both EN and ID translations');
assert(EMPTY_CV_DATA.settings.language === 'id' && EMPTY_CV_DATA.settings.showPhoto === true && EMPTY_CV_DATA.settings.density === 'normal', 'EMPTY_CV_DATA includes language, showPhoto, and density defaults');

// 2b. Test XSS-Safe Rich Text Formatter
const xssInput = '• Pencapaian **45% lebih cepat** <script>alert(1)</script>\n- Item kedua dengan **bold**\nParagraf biasa **tebal** & <img src=x onerror=alert(1)>';
const richHtml = formatRichText(xssInput);
assert(!richHtml.includes('<script>') && !richHtml.includes('<img'), 'formatRichText strictly escapes HTML/XSS payloads');
assert(richHtml.includes('<strong>45% lebih cepat</strong>') && richHtml.includes('<strong>bold</strong>'), 'formatRichText converts **...** into <strong>...</strong>');
assert(richHtml.includes('<ul class="desc-list"><li>') && richHtml.includes('<p class="desc-text">'), 'formatRichText groups consecutive bullets into <ul><li> and paragraphs into <p>');

// 3. Verify each template function exists & test rendering
const mockData = {
  personal: {
    fullName: 'Alexander Pratama, S.Kom., M.T.',
    jobTitle: 'Principal Software Engineer & Cloud Architect',
    email: 'alex.pratama@enterprise.id',
    phone: '+62 812-9876-5432',
    location: 'Jakarta Selatan, Indonesia',
    linkedin: 'https://linkedin.com/in/alexander-pratama',
    github: 'https://github.com/alexanderpratama',
    website: 'https://alexander.dev',
    photo: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
  },
  summary: 'Senior Technology Leader dengan lebih dari 10 tahun pengalaman merancang sistem berskala tinggi, arsitektur microservices, dan memimpin tim lintas disiplin untuk transformasi digital berskala enterprise.',
  experience: [
    {
      company: 'PT Global Tech Nusantara',
      position: 'VP of Technology & Architecture',
      startDate: '2021-01',
      endDate: '',
      isCurrent: true,
      description: '• Memimpin arsitektur sistem transaksi finansial dengan SLA 99.99%.\n• Mengorkestrasi migrasi monolit ke arsitektur event-driven berbasis Kafka dan Kubernetes.\n• Membina 40+ insinyur perangkat lunak di Indonesia dan Singapura.'
    },
    {
      company: 'Unicorn Commerce Indonesia',
      position: 'Senior Lead Software Architect',
      startDate: '2017-06',
      endDate: '2020-12',
      isCurrent: false,
      description: '• Merancang sistem pembayaran multikanal yang memproses 5 juta transaksi per hari.\n• Menurunkan latensi checkout p99 sebesar 45% menggunakan distributed caching.'
    }
  ],
  education: [
    {
      institution: 'Institut Teknologi Bandung',
      degree: 'Master of Science (M.T.)',
      field: 'Teknik Informatika & Cloud Computing',
      startYear: '2015',
      endYear: '2017',
      gpa: '3.92',
      description: 'Tesis berfokus pada optimasi konsensus pada jaringan terdistribusi toleran kesalahan.'
    },
    {
      institution: 'Universitas Indonesia',
      degree: 'Sarjana Komputer (S.Kom.)',
      field: 'Ilmu Komputer',
      startYear: '2011',
      endYear: '2015',
      gpa: '3.85',
      description: 'Lulus dengan predikat Cum Laude.'
    }
  ],
  skills: [
    { name: 'Cloud Architecture (AWS / GCP)', level: 'Expert' },
    { name: 'Kubernetes & Docker', level: 'Expert' },
    { name: 'Go, Java & Node.js', level: 'Expert' },
    { name: 'High-Concurrency Systems', level: 'Advanced' }
  ],
  projects: [
    {
      name: 'Realtime Payment Gateway',
      description: 'High-throughput core transaction processor handling thousands of TPS.',
      technologies: 'Go, Kafka, Redis, PostgreSQL',
      projectUrl: 'https://gateway.internal.tech'
    }
  ],
  certifications: [
    { name: 'AWS Certified Solutions Architect – Professional', issuer: 'Amazon Web Services', issueDate: '2023-05' },
    { name: 'CKA: Certified Kubernetes Administrator', issuer: 'Cloud Native Computing Foundation', issueDate: '2022-11' }
  ],
  languages: [
    { name: 'Bahasa Indonesia', level: 'Native' },
    { name: 'English', level: 'Professional Working (IELTS 7.5)' }
  ],
  awards: [
    { title: 'Best Engineering Leadership Award', issuer: 'Asia Tech Summit', year: '2022' }
  ],
  organizations: [
    { role: 'Dewan Pengawas', name: 'Komunitas Cloud Native Indonesia', period: '2020 - Sekarang' }
  ],
  references: [
    { name: 'Dr. Ir. Hendra Gunawan', position: 'CTO', company: 'Global Tech Nusantara' }
  ]
};

const cssContent = fs.readFileSync('css/templates.css', 'utf8');

TEMPLATES.forEach(tmpl => {
  const fn = templates[tmpl.id];
  assert(typeof fn === 'function', `Template renderer exists for ID: ${tmpl.id}`);
  
  // Render with full data
  const html = fn(mockData);
  assert(typeof html === 'string' && html.length > 200, `Template ${tmpl.id} renders non-empty HTML string`);
  assert(!html.includes('undefined'), `Template ${tmpl.id} does not contain "undefined" strings`);
  assert(!html.includes('null'), `Template ${tmpl.id} does not contain "null" strings`);
  assert(!html.includes('AI Generated') && !html.includes('Watermark'), `Template ${tmpl.id} is free of AI watermarks`);

  // Check SVG thumbnail exists
  const svgPath = path.join('assets', 'templates', `${tmpl.id}.svg`);
  assert(fs.existsSync(svgPath), `SVG thumbnail exists for: ${tmpl.id}`);

  // Check CSS class match
  const classMatch = html.match(/class="[^"]*tmpl-([a-zA-Z0-9-]+)[^"]*"/);
  assert(classMatch !== null, `Template ${tmpl.id} has valid tmpl- class in root`);
  if (classMatch) {
    const rawClass = classMatch[0];
    const hasCss = cssContent.includes(`.tmpl-${tmpl.id}`) || cssContent.includes(classMatch[1]);
    assert(hasCss, `CSS styles exist in css/templates.css for template: ${tmpl.id}`);
  }

  // Render with empty data (robustness check)
  const emptyHtml = fn({ personal: {} });
  assert(typeof emptyHtml === 'string' && emptyHtml.length > 50, `Template ${tmpl.id} handles empty data gracefully without throwing`);

  // Verify EN vs ID language switching
  const enHtml = fn({ ...mockData, settings: { language: 'en', showPhoto: true } });
  const idHtml = fn({ ...mockData, settings: { language: 'id', showPhoto: true } });
  assert(enHtml !== idHtml, `Template ${tmpl.id} dynamically switches labels between EN and ID`);
});

// Verify Show Photo toggle on photo-supporting templates
const photoTemplates = ['corp-elite', 'corp-business', 'creative-studio', 'creative-contemporary', 'spec-engineering', 'spec-international'];
photoTemplates.forEach(id => {
  const withPhoto = templates[id]({ ...mockData, settings: { showPhoto: true } });
  const withoutPhoto = templates[id]({ ...mockData, settings: { showPhoto: false } });
  assert(withPhoto.includes('<img ') && !withoutPhoto.includes('<img '), `Template ${id} respects showPhoto toggle without mutating personal.photo`);
});

// 4. Test ATS Linear Extraction Order on ATS Templates
console.log('\n--- Checking ATS Linear Reading Sequence ---');
const atsIds = ['ats-classic', 'ats-modern', 'ats-executive', 'ats-graduate'];
atsIds.forEach(id => {
  const html = templates[id](mockData);
  
  // Strip tags to get linear textual flow as an ATS parser would read it
  const plainText = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  
  const nameIndex = plainText.indexOf('Alexander Pratama');
  const roleIndex = plainText.indexOf('Principal Software Engineer');
  const expIndex = plainText.indexOf('PT Global Tech Nusantara');
  const eduIndex = plainText.indexOf('Institut Teknologi Bandung');
  
  assert(nameIndex !== -1, `ATS ${id} extracts full name`);
  assert(roleIndex !== -1 && roleIndex > nameIndex, `ATS ${id} extracts job title after name`);
  assert(expIndex !== -1, `ATS ${id} extracts work experience`);
  assert(eduIndex !== -1, `ATS ${id} extracts education`);

  // In ATS graduate, education may precede experience; in classic/modern/exec, experience precedes education
  if (id === 'ats-graduate') {
    assert(eduIndex < expIndex, `ATS Graduate places Education before Experience for academic prioritization`);
  } else {
    assert(expIndex < eduIndex, `ATS ${id} places Experience before Education in chronological order`);
  }
});

// 5. Test Print & PDF Stylesheet
console.log('\n--- Checking Print & PDF Styles ---');
const printCss = fs.readFileSync('css/print.css', 'utf8');
assert(printCss.includes('size: A4 portrait'), 'Print stylesheet enforces strict A4 portrait size');
assert(printCss.includes('break-inside: avoid !important') || printCss.includes('page-break-inside: avoid !important'), 'Print stylesheet strictly avoids page-break inside entries');
assert(printCss.includes('width: 210mm !important'), 'Print stylesheet sets standard 210mm width');

console.log('\n====================================================');
console.log(`TOTAL TESTS: ${totalTests} | PASSED: ${passedTests} | FAILED: ${totalTests - passedTests}`);
console.log('====================================================');
