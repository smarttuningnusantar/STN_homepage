---
title: "Pinout DLC 16-Pin OBD-II & Uji 60 Ohm CAN-Bus: Lindungi Scanner dari Kerusakan"
description: "Panduan pemeriksaan pinout soket DLC 16-pin OBD-II (Pin 4, 5, 6, 14, 16) dan prosedur uji resistansi 60 Ohm CAN-Bus sebelum mencolokkan scanner."
pubDate: 2026-12-01
category: "Edukasi ECU"
author: "Tim Instruktur STN"
tags: ["CAN-Bus", "DLC 16-Pin", "OBD2", "Multimeter"]
featured: true
---

Banyak teknisi langsung menancapkan konektor scanner ke soket OBD-II di bawah dasbor begitu kendaraan masuk bengkel. Pada kendaraan yang pernah mengalami modifikasi kelistrikan tidak rapi, bekas banjir, atau korsleting *harness*, kebiasaan ini berisiko merusak scanner maupun modul ECU.

Pemeriksaan singkat terhadap **pinout DLC 16-pin** dan **resistansi jaringan CAN-Bus** menggunakan multimeter membutuhkan waktu kurang dari dua menit, namun mampu menyelamatkan peralatan kerja bengkel.

## Mengenal Pin Krusial pada Soket DLC 16-Pin

Standar soket *Data Link Connector* (DLC) 16-pin memiliki lima pin utama yang wajib dipastikan sehat sebelum melakukan pemindaian:

| Nomor Pin | Fungsi Resmi | Spesifikasi Tegangan / Kondisi Normal | Catatan Penting |
| :---: | :--- | :--- | :--- |
| **Pin 4** | *Chassis Ground* (Massa Rangka) | Terhubung ke bodi/negatif aki (`< 0,2 Ω`) | Jika putus atau berkarat, arus balik dapat mengganggu alat |
| **Pin 5** | *Signal Ground* (Massa Sinyal ECU) | Terhubung ke referensi massa ECU (`< 0,2 Ω`) | Wajib bersih; selisih tegangan terhadap Pin 4 harus mendekati `0 V` |
| **Pin 6** | *CAN High* (`CAN-H`) | Baseline `2,5 V` → naik ke `3,5 V` saat transmisi | Jalur utama komunikasi modul berkecepatan tinggi |
| **Pin 14** | *CAN Low* (`CAN-L`) | Baseline `2,5 V` → turun ke `1,5 V` saat transmisi | Pasangan diferensial dari Pin 6 (*twisted pair*) |
| **Pin 16** | *Battery Positive* (`B+`) | `12,0 – 12,8 V` langsung dari aki (**tetap aktif walau kunci OFF**) | Pastikan sekring/polaritas benar sebelum colok scanner |

> **Perhatian:** Karena **Pin 16 selalu terhubung ke tegangan 12V aki**, kelainan pada massa (Pin 4/5) atau adanya korsleting tegangan pada jalur komunikasi dapat langsung membakar rangkaian antarmuka scanner.

## Prosedur Uji 60 Ohm CAN-Bus dengan Multimeter

Lakukan pengukuran resistansi jaringan CAN-Bus sebelum menyambungkan scanner, khususnya saat menemukan gejala *"No Communication with ECU"* atau kendaraan dengan riwayat gangguan kelistrikan:

1. **Putar kunci kontak ke posisi OFF** (cabut kunci atau pastikan sistem *keyless* mati total, tunggu sekitar 1–2 menit hingga modul tidur).
2. Atur multimeter pada mode pengukuran hambatan (**Ohm / Ω**).
3. Tempelkan probe merah pada **Pin 6 (`CAN-H`)** dan probe hitam pada **Pin 14 (`CAN-L`)**.
4. Baca angka resistansi yang tampil di layar multimeter.

## Tabel Interpretasi Hasil Pengukuran

Pada arsitektur CAN-Bus standar (**ISO 15765-4**), terdapat **dua resistor terminasi 120 Ω** yang dipasang paralel di kedua ujung jaringan (umumnya satu di **ECM/ECU mesin** dan satu lagi di **BCM** atau *instrument cluster*). Secara hukum rangkaian paralel, dua resistor `120 Ω` menghasilkan nilai total **`60 Ω`**.

| Hasil Ukur Multimeter | Status Jaringan CAN-Bus | Arti Teknis & Langkah Pemeriksaan |
| :--- | :--- | :--- |
| **`~60 Ω`** (`58 – 63 Ω`) | **Normal / Sehat** | Kedua resistor terminasi `120 Ω` tersambung paralel sempurna; aman untuk scan |
| **`~120 Ω`** | **Terputus Satu Jalur** | Salah satu jalur kabel CAN putus, konektor modul lepas, atau salah satu resistor terminasi mati |
| **`0 Ω` (atau mendekati `0 Ω`)** | **Short Circuit (Korsleting)** | Jalur `CAN-H` dan `CAN-L` saling menempel/hubung singkat; **jangan colok scanner** sebelum diperbaiki |
| **`> 200 Ω` / `OL`** | **Korosi atau Putus Total** | Terjadi oksidasi parah pada pin konektor DLC, kabel putus total, atau modul utama tidak tersambung |

Dengan membiasakan verifikasi Pin 4, 5, 16 serta uji `60 Ω` pada Pin 6 dan 14, teknisi dapat langsung memisahkan antara **masalah komunikasi kabel/modul** dengan kerusakan internal komponen tanpa risiko merusak alat diagnostik.

