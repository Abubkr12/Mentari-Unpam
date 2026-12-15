import test from 'node:test';
import assert from 'node:assert/strict';

import { normalizeVersion, compareVersions, parseGithubRelease } from '../src/utils/semver.js';
import {
  classifyExamSection,
  formatSemesterCode,
  stripHtmlToText,
  parseIndonesianDeadline,
  extractInstructionHints,
  extractExamItems,
  mergeAssignmentStatus,
  detectActiveExamPeriod,
  extractSemesterNumberFromClass,
  inferStudentSemester,
  resolveProdiName,
  inferStudentProdi
} from '../src/utils/exam-parser.js';
import { extractCourseDetail } from '../src/utils/course-parser.js';
import { buildAnswerSheetHtml } from '../src/utils/answer-sheet-generator.js';

test('semver comparison handles v-prefix and multi-digit segments', () => {
  assert.equal(normalizeVersion('v2.2.0'), '2.2.0');
  assert.equal(compareVersions('v2.2.0', '2.1.5'), 1);
  assert.equal(compareVersions('2.10.0', '2.2.0'), 1);
  assert.equal(compareVersions('v2.2.0', '2.2.0'), 0);
  assert.equal(compareVersions('2.1.5', '2.2.0'), -1);
});

test('parseGithubRelease detects updates vs ahead local dev build accurately', () => {
  const sampleRelease = {
    tag_name: 'v2.2.0',
    html_url: 'https://github.com/Abubkr12/Mentari-Unpam/releases/tag/v2.2.0',
    body: 'Rilis v2.2.0',
    published_at: '2026-12-14T16:00:00Z',
    assets: [
      {
        name: 'Mentari-Unpam-v2.2.0-extension.zip',
        browser_download_url: 'https://github.com/Abubkr12/Mentari-Unpam/releases/download/v2.2.0/Mentari-Unpam-v2.2.0-extension.zip'
      }
    ]
  };

  const updateAvailable = parseGithubRelease(sampleRelease, '2.1.5');
  assert.equal(updateAvailable.hasUpdate, true);
  assert.equal(updateAvailable.isAheadOfRemote, false);
  assert.equal(updateAvailable.zipFileName, 'Mentari-Unpam-v2.2.0-extension.zip');
  assert.match(updateAvailable.zipDownloadUrl, /Mentari-Unpam-v2\.2\.0-extension\.zip$/);

  const upToDate = parseGithubRelease(sampleRelease, '2.2.0');
  assert.equal(upToDate.hasUpdate, false);
  assert.equal(upToDate.isAheadOfRemote, false);

  const oldRemote = {
    tag_name: 'v2.1.5',
    html_url: 'https://github.com/Abubkr12/Mentari-Unpam/releases/tag/v2.1.5',
    assets: []
  };
  const localAhead = parseGithubRelease(oldRemote, '2.2.0');
  assert.equal(localAhead.hasUpdate, false);
  assert.equal(localAhead.isAheadOfRemote, true);
  assert.equal(localAhead.latestVersion, '2.1.5');
});

test('extractInstructionHints parses lecturer instruction text with negation guards', () => {
  assert.deepEqual(
    extractInstructionHints('Jawaban ditulis tangan pada kertas (bukan diketik), scan menjadi satu file PDF lalu unggah.'),
    ['Tulis Tangan', 'Scan PDF', 'Unggah File']
  );
  assert.deepEqual(
    extractInstructionHints('Kerjakan diketik rapi di MS Word kemudian simpan sebagai PDF.'),
    ['Diketik', 'Format PDF']
  );
  assert.deepEqual(
    extractInstructionHints('Tidak boleh ditulis tangan, wajib diketik di Word lalu upload.'),
    ['Diketik', 'Unggah File']
  );
});

test('classifyExamSection distinguishes UAS, UTS, and regular meetings', () => {
  assert.equal(classifyExamSection({ kode_section: 'UAS', nama_section: 'UAS' }), 'UAS');
  assert.equal(classifyExamSection({ kode_section: 'UTS', nama_section: 'Ujian Tengah Semester' }), 'UTS');
  assert.equal(classifyExamSection({ kode_section: 'PERTEMUAN_12', nama_section: 'Pertemuan 12' }), null);
});

test('parseIndonesianDeadline parses Indonesian dates and WIB times accurately', () => {
  const html = '<p><strong>Sabtu, 19 Desember 2026</strong></p><p>Pukul <strong>23.59 WIB</strong></p>';
  const text = stripHtmlToText(html);
  const parsed = parseIndonesianDeadline(text);
  assert.ok(parsed);
  assert.match(parsed.label, /19 Desember 2026, 23\.59 WIB/);
  assert.equal(parsed.timestamp, Date.parse('2026-12-19T23:59:00+07:00'));

  const avail = parseIndonesianDeadline('tanpa tanggal', '2026-12-20T16:59:00.000Z');
  assert.equal(avail.source, 'availability');
});

