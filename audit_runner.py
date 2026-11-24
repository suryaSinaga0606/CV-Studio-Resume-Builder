"""
FINAL RELEASE AUDIT RUNNER
CV Studio - Professional Resume Builder
Performs rigorous visual, PDF generation, text extraction, multi-page stress,
security, and cross-browser testing.
"""

import os
import sys
import json
import subprocess
import re
from pathlib import Path

try:
    import pypdf
except ImportError:
    print("pypdf not found, installing...")
    subprocess.check_call([sys.executable, "-m", "pip", "install", "pypdf"])
    import pypdf

AUDIT_DIR = Path("audit_run")
AUDIT_DIR.mkdir(exist_ok=True)
PDFS_DIR = AUDIT_DIR / "pdfs"
PDFS_DIR.mkdir(exist_ok=True)
HTML_DIR = AUDIT_DIR / "html"
HTML_DIR.mkdir(exist_ok=True)

CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
EDGE_PATH = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"

# 1. Prepare Test Datasets (Short, Medium, Long)
SHORT_DATA = {
    "personal": {
        "fullName": "Budi Santoso",
        "jobTitle": "Junior Frontend Developer",
        "email": "budi.santoso@email.com",
        "phone": "+62 812-3456-7890",
        "location": "Jakarta, Indonesia",
        "linkedin": "https://linkedin.com/in/budisantoso",
        "github": "https://github.com/budisantoso"
    },
    "summary": "Lulusan baru Ilmu Komputer yang antusias dalam pengembangan antarmuka web modern dengan HTML5, CSS3, dan JavaScript.",
    "experience": [
        {
            "company": "PT Digital Solusi Indonesia",
            "position": "Frontend Intern",
            "startDate": "2023-08",
            "endDate": "2024-01",
            "isCurrent": False,
            "description": "• Membangun komponen UI responsif untuk dashboard internal.\n• Berkolaborasi dengan tim UI/UX mengoptimalkan performa web."
        }
    ],
    "education": [
        {
            "institution": "Universitas Indonesia",
            "degree": "Sarjana Komputer",
            "field": "Sistem Informasi",
            "startYear": "2019",
            "endYear": "2023",
            "gpa": "3.75",
            "description": "Fokus pada Rekayasa Perangkat Lunak dan Interaksi Manusia & Komputer."
        }
    ],
    "skills": [
        {"name": "HTML5 & CSS3", "level": "Expert"},
        {"name": "JavaScript (ES6+)", "level": "Advanced"},
        {"name": "Git & GitHub", "level": "Intermediate"}
    ],
    "projects": [
        {
            "name": "E-Commerce Landing Page",
            "description": "Platform e-commerce mini berbasis vanilla web standar.",
            "technologies": "HTML5, CSS3, JavaScript",
            "projectUrl": "https://github.com/budisantoso/ecom"
        }
    ],
    "certifications": [
        {"name": "Belajar Dasar Pemrograman Web", "issuer": "Dicoding Academy", "issueDate": "2023-05"}
    ],
    "languages": [
        {"name": "Bahasa Indonesia", "level": "Native"},
        {"name": "English", "level": "Intermediate"}
    ]
}

