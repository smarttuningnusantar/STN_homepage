---
title: "Referensi Nilai Normal Scanner Diesel CRDI: Toyota 2GD-FTV & Mitsubishi 4N15"
description: "Tabel referensi nilai normal Live Data scanner untuk mesin diesel Common Rail Toyota 2GD-FTV dan Mitsubishi 4N15 pada kondisi Idle, Cruise, dan WOT."
pubDate: 2026-12-05
category: "Edukasi ECU"
author: "Tim Instruktur STN"
tags: ["CRDI", "Diesel", "2GD-FTV", "4N15", "Rail Pressure"]
featured: true
---

Penanganan mesin diesel modern berteknologi **Common Rail Direct Injection (CRDI)** tidak bisa lagi disamakan dengan diesel konvensional berpompa mekanis. Tekanan bahan bakar mencapai ratusan megapascal (`MPa`) dan seluruh pengabutan, *Variable Geometry Turbo* (VGT), hingga *Exhaust Gas Recirculation* (EGR) dikendalikan secara presisi oleh ECU.

Tanpa patokan **rentang nilai normal**, membaca belasan angka di layar scanner tetap membingungkan. Artikel ini merangkum referensi data operasional dua mesin CRDI yang paling sering masuk ke bengkel jaringan **Yayasan STN**: **Toyota `2GD-FTV` 2.4L** (Innova/Fortuner) dan **Mitsubishi `4N15` 2.4L Piezo** (Pajero Sport).

## Parameter Normal saat Idle (Mesin Hangat 85–98°C)

Pastikan mesin sudah mencapai suhu kerja normal sebelum membandingkan angka *Live Data* di bawah ini:

| Parameter Scanner | Toyota `2GD-FTV` (Idle) | Mitsubishi `4N15` (Idle) | Catatan Diagnosa Bengkel |
| :--- | :--- | :--- | :--- |
| **Fuel Rail Pressure** | `25 – 40 MPa` | `20 – 35 MPa` | Tekanan terlalu rendah saat starter/idle membuat mesin sulit hidup atau *hunting* |
| **SCV Duty Cycle** | `35 – 55 %` | `30 – 50 %` | Angka menyimpang jauh sering menandakan *Suction Control Valve* macet atau filter solar kotor |
| **VGT Position** | `40 – 65 %` | `35 – 60 %` | Mengatur sudut sudu turbo; macet membuat tarikan bawah berat atau *overboost* |
| **EGR Position** | `0 – 5 %` | `0 – 10 %` | Pada idle hangat cenderung hampir tertutup; macet terbuka memicu asap hitam & loyo |
| **MAF Sensor** | `8 – 15 g/s` | `8 – 14 g/s` | MAF kotor menurunkan kalkulasi bahan bakar sehingga tenaga terasa tertahan |
| **MAP Sensor** | `28 – 38 kPa` | `28 – 40 kPa` | Memantau tekanan aktual di *intake manifold* |
| **Coolant Temp (ECT)** | `85 – 98 °C` | `85 – 98 °C` | Pastikan sensor akurat agar koreksi injeksi tidak terus berada di mode dingin |

## Rentang Kerja saat Beban Menengah (Cruise) dan Beban Penuh (WOT)

Pemeriksaan tidak cukup berhenti di posisi diam (*idle*). Keluhan tenaga hilang saat menyalip (*limp mode*) atau asap pekat hampir selalu baru terlihat saat dilakukan perekaman *road test*:

| Kondisi Beban | Parameter Kunci | Toyota `2GD-FTV` | Mitsubishi `4N15` |
| :--- | :--- | :--- | :--- |
| **Cruise (Beban Ringan–Sedang)** | Rail Pressure | `60 – 100 MPa` | `60 – 120 MPa` |
| **Cruise (Beban Ringan–Sedang)** | MAF Sensor | `20 – 40 g/s` | `20 – 45 g/s` |
| **Cruise (Beban Ringan–Sedang)** | EGR Valve | `10 – 40 %` | `10 – 45 %` |
| **WOT (Gas Penuh)** | Rail Pressure | `140 – 180 MPa` | `140 – 200 MPa` |
| **WOT (Gas Penuh)** | MAF Sensor | `60 – 100 g/s` | `60 – 105 g/s` |
| **WOT (Gas Penuh)** | EGR Valve | `0 %` (tertutup penuh) | `0 %` (tertutup penuh) |
| **WOT (Gas Penuh)** | VGT Position | `75 – 95 %` | `75 – 95 %` |

> **Catatan:** Pada Toyota `2GD-FTV`, tekanan *boost* aktual di beban penuh (*WOT*) umumnya berada di kisaran `210 – 260 kPa` (absolut), sedangkan sistem injektor *Piezo* pada `4N15` mampu beroperasi hingga `200 MPa`.

## Pola Analisa Cepat Kasus Umum Diesel CRDI

- **Tenaga loyo + Rail Pressure gagal mengejar target saat digas (`< 100 MPa` di beban berat):** Prioritaskan pemeriksaan filter bahan bakar, saluran isap tangki, kondisi *SCV*, serta uji kebocoran balik (*return flow*) injektor sebelum mengganti *supply pump*.
- **Asap hitam pekat + tarikan bawah berat:** Bandingkan **EGR Position** (apakah tetap terbuka di `WOT` atau macet terbuka saat *idle*) serta pastikan nilai **MAF** dan **Boost/MAP** naik seimbang saat turbo mulai bekerja.
- **Limp mode tiba-tiba saat akselerasi:** Rekam grafik **Target vs Actual Rail Pressure** dan **VGT/Boost Pressure** secara bersamaan untuk melihat apakah sistem membatasi tenaga karena *underboost*, *overboost*, atau selisih tekanan rel bahan bakar yang melewati batas aman ECU.

Pemahaman korelasi antar-parameter CRDI inilah yang menjadi salah satu materi inti pada **Modul 01 (Sistem Manajemen Mesin EFI & CRDI)** dan **Modul 05 (Diagnosa Presisi via Data Stream ECU)** dalam program pelatihan [Master Teknisi Digital 6 Bulan](/program).

