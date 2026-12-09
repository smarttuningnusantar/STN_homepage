# AGENTS.md — Pedoman Proyek Website Yayasan Smart Tuning Nusantara (STN)

Dokumen ini adalah pedoman tetap untuk pengembangan dan perombakan website resmi **Yayasan Smart Tuning Nusantara (STN)**. Semua agent wajib mematuhi data resmi, arsitektur target, standar performa, dan aturan kualitas kode di bawah ini.

---

## 1. Identitas & Data Resmi Yayasan (Sumber Kebenaran Tunggal)

Data berikut **WAJIB persis** dan **dilarang diubah** tanpa konfirmasi eksplisit dari pemilik proyek:

* **Nama Resmi:** Yayasan Smart Tuning Nusantara (STN)
* **Deskripsi Singkat:** Pusat Vokasi Otomotif Digital (lembaga pendidikan non-formal nirlaba berbasis analisis Data Stream ECU)
* **Domain Resmi (`CNAME`):** `www.smarttuningnusantara.or.id`
* **Legalitas Resmi:**
  * **SK Kemenkumham RI:** `No. AHU-0012927.AH.01.04.Tahun 2025`
  * **Akta Notaris:** `No. 01, Tanggal 04 Juli 2025` — `Notaris Qisthi Fauziyyah Sugianto, S.H., M.Kn.`
  * **NPWP Yayasan:** `1000.0000.0393.3201`
* **Sekretariat Resmi:** `Perumahan Grand Duta Blok D Nomor 12 RT. 000 RW. 000, Kel. Kemantren, Kec. Sumber, Kab. Cirebon, Jawa Barat`
* **Kontak Resmi:**
  * **Email:** `admin@smarttuningnusantara.or.id`
  * **WhatsApp Support:**
    * `+62 822-9943-4398` (`https://wa.me/6282299434398`)
    * `+62 821-2455-2687` (`https://wa.me/6282124552687`)
    * `+62 852-1567-6765` (`https://wa.me/6285215676765`)
    * `+62 822-4020-1933` (`https://wa.me/6282240201933`)
* **Struktur Pengurus:**
  * **Dewan Pembina:** `Junisra Syam` (Former International Trainer · TTA International BV · JPM Automotive Education Center)
  * **Ketua Yayasan:** `Bambang Tri Saputra`
  * **Sekretaris:** `Ahmad Sidik`
  * **Humas:** `Asep Budi Asikin`
  * **Pengawas:** `Herlian Putra`

---

## 2. Arsitektur & Stack Target (Rencana Perombakan)

* **Framework Target:** **Astro (SSG / Static Site Generation)** dengan **TypeScript**.
* **Manajemen Konten:** Astro **Content Collections** (Markdown/MDX untuk artikel & JSON terstruktur untuk data statis seperti program, FAQ, dan testimoni).
* **Deployment:** Build statis otomatis ke **GitHub Pages** (wajib mempertahankan `public/CNAME` berisi `www.smarttuningnusantara.or.id`) atau **Cloudflare Pages**.
* **Direktori & Peta Anggota (`/anggota`):**
  * Wajib mempertahankan kompatibilitas sinkronisasi **Google Sheets CSV** beserta **data fallback lokal** agar tabel dan peta tetap tampil seketika saat offline/lambat.
  * Peta **Leaflet** wajib di-*lazy-load* hanya saat container peta mendekati/masuk viewport.
  * Wajib menyediakan redirect dari `/anggota.html` ke `/anggota` agar tautan eksternal lama tetap berfungsi.

---

## 3. Design System & Identitas Visual (Dark Premium Theme)

Pertahankan konsistensi visual dari tema Dark Premium STN menggunakan token CSS berikut:

* **Backgrounds:**
  * `--bg-0: #020b16` (deepest dark)
  * `--bg-1: #04111f` (page base)
  * `--bg-2: #071626` (section alt)
  * `--bg-3: #0a1e35` (card base)
  * `--bg-4: #0d2444` (card hover)
