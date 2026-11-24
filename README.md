# 📄 CV Studio – Professional Resume Builder

**CV Studio** adalah platform pembuatan CV dan resume online modern yang memungkinkan siapa saja membuat, mengedit, menyesuaikan tampilan secara visual, melihat live preview seketika, dan mengunduh CV berkualitas tinggi dalam format PDF standar dokumen internasional (A4).

Dirancang dengan antarmuka **SaaS Modern**, responsif di semua perangkat, tanpa perlu registrasi atau login, dan 100% aman berkat penyimpanan lokal (*LocalStorage*).

---

## ✨ Fitur Unggulan

- **Real-Time Live Preview**: Setiap karakter yang Anda ketik langsung dirender secara instan di atas lembar A4 tanpa refresh halaman.
- **4 Template Profesional Standar Industri**:
  1. **Minimalist Clean**: Desain monokromatik bersih dengan tipografi rapi, cocok untuk semua industri.
  2. **Modern Split**: Layout dua kolom dengan sidebar kontras yang menonjolkan keahlian dan kontak.
  3. **Corporate Executive**: Tata letak formal dengan header tegas, disukai recruiter perusahaan multinasional dan BUMN.
  4. **Creative Tech**: Aksen modern dengan chip teknologi, badge keahlian, dan visual dinamis.
- **Formulir Interaktif Dinamis**:
  - Informasi pribadi (nama, jabatan, kontak, portfolio, akun media sosial).
  - Unggah foto profil dengan pratinjau instan & opsi hapus foto.
  - Ringkasan profil profesional (*Professional Summary*).
  - Riwayat pengalaman kerja (*Work Experience*) dinamis (tambah/edit/hapus, opsi pekerjaan saat ini).
  - Riwayat pendidikan (*Education*) dinamis (gelar, universitas, IPK, tahun).
  - Keahlian teknis (*Technical Skills*) dengan tingkat keahlian (*Expert*, *Advanced*, dsb).
  - Proyek unggulan (*Key Projects*) lengkap dengan tautan live demo & repository GitHub.
  - Sertifikasi profesional (*Certifications*) dengan verifikasi URL.
  - Bahasa (*Languages*) dengan tingkat kefasihan.
- **Ekspor Dokumen Fleksibel**:
  - Unduh PDF standar A4 dengan resolusi tinggi (*html2pdf.js*).
  - Penamaan file otomatis mengikuti nama Anda: `[Nama_Lengkap]_CV.pdf`.
  - Dukungan cetak langsung browser (*Native Print* `@media print`) yang bersih tanpa elemen antarmuka editor.
- **Kustomisasi Desain Cepat**:
  - Palet warna aksen (Royal Indigo, Ocean Blue, Emerald Teal, Classic Slate, Crimson Rose, dsb).
  - Pilihan tipografi Google Fonts modern (Inter, Plus Jakarta Sans, Outfit, Merriweather, Roboto).
  - Kontrol Zoom (50% – 150%) dan indikator jumlah halaman A4.
- **Penyimpanan Lokal & Backup**:
  - *Auto-Save* setiap kali ada perubahan formulir.
  - Fitur Ekspor & Impor file cadangan JSON.
  - Tombol muat contoh data profil profesional (*Demo Data*) dan tombol reset.
- **Mode Gelap & Terang (Dark / Light Mode)**.
- **100% Responsif**: Mode desktop dengan tampilan dua panel, serta mode smartphone dengan tab navigasi *Formulir* vs *Live Preview*.

---

## 🛠️ Teknologi yang Digunakan

- **HTML5**: Struktur semantik yang ramah SEO dan aksesibilitas.
- **CSS3**: Desain sistem modular, variabel CSS dinamis (*Design Tokens*), tata letak Flexbox & CSS Grid, serta aturan cetak `@media print`.
- **Vanilla JavaScript (ES6+ Modules)**: Arsitektur reaktif tanpa framework berat (React/Vue), memastikan waktu muat super cepat.
- **Lucide Icons**: Koleksi ikon minimalis dan modern.
- **Google Fonts**: Tipografi berkualitas tinggi.
- **html2pdf.js**: Konversi DOM ke PDF berbasis jsPDF & html2canvas.
- **LocalStorage API**: Penyimpanan data persisten di peramban pengguna.

