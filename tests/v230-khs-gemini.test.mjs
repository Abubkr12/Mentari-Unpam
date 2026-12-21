import test from 'node:test';
import assert from 'node:assert/strict';

import {
  DEFAULT_FREE_MODEL,
  ACTIVE_FREE_MODELS,
  getSupportedThinkingLevels,
  resolveThinkingLevelForModel
} from '../src/utils/models.js';
import {
  KHS_SURVEY_MODES,
  KHS_AI_STYLES,
  getCourseNoteKey,
  resolveCourseNote,
  findMatchingCourseIndex,
  filterBatchPending,
  applyCourseQueueOrder,
  reorderCourseKeys,
  formatScaleDistribution,
  extractMentariCourseEvidence,
  pickOptionIndexForScale,
  buildKhsAiBatchPrompt,
  parseKhsAiBatchResponse
} from '../src/utils/khs-survey-helper.js';
import { Storage } from '../src/utils/storage.js';
import { ThemeHelper } from '../src/utils/theme.js';

test('Gemini model registry sets 3.5 Flash-Lite default and includes Gemini Helium with 5 efforts', () => {
  assert.equal(DEFAULT_FREE_MODEL, 'gemini-3.5-flash-lite');
  const helium = ACTIVE_FREE_MODELS.find((m) => m.id === 'gemini-helium');
  assert.ok(helium);
  assert.deepEqual(getSupportedThinkingLevels('gemini-helium'), ['minimal', 'low', 'medium', 'high', 'xhigh']);
  assert.equal(resolveThinkingLevelForModel('gemini-helium', 'minimal'), 'minimal');
  assert.equal(resolveThinkingLevelForModel('gemini-helium', 'xhigh'), 'xhigh');
  assert.equal(resolveThinkingLevelForModel('gemini-3.5-flash-lite', 'xhigh'), 'high');
});

test('KHS_SURVEY_MODES exposes 5 choices including AI mode', () => {
  assert.equal(KHS_SURVEY_MODES.length, 5);
  assert.deepEqual(
    KHS_SURVEY_MODES.map((m) => m.id),
    ['scale_1', 'scale_2', 'scale_3', 'scale_4', 'ai']
  );
});

test('extractMentariCourseEvidence matches KHS course code to Mentari cache metrics', () => {
  const storageSnapshot = {
    mentari_cached_data_241012450045: {
      updatedAt: 2000,
      courses: [
        {
          kode_course: '20261-04GSDE003-22GSD0193',
          id_mata_kuliah: '22GSD0193',
          nama_mata_kuliah: 'Pendidikan IPS SD',
          id_kelas: '04GSDE003',
          nama_dosen: 'Dosen Contoh M.Pd.'
        }
      ],
      courseDetails: {
        '20261-04GSDE003-22GSD0193': {
          title: 'Pendidikan IPS SD',
          kelas: '04GSDE003',
          progress: { totalMeetings: 2 },
          sections: [
            { isExamSection: false, hasMaterials: true, materials: [{ id: 'm1' }, { id: 'm2' }] },
            { isExamSection: false, hasMaterials: false, materials: [] },
            { isExamSection: true, hasMaterials: true, materials: [{ id: 'u1' }] }
          ]
        }
      },
      courseForumsMeta: {
        '20261-04GSDE003-22GSD0193': {
          activeCount: 14,
          unavailableMeetings: [15]
        }
      },
      examItems: [
        { courseCode: '20261-04GSDE003-22GSD0193', status: 'GRADED', gradeComment: 'Baik' }
      ]
    }
  };

  const ev = extractMentariCourseEvidence(storageSnapshot, {
    courseCode: '22GSD0193',
    courseTitle: 'Pendidikan IPS SD'
  });

  assert.equal(ev.matched, true);
  assert.equal(ev.lecturer, 'Dosen Contoh M.Pd.');
  assert.equal(ev.meetingsWithMaterials, 1);
  assert.equal(ev.materialCount, 2);
  assert.equal(ev.activeForumsCount, 14);
  assert.equal(ev.unavailableForumsCount, 1);
  assert.equal(ev.gradedExamCount, 1);
  assert.equal(ev.hasExamGradeComment, true);
});

