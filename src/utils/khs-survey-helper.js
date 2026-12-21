/**
 * Helper murni untuk Kuesioner Penilaian Dosen KHS My UNPAM.
 * Mencocokkan mata kuliah KHS ke cache Mentari, memetakan skala 1..4 Quasar,
 * serta menyusun dan mem-parse batch prompt JSON untuk Mode AI.
 */

export const KHS_SURVEY_MODES = [
  {
    id: 'scale_1',
    label: 'Skala 1',
    shortLabel: '1',
    scale: 1,
    desc: 'Kurang / Tidak Pernah / Tidak Mampu'
  },
  {
    id: 'scale_2',
    label: 'Skala 2',
    shortLabel: '2',
    scale: 2,
    desc: 'Cukup / Kadang-kadang / Kurang Mampu'
  },
  {
    id: 'scale_3',
    label: 'Skala 3',
    shortLabel: '3',
    scale: 3,
    desc: 'Baik / Sering / Mampu'
  },
  {
    id: 'scale_4',
    label: 'Skala 4',
    shortLabel: '4',
    scale: 4,
    desc: 'Sangat Baik / Selalu / Sangat Mampu'
  },
  {
    id: 'ai',
    label: 'Mode AI',
    shortLabel: 'AI',
    scale: null,
    desc: 'Analisis dari data Mentari & catatan singkat'
  }
];

export const KHS_AI_STYLES = [
  {
    id: 'proportional',
    label: 'Proporsional (Min. Skala 2, Rekomendasi)',
    minScale: 2
  },
  {
    id: 'strict',
    label: 'Ketat Berbasis LMS (Skala 1-4)',
    minScale: 1
  }
];

