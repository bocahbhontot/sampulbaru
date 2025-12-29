// TinyMCE Configuration
// Jika ingin menggunakan TinyMCE Cloud dengan fitur premium:
// 1. Daftar di https://www.tiny.cloud/auth/signup/
// 2. Dapatkan API key gratis
// 3. Ganti TINYMCE_API_KEY di bawah dengan API key Anda

const TINYMCE_CONFIG = {
  // Kosongkan jika menggunakan self-hosted version (default)
  API_KEY: '',
  
  // Atau isi dengan API key Anda untuk menggunakan TinyMCE Cloud
  // API_KEY: 'your-api-key-here',
  
  // CDN URLs
  CLOUD_CDN: 'https://cdn.tiny.cloud/1/',
  SELF_HOSTED_CDN: 'https://cdn.jsdelivr.net/npm/tinymce@6/tinymce.min.js'
};
