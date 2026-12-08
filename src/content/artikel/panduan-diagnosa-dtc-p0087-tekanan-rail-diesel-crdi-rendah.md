---
title: "Panduan Diagnosa DTC P0087 (Fuel Rail Pressure Too Low) pada Mesin Diesel CRDI"
description: "Panduan diagnosa DTC P0087 pada mesin diesel Common Rail (CRDI) seperti 2GD-FTV dan 4N15: cek FRP actual vs target, katup SCV, injector return, dan filter solar."
pubDate: 2026-12-05
category: "Studi Kasus Diagnosa"
author: "Forum Teknisi STN"
tags: ["DTC P0087", "Diesel CRDI", "Common Rail", "SCV"]
featured: false
draft: false
---

Pemilik mobil diesel modern bersistem *Common Rail Direct Injection* (**CRDI**) seperti Toyota Innova/Fortuner (**2GD-FTV / 2KD-FTV**) atau Mitsubishi Pajero Sport/Triton (**4N15 / 4D56**) kerap mengalami mesin tiba-tiba masuk mode darurat (*limp mode*), tenaga hilang saat mendahului, atau susah hidup di pagi hari disertai **DTC P0087 (*Fuel Rail/System Pressure Too Low*)**.

Berbeda dengan EFI bensin yang bekerja pada 3–4 Bar, sistem CRDI beroperasi di tekanan ekstrem **250 hingga 2.000 Bar (25–200 MPa)**. Kesalahan diagnosis dapat mengorbankan biaya puluhan juta untuk mengganti *supply pump* atau seluruh injektor secara bersamaan.

> **Peringatan Keselamatan Wajib:** Dilarang mengendurkan pipa besi bertekanan tinggi CRDI dengan tangan kosong saat mesin hidup atau di-starter. Semburan solar bertekanan ratusan Bar dapat menembus kulit dan menyebabkan cedera serius! Selalu pantau tekanan lewat scanner OBD-II.

## Memahami Target vs Tekanan Aktual CRDI di Scanner

Langkah paling utama saat menangani P0087 adalah menampilkan dua grafik berdampingan pada *Data Stream* scanner:

- **Target / Desired Fuel Rail Pressure (FRP Target)**
- **Actual Fuel Rail Pressure (FRP Actual)**

Acuan dasar tekanan rail CRDI dapat dilihat pada Tab 3 (**Tekanan & Oli**) [Kalkulator Bengkel STN](/alat-bantu/#tekanan) maupun referensi [Nilai Normal Scanner Diesel CRDI](/artikel/referensi-nilai-normal-scanner-diesel-crdi-2gd-4n15/):

- **Saat Cranking / Starter:** FRP wajib segera naik menembus **200–250 Bar (20–25 MPa)** agar ECU mengizinkan injektor menyemprot.
- **Saat Idle Hangat:** sekitar **280–350 Bar (28–35 MPa)** dengan selisih aktual vs target umumnya stabil di bawah ±15 Bar.
- **Saat Akselerasi / Beban Penuh:** menanjak presisi mengikuti target hingga **1.500–2.000 Bar (150–200 MPa)**.

Jika **FRP Actual tertinggal jauh di bawah Target** saat pedal gas diinjak dalam, ECU memicu P0087 dan membatasi putaran mesin.

## Urutan Pemeriksaan dari Biaya Nol hingga Komponen Berat

### 1. Cek Filter Solar & Kebocoran Hisapan Sisi Tekanan Rendah (*Low-Pressure Side*)
Sebelum menyentuh komponen *common rail*, pastikan jalur hisap tangki ke *supply pump* tidak terhambat:

- Periksa indikator saringan solar (*fuel filter*), sedimen air pada *water sedimenter*, serta kekuatan pompa priming manual.
- Jika filter solar mampet parah akibat bahan bakar kotor/biodiesel menggumpal, *supply pump* kekurangan pasokan saat RPM tinggi sehingga tekanan langsung drop.

### 2. Uji Katup SCV (*Suction Control Valve*)
*Suction Control Valve* mengatur volume solar yang masuk ke ruang tekan *supply pump*:

- Pantau persentase/arus *SCV Current* atau *MPROP Duty* di scanner saat idle dan akselerasi.
- Gejala SCV kotor atau mulai macet ditandai grafik **FRP Actual naik-turun bergelombang (*hunting*)** saat idle maupun brebet di putaran menengah.
- Lepas soket SCV dan ukur hambatan kumparannya saat dingin (umumnya di rentang **1,8 – 3,5 Ohm** sesuai spesifikasi pabrikan), lalu manfaatkan Tab 1 (**Ohm & Daya**) di [Kalkulator Bengkel STN](/alat-bantu/#ohm) untuk memantau beban arusnya.

### 3. Uji Kebocoran Balik Injektor (*Injector Back-Leak / Return Test*) & Pressure Limiter Valve
Jika tekanan saat *cranking* lambat naik atau langsung drop saat akselerasi padahal pasokan solar lancar:

- Lakukan **uji volume balik (*back-leak test*)** menggunakan 4 tabung ukur pada selang *return* masing-masing injektor selama mesin idle/cranking singkat sesuai prosedur FSM.
- Jika salah satu injektor menyemburkan solar balik jauh lebih banyak daripada silinder lain, katup kontrol internal injektor tersebut sudah bocor sehingga tekanan rail tidak pernah tercapai.
- Pastikan juga **Pressure Limiter Valve** pada ujung pipa rail tidak terbuka/bocor dini sebelum ambang batas darurat.

## Penutup

Menghadapi DTC P0087 pada mesin diesel CRDI menuntut ketenangan membaca selisih grafik **FRP Target vs FRP Actual**, memastikan saringan solar bersih, mengevaluasi respon katup SCV, dan membuktikan kebocoran *return* injektor sebelum mengganti pompa bertekanan tinggi.

Jika bengkel Anda menangani keluhan diesel Common Rail atau ingin berdiskusi kasus nyata harian bersama komunitas teknisi nasional, bergabunglah di [Program Master Teknisi Digital 6 Bulan](/program) atau cari [bengkel anggota resmi STN](/anggota) terdekat.

