# Blog Posts Directory

Semua artikel blog disimpan dalam format Markdown (.md) di folder ini.

## Format File

Setiap file markdown memiliki frontmatter YAML di bagian atas:

```markdown
---
title: Judul Artikel
date: 2024-01-01T00:00:00.000Z
author: Nama Penulis
category: Kategori
image: https://example.com/image.jpg
excerpt: Ringkasan artikel
featured: false
---

Konten artikel dalam format markdown...
```

## Cara Kerja

1. Saat membuat artikel baru di CMS, file `.md` akan otomatis diunduh
2. Upload file `.md` ke folder `data/posts/` di repository GitHub
3. Artikel akan muncul di website setelah di-commit ke GitHub

## GitHub Pages

Project ini dirancang untuk berjalan di GitHub Pages tanpa backend.
Semua data tersimpan dalam file markdown yang di-commit ke repository.
