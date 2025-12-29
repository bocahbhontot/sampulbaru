# Content Security Policy untuk GitHub Pages
# Tambahkan meta tag ini di semua halaman HTML

## Untuk halaman public (index.html, article.html, dll):
```html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://cdn.jsdelivr.net;
  style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net;
  img-src 'self' https: data:;
  font-src 'self' https://cdn.jsdelivr.net;
  connect-src 'self';
  frame-ancestors 'none';
  base-uri 'self';
  form-action 'self';
">
```

## Untuk halaman admin:
```html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://cdn.tiny.cloud;
  style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net;
  img-src 'self' https: data:;
  font-src 'self' https://cdn.jsdelivr.net;
  connect-src 'self' https://api.github.com;
  frame-ancestors 'none';
  base-uri 'self';
  form-action 'self';
">
```

## Security Headers (untuk custom server, tidak berlaku di GitHub Pages)
```
X-Frame-Options: DENY
X-Content-Type-Options: nosniff
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
Permissions-Policy: geolocation=(), microphone=(), camera=()
```

## GitHub Pages Limitations
GitHub Pages tidak support custom headers, jadi gunakan meta tags di HTML.
