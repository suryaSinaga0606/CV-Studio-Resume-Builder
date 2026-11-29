/**
 * CV Studio - Professional Configuration & 16 Template Specifications
 */

export const COLOR_PALETTES = [
  { id: 'navy', name: 'Executive Navy', value: '#1e3a8a', preview: '#1e3a8a' },
  { id: 'slate', name: 'Corporate Slate', value: '#334155', preview: '#334155' },
  { id: 'charcoal', name: 'Editorial Charcoal', value: '#0f172a', preview: '#0f172a' },
  { id: 'blue', name: 'Pacific Blue', value: '#2563eb', preview: '#2563eb' },
  { id: 'indigo', name: 'Refined Indigo', value: '#4338ca', preview: '#4338ca' },
  { id: 'teal', name: 'Forest Teal', value: '#0f766e', preview: '#0f766e' },
  { id: 'burgundy', name: 'Deep Burgundy', value: '#881337', preview: '#881337' },
  { id: 'neutral', name: 'Pure Monochrome', value: '#18181b', preview: '#18181b' }
];

export const FONT_OPTIONS = [
  { id: 'Inter', name: 'Inter (Clean & Universal)', fontFamily: "'Inter', -apple-system, sans-serif" },
  { id: 'Plus Jakarta Sans', name: 'Plus Jakarta Sans (Modern Editorial)', fontFamily: "'Plus Jakarta Sans', sans-serif" },
  { id: 'Outfit', name: 'Outfit (Contemporary & Minimal)', fontFamily: "'Outfit', sans-serif" },
  { id: 'Merriweather', name: 'Merriweather (Classic Editorial Serif)', fontFamily: "'Merriweather', serif" },
  { id: 'Roboto', name: 'Roboto (Standard Corporate Sans)', fontFamily: "'Roboto', sans-serif" }
];

export const DENSITY_OPTIONS = [
  { id: 'compact', name: 'Compact (Padat)', fontScale: '0.92', spacingScale: '0.82', fontSize: '13.2px' },
  { id: 'normal', name: 'Normal (Standar)', fontScale: '1', spacingScale: '1', fontSize: '14.5px' },
  { id: 'relaxed', name: 'Relaxed (Lega)', fontScale: '1.06', spacingScale: '1.15', fontSize: '15.4px' }
];