test('extractExamItems, mergeAssignmentStatus, and detectActiveExamPeriod ignore old submitted UTS', () => {
  const nowMs = Date.parse('2026-12-14T18:00:00+07:00');

  const uasCourse = {
    kode_course: '20261-04GSDE003-22GSD0193',
    coursename: '[3] Pendidikan IPS SD # 04GSDE003 (Sabtu) [E-1]',
    id_semester_registrasi: '20261',
    nama_dosen: 'Dosen IPS'
  };
  const uasData = {
    data: [
      { kode_section: 'PERTEMUAN_1', nama_section: 'Pertemuan 1', sub_section: [{ id: 'p1', kode_template: 'FORUM_DISKUSI', completion: true }] },
      {
        kode_section: 'UAS',
        nama_section: 'UAS',
        sub_section: [{
          id: 'uas-sub-1',
          judul: 'UAS',
          tipe: 'ASSIGNMENT',
          konten: '<p>Jawaban ditulis tangan pada kertas dan scan menjadi satu file PDF. Sabtu, 19 Desember 2026 Pukul 23.59 WIB</p>',
          file: '6f74449b-735e-4400-98ee-2b6f48e6179c',
          completion: false
        }]
      }
    ]
  };

  const utsCourse = {
    kode_course: '20261-04GSDE003-22GSD0203',
    coursename: '[3] Statistika Pendidikan # 04GSDE003 (Sabtu) [E-1]',
    id_semester_registrasi: '20261',
    nama_dosen: 'Dosen Stat'
  };
  const utsData = {
    data: [{
      kode_section: 'UTS',
      nama_section: 'UTS',
      sub_section: [{
        id: 'uts-sub-1',
        judul: 'SOAL UTS STATISTIKA',
        tipe: 'ASSIGNMENT',
        konten: '<p>Kumpulkan PDF sebelum 25 Oktober 2026 Pukul 23.59 WIB</p>',
        completion: true
      }]
    }]
  };

  const uasItems = extractExamItems(uasCourse, uasData);
  const utsItems = extractExamItems(utsCourse, utsData);
  assert.equal(uasItems.length, 1);
  assert.deepEqual(uasItems[0].hints, ['Tulis Tangan', 'Scan PDF']);
  assert.equal(uasItems[0].questionFileUrl, 'https://mentari.unpam.ac.id/api/file/6f74449b-735e-4400-98ee-2b6f48e6179c');

  const uasMerged = mergeAssignmentStatus(uasItems[0], {
    createdAt: '2026-12-12T03:00:00.000Z',
    data: [{ assignment: null }]
  });
  const utsMerged = mergeAssignmentStatus(utsItems[0], {
    createdAt: '2026-10-19T01:45:08.957Z',
    data: [{
      assignment: {
        id: 'a-1',
        konten: '<p><a href="/api/file/ans-uuid">JAWABAN.pdf</a></p>',
        files: [],
        grade: 92,
        gradeComment: 'Bagus',
        gradeAt: '2026-10-30T08:00:00.000Z',
        createdAt: '2026-10-21T02:10:25.336Z'
      }
    }]
  });

  assert.equal(uasMerged.status, 'PENDING');
  assert.equal(utsMerged.status, 'GRADED');
  assert.equal(utsMerged.grade, '92');
  assert.equal(utsMerged.submittedFileUrl, 'https://mentari.unpam.ac.id/api/file/ans-uuid');

  const summary = detectActiveExamPeriod([uasMerged, utsMerged], nowMs);
  assert.equal(summary.activePeriod, 'UAS');
  assert.equal(summary.periodPendingCount, 1);
  assert.equal(summary.gradedCount, 1);
});

test('extractCourseDetail excludes UTS/UAS sections from regular meeting progress counts', () => {
  const detail = extractCourseDetail(
    { kode_course: 'C1', coursename: '[3] IPS # 04GSDE003 (Sabtu)' },
    {
      data: [
        { kode_section: 'PERTEMUAN_1', nama_section: 'Pertemuan 1', sub_section: [{ id: 'f1', kode_template: 'FORUM_DISKUSI', completion: true }] },
        { kode_section: 'UAS', nama_section: 'UAS', urutan: 22, sub_section: [{ id: 'u1', tipe: 'ASSIGNMENT', completion: false }] }
      ]
    }
  );
  assert.equal(detail.progress.totalMeetings, 1);
  assert.equal(detail.progress.completedMeetings, 1);
  assert.equal(detail.progress.percent, 100);
  assert.equal(detail.sections[1].isExamSection, true);
  assert.equal(detail.sections[1].examType, 'UAS');
});

