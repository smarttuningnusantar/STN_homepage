---
title: "Diagnosa DTC P0420 (Catalyst System Efficiency Below Threshold): Jangan Langsung Ganti Knalpot!"
description: "Langkah membuktikan kode DTC P0420 sebelum mengganti Catalytic Converter: analisis grafik O2 Sensor B1S1 vs B1S2, kebocoran knalpot, dan emisi gas buang."
pubDate: 2026-12-06
category: "Edukasi ECU"
author: "Tim Redaksi STN"
tags: ["DTC P0420", "O2 Sensor", "Catalytic Converter", "Emisi"]
featured: false
draft: false
---

Kode **DTC P0420 (*Catalyst System Efficiency Below Threshold Bank 1*)** merupakan salah satu kode paling mahal jika disalahartikan. Harga *Catalytic Converter* asli tidak murah, namun di lapangan tidak sedikit kasus P0420 muncul akibat **kebocoran pipa knalpot**, **O2 sensor lambat membaca**, atau **campuran pembakaran terlalu boros (*rich*)** yang membebani katalis.

Sebelum menyarankan penggantian *Catalytic Converter* kepada pemilik mobil, ikuti prosedur pembuktian berbasis data berikut.

## Cara Kerja ECU Memutuskan DTC P0420

Pada mobil standar emisi OBD-II terdapat dua sensor oksigen di jalur knalpot (per *bank*):

- **Sensor O2 Depan (B1S1 / Upstream):** mengukur sisa oksigen sebelum *Catalytic Converter* untuk mengatur koreksi campuran bahan bakar (Fuel Trim).
- **Sensor O2 Belakang (B1S2 / Downstream):** memantau kondisi gas buang **sesudah** melewati katalis untuk menilai apakah katalis masih mampu menyimpan dan mengolah oksigen dengan baik.

Dalam kondisi mesin hangat (`ECT > 80°C`) saat stasioner/jelajah konstan:

- **B1S1 sehat:** grafik tegangan naik-turun cepat secara periodik antara **`0,1V` hingga `0,9V`** (1–2 ayunan per detik).
- **B1S2 sehat (katalis bekerja baik):** grafik tegangan cenderung **tenang/datar di kisaran `0,60V – 0,75V`** dan jarang berayun tajam.

ECU mengeluarkan kode P0420 ketika bentuk gelombang **B1S2 mulai ikut naik-turun cepat meniru pola B1S1**.

## 4 Penyebab P0420 yang Harus Dicek Sebelum Memvonis Katalis

### 1. Kebocoran Knalpot Sebelum atau Sekitar B1S2
Retakan las di *flexible exhaust*, paking sambungan knalpot renggang, atau lubang karat kecil sebelum sensor belakang memungkinkan udara luar tersedot masuk (*pulse scavenging*). Udara segar membuat sensor B1S2 mengira oksigen melonjak dan memicu grafik berfluktuasi seperti katalis rusak.

### 2. Kebocoran Pembakaran Kaya (*Rich*) atau Misfire
Jika mesin sempat mengalami P0172 (*System Too Rich*), injektor bocor, konsumsi oli ikut terbakar (*asap knalpot*), atau pemakaian BBM beroktan/kualitas buruk, permukaan sarang lebah katalis bisa tertutup jelaga atau meleleh. Pastikan **STFT + LTFT** berada dalam batas sehat (±5% s/d ±10%) melalui simulasi Tab 6 (**Lambda & AFR**) di [Kalkulator Bengkel STN](/alat-bantu/#afr).

### 3. O2 Sensor B1S1 atau B1S2 Sudah Lelah (*Lazy Sensor*)
Sensor oksigen yang mulai tua responnya melambat. Bila grafik B1S1 tertahan atau terlalu lambat menyeberang `0,45V`, algoritma monitor katalis ECU bisa salah menghitung efisiensi. Periksa juga hambatan *heater* O2 sensor menggunakan Tab 1 (**Ohm & Daya**) di [Kalkulator Bengkel](/alat-bantu/#ohm) (umumnya `11,0 – 16,0 Ohm` pada suhu 20°C).

### 4. Pengujian Menggunakan 4-Gas Analyzer & Infrared Thermometer
Untuk kepastian mekanikal ganda (*By Data & By Fakta*):

- **Uji Suhu Katalis:** pada kondisi katalis aktif, suhu pipa keluar (*outlet*) harus sedikit lebih tinggi (`+20°C hingga +60°C`) dibanding pipa masuk (*inlet*) akibat reaksi oksidasi kimia di dalam katalis. Jika inlet lebih panas daripada outlet, reaksi katalitik sudah tidak berjalan.
- **Uji Emisi Gas Buang:** periksa nilai `CO`, `HC`, `CO₂`, `O₂`, dan `λ` sesuai acuan pada panel **Panduan Analisis Gas Buang Emisi** di [Tab 6 Kalkulator Bengkel](/alat-bantu/#afr).

## Penutup

Memeriksa kebocoran knalpot, kestabilan Fuel Trim, suhu *inlet–outlet*, serta membandingkan rekaman grafik **O2 B1S1 vs B1S2** menghindarkan bengkel dari salah vonis suku cadang mahal.

Butuh pendampingan kasus knalpot, emisi, dan manajemen mesin EFI/GDI? Pelajari silabus lengkap [Program Master Teknisi Digital 6 Bulan](/program) atau kunjungi [jaringan bengkel anggota resmi STN](/anggota).