export const CV_LABELS = {
  en: {
    fullNamePlaceholder: 'Full Name',
    jobTitlePlaceholder: 'Professional Title',
    present: 'Present',
    inField: 'in',
    gpa: 'GPA',
    techStack: 'Technologies',
    contact: 'CONTACT',
    summary: 'PROFESSIONAL SUMMARY',
    executiveSummary: 'EXECUTIVE LEADERSHIP PROFILE',
    careerObjective: 'CAREER OBJECTIVE',
    researchStatement: 'RESEARCH STATEMENT & INTERESTS',
    technicalProfile: 'TECHNICAL PROFILE & CORE FOCUS',
    aboutMe: 'ABOUT ME',
    overview: 'OVERVIEW',
    profile: 'PROFILE',
    experience: 'WORK EXPERIENCE',
    executiveExperience: 'EXECUTIVE EXPERIENCE & CAREER TRAJECTORY',
    internshipExperience: 'INTERNSHIP & WORK EXPERIENCE',
    academicAppointments: 'ACADEMIC & TEACHING APPOINTMENTS',
    engineeringExperience: 'ENGINEERING & PRODUCTION EXPERIENCE',
    occupationalExperience: 'OCCUPATIONAL EXPERIENCE',
    workHistory: 'WORK HISTORY',
    education: 'EDUCATION',
    educationCredentials: 'EDUCATION & CREDENTIALS',
    educationAcademic: 'EDUCATION & ACADEMIC BACKGROUND',
    educationTraining: 'EDUCATION & TRAINING',
    academicDegrees: 'ACADEMIC DEGREES',
    skills: 'TECHNICAL & PROFESSIONAL SKILLS',
    coreCompetencies: 'CORE COMPETENCIES & EXPERTISE',
    coreSkills: 'CORE SKILLS',
    skillsMatrix: 'ENGINEERING SKILLS MATRIX',
    digitalSkills: 'DIGITAL & TECHNICAL SKILLS',
    toolboxSkills: 'TOOLBOX & SKILLS',
    techStackCaps: 'TECH STACK & CAPABILITIES',
    projects: 'KEY PROJECTS',
    academicProjects: 'ACADEMIC & CAPSTONE PROJECTS',
    featuredWorks: 'FEATURED WORKS',
    featuredRepos: 'FEATURED REPOSITORIES & PROJECTS',
    engineeringProjects: 'KEY ENGINEERING PROJECTS & ARCHITECTURES',
    certifications: 'CERTIFICATIONS',
    certificationsAwards: 'CERTIFICATIONS & AWARDS',
    awards: 'HONORS & AWARDS',
    leadershipAwards: 'HONORS & LEADERSHIP AWARDS',
    honorsFellowships: 'HONORS, AWARDS & FELLOWSHIPS',
    languages: 'LANGUAGES',
    languageCompetences: 'LANGUAGE COMPETENCES',
    organizations: 'ORGANIZATIONS & LEADERSHIP',
    campusOrganizations: 'CAMPUS ORGANIZATIONS & LEADERSHIP',
    volunteering: 'VOLUNTEER EXPERIENCE',
    publications: 'PEER-REVIEWED PUBLICATIONS',
    references: 'PROFESSIONAL REFERENCES',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    skillLevels: {
      'Expert': 'Expert',
      'Advanced': 'Advanced',
      'Intermediate': 'Intermediate',
      'Beginner': 'Beginner',
      'Ahli': 'Expert',
      'Mahir': 'Advanced',
      'Menengah': 'Intermediate',
      'Pemula': 'Beginner'
    },
    langLevels: {
      'Native / Bilingual': 'Native / Bilingual',
      'Native': 'Native',
      'Professional': 'Professional Working',
      'Fluent': 'Fluent',
      'Intermediate': 'Intermediate',
      'Elementary': 'Elementary',
      'Bahasa Ibu': 'Native',
      'Fasih': 'Fluent',
      'Aktif': 'Professional'
    }
  },
  id: {
    fullNamePlaceholder: 'Nama Lengkap',
    jobTitlePlaceholder: 'Profesi / Posisi',
    present: 'Sekarang',
    inField: '—',
    gpa: 'IPK',
    techStack: 'Teknologi',
    contact: 'KONTAK',
    summary: 'RINGKASAN PROFESIONAL',
    executiveSummary: 'PROFIL KEPEMIMPINAN EKSEKUTIF',
    careerObjective: 'TUJUAN KARIER',
    researchStatement: 'PERNYATAAN & MINAT RISET',
    technicalProfile: 'PROFIL TEKNIS & FOKUS UTAMA',
    aboutMe: 'TENTANG SAYA',
    overview: 'RINGKASAN PROFIL',
    profile: 'PROFIL',
    experience: 'PENGALAMAN KERJA',
    executiveExperience: 'PENGALAMAN EKSEKUTIF & REKAM JEJAK',
    internshipExperience: 'PENGALAMAN MAGANG & KERJA',
    academicAppointments: 'PENGALAMAN AKADEMIK & PENGAJARAN',
    engineeringExperience: 'PENGALAMAN ENGINEERING & PRODUKSI',
    occupationalExperience: 'RIWAYAT PEKERJAAN PROFESIONAL',
    workHistory: 'RIWAYAT KERJA',
    education: 'PENDIDIKAN',
    educationCredentials: 'PENDIDIKAN & KUALIFIKASI',
    educationAcademic: 'PENDIDIKAN & LATAR BELAKANG AKADEMIK',
    educationTraining: 'PENDIDIKAN & PELATIHAN',
    academicDegrees: 'GELAR AKADEMIK',
    skills: 'KEAHLIAN TEKNIS & PROFESIONAL',
    coreCompetencies: 'KOMPETENSI INTI & KEAHLIAN',
    coreSkills: 'KEAHLIAN UTAMA',
    skillsMatrix: 'MATRIKS KEAHLIAN TEKNIK',
    digitalSkills: 'KEAHLIAN DIGITAL & TEKNIS',
    toolboxSkills: 'PERANGKAT & KEAHLIAN',
    techStackCaps: 'TECH STACK & KOMPETENSI',
    projects: 'PROYEK UNGGULAN',
    academicProjects: 'PROYEK AKADEMIK & TUGAS AKHIR',
    featuredWorks: 'KARYA & PORTOFOLIO UNGGULAN',
    featuredRepos: 'REPOSITORI & PROYEK UNGGULAN',
    engineeringProjects: 'PROYEK REKAYASA & ARSITEKTUR SISTEM',
    certifications: 'SERTIFIKASI',
    certificationsAwards: 'SERTIFIKASI & PENGHARGAAN',
    awards: 'PENGHARGAAN & PRESTASI',
    leadershipAwards: 'PENGHARGAAN & KEPEMIMPINAN',
    honorsFellowships: 'PENGHARGAAN, HIBAH & BEASISWA',
    languages: 'BAHASA',
    languageCompetences: 'KEMAHIRAN BAHASA',
    organizations: 'PENGALAMAN ORGANISASI',
    campusOrganizations: 'ORGANISASI & KEPEMIMPINAN',
    volunteering: 'KEGIATAN SUKARELAWAN',
    publications: 'PUBLIKASI ILMIAH',
    references: 'REFERENSI PROFESIONAL',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
    skillLevels: {
      'Expert': 'Ahli (Expert)',
      'Advanced': 'Mahir (Advanced)',
      'Intermediate': 'Menengah',
      'Beginner': 'Pemula'
    },
    langLevels: {
      'Native / Bilingual': 'Bahasa Ibu / Bilingual',
      'Native': 'Bahasa Ibu',
      'Professional': 'Profesional Aktif',
      'Fluent': 'Fasih',
      'Intermediate': 'Menengah',
      'Elementary': 'Dasar'
    }
  }
};

