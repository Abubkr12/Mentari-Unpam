<div align="center">
  <img src="./src/assets/icon.png" width="128" alt="Mentari Mod Modern Edition Logo">

  # MENTARI MOD - Modern Edition v2.3.0
  ### *Asisten Pembelajaran Daring Terpadu untuk LMS Mentari & Portal My UNPAM*

  [![Version](https://img.shields.io/badge/version-2.3.0-blue?style=for-the-badge)](https://github.com/Abubkr12/Mentari-Unpam/releases/latest)
  [![Manifest](https://img.shields.io/badge/Manifest-V3-amber?style=for-the-badge)](https://developer.chrome.com/docs/extensions/mv3/)
  [![License](https://img.shields.io/badge/license-MIT-green?style=for-the-badge)](LICENSE)

  **[Unduh Rilis Ekstensi (.zip) di GitHub Releases](https://github.com/Abubkr12/Mentari-Unpam/releases/latest)** | **[Mirror Resmi GitLab Releases](https://gitlab.com/Abubkr12/mentari-unpam/-/releases)**
</div>

---

## Tentang Mentari Mod Modern Edition

**Mentari Mod Modern Edition** adalah ekstensi browser Manifest V3 untuk membantu mahasiswa Universitas Pamulang di dua portal sekaligus: [mentari.unpam.ac.id](https://mentari.unpam.ac.id) dan [my.unpam.ac.id](https://my.unpam.ac.id). Ekstensi ini menggabungkan dasbor perkuliahan satu pintu, pelacak prasyarat evaluasi (Pre-Test, Post-Test, Kuesioner), pemantau ujian UTS/UAS beserta generator lembar jawaban A4 siap cetak UNPAM, **My UNPAM Hub** (rekap presensi & pengaturan sinkron), serta **Asisten Kuesioner KHS** dengan antrean prioritas dan analisis AI Google Gemini generasi terbaru.

---

## Panduan Instalasi & Pembaruan

### Opsi A: Paket Rilis Resmi (`.zip`) - Direkomendasikan
1. Buka [GitHub Releases](https://github.com/Abubkr12/Mentari-Unpam/releases/latest) atau [GitLab Releases](https://gitlab.com/Abubkr12/mentari-unpam/-/releases), lalu unduh **`Mentari-Unpam-v2.3.0-extension.zip`**.
2. Ekstrak file `.zip` ke folder permanen di komputer Anda (contoh: `C:\Extensions\Mentari-Unpam`). Pastikan `manifest.json` berada langsung di dalam folder tersebut.
3. Buka `chrome://extensions/` di browser Chromium (Chrome, Edge, atau Brave).
4. Aktifkan **Developer mode** di pojok kanan atas.
5. Klik **Load unpacked** di pojok kiri atas, lalu pilih folder hasil ekstraksi tadi.

### Cara Update dari Versi Sebelumnya (API Key & Pengaturan Tetap Aman)
1. Unduh **`Mentari-Unpam-v2.3.0-extension.zip`** terbaru dari halaman rilis atau dari notifikasi pembaruan di tab **Pengaturan**.
2. Ekstrak dan timpa (Replace) seluruh isi folder ekstensi lama Anda dengan isi paket terbaru.
3. Buka `chrome://extensions/`, lalu klik tombol **Reload** (ikon panah melingkar) pada kartu **Mentari Mod Modern Edition**.
4. Refresh tab Mentari atau My UNPAM yang sedang terbuka. API Key, catatan AI, urutan antrean, dan preferensi tema tetap tersimpan.

### Opsi B: Build dari Source Code (Pengembang)
1. Clone repository dan install dependensi:
   ```bash
   git clone https://github.com/Abubkr12/Mentari-Unpam.git
   # atau mirror GitLab:
   # git clone https://gitlab.com/Abubkr12/mentari-unpam.git
   cd Mentari-Unpam
   npm install
   ```
2. Jalankan build (atau buat sekaligus file `.zip` di folder `release/`):
   ```bash
   npm run build
   # atau untuk bundle + paket rilis:
   npm run release
   ```
3. Pada `chrome://extensions/` (Developer mode aktif), klik **Load unpacked** lalu pilih folder **`dist/`**.

---

## Panduan Penggunaan (Step-by-Step)

### 1. Setup Awal & Konfigurasi API Key Gemini
1. Setelah ekstensi terpasang, buka [mentari.unpam.ac.id](https://mentari.unpam.ac.id) atau [my.unpam.ac.id](https://my.unpam.ac.id). Pada pemasangan pertama, panduan sambutan singkat muncul satu kali sebelum form konfigurasi API Key.
2. Buat API Key gratis di [Google AI Studio](https://aistudio.google.com/apikey), lalu tempelkan pada kolom input API Key dan klik **Tambah & Uji Key**. Anda bisa memasukkan lebih dari satu key agar ekstensi otomatis merotasi key ketika kuota tercapai.
3. Pilih **Model AI Default (Free Tier)** sesuai kebutuhan, lalu klik **Simpan & Selesai**:
   - **Gemini 3.5 Flash-Lite** *(Rekomendasi Utama)*: ringan, cepat, kuota harian tinggi untuk eksekusi rutin.
   - **Gemini Helium** *(Baru Gen-4)*: konteks 1M token, mendukung 5 level effort (`minimal`, `low`, `medium`, `high`, `xhigh`).
   - **Gemini 4 Hydrogen**: Gen-4 seimbang antara akurasi dan kecepatan.
   - **Gemini 3.8 Flash**: flagship Gen-3 untuk penalaran lebih dalam.
   - **Gemini 3.6 Flash**, **Gemini 3.1 Flash-Lite**, **Gemini 3 Flash Preview**: alternatif ringan yang tetap tersedia gratis.
4. Anda dapat membuka kembali modal API Key kapan saja lewat tombol **Atur Key** di tab **Pengaturan** atau dari panel AI di My UNPAM.

### 2. Kuis & Evaluasi (Pre-Test, Post-Test, Kuesioner Mentari & Auto-Pilot)
1. Buka dasbor **Mentari Mod** lewat tombol melayang (FAB) di pojok layar atau ikon di bilah navigasi atas Mentari (langsung aktif setelah login tanpa perlu refresh).
2. Masuk ke tab **Kuis & Evaluasi**, lalu gunakan filter sesuai kebutuhan:
   - `Semua`: seluruh evaluasi semester berjalan.
   - `Siap Dikerjakan`: kuis yang prasyaratnya sudah terpenuhi.
   - `Tertahan Prasyarat`: item yang masih menunggu forum atau tahap sebelumnya.
   - `Sudah Selesai`: arsip evaluasi yang sudah tuntas (membuka accordion mata kuliah menampilkan skor nilai dan durasi pengerjaan).
3. Arti badge status:
   - `Siap Dikerjakan` (Hijau): bisa langsung dikerjakan.
   - `Menunggu Forum` (Amber): forum sudah dibuka dosen namun belum ditanggapi; klik **Jawab Forum** untuk langsung menuju topik.
   - `Forum Belum Dibuka` (Slate): dosen belum membuat topik diskusi pertemuan tersebut.
   - `Menunggu Post-Test` (Indigo): kuesioner terbuka otomatis setelah post-test selesai.
   - `Selesai` (Hijau Muda): sudah tuntas.
4. Untuk pengerjaan beruntun, buka **Auto-Pilot Kuis & Evaluasi**:
   - Pilih preferensi kuesioner dosen (`Auto Ya` atau `Auto Tidak`) serta **Thinking Level / Effort** yang menyesuaikan model aktif.
   - Periksa urutan antrean (`Pre-Test -> Post-Test -> Kuesioner`), lalu jalankan sesi.
   - Auto-Pilot memverifikasi error dari 3 sumber (keterpilihan radio, alert/snackbar DOM situs, dan respons AI) sebelum mengirim. Jika sempat gagal atau dijeda, gunakan tombol **Cek & Koreksi (1 -> N)** di HUD atau panel manual untuk menyapu ulang jawaban dari nomor awal.
   - Panel manual dan HUD kuis mendukung tema Light/Dark, tarik header untuk pindah posisi, **Minimize** ke bar ringkas, serta tombol tutup.

### 3. Forum Diskusi & Rekap Tugas AI
1. Buka tab **Forum Aktif** di dasbor untuk melihat seluruh forum diskusi yang sedang terbuka dari semua mata kuliah.
2. Saat membuka topik forum di Mentari, gunakan **AI Response Drafter** untuk menyusun draf tanggapan akademik berdasarkan konteks pertanyaan dan materi.
3. Untuk mengumpulkan beberapa tugas forum sekaligus, klik tombol **Rekap Tugas** di dasbor:
   - Centang forum yang ingin dimasukkan (atau klik **Pilih Semua** / filter chip per mata kuliah).
   - Atur urutan prioritas mata kuliah maupun pertemuan dengan tombol naik/turun.
   - Ekspor ke file Microsoft Word (`.docx`), unduh Markdown (`.md`), atau salin langsung prompt terstruktur ke clipboard untuk dikerjakan bersama AI.

### 4. Ujian (UTS/UAS) & Cetak Lembar Jawaban UNPAM
1. Tab **Ujian** muncul otomatis di navbar dasbor selama semester berjalan memiliki section UTS atau UAS aktif (arsip ujian lama yang sudah selesai tidak dicampur). Badge angka pada navbar menunjukkan jumlah ujian yang belum dikumpulkan.
2. Di dalam tab Ujian, ekstensi menampilkan status pengumpulan langsung dari server (`/api/assignment/{id}`), catatan nilai, tenggat waktu, serta tag metode pengumpulan dari instruksi dosen (`Tulis Tangan`, `Diketik`, `Scan PDF`, `Format PDF`, `Unggah File`).
3. Klik **Unduh Soal** untuk mengambil lampiran soal langsung, atau **Buka Assignment** untuk membuka halaman pengumpulan di tab yang sama agar hemat memori browser.
4. Untuk ujian tulis tangan, gunakan generator **Lembar Jawaban Kosong A4 UNPAM**:
   - **Kop Bergaris**: menggunakan font Trebuchet MS Bold dan garis folio penuh tanpa garis tepi kiri/kanan luar sesuai format resmi UNPAM.
   - **Kop Polos**: menggunakan Times New Roman, Calibri, dan Arial Bold dengan tata letak bersih.
   - Nomor semester otomatis dideteksi dari kode kelas UNPAM dan Program Studi otomatis dideteksi dari API/kode PDDIKTI (tetap bisa diubah manual di Pengaturan atau toolbar cetak). Area isi jawaban dikosongkan agar siap ditulis tangan.

### 5. Mata Kuliah & Mahasiswa Sekelas
1. Tab **Mata Kuliah** menampilkan kartu mata kuliah aktif lengkap dengan SKS, hari, kelas, dan progress bar pertemuan yang tidak turun meski ada pertemuan kosong.
2. Klik kartu mata kuliah untuk membuka accordion tiap pertemuan:
   - Gunakan tombol **Unduh** untuk mengambil file materi (PowerPoint, buku ISBN, artikel, modul, penugasan) dalam 1 klik, atau **Buka Link** untuk tautan eksternal.
   - Pertemuan yang belum memiliki materi menampilkan keterangan inline langsung di dalam kartu (tanpa popup alert bawaan browser).
3. Tab **Mahasiswa Sekelas** menghimpun seluruh rekan sekelas unik (di luar PKKMB) yang dideduplikasi ketat berdasarkan NIM agar tidak ada nama ganda. Anda bisa mencari berdasarkan nama/NIM, memfilter per mata kuliah, melihat daftar mata kuliah bersama seorang mahasiswa, dan menyalin daftar dengan **Salin Daftar**.

### 6. My UNPAM Hub & Asisten Kuesioner KHS (`my.unpam.ac.id`)
Saat membuka [my.unpam.ac.id](https://my.unpam.ac.id), ekstensi menampilkan **Compact Action Bar** mengambang yang bisa digeser ke mana saja (klik ganda grip untuk reset posisi) berisi tiga pintasan: **Presensi**, **Kuesioner KHS**, dan **Pengaturan**.

#### My UNPAM Hub (2 Tab)
- **Rekap Presensi**: memantau kehadiran mahasiswa per mata kuliah secara real-time lengkap dengan identitas dan foto profil.
- **Pengaturan**: panel pengaturan yang terhubung langsung dengan portal Mentari dan popup ekstensi (perubahan tema, model AI, API key, dan opsi lain tersinkron otomatis lintas tab).

#### Asisten Kuesioner KHS (`my.unpam.ac.id/data-akademik/khs`)
1. Klik **Kuesioner KHS** pada action bar untuk membuka panel mengambang di sudut kanan atas (header bisa ditarik; klik ganda header reset posisi; mendukung minimize & tema Light/Dark).
2. Atur **Antrean Mata Kuliah**:
   - Centang mata kuliah yang ingin dikerjakan.
   - Ubah urutan prioritas dengan **tarik (drag-and-drop)** pada ikon titik 6 / nomor urut (animasi geser langsung mengikuti kursor) atau tombol panah naik/turun (`↑`/`↓`).
   - Kartu ringkasan paling atas otomatis mengikuti mata kuliah **Prioritas #1**. Klik nama mata kuliah mana saja untuk mengintip data Mentari mata kuliah tersebut.
3. Pilih **Mode Penilaian**:
   - Skala **`1`**, **`2`**, **`3`**, atau **`4`**: pengisian kilat 6 tahap kuesioner (rata-rata hanya beberapa detik per mata kuliah).
   - **Mode `AI`**: analisis penilaian dosen berdasarkan data Mentari yang tersinkron dan catatan singkat mahasiswa.
4. Jika memilih **Mode `AI`**, sesuaikan panel konfigurasi:
   - **Model Gemini AI (Free Tier)** & **Effort**: default `Gemini 3.5 Flash-Lite` dengan effort dinamis sesuai model.
   - **Gaya Penilaian**: `Proporsional` *(default aman, minimal skala 2)* atau `Ketat` *(skala penuh 1 sampai 4)*.
   - **Catatan AI**: pilih segmen **Matkul Terpilih** untuk menulis catatan khusus per mata kuliah (dropdown otomatis mengikuti daftar mata kuliah yang dicentang di antrean), atau **Catatan Umum** sebagai catatan cadangan jika matkul belum punya catatan khusus.
   - **Hasil Analisis AI**: ringkasan sebaran skor dan alasan AI ditampilkan langsung per tahap setelah AI menjawab.
5. Kontrol eksekusi & keamanan:
   - `Auto-Lanjut 6 Tahap`: menekan tombol `SELANJUTNYA` otomatis sampai tahap 6.
   - `Auto-Simpan`: disimpan terpisah antara mode Non-AI dan Mode AI. Di **Mode AI**, opsi ini **nonaktif secara default** agar Anda dapat meninjau pilihan skor sebelum menekan `SIMPAN`.
   - Klik **Isi Prioritas #1** untuk mengerjakan 1 mata kuliah paling atas, **Batch (N)** untuk mengerjakan seluruh antrean tercentang secara berurutan, atau **Hentikan** kapan saja.
6. **Catatan Sinkronisasi Data Mentari**: Anda tidak wajib membuka tab Mentari bersamaan saat mengisi kuesioner KHS. Cukup buka portal Mentari sekali agar data cache mata kuliah tersimpan lokal di browser; My UNPAM akan langsung membaca data tersebut.

### 7. Panduan Pengaturan, Tema Adaptif, & Pembaruan
Pengaturan dapat diakses dari tab **Pengaturan** di Mentari, tab **Pengaturan** di My UNPAM Hub, maupun popup ikon ekstensi di toolbar browser:
- **Tema Tampilan**: pilih `Ikuti Sistem (Otomatis)`, `Mode Terang`, atau `Mode Gelap`. Seluruh panel Mentari, My UNPAM, Kuesioner KHS, HUD Kuis, dan popup otomatis mengikuti perubahan secara real-time.
- **Model AI & Effort**: memilih model Free Tier aktif beserta level effort/reasoning yang didukung masing-masing model.
- **Kunci Kuota & Fallback Otomatis**: secara default ekstensi tidak memanggil model cadangan lain secara diam-diam saat model pilihan Anda timeout/limit. Aktifkan opsi fallback otomatis jika menginginkan perpindahan ke model cadangan.
- **Status API & Multi-Key Pool**: buka dropdown status di tab Pengaturan untuk melihat status tiap model (`Siap`, `Cooldown`, `Limit Harian`), total request/token lokal, dan menjalankan **Cek Koneksi API**.
- **Program Studi**: atur atau koreksi nama Program Studi untuk kop cetak Lembar Jawaban UNPAM.
- **Pembaruan Ekstensi (GitHub)**: aktifkan toggle `Cek Pembaruan Otomatis` (cache 6 jam) atau klik **Periksa Pembaruan** kapan saja untuk mengecek rilis baru, mengunduh `.zip`, dan membuka `chrome://extensions/`.

---

## Tech Stack & Arsitektur
- **Platform**: Chrome Extensions Manifest V3 (defensive storage messaging wrapper untuk mencegah `Extension context invalidated`)
- **Bundler & Packager**: esbuild + JSZip
- **AI Core**: Google Gemini Generative Language API (Free Tier registry terpusat `src/utils/models.js`)
- **Document Exporter**: `docx` library & custom Markdown parser
- **State & UI Engine**: Chrome Storage Local API, Adaptive System Theme Listener, Shared Settings Panel (`src/utils/settings-panel.js`), MOTION 2 smooth transitions (`prefers-reduced-motion` compliant)

---

## Lisensi & Kontributor
- **Original Creator (Upstream)**: [Lukman Muludin](https://gitlab.com/lukman754) ([lukman754/mentari-unpam](https://gitlab.com/lukman754/mentari-unpam))
- **Modern Edition Overhaul & Maintainer**: [Abu Bakar Al Adny](https://github.com/Abubkr12) ([GitHub: Abubkr12/Mentari-Unpam](https://github.com/Abubkr12/Mentari-Unpam) | [GitLab Mirror: Abubkr12/mentari-unpam](https://gitlab.com/Abubkr12/mentari-unpam))

Dilisensikan di bawah [MIT License](LICENSE).
