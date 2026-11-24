"""
Multi-page stress test (3+ pages) and text extraction comparison
"""
import os
import sys
import json
import subprocess
import pypdf

CHROME_PATH = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

# Load long data and expand to XL (stress testing 3 to 4 pages)
with open("audit_run/datasets.json", "r", encoding="utf-8") as f:
    datasets = json.load(f)

xl_data = json.loads(json.dumps(datasets["long"]))
xl_data["personal"]["fullName"] = "Prof. Dr. Ir. Alexander Pratama, M.Sc., Ph.D., FIEEE"
xl_data["personal"]["jobTitle"] = "Distinguished Systems Architect & Global Research Fellow"

# Add more experiences, publications, and projects to exceed 3 full A4 pages
for i in range(1, 8):
    xl_data["experience"].append({
        "company": f"International Technology Research Consortium {i}",
        "position": f"Lead Distributed Systems Architect {i}",
        "startDate": f"200{i}-01",
        "endDate": f"200{i+1}-01",
        "isCurrent": False,
        "description": f"• Memimpin penelitian arsitektur sistem terdistribusi skala petabyte batch ke-{i}.\n• Mengembangkan protokol toleransi kesalahan Byzantine dengan overhead komunikasi minimal.\n• Menghasilkan publikasi terindeks Scopus Q1 dan 3 paten internasional."
    })

for i in range(1, 6):
    xl_data["projects"].append({
        "name": f"Enterprise Distributed Ledger & Consensus {i}",
        "description": f"Arsitektur database multi-master terdistribusi dengan replikasi aktif-aktif.",
        "technologies": "Go, Raft, gRPC, LevelDB",
        "projectUrl": f"https://github.com/alexanderpratama/ledger-{i}"
    })

for i in range(1, 5):
    xl_data["education"].append({
        "institution": f"Visiting Scholar Fellowship {i} - International Research Institute",
        "degree": "Postdoctoral Fellowship",
        "field": "Advanced Systems & Networking",
        "startYear": f"200{i}",
        "endYear": f"200{i+1}",
        "gpa": "",
        "description": "Riset kolaboratif dalam optimasi performa kernel jaringan berkecepatan tinggi."
    })

with open("audit_run/xl_data.json", "w", encoding="utf-8") as f:
    json.dump(xl_data, f, indent=2, ensure_ascii=False)

# Generate HTML for XL datasets
node_code = """
import fs from 'fs';
import { templates } from '../js/templates.js';

const xlData = JSON.parse(fs.readFileSync('audit_run/xl_data.json', 'utf8'));
const baseCss = fs.readFileSync('css/base.css', 'utf8');
const templatesCss = fs.readFileSync('css/templates.css', 'utf8');
const printCss = fs.readFileSync('css/print.css', 'utf8');

['ats-classic', 'corp-elite', 'spec-academic'].forEach(tmplId => {
  const htmlBody = templates[tmplId](xlData);
  const fullHtml = `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>XL Multi-Page Stress - ${tmplId}</title>
  <style>
    ${baseCss}
    ${templatesCss}
    ${printCss}
    body { margin: 0; padding: 0; background: #ffffff; font-family: 'Inter', system-ui, sans-serif; }
    .cv-sheet-container { width: 210mm !important; min-height: 297mm !important; margin: 0 auto; box-shadow: none !important; }
  </style>
</head>
<body>
  <div class="cv-sheet-container">${htmlBody}</div>
</body>
</html>`;
  fs.writeFileSync(`audit_run/html/${tmplId}_xl.html`, fullHtml, 'utf8');
});
console.log('XL test pages written.');
"""

with open("audit_run/gen_xl.js", "w", encoding="utf-8") as f:
    f.write(node_code)

subprocess.check_call(["node", "audit_run/gen_xl.js"])

# Print to PDF via Chrome
print("\n--- Running 3+ Pages Stress Test ---")
for tmpl in ['ats-classic', 'corp-elite', 'spec-academic']:
    html_file = os.path.abspath(f"audit_run/html/{tmpl}_xl.html")
    pdf_file = os.path.abspath(f"audit_run/pdfs/chrome_{tmpl}_xl.pdf")
    cmd = [
        CHROME_PATH,
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        f"--print-to-pdf={pdf_file}",
        f"file:///{html_file.replace(os.sep, '/')}"
    ]
    subprocess.run(cmd, check=True)
    reader = pypdf.PdfReader(pdf_file)
    pages = len(reader.pages)
    
    # Check text content of every page
    blank_pages = []
    for idx, page in enumerate(reader.pages):
        text = page.extract_text() or ""
        if len(text.strip()) < 10:
            blank_pages.append(idx + 1)
            
    print(f"✅ {tmpl} XL Multi-Page Stress: {pages} Pages | A4 dimensions: {float(reader.pages[0].mediabox.width):.1f}x{float(reader.pages[0].mediabox.height):.1f}pt | Blank pages: {blank_pages or 'NONE'}")
