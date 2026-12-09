export const site = {
  name: 'Yayasan Smart Tuning Nusantara',
  shortName: 'Smart Tuning Nusantara',
  acronym: 'STN',
  subtitle: 'Pusat Vokasi Otomotif Digital',
  description:
    'Pusat pelatihan vokasi otomotif non-formal nirlaba berbasis analisis Data Stream ECU. Yayasan STN terdaftar resmi di Kemenkumham RI.',
  tagline: '"Mari Bersama Memajukan Dunia Otomotif Indonesia."',
  url: 'https://www.smarttuningnusantara.or.id',
  domain: 'www.smarttuningnusantara.or.id',
  logo: '/images/logo-stn.webp',
  ogImage: '/images/og-stn-banner.jpg',
  googleSiteVerification: 'b20axJulQkwmP8K0hr4BL89TQLWanItgWGJ4RzwvazM',
  gaMeasurementId: 'G-3RVYRBXER5' as string,
  cloudflareBeaconToken: '' as string,
  sameAs: [] as string[],
  legalitas: {
    skKemenkumham: 'No. AHU-0012927.AH.01.04.Tahun 2025',
    aktaNotaris: 'No. 01, Tanggal 04 Juli 2025',
    notaris: 'Notaris Qisthi Fauziyyah Sugianto, S.H., M.Kn.',
    npwp: '1000.0000.0393.3201',
  },
  sekretariat:
    'Perumahan Grand Duta Blok D Nomor 12 RT. 000 RW. 000, Kel. Kemantren, Kec. Sumber, Kab. Cirebon, Jawa Barat',
  kontak: {
    email: 'admin@smarttuningnusantara.or.id',
    whatsapp: [
      {
        label: '+62 822-9943-4398',
        href: 'https://wa.me/6282299434398',
        number: '6282299434398',
      },
      {
        label: '+62 821-2455-2687',
        href: 'https://wa.me/6282124552687',
        number: '6282124552687',
      },
      {
        label: '+62 852-1567-6765',
        href: 'https://wa.me/6285215676765',
        number: '6285215676765',
      },
      {
        label: '+62 822-4020-1933',
        href: 'https://wa.me/6282240201933',
        number: '6282240201933',
      },
    ],
  },
  /**
   * Tautan CSV publik Google Sheets (File -> Share -> Publish to web -> CSV).
   */
  anggotaSheetCsvUrl:
    'https://docs.google.com/spreadsheets/d/e/2PACX-1vQI_DN4_3mqbVpGrms6LA0MYj4aRX-xz69QK1QE0fDRJDQKGvLGZOOu_CNfwbPXgNjRX2pbRogFGIu5/pub?gid=1100597938&single=true&output=csv',
  nav: [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang', href: '/tentang' },
    { label: 'Program', href: '/program' },
    { label: 'Artikel', href: '/artikel' },
    { label: 'Kalkulator Bengkel', href: '/alat-bantu' },
    { label: 'Anggota', href: '/anggota' },
    { label: 'Kontak', href: '/kontak' },
  ],
} as const;

export function buildWhatsAppUrl(message: string, index: number = 0): string {
  const target = site.kontak.whatsapp[index] ?? site.kontak.whatsapp[0];
  return `${target.href}?text=${encodeURIComponent(message)}`;
}

export const categoryClassMap: Record<string, string> = {
  'Edukasi ECU': 'cat-ecu',
  'Studi Kasus Diagnosa': 'cat-kasus',
  'Berita Yayasan': 'cat-berita',
};

export function getCategoryClass(category: string): string {
  return categoryClassMap[category] ?? 'cat-ecu';
}


