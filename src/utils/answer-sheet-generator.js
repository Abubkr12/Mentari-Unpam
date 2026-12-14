/**
 * Mentari Mod Modern Edition - Generator Kop Lembar Jawaban Kosong UNPAM Siap Cetak
 * Menggunakan template resmi UNPAM (Bergaris & Polos) dengan identitas otomatis terisi,
 * sementara area menulis tetap kosong untuk tulisan tangan mahasiswa.
 */

import { escapeHtml } from './course-parser.js';
import { UNPAM_LOGO_DATA_URI } from './unpam-logo-data.js';

function renderHeaderBlock(variant, data) {
  const nama = escapeHtml(data.studentName || '');
  const nim = escapeHtml(data.studentNim || '');
  const semester = escapeHtml(data.semesterLabel || '');
  const kelas = escapeHtml(data.kelas || '');
  const prodi = escapeHtml(data.prodi || '');
  const matkul = escapeHtml(data.courseTitle || '');
  const dosen = escapeHtml(data.lecturer || '');
  const semesterKelas = [semester, kelas].filter(Boolean).join(' / ');

  const leftRows = variant === 'plain'
    ? `
      <tr><td class="lbl">Nama Mahasiswa</td><td class="sep">:</td><td class="val">${nama}</td></tr>
      <tr><td class="lbl">Nomor Induk Mahasiswa</td><td class="sep">:</td><td class="val">${nim}</td></tr>
      <tr><td class="lbl">Semester</td><td class="sep">:</td><td class="val">${semester}</td></tr>
      <tr><td class="lbl">Program Studi</td><td class="sep">:</td><td class="val val-prodi">${prodi}</td></tr>
    `
    : `
      <tr><td class="lbl">Nama Mahasiswa</td><td class="sep">:</td><td class="val">${nama}</td></tr>
      <tr><td class="lbl">Nomor Induk Mahasiswa</td><td class="sep">:</td><td class="val">${nim}</td></tr>
      <tr><td class="lbl">Semester / Kelas</td><td class="sep">:</td><td class="val">${semesterKelas}</td></tr>
      <tr><td class="lbl">Program Studi</td><td class="sep">:</td><td class="val val-prodi">${prodi}</td></tr>
    `;

  const rightRows = variant === 'plain'
    ? `
      <tr><td class="lbl">Mata Kuliah</td><td class="sep">:</td><td class="val">${matkul}</td></tr>
      <tr><td class="lbl">Nama Dosen</td><td class="sep">:</td><td class="val">${dosen}</td></tr>
      <tr><td class="lbl">Kelas</td><td class="sep">:</td><td class="val">${kelas}</td></tr>
      <tr><td class="lbl">Nilai</td><td class="sep">:</td><td class="val"></td></tr>
    `
    : `
      <tr><td class="lbl">Mata Kuliah</td><td class="sep">:</td><td class="val">${matkul}</td></tr>
      <tr><td class="lbl">Nama Dosen</td><td class="sep">:</td><td class="val">${dosen}</td></tr>
      <tr><td class="lbl">Nilai</td><td class="sep">:</td><td class="val"></td></tr>
      <tr><td class="lbl">&nbsp;</td><td class="sep"></td><td class="val"></td></tr>
    `;

  return `
    <header class="kop">
      <img class="kop-logo" src="${UNPAM_LOGO_DATA_URI}" alt="Logo Universitas Pamulang" />
      <div class="kop-text">
        <div class="kop-yayasan">YAYASAN SASMITA JAYA</div>
        <div class="kop-univ">UNIVERSITAS PAMULANG</div>
        <div class="kop-addr">Jln. Surya Kencana No.1 Pamulang Barat, Pamulang, Tangerang Selatan - Banten, Kode Pos 15417</div>
        <div class="kop-addr">Telp/Fax. (021) 741 2566, Website: www.unpam.ac.id</div>
      </div>
    </header>
    <hr class="kop-divider" />
    <section class="meta-box">
      <table class="meta-table">
        <tbody>
          <tr>
            <td class="meta-col">
              <table class="inner-table">${leftRows}</table>
            </td>
            <td class="meta-col">
              <table class="inner-table">${rightRows}</table>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
    <div class="sheet-title">LEMBAR JAWABAN</div>
  `;
}

