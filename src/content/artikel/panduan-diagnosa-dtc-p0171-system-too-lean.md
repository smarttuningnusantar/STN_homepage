---
title: "Panduan Diagnosa DTC P0171 (System Too Lean Bank 1) Lewat Data Stream"
description: "Panduan mekanik menelusuri kode DTC P0171 (System Too Lean Bank 1) lewat STFT, LTFT, MAP, MAF, dan tekanan bahan bakar tanpa tebak-tebakan komponen."
pubDate: 2026-12-08
category: "Edukasi ECU"
author: "Tim Redaksi STN"
tags: ["DTC P0171", "Fuel Trim", "Vacuum Leak", "EFI"]
featured: false
draft: false
---

Kode kerusakan **DTC P0171 (*System Too Lean Bank 1*)** adalah salah satu kode paling sering muncul pada mobil EFI maupun GDI di Indonesia. Banyak bengkel langsung mengganti sensor oksigen (*O2 Sensor*) atau busi, padahal O2 sensor justru sering melaporkan fakta yang benar: **campuran pembakaran kekurangan bensin atau kelebihan udara liar**.

Dengan pendekatan **By Data, By Fakta, By Rasa**, kode P0171 dapat dipetakan dalam hitungan menit melalui pembacaan *Data Stream* scanner OBD-II.

## Apa Arti Sebenarnya dari DTC P0171?

ECU mencatat DTC P0171 ketika koreksi penambahan bahan bakar jangka pendek (**STFT**) dan jangka panjang (**LTFT**) terus menanjak melewati ambang batas pabrikan (umumnya total **>+15% hingga +25%**) dalam kondisi mesin sudah mencapai suhu kerja normal (*Closed Loop*).

Artinya ada dua kemungkinan besar di lapangan:

1. **Kelebihan udara tak terukur (*unmetered air / vacuum leak*)** setelah throttle body atau sensor MAF.
2. **Suplai bahan bakar kurang** akibat tekanan pompa melemah, filter kotor, atau injektor tersumbat.

Untuk mengecek total gabungan koreksi scanner secara cepat, Anda bisa langsung memasukkan angka terbaca ke Tab 6 (**Lambda & AFR**) di [Kalkulator Bengkel STN](/alat-bantu/#afr).

## Langkah 1: Uji Perbedaan Idle vs 2.500 RPM

Sebelum membongkar komponen, jalankan mesin pada suhu kerja (ECT 80°C–95°C) lalu catat **STFT** dan **LTFT** dalam dua kondisi:

- **Saat Idle (AC OFF):** catat nilai STFT dan LTFT. Jika total koreksi di atas `+18%`, lanjut ke pengujian RPM menengah.
- **Tahan Putaran Konstan 2.500 RPM (tanpa beban):**
  - **Jika STFT langsung turun mendekati `0%` s/d `+5%`:** dugaan kuat mengarah ke **kebocoran vakum (*vacuum leak*)**. Pada RPM idle, kevakuman intake sangat kuat sehingga udara liar tersedot masuk dalam proporsi besar. Saat throttle dibuka di 2.500 RPM, aliran udara utama jauh mendominasi sehingga porsi kebocoran mengecil.
  - **Jika STFT tetap tinggi atau malah makin naik di 2.500 RPM:** fokus berpindah ke **kekurangan suplai bahan bakar** (*fuel pressure drop*, pompa lemah, atau injektor mampet) maupun pembacaan **sensor MAF kotor**.

## Langkah 2: Verifikasi Parameter Pendukung di Scanner

Lakukan pemeriksaan silang pada parameter berikut sebelum mengambil kesimpulan:

- **Sensor MAP / Kepekatan Vakum:** mesin sehat umumnya membaca `27–34 kPa` saat idle hangat AC OFF. Jika terbaca `>40 kPa`, cek kebocoran selang PCV, selang booster rem, gasket intake manifold, atau O-ring injektor.
- **Mass Air Flow (MAF):** pastikan angka `g/s` saat idle hangat sebanding dengan kapasitas mesin (patokan praktis ±1 g/s per 500 cc mesin di RPM idle). Angka terlalu rendah bisa memicu ECU menyemprot bensin lebih sedikit lalu terbaca *lean* oleh O2 sensor.
- **O2 Sensor Bank 1 Sensor 1 (B1S1):** sensor normal berayun aktif `0,1V – 0,9V`. Jika tertahan lama di `<0,3V`, campuran memang kurus atau ada kebocoran knalpot sebelum sensor oksigen.

## Langkah 3: Ukur Tekanan Bahan Bakar dengan Manometer

Jika uji RPM mengarah ke kekurangan bensin, pasang *fuel pressure gauge* langsung pada jalur rel bahan bakar dan bandingkan konversi satuannya di Tab 3 (**Tekanan & Oli**) pada [Kalkulator Bengkel STN](/alat-bantu/#tekanan):

- **Sistem EFI PFI standar:** umumnya bekerja di **3,0 – 3,8 Bar** (43–55 PSI). Jika turun di bawah 2,5 Bar saat digas, periksa pompa bensin, saringan dalam tangki (*fuel filter*), atau *pressure regulator*.
- **Sistem GDI (Direct Injection):** pantau sensor *Fuel Rail Pressure* (FRP) lewat scanner; tekanan rendah di sisi tangki (3–5 Bar) juga bisa menjatuhkan tekanan pompa tinggi saat akselerasi.

## Penutup

Jangan langsung memvonis sensor O2 rusak hanya karena muncul kode P0171. Selalu konfirmasi dengan grafik Fuel Trim pada *idle* vs *2.500 RPM*, kebersihan sensor MAF, dan uji tekanan rel bensin.

Ingin menguasai teknik membaca korelasi Data Stream secara sistematis? Pelajari kurikulum [Program Master Teknisi Digital 6 Bulan](/program) atau temukan [bengkel anggota resmi STN](/anggota) di kota Anda.