export const TEMPLATE_CATEGORIES = [
  { id: 'all', name: 'Semua Template' },
  { id: 'ats', name: 'ATS-Friendly' },
  { id: 'corporate', name: 'Corporate' },
  { id: 'creative', name: 'Modern & Creative' },
  { id: 'specialized', name: 'Specialized' }
];

export const TEMPLATES = [
  // A. ATS-Friendly
  {
    id: 'ats-classic',
    name: 'ATS Classic',
    category: 'ats',
    categoryName: 'ATS-Friendly',
    tagline: 'Format satu kolom terstandarisasi dengan tipografi bersih, 100% kompatibel parser ATS perusahaan.',
    badge: 'ATS Scanner 99%',
    thumbnail: 'assets/templates/ats-classic.svg'
  },
  {
    id: 'ats-modern',
    name: 'ATS Modern',
    category: 'ats',
    categoryName: 'ATS-Friendly',
    tagline: 'Struktur ATS yang disempurnakan dengan garis pemisah tipis dan hierarki tanggal di sebelah kanan.',
    badge: 'ATS Optimized',
    thumbnail: 'assets/templates/ats-modern.svg'
  },
  {
    id: 'ats-executive',
    name: 'Executive ATS',
    category: 'ats',
    categoryName: 'ATS-Friendly',
    tagline: 'Format ATS tingkat manajerial dengan penekanan pada ringkasan eksekutif dan riwayat kepemimpinan.',
    badge: 'Senior ATS',
    thumbnail: 'assets/templates/ats-executive.svg'
  },
  {
    id: 'ats-graduate',
    name: 'Graduate ATS',
    category: 'ats',
    categoryName: 'ATS-Friendly',
    tagline: 'Dioptimalkan untuk fresh graduate dengan posisi pendidikan dan proyek akademis di bagian atas.',
    badge: 'Entry-Level ATS',
    thumbnail: 'assets/templates/ats-graduate.svg'
  },

  // B. Corporate
  {
    id: 'corp-elite',
    name: 'Corporate Elite',
    category: 'corporate',
    categoryName: 'Corporate',
    tagline: 'Desain prestisius dengan strip header formal, garis aksen tegas, dan tampilan sangat terstruktur.',
    badge: 'Corporate Standard',
    thumbnail: 'assets/templates/corp-elite.svg'
  },
  {
    id: 'corp-business',
    name: 'Business Professional',
    category: 'corporate',
    categoryName: 'Corporate',
    tagline: 'Tata letak bisnis formal dua kolom berbobot tinggi, sangat disukai recruiter perbankan dan konsultan.',
    badge: 'Banking & Finance',
    thumbnail: 'assets/templates/corp-business.svg'
  },
  {
    id: 'corp-modern',
    name: 'Modern Corporate',
    category: 'corporate',
    categoryName: 'Corporate',
    tagline: 'Kombinasi nilai formal korporat dengan estetika modern kontemporer yang elegan.',
    badge: 'Top Management',
    thumbnail: 'assets/templates/corp-modern.svg'
  },
  {
    id: 'corp-senior',
    name: 'Senior Executive',
    category: 'corporate',
    categoryName: 'Corporate',
    tagline: 'Dirancang bagi kandidat C-Level, Direktur, dan VP dengan matriks kompetensi eksekutif.',
    badge: 'C-Level / VP',
    thumbnail: 'assets/templates/corp-senior.svg'
  },

  // C. Modern & Creative
  {
    id: 'creative-editorial',
    name: 'Editorial Minimal',
    category: 'creative',
    categoryName: 'Modern & Creative',
    tagline: 'Desain terinspirasi layout majalah profesional dengan margin lega dan hierarki tipografi tajam.',
    badge: 'Editorial High-End',
    thumbnail: 'assets/templates/creative-editorial.svg'
  },
  {
    id: 'creative-studio',
    name: 'Creative Studio',
    category: 'creative',
    categoryName: 'Modern & Creative',
    tagline: 'Tata letak asimetris dinamis dengan kartu portofolio dan visual badge keterampilan estetis.',
    badge: 'Design & Creative',
    thumbnail: 'assets/templates/creative-studio.svg'
  },
  {
    id: 'creative-tech',
    name: 'Tech Professional',
    category: 'creative',
    categoryName: 'Modern & Creative',
    tagline: 'Dirancang khusus untuk Software Engineer dan Tech Lead dengan penekanan pada stack teknologi dan repository.',
    badge: 'Tech & Engineering',
    thumbnail: 'assets/templates/creative-tech.svg'
  },
  {
    id: 'creative-contemporary',
    name: 'Contemporary',
    category: 'creative',
    categoryName: 'Modern & Creative',
    tagline: 'Layout dua kolom kontemporer dengan sidebar aksen gelap dan ruang baca yang lapang.',
    badge: 'Modern Aesthetic',
    thumbnail: 'assets/templates/creative-contemporary.svg'
  },

  // D. Specialized
  {
    id: 'spec-academic',
    name: 'Academic CV',
    category: 'specialized',
    categoryName: 'Specialized',
    tagline: 'Format kurikulum akademik lengkap untuk pengajar, peneliti, doktor, dan beasiswa internasional.',
    badge: 'Research & Scholar',
    thumbnail: 'assets/templates/spec-academic.svg'
  },
  {
    id: 'spec-engineering',
    name: 'Engineering',
    category: 'specialized',
    categoryName: 'Specialized',
    tagline: 'Struktur teknis berorientasi presisi untuk disiplin ilmu teknik sipil, mesin, elektro, dan informatika.',
    badge: 'Technical & Eng',
    thumbnail: 'assets/templates/spec-engineering.svg'
  },
  {
    id: 'spec-international',
    name: 'International',
    category: 'specialized',
    categoryName: 'Specialized',
    tagline: 'Standar resume global (Europass compliant) dengan penekanan pada kemahiran multibahasa dan sertifikasi global.',
    badge: 'Global Mobility',
    thumbnail: 'assets/templates/spec-international.svg'
  },
  {
    id: 'spec-entry',
    name: 'Entry-Level',
    category: 'specialized',
    categoryName: 'Specialized',
    tagline: 'Optimal untuk mahasiswa dan lulusan baru; memaksimalkan pengalaman organisasi, proyek kampus, dan magang.',
    badge: 'Early Career',
    thumbnail: 'assets/templates/spec-entry.svg'
  }
];