* **Accents:**
  * `--blue: #3b82f6`
  * `--blue-hover: #2563eb`
  * `--blue-lt: #7eb3ff`
  * `--green: #22c55e`
  * `--gold: #f59e0b`
* **Text:**
  * `--text-1: #f0f6ff` (headings)
  * `--text-2: #94a3b8` (body)
  * `--text-3: #64748b` (muted)
* **Tipografi:**
  * **Heading:** `Montserrat` (weight `600..900`)
  * **Body:** `Inter` (weight `400..700`)
* **Gaya Bahasa & Penulisan:**
  * Gunakan **Bahasa Indonesia** yang formal-profesional, lugas, dan mudah dipahami praktisi maupun mekanik otomotif.
  * Hindari klaim berlebihan atau jargon kosong; tonjolkan presisi data, kompetensi teknis, dan kredibilitas legal yayasan.

---

## 4. Standar Performa, Media & Animasi

* **Zero-JS by Default:** Halaman konten dan artikel tidak boleh memuat JavaScript yang tidak perlu. Gunakan JS hanya pada komponen interaktif (peta anggota, pencarian/filter, menu navigasi mobile, slider/galeri).
* **Optimasi Gambar:**
  * Wajib menggunakan format **WebP** atau **AVIF** (manfaatkan `astro:assets` bila memungkinkan).
  * Setiap elemen `<img>` wajib memiliki atribut `width` dan `height` eksplisit untuk mencegah *Cumulative Layout Shift* (CLS).
  * Gunakan `loading="lazy"` untuk gambar di bawah layar (*below-the-fold*), dan `fetchpriority="high"` (tanpa `lazy`) untuk gambar LCP di area hero.
* **Media Animasi & Video:**
  * **Dilarang menggunakan format GIF** untuk animasi.
  * Gunakan `<video autoplay loop muted playsinline>` (WebM/MP4 tanpa track audio + `poster` WebP), Animated AVIF/WebP, SVG + CSS, atau `.lottie`.
* **Aturan Animasi & GPU:**
  * Animasi CSS hanya boleh menganimasikan properti compositor (`transform` dan `opacity`).
  * Wajib mendukung aksesibilitas dan hemat baterai dengan `@media (prefers-reduced-motion: reduce)`.
  * Hindari menumpuk `filter: blur(...)` besar atau `backdrop-filter` bergerak di atas `<canvas>` atau `<video>`.
  * Loop `requestAnimationFrame` dan animasi latar wajib dihentikan saat elemen berada di luar layar (`IntersectionObserver`) atau saat tab tidak aktif (`document.hidden` / `visibilitychange`).
* **Kebersihan Aset Publik:**
  * Jangan menyalin file mentah, file desain kerja, atau duplikat yang tidak terpakai ke dalam folder `public/`.

---

## 5. Standar SEO, Aksesibilitas & Kualitas Kode

* **SEO & Share Preview:**
  * Setiap halaman wajib memiliki `<title>` unik, `<meta name="description">`, `<link rel="canonical">`, dan tag **OpenGraph** (`og:title`, `og:description`, `og:image`, `og:url`) agar tautan tampil rapi saat dibagikan ke WhatsApp/media sosial.
  * Sertakan data terstruktur **JSON-LD Schema.org**: `EducationalOrganization` pada halaman utama/profil dan `Article` pada setiap halaman artikel.
* **Aksesibilitas (a11y):**
  * Gunakan struktur heading yang berurutan dengan tepat satu `<h1>` per halaman.
  * Jaga rasio kontras teks terhadap latar gelap tetap nyaman dibaca.
  * Semua tombol berbasis ikon wajib memiliki `aria-label` yang jelas.
* **Verifikasi Wajib:**
  * Sebelum menyatakan pekerjaan atau fitur baru selesai, wajib menjalankan perintah build (`npm run build` / `astro check`) dan memastikan proses build berhasil tanpa error.

