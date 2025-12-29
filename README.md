# Sampul Berita - Modern Blog Platform

Platform berita modern dengan CMS berbasis markdown yang bisa di-deploy ke GitHub Pages.

## ✨ Fitur

- 🔐 **Login System** - Autentikasi untuk akses CMS
- 📝 **Markdown Storage** - Artikel disimpan sebagai file `.md`
- 🎨 **TinyMCE Editor** - Rich text editor untuk konten
- 📊 **Dashboard** - Statistik dan manajemen artikel
- 🚀 **GitHub Ready** - Siap deploy ke GitHub Pages
- 📱 **Responsive Design** - Bootstrap 5
- 🔍 **Search & Category** - Pencarian dan filter kategori

## 🚀 Quick Start

1. **Clone Repository**
   ```bash
   git clone https://github.com/username/sampulberita.git
   cd sampulberita
   ```

2. **Buka di Browser**
   - Website: `index.html`
   - CMS Login: `admin/login.html`
   - Default login: `admin` / `admin123`

3. **Deploy ke GitHub Pages**
   - Push ke GitHub repository
   - Aktifkan GitHub Pages di Settings
   - Akses di `https://username.github.io/sampulberita/`

## 📁 Struktur Folder

```
sampulberita/
├── admin/
│   ├── login.html          # Halaman login CMS
│   ├── dashboard.html      # Dashboard CMS
│   ├── editor.html         # Editor artikel
│   └── articles.html       # Daftar semua artikel
├── assets/
│   ├── css/                # Styling
│   ├── js/
│   │   ├── core/           # Core classes (MarkdownStorage, auth)
│   │   ├── components/     # UI components
│   │   └── services/       # Services
│   └── images/
├── data/
│   └── posts/              # Artikel dalam format .md
├── index.html              # Halaman utama
├── article.html            # Detail artikel
├── category.html           # Halaman kategori
├── search.html             # Halaman pencarian
└── SETUP.md                # Panduan lengkap
```

## 📝 Cara Mengelola Artikel

1. Login ke `/admin/login.html`
2. Buat artikel baru di editor
3. File `.md` akan otomatis diunduh
4. Upload file ke folder `data/posts/`
5. Commit dan push ke GitHub

## 🔧 Teknologi

- **Frontend**: HTML5, CSS3, JavaScript (OOP)
- **Framework**: Bootstrap 5
- **Editor**: TinyMCE
- **Storage**: LocalStorage + Markdown files
- **Deployment**: GitHub Pages

## 📖 Dokumentasi Lengkap

Baca [SETUP.md](SETUP.md) untuk panduan lengkap deployment dan konfigurasi.

## 🔒 Keamanan

Ubah password default di `admin/login.html` sebelum production:

```javascript
const users = { admin: 'password_baru_anda' };
```

## 📄 License

MIT License