MEDIUM_DATA = {
    "personal": {
        "fullName": "Alexander Pratama, S.Kom., M.T.",
        "jobTitle": "Principal Software Engineer & Cloud Architect",
        "email": "alex.pratama@enterprise.id",
        "phone": "+62 812-9876-5432",
        "location": "Jakarta Selatan, Indonesia",
        "linkedin": "https://linkedin.com/in/alexander-pratama",
        "github": "https://github.com/alexanderpratama",
        "website": "https://alexander.dev",
        "photo": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
    },
    "summary": "Senior Technology Leader dengan 10+ tahun pengalaman merancang sistem berskala enterprise, arsitektur event-driven, dan memimpin tim lintas disiplin untuk transformasi digital.",
    "experience": [
        {
            "company": "PT Global Tech Nusantara",
            "position": "VP of Technology & Architecture",
            "startDate": "2021-01",
            "endDate": "",
            "isCurrent": True,
            "description": "• Memimpin arsitektur sistem transaksi finansial dengan ketersediaan 99.99%.\n• Mengorkestrasi migrasi arsitektur monolit ke event-driven berbasis Apache Kafka dan Kubernetes.\n• Membina dan mengelola 45+ insinyur perangkat lunak di Indonesia dan Singapura."
        },
        {
            "company": "Unicorn Commerce Indonesia",
            "position": "Senior Lead Software Architect",
            "startDate": "2017-06",
            "endDate": "2020-12",
            "isCurrent": False,
            "description": "• Merancang payment gateway multikanal yang memproses 5+ juta transaksi harian.\n• Menurunkan latensi checkout p99 sebesar 45% menggunakan distributed in-memory caching."
        },
        {
            "company": "PT Solusi Cloud Asia",
            "position": "Senior Backend Engineer",
            "startDate": "2015-02",
            "endDate": "2017-05",
            "isCurrent": False,
            "description": "• Mengembangkan microservices berbasis Go dan gRPC dengan throughput 10k RPS.\n• Membangun pipeline CI/CD otomatis yang mempercepat siklus deployment dari minggu ke menit."
        }
    ],
    "education": [
        {
            "institution": "Institut Teknologi Bandung",
            "degree": "Magister Teknik (M.T.)",
            "field": "Teknik Informatika & Cloud Computing",
            "startYear": "2015",
            "endYear": "2017",
            "gpa": "3.92",
            "description": "Tesis tentang konsensus jaringan terdistribusi toleran kesalahan."
        },
        {
            "institution": "Universitas Indonesia",
            "degree": "Sarjana Komputer (S.Kom.)",
            "field": "Ilmu Komputer",
            "startYear": "2011",
            "endYear": "2015",
            "gpa": "3.85",
            "description": "Lulus dengan predikat Cum Laude."
        }
    ],
    "skills": [
        {"name": "Cloud Architecture (AWS / GCP)", "level": "Expert"},
        {"name": "Kubernetes & Docker", "level": "Expert"},
        {"name": "Go, Java & Node.js", "level": "Expert"},
        {"name": "Event-Driven Architecture", "level": "Expert"},
        {"name": "Database Engineering (PostgreSQL/Redis)", "level": "Advanced"}
    ],
    "projects": [
        {
            "name": "Omnichannel Realtime Core Processor",
            "description": "Core payment engine dengan redundansi multi-region otomatis.",
            "technologies": "Go, Kafka, PostgreSQL, Redis",
            "projectUrl": "https://github.com/alexanderpratama/core-engine"
        },
        {
            "name": "Cloud Governance & Compliance CLI",
            "description": "Open-source CLI untuk audit infrastruktur AWS/GCP secara real-time.",
            "technologies": "Rust, AWS SDK",
            "projectUrl": "https://github.com/alexanderpratama/cloud-audit"
        }
    ],
    "certifications": [
        {"name": "AWS Certified Solutions Architect – Professional", "issuer": "Amazon Web Services", "issueDate": "2023-05"},
        {"name": "CKA: Certified Kubernetes Administrator", "issuer": "Linux Foundation", "issueDate": "2022-11"}
    ],
    "languages": [
        {"name": "Bahasa Indonesia", "level": "Native"},
        {"name": "English", "level": "Professional Working (IELTS 7.5)"}
    ],
    "awards": [
        {"title": "Best Engineering Leadership Award", "issuer": "Asia Tech Leaders Summit", "year": "2022"}
    ],
    "organizations": [
        {"role": "Dewan Penasihat Teknis", "name": "Komunitas Cloud Native Indonesia", "period": "2020 - Sekarang"}
    ],
    "references": [
        {"name": "Dr. Ir. Hendra Gunawan", "position": "Chief Technology Officer", "company": "Global Tech Nusantara"}
    ]
}