---

## 📁 Struktur Direktori

```text
CV-Studio/
├── index.html              # Halaman utama aplikasi (Landing page & Builder)
├── netlify.toml            # Konfigurasi deployment & security header Netlify
├── README.md               # Dokumentasi lengkap proyek
├── .gitignore              # Berkas yang diabaikan Git
│
├── css/
│   ├── base.css            # Variabel token warna, reset, utilitas tombol & badge
│   ├── landing.css         # Styling khusus Landing Page & Hero
│   ├── builder.css         # Styling antarmuka Dashboard Editor & Form
│   ├── templates.css       # Styling visual 4 template CV A4
│   └── print.css           # Styling cetak @media print
│
├── js/
│   ├── config.js           # Konfigurasi palet warna, font, dan demo data
│   ├── state.js            # State management reaktif
│   ├── storage.js          # Pengelolaan LocalStorage, ekspor/impor JSON
│   ├── templates.js        # Generator HTML untuk 4 template CV
│   ├── form.js             # Controller formulir dinamis & unggah foto
│   ├── preview.js          # Live preview renderer, zoom, & kalkulasi halaman
│   ├── pdf-export.js       # Handler konversi & download PDF
│   └── app.js              # Inisialisasi utama, routing, & event listeners
│
└── assets/
    ├── favicon.svg         # Favicon logo CV Studio
    ├── default-avatar.svg  # Placeholder avatar
    └── templates/          # Vektor pratinjau thumbnail template
        ├── minimalist.svg
        ├── modern.svg
        ├── professional.svg
        └── creative.svg
```

---

## 🚀 Cara Menjalankan Secara Lokal

Aplikasi ini dibangun menggunakan arsitektur web statis murni tanpa proses build kompilasi yang rumit.

### Opsi 1: Menggunakan Live Server (VS Code)
1. Buka folder proyek di **Visual Studio Code**.
2. Pasang ekstensi **Live Server**.
3. Klik kanan pada berkas `index.html` dan pilih **Open with Live Server**.

### Opsi 2: Menggunakan Python Built-in Server
Jalankan perintah berikut di terminal Anda:
```bash
# Python 3
python -m http.server 3000
```
Buka peramban di `http://localhost:3000`.

### Opsi 3: Menggunakan Node.js `npx serve`
```bash
npx serve .
```

---

## 🌐 Panduan Publikasi ke Netlify

Aplikasi ini 100% siap dipublikasikan ke Netlify secara instan:

### Cara 1: Menghubungkan Repository GitHub ke Netlify
1. Buat repositori baru di GitHub (misal: `cv-studio`).
2. Jalankan perintah git untuk mengunggah berkas:
   ```bash
   git init
   git add .
   git commit -m "feat: inisialisasi CV Studio Professional Resume Builder"
   git branch -M main
   git remote add origin https://github.com/[username-anda]/[repo-anda].git
   git push -u origin main
   ```
3. Buka dashboard [Netlify](https://app.netlify.com).
4. Klik tombol **Add new site** > **Import an existing project**.
5. Pilih penyedia **GitHub**, kemudian pilih repository Anda.
6. Pada bagian **Build settings**:
   - **Build command**: *(Biarkan kosong)*
   - **Publish directory**: `.` *(atau biarkan kosong)*
7. Klik **Deploy site**.

### Cara 2: Netlify Drop (Manual Drag & Drop)
1. Buka [Netlify Drop](https://app.netlify.com/drop).
2. Seret (*drag and drop*) seluruh folder proyek ini ke area upload browser.
3. Website Anda akan langsung online dalam beberapa detik!

---

## 📄 Lisensi
Dilisensikan di bawah **MIT License**. Bebas digunakan untuk keperluan pribadi maupun portofolio profesional.

