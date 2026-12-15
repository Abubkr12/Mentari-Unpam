/**
 * Mentari Mod Modern Edition - Exam (UTS/UAS) & Assignment Parser
 * Mendeteksi section ujian secara dinamis tanpa mengacaukan arsip ujian lama dengan periode aktif.
 */

import { parseCourseMeta } from './course-parser.js';

const INDONESIAN_MONTHS = {
  januari: 0, jan: 0,
  februari: 1, pebruari: 1, feb: 1,
  maret: 2, mar: 2,
  april: 3, apr: 3,
  mei: 4,
  juni: 5, jun: 5,
  juli: 6, jul: 6,
  agustus: 7, agu: 7, agt: 7, agst: 7,
  september: 8, sep: 8, sept: 8,
  oktober: 9, okt: 9,
  november: 10, nopember: 10, nov: 10,
  desember: 11, des: 11
};

const MONTH_NAMES_ID = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

/**
 * Klasifikasikan apakah suatu section merupakan UTS atau UAS.
 * Mengembalikan 'UAS', 'UTS', atau null.
 */
export function classifyExamSection(section) {
  if (!section || typeof section !== 'object') return null;
  const code = String(section.kode_section || '').trim().toUpperCase();
  const name = String(section.nama_section || '').trim().toUpperCase();
  const combined = `${code} ${name}`;

  if (/\bUAS\b/.test(combined) || combined.includes('UJIAN AKHIR SEMESTER')) {
    return 'UAS';
  }
  if (/\bUTS\b/.test(combined) || combined.includes('UJIAN TENGAH SEMESTER')) {
    return 'UTS';
  }
  return null;
}

/**
 * Konversi kode semester (misal "20261") ke label human-readable ("GANJIL 2026/2027").
 */
export function formatSemesterCode(code) {
  const clean = String(code || '').trim();
  if (!/^\d{5}$/.test(clean)) return clean || 'Aktif';
  const year = parseInt(clean.slice(0, 4), 10);
  const term = clean.slice(4);
  if (term === '1') return `GANJIL ${year}/${year + 1}`;
  if (term === '2') return `GENAP ${year}/${year + 1}`;
  return `PENDEK ${year}/${year + 1}`;
}

/**
 * Ekstrak nomor semester mahasiswa dari kode kelas resmi UNPAM (misal "04GSDE003" -> "4").
 */
export function extractSemesterNumberFromClass(kelas) {
  const clean = String(kelas || '').trim().toUpperCase();
  const match = clean.match(/^0?([1-9]\d?)[A-Z]{2,}/);
  if (!match) return '';
  const num = parseInt(match[1], 10);
  if (!Number.isFinite(num) || num < 1 || num > 14) return '';
  return String(num);
}

/**
 * Simpulkan semester aktif mahasiswa dari mayoritas kode kelas mata kuliah (fallback estimasi NIM).
 */
export function inferStudentSemester(courses, studentNim = '') {
  const list = Array.isArray(courses) ? courses : [];
  const counts = new Map();
  let sampleRegCode = '';

  for (const c of list) {
    const meta = parseCourseMeta(c);
    const upperCode = meta.courseCode.toUpperCase();
    const upperTitle = meta.title.toUpperCase();
    if (upperCode.includes('PKKMB') || upperTitle.includes('PKKMB')) continue;

    if (!sampleRegCode && /^\d{5}$/.test(String(c?.id_semester_registrasi || '').trim())) {
      sampleRegCode = String(c.id_semester_registrasi).trim();
    }

    const kelas = String(c?.id_kelas || meta.kelas || '').trim();
    const sem = extractSemesterNumberFromClass(kelas);
    if (sem) {
      counts.set(sem, (counts.get(sem) || 0) + 1);
    }
  }

  if (counts.size > 0) {
    let bestSem = '';
    let bestCount = -1;
    for (const [sem, count] of counts.entries()) {
      if (count > bestCount) {
        bestCount = count;
        bestSem = sem;
      }
    }
    if (bestSem) return bestSem;
  }

  const nimMatch = String(studentNim || '').trim().match(/^(\d{2})/);
  if (nimMatch && /^\d{5}$/.test(sampleRegCode)) {
    const entryYear = 2000 + parseInt(nimMatch[1], 10);
    const regYear = parseInt(sampleRegCode.slice(0, 4), 10);
    const regTerm = sampleRegCode.slice(4);
    const est = (regYear - entryYear) * 2 + (regTerm === '2' ? 2 : 1);
    if (Number.isFinite(est) && est >= 1 && est <= 14) {
      return String(est);
    }
  }
  return '';
}

