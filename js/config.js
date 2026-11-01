/**
 * CV Studio - Configuration and Sample Data
 */

export const COLOR_PALETTES = [
  { id: 'indigo', name: 'Royal Indigo', value: '#4f46e5', preview: '#4f46e5' },
  { id: 'blue', name: 'Ocean Blue', value: '#2563eb', preview: '#2563eb' },
  { id: 'teal', name: 'Emerald Teal', value: '#0d9488', preview: '#0d9488' },
  { id: 'slate', name: 'Classic Slate', value: '#334155', preview: '#334155' },
  { id: 'rose', name: 'Crimson Rose', value: '#e11d48', preview: '#e11d48' },
  { id: 'amber', name: 'Warm Amber', value: '#d97706', preview: '#d97706' },
  { id: 'purple', name: 'Deep Violet', value: '#7c3aed', preview: '#7c3aed' },
  { id: 'neutral', name: 'Monochrome Black', value: '#0f172a', preview: '#0f172a' }
];

export const FONT_OPTIONS = [
  { id: 'Inter', name: 'Inter (Modern & Clean)', fontFamily: "'Inter', sans-serif" },
  { id: 'Plus Jakarta Sans', name: 'Plus Jakarta Sans (Contemporary Tech)', fontFamily: "'Plus Jakarta Sans', sans-serif" },
  { id: 'Outfit', name: 'Outfit (Friendly & Minimal)', fontFamily: "'Outfit', sans-serif" },
  { id: 'Merriweather', name: 'Merriweather (Classic Serif)', fontFamily: "'Merriweather', serif" },
  { id: 'Roboto', name: 'Roboto (Standard Corporate)', fontFamily: "'Roboto', sans-serif" }
];