test('extractSemesterNumberFromClass and inferStudentSemester resolve student semester cleanly', () => {
  assert.equal(extractSemesterNumberFromClass('04GSDE003'), '4');
  assert.equal(extractSemesterNumberFromClass('01TPLP001'), '1');
  assert.equal(extractSemesterNumberFromClass('10SMJM002'), '10');
  assert.equal(extractSemesterNumberFromClass('GENERAL'), '');

  const mixedCourses = [
    { kode_course: '20261-04GSDE003-C1', coursename: '[3] IPS # 04GSDE003 (Sabtu)', id_kelas: '04GSDE003', id_semester_registrasi: '20261' },
    { kode_course: '20261-04GSDE003-C2', coursename: '[3] IPA # 04GSDE003 (Sabtu)', id_kelas: '04GSDE003', id_semester_registrasi: '20261' },
    { kode_course: '20261-02GSDE001-C3', coursename: '[2] PKN # 02GSDE001 (Sabtu)', id_kelas: '02GSDE001', id_semester_registrasi: '20261' },
    { kode_course: '20241-PKKMB', coursename: 'PKKMB', id_kelas: '01PKKMB', id_semester_registrasi: '20241' }
  ];
  assert.equal(inferStudentSemester(mixedCourses, '241012450045'), '4');

  const noPrefixCourses = [
    { kode_course: 'C1', coursename: 'Matkul Umum', id_semester_registrasi: '20261' }
  ];
  assert.equal(inferStudentSemester(noPrefixCourses, '241012450045'), '5');
});

test('resolveProdiName and inferStudentProdi combine live API list, PDDIKTI codes, and class fallback', () => {
  assert.equal(resolveProdiName('86206'), 'Pendidikan Guru Sekolah Dasar');
  assert.equal(resolveProdiName('55201'), 'Teknik Informatika');
  assert.equal(
    resolveProdiName('99999', [{ id_prodi: '99999', nama_prodi: 'Psikologi' }]),
    'Psikologi'
  );
  assert.equal(resolveProdiName('', [], '04GSDE003'), 'Pendidikan Guru Sekolah Dasar');

  const courses = [
    { kode_course: '20261-04GSDE003-22GSD0163', coursename: '[3] Matematika SD # 04GSDE003', id_prodi: '86206' },
    { kode_course: '20261-04GSDE003-22GSD0193', coursename: '[3] IPS SD # 04GSDE003', shortname: '86206-22GSD0193-04GSDE003-20261-1' },
    { kode_course: '20241-PKKMB', coursename: 'PKKMB', id_prodi: '99999' }
  ];
  assert.equal(inferStudentProdi(courses), 'Pendidikan Guru Sekolah Dasar');
});

test('buildAnswerSheetHtml matches UNPAM lined & plain templates, uses student semester, and escapes XSS safely', () => {
  const plainHtml = buildAnswerSheetHtml({
    variant: 'plain',
    pageCount: 2,
    studentName: 'Budi </script><script>alert(1)</script>',
    studentNim: '241000000001',
    semesterLabel: '4',
    kelas: '04GSDE003',
    prodi: 'S1 PGSD',
    courseTitle: 'Pendidikan IPS SD',
    lecturer: 'Dosen Contoh'
  });
  assert.ok(plainHtml.includes('data:image/png;base64,'));
  assert.ok(plainHtml.includes('UNIVERSITAS PAMULANG'));
  assert.ok(plainHtml.includes('is-plain'));
  assert.ok(plainHtml.includes('plain-area'));
  assert.ok(plainHtml.includes('Times New Roman'));
  assert.ok(plainHtml.includes('Calibri'));
  assert.ok(plainHtml.includes('<td class="val val-semester">4</td>'));
  assert.ok(!plainHtml.includes('GANJIL 2026/2027'));
  assert.ok(plainHtml.includes('.a4-sheet.is-plain .inner-table td.val {\n      border-bottom: none;'));
  assert.ok(!plainHtml.includes('<script>alert(1)</script>'));
  assert.ok(plainHtml.includes('&lt;/script&gt;&lt;script&gt;alert(1)&lt;/script&gt;'));

  const linedHtml = buildAnswerSheetHtml({
    variant: 'lined',
    pageCount: 2,
    studentName: 'AWALIA PUTRI ZAMARI',
    studentNim: '241012450045',
    semesterLabel: '4',
    kelas: '04GSDE003',
    prodi: 'PGSD',
    courseTitle: 'Pendidikan IPA SD',
    lecturer: 'TITA PUSPITASARI S.Pd., M.Pd.'
  });
  assert.ok(linedHtml.includes('Trebuchet MS'));
  assert.ok(linedHtml.includes('is-lined'));
  assert.ok(linedHtml.includes('4 / 04GSDE003'));
  assert.ok(linedHtml.includes('id="ctrl-semester"'));
  assert.ok(linedHtml.includes('border-left: none;\n      border-right: none;'));
  assert.ok(linedHtml.includes('border-right: 0.75pt solid #000000;'));

  const headerPart = linedHtml.split('<div class="sheet-title">LEMBAR JAWABAN</div>')[0];
  assert.ok(!headerPart.includes('<td class="lbl">&nbsp;</td>'));
  assert.ok(!plainHtml.includes('<script'));
  assert.ok(!linedHtml.includes('<script'));
});
