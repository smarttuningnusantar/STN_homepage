# Panduan Update Daftar & Peta Anggota STN via Google Sheets

Dengan integrasi ini, Anda bisa **menambah, mengedit, atau menghapus** daftar bengkel anggota langsung dari **Google Sheets** (bisa dari HP maupun laptop) tanpa mengedit kode lagi. Daftar di tabel dan titik di peta akan otomatis sinkron.

> **Catatan:** Data lokal di `src/data/anggota.json` tetap disimpan sebagai cadangan (*fallback*) agar halaman tetap tampil seketika jika koneksi ke Google Sheets sedang lambat atau bermasalah.

---

## Langkah 1 — Import Data Awal ke Google Sheets (Cukup 1 Kali)

1. Buka [Google Sheets](https://sheets.google.com) dan buat spreadsheet baru.
2. Klik menu **File → Import → Upload**.
3. Pilih file **`docs/anggota-stn-template.csv`** yang sudah disiapkan di folder proyek ini.
4. Pada jendela pengaturan import, pilih **Replace spreadsheet** dan pastikan pemisah (*Separator type*) = **Comma** (atau *Detect automatically*), lalu klik **Import data**.
5. *(Opsional agar angka `0` di depan nomor HP tidak hilang saat mengetik data baru)*: blok kolom `kontak` (kolom D), lalu klik **Format → Number → Plain text**.

---

## Langkah 2 — Publish Sheet sebagai CSV

1. Di Google Sheets tersebut, klik **File → Share → Publish to web** (*Bagikan → Publikasikan ke web*).
2. Pada bagian pertama, pilih tab sheet data anggota (misalnya *Sheet1*).
3. Pada dropdown format (sebelah kanan), ubah **Web page** menjadi **Comma-separated values (.csv)**.
4. Klik tombol **Publish**, lalu konfirmasi **OK**.
5. Salin tautan (URL) yang muncul (akhiran URL biasanya `...output=csv`).

---

## Langkah 3 — Pasang URL ke `src/data/site.ts` (Cukup 1 Kali)

1. Buka file `src/data/site.ts`.
2. Cari properti `anggotaSheetCsvUrl`:
   ```ts
   anggotaSheetCsvUrl: '',
   ```
3. Tempel URL CSV dari Langkah 2 di antara tanda kutip, misalnya:
   ```ts
   anggotaSheetCsvUrl: 'https://docs.google.com/spreadsheets/d/e/XXXX/pub?output=csv',
   ```
4. Simpan file `src/data/site.ts` lalu commit & push ke GitHub (hanya perlu dilakukan sekali ini saja).

---

## Langkah 4 — Cara Mengisi Lokasi Peta (Kolom `maps`)

Anda tidak perlu repot mengisi kolom `lat` dan `lng` secara terpisah untuk anggota baru atau perbaikan titik lokasi. Cukup isi kolom **`maps`** dengan salah satu cara berikut:

- **Cara paling mudah & akurat (Salin koordinat):**
  1. Buka Google Maps, cari lokasi bengkel yang tepat.
  2. **Klik kanan** pada titik bengkel (atau tekan & tahan di aplikasi HP), lalu klik angka koordinat yang muncul (misal `-6.7561, 108.4936`) untuk menyalinnya.
  3. Tempel langsung ke kolom **`maps`** di Google Sheets.

- **Cara alternatif (Salin URL lengkap dari browser):**
  1. Buka lokasi bengkel di Google Maps lewat browser laptop/PC.
  2. Salin **URL lengkap** dari *address bar* browser (contoh: `https://www.google.com/maps/place/.../@-6.7561,108.4936,17z/...!3d-6.7561!4d108.4936`).
  3. Tempel ke kolom **`maps`**. Website otomatis mengekstrak koordinat titik pin yang presisi.

> **Penting:** Jangan menempel tautan pendek seperti `https://maps.app.goo.gl/...` di kolom `maps`, karena tautan pendek tidak bisa dibuka otomatis oleh browser dari sisi pengunjung akibat pembatasan keamanan (*CORS*). Selalu gunakan koordinat (`-6.xxx, 108.xxx`) atau URL lengkap Google Maps.

Jika kolom `maps` diisi, website akan memprioritaskan koordinat dari kolom `maps`. Jika kolom `maps` kosong, website tetap membaca kolom `lat` dan `lng` (mendukung titik maupun koma desimal, seperti `-6.225` atau `-6,225`).

---

## Langkah 5 — Tambah, Edit, atau Hapus Anggota Sehari-hari

- **Tambah anggota:** cukup tambahkan baris baru di bagian bawah sheet. Isi minimal kolom `nama`, serta kolom lain (`pemilik`, `alamat`, `kontak`, `maps`).
- **Edit anggota:** ubah langsung teks atau lokasi di sel yang diinginkan.
- **Hapus anggota:** hapus baris anggota tersebut (klik kanan nomor baris → *Delete row*).

Perubahan yang Anda simpan di Google Sheets akan otomatis muncul di **Tabel Daftar Anggota** dan **Peta Sebaran Bengkel** di website dalam waktu sekitar **1–5 menit** (mengikuti pembaruan cache Google Sheets).

---

## Catatan Update Fallback Lokal (`src/data/anggota.json`)

Jika ingin memperbarui cadangan data lokal agar tetap sinkron dengan data terbaru (misalnya saat offline), perbarui file `src/data/anggota.json` lalu jalankan `npm run build` untuk memastikan JSON valid sebelum di-commit.