export const EMPTY_CV_DATA = {
  personal: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    website: '',
    photo: ''
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  awards: [],
  organizations: [],
  volunteering: [],
  publications: [],
  references: [],
  customSections: [],
  settings: {
    template: 'corp-elite',
    accentColor: '#1e3a8a',
    fontFamily: 'Inter',
    fontSize: 'medium',
    spacing: 'normal',
    density: 'normal',
    language: 'id',
    showPhoto: true
  }
};

export const DEMO_CV_DATA = {
  personal: {
    fullName: 'Raja Surya Sinaga',
    jobTitle: 'Senior Full Stack & Systems Architect',
    email: 'raja.sinaga@example.com',
    phone: '+62 812-3456-7890',
    location: 'Jakarta, Indonesia',
    linkedin: 'https://linkedin.com/in/rajasuryasinaga',
    github: 'https://github.com/rajasurya',
    website: 'https://rajasurya.dev',
    photo: ''
  },
  summary: 'Software Architect & Engineering Leader dengan 7+ tahun pengalaman dalam merancang dan mengembangkan platform berskala besar, sistem terdistribusi, serta antarmuka enterprise modern berkinerja tinggi. Berpengalaman memimpin tim multidisiplin lintas negara, memangkas latency backend hingga 45%, dan menerapkan standar rekayasa perangkat lunak berstandar global.',
  experience: [
    {
      id: 'exp-1',
      company: 'Tech Nusantara Global',
      position: 'Lead Systems Architect & Principal Engineer',
      startDate: '2022-03',
      endDate: '',
      isCurrent: true,
      description: '• Memimpin arsitektur teknis untuk 4 produk SaaS enterprise yang melayani lebih dari 350.000 pengguna aktif bulanan.\n• Mengurangi waktu respon API sebesar 42% melalui perancangan microservices berbasis Go dan caching terdistribusi Redis Cluster.\n• Mengorkestrasi migrasi infrastruktur ke Kubernetes dengan zero-downtime, menghemat biaya cloud infrastruktur senilai \$45.000/tahun.\n• Mengembangkan Design System internal berbasis Web Components yang diadopsi oleh 30+ software engineer.'
    },
    {
      id: 'exp-2',
      company: 'Inovasi Kreasi Digital',
      position: 'Senior Software Engineer',
      startDate: '2019-06',
      endDate: '2022-02',
      isCurrent: false,
      description: '• Merancang dashboard analitik data real-time dengan latency sub-detik menggunakan WebSocket dan Kafka pipelines.\n• Mengoptimalkan pipelines CI/CD menggunakan Docker multi-stage caching, memangkas durasi build dari 22 menit menjadi 6 menit.\n• Mengintegrasikan payment gateway otomatis yang memproses transaksi bernilai \$2M+ per bulan dengan SLA keandalan 99.98%.'
    }
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'Universitas Indonesia',
      degree: 'Sarjana Ilmu Komputer (S.Kom)',
      field: 'Teknik Informatika & Sistem Cerdas',
      startYear: '2015',
      endYear: '2019',
      gpa: '3.88 / 4.00',
      description: 'Lulus dengan predikat Cum Laude. Penerima Beasiswa Prestasi Akademik Nasional dan Ketua Divisi Riset Open Source.'
    }
  ],
  skills: [
    { id: 'sk-1', name: 'TypeScript / JavaScript', category: 'Programming Languages', level: 'Expert' },
    { id: 'sk-2', name: 'Go / Golang', category: 'Backend Systems', level: 'Advanced' },
    { id: 'sk-3', name: 'React.js / Next.js', category: 'Frontend', level: 'Expert' },
    { id: 'sk-4', name: 'Node.js & NestJS', category: 'Backend Systems', level: 'Expert' },
    { id: 'sk-5', name: 'PostgreSQL & Redis', category: 'Database & Caching', level: 'Expert' },
    { id: 'sk-6', name: 'Docker & Kubernetes', category: 'Cloud & DevOps', level: 'Advanced' },
    { id: 'sk-7', name: 'System Architecture & Microservices', category: 'Architecture', level: 'Expert' },
    { id: 'sk-8', name: 'CI/CD & AWS Cloud Services', category: 'Cloud & DevOps', level: 'Advanced' }
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'CloudPulse — Enterprise Workflow Orchestration',
      description: 'Platform otomasi alur kerja terdistribusi yang memproses lebih dari 12 juta background jobs harian dengan mekanisme fault-tolerant terverifikasi.',
      technologies: 'Go, TypeScript, Redis, PostgreSQL, Docker, Tailwind CSS',
      projectUrl: 'https://cloudpulse.example.io',
      githubUrl: 'https://github.com/rajasurya/cloudpulse'
    },
    {
      id: 'proj-2',
      name: 'Sentinel Analytics AI Engine',
      description: 'Mesin inferensi real-time yang menyaring anomali transaksi finansial dan menghasilkan dashboard monitoring audit kepatuhan perbankan.',
      technologies: 'Python, Node.js, WebSockets, Next.js, Chart.js',
      projectUrl: 'https://sentinel.example.com',
      githubUrl: 'https://github.com/rajasurya/sentinel-ai'
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect – Professional',
      issuer: 'Amazon Web Services (AWS)',
      issueDate: '2023-08',
      credentialUrl: 'https://aws.amazon.com/verification'
    },
    {
      id: 'cert-2',
      name: 'Certified Kubernetes Administrator (CKA)',
      issuer: 'The Linux Foundation & CNCF',
      issueDate: '2022-11',
      credentialUrl: 'https://www.cncf.io/certification/cka'
    }
  ],
  languages: [
    { id: 'lang-1', name: 'Bahasa Indonesia', level: 'Native / Bilingual' },
    { id: 'lang-2', name: 'English', level: 'Professional Working Proficiency (TOEFL iBT 108)' }
  ],
  awards: [
    {
      id: 'aw-1',
      title: 'Juara 1 Hackathon Nasional FinTech Innovation',
      issuer: 'Kementerian Komunikasi dan Informatika & Asosiasi FinTech',
      year: '2021',
      description: 'Merancang solusi identitas digital terdesentralisasi untuk inklusi perbankan UMKM.'
    },
    {
      id: 'aw-2',
      title: 'Best Technical Excellence Contributor Award',
      issuer: 'Tech Nusantara Global',
      year: '2023',
      description: 'Penghargaan atas kepemimpinan dalam merancang arsitektur microservices core payment.'
    }
  ],
  organizations: [
    {
      id: 'org-1',
      name: 'Komunitas Software Engineer Indonesia',
      role: 'Core Contributor & Technical Speaker',
      startYear: '2020',
      endYear: 'Sekarang',
      description: 'Rutin membagikan wawasan mengenai sistem terdistribusi, skalabilitas web, dan mentoring 50+ junior developer.'
    }
  ],
  volunteering: [
    {
      id: 'vol-1',
      organization: 'Coding for Education Non-Profit',
      role: 'Relawan Instruktur Pemrograman Web',
      startYear: '2021',
      endYear: '2023',
      description: 'Memberikan pelatihan dasar koding intensif kepada siswa SMA di pelosok daerah.'
    }
  ],
  publications: [
    {
      id: 'pub-1',
      title: 'Scalable Microservices Communication Patterns on Modern Container Orchestration',
      publisher: 'Jurnal Rekayasa Sistem Teknologi Informasi (JRESTI)',
      date: '2022-05',
      url: 'https://doi.org/10.1234/jresti.2022.019',
      description: 'Kajian empiris mengenai efisiensi komunikasi antar-layanan menggunakan gRPC vs REST API.'
    }
  ],
  references: [
    {
      id: 'ref-1',
      name: 'Ir. Budi Prasetyo, M.T.',
      company: 'Tech Nusantara Global',
      position: 'VP of Engineering',
      email: 'budi.prasetyo@technusantara.id',
      phone: '+62 811-9876-5432'
    }
  ],
  customSections: [],
  settings: {
    template: 'corp-elite',
    accentColor: '#1e3a8a',
    fontFamily: 'Inter',
    fontSize: 'medium',
    spacing: 'normal',
    density: 'normal',
    language: 'id',
    showPhoto: true
  }
};