test('pickOptionIndexForScale maps both My UNPAM Quasar label sets accurately', () => {
  const freqLabels = ['Tidak Pernah', 'Kadang-kadang', 'Sering', 'Selalu'];
  assert.equal(pickOptionIndexForScale(freqLabels, 1), 0);
  assert.equal(pickOptionIndexForScale(freqLabels, 2), 1);
  assert.equal(pickOptionIndexForScale(freqLabels, 3), 2);
  assert.equal(pickOptionIndexForScale(freqLabels, 4), 3);

  const abilityLabels = ['Tidak Mampu', 'Kurang Mampu', 'Mampu', 'Sangat Mampu'];
  assert.equal(pickOptionIndexForScale(abilityLabels, 1), 0);
  assert.equal(pickOptionIndexForScale(abilityLabels, 2), 1);
  assert.equal(pickOptionIndexForScale(abilityLabels, 3), 2);
  assert.equal(pickOptionIndexForScale(abilityLabels, 4), 3);
});

test('buildKhsAiBatchPrompt and parseKhsAiBatchResponse handle valid, fenced, array, and fallback outputs', () => {
  const { systemInstruction, prompt } = buildKhsAiBatchPrompt({
    courseTitle: 'Pendidikan IPS SD',
    courseCode: '22GSD0193',
    stepTitle: 'PEMBELAJARAN DARING',
    stepIndex: 2,
    totalSteps: 6,
    questions: [
      { text: 'Dosen menggunakan LMS', options: ['Tidak Pernah', 'Kadang-kadang', 'Sering', 'Selalu'] },
      { text: 'Dosen mengunggah materi', options: ['Tidak Pernah', 'Kadang-kadang', 'Sering', 'Selalu'] }
    ],
    mentariEvidence: { matched: true, summaryLines: ['Materi LMS: 10/14 pertemuan'] },
    studentNote: 'Selalu responsif di grup'
  });
  assert.ok(systemInstruction.includes('HANYA JSON valid'));
  assert.ok(prompt.includes('Materi LMS: 10/14 pertemuan'));
  assert.ok(prompt.includes('Selalu responsif di grup'));

  const valid = parseKhsAiBatchResponse('{"answers":[{"index":0,"scale":4},{"index":1,"scale":3}]}', 2, 4);
  assert.equal(valid.ok, true);
  assert.deepEqual(valid.scales, [4, 3]);
  assert.equal(valid.usedFallbackCount, 0);

  const fenced = parseKhsAiBatchResponse('```json\n{"answers":[{"index":0,"scale":5},{"index":1,"scale":0}]}\n```', 2, 3);
  assert.equal(fenced.ok, true);
  assert.deepEqual(fenced.scales, [4, 1]);

  const arrayFmt = parseKhsAiBatchResponse('[3, 4]', 2, 4);
  assert.equal(arrayFmt.ok, true);
  assert.deepEqual(arrayFmt.scales, [3, 4]);

  const broken = parseKhsAiBatchResponse('Maaf tidak bisa memproses', 2, 3);
  assert.equal(broken.ok, false);
  assert.deepEqual(broken.scales, [3, 3]);
  assert.equal(broken.usedFallbackCount, 2);
});

test('Storage.sendMessage and Storage.onChanged handle invalidated extension context cleanly', async () => {
  const prevChrome = globalThis.chrome;
  try {
    globalThis.chrome = {
      runtime: { id: '' },
      storage: { onChanged: { addListener: () => {} } }
    };
    assert.deepEqual(await Storage.sendMessage({ action: 'ping' }, { ok: false }), { ok: false });
    assert.equal(Storage.onChanged(() => {}), false);

    globalThis.chrome = {
      runtime: {
        id: 'test-ext-id',
        sendMessage: () => {
          throw new Error('Extension context invalidated.');
        }
      },
      storage: {
        onChanged: {
          addListener: () => {
            throw new Error('Extension context invalidated.');
          }
        }
      }
    };
    assert.deepEqual(await Storage.sendMessage({ action: 'ping' }, { ok: false }), { ok: false });
    assert.equal(Storage.onChanged(() => {}), false);

    globalThis.chrome = {
      runtime: {
        id: 'test-ext-id',
        lastError: { message: 'Could not establish connection.' },
        sendMessage: (_payload, cb) => cb({ ok: true })
      },
      storage: { onChanged: { addListener: () => {} } }
    };
    assert.deepEqual(await Storage.sendMessage({ action: 'ping' }, { ok: false }), { ok: false });
    assert.equal(Storage.onChanged(() => {}), true);
  } finally {
    if (prevChrome === undefined) {
      delete globalThis.chrome;
    } else {
      globalThis.chrome = prevChrome;
    }
  }
});

