/**
 * Google Apps Script Bridge — Editor Peta Yayasan Smart Tuning Nusantara (STN)
 * Pasang di Google Sheets: Extensions -> Apps Script -> tempel kode ini -> Deploy as Web app.
 */

// GANTI PIN INI dengan PIN rahasia milik Anda sebelum Deploy!
const ADMIN_PIN = 'STN2026ADMIN';
const TARGET_GID = 1100597938;

function getTargetSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const byGid = ss.getSheets().find((s) => s.getSheetId() === TARGET_GID);
  return byGid || ss.getSheets()[0];
}

function jsonOut_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return jsonOut_({ ok: true, service: 'STN Map Editor Bridge', gid: TARGET_GID });
}

function doPost(e) {
  let lock = null;
  try {
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const data = JSON.parse(raw);

    if (String(data.pin || '').trim() !== ADMIN_PIN) {
      return jsonOut_({ ok: false, error: 'PIN Admin salah.' });
    }

    const lat = Number(data.lat);
    const lng = Number(data.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || lat === 0 || lng === 0) {
      return jsonOut_({ ok: false, error: 'Koordinat tidak valid.' });
    }

    lock = LockService.getScriptLock();
    if (!lock.tryLock(12000)) {
      return jsonOut_({ ok: false, error: 'Sheet sedang sibuk, silakan coba simpan lagi.' });
    }

    const sheet = getTargetSheet_();
    const lastRow = sheet.getLastRow();
    const lastCol = sheet.getLastColumn();
    if (lastRow < 2) {
      return jsonOut_({ ok: false, error: 'Sheet kosong.' });
    }

    const headers = sheet
      .getRange(1, 1, 1, lastCol)
      .getValues()[0]
      .map((h) => String(h || '').trim().toLowerCase());

    const colName = headers.findIndex((h) => ['bengkel', 'nama', 'nama bengkel'].includes(h)) + 1;
    const colPemilik = headers.findIndex((h) => ['pemilik', 'nama pemilik'].includes(h)) + 1;
    const colMaps = headers.findIndex((h) => ['maps', 'google maps', 'link maps', 'koordinat'].includes(h)) + 1;
    const colLat = headers.findIndex((h) => ['lat', 'latitude'].includes(h)) + 1;
    const colLng = headers.findIndex((h) => ['lng', 'lon', 'longitude'].includes(h)) + 1;

    if (!colMaps && (!colLat || !colLng)) {
      return jsonOut_({ ok: false, error: 'Kolom maps / lat / lng tidak ditemukan.' });
    }

    const norm = (s) => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
    let targetRow = Number(data.rowNumber) || 0;
    const reqName = norm(data.bengkel);
    const reqPemilik = norm(data.pemilik);
    const allValues = sheet.getRange(1, 1, lastRow, lastCol).getValues();

    const rowMatches = (rIdx, strictPemilik) => {
      if (rIdx < 2 || rIdx > lastRow) return false;
      const row = allValues[rIdx - 1];
      const n1 = colName ? norm(row[colName - 1]) : '';
      const n2 = colPemilik ? norm(row[colPemilik - 1]) : '';
      if (!reqName) return false;
      const nameMatched = n1 === reqName || n2 === reqName;
      if (!nameMatched) return false;
      if (strictPemilik && reqPemilik && colPemilik) {
        return n2 === reqPemilik;
      }
      return true;
    };

    const findRow = (strictPemilik) => {
      if (rowMatches(targetRow, strictPemilik)) return targetRow;
      for (let r = 2; r <= lastRow; r++) {
        if (rowMatches(r, strictPemilik)) return r;
      }
      return 0;
    };

    targetRow = (reqPemilik ? findRow(true) : 0) || findRow(false);

    if (!targetRow) {
      return jsonOut_({ ok: false, error: 'Baris bengkel tidak ditemukan di Sheet.' });
    }

    const latStr = lat.toFixed(6);
    const lngStr = lng.toFixed(6);
    const mapsStr = latStr + ', ' + lngStr;

    if (colMaps && colLat === colMaps + 1 && colLng === colMaps + 2) {
      const range = sheet.getRange(targetRow, colMaps, 1, 3);
      range.setNumberFormat('@');
      range.setValues([[mapsStr, latStr, lngStr]]);
    } else {
      if (colMaps) {
        const c = sheet.getRange(targetRow, colMaps);
        c.setNumberFormat('@');
        c.setValue(mapsStr);
      }
      if (colLat) {
        const c = sheet.getRange(targetRow, colLat);
        c.setNumberFormat('@');
        c.setValue(latStr);
      }
      if (colLng) {
        const c = sheet.getRange(targetRow, colLng);
        c.setNumberFormat('@');
        c.setValue(lngStr);
      }
    }

    SpreadsheetApp.flush();

    return jsonOut_({
      ok: true,
      row: targetRow,
      bengkel: data.bengkel,
      maps: mapsStr,
    });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err) });
  } finally {
    if (lock && lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

/**
 * Menu tambahan di Google Sheets untuk mengonversi link pendek WA (maps.app.goo.gl)
 * di kolom `maps` menjadi koordinat presisi 6 desimal secara massal.
 */
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('STN Tools')
    .addItem('Konversi Link Pendek Maps ke Koordinat', 'konversiLinkPendekMaps')
    .addToUi();
}

function konversiLinkPendekMaps() {
  const sheet = getTargetSheet_();
  const lastRow = sheet.getLastRow();
  const lastCol = sheet.getLastColumn();
  const headers = sheet
    .getRange(1, 1, 1, lastCol)
    .getValues()[0]
    .map((h) => String(h || '').trim().toLowerCase());
  const colMaps = headers.findIndex((h) => ['maps', 'google maps', 'link maps', 'koordinat'].includes(h)) + 1;
  if (!colMaps || lastRow < 2) return;

  let updated = 0;
  for (let r = 2; r <= lastRow; r++) {
    const cell = sheet.getRange(r, colMaps);
    const val = String(cell.getValue() || '').trim();
    if (!/maps\.app\.goo\.gl|goo\.gl\/maps/i.test(val)) continue;

    try {
      const resp = UrlFetchApp.fetch(val, { followRedirects: true, muteHttpExceptions: true });
      const html = resp.getContentText();
      const match =
        html.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/) ||
        html.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/) ||
        html.match(/[?&](?:q|ll)=(-?\d+\.\d+),(-?\d+\.\d+)/);
      if (match) {
        const coords = Number(match[1]).toFixed(6) + ', ' + Number(match[2]).toFixed(6);
        cell.setNumberFormat('@');
        cell.setValue(coords);
        updated++;
      }
    } catch (_) {}
  }
  SpreadsheetApp.getUi().alert('Selesai. ' + updated + ' link pendek berhasil dikonversi ke koordinat.');
}

