/**
 * Mentari Mod Modern Edition - Generator Kop Lembar Jawaban Kosong UNPAM Siap Cetak
 * Disesuaikan presisi dengan template resmi UNPAM (Kop Bergaris Folio & Kop Polos),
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
      <tr><td class="lbl">Semester</td><td class="sep">:</td><td class="val val-semester">${semester}</td></tr>
      <tr><td class="lbl">Program Studi</td><td class="sep">:</td><td class="val val-prodi">${prodi}</td></tr>
    `
    : `
      <tr><td class="lbl">Nama Mahasiswa</td><td class="sep">:</td><td class="val">${nama}</td></tr>
      <tr><td class="lbl">Nomor Induk Mahasiswa</td><td class="sep">:</td><td class="val">${nim}</td></tr>
      <tr><td class="lbl">Semester / Kelas</td><td class="sep">:</td><td class="val val-semester-kelas">${semesterKelas}</td></tr>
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
    `;

  const addrLine1 = variant === 'plain'
    ? 'Jl. Surya Kencana No.1 Pamulang Barat, Pamulang, Tangerang Selatan, Banten kode Pos 15417'
    : 'Jln. Surya Kencana No.1 Pamulang Barat, Pamulang, Tangerang Selatan - Banten, Kode Pos 15417';
  const addrLine2 = variant === 'plain'
    ? 'Telp 021-7412566 Fax. 021-7412566'
    : 'Telp/Fax. (021) 741 2566, Website: www.unpam.ac.id';

  const headerInner = `
    <header class="kop">
      <img class="kop-logo" src="${UNPAM_LOGO_DATA_URI}" alt="Logo Universitas Pamulang" />
      <div class="kop-text">
        <div class="kop-yayasan">YAYASAN SASMITA JAYA</div>
        <div class="kop-univ">UNIVERSITAS PAMULANG</div>
        <div class="kop-addr">${addrLine1}</div>
        <div class="kop-addr">${addrLine2}</div>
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

  return variant === 'plain'
    ? headerInner
    : `<div class="kop-wrap">${headerInner}</div>`;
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
    const lineCount = isFirst ? 30 : 39;
    const bodyHtml = variant === 'plain'
      ? '<div class="plain-area"></div>'
      : renderRuledLines(lineCount);
    const variantClass = variant === 'plain' ? 'is-plain' : 'is-lined';
    const pageClass = isFirst ? 'is-first' : 'is-cont';
    pages.push(`
      <article class="a4-sheet ${variantClass} ${pageClass}">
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
  const semesterVal = escapeHtml(options.semesterLabel || '');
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
    @page { size: A4 portrait; margin: 0; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Trebuchet MS', 'Lucida Grande', Arial, sans-serif;
      background: #e2e8f0;
      color: #000000;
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
      width: 190px;
    }
    .tb-input-xs {
      width: 68px;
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
      height: 297mm;
      overflow: hidden;
      background: #ffffff;
      color: #000000;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.16);
      display: flex;
      flex-direction: column;
    }

    /* Kop Bergaris (Folio full-bleed lines + Trebuchet MS Bold) */
    .a4-sheet.is-lined {
      font-family: 'Trebuchet MS', 'Lucida Grande', Arial, sans-serif;
      padding: 0 0 8mm 0;
    }
    .a4-sheet.is-lined.is-cont {
      padding: 10mm 0;
    }
    .a4-sheet.is-lined .kop-wrap {
      padding: 5mm 6mm 0 6mm;
    }
    .a4-sheet.is-lined .kop {
      display: flex;
      align-items: center;
      gap: 12px;
      padding-bottom: 4px;
    }
    .a4-sheet.is-lined .kop-logo {
      width: 15.8mm;
      height: 15.8mm;
      object-fit: contain;
      flex-shrink: 0;
    }
    .a4-sheet.is-lined .kop-text {
      flex: 1;
      text-align: center;
      padding-right: 16mm;
      color: #000000;
    }
    .a4-sheet.is-lined .kop-yayasan {
      font-size: 15.5pt;
      font-weight: 700;
      line-height: 1.15;
    }
    .a4-sheet.is-lined .kop-univ {
      font-size: 21pt;
      font-weight: 700;
      line-height: 1.12;
      margin: 1px 0;
    }
    .a4-sheet.is-lined .kop-addr {
      font-size: 9.5pt;
      font-weight: 700;
      line-height: 1.25;
    }
    .a4-sheet.is-lined .kop-divider {
      border: none;
      border-top: 1.5pt solid #000000;
      margin: 4px 0 7px;
    }
    .a4-sheet.is-lined .meta-box {
      border: 0.75pt solid #000000;
    }
    .a4-sheet.is-lined .meta-table {
      width: 100%;
      border-collapse: collapse;
    }
    .a4-sheet.is-lined .meta-col {
      width: 50%;
      vertical-align: top;
      padding: 5px 8px;
    }
    .a4-sheet.is-lined .meta-col:first-child {
      width: 51%;
      border-right: 0.75pt solid #000000;
    }
    .a4-sheet.is-lined .inner-table {
      width: 100%;
      border-collapse: collapse;
      font-family: 'Trebuchet MS', 'Lucida Grande', Arial, sans-serif;
      font-size: 9.5pt;
      font-weight: 700;
    }
    .a4-sheet.is-lined .inner-table td {
      padding: 2.5px 2px;
      vertical-align: top;
    }
    .a4-sheet.is-lined .inner-table td.lbl {
      width: 145px;
      font-weight: 700;
      white-space: nowrap;
    }
    .a4-sheet.is-lined .meta-col:last-child .inner-table td.lbl {
      width: 82px;
    }
    .a4-sheet.is-lined .inner-table td.sep {
      width: 10px;
      text-align: center;
      font-weight: 700;
    }
    .a4-sheet.is-lined .inner-table td.val {
      border-bottom: 1.2px dotted #000000;
      min-height: 15px;
      font-weight: 700;
    }
    .a4-sheet.is-lined .sheet-title {
      text-align: center;
      font-family: 'Trebuchet MS', 'Lucida Grande', Arial, sans-serif;
      font-size: 15.5pt;
      font-weight: 700;
      letter-spacing: 0.5px;
      margin: 10px 0 8px;
    }
    .ruled-area {
      flex: 1;
      width: 100%;
      border-top: 0.75pt solid #000000;
      border-left: none;
      border-right: none;
      display: flex;
      flex-direction: column;
    }
    .ruled-row {
      flex: 1;
      min-height: 6.4mm;
      border-bottom: 0.75pt solid #000000;
      display: flex;
    }
    .ruled-margin {
      width: 11.5mm;
      border-right: 0.75pt solid #000000;
      border-left: none;
      flex-shrink: 0;
    }
    .ruled-body {
      flex: 1;
    }

    /* Kop Polos (Times New Roman kop + Calibri meta + Arial Bold LEMBAR JAWABAN) */
    .a4-sheet.is-plain {
      padding: 11mm 13mm;
    }
    .a4-sheet.is-plain .kop {
      display: flex;
      align-items: center;
      gap: 10px;
      padding-bottom: 3px;
    }
    .a4-sheet.is-plain .kop-logo {
      width: 22mm;
      height: 22mm;
      object-fit: contain;
      flex-shrink: 0;
      margin-left: 10mm;
    }
    .a4-sheet.is-plain .kop-text {
      flex: 1;
      text-align: center;
      font-family: 'Times New Roman', Times, serif;
      color: #000000;
    }
    .a4-sheet.is-plain .kop-yayasan {
      font-size: 14pt;
      font-weight: 700;
      line-height: 1.15;
    }
    .a4-sheet.is-plain .kop-univ {
      font-size: 16pt;
      font-weight: 700;
      line-height: 1.15;
    }
    .a4-sheet.is-plain .kop-addr {
      font-size: 10.5pt;
      font-weight: 400;
      line-height: 1.25;
    }
    .a4-sheet.is-plain .kop-divider {
      border: none;
      border-top: 0.75pt solid #000000;
      margin: 4px 0 6px;
    }
    .a4-sheet.is-plain .meta-box {
      border: 0.75pt solid #000000;
    }
    .a4-sheet.is-plain .meta-table {
      width: 100%;
      border-collapse: collapse;
    }
    .a4-sheet.is-plain .meta-col {
      width: 50%;
      vertical-align: top;
      padding: 4px 7px;
    }
    .a4-sheet.is-plain .meta-col:first-child {
      width: 51%;
      border-right: 0.75pt solid #000000;
    }
    .a4-sheet.is-plain .inner-table {
      width: 100%;
      border-collapse: collapse;
      font-family: Calibri, 'Segoe UI', Arial, sans-serif;
      font-size: 10pt;
      font-weight: 400;
    }
    .a4-sheet.is-plain .meta-col:last-child .inner-table {
      font-size: 10.5pt;
    }
    .a4-sheet.is-plain .inner-table td {
      padding: 2px 2px;
      vertical-align: top;
    }
    .a4-sheet.is-plain .inner-table td.lbl {
      width: 144px;
      font-weight: 400;
      white-space: nowrap;
    }
    .a4-sheet.is-plain .meta-col:last-child .inner-table td.lbl {
      width: 82px;
    }
    .a4-sheet.is-plain .inner-table td.sep {
      width: 10px;
      text-align: center;
    }
    .a4-sheet.is-plain .inner-table td.val {
      border-bottom: none;
      min-height: 15px;
      font-weight: 400;
    }
    .a4-sheet.is-plain .sheet-title {
      text-align: center;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 11pt;
      font-weight: 700;
      margin: 3px 0 3px;
    }
    .plain-area {
      flex: 1;
      border-top: 0.75pt solid #000000;
    }

    @media print {
      body { background: #ffffff; padding: 0; }
      .no-print { display: none !important; }
      .sheets-root { gap: 0; }
      .a4-sheet {
        width: 210mm;
        height: 297mm;
        overflow: hidden;
        box-shadow: none;
        page-break-after: always;
      }
      .a4-sheet.is-lined { padding: 0 0 8mm 0; }
      .a4-sheet.is-lined.is-cont { padding: 10mm 0; }
      .a4-sheet.is-plain { padding: 11mm 13mm; }
      .a4-sheet:last-child { page-break-after: auto; }
    }
  </style>
</head>
<body>
  <div class="toolbar no-print">
    <div class="tb-left">
      <span class="tb-title">Lembar Jawaban UNPAM</span>
      <span class="tb-label">Semester:</span>
      <input id="ctrl-semester" class="tb-input tb-input-xs" type="text" placeholder="cth: 4" value="${semesterVal}" />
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
      var inpSemester = document.getElementById('ctrl-semester');
      var inpProdi = document.getElementById('ctrl-prodi');
      var btnPrint = document.getElementById('btn-print');

      function esc(v) {
        return String(v || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
      }

      function syncSemesterDom(val) {
        state.data.semesterLabel = val;
        var sk = [val, state.data.kelas].filter(Boolean).join(' / ');
        document.querySelectorAll('.val-semester').forEach(function (el) { el.textContent = val; });
        document.querySelectorAll('.val-semester-kelas').forEach(function (el) { el.textContent = sk; });
      }

      function rebuild() {
        var v = state.variant;
        var d = state.data;
        var sk = [d.semesterLabel, d.kelas].filter(Boolean).join(' / ');
        var left = v === 'plain'
          ? '<tr><td class="lbl">Nama Mahasiswa</td><td class="sep">:</td><td class="val">' + esc(d.studentName) + '</td></tr>' +
            '<tr><td class="lbl">Nomor Induk Mahasiswa</td><td class="sep">:</td><td class="val">' + esc(d.studentNim) + '</td></tr>' +
            '<tr><td class="lbl">Semester</td><td class="sep">:</td><td class="val val-semester">' + esc(d.semesterLabel) + '</td></tr>' +
            '<tr><td class="lbl">Program Studi</td><td class="sep">:</td><td class="val val-prodi">' + esc(d.prodi) + '</td></tr>'
          : '<tr><td class="lbl">Nama Mahasiswa</td><td class="sep">:</td><td class="val">' + esc(d.studentName) + '</td></tr>' +
            '<tr><td class="lbl">Nomor Induk Mahasiswa</td><td class="sep">:</td><td class="val">' + esc(d.studentNim) + '</td></tr>' +
            '<tr><td class="lbl">Semester / Kelas</td><td class="sep">:</td><td class="val val-semester-kelas">' + esc(sk) + '</td></tr>' +
            '<tr><td class="lbl">Program Studi</td><td class="sep">:</td><td class="val val-prodi">' + esc(d.prodi) + '</td></tr>';
        var right = v === 'plain'
          ? '<tr><td class="lbl">Mata Kuliah</td><td class="sep">:</td><td class="val">' + esc(d.courseTitle) + '</td></tr>' +
            '<tr><td class="lbl">Nama Dosen</td><td class="sep">:</td><td class="val">' + esc(d.lecturer) + '</td></tr>' +
            '<tr><td class="lbl">Kelas</td><td class="sep">:</td><td class="val">' + esc(d.kelas) + '</td></tr>' +
            '<tr><td class="lbl">Nilai</td><td class="sep">:</td><td class="val"></td></tr>'
          : '<tr><td class="lbl">Mata Kuliah</td><td class="sep">:</td><td class="val">' + esc(d.courseTitle) + '</td></tr>' +
            '<tr><td class="lbl">Nama Dosen</td><td class="sep">:</td><td class="val">' + esc(d.lecturer) + '</td></tr>' +
            '<tr><td class="lbl">Nilai</td><td class="sep">:</td><td class="val"></td></tr>';

        var a1 = v === 'plain'
          ? 'Jl. Surya Kencana No.1 Pamulang Barat, Pamulang, Tangerang Selatan, Banten kode Pos 15417'
          : 'Jln. Surya Kencana No.1 Pamulang Barat, Pamulang, Tangerang Selatan - Banten, Kode Pos 15417';
        var a2 = v === 'plain'
          ? 'Telp 021-7412566 Fax. 021-7412566'
          : 'Telp/Fax. (021) 741 2566, Website: www.unpam.ac.id';

        var inner = '<header class="kop">' +
          '<img class="kop-logo" src="' + ${safeJsonForScript(UNPAM_LOGO_DATA_URI)} + '" alt="Logo Universitas Pamulang" />' +
          '<div class="kop-text">' +
            '<div class="kop-yayasan">YAYASAN SASMITA JAYA</div>' +
            '<div class="kop-univ">UNIVERSITAS PAMULANG</div>' +
            '<div class="kop-addr">' + a1 + '</div>' +
            '<div class="kop-addr">' + a2 + '</div>' +
          '</div></header><hr class="kop-divider" />' +
          '<section class="meta-box"><table class="meta-table"><tbody><tr>' +
          '<td class="meta-col"><table class="inner-table">' + left + '</table></td>' +
          '<td class="meta-col"><table class="inner-table">' + right + '</table></td>' +
          '</tr></tbody></table></section><div class="sheet-title">LEMBAR JAWABAN</div>';

        var kop = v === 'plain' ? inner : '<div class="kop-wrap">' + inner + '</div>';
        var vClass = v === 'plain' ? 'is-plain' : 'is-lined';

        var html = '';
        for (var p = 1; p <= state.pageCount; p++) {
          var isFirst = p === 1;
          var lines = '';
          if (v === 'lined') {
            var count = isFirst ? 30 : 39;
            for (var i = 0; i < count; i++) {
              lines += '<div class="ruled-row"><span class="ruled-margin"></span><span class="ruled-body"></span></div>';
            }
            lines = '<div class="ruled-area">' + lines + '</div>';
          } else {
            lines = '<div class="plain-area"></div>';
          }
          html += '<article class="a4-sheet ' + vClass + ' ' + (isFirst ? 'is-first' : 'is-cont') + '">' + (isFirst ? kop : '') + lines + '</article>';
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
      inpSemester.addEventListener('input', function () {
        syncSemesterDom(inpSemester.value);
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
      const inpSemester = doc.getElementById('ctrl-semester');
      const inpProdi = doc.getElementById('ctrl-prodi');
      const btnPrint = doc.getElementById('btn-print');
      const state = {
        variant: options.variant === 'plain' ? 'plain' : 'lined',
        pageCount: Math.min(4, Math.max(1, parseInt(options.pageCount, 10) || 2)),
        semesterLabel: options.semesterLabel || '',
        prodi: options.prodi || ''
      };
      const refresh = () => {
        const nextHtml = buildAnswerSheetHtml({
          ...options,
          variant: state.variant,
          pageCount: state.pageCount,
          semesterLabel: state.semesterLabel,
          prodi: state.prodi
        });
        const match = nextHtml.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
        if (match && root) root.innerHTML = match[1];
      };
      selVariant?.addEventListener('change', () => { state.variant = selVariant.value === 'plain' ? 'plain' : 'lined'; refresh(); });
      selPages?.addEventListener('change', () => { state.pageCount = Math.min(4, Math.max(1, parseInt(selPages.value, 10) || 2)); refresh(); });
      inpSemester?.addEventListener('input', () => {
        state.semesterLabel = inpSemester.value;
        const sk = [inpSemester.value, options.kelas || ''].filter(Boolean).join(' / ');
        doc.querySelectorAll('.val-semester').forEach(el => { el.textContent = inpSemester.value; });
        doc.querySelectorAll('.val-semester-kelas').forEach(el => { el.textContent = sk; });
      });
      inpProdi?.addEventListener('input', () => {
        state.prodi = inpProdi.value;
        doc.querySelectorAll('.val-prodi').forEach(el => { el.textContent = inpProdi.value; });
      });
      btnPrint?.addEventListener('click', () => win.print());
    }
  } catch {}

  return { ok: true };
}