test('extractMentariCourseEvidence reports honest cache availability when no course selected', () => {
  const withCache = {
    mentari_cached_data_241012450045: {
      updatedAt: 5000,
      courses: [
        { kode_course: '20261-04GSDE003-22GSD0193', id_mata_kuliah: '22GSD0193', nama_mata_kuliah: 'Pendidikan IPS SD' },
        { kode_course: '20261-04GSDE003-22GSD0183', id_mata_kuliah: '22GSD0183', nama_mata_kuliah: 'Pendidikan IPA SD' }
      ]
    }
  };
  const noSelection = extractMentariCourseEvidence(withCache, { courseCode: '', courseTitle: '' });
  assert.equal(noSelection.matched, false);
  assert.equal(noSelection.cacheAvailable, true);
  assert.equal(noSelection.syncedCoursesCount, 2);
  assert.ok(noSelection.summaryLines[0].includes('tersinkron (2 mata kuliah)'));

  const noMatch = extractMentariCourseEvidence(withCache, { courseCode: '99XYZ0001', courseTitle: 'Matkul Lain' });
  assert.equal(noMatch.matched, false);
  assert.equal(noMatch.cacheAvailable, true);
  assert.ok(noMatch.summaryLines[0].includes('belum cocok'));

  const emptyCache = extractMentariCourseEvidence({}, { courseCode: '', courseTitle: '' });
  assert.equal(emptyCache.cacheAvailable, false);
  assert.equal(emptyCache.syncedCoursesCount, 0);
  assert.ok(emptyCache.summaryLines[0].includes('belum tersinkron'));
});

test('getCourseNoteKey and resolveCourseNote isolate per-course notes with optional global fallback', () => {
  assert.equal(getCourseNoteKey({ courseCode: '22gsd0183', courseTitle: 'Pendidikan IPA SD' }), '22GSD0183');
  assert.equal(getCourseNoteKey({ courseCode: '', courseTitle: 'Statistika Pendidikan!' }), 'statistika pendidikan');

  const notes = {
    '22GSD0183': 'Sangat disiplin dan aktif diskusi',
    '22GSD0193': 'Materi luring ringkas',
    __global__: 'Dosen cukup responsif'
  };

  assert.equal(resolveCourseNote(notes, { courseCode: '22GSD0183', courseTitle: 'Pendidikan IPA SD' }), 'Sangat disiplin dan aktif diskusi');
  assert.equal(resolveCourseNote(notes, { courseCode: '22GSD0193', courseTitle: 'Pendidikan IPS SD' }), 'Materi luring ringkas');
  assert.equal(resolveCourseNote(notes, { courseCode: '22GSD0173', courseTitle: 'Bahasa Indonesia' }), 'Dosen cukup responsif');
  assert.equal(resolveCourseNote({ '22GSD0183': 'Khusus A' }, { courseCode: '22GSD0173', courseTitle: 'B' }), '');
});

test('ThemeHelper supports system, light, and dark preferences cleanly', async () => {
  const prevChrome = globalThis.chrome;
  const prevWindow = globalThis.window;
  const mem = {};
  try {
    globalThis.chrome = {
      runtime: { id: 'test-ext-id' },
      storage: {
        local: {
          get: (keys, cb) => {
            const list = Array.isArray(keys) ? keys : [keys];
            const out = {};
            list.forEach((k) => { if (k in mem) out[k] = mem[k]; });
            cb(out);
          },
          set: (items, cb) => {
            Object.assign(mem, items);
            cb?.();
          }
        }
      }
    };
    globalThis.window = {
      matchMedia: () => ({ matches: true }),
      dispatchEvent: () => {}
    };

    assert.equal(await ThemeHelper.getThemePreference(), 'system');
    assert.equal(await ThemeHelper.getEffectiveTheme(), 'dark');

    await ThemeHelper.setThemePreference('light');
    assert.equal(await ThemeHelper.getThemePreference(), 'light');
    assert.equal(await ThemeHelper.getEffectiveTheme(), 'light');

    await ThemeHelper.setThemePreference('system');
    assert.equal(await ThemeHelper.getThemePreference(), 'system');
    assert.equal(await ThemeHelper.getEffectiveTheme(), 'dark');
  } finally {
    if (prevChrome === undefined) delete globalThis.chrome;
    else globalThis.chrome = prevChrome;
    if (prevWindow === undefined) delete globalThis.window;
    else globalThis.window = prevWindow;
  }
});