function normalizeTitle(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

export function getCourseNoteKey({ courseCode = '', courseTitle = '' } = {}) {
  const cleanCode = String(courseCode || '').trim().toUpperCase();
  if (cleanCode) return cleanCode;
  return normalizeTitle(courseTitle);
}

export function findMatchingCourseIndex(catalog, targetKey) {
  if (!Array.isArray(catalog) || catalog.length === 0) return -1;
  const norm = String(targetKey || '').trim().toUpperCase();
  if (!norm) return 0;
  const idx = catalog.findIndex((item) => {
    const itemKey = String(item?.key || '').trim().toUpperCase();
    const derivedKey = getCourseNoteKey(item).toUpperCase();
    return itemKey === norm || derivedKey === norm;
  });
  return idx >= 0 ? idx : 0;
}

export function filterBatchPending(catalog, excludedKeys) {
  if (!Array.isArray(catalog) || catalog.length === 0) return [];
  const excluded = excludedKeys instanceof Set
    ? excludedKeys
    : new Set(Array.isArray(excludedKeys) ? excludedKeys : []);
  return catalog.filter((item) => {
    const key = String(item?.key || getCourseNoteKey(item) || '').trim();
    return !excluded.has(key);
  });
}

export function applyCourseQueueOrder(items, orderedKeys) {
  if (!Array.isArray(items) || items.length === 0) return [];
  const byKey = new Map();
  items.forEach((item) => {
    const key = String(item?.key || getCourseNoteKey(item) || '').trim();
    if (key && !byKey.has(key)) byKey.set(key, item);
  });

  const out = [];
  const used = new Set();
  if (Array.isArray(orderedKeys)) {
    orderedKeys.forEach((rawKey) => {
      const key = String(rawKey || '').trim();
      if (!key || used.has(key) || !byKey.has(key)) return;
      used.add(key);
      out.push(byKey.get(key));
    });
  }
  items.forEach((item) => {
    const key = String(item?.key || getCourseNoteKey(item) || '').trim();
    if (!key || used.has(key)) return;
    used.add(key);
    out.push(item);
  });
  return out;
}

export function reorderCourseKeys(keys, fromIndex, toIndex) {
  const list = Array.isArray(keys) ? keys.slice() : [];
  if (list.length <= 1) return list;
  const from = Math.trunc(Number(fromIndex));
  const toRaw = Math.trunc(Number(toIndex));
  if (!Number.isFinite(from) || !Number.isFinite(toRaw)) return list;
  if (from < 0 || from >= list.length) return list;
  const to = Math.max(0, Math.min(list.length - 1, toRaw));
  if (from === to) return list;
  const [moved] = list.splice(from, 1);
  list.splice(to, 0, moved);
  return list;
}

export function formatScaleDistribution(scales) {
  const counts = { 1: 0, 2: 0, 3: 0, 4: 0 };
  (Array.isArray(scales) ? scales : []).forEach((s) => {
    const num = Math.min(4, Math.max(1, Math.round(Number(s) || 0)));
    if (counts[num] !== undefined) counts[num] += 1;
  });
  const parts = [];
  for (let sc = 1; sc <= 4; sc++) {
    if (counts[sc] > 0) parts.push(`${counts[sc]}x Skala ${sc}`);
  }
  return parts.length > 0 ? parts.join(', ') : '-';
}

export function resolveCourseNote(courseNotesMap, course = {}) {
  if (!courseNotesMap || typeof courseNotesMap !== 'object') return '';
  const key = getCourseNoteKey(course);
  if (key && typeof courseNotesMap[key] === 'string' && courseNotesMap[key].trim()) {
    return courseNotesMap[key].trim();
  }
  return typeof courseNotesMap.__global__ === 'string' ? courseNotesMap.__global__.trim() : '';
}

export function extractMentariCourseEvidence(storageSnapshot, { courseCode = '', courseTitle = '' } = {}) {
  const cleanCode = String(courseCode || '').trim().toUpperCase();
  const normTitle = normalizeTitle(courseTitle);

  const caches = [];
  if (storageSnapshot && typeof storageSnapshot === 'object') {
    for (const [key, val] of Object.entries(storageSnapshot)) {
      if (!key.startsWith('mentari_cached_data_') || !val || typeof val !== 'object') continue;
      if (Array.isArray(val.courses) && val.courses.length > 0) {
        caches.push(val);
      }
    }
    caches.sort((a, b) => Number(b.updatedAt || b.lastSyncedAt || 0) - Number(a.updatedAt || a.lastSyncedAt || 0));
  }

  const syncedCoursesCount = caches.length > 0 ? caches[0].courses.length : 0;
  const cacheAvailable = syncedCoursesCount > 0;

  let emptySummary = 'Cache Mentari belum tersinkron. Buka mentari.unpam.ac.id sekali agar data materi dan forum terbaca.';
  if (cacheAvailable && !cleanCode && !normTitle) {
    emptySummary = `Cache Mentari tersinkron (${syncedCoursesCount} mata kuliah). Pilih mata kuliah atau klik Isi Matkul Aktif.`;
  } else if (cacheAvailable) {
    emptySummary = `Cache Mentari tersinkron (${syncedCoursesCount} mata kuliah), mata kuliah ini belum cocok di cache.`;
  }

  const empty = {
    matched: false,
    cacheAvailable,
    syncedCoursesCount,
    courseCode: cleanCode,
    fullCourseCode: '',
    courseTitle: String(courseTitle || '').trim(),
    lecturer: '',
    kelas: '',
    totalMeetings: 0,
    meetingsWithMaterials: 0,
    materialCount: 0,
    activeForumsCount: 0,
    unavailableForumsCount: 0,
    examCount: 0,
    gradedExamCount: 0,
    hasExamGradeComment: false,
    summaryLines: [emptySummary]
  };

  if (!cacheAvailable || (!cleanCode && !normTitle)) return empty;

  for (const cache of caches) {
    const matchedCourse = cache.courses.find((c) => {
      const fullCode = String(c?.kode_course || c?.kode || '').toUpperCase();
      const idMk = String(c?.id_mata_kuliah || '').toUpperCase();
      if (cleanCode && (idMk === cleanCode || fullCode.includes(cleanCode))) {
        return true;
      }
      if (normTitle) {
        const cTitle = normalizeTitle(c?.nama_mata_kuliah || String(c?.coursename || '').split('#')[0].replace(/^\[\d+\]\s*/, ''));
        if (cTitle && (cTitle === normTitle || cTitle.includes(normTitle) || normTitle.includes(cTitle))) {
          return true;
        }
      }
      return false;
    });

    if (!matchedCourse) continue;

    const fullCourseCode = String(matchedCourse.kode_course || matchedCourse.kode || '');
    const details = cache.courseDetails?.[fullCourseCode] || null;
    const forumsMeta = cache.courseForumsMeta?.[fullCourseCode] || null;
    const examItems = Array.isArray(cache.examItems)
      ? cache.examItems.filter((ex) => String(ex?.courseCode || '') === fullCourseCode)
      : [];

    const sections = Array.isArray(details?.sections)
      ? details.sections.filter((s) => !s?.isExamSection)
      : [];
    const totalMeetings = details?.progress?.totalMeetings || sections.length;
    let meetingsWithMaterials = 0;
    let materialCount = 0;
    for (const s of sections) {
      const mats = Array.isArray(s?.materials) ? s.materials.length : 0;
      if (mats > 0 || s?.hasMaterials) meetingsWithMaterials += 1;
      materialCount += mats;
    }

    const activeForumsCount = Number(forumsMeta?.activeCount || 0);
    const unavailableForumsCount = Array.isArray(forumsMeta?.unavailableMeetings)
      ? forumsMeta.unavailableMeetings.length
      : 0;
    const examCount = examItems.length;
    const gradedExamCount = examItems.filter((ex) => ex?.status === 'GRADED').length;
    const hasExamGradeComment = examItems.some((ex) => Boolean(ex?.gradeComment));

    const lecturer = String(
      matchedCourse.nama_dosen ||
      examItems.find((ex) => ex?.lecturer)?.lecturer ||
      ''
    ).trim();
    const resolvedTitle = String(
      details?.title ||
      matchedCourse.nama_mata_kuliah ||
      courseTitle ||
      fullCourseCode
    ).trim();
    const kelas = String(details?.kelas || matchedCourse.id_kelas || '').trim();

    const summaryLines = [];
    if (lecturer) summaryLines.push(`Dosen: ${lecturer}`);
    summaryLines.push(`Materi LMS: ${meetingsWithMaterials}/${totalMeetings || 0} pertemuan berisi materi (${materialCount} berkas/tautan)`);
    summaryLines.push(`Forum Diskusi: ${activeForumsCount} aktif, ${unavailableForumsCount} belum dibuka`);
    if (examCount > 0) {
      summaryLines.push(`Ujian UTS/UAS: ${gradedExamCount}/${examCount} sudah dinilai${hasExamGradeComment ? ' (ada catatan dosen)' : ''}`);
    }

    return {
      matched: true,
      cacheAvailable: true,
      syncedCoursesCount,
      courseCode: cleanCode || String(matchedCourse.id_mata_kuliah || '').toUpperCase(),
      fullCourseCode,
      courseTitle: resolvedTitle,
      lecturer,
      kelas,
      totalMeetings,
      meetingsWithMaterials,
      materialCount,
      activeForumsCount,
      unavailableForumsCount,
      examCount,
      gradedExamCount,
      hasExamGradeComment,
      summaryLines
    };
  }

  return empty;
}

const SCALE_LABEL_PATTERNS = [
  { scale: 1, tests: ['tidak pernah', 'tidak mampu', 'sangat tidak', 'kurang sekali', 'sangat kurang'] },
  { scale: 2, tests: ['kadang-kadang', 'kadang kadang', 'kurang mampu', 'tidak mampu seluruhnya', 'cukup'] },
  { scale: 3, tests: ['sering', 'mampu', 'baik'] },
  { scale: 4, tests: ['selalu', 'sangat mampu', 'sangat baik', 'sangat setuju', 'sangat puas'] }
];

/**
 * Pilih indeks opsi radio (0..n-1) paling cocok dengan skala 1..4 My UNPAM.
 */
export function pickOptionIndexForScale(optionLabels, scale1to4) {
  const labels = Array.isArray(optionLabels) ? optionLabels : [];
  if (labels.length === 0) return -1;

  const targetScale = Math.min(4, Math.max(1, Math.round(Number(scale1to4) || 4)));

  // Prioritaskan kecocokan spesifik dari skala tinggi ke rendah agar "sangat mampu" tidak tertimpa "mampu".
  const checkOrder = targetScale === 4
    ? [4]
    : (targetScale === 2 ? [2] : (targetScale === 1 ? [1] : [3]));

  for (const s of checkOrder) {
    const entry = SCALE_LABEL_PATTERNS.find((x) => x.scale === s);
    if (!entry) continue;
    for (let i = 0; i < labels.length; i++) {
      const lower = String(labels[i] || '').toLowerCase().trim();
      if (s === 3 && (lower.includes('sangat mampu') || lower.includes('sangat baik') || lower.includes('kurang mampu') || lower.includes('tidak mampu'))) {
        continue;
      }
      if (s === 1 && lower.includes('sangat')) {
        continue;
      }
      if (s === 2 && lower.includes('sangat')) {
        continue;
      }
      if (entry.tests.some((kw) => lower === kw || lower.includes(kw))) {
        return i;
      }
    }
  }

  // Fallback posisi proporsional jika label belum dikenal.
  return Math.min(labels.length - 1, Math.max(0, targetScale - 1));
}

/**
 * Susun prompt batch JSON untuk menilai seluruh pertanyaan dalam satu step kuesioner.
 */
export function buildKhsAiBatchPrompt({
  courseTitle = '',
  courseCode = '',
  stepTitle = '',
  stepIndex = 1,
  totalSteps = 6,
  questions = [],
  mentariEvidence = null,
  studentNote = '',
  aiStyle = 'proportional'
}) {
  const isProportional = aiStyle !== 'strict';
  const styleRule = isProportional
    ? '- Mode Proporsional (minimal Skala 2): JANGAN memberi Skala 1 hanya karena berkas tidak diunggah ke LMS, sebab dosen bisa membagikan materi di luar LMS (grup chat/tatap muka). Turunkan ke Skala 2 atau 3 jika data LMS minim atau ada catatan minus dari mahasiswa.'
    : '- Mode Ketat Berbasis LMS (Skala 1-4): Gunakan skala 1 sampai 4 penuh secara ketat sesuai bukti LMS Mentari dan catatan mahasiswa.';

  const systemInstruction = [
    'Anda membantu mahasiswa Universitas Pamulang mengisi kuesioner evaluasi dosen KHS secara objektif dan proporsional.',
    'Skala: 1 = Tidak Pernah/Tidak Mampu/Kurang, 2 = Kadang-kadang/Kurang Mampu/Cukup, 3 = Sering/Mampu/Baik, 4 = Selalu/Sangat Mampu/Sangat Baik.',
    'Aturan penilaian:',
    '- Pertanyaan daring, LMS, materi, RPS, forum, dan penilaian mengacu pada data Mentari yang diberikan.',
    '- Pertanyaan tatap muka/luring mengacu pada catatan singkat mahasiswa. Jika catatan mahasiswa kosong, beri skor wajar 3 atau 4 secara seimbang tanpa mengarang keluhan negatif.',
    styleRule,
    '- Keluarkan HANYA JSON valid tanpa markdown dengan format: {"answers":[{"index":0,"scale":4}],"reason":"Alasan singkat 1 kalimat merujuk data Mentari atau catatan."}'
  ].join('\n');

  const evidenceBlock = mentariEvidence?.matched
    ? mentariEvidence.summaryLines.map((l) => `- ${l}`).join('\n')
    : '- Data LMS Mentari belum tersinkron di cache lokal.';

  const noteBlock = String(studentNote || '').trim()
    ? String(studentNote).trim()
    : '(Tidak ada catatan tambahan dari mahasiswa)';

  const qLines = (Array.isArray(questions) ? questions : []).map((q, idx) => {
    const opts = Array.isArray(q.options) ? q.options.join(' | ') : '1 | 2 | 3 | 4';
    return `${idx}. ${q.text} [Opsi: ${opts}]`;
  }).join('\n');

  const prompt = [
    `Mata Kuliah: ${courseTitle || '-'}${courseCode ? ` (${courseCode})` : ''}`,
    `Tahap ${stepIndex}/${totalSteps}: ${stepTitle || 'Evaluasi Dosen'}`,
    '',
    'Data Objektif LMS Mentari:',
    evidenceBlock,
    '',
    `Catatan Mahasiswa (luring/pengalaman langsung): ${noteBlock}`,
    '',
    'Daftar Pertanyaan:',
    qLines,
    '',
    `Kembalikan JSON dengan tepat ${questions.length} item di array "answers" (index 0 sampai ${Math.max(0, questions.length - 1)}) dan satu field string "reason" singkat (1 kalimat).`
  ].join('\n');

  return { systemInstruction, prompt };
}

/**
 * Parse respon batch AI menjadi array skor integer (minScale..4) sepanjang questionCount.
 */
export function parseKhsAiBatchResponse(rawText, questionCount, fallbackScale = 4, { minScale = 1 } = {}) {
  const count = Math.max(0, Number(questionCount) || 0);
  const safeMin = Math.min(4, Math.max(1, Math.round(Number(minScale) || 1)));
  const safeFallback = Math.min(4, Math.max(safeMin, Math.round(Number(fallbackScale) || 4)));
  const scales = new Array(count).fill(safeFallback);

  if (count === 0) {
    return { ok: true, scales, usedFallbackCount: 0, reason: '' };
  }

  let cleaned = String(rawText || '').trim();
  const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch) cleaned = fenceMatch[1].trim();

  let parsed = null;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    const objMatch = cleaned.match(/\{[\s\S]*\}|\[[\s\S]*\]/);
    if (objMatch) {
      try {
        parsed = JSON.parse(objMatch[0]);
      } catch {}
    }
  }

  if (!parsed) {
    return { ok: false, scales, usedFallbackCount: count, reason: '' };
  }

  const filled = new Set();
  const clampScale = (v) => {
    const num = Number(v);
    if (!Number.isFinite(num)) return null;
    return Math.min(4, Math.max(safeMin, Math.round(num)));
  };

  if (Array.isArray(parsed)) {
    for (let i = 0; i < Math.min(count, parsed.length); i++) {
      const item = parsed[i];
      if (item && typeof item === 'object') {
        const idx = Number.isInteger(item.index) ? item.index : i;
        const sc = clampScale(item.scale ?? item.score ?? item.value);
        if (idx >= 0 && idx < count && sc !== null) {
          scales[idx] = sc;
          filled.add(idx);
        }
      } else {
        const sc = clampScale(item);
        if (sc !== null) {
          scales[i] = sc;
          filled.add(i);
        }
      }
    }
  } else if (parsed && Array.isArray(parsed.answers)) {
    parsed.answers.forEach((item, pos) => {
      if (item && typeof item === 'object') {
        const idx = Number.isInteger(item.index) ? item.index : pos;
        const sc = clampScale(item.scale ?? item.score ?? item.value);
        if (idx >= 0 && idx < count && sc !== null) {
          scales[idx] = sc;
          filled.add(idx);
        }
      } else {
        const sc = clampScale(item);
        if (pos < count && sc !== null) {
          scales[pos] = sc;
          filled.add(pos);
        }
      }
    });
  }

  const reason = (parsed && !Array.isArray(parsed) && typeof parsed.reason === 'string')
    ? parsed.reason.trim().replace(/\s+/g, ' ').slice(0, 180)
    : '';
  const usedFallbackCount = count - filled.size;
  return {
    ok: filled.size > 0,
    scales,
    usedFallbackCount,
    reason
  };
}