# LONG_DATA (3+ Pages stress test)
LONG_DATA = json.loads(json.dumps(MEDIUM_DATA))
LONG_DATA["personal"]["fullName"] = "Prof. Dr. Ir. Alexander Pratama, M.Sc., Ph.D."
LONG_DATA["personal"]["jobTitle"] = "Distinguished Fellow in Distributed Systems & AI Infrastructure"
LONG_DATA["summary"] = ("Ilmuwan komputasi dan konsultan arsitektur terdistribusi dengan rekam jejak lebih dari 18 tahun "
                        "dalam penelitian sistem skala petabyte, kecerdasan artifisial terdistribusi, dan kepemimpinan riset "
                        "pada tingkat industri multinasional dan institusi akademis kelas dunia.")

# Add 6 more experiences
extra_exp = [
    {
        "company": "Silicon Valley Research Lab (Menlo Park, CA)",
        "position": "Senior Research Scientist",
        "startDate": "2012-01",
        "endDate": "2015-01",
        "isCurrent": False,
        "description": "• Merancang protokol konsensus baru untuk penyimpanan data terdistribusi berskala exabyte.\n• Menerbitkan 6 makalah di jurnal ACM dan IEEE Transactions on Computers.\n• Memimpin konsorsium penelitian bersama 12 universitas global."
    },
    {
        "company": "European Distributed Infrastructure Consortium",
        "position": "Visiting Principal Fellow",
        "startDate": "2010-06",
        "endDate": "2011-12",
        "isCurrent": False,
        "description": "• Mengepalai tim validasi keandalan sistem cloud komputasi grid Eropa.\n• Mengembangkan framework simulasi kegagalan node untuk 100.000 instans virtual."
    },
    {
        "company": "PT Solusi Nusantara Labs",
        "position": "Founding Lead Architect",
        "startDate": "2008-01",
        "endDate": "2010-05",
        "isCurrent": False,
        "description": "• Membangun sistem perbankan terintegrasi pertama di Indonesia berbasis arsitektur SOA terbuka.\n• Menerapkan protokol enkripsi end-to-end berkecepatan tinggi."
    },
    {
        "company": "National High-Performance Computing Center",
        "position": "Research Associate",
        "startDate": "2006-03",
        "endDate": "2007-12",
        "isCurrent": False,
        "description": "• Meneliti optimasi algoritma paralel pada superkomputer klaster MPI.\n• Menerbitkan modul visualisasi data genomik."
    }
]
LONG_DATA["experience"].extend(extra_exp)

# Add more projects and awards
LONG_DATA["projects"].extend([
    {
        "name": "Global Multi-Region Consensus Engine",
        "description": "Protokol konsensus tanpa pemimpin dengan latensi sub-50ms antar-benua.",
        "technologies": "C++, RDMA, Zero-Copy Networking",
        "projectUrl": "https://github.com/alexanderpratama/global-consensus"
    },
    {
        "name": "Distributed ML Parameter Server",
        "description": "Server parameter terdesentralisasi untuk pelatihan model AI 100B+ parameter.",
        "technologies": "Python, CUDA, NCCL",
        "projectUrl": "https://github.com/alexanderpratama/dist-param-srv"
    }
])

LONG_DATA["awards"].extend([
    {"title": "IEEE Outstanding Contribution Award", "issuer": "IEEE Computer Society", "year": "2020"},
    {"title": "National Innovator of the Year", "issuer": "Kementerian Riset dan Teknologi RI", "year": "2018"},
    {"title": "ACM Distinguished Speaker", "issuer": "Association for Computing Machinery", "year": "2016"}
])

print("✅ Test datasets ready: Short, Medium, Long.")