test('findMatchingCourseIndex and filterBatchPending target selected courses accurately', () => {
  const catalog = [
    { key: '22GSD0163', courseCode: '22GSD0163', courseTitle: 'Pembelajaran Matematika SD' },
    { key: '22GSD0222', courseCode: '22GSD0222', courseTitle: 'Bimbingan dan Konseling' },
    { key: '22GSD0213', courseCode: '22GSD0213', courseTitle: 'Pengembangan Media Pembelajaran' }
  ];

  assert.equal(findMatchingCourseIndex(catalog, '22GSD0222'), 1);
  assert.equal(findMatchingCourseIndex(catalog, '22gsd0213'), 2);
  assert.equal(findMatchingCourseIndex(catalog, 'UNKNOWN'), 0);
  assert.equal(findMatchingCourseIndex([], '22GSD0222'), -1);

  const filtered = filterBatchPending(catalog, new Set(['22GSD0222']));
  assert.deepEqual(filtered.map((c) => c.key), ['22GSD0163', '22GSD0213']);
});

test('KHS_AI_STYLES, proportional minScale clamping, reason extraction, and distribution work accurately', () => {
  assert.deepEqual(KHS_AI_STYLES.map((s) => s.id), ['proportional', 'strict']);

  const propPrompt = buildKhsAiBatchPrompt({
    courseTitle: 'Bimbingan dan Konseling',
    courseCode: '22GSD0222',
    questions: [{ text: 'Q1', options: ['Tidak Pernah', 'Kadang-kadang', 'Sering', 'Selalu'] }],
    aiStyle: 'proportional'
  });
  assert.ok(propPrompt.systemInstruction.includes('minimal Skala 2'));
  assert.ok(propPrompt.systemInstruction.includes('"reason"'));

  const strictPrompt = buildKhsAiBatchPrompt({
    courseTitle: 'Bimbingan dan Konseling',
    courseCode: '22GSD0222',
    questions: [{ text: 'Q1', options: ['Tidak Pernah', 'Kadang-kadang', 'Sering', 'Selalu'] }],
    aiStyle: 'strict'
  });
  assert.ok(strictPrompt.systemInstruction.includes('Mode Ketat Berbasis LMS'));

  const raw = '{"answers":[{"index":0,"scale":1},{"index":1,"scale":3},{"index":2,"scale":3}],"reason":"Materi LMS minim, namun forum diskusi aktif."}';
  const propParsed = parseKhsAiBatchResponse(raw, 3, 4, { minScale: 2 });
  assert.deepEqual(propParsed.scales, [2, 3, 3]);
  assert.equal(propParsed.reason, 'Materi LMS minim, namun forum diskusi aktif.');

  const strictParsed = parseKhsAiBatchResponse(raw, 3, 4, { minScale: 1 });
  assert.deepEqual(strictParsed.scales, [1, 3, 3]);
  assert.equal(formatScaleDistribution(strictParsed.scales), '1x Skala 1, 2x Skala 3');
});

test('applyCourseQueueOrder and reorderCourseKeys preserve priority order and filter unchecked items', () => {
  const items = [
    { key: 'A', courseCode: 'A', courseTitle: 'Matematika' },
    { key: 'B', courseCode: 'B', courseTitle: 'Bimbingan dan Konseling' },
    { key: 'C', courseCode: 'C', courseTitle: 'Statistika' }
  ];

  const ordered = applyCourseQueueOrder(items, ['STALE', 'C', 'B']);
  assert.deepEqual(ordered.map((i) => i.key), ['C', 'B', 'A']);

  const movedUp = reorderCourseKeys(['C', 'B', 'A'], 2, 0);
  assert.deepEqual(movedUp, ['A', 'C', 'B']);
  assert.deepEqual(reorderCourseKeys(['C', 'B', 'A'], 0, -3), ['C', 'B', 'A']);
  assert.deepEqual(reorderCourseKeys(['C', 'B', 'A'], 1, 9), ['C', 'A', 'B']);

  const checkedOrdered = filterBatchPending(
    applyCourseQueueOrder(items, movedUp),
    new Set(['C'])
  );
  assert.deepEqual(checkedOrdered.map((i) => i.key), ['A', 'B']);
});
