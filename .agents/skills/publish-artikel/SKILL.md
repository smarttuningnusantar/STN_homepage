---
name: publish-artikel
description: >-
  Use this skill when creating, editing, or publishing an article, news post,
  or technical ECU case study for Yayasan Smart Tuning Nusantara (STN) in
  src/content/artikel/.
---

# SOP Publikasi Artikel Yayasan STN

Ikuti langkah berikut setiap kali menulis atau memperbarui artikel di `src/content/artikel/`:

## 1. Penamaan File & Lokasi
- Simpan file Markdown di `src/content/artikel/<slug-kebab-case>.md`.
- Gunakan slug ringkas berbahasa Indonesia tanpa spasi atau huruf kapital (contoh: `analisis-fuel-trim-mesin-efi.md`).

## 2. Format Frontmatter Wajib
Sesuaikan dengan skema di `src/content.config.ts`:

```yaml
---
title: "Judul Artikel Jelas dan Spesifik"
description: "Ringkasan SEO maksimal 160-180 karakter."
pubDate: 2026-12-06
category: "Edukasi ECU" # Pilihan: "Berita Yayasan" | "Edukasi ECU" | "Studi Kasus Diagnosa"
author: "Tim Redaksi STN"
tags: ["Data Stream", "ECU"]
featured: false
draft: false
---
```

## 3. Standar Penulisan & Media
- Gunakan **Bahasa Indonesia** formal-profesional, lugas, dan mudah dipahami praktisi/mekanik bengkel.
- Gunakan heading `##` dan `###` secara berurutan (jangan menulis `#` lagi karena `<h1>` sudah dipakai oleh judul artikel di `ArticleLayout.astro`).
- Bila menyisipkan gambar lokal, simpan di `src/assets/artikel/` dalam format **WebP** atau **AVIF** (dilarang memakai GIF).
- Pastikan data legalitas, kontak, atau nama program yang disebut cocok dengan `src/data/site.ts` dan `AGENTS.md`.

## 4. Verifikasi Wajib Sebelum Selesai
1. Jalankan `npm run check` untuk memvalidasi skema frontmatter Content Collections dan TypeScript.
2. Jalankan `npm run build` dan pastikan halaman baru muncul di `dist/artikel/<slug>/index.html` serta tercatat di `dist/rss.xml` dan `dist/sitemap-index.xml`.

