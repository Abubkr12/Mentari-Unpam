/**
 * Shared Settings panel used by My UNPAM Hub with full chrome.storage.local parity with Mentari.
 */

import { Storage } from './storage.js';
import { Toast } from './toast.js';
import { ThemeHelper } from './theme.js';
import { escapeHtml } from './course-parser.js';
import {
  ACTIVE_FREE_MODELS,
  DEFAULT_FREE_MODEL,
  THINKING_LEVEL_META,
  VALID_FREE_MODEL_IDS,
  getSupportedThinkingLevels,
  resolveThinkingLevelForModel
} from './models.js';

export function getSettingsPanelCss() {
  return `
    .mm-set-wrap {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .mm-set-item {
      background: #1c1f26;
      border: 1px solid #2e3440;
      border-radius: 10px;
      padding: 12px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
    }
    .mm-set-item.mm-set-col {
      flex-direction: column;
      align-items: stretch;
      gap: 10px;
    }
    .mm-set-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      width: 100%;
    }
    .mm-set-info {
      flex: 1;
      min-width: 180px;
    }
    .mm-set-info h4 {
      font-size: 13px;
      font-weight: 700;
      color: #f8fafc;
      margin-bottom: 2px;
    }
    .mm-set-info p {
      font-size: 11.5px;
      color: #a1aebf;
      line-height: 1.45;
    }
    .mm-set-controls {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .mm-set-select,
    .mm-set-input {
      background: #14161a;
      border: 1px solid #3c4454;
      color: #f8fafc;
      border-radius: 8px;
      padding: 7px 10px;
      font-size: 12px;
      font-family: inherit;
      min-width: 190px;
    }
    .mm-set-select {
      cursor: pointer;
    }
    .mm-set-input {
      min-width: 220px;
    }
    .mm-set-btn {
      background: #14161a;
      border: 1px solid #3c4454;
      color: #f8fafc;
      border-radius: 8px;
      padding: 7px 12px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      text-decoration: none;
      transition: background-color 0.14s ease, border-color 0.14s ease;
    }
    .mm-set-btn:hover {
      background: #262b35;
      border-color: #64748b;
    }
    .mm-set-btn:active {
      background: #2e3440;
    }
    .mm-set-btn:disabled {
      opacity: 0.55;
      cursor: not-allowed;
    }
    .mm-set-btn.mm-set-primary {
      background: #1e3a8a;
      border-color: #1e3a8a;
      color: #ffffff;
    }
    .mm-set-btn.mm-set-primary:hover {
      background: #1e40af;
      border-color: #1e40af;
    }
    .mm-set-btn.mm-set-sm {
      padding: 5px 9px;
      font-size: 11px;
    }
    .mm-set-checkbox {
      width: 18px;
      height: 18px;
      cursor: pointer;
      accent-color: #1e3a8a;
    }
    .mm-set-status-trigger {
      width: 100%;
      background: #14161a;
      border: 1px solid #2e3440;
      border-radius: 8px;
      padding: 8px 10px;
      color: #f8fafc;
      font-size: 11.5px;
      font-weight: 600;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      cursor: pointer;
      text-align: left;
    }
    .mm-set-status-trigger:hover {
      border-color: #64748b;
    }
    .mm-set-status-panel {
      display: none;
      flex-direction: column;
      gap: 8px;
      padding-top: 4px;
    }
    .mm-set-status-panel.open {
      display: flex;
    }
    .mm-set-status-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }
    .mm-set-note {
      font-size: 11px;
      color: #a1aebf;
    }
    .mm-set-note a {
      color: #fbbf24;
      text-decoration: underline;
    }
    .mm-set-status-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .mm-set-model-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 10px;
      background: #14161a;
      border: 1px solid #2e3440;
      border-radius: 8px;
      font-size: 11.5px;
    }
    .mm-set-model-row.is-active {
      border-color: #f59e0b;
    }
    .mm-set-model-name {
      font-weight: 700;
      color: #f8fafc;
    }
    .mm-set-model-metrics {
      color: #a1aebf;
      font-size: 11px;
      margin-top: 2px;
    }
    .mm-set-badge {
      padding: 3px 7px;
      border-radius: 6px;
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
      border: 1px solid #3c4454;
      color: #e2e8f0;
      background: #1c1f26;
    }
    .mm-set-badge.ready {
      color: #6ee7b7;
      border-color: #065f46;
      background: #06281e;
    }
    .mm-set-badge.limited,
    .mm-set-badge.unconfigured {
      color: #fde68a;
      border-color: #92400e;
      background: #2c1b05;
    }
    .mm-set-badge.exhausted {
      color: #fca5a5;
      border-color: #7f1d1d;
      background: #2b0d0d;
    }
    .mm-set-update-card {
      background: #1c1f26;
      border: 1px solid #2e3440;
      border-radius: 10px;
      padding: 12px 14px;
      font-size: 12px;
      color: #cbd5e1;
      display: flex;
      flex-direction: column;
      gap: 8px;
      line-height: 1.45;
    }
    .mm-set-update-card.has-update {
      border-color: #059669;
      background: #08261d;
      color: #d1fae5;
    }
    .mm-set-update-notes {
      background: #14161a;
      border: 1px solid #2e3440;
      border-radius: 8px;
      padding: 8px 10px;
      max-height: 130px;
      overflow-y: auto;
      white-space: pre-wrap;
      font-size: 11px;
      color: #e2e8f0;
    }
    .mm-set-actions-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .mm-set-chevron {
      transition: transform 0.14s ease;
      flex-shrink: 0;
    }
    .mm-set-status-trigger[aria-expanded="true"] .mm-set-chevron {
      transform: rotate(180deg);
    }

    /* Light theme overrides */
    .modal.theme-light .mm-set-item,
    .modal.theme-light .mm-set-update-card {
      background: #f8fafc;
      border-color: #cbd5e1;
      color: #0f172a;
    }
    .modal.theme-light .mm-set-update-card.has-update {
      background: #ecfdf5;
      border-color: #6ee7b7;
      color: #065f46;
    }
    .modal.theme-light .mm-set-update-notes,
    .modal.theme-light .mm-set-model-row {
      background: #ffffff;
      border-color: #cbd5e1;
      color: #0f172a;
    }
    .modal.theme-light .mm-set-model-row.is-active {
      border-color: #b45309;
    }
    .modal.theme-light .mm-set-info h4,
    .modal.theme-light .mm-set-model-name {
      color: #0f172a;
    }
    .modal.theme-light .mm-set-info p,
    .modal.theme-light .mm-set-note,
    .modal.theme-light .mm-set-model-metrics {
      color: #475569;
    }
    .modal.theme-light .mm-set-note a {
      color: #1e3a8a;
    }
    .modal.theme-light .mm-set-select,
    .modal.theme-light .mm-set-input,
    .modal.theme-light .mm-set-btn,
    .modal.theme-light .mm-set-status-trigger {
      background: #ffffff;
      border-color: #cbd5e1;
      color: #0f172a;
    }
    .modal.theme-light .mm-set-btn:hover,
    .modal.theme-light .mm-set-status-trigger:hover {
      background: #f1f5f9;
      border-color: #1e3a8a;
    }
    .modal.theme-light .mm-set-btn.mm-set-primary {
      background: #1e3a8a;
      border-color: #1e3a8a;
      color: #ffffff;
    }
    .modal.theme-light .mm-set-btn.mm-set-primary:hover {
      background: #1e40af;
      border-color: #1e40af;
    }
    .modal.theme-light .mm-set-badge {
      background: #f1f5f9;
      border-color: #cbd5e1;
      color: #0f172a;
    }
    .modal.theme-light .mm-set-badge.ready {
      background: #ecfdf5;
      border-color: #6ee7b7;
      color: #065f46;
    }
    .modal.theme-light .mm-set-badge.limited,
    .modal.theme-light .mm-set-badge.unconfigured {
      background: #fffbeb;
      border-color: #fcd34d;
      color: #92400e;
    }
    .modal.theme-light .mm-set-badge.exhausted {
      background: #fef2f2;
      border-color: #fca5a5;
      color: #991b1b;
    }
  `;
}