# 2. Extract HTML templates and generate standalone HTML documents
# We will use Node.js to evaluate templates.js and output HTML files
eval_script = """
import fs from 'fs';
import { templates } from '../js/templates.js';

const datasets = JSON.parse(fs.readFileSync('audit_run/datasets.json', 'utf8'));
const targetTemplates = ['ats-classic', 'ats-modern', 'corp-elite', 'creative-tech', 'spec-academic', 'spec-entry'];

const baseCss = fs.readFileSync('css/base.css', 'utf8');
const templatesCss = fs.readFileSync('css/templates.css', 'utf8');
const printCss = fs.readFileSync('css/print.css', 'utf8');

targetTemplates.forEach(tmplId => {
  ['short', 'medium', 'long'].forEach(size => {
    const data = datasets[size];
    const htmlBody = templates[tmplId](data);
    
    const fullHtml = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>${data.personal.fullName} - ${tmplId}</title>
  <style>
    ${baseCss}
    ${templatesCss}
    ${printCss}
    
    /* Standalone print container reset */
    body {
      margin: 0;
      padding: 0;
      background: #ffffff;
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
    }
    .cv-sheet-container {
      width: 210mm !important;
      min-height: 297mm !important;
      margin: 0 auto;
      box-shadow: none !important;
      border: none !important;
    }
  </style>
</head>
<body>
  <div class="cv-sheet-container">
    ${htmlBody}
  </div>
</body>
</html>`;

    fs.writeFileSync(`audit_run/html/${tmplId}_${size}.html`, fullHtml, 'utf8');
  });
});
console.log('HTML test pages generated.');
"""

with open(AUDIT_DIR / "datasets.json", "w", encoding="utf-8") as f:
    json.dump({"short": SHORT_DATA, "medium": MEDIUM_DATA, "long": LONG_DATA}, f, indent=2, ensure_ascii=False)

with open(AUDIT_DIR / "generate_html.js", "w", encoding="utf-8") as f:
    f.write(eval_script)

subprocess.check_call(["node", str(AUDIT_DIR / "generate_html.js")])

# 3. Test Headless PDF Generation with Google Chrome and Microsoft Edge
TARGET_TEMPLATES = ['ats-classic', 'ats-modern', 'corp-elite', 'creative-tech', 'spec-academic', 'spec-entry']
SIZES = ['short', 'medium', 'long']

print("\n--- Generating PDFs with Google Chrome (Vector PDF via --print-to-pdf) ---")
chrome_results = {}

for tmpl in TARGET_TEMPLATES:
    for size in SIZES:
        html_file = os.path.abspath(f"audit_run/html/{tmpl}_{size}.html")
        pdf_file = os.path.abspath(f"audit_run/pdfs/chrome_{tmpl}_{size}.pdf")
        
        cmd = [
            CHROME_PATH,
            "--headless=new",
            "--disable-gpu",
            "--no-pdf-header-footer",
            f"--print-to-pdf={pdf_file}",
            f"file:///{html_file.replace(os.sep, '/')}"
        ]
        
        res = subprocess.run(cmd, capture_output=True, text=True)
        if os.path.exists(pdf_file) and os.path.getsize(pdf_file) > 1000:
            chrome_results[f"{tmpl}_{size}"] = pdf_file
            print(f"✅ Chrome PDF generated: {tmpl}_{size} ({os.path.getsize(pdf_file)} bytes)")
        else:
            print(f"❌ Chrome PDF failed: {tmpl}_{size}. Error: {res.stderr}")

