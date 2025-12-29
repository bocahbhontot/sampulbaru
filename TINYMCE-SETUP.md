# TinyMCE Configuration Guide

## Current Setup

Editor menggunakan **Tiny Cloud CDN** dengan `no-api-key` placeholder.

### Script Tag
```html
<script src="https://cdn.tiny.cloud/1/no-api-key/tinymce/8/tinymce.min.js" referrerpolicy="origin" crossorigin="anonymous"></script>
```

## ⚠️ Notice yang Muncul

Saat menggunakan `no-api-key`, akan muncul notice:
```
This domain is not registered with Tiny Cloud. 
Please see the quick start guide or create an account.
```

## 🔑 Cara Mendapatkan API Key (GRATIS)

### 1. Sign Up ke Tiny Cloud
- Kunjungi: https://www.tiny.cloud/auth/signup/
- Daftar dengan email atau GitHub/Google
- Gratis untuk penggunaan fair use

### 2. Dapatkan API Key
- Setelah sign up, copy API key Anda
- Format: `your-api-key-here` (32 karakter)

### 3. Update Script Tag
Ganti `no-api-key` dengan API key Anda:

```html
<script src="https://cdn.tiny.cloud/1/YOUR-API-KEY-HERE/tinymce/8/tinymce.min.js" referrerpolicy="origin" crossorigin="anonymous"></script>
```

## 📝 Cara Update di Project

### File yang Perlu Diupdate:
- `admin/editor.html` (line 9)

### Langkah Update:

1. **Buka file `admin/editor.html`**

2. **Cari baris:**
```html
<script src="https://cdn.tiny.cloud/1/no-api-key/tinymce/8/tinymce.min.js"
```

3. **Ganti `no-api-key` dengan API key Anda:**
```html
<script src="https://cdn.tiny.cloud/1/abc123xyz456/tinymce/8/tinymce.min.js"
```

4. **Save dan test**

## 🆓 Alternatif: Self-Hosted (Tanpa API Key)

Jika tidak ingin menggunakan Tiny Cloud:

### 1. Download TinyMCE
```bash
npm install tinymce
# atau download dari https://www.tiny.cloud/get-tiny/self-hosted/
```

### 2. Copy ke Project
```
sampulberita/
├── assets/
│   └── tinymce/
│       ├── tinymce.min.js
│       ├── themes/
│       ├── plugins/
│       └── skins/
```

### 3. Update Script Tag
```html
<script src="../assets/tinymce/tinymce.min.js"></script>
```

### 4. Update Init Config
```javascript
tinymce.init({
  selector: '#content',
  base_url: '../assets/tinymce',
  suffix: '.min',
  // ... rest of config
});
```

## 🎯 Recommended: Gunakan Tiny Cloud

**Keuntungan:**
- ✅ Gratis untuk fair use
- ✅ Auto-update ke versi terbaru
- ✅ CDN cepat
- ✅ Tidak perlu download/maintain files
- ✅ Premium plugins trial

**Kekurangan:**
- ⚠️ Butuh internet connection
- ⚠️ Notice jika tidak pakai API key

## 📊 Current Configuration

```javascript
tinymce.init({
  selector: '#content',
  height: 500,
  menubar: false,
  plugins: [
    'anchor', 'autolink', 'charmap', 'codesample', 'emoticons', 
    'image', 'link', 'lists', 'media', 'searchreplace', 'table', 
    'visualblocks', 'wordcount', 'code', 'fullscreen'
  ],
  toolbar: 'undo redo | blocks fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | code fullscreen | removeformat',
  content_style: 'body { font-family: Segoe UI, sans-serif; font-size: 14px; padding: 10px; }',
  promotion: false,
  branding: false,
  license_key: 'gpl'
});
```

## 🔒 Security Note

**JANGAN commit API key ke GitHub jika repository public!**

### Solusi:
1. Gunakan environment variable
2. Atau buat file config lokal (add to .gitignore)
3. Atau setup setelah deploy

### Contoh dengan Config File:
```javascript
// tinymce-config.js (add to .gitignore)
const TINYMCE_API_KEY = 'your-api-key-here';

// editor.html
<script src="tinymce-config.js"></script>
<script src="https://cdn.tiny.cloud/1/${TINYMCE_API_KEY}/tinymce/8/tinymce.min.js"></script>
```

## 📚 Resources

- Tiny Cloud Sign Up: https://www.tiny.cloud/auth/signup/
- Documentation: https://www.tiny.cloud/docs/
- Self-Hosted Download: https://www.tiny.cloud/get-tiny/self-hosted/
- Pricing: https://www.tiny.cloud/pricing/ (Free tier available)

## ✅ Quick Action

**Untuk menghilangkan notice:**
1. Sign up: https://www.tiny.cloud/auth/signup/
2. Copy API key
3. Update `admin/editor.html` line 9
4. Replace `no-api-key` dengan API key Anda
5. Done! ✨
