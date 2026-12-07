export interface AnggotaItem {
  rowNumber?: number;
  nama: string;
  pemilik: string;
  alamat: string;
  kontak: string;
  maps?: string;
  lat?: number;
  lng?: number;
}

export function parseCSV(text: string): string[][] {
  if (!text) return [];
  const clean = text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"') {
        if (clean[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && clean[i + 1] === '\n') i++;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

function inIndoRange(val: number, kind: 'lat' | 'lng'): boolean {
  if (!Number.isFinite(val) || val === 0) return false;
  return kind === 'lat' ? val >= -11.5 && val <= 6.5 : val >= 94.5 && val <= 141.5;
}

/**
 * Normalisasi koordinat Indonesia termasuk pemulihan angka yang rusak oleh pemisah ribuan lokal
 * Google Sheets (mis. "-67.561" -> -6.7561, "1.084.936" -> 108.4936).
 */
export function normalizeIndoCoord(raw: unknown, kind: 'lat' | 'lng'): number | undefined {
  const s = String(raw ?? '').trim();
  if (!s) return undefined;

  // Format desimal normal dengan 1 pemisah titik atau koma
  if (/^-?\d+(?:[.,]\d+)?$/.test(s)) {
    const n = Number(s.replace(',', '.'));
    if (inIndoRange(n, kind)) return n;
  }

  // Pemulihan angka yang berubah akibat pemisah ribuan (titik/koma berulang)
  if (/^-?[\d.,]+$/.test(s)) {
    const digitsOnly = s.replace(/[.,]/g, '');
    let candidate = Number(digitsOnly);
    if (!Number.isFinite(candidate) || candidate === 0) return undefined;
    for (let step = 0; step < 8; step++) {
      if (inIndoRange(candidate, kind)) {
        return Number(candidate.toFixed(6));
      }
      candidate /= 10;
    }
  }

  return undefined;
}

export function extractCoords(
  mapsVal: string,
  latVal: string,
  lngVal: string
): { lat?: number; lng?: number } {
  const validGlobal = (lat: number, lng: number) =>
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180 &&
    !(lat === 0 && lng === 0);

  const m = String(mapsVal ?? '').trim();
  if (m) {
    const patterns = [
      /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/,
      /[?&](?:q|ll|destination|query)=(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/,
      /@(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/,
      /^\s*(-?\d+(?:[.,]\d+)?)\s*[,;\s]\s*(-?\d+(?:[.,]\d+)?)\s*$/,
    ];
    for (const re of patterns) {
      const match = m.match(re);
      if (match) {
        const lat = Number(match[1].replace(',', '.'));
        const lng = Number(match[2].replace(',', '.'));
        if (validGlobal(lat, lng)) return { lat, lng };
      }
    }
  }

  const lat = normalizeIndoCoord(latVal, 'lat');
  const lng = normalizeIndoCoord(lngVal, 'lng');
  if (lat !== undefined && lng !== undefined) return { lat, lng };
  return {};
}

export function parseSheetCSV(text: string): AnggotaItem[] {
  const rows = parseCSV(text);
  if (rows.length < 2) return [];

  const alias: Record<string, string> = {
    nama: 'nama',
    bengkel: 'nama',
    'nama bengkel': 'nama',
    pemilik: 'pemilik',
    'nama pemilik': 'pemilik',
    alamat: 'alamat',
    kontak: 'kontak',
    wa: 'kontak',
    hp: 'kontak',
    telepon: 'kontak',
    'no hp': 'kontak',
    'no. hp': 'kontak',
    'nomor hp': 'kontak',
    'no wa': 'kontak',
    'no. wa': 'kontak',
    whatsapp: 'kontak',
    telp: 'kontak',
    'no telp': 'kontak',
    'hp bengkel': 'kontak',
    'no hp bengkel': 'kontak',
    maps: 'maps',
    'google maps': 'maps',
    'link maps': 'maps',
    koordinat: 'maps',
    lat: 'lat',
    latitude: 'lat',
    lng: 'lng',
    lon: 'lng',
    longitude: 'lng',
  };

  const col: Record<string, number> = {};
  rows[0].forEach((h, idx) => {
    const key = alias[String(h || '').trim().toLowerCase()];
    if (key && !(key in col)) col[key] = idx;
  });
  if (!('nama' in col)) return [];

  const cell = (r: string[], k: string) =>
    k in col && r[col[k]] != null ? String(r[col[k]]).trim() : '';

  const out: AnggotaItem[] = [];
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const pemilik = cell(r, 'pemilik');
    const nama = cell(r, 'nama') || pemilik;
    if (!nama) continue;
    const mapsRaw = cell(r, 'maps');
    const coords = extractCoords(mapsRaw, cell(r, 'lat'), cell(r, 'lng'));
    out.push({
      rowNumber: i + 1,
      nama,
      pemilik,
      alamat: cell(r, 'alamat'),
      kontak: cell(r, 'kontak'),
      ...(mapsRaw ? { maps: mapsRaw } : {}),
      ...coords,
    });
  }
  return out;
}

export function formatWaHref(kontak?: string): string | null {
  const digits = String(kontak || '').replace(/\D/g, '');
  if (!digits) return null;
  let intl = digits;
  if (intl.startsWith('0')) intl = '62' + intl.slice(1);
  if (!intl.startsWith('62')) intl = '62' + intl;
  return `https://wa.me/${intl}`;
}