// Peta kode prodi PDDIKTI resmi Universitas Pamulang (fallback bila /api/program-studi terbatas role)
export const UNPAM_PRODI_BY_CODE = {
  '86206': 'Pendidikan Guru Sekolah Dasar',
  '55201': 'Teknik Informatika',
  '57201': 'Sistem Informasi',
  '61201': 'Manajemen',
  '62201': 'Akuntansi',
  '74201': 'Ilmu Hukum',
  '20201': 'Teknik Elektro',
  '21201': 'Teknik Mesin',
  '24201': 'Teknik Kimia',
  '26201': 'Teknik Industri',
  '44201': 'Matematika',
  '79201': 'Sastra Indonesia',
  '79202': 'Sastra Inggris',
  '87203': 'Pendidikan Ekonomi',
  '87205': 'Pendidikan Pancasila dan Kewarganegaraan',
  '70201': 'Ilmu Komunikasi',
  '61401': 'Administrasi Perkantoran (D3)',
  '62302': 'Akuntansi Perpajakan (D4)',
  '61101': 'Magister Manajemen (S2)',
  '62101': 'Magister Akuntansi (S2)',
  '74101': 'Magister Hukum (S2)',
  '55101': 'Magister Teknik Informatika (S2)'
};

const UNPAM_CLASS_PREFIX_TO_PRODI = {
  GSD: 'Pendidikan Guru Sekolah Dasar',
  TPL: 'Teknik Informatika',
  SIF: 'Sistem Informasi',
  SMJ: 'Manajemen',
  SAK: 'Akuntansi',
  HUK: 'Ilmu Hukum'
};

function extractCourseProdiCode(course) {
  const direct = String(course?.id_prodi || '').trim();
  if (direct) return direct;
  const shortMatch = String(course?.shortname || '').trim().match(/^(\d{5})-/);
  return shortMatch ? shortMatch[1] : '';
}

/**
 * Resolusi nama Program Studi dari live `/api/program-studi`, peta PDDIKTI resmi UNPAM, lalu kode kelas.
 */
export function resolveProdiName(idProdi, apiProdiList = [], courseKelas = '') {
  const cleanCode = String(idProdi || '').trim();
  const list = Array.isArray(apiProdiList) ? apiProdiList : [];

  if (cleanCode && list.length > 0) {
    const matched = list.find(p => {
      const pid = String(p?.id_prodi || p?.kode_prodi || p?.kode || p?.id || '').trim();
      return pid === cleanCode;
    });
    const apiName = String(matched?.nama_prodi || matched?.nama || matched?.name || '').trim();
    if (apiName) return apiName;
  }

  if (cleanCode && UNPAM_PRODI_BY_CODE[cleanCode]) {
    return UNPAM_PRODI_BY_CODE[cleanCode];
  }

  const classMatch = String(courseKelas || '').trim().toUpperCase().match(/^0?\d{1,2}([A-Z]{3})/);
  if (classMatch && UNPAM_CLASS_PREFIX_TO_PRODI[classMatch[1]]) {
    return UNPAM_CLASS_PREFIX_TO_PRODI[classMatch[1]];
  }
  return '';
}

/**
 * Simpulkan Program Studi utama mahasiswa dari daftar mata kuliah aktif (mengecualikan PKKMB).
 */
export function inferStudentProdi(courses, apiProdiList = []) {
  const list = Array.isArray(courses) ? courses : [];
  const counts = new Map();

  for (const c of list) {
    const meta = parseCourseMeta(c);
    const upperCode = meta.courseCode.toUpperCase();
    const upperTitle = meta.title.toUpperCase();
    if (upperCode.includes('PKKMB') || upperTitle.includes('PKKMB')) continue;

    const idProdi = extractCourseProdiCode(c);
    const kelas = String(c?.id_kelas || meta.kelas || '').trim();
    const resolved = resolveProdiName(idProdi, apiProdiList, kelas);
    if (resolved) {
      counts.set(resolved, (counts.get(resolved) || 0) + 1);
    }
  }

  let bestProdi = '';
  let bestCount = -1;
  for (const [name, count] of counts.entries()) {
    if (count > bestCount) {
      bestCount = count;
      bestProdi = name;
    }
  }
  return bestProdi;
}

