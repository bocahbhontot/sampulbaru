# Security Implementation - Sampul Berita CMS

## 🔒 Fitur Keamanan

### 1. **Enkripsi Data**
- Password di-hash menggunakan SHA-256 + secret key
- Data user dienkripsi di LocalStorage
- Session token terenkripsi

### 2. **Autentikasi**
- Login dengan captcha protection
- Session-based authentication
- Auto-logout saat session expired

### 3. **User Management**
- Role-based access control (Admin, Editor)
- Token-based registration
- Root user dengan password default (harus diganti)

### 4. **GitHub Token Protection**
- Token disimpan terenkripsi di LocalStorage
- Tidak pernah di-commit ke repository
- Hanya tersimpan di browser lokal

### 5. **Proteksi dari Vulnerability**
- XSS Protection: Input sanitization
- CSRF Protection: Session token validation
- Brute Force Protection: Captcha + delay
- SQL Injection: N/A (no database)

## 🚨 Langkah Keamanan Wajib

### 1. Ganti Password Root
```
Username: root
Password Default: Root@2024!Change
```
**SEGERA GANTI** setelah first login!

### 2. Jangan Commit File Sensitif
File yang TIDAK boleh di-commit:
- `.env` (jika ada)
- File dengan token/password
- LocalStorage backup

### 3. GitHub Token
- Gunakan token dengan scope minimal (hanya `repo`)
- Set expiration date
- Revoke token jika tidak digunakan

### 4. HTTPS Only
- Deploy hanya di HTTPS
- GitHub Pages otomatis HTTPS

## 🛡️ Best Practices

1. **Password Policy**
   - Minimal 8 karakter
   - Kombinasi huruf, angka, simbol
   - Ganti berkala

2. **Token Management**
   - Generate token registrasi hanya saat dibutuhkan
   - Hapus token setelah user terdaftar
   - Monitor user yang terdaftar

3. **Role Assignment**
   - Berikan role minimal yang dibutuhkan
   - Admin hanya untuk trusted user
   - Editor untuk content creator

4. **Monitoring**
   - Cek user list berkala
   - Hapus user yang tidak aktif
   - Review artikel yang dipublish

## ⚠️ Limitations

Karena ini static site (GitHub Pages):
- Tidak ada server-side validation
- Data tersimpan di browser (LocalStorage)
- Keamanan bergantung pada client-side
- Tidak cocok untuk data sangat sensitif

## 🔐 Untuk Production

1. Ganti semua password default
2. Setup GitHub token dengan expiration
3. Enable 2FA di GitHub account
4. Backup data berkala
5. Monitor access logs di GitHub
6. Review commits secara berkala

## 📝 Root User Info

**Default Credentials:**
- Username: `root`
- Password: `Root@2024!Change`

**Setelah Login Pertama:**
1. Masuk ke dashboard
2. Generate token registrasi
3. Buat user admin baru dengan password kuat
4. Login dengan user baru
5. Hapus atau ganti password root

## 🚫 Jangan Lakukan

- ❌ Commit password/token ke GitHub
- ❌ Share token registrasi publik
- ❌ Gunakan password lemah
- ❌ Biarkan root password default
- ❌ Berikan akses admin sembarangan
