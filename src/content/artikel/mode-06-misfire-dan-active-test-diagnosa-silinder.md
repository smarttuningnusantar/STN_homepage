---
title: "Mode $06 Misfire & Active Test: Deteksi Silinder Bermasalah Tanpa Bongkar Mesin"
description: "Cara membaca Misfire Count pada OBD-II Mode $06 sebelum Check Engine menyala dan metode Active Test Power Balance untuk memastikan silinder yang mati."
pubDate: 2026-12-03
category: "Studi Kasus Diagnosa"
author: "Forum Teknisi STN"
tags: ["Mode 06", "Misfire", "Active Test", "Power Balance"]
featured: true
---

Pernah menemui mesin mobil bergetar halus saat *idle* atau akselerasi terasa kurang responsif, namun saat dipindai tidak ada satu pun kode kerusakan (*DTC*) dan lampu *Check Engine* tetap padam? Kondisi seperti ini sering membuat teknisi ragu mengambil keputusan.

Di **Forum Teknisi STN**, dua fitur scanner yang menjadi andalan untuk menuntaskan kasus tersebut tanpa membongkar mesin secara acak adalah **OBD-II Mode $06** dan **Active Test (*Bi-Directional Control*)**.

## Bagian 1: Membaca Data Mentah Lewat OBD-II Mode $06

Berbeda dari Mode `01` (*live data* umum) atau Mode `03` (*DTC aktif*), **Mode $06 (*On-Board Monitoring Test Results*, standar SAE J1979)** menampilkan **data mentah penghitungan internal ECU** sebelum batas kesalahan resmi terpenuhi untuk menyalakan lampu *Check Engine* (MIL).

### Memantau Misfire Count Sebelum Terlambat

Pada pengujian *misfire*, ECU menghitung kejadian kegagalan pembakaran per 1.000 putaran mesin untuk masing-masing silinder:

- Jika batas aman pabrikan misalnya ditetapkan `< 200` kejadian, sementara di Mode $06 silinder nomor 3 sudah mencatat **`243` kejadian** atau status *Pending Code* `P0303`, ECU sebenarnya sudah mengetahui adanya gangguan pembakaran meskipun lampu indikator belum menyala.
- **Pembedaan cepat:**
  - `P0300` (*Random/Multiple Cylinder Misfire*): gangguan merata pada banyak silinder—umumnya mengarah ke suplai bahan bakar, tekanan pompa lemah, *vacuum leak* besar, atau kualitas pengapian massal.
  - `P0301 – P0304` (*Specific Cylinder Misfire*): terpusat pada satu silinder—mengerucut ke busi, koil pengapian, injektor, atau kompresi pada silinder tersebut saja.

Setelah perbaikan dilakukan (misalnya mengganti busi atau koil yang melemah), angka *Misfire Count* di Mode $06 dapat langsung dipantau turun mendekati `0` sebagai bukti objektif bahwa masalah benar-benar tuntas.

## Bagian 2: Active Test (*Bi-Directional Control*)

Jika Mode $06 membantu menemukan *gejala dini*, **Active Test (*Service $08*, standar ISO 15031-5)** memungkinkan scanner **mengirim perintah langsung ke ECU** untuk mengaktifkan atau mematikan aktuator tertentu secara terkendali.

### Uji Power Balance (Injector Cut-Off)

Saat mesin *idle* stasioner dan stabil (misal `750 RPM`), teknisi dapat mematikan suplai injektor satu silinder per satu silinder lewat menu scanner:

| Respons Putaran Mesin (RPM) | Kesimpulan Teknis |
| :--- | :--- |
| **RPM langsung turun (`50 – 80 RPM`) & mesin makin bergetar** | Silinder tersebut sebelumnya **bekerja normal** dan berkontribusi pada tenaga mesin |
| **RPM tetap / nyaris tidak berubah** | Silinder tersebut **sudah mati atau lemah duluan** (cek koil, busi, injektor seret, atau kompresi silinder) |

Metode *Power Balance* ini jauh lebih aman dan bersih dibanding mencabut soket injektor atau koil secara manual saat mesin hidup yang berisiko memicu lonjakan tegangan balik (*back-EMF*) atau mematahkan pengunci soket plastik yang sudah getas.

### Aktuator Lain yang Bisa Diverifikasi via Active Test

Selain uji keseimbangan silinder, beberapa perintah *Active Test* yang sangat membantu diagnosa harian di bengkel antara lain:

- **Fuel Pump Relay ON/OFF:** Memastikan pompa bensin dan jalur relai bekerja tanpa membuka jok atau tangki lebih dulu.
- **Cooling Fan Low/High Speed:** Memverifikasi kecepatan kipas radiator tahap 1 dan 2 bekerja normal.
- **A/C Compressor Clutch:** Menguji keterlibatan kopling magnet kompresor dan relai AC.
- **OCV VVT-i Solenoid:** Mengaktifkan katup kontrol oli *variable valve timing* sambil memantau perubahan putaran/kestabilan mesin.
- **Idle-Up & EGR Valve Test:** Memerintahkan target idle naik (misal `700 → 1.000 RPM`) atau membuka katup EGR sambil memantau respon **MAP Sensor** di *live data* (bila katup diperintahkan terbuka namun nilai MAP tidak berubah, katup EGR patut dicurigai macet).

## Tiga Aturan Keselamatan Wajib Sebelum Active Test

1. Pastikan mesin dalam kondisi **idle stabil pada suhu kerja** dan posisi transmisi aman (**P/N** dengan rem parkir aktif).
2. **Jangan mengaktifkan uji pemutusan injektor atau aktuator terlalu lama** (batasi maksimal sekitar **10 detik** per pengujian agar konverter katalitik dan komponen terkait tetap aman).
3. **Segera hentikan pengujian** jika terdengar suara mekanis abnormal atau mesin bergetar ekstrem hendak mati.

