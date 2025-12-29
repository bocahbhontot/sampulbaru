# Setup Guide - Sampul Berita CMS

## Cara Deploy ke GitHub Pages

1. **Push ke GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/username/sampulberita.git
   git push -u origin main
   ```

2. **Aktifkan GitHub Pages**
   - Buka Settings > Pages
   - Source: Deploy from branch
   - Branch: main / (root)
   - Save

3. **Akses Website**
   - Website: `https://username.github.io/sampulberita/`
   - CMS Login: `https://username.github.io/sampulberita/admin/login.html`

## Cara Mengelola Artikel

1. **Login ke CMS**
   - Buka `/admin/login.html`
   - Username: `admin`
   - Password: `admin123`

2. **Buat Artikel Baru**
   - Klik "Buat Artikel" di dashboard
   - Isi form artikel
   - Klik "Simpan Artikel"
   - File `.md` akan otomatis diunduh

3. **Upload ke GitHub**
   - Upload file `.md` ke folder `data/posts/`
   - Commit dan push ke GitHub
   - Artikel akan muncul di website

## Keamanan

Untuk production, ubah password di `admin/login.html`:

```javascript
const users = { admin: 'password_baru_anda' };
```

## Catatan Penting

- Data artikel tersimpan di LocalStorage browser untuk preview
- File markdown adalah sumber data sebenarnya di GitHub
- Setiap kali buat/edit artikel, download file `.md` dan upload ke GitHub
- Website akan membaca dari LocalStorage (untuk demo) atau bisa dimodifikasi untuk membaca dari file `.md` di GitHub
