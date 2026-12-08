import type { IconName } from './icons';

export interface MottoPillar {
  num: string;
  motto: string;
  tone: 'blue' | 'green' | 'gold';
  icon: IconName;
  headline: string;
  description: string;
  short: string;
}

export interface WorkshopStandard {
  label: string;
  icon: IconName;
}

export const mottoPillars: readonly MottoPillar[] = [
  {
    num: '01',
    motto: 'BY DATA',
    tone: 'blue',
    icon: 'chart-line',
    headline: 'Diagnosa Berbasis Angka ECU',
    description:
      'Setiap penanganan dimulai dari pembacaan live data stream ECU (Fuel Trim, Rail Pressure, Sensor, CAN-Bus)—akurat, terukur, dan bebas tebak-tebakan.',
    short: 'Baca Live Data ECU',
  },
  {
    num: '02',
    motto: 'BY FAKTA',
    tone: 'green',
    icon: 'search',
    headline: 'Validasi Fisik & Pengukuran Nyata',
    description:
      'Setiap anomali data dibuktikan melalui pemeriksaan fisik langsung (multimeter, uji tekanan, uji vakum/back-leak) sebelum mengganti komponen.',
    short: 'Uji Fisik & Multimeter',
  },
  {
    num: '03',
    motto: 'BY RASA',
    tone: 'gold',
    icon: 'gauge',
    headline: 'Pembuktian Uji Jalan & Kenyamanan',
    description:
      'Hasil akhir divalidasi lewat road test nyata agar performa optimal, akselerasi halus, hemat BBM, dan aman dipakai pelanggan.',
    short: 'Validasi Road Test',
  },
];

export const workshopStandards: readonly WorkshopStandard[] = [
  { label: 'Standar Profesional', icon: 'check-circle' },
  { label: 'Teknisi Berkompeten', icon: 'wrench' },
  { label: 'Optimalisasi Performa', icon: 'chart-line' },
  { label: 'Hemat BBM & Ramah Lingkungan', icon: 'leaf' },
  { label: 'Aman Terpercaya', icon: 'shield' },
];

