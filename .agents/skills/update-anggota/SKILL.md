---
name: update-anggota
description: >-
  Use this skill when updating the STN member workshop directory, validating
  Google Sheets CSV integration, or syncing src/data/anggota.json from CSV
  or workshop records.
---

# SOP Pembaruan Data Bengkel Anggota STN

Ikuti langkah ini setiap kali memperbarui daftar bengkel anggota Yayasan Smart Tuning Nusantara:

## 1. Struktur Kolom Data
Setiap entri di `src/data/anggota.json` menggunakan field:
- `nama` (wajib): Nama bengkel atau nama anggota.
- `pemilik` (opsional): Nama pemilik/mekanik penanggung jawab.
- `alamat` (opsional): Alamat lengkap atau kota/provinsi bengkel.
- `kontak` (opsional): Nomor telepon/WhatsApp (simpan sebagai string agar angka `0` di depan tidak hilang).
- `lat` dan `lng` (opsional, number): Koordinat lokasi di Indonesia (`lat` sekitar `-11` s.d. `6`, `lng` sekitar `95` s.d. `141`).

## 2. Aturan Koordinat & Sinkronisasi Google Sheets
- URL CSV publik Google Sheets dikonfigurasi pada `anggotaSheetCsvUrl` di `src/data/site.ts`.
- **Dilarang** memakai tautan pendek `https://maps.app.goo.gl/...` pada kolom `maps` CSV karena gagal di-resolve di sisi browser akibat pembatasan CORS; gunakan koordinat `lat, lng` atau URL lengkap Google Maps.
- Bila mengimpor ulang dari `docs/anggota-stn-template.csv` ke `src/data/anggota.json`, pastikan jumlah baris sesuai, format koordinat berupa tipe `number`, dan tidak ada nomor `kontak` yang kehilangan angka `0` di depan.

## 3. Verifikasi Wajib Sebelum Selesai
1. Pastikan `src/data/anggota.json` valid JSON dan setiap item minimal memiliki `nama` non-kosong.
2. Jalankan `npm run check` dan `npm run build` untuk memastikan halaman `/anggota` dan redirect `/anggota.html` ter-build tanpa error.
3. Periksa di `dist/anggota/index.html` bahwa jumlah total bengkel dan tabel awal ter-render dengan benar.