function renderRuledLines(count) {
  const rows = [];
  for (let i = 0; i < count; i++) {
    rows.push('<div class="ruled-row"><span class="ruled-margin"></span><span class="ruled-body"></span></div>');
  }
  return `<div class="ruled-area">${rows.join('')}</div>`;
}

function renderSheetsHtml(variant, pageCount, data) {
  const totalPages = Math.min(4, Math.max(1, parseInt(pageCount, 10) || 2));
  const pages = [];
  for (let p = 1; p <= totalPages; p++) {
    const isFirst = p === 1;
    const lineCount = isFirst ? 28 : 36;
    const bodyHtml = variant === 'plain'
      ? '<div class="plain-area"></div>'
      : renderRuledLines(lineCount);
    pages.push(`
      <article class="a4-sheet ${isFirst ? 'is-first' : 'is-cont'}">
        ${isFirst ? renderHeaderBlock(variant, data) : ''}
        ${bodyHtml}
      </article>
    `);
  }
  return pages.join('');
}

function safeJsonForScript(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

/**
 * Bangun dokumen HTML lengkap (A4 siap cetak) Lembar Jawaban kosong UNPAM.
 */
export function buildAnswerSheetHtml(options = {}) {
  const variant = options.variant === 'plain' ? 'plain' : 'lined';
  const pageCount = Math.min(4, Math.max(1, parseInt(options.pageCount, 10) || 2));
  const prodiVal = escapeHtml(options.prodi || '');
  const courseTitle = escapeHtml(options.courseTitle || 'Mata Kuliah');

  const data = {
    studentName: options.studentName || '',
    studentNim: options.studentNim || '',
    semesterLabel: options.semesterLabel || '',
    kelas: options.kelas || '',
    prodi: options.prodi || '',
    courseTitle: options.courseTitle || '',
    lecturer: options.lecturer || ''
  };

  return `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>Lembar Jawaban UNPAM - ${courseTitle}</title>
  <style>
    @page { size: A4 portrait; margin: 10mm 12mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Times New Roman', Georgia, serif;
      background: #e2e8f0;
      color: #0f172a;
      padding: 68px 16px 32px;
    }
    .toolbar {
      position: fixed;
      top: 0; left: 0; right: 0;
      height: 56px;
      background: #0f172a;
      color: #f8fafc;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 20px;
      gap: 12px;
      z-index: 100;
      box-shadow: 0 4px 14px rgba(15, 23, 42, 0.25);
    }
    .tb-left, .tb-right {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .tb-title {
      font-size: 13px;
      font-weight: 700;
      color: #fbbf24;
      white-space: nowrap;
    }
    .tb-label {
      font-size: 12px;
      color: #cbd5e1;
      white-space: nowrap;
    }
    .tb-input {
      background: #1e293b;
      border: 1px solid #475569;
      color: #ffffff;
      border-radius: 6px;
      padding: 6px 10px;
      font-size: 12px;
      width: 200px;
    }
    .tb-select {
      background: #1e293b;
      border: 1px solid #475569;
      color: #ffffff;
      border-radius: 6px;
      padding: 6px 10px;
      font-size: 12px;
      cursor: pointer;
    }
    .tb-btn {
      background: #1e293b;
      color: #f8fafc;
      border: 1px solid #475569;
      border-radius: 7px;
      padding: 7px 14px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
    }
    .tb-btn.primary {
      background: #f59e0b;
      border-color: #f59e0b;
      color: #0f172a;
      font-weight: 700;
    }
    .sheets-root {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
    }
    .a4-sheet {
      width: 210mm;
      min-height: 297mm;
      background: #ffffff;
      padding: 10mm 12mm;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.16);
      display: flex;
      flex-direction: column;
    }
    .kop {
      display: flex;
      align-items: center;
      gap: 14px;
      padding-bottom: 6px;
    }
    .kop-logo {
      width: 62px;
      height: 62px;
      object-fit: contain;
      flex-shrink: 0;
    }
    .kop-text {
      flex: 1;
      text-align: center;
      padding-right: 40px;
    }
    .kop-yayasan {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 13pt;
      font-weight: 700;
      letter-spacing: 0.4px;
    }
    .kop-univ {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 17pt;
      font-weight: 800;
      letter-spacing: 0.6px;
      margin: 1px 0;
    }
    .kop-addr {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 8.5pt;
      line-height: 1.3;
    }
    .kop-divider {
      border: none;
      border-top: 2px solid #000000;
      margin: 4px 0 8px;
    }
    .meta-box {
      border: 1.2px solid #000000;
      padding: 6px 10px;
    }
    .meta-table {
      width: 100%;
      border-collapse: collapse;
    }
    .meta-col {
      width: 50%;
      vertical-align: top;
      padding-right: 8px;
    }
    .inner-table {
      width: 100%;
      border-collapse: collapse;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 9.5pt;
    }
    .inner-table td {
      padding: 3px 2px;
      vertical-align: top;
    }
    .inner-table td.lbl {
      width: 148px;
      font-weight: 600;
      white-space: nowrap;
    }
    .inner-table td.sep {
      width: 10px;
      text-align: center;
    }
    .inner-table td.val {
      border-bottom: 1px dotted #475569;
      min-height: 16px;
      font-weight: 600;
    }
    .sheet-title {
      text-align: center;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 12pt;
      font-weight: 700;
      letter-spacing: 0.8px;
      margin: 10px 0 8px;
    }
    .ruled-area {
      flex: 1;
      border-top: 1px solid #334155;
      border-left: 1px solid #334155;
      border-right: 1px solid #334155;
      display: flex;
      flex-direction: column;
    }
    .ruled-row {
      flex: 1;
      min-height: 7.4mm;
      border-bottom: 1px solid #64748b;
      display: flex;
    }
    .ruled-margin {
      width: 14mm;
      border-right: 1px solid #475569;
      flex-shrink: 0;
    }
    .ruled-body {
      flex: 1;
    }
    .plain-area {
      flex: 1;
      border-top: 1.2px solid #000000;
    }
    @media print {
      body { background: #ffffff; padding: 0; }
      .no-print { display: none !important; }
      .sheets-root { gap: 0; }
      .a4-sheet {
        width: auto;
        min-height: 277mm;
        padding: 0;
        box-shadow: none;
        page-break-after: always;
      }
      .a4-sheet:last-child { page-break-after: auto; }
    }
  </style>
</head>
<body>
  <div class="toolbar no-print">
    <div class="tb-left">
      <span class="tb-title">Lembar Jawaban UNPAM</span>
      <span class="tb-label">Prodi:</span>
      <input id="ctrl-prodi" class="tb-input" type="text" placeholder="Isi Program Studi (opsional)" value="${prodiVal}" />
    </div>
    <div class="tb-right">
      <select id="ctrl-variant" class="tb-select" title="Format kertas">
        <option value="lined" ${variant === 'lined' ? 'selected' : ''}>Bergaris</option>
        <option value="plain" ${variant === 'plain' ? 'selected' : ''}>Polos (Tidak Bergaris)</option>
      </select>
      <select id="ctrl-pages" class="tb-select" title="Jumlah halaman cetak">
        <option value="1" ${pageCount === 1 ? 'selected' : ''}>1 Halaman</option>
        <option value="2" ${pageCount === 2 ? 'selected' : ''}>2 Halaman</option>
        <option value="3" ${pageCount === 3 ? 'selected' : ''}>3 Halaman</option>
        <option value="4" ${pageCount === 4 ? 'selected' : ''}>4 Halaman</option>
      </select>
      <button id="btn-print" class="tb-btn primary" type="button">Cetak / Simpan PDF</button>
    </div>
  </div>
  <main id="sheets-root" class="sheets-root">
    ${renderSheetsHtml(variant, pageCount, data)}
  </main>
  <script>
    (function () {
      var state = {
        variant: ${safeJsonForScript(variant)},
        pageCount: ${pageCount},
        data: ${safeJsonForScript(data)}
      };
      var root = document.getElementById('sheets-root');
      var selVariant = document.getElementById('ctrl-variant');
      var selPages = document.getElementById('ctrl-pages');
      var inpProdi = document.getElementById('ctrl-prodi');
      var btnPrint = document.getElementById('btn-print');

      function esc(v) {
        return String(v || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
      }

      function rebuild() {
        var v = state.variant;
        var d = state.data;
        var sk = [d.semesterLabel, d.kelas].filter(Boolean).join(' / ');
        var left = v === 'plain'
          ? '<tr><td class="lbl">Nama Mahasiswa</td><td class="sep">:</td><td class="val">' + esc(d.studentName) + '</td></tr>' +
            '<tr><td class="lbl">Nomor Induk Mahasiswa</td><td class="sep">:</td><td class="val">' + esc(d.studentNim) + '</td></tr>' +
            '<tr><td class="lbl">Semester</td><td class="sep">:</td><td class="val">' + esc(d.semesterLabel) + '</td></tr>' +
            '<tr><td class="lbl">Program Studi</td><td class="sep">:</td><td class="val val-prodi">' + esc(d.prodi) + '</td></tr>'
          : '<tr><td class="lbl">Nama Mahasiswa</td><td class="sep">:</td><td class="val">' + esc(d.studentName) + '</td></tr>' +
            '<tr><td class="lbl">Nomor Induk Mahasiswa</td><td class="sep">:</td><td class="val">' + esc(d.studentNim) + '</td></tr>' +
            '<tr><td class="lbl">Semester / Kelas</td><td class="sep">:</td><td class="val">' + esc(sk) + '</td></tr>' +
            '<tr><td class="lbl">Program Studi</td><td class="sep">:</td><td class="val val-prodi">' + esc(d.prodi) + '</td></tr>';
        var right = v === 'plain'
          ? '<tr><td class="lbl">Mata Kuliah</td><td class="sep">:</td><td class="val">' + esc(d.courseTitle) + '</td></tr>' +
            '<tr><td class="lbl">Nama Dosen</td><td class="sep">:</td><td class="val">' + esc(d.lecturer) + '</td></tr>' +
            '<tr><td class="lbl">Kelas</td><td class="sep">:</td><td class="val">' + esc(d.kelas) + '</td></tr>' +
            '<tr><td class="lbl">Nilai</td><td class="sep">:</td><td class="val"></td></tr>'
          : '<tr><td class="lbl">Mata Kuliah</td><td class="sep">:</td><td class="val">' + esc(d.courseTitle) + '</td></tr>' +
            '<tr><td class="lbl">Nama Dosen</td><td class="sep">:</td><td class="val">' + esc(d.lecturer) + '</td></tr>' +
            '<tr><td class="lbl">Nilai</td><td class="sep">:</td><td class="val"></td></tr>' +
            '<tr><td class="lbl">&nbsp;</td><td class="sep"></td><td class="val"></td></tr>';

        var kop = '<header class="kop">' +
          '<img class="kop-logo" src="' + ${safeJsonForScript(UNPAM_LOGO_DATA_URI)} + '" alt="Logo Universitas Pamulang" />' +
          '<div class="kop-text">' +
            '<div class="kop-yayasan">YAYASAN SASMITA JAYA</div>' +
            '<div class="kop-univ">UNIVERSITAS PAMULANG</div>' +
            '<div class="kop-addr">Jln. Surya Kencana No.1 Pamulang Barat, Pamulang, Tangerang Selatan - Banten, Kode Pos 15417</div>' +
            '<div class="kop-addr">Telp/Fax. (021) 741 2566, Website: www.unpam.ac.id</div>' +
          '</div></header><hr class="kop-divider" />' +
          '<section class="meta-box"><table class="meta-table"><tbody><tr>' +
          '<td class="meta-col"><table class="inner-table">' + left + '</table></td>' +
          '<td class="meta-col"><table class="inner-table">' + right + '</table></td>' +
          '</tr></tbody></table></section><div class="sheet-title">LEMBAR JAWABAN</div>';

        var html = '';
        for (var p = 1; p <= state.pageCount; p++) {
          var lines = '';
          if (v === 'lined') {
            var count = p === 1 ? 28 : 36;
            for (var i = 0; i < count; i++) {
              lines += '<div class="ruled-row"><span class="ruled-margin"></span><span class="ruled-body"></span></div>';
            }
            lines = '<div class="ruled-area">' + lines + '</div>';
          } else {
            lines = '<div class="plain-area"></div>';
          }
          html += '<article class="a4-sheet">' + (p === 1 ? kop : '') + lines + '</article>';
        }
        root.innerHTML = html;
      }

      if (root) root.dataset.bound = '1';
      selVariant.addEventListener('change', function () {
        state.variant = selVariant.value === 'plain' ? 'plain' : 'lined';
        rebuild();
      });
      selPages.addEventListener('change', function () {
        state.pageCount = Math.min(4, Math.max(1, parseInt(selPages.value, 10) || 2));
        rebuild();
      });
      inpProdi.addEventListener('input', function () {
        state.data.prodi = inpProdi.value;
        document.querySelectorAll('.val-prodi').forEach(function (el) {
          el.textContent = inpProdi.value;
        });
      });
      btnPrint.addEventListener('click', function () {
        window.print();
      });
    })();
  </script>
</body>
</html>`;
}

/**
 * Buka tab baru siap cetak untuk Lembar Jawaban kosong UNPAM.
 */
export function openAnswerSheetPrintWindow(options = {}) {
  if (typeof window === 'undefined') return { ok: false, reason: 'no_window' };
  const win = window.open('', '_blank');
  if (!win) return { ok: false, reason: 'popup_blocked' };

  const html = buildAnswerSheetHtml(options);
  win.document.open();
  win.document.write(html);
  win.document.close();

  // Fallback binding bila CSP host memblokir inline <script> di about:blank
  try {
    const doc = win.document;
    const root = doc.getElementById('sheets-root');
    if (root && root.dataset.bound !== '1') {
      root.dataset.bound = '1';
      const selVariant = doc.getElementById('ctrl-variant');
      const selPages = doc.getElementById('ctrl-pages');
      const inpProdi = doc.getElementById('ctrl-prodi');
      const btnPrint = doc.getElementById('btn-print');
      const state = {
        variant: options.variant === 'plain' ? 'plain' : 'lined',
        pageCount: Math.min(4, Math.max(1, parseInt(options.pageCount, 10) || 2)),
        prodi: options.prodi || ''
      };
      const refresh = () => {
        const nextHtml = buildAnswerSheetHtml({
          ...options,
          variant: state.variant,
          pageCount: state.pageCount,
          prodi: state.prodi
        });
        const match = nextHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
        if (match && root) root.innerHTML = match[1];
      };
      selVariant?.addEventListener('change', () => { state.variant = selVariant.value === 'plain' ? 'plain' : 'lined'; refresh(); });
      selPages?.addEventListener('change', () => { state.pageCount = Math.min(4, Math.max(1, parseInt(selPages.value, 10) || 2)); refresh(); });
      inpProdi?.addEventListener('input', () => {
        state.prodi = inpProdi.value;
        doc.querySelectorAll('.val-prodi').forEach(el => { el.textContent = inpProdi.value; });
      });
      btnPrint?.addEventListener('click', () => win.print());
    }
  } catch {}

  return { ok: true };
}
