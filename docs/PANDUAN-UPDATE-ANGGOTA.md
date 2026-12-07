# Panduan Update Daftar & Peta Anggota STN via Google Sheets

Dengan integrasi ini, Anda bisa **menambah, mengedit, atau menghapus** daftar bengkel anggota langsung dari **Google Sheets** (bisa dari HP maupun laptop) tanpa mengedit kode lagi. Daftar di tabel dan titik di peta akan otomatis sinkron.

> **Catatan:** Data lokal di `src/data/anggota.json` tetap disimpan sebagai cadangan (*fallback*) agar halaman tetap tampil seketika jika koneksi ke Google Sheets sedang lambat atau bermasalah.

---

## Cara Mengaktifkan Simpan Langsung dari `/editor-peta` (2 Menit)

Website STN sudah menyediakan halaman khusus admin di **`/editor-peta`** untuk menggeser dan memperbaiki banyak titik bengkel sekaligus di atas peta satelit, lalu menyimpannya langsung ke Google Sheets.

1. Di Google Sheets Anda, buka menu **Extensions → Apps Script**.
2. Hapus kode bawaan, lalu tempel seluruh isi file [`docs/google-apps-script-editor.gs`](./google-apps-script-editor.gs).
3. Ubah nilai `ADMIN_PIN = 'STN2026ADMIN'` menjadi PIN rahasia pilihan Anda, lalu klik ikon **Save**.
4. Klik **Deploy → New deployment**:
   * **Select type:** `Web app`
   * **Execute as:** `Me`
   * **Who has access:** `Anyone` *(aman karena setiap permintaan penulisan wajib menyertakan `ADMIN_PIN`)*
5. Klik **Deploy**, izinkan akses (*Authorize access*), lalu salin **Web app URL** (`https://script.google.com/macros/s/.../exec`).
6. Buka `https://www.smarttuningnusantara.or.id/editor-peta`, tempel URL Web App dan masukkan PIN Admin Anda, lalu mulai geser pin di peta satelit dan klik **Simpan ke Google Sheets**.

---

## Langkah 1 — Import Data Awal ke Google Sheets (Cukup 1 Kali)

1. Buka [Google Sheets](https://sheets.google.com) dan buat spreadsheet baru.
2. Klik menu **File → Import → Upload**.
3. Pilih file **`docs/anggota-stn-template.csv`** yang sudah disiapkan di folder proyek ini.
4. Pada jendela pengaturan import, pilih **Replace spreadsheet** dan pastikan pemisah (*Separator type*) = **Comma** (atau *Detect automatically*), lalu klik **Import data**.
5. **Penting agar angka `0` di depan nomor HP dan tanda titik koordinat tidak berubah:** blok kolom `kontak`, `maps`, `lat`, dan `lng`, lalu klik **Format → Number → Plain text**.

---

## Langkah 2 — Publish Sheet sebagai CSV

1. Di Google Sheets tersebut, klik **File → Share → Publish to web** (*Bagikan → Publikasikan ke web*).
2. Pada bagian pertama, pilih tab sheet data anggota (misalnya *Sheet1*).
3. Pada dropdown format (sebelah kanan), ubah **Web page** menjadi **Comma-separated values (.csv)**.
4. Klik tombol **Publish**, lalu konfirmasi **OK**.
5. Salin tautan (URL) yang muncul (akhiran URL biasanya `...output=csv`).

---

## Langkah 3 — Pasang URL ke `src/data/site.ts` (Cukup 1 Kali)

URL CSV Google Sheets saat ini sudah terpasang pada `anggotaSheetCsvUrl` di `src/data/site.ts`. Jika suatu saat spreadsheet diganti, perbarui URL di file tersebut lalu commit & push ke GitHub.

---

## Langkah 4 — Cara Mengisi Lokasi Peta (Kolom `maps`)

Anda tidak perlu repot mengisi kolom `lat` dan `lng` secara terpisah untuk anggota baru atau perbaikan titik lokasi. Cukup gunakan halaman `/editor-peta`, atau isi kolom **`maps`** secara manual dengan salah satu cara berikut:

- **Cara paling mudah & akurat (Salin koordinat):**
  1. Buka Google Maps, cari lokasi bengkel yang tepat.
  2. **Klik kanan** pada titik bengkel (atau tekan & tahan di aplikasi HP), lalu klik angka koordinat yang muncul (misal `-6.7561, 108.4936`) untuk menyalinnya.
  3. Tempel langsung ke kolom **`maps`** di Google Sheets.

- **Cara alternatif (Salin URL lengkap dari browser):**
  1. Buka lokasi bengkel di Google Maps lewat browser laptop/PC.
  2. Salin **URL lengkap** dari *address bar* browser (contoh: `https://www.google.com/maps/place/.../@-6.7561,108.4936,17z/...!3d-6.7561!4d108.4936`).
  3. Tempel ke kolom **`maps`**. Website otomatis mengekstrak koordinat titik pin yang presisi.

> **Penting:** Jangan menempel tautan pendek seperti `https://maps.app.goo.gl/...` di kolom `maps` karena browser pengunjung tidak bisa membukanya langsung (CORS). Jika terlanjur banyak link pendek di Sheet, gunakan menu **STN Tools → Konversi Link Pendek Maps ke Koordinat** yang tersedia setelah memasang `google-apps-script-editor.gs`.

---

## Langkah 5 — Tambah, Edit, atau Hapus Anggota Sehari-hari

- **Tambah anggota:** cukup tambahkan baris baru di bagian bawah sheet. Isi minimal kolom `bengkel` (atau `nama`), serta kolom lain (`pemilik`, `alamat`, `kontak`, `maps`).
- **Edit anggota:** ubah langsung teks atau lokasi di sel yang diinginkan, atau gunakan `/editor-peta`.
- **Hapus anggota:** hapus baris anggota tersebut (klik kanan nomor baris → *Delete row*).

Perubahan yang Anda simpan di Google Sheets akan otomatis muncul di **Tabel Daftar Anggota** dan **Peta Sebaran Bengkel** di website dalam waktu sekitar **1–5 menit** (mengikuti pembaruan cache Google Sheets).