/**
 * Konversi HTML CKEditor menjadi plain-text terstruktur tanpa ketergantungan DOM.
 */
export function stripHtmlToText(html) {
  if (!html) return '';
  return String(html)
    .replace(/<\s*br\s*\/?>/gi, '\n')
    .replace(/<\/\s*(p|div|li|tr|h[1-6])\s*>/gi, '\n')
    .replace(/<\s*li[^>]*>/gi, '- ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function buildWibTimestamp(year, monthIndex, day, hour = 23, minute = 59) {
  const pad = n => String(n).padStart(2, '0');
  const iso = `${year}-${pad(monthIndex + 1)}-${pad(day)}T${pad(hour)}:${pad(minute)}:00+07:00`;
  const ts = Date.parse(iso);
  return Number.isFinite(ts) ? ts : null;
}

/**
 * Parse estimasi deadline dari setting_availability.end_at atau teks tanggal Indonesia di konten dosen.
 */
export function parseIndonesianDeadline(text, endAt = null) {
  if (endAt) {
    const ts = Date.parse(endAt);
    if (Number.isFinite(ts)) {
      const d = new Date(ts + 7 * 3600 * 1000);
      const dd = String(d.getUTCDate()).padStart(2, '0');
      const mm = MONTH_NAMES_ID[d.getUTCMonth()] || '';
      const yyyy = d.getUTCFullYear();
      const hh = String(d.getUTCHours()).padStart(2, '0');
      const min = String(d.getUTCMinutes()).padStart(2, '0');
      return {
        timestamp: ts,
        label: `${dd} ${mm} ${yyyy}, ${hh}.${min} WIB`,
        source: 'availability'
      };
    }
  }

  const cleanText = String(text || '').replace(/\s+/g, ' ').trim();
  if (!cleanText) return null;

  const dateRe = /(\d{1,2})\s+(Januari|Februari|Pebruari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Nopember|Desember|Jan|Feb|Mar|Apr|Jun|Jul|Agu|Agt|Agst|Sep|Sept|Okt|Nov|Des)\s+(20\d{2})(?:[^\d]{0,30}?(?:pukul|jam|pkl)?\s*(\d{1,2})[:.](\d{2}))?/gi;
  let best = null;
  let match;
  while ((match = dateRe.exec(cleanText)) !== null) {
    const day = parseInt(match[1], 10);
    const monthName = match[2].toLowerCase();
    const monthIdx = INDONESIAN_MONTHS[monthName];
    const year = parseInt(match[3], 10);
    const hasTime = match[4] !== undefined && match[5] !== undefined;
    const hour = hasTime ? Math.min(23, parseInt(match[4], 10)) : 23;
    const minute = hasTime ? Math.min(59, parseInt(match[5], 10)) : 59;
    if (monthIdx === undefined || day < 1 || day > 31) continue;

    const ts = buildWibTimestamp(year, monthIdx, day, hour, minute);
    if (!ts) continue;

    const timeText = hasTime
      ? `, ${String(hour).padStart(2, '0')}.${String(minute).padStart(2, '0')} WIB`
      : '';
    best = {
      timestamp: ts,
      label: `${day} ${MONTH_NAMES_ID[monthIdx]} ${year}${timeText}`,
      source: 'content'
    };
  }
  return best;
}

/**
 * Ekstrak tag metode pengerjaan & pengumpulan dari teks instruksi dosen (bukan dari file upload mahasiswa).
 */
export function extractInstructionHints(text) {
  const lower = String(text || '').toLowerCase();
  const hints = [];

  const hasHandwrittenNeg = /(?:bukan|tidak|jangan|dilarang|tanpa)\s+(?:boleh\s+)?(?:di)?tulis\s+tangan/.test(lower);
  const hasHandwritten = !hasHandwrittenNeg && /(?:di)?tulis\s+tangan/.test(lower);
  const hasTypedNeg = /(?:bukan|tidak|jangan|dilarang|tanpa)\s+(?:boleh\s+)?(?:di)?ketik/.test(lower);
  const hasTyped = !hasTypedNeg && (/(?:di)?ketik/.test(lower) || /\b(?:ms\.?\s*word|microsoft\s+word|docx?|dokumen\s+word)\b/.test(lower));
  const hasScan = /\b(?:scan|di-?scan|pindai|dipindai)\b/.test(lower);
  const hasPdf = /\bpdf\b/.test(lower);
  const hasUpload = /\b(?:unggah|upload)\b/.test(lower);

  if (hasHandwritten) hints.push('Tulis Tangan');
  if (hasTyped) hints.push('Diketik');
  if (hasScan) hints.push('Scan PDF');
  else if (hasPdf) hints.push('Format PDF');
  if (hasUpload) hints.push('Unggah File');

  return hints;
}

function buildFileUrl(fileId) {
  const clean = String(fileId || '').trim().replace(/^\/+/, '');
  if (!clean) return '';
  if (/^https?:\/\//i.test(clean)) return clean;
  const encodedPath = clean.split('/').map(s => encodeURIComponent(s)).join('/');
  return `https://mentari.unpam.ac.id/api/file/${encodedPath}`;
}

function extractFileHrefFromHtml(html) {
  const str = String(html || '');
  const m = str.match(/href\s*=\s*["']([^"']*\/api\/file\/[^"']+)["']/i);
  if (!m) return '';
  const href = m[1].trim();
  if (/^https?:\/\//i.test(href)) return href;
  return `https://mentari.unpam.ac.id${href.startsWith('/') ? '' : '/'}${href}`;
}

/**
 * Ekstrak daftar item ujian (UTS/UAS) dari satu response `/api/user-course/{courseCode}`.
 */
export function extractExamItems(course, cData, courseLecturer = '', semesterLabel = '', apiProdiList = []) {
  const meta = parseCourseMeta(course);
  const rawSections = Array.isArray(cData) ? cData : (cData?.data || []);
  const lecturer = String(courseLecturer || course?.nama_dosen || cData?.nama_dosen || '').trim();
  const resolvedSemester = semesterLabel || formatSemesterCode(course?.id_semester_registrasi);
  const items = [];

  for (const section of rawSections) {
    const examType = classifyExamSection(section);
    if (!examType) continue;

    const subSections = Array.isArray(section.sub_section) ? section.sub_section : [];
    for (const sub of subSections) {
      const tipe = String(sub?.tipe || sub?.kode_template || '').trim().toUpperCase();
      if (tipe === 'OTHER' && !sub?.file && !sub?.konten && !sub?.link) continue;

      const subId = String(sub?.id || '').trim();
      const title = String(sub?.judul || sub?.nama_sub_section || `${examType} ${meta.title}`).trim();
      const instructionsText = stripHtmlToText(sub?.konten || '');
      const endAt = sub?.setting_availability?.end_at || null;
      const startAt = sub?.setting_availability?.start_at || null;
      const deadline = parseIndonesianDeadline(instructionsText, endAt);
      const hints = extractInstructionHints(instructionsText);
      const questionFileUrl = sub?.file ? buildFileUrl(sub.file) : '';
      const externalLink = sub?.link && /^https?:\/\//i.test(String(sub.link).trim())
        ? String(sub.link).trim()
        : '';

      let actionUrl = `https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(meta.courseCode)}?accord_pertemuan=${encodeURIComponent(section.kode_section || examType)}`;
      if (tipe === 'ASSIGNMENT' && subId) {
        actionUrl = `https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(meta.courseCode)}/assignment/${encodeURIComponent(subId)}`;
      } else if (tipe === 'QUIZ' && subId) {
        actionUrl = `https://mentari.unpam.ac.id/u-courses/${encodeURIComponent(meta.courseCode)}/exam/${encodeURIComponent(subId)}`;
      } else if (externalLink) {
        actionUrl = externalLink;
      }

      const isCompleted = Boolean(
        sub?.completion === true ||
        sub?.completion === 1 ||
        sub?.completion === '1' ||
        sub?.completion === 'true'
      );

      const resolvedKelas = meta.kelas || String(course?.id_kelas || '').trim();
      const studentSemester = extractSemesterNumberFromClass(resolvedKelas);
      const prodiId = extractCourseProdiCode(course);
      const prodiName = resolveProdiName(prodiId, apiProdiList, resolvedKelas);

      items.push({
        id: subId || `${meta.courseCode}-${examType}-${items.length}`,
        examType,
        courseCode: meta.courseCode,
        courseTitle: meta.title,
        sks: meta.sks || (course?.sks ? String(course.sks) : ''),
        kelas: resolvedKelas,
        studentSemester,
        prodiId,
        prodiName,
        semesterLabel: resolvedSemester,
        lecturer,
        sectionCode: String(section.kode_section || examType),
        sectionName: String(section.nama_section || examType),
        subSectionId: subId,
        tipe: tipe || 'ASSIGNMENT',
        title,
        instructionsText,
        hints,
        deadline,
        startAt,
        endAt,
        questionFileId: sub?.file ? String(sub.file).trim() : '',
        questionFileUrl,
        actionUrl,
        completion: isCompleted,
        warningAlert: sub?.warningAlert ? String(sub.warningAlert).trim() : '',
        status: isCompleted ? 'SUBMITTED' : 'PENDING',
        grade: null,
        gradeComment: null,
        gradeAt: null,
        submittedAt: null,
        submittedFileUrl: '',
        createdAt: null
      });
    }
  }

  return items;
}

/**
 * Gabungkan respon detail dari `GET /api/assignment/{subSectionId}` ke objek examItem.
 */
export function mergeAssignmentStatus(examItem, apiData) {
  if (!examItem || !apiData || typeof apiData !== 'object') return examItem;

  const entry = Array.isArray(apiData.data) && apiData.data.length > 0 ? apiData.data[0] : null;
  const assignment = entry?.assignment && typeof entry.assignment === 'object' ? entry.assignment : null;
  const createdAt = apiData.createdAt || examItem.createdAt || null;

  let status = examItem.completion ? 'SUBMITTED' : 'PENDING';
  let grade = null;
  let gradeComment = null;
  let gradeAt = null;
  let submittedAt = null;
  let submittedFileUrl = '';

  if (assignment) {
    grade = assignment.grade !== undefined && assignment.grade !== null && assignment.grade !== ''
      ? String(assignment.grade)
      : null;
    gradeComment = assignment.gradeComment ? String(assignment.gradeComment).trim() : null;
    gradeAt = assignment.gradeAt || null;
    submittedAt = assignment.createdAt || null;

    if (Array.isArray(assignment.files) && assignment.files.length > 0) {
      submittedFileUrl = buildFileUrl(assignment.files[0]);
    } else if (assignment.konten) {
      submittedFileUrl = extractFileHrefFromHtml(assignment.konten);
    }

    status = grade !== null ? 'GRADED' : 'SUBMITTED';
  }

  return {
    ...examItem,
    status,
    grade,
    gradeComment,
    gradeAt,
    submittedAt,
    submittedFileUrl,
    createdAt
  };
}

/**
 * Deteksi apakah mahasiswa sedang berada dalam periode UTS/UAS aktif (mencegah false positive UTS lama).
 */
export function detectActiveExamPeriod(examItems, nowMs = Date.now()) {
  const list = Array.isArray(examItems) ? examItems : [];
  const FOURTEEN_DAYS_MS = 14 * 24 * 60 * 60 * 1000;
  const ONE_DAY_MS = 24 * 60 * 60 * 1000;

  const isRecentOrUpcoming = (item) => {
    const deadlineTs = item?.deadline?.timestamp || null;
    const createdTs = item?.createdAt ? Date.parse(item.createdAt) : NaN;

    if (item.status === 'PENDING') {
      if (deadlineTs && (nowMs - deadlineTs) > FOURTEEN_DAYS_MS) return false;
      return true;
    }
    if (deadlineTs && (deadlineTs + ONE_DAY_MS) >= nowMs) return true;
    if (Number.isFinite(createdTs) && (nowMs - createdTs) <= FOURTEEN_DAYS_MS) return true;
    return false;
  };

  const activeItems = list.filter(isRecentOrUpcoming);
  const activeUas = activeItems.filter(i => i.examType === 'UAS');
  const activeUts = activeItems.filter(i => i.examType === 'UTS');

  let activePeriod = null;
  if (activeUas.length > 0) activePeriod = 'UAS';
  else if (activeUts.length > 0) activePeriod = 'UTS';

  const periodItems = activePeriod
    ? activeItems.filter(i => i.examType === activePeriod)
    : [];

  return {
    activePeriod,
    activeItems,
    periodItems,
    pendingCount: list.filter(i => i.status === 'PENDING').length,
    periodPendingCount: periodItems.filter(i => i.status === 'PENDING').length,
    submittedCount: list.filter(i => i.status === 'SUBMITTED').length,
    gradedCount: list.filter(i => i.status === 'GRADED').length,
    totalCount: list.length
  };
}