export const TEMPLATES = [
  {
    id: 'minimalist',
    name: 'Minimalist Clean',
    tagline: 'Desain bersih, monokromatik, dan berorientasi pada kemudahan membaca teks.',
    badge: 'Universal',
    thumbnail: 'assets/templates/minimalist.svg'
  },
  {
    id: 'modern',
    name: 'Modern Split',
    tagline: 'Layout dua kolom dengan sidebar kontras dan aksen warna elegan.',
    badge: 'Paling Populer',
    thumbnail: 'assets/templates/modern.svg'
  },
  {
    id: 'professional',
    name: 'Corporate Executive',
    tagline: 'Struktur formal dengan pembatas tegas, cocok untuk industri korporat & BUMN.',
    badge: 'Formal',
    thumbnail: 'assets/templates/professional.svg'
  },
  {
    id: 'creative',
    name: 'Creative Tech',
    tagline: 'Header aksen modern dengan badge skill visual yang dinamis dan ekspresif.',
    badge: 'Creative & Tech',
    thumbnail: 'assets/templates/creative.svg'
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
  settings: {
    template: 'modern',
    accentColor: '#4f46e5',
    fontFamily: 'Inter',
    fontSize: 'medium',
    spacing: 'normal'
  }
};

export const DEMO_CV_DATA = {
  personal: {
    fullName: 'Raja Surya Sinaga',
    jobTitle: 'Senior Full Stack Engineer',
    email: 'raja.sinaga@example.com',
    phone: '+62 812-3456-7890',
    location: 'Jakarta, Indonesia',
    linkedin: 'https://linkedin.com/in/rajasuryasinaga',
    github: 'https://github.com/rajasurya',
    website: 'https://rajasurya.dev',
    photo: ''
  },
  summary: 'Senior Software Engineer dengan 6+ tahun pengalaman dalam merancang dan mengembangkan sistem web berskala besar, arsitektur microservices, dan antarmuka pengguna yang responsif serta modern. Berpengalaman memimpin tim engineering, mengoptimalkan performa aplikasi, dan menerapkan standar kode berkualitas tinggi.',
  experience: [
    {
      id: 'exp-1',
      company: 'Tech Nusantara Global',
      position: 'Lead Frontend Engineer',
      startDate: '2022-03',
      endDate: '',
      isCurrent: true,
      description: '• Memimpin arsitektur frontend untuk 3 produk SaaS enterprise dengan 200k+ pengguna aktif bulanan.\n• Mengoptimalkan Core Web Vitals hingga mencetak skor 95+ di Lighthouse dan menurunkan bounce rate sebesar 22%.\n• Membangun sistem design internal berbasis web components yang digunakan oleh 25+ software engineer.'
    },
    {
      id: 'exp-2',
      company: 'Inovasi Kreasi Digital',
      position: 'Senior Web Developer',
      startDate: '2019-06',
      endDate: '2022-02',
      isCurrent: false,
      description: '• Mengembangkan fitur real-time analytics dashboard menggunakan WebSocket dan caching Redis.\n• Mengurangi waktu build pipelines CI/CD hingga 40% dengan strategi caching Docker multi-stage.\n• Mengintegrasikan payment gateway otomatis untuk 10+ bank lokal dan internasional.'
    }
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'Universitas Indonesia',
      degree: 'Sarjana Ilmu Komputer (S.Kom)',
      field: 'Teknik Informatika',
      startYear: '2015',
      endYear: '2019',
      gpa: '3.85 / 4.00',
      description: 'Lulus dengan predikat Cum Laude. Ketua Komunitas Open Source Kampus dan Juara 1 Hackathon Nasional 2018.'
    }
  ],
  skills: [
    { id: 'sk-1', name: 'JavaScript / TypeScript', category: 'Programming Languages', level: 'Expert' },
    { id: 'sk-2', name: 'React.js / Next.js', category: 'Frontend', level: 'Expert' },
    { id: 'sk-3', name: 'Node.js & Express', category: 'Backend', level: 'Advanced' },
    { id: 'sk-4', name: 'Tailwind CSS & Modern CSS', category: 'Frontend', level: 'Expert' },
    { id: 'sk-5', name: 'PostgreSQL & Redis', category: 'Database', level: 'Advanced' },
    { id: 'sk-6', name: 'Docker & CI/CD', category: 'DevOps', level: 'Intermediate' },
    { id: 'sk-7', name: 'RESTful & GraphQL API', category: 'Architecture', level: 'Advanced' },
    { id: 'sk-8', name: 'Git & Agile / Scrum', category: 'Workflow', level: 'Expert' }
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'CloudFlow - Enterprise Task Orchestration',
      description: 'Platform otomasi workflow terdistribusi yang memproses 10M+ background jobs per hari dengan zero-downtime deployment.',
      technologies: 'TypeScript, Node.js, Redis, Docker, Tailwind CSS',
      projectUrl: 'https://cloudflow.example.io',
      githubUrl: 'https://github.com/rajasurya/cloudflow'
    },
    {
      id: 'proj-2',
      name: 'SmartPulse AI Analytics',
      description: 'Dashboard analitik real-time yang memanfaatkan AI untuk merangkum sentimen pelanggan dan memvisualisasikan tren pasar.',
      technologies: 'JavaScript, Next.js, Chart.js, Tailwind CSS',
      projectUrl: 'https://smartpulse.example.com',
      githubUrl: 'https://github.com/rajasurya/smartpulse-ai'
    }
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Solutions Architect – Associate',
      issuer: 'Amazon Web Services (AWS)',
      issueDate: '2023-05',
      credentialUrl: 'https://aws.amazon.com/verification'
    },
    {
      id: 'cert-2',
      name: 'Google Cloud Professional Cloud Developer',
      issuer: 'Google Cloud',
      issueDate: '2022-11',
      credentialUrl: 'https://cloud.google.com/certification'
    }
  ],
  languages: [
    { id: 'lang-1', name: 'Bahasa Indonesia', level: 'Native / Bilingual' },
    { id: 'lang-2', name: 'English', level: 'Professional Working Proficiency (TOEFL 610)' }
  ],
  settings: {
    template: 'modern',
    accentColor: '#4f46e5',
    fontFamily: 'Inter',
    fontSize: 'medium',
    spacing: 'normal'
  }
};