export function renderSettingsPanelHtml() {
  const modelOptions = ACTIVE_FREE_MODELS
    .map((m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.label)}</option>`)
    .join('');

  return `
    <div class="mm-set-wrap">
      <div class="mm-set-item mm-set-col">
        <div class="mm-set-row">
          <div class="mm-set-info">
            <h4>Model Gemini AI Default</h4>
            <p>Berlaku sinkron untuk Kuesioner KHS My UNPAM dan seluruh fitur AI di Mentari LMS.</p>
          </div>
          <div class="mm-set-controls">
            <select id="mm-set-model" class="mm-set-select" aria-label="Model Gemini AI Default">${modelOptions}</select>
            <select id="mm-set-thinking" class="mm-set-select" aria-label="Effort atau Thinking Level"></select>
          </div>
        </div>
        <button class="mm-set-status-trigger" id="mm-set-btn-model-status" type="button" aria-expanded="false" aria-controls="mm-set-model-status-panel">
          <span id="mm-set-model-status-summary">Status &amp; kuota lokal model AI</span>
          <svg class="mm-set-chevron" width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div class="mm-set-status-panel" id="mm-set-model-status-panel">
          <div class="mm-set-status-toolbar">
            <span class="mm-set-note">Pemakaian lokal dicatat ekstensi. <a href="https://aistudio.google.com/rate-limit" target="_blank" rel="noopener noreferrer">Cek Kuota AI Studio</a></span>
            <button class="mm-set-btn mm-set-sm" id="mm-set-btn-check-health" type="button">Cek Koneksi API</button>
          </div>
          <div class="mm-set-status-list" id="mm-set-model-status-list"></div>
        </div>
      </div>

      <div class="mm-set-item">
        <div class="mm-set-info">
          <h4>Konfigurasi Gemini API Key</h4>
          <p id="mm-set-apikey-summary">Atur atau kelola pool API Key Gemini (format AQ. atau AIza...).</p>
        </div>
        <button class="mm-set-btn mm-set-primary" id="mm-set-btn-apikey" type="button">Atur API Key</button>
      </div>

      <div class="mm-set-item">
        <div class="mm-set-info">
          <h4>Tema Tampilan Ekstensi</h4>
          <p>Ikuti preferensi sistem atau kunci ke Mode Terang / Mode Gelap di Mentari dan My UNPAM.</p>
        </div>
        <select id="mm-set-theme" class="mm-set-select" aria-label="Tema Tampilan Ekstensi">
          <option value="system">Ikuti Sistem (Otomatis)</option>
          <option value="light">Mode Terang</option>
          <option value="dark">Mode Gelap</option>
        </select>
      </div>

      <div class="mm-set-item">
        <div class="mm-set-info">
          <h4>Otomatisasi Selesai Kuis</h4>
          <p>Otomatis mengonfirmasi submit selesai kuis Mentari setelah seluruh soal terjawab.</p>
        </div>
        <input class="mm-set-checkbox" type="checkbox" id="mm-set-auto-finish" aria-label="Otomatisasi Selesai Kuis">
      </div>

      <div class="mm-set-item">
        <div class="mm-set-info">
          <h4>Fallback Otomatis Model Cadangan</h4>
          <p>Matikan agar kuota model lain tidak terpakai saat model pilihan sibuk atau timeout.</p>
        </div>
        <input class="mm-set-checkbox" type="checkbox" id="mm-set-auto-fallback" aria-label="Fallback Otomatis Model Cadangan">
      </div>

      <div class="mm-set-item">
        <div class="mm-set-info">
          <h4>Program Studi (Kop Lembar Jawaban)</h4>
          <p>Kosongkan agar otomatis mengikuti data dari akun Mentari.</p>
        </div>
        <input class="mm-set-input" type="text" id="mm-set-prodi" placeholder="Otomatis dari Mentari" aria-label="Program Studi untuk kop lembar jawaban">
      </div>

      <div class="mm-set-item">
        <div class="mm-set-info">
          <h4>Cek Pembaruan Otomatis (GitHub)</h4>
          <p>Periksa rilis terbaru saat membuka Mentari dengan jeda cache 6 jam.</p>
        </div>
        <input class="mm-set-checkbox" type="checkbox" id="mm-set-auto-update" aria-label="Cek Pembaruan Otomatis">
      </div>

      <div class="mm-set-item">
        <div class="mm-set-info">
          <h4>Pembaruan Ekstensi</h4>
          <p id="mm-set-version-label">Versi terpasang</p>
        </div>
        <button class="mm-set-btn" id="mm-set-btn-check-update" type="button">Periksa Pembaruan</button>
      </div>

      <div class="mm-set-update-card" id="mm-set-update-box">
        <div>Status pembaruan belum diperiksa. Klik <b>Periksa Pembaruan</b> untuk mengecek rilis GitHub.</div>
      </div>
    </div>
  `;
}

export function mountSettingsPanel(rootEl, { onOpenApiKey } = {}) {
  if (!rootEl) return null;

  const selModel = rootEl.querySelector('#mm-set-model');
  const selThinking = rootEl.querySelector('#mm-set-thinking');
  const selTheme = rootEl.querySelector('#mm-set-theme');
  const chkAutoFinish = rootEl.querySelector('#mm-set-auto-finish');
  const chkAutoFallback = rootEl.querySelector('#mm-set-auto-fallback');
  const inpProdi = rootEl.querySelector('#mm-set-prodi');
  const chkAutoUpdate = rootEl.querySelector('#mm-set-auto-update');
  const btnApiKey = rootEl.querySelector('#mm-set-btn-apikey');
  const apiKeySummary = rootEl.querySelector('#mm-set-apikey-summary');
  const btnStatusToggle = rootEl.querySelector('#mm-set-btn-model-status');
  const statusPanel = rootEl.querySelector('#mm-set-model-status-panel');
  const statusSummary = rootEl.querySelector('#mm-set-model-status-summary');
  const statusList = rootEl.querySelector('#mm-set-model-status-list');
  const btnCheckHealth = rootEl.querySelector('#mm-set-btn-check-health');
  const versionLabel = rootEl.querySelector('#mm-set-version-label');
  const btnCheckUpdate = rootEl.querySelector('#mm-set-btn-check-update');
  const updateBox = rootEl.querySelector('#mm-set-update-box');

  const renderThinking = (modelId, preferred = null) => {
    if (!selThinking) return 'low';
    const supported = getSupportedThinkingLevels(modelId);
    const resolved = resolveThinkingLevelForModel(modelId, preferred);
    selThinking.innerHTML = supported
      .map((lvl) => `<option value="${escapeHtml(lvl)}">${escapeHtml(THINKING_LEVEL_META[lvl]?.label || lvl)}</option>`)
      .join('');
    selThinking.value = resolved;
    return resolved;
  };

  const renderApiKeySummary = async () => {
    if (!apiKeySummary) return;
    const res = await Storage.sendMessage({ action: 'getGeminiApiKeys' }, null);
    const count = Array.isArray(res?.keys) ? res.keys.length : 0;
    apiKeySummary.textContent = count > 0
      ? `${count} API Key Gemini tersimpan di pool lokal (sinkron dengan Mentari).`
      : 'Belum ada API Key Gemini tersimpan. Tambahkan untuk memakai Mode AI.';
  };

  const renderModelStatus = async () => {
    if (!statusList) return;
    const res = await Storage.sendMessage({ action: 'getModelTelemetry' }, null);
    if (!res) return;
    const { models = ACTIVE_FREE_MODELS, activeModel = DEFAULT_FREE_MODEL, hasKey = false, telemetry } = res;
    const modelStats = telemetry?.models || {};
    const activeStats = modelStats[activeModel];

    if (statusSummary) {
      if (!hasKey) {
        statusSummary.textContent = 'API Key belum dipasang: klik Atur API Key terlebih dulu';
      } else if (activeStats?.status === 'daily_exhausted') {
        statusSummary.textContent = `Model aktif (${activeModel}) kena limit harian`;
      } else if (activeStats?.status === 'rate_limited') {
        const secLeft = Math.max(1, Math.ceil((activeStats.cooldownUntil - Date.now()) / 1000));
        statusSummary.textContent = `Model aktif cooldown ${secLeft} detik`;
      } else {
        const todayReqs = Object.values(modelStats).reduce((s, m) => s + (m.requestsToday || 0), 0);
        statusSummary.textContent = `${models.length} model Free Tier aktif, ${todayReqs} request lokal hari ini`;
      }
    }

    statusList.innerHTML = '';
    models.forEach((m) => {
      const st = modelStats[m.id] || {};
      const isActive = m.id === activeModel;
      const rpmNow = Array.isArray(st.recentTimestamps) ? st.recentTimestamps.length : 0;
      const reqToday = st.requestsToday || 0;
      const tokToday = st.tokensToday || 0;

      let badgeClass = 'ready';
      let badgeText = 'Siap';
      if (!hasKey) {
        badgeClass = 'unconfigured';
        badgeText = 'Butuh Key';
      } else if (st.status === 'daily_exhausted') {
        badgeClass = 'exhausted';
        badgeText = 'Limit Harian';
      } else if (st.status === 'rate_limited' && st.cooldownUntil > Date.now()) {
        const secLeft = Math.max(1, Math.ceil((st.cooldownUntil - Date.now()) / 1000));
        badgeClass = 'limited';
        badgeText = `Cooldown ${secLeft}s`;
      } else if (st.status === 'unavailable') {
        badgeClass = 'exhausted';
        badgeText = '404';
      } else if (st.status === 'error') {
        badgeClass = 'limited';
        badgeText = 'Gangguan';
      }

      const row = document.createElement('div');
      row.className = `mm-set-model-row ${isActive ? 'is-active' : ''}`;
      row.innerHTML = `
        <div>
          <div class="mm-set-model-name">${escapeHtml(m.name)}${isActive ? ' (Aktif)' : ''}</div>
          <div class="mm-set-model-metrics">${reqToday} req hari ini, ${rpmNow} RPM, ${tokToday.toLocaleString('id-ID')} token</div>
        </div>
        <span class="mm-set-badge ${badgeClass}" title="${escapeHtml(st.lastError || '')}">${escapeHtml(badgeText)}</span>
      `;
      statusList.appendChild(row);
    });
  };

  const renderUpdateBox = (info) => {
    if (!updateBox) return;
    if (!info) {
      updateBox.classList.remove('has-update');
      updateBox.innerHTML = '<div>Status pembaruan belum diperiksa. Klik <b>Periksa Pembaruan</b> untuk mengecek rilis GitHub.</div>';
      return;
    }
    if (!info.success) {
      updateBox.classList.remove('has-update');
      updateBox.innerHTML = `<div>${escapeHtml(info.error || 'Gagal memeriksa rilis terbaru.')}</div>`;
      return;
    }
    if (info.hasUpdate) {
      updateBox.classList.add('has-update');
      const dlHref = escapeHtml(info.zipDownloadUrl || info.releaseUrl);
      const dlLabel = info.zipFileName ? `Unduh ${escapeHtml(info.zipFileName)}` : 'Buka Halaman Rilis';
      const notesHtml = info.releaseNotes
        ? `<div class="mm-set-update-notes">${escapeHtml(info.releaseNotes)}</div>`
        : '';
      updateBox.innerHTML = `
        <div><b>Versi baru tersedia: v${escapeHtml(info.latestVersion)}</b> (Terpasang: v${escapeHtml(info.currentVersion)})</div>
        ${notesHtml}
        <div class="mm-set-actions-row">
          <a class="mm-set-btn mm-set-primary" href="${dlHref}" target="_blank" rel="noopener noreferrer" download>${dlLabel}</a>
          <button class="mm-set-btn" id="mm-set-btn-open-ext" type="button">Buka chrome://extensions</button>
        </div>
      `;
      updateBox.querySelector('#mm-set-btn-open-ext')?.addEventListener('click', async () => {
        const res = await Storage.sendMessage({ action: 'openExtensionsPage' }, null);
        if (!res?.success) {
          Toast.info('Buka chrome://extensions/ di tab baru untuk reload ekstensi.');
        }
      });
    } else {
      updateBox.classList.remove('has-update');
      const latestText = info.latestVersion ? `v${escapeHtml(info.latestVersion)}` : 'terbaru';
      const line = info.isAheadOfRemote
        ? `Versi terpasang v${escapeHtml(info.currentVersion)} lebih baru dari rilis GitHub (${latestText}).`
        : `Versi terpasang v${escapeHtml(info.currentVersion)} sudah terbaru (${latestText}).`;
      updateBox.innerHTML = `
        <div>${line}</div>
        <div class="mm-set-actions-row">
          <a class="mm-set-btn" href="${escapeHtml(info.releaseUrl || 'https://github.com/Abubkr12/Mentari-Unpam/releases')}" target="_blank" rel="noopener noreferrer">Lihat Rilis GitHub</a>
        </div>
      `;
    }
  };

  const syncFromStorage = async () => {
    const data = await Storage.get([
      'gemini_model',
      'gemini_thinking_level',
      'mentari_auto_finish_quiz',
      'gemini_auto_fallback',
      'mentari_student_prodi',
      'mentari_auto_check_update'
    ]);

    const resolvedModel = (data.gemini_model && VALID_FREE_MODEL_IDS.includes(data.gemini_model))
      ? data.gemini_model
      : DEFAULT_FREE_MODEL;
    if (selModel) selModel.value = resolvedModel;
    renderThinking(resolvedModel, data.gemini_thinking_level);

    if (selTheme) selTheme.value = await ThemeHelper.getThemePreference();
    if (chkAutoFinish) chkAutoFinish.checked = Boolean(data.mentari_auto_finish_quiz);
    if (chkAutoFallback) chkAutoFallback.checked = data.gemini_auto_fallback === true;
    if (inpProdi) inpProdi.value = String(data.mentari_student_prodi || '');
    if (chkAutoUpdate) chkAutoUpdate.checked = data.mentari_auto_check_update !== false;

    if (versionLabel) {
      let ver = '2.3.0';
      try {
        if (Storage.isContextValid() && chrome.runtime?.getManifest) {
          ver = chrome.runtime.getManifest().version || ver;
        }
      } catch {}
      versionLabel.textContent = `Versi terpasang: v${ver}`;
    }

    await renderApiKeySummary();
    await renderModelStatus();
  };

  selModel?.addEventListener('change', () => {
    const chosen = selModel.value;
    if (!VALID_FREE_MODEL_IDS.includes(chosen)) return;
    const nextLevel = renderThinking(chosen, selThinking?.value);
    Storage.set({ gemini_model: chosen, gemini_thinking_level: nextLevel });
    Toast.success(`Model Gemini diubah ke ${chosen} (${THINKING_LEVEL_META[nextLevel]?.shortLabel || nextLevel}).`);
    renderModelStatus();
  });

  selThinking?.addEventListener('change', () => {
    const modelId = selModel?.value || DEFAULT_FREE_MODEL;
    const resolved = resolveThinkingLevelForModel(modelId, selThinking.value);
    Storage.set({ gemini_thinking_level: resolved });
    Toast.success(`Effort diubah ke ${THINKING_LEVEL_META[resolved]?.label || resolved}.`);
  });

  btnStatusToggle?.addEventListener('click', () => {
    const opening = !statusPanel?.classList.contains('open');
    statusPanel?.classList.toggle('open', opening);
    btnStatusToggle.setAttribute('aria-expanded', opening ? 'true' : 'false');
    if (opening) renderModelStatus();
  });

  btnCheckHealth?.addEventListener('click', async () => {
    btnCheckHealth.disabled = true;
    btnCheckHealth.textContent = 'Memeriksa...';
    const res = await Storage.sendMessage(
      { action: 'checkModelsHealth' },
      { success: false, error: 'Context ekstensi perlu dimuat ulang. Refresh halaman lalu coba lagi.' }
    );
    btnCheckHealth.disabled = false;
    btnCheckHealth.textContent = 'Cek Koneksi API';
    if (res?.success) {
      Toast.success('Status koneksi model berhasil diperbarui.');
      renderModelStatus();
    } else {
      Toast.warning(res?.error || 'Gagal memeriksa koneksi Google API.');
    }
  });

  btnApiKey?.addEventListener('click', () => {
    if (typeof onOpenApiKey === 'function') {
      onOpenApiKey();
    } else {
      window.dispatchEvent(new CustomEvent('mentari-update-api-key'));
    }
  });

  selTheme?.addEventListener('change', async () => {
    const pref = selTheme.value;
    await ThemeHelper.setThemePreference(pref);
    const label = pref === 'system' ? 'Ikuti Sistem' : (pref === 'light' ? 'Mode Terang' : 'Mode Gelap');
    Toast.info(`Tema diubah ke: ${label}`);
  });

  chkAutoFinish?.addEventListener('change', () => {
    Storage.set({ mentari_auto_finish_quiz: chkAutoFinish.checked });
    Toast.info(`Otomatis selesai kuis: ${chkAutoFinish.checked ? 'Aktif' : 'Nonaktif'}`);
  });

  chkAutoFallback?.addEventListener('change', () => {
    Storage.set({ gemini_auto_fallback: chkAutoFallback.checked });
    Toast.info(`Fallback model cadangan: ${chkAutoFallback.checked ? 'Aktif' : 'Nonaktif'}`);
  });

  let prodiTimer = null;
  inpProdi?.addEventListener('input', () => {
    clearTimeout(prodiTimer);
    prodiTimer = setTimeout(() => {
      Storage.set({ mentari_student_prodi: inpProdi.value.trim() });
    }, 180);
  });

  chkAutoUpdate?.addEventListener('change', () => {
    Storage.set({ mentari_auto_check_update: chkAutoUpdate.checked });
    Toast.info(`Cek pembaruan otomatis: ${chkAutoUpdate.checked ? 'Aktif' : 'Nonaktif'}`);
  });

  btnCheckUpdate?.addEventListener('click', async () => {
    btnCheckUpdate.disabled = true;
    btnCheckUpdate.textContent = 'Memeriksa...';
    const res = await Storage.sendMessage({ action: 'checkExtensionUpdate', force: true }, null);
    btnCheckUpdate.disabled = false;
    btnCheckUpdate.textContent = 'Periksa Pembaruan';
    if (!res) {
      Toast.warning('Gagal memeriksa pembaruan ekstensi.');
      return;
    }
    renderUpdateBox(res);
    if (!res.success) {
      Toast.warning(res.error || 'Gagal menghubungi GitHub.');
    } else if (res.hasUpdate) {
      Toast.success(`Pembaruan v${res.latestVersion} tersedia.`);
    } else {
      Toast.info(`Ekstensi sudah terbaru (v${res.currentVersion}).`);
    }
  });

  Storage.onChanged((changes, area) => {
    if (area !== 'local') return;
    if (changes.gemini_model || changes.gemini_thinking_level) {
      const nextModel = (changes.gemini_model?.newValue && VALID_FREE_MODEL_IDS.includes(changes.gemini_model.newValue))
        ? changes.gemini_model.newValue
        : (selModel?.value || DEFAULT_FREE_MODEL);
      if (selModel && selModel.value !== nextModel) selModel.value = nextModel;
      renderThinking(nextModel, changes.gemini_thinking_level?.newValue ?? selThinking?.value);
      renderModelStatus();
    }
    if (changes.mentari_theme && selTheme) {
      const raw = changes.mentari_theme.newValue;
      const pref = (raw === 'light' || raw === 'dark') ? raw : 'system';
      if (selTheme.value !== pref) selTheme.value = pref;
    }
    if (changes.mentari_auto_finish_quiz && chkAutoFinish) {
      chkAutoFinish.checked = Boolean(changes.mentari_auto_finish_quiz.newValue);
    }
    if (changes.gemini_auto_fallback && chkAutoFallback) {
      chkAutoFallback.checked = changes.gemini_auto_fallback.newValue === true;
    }
    if (changes.mentari_student_prodi && inpProdi) {
      const next = String(changes.mentari_student_prodi.newValue || '');
      if (inpProdi.value !== next) inpProdi.value = next;
    }
    if (changes.mentari_auto_check_update && chkAutoUpdate) {
      chkAutoUpdate.checked = changes.mentari_auto_check_update.newValue !== false;
    }
    if (changes.geminiApiKey || changes.geminiApiKeys) {
      renderApiKeySummary();
      renderModelStatus();
    }
    if (changes.mentari_model_telemetry) {
      renderModelStatus();
    }
  });

  syncFromStorage();
  return { refresh: syncFromStorage };
}