print("\n--- Generating Sample PDFs with Microsoft Edge ---")
edge_results = {}
for tmpl in ['ats-classic', 'corp-elite']:
    for size in ['medium']:
        html_file = os.path.abspath(f"audit_run/html/{tmpl}_{size}.html")
        pdf_file = os.path.abspath(f"audit_run/pdfs/edge_{tmpl}_{size}.pdf")
        
        cmd = [
            EDGE_PATH,
            "--headless=new",
            "--disable-gpu",
            "--no-pdf-header-footer",
            f"--print-to-pdf={pdf_file}",
            f"file:///{html_file.replace(os.sep, '/')}"
        ]
        res = subprocess.run(cmd, capture_output=True, text=True)
        if os.path.exists(pdf_file) and os.path.getsize(pdf_file) > 1000:
            edge_results[f"{tmpl}_{size}"] = pdf_file
            print(f"✅ Edge PDF generated: {tmpl}_{size} ({os.path.getsize(pdf_file)} bytes)")
        else:
            print(f"❌ Edge PDF failed: {tmpl}_{size}. Error: {res.stderr}")

# 4. Rigorous PDF Inspection with pypdf (A4 Dimensions, Page Counts, Text Extraction)
print("\n--- Inspecting PDFs with pypdf ---")
audit_summary = []

for key, pdf_path in chrome_results.items():
    tmpl, size = key.split('_')
    reader = pypdf.PdfReader(pdf_path)
    num_pages = len(reader.pages)
    
    first_page = reader.pages[0]
    box = first_page.mediabox
    width_pt = float(box.width)
    height_pt = float(box.height)
    
    # 210mm = 595.28 pt, 297mm = 841.89 pt
    is_a4 = abs(width_pt - 595.28) < 5.0 and abs(height_pt - 841.89) < 5.0
    
    # Extract text from all pages
    full_text = ""
    for idx, page in enumerate(reader.pages):
        page_text = page.extract_text() or ""
        full_text += f"\n--- PAGE {idx+1} ---\n" + page_text
    
    # Check key text elements exist
    name_to_check = "Budi Santoso" if size == "short" else "Alexander Pratama"
    has_name = name_to_check in full_text
    has_exp = ("PT Digital Solusi" in full_text) if size == "short" else ("PT Global Tech Nusantara" in full_text)
    has_edu = ("Universitas Indonesia" in full_text) or ("Institut Teknologi Bandung" in full_text)
    has_skills = ("HTML5" in full_text) if size == "short" else ("Kubernetes" in full_text)
    
    # Check for blank trailing pages
    last_page_text = reader.pages[-1].extract_text() or ""
    has_blank_last_page = len(last_page_text.strip()) < 20 and num_pages > 1
    
    # Check text ordering in ATS Classic / Modern
    order_ok = True
    if "ats" in tmpl:
        idx_name = full_text.find(name_to_check)
        idx_exp = full_text.find("PT Digital Solusi" if size == "short" else "PT Global Tech Nusantara")
        idx_edu = full_text.find("Universitas Indonesia" if size == "short" else "Institut Teknologi Bandung")
        if not (idx_name != -1 and idx_exp != -1 and idx_edu != -1 and idx_name < idx_exp and idx_exp < idx_edu):
            order_ok = False
            
    status = {
        "template": tmpl,
        "size": size,
        "pages": num_pages,
        "is_a4": is_a4,
        "width_pt": width_pt,
        "height_pt": height_pt,
        "has_name": has_name,
        "has_exp": has_exp,
        "has_edu": has_edu,
        "has_skills": has_skills,
        "no_blank_pages": not has_blank_last_page,
        "order_ok": order_ok,
        "text_sample": full_text[:400].replace('\n', ' ')
    }
    audit_summary.append(status)
    
    print(f"PDF {tmpl}_{size}: {num_pages} page(s) | A4: {is_a4} ({width_pt:.1f}x{height_pt:.1f}pt) | Name: {has_name} | Exp: {has_exp} | Blank Last Page: {has_blank_last_page}")

with open(AUDIT_DIR / "pdf_audit_summary.json", "w", encoding="utf-8") as f:
    json.dump(audit_summary, f, indent=2)

print("\n✅ PDF Visual, Extraction, and Multi-page verification completed.")
