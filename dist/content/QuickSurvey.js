(() => {
  // src/utils/humanizer.js
  var Humanizer = {
    /**
     * Jeda waktu statis
     */
    delay(ms) {
      return new Promise((resolve) => setTimeout(resolve, ms));
    },
    /**
     * Jeda waktu acak (jitter) dalam rentang min dan max
     */
    randomDelay(minMs = 1500, maxMs = 4500) {
      const jitter = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
      return this.delay(jitter);
    },
    /**
     * Menghitung jeda baca natural berdasarkan panjang teks soal kuis
     * Dioptimalkan agar gesit dan responsif (350 - 600ms) tanpa membebani browser
     */
    async readingPacing(text = "", minBaseMs = 350, maxBaseMs = 700) {
      const wordCount = (text || "").trim().split(/\s+/).filter(Boolean).length;
      const calculated = minBaseMs + wordCount * 15;
      const targetMs = Math.min(Math.max(calculated, minBaseMs), maxBaseMs);
      const variance = (Math.random() * 0.2 - 0.1) * targetMs;
      const finalDelay = Math.round(targetMs + variance);
      await this.delay(finalDelay);
      return finalDelay;
    },
    /**
     * Mensimulasikan klik mouse natural manusia dengan scrolling halus
     * dan rangkaian event mouse lengkap (pointerdown -> mousedown -> focus -> click).
     * Mendukung mode fast untuk transisi cepat kuis.
     */
    async naturalClick(element, fast = false) {
      if (!element) return false;
      try {
        element.scrollIntoView({
          behavior: fast ? "auto" : "smooth",
          block: "center",
          inline: "nearest"
        });
      } catch {
      }
      await this.delay(fast ? 40 + Math.random() * 40 : 150 + Math.random() * 150);
      const rect = element.getBoundingClientRect();
      const clientX = rect.left + rect.width / 2 + (Math.random() * 4 - 2);
      const clientY = rect.top + rect.height / 2 + (Math.random() * 4 - 2);
      const eventOpts = {
        bubbles: true,
        cancelable: true,
        view: window,
        clientX,
        clientY
      };
      try {
        element.dispatchEvent(new PointerEvent("pointerdown", eventOpts));
        element.dispatchEvent(new MouseEvent("mousedown", eventOpts));
        if (typeof element.focus === "function") element.focus();
        await this.delay(fast ? 20 + Math.random() * 20 : 40 + Math.random() * 30);
        element.dispatchEvent(new PointerEvent("pointerup", eventOpts));
        element.dispatchEvent(new MouseEvent("mouseup", eventOpts));
        if (typeof element.click === "function") {
          element.click();
        } else {
          element.dispatchEvent(new MouseEvent("click", eventOpts));
        }
        if (element.tagName === "INPUT" && !element.checked) {
          element.checked = true;
          element.dispatchEvent(new Event("change", { bubbles: true }));
          element.dispatchEvent(new Event("input", { bubbles: true }));
        }
      } catch (e) {
        element.click();
      }
      return true;
    }
  };

  // src/utils/models.js
  var DEFAULT_FREE_MODEL = "gemini-3.5-flash-lite";
  var THINKING_LEVEL_META = {
    minimal: { id: "minimal", label: "Minimal (Tercepat)", shortLabel: "Minimal", timeoutMs: 18e3 },
    low: { id: "low", label: "Low (Cepat & Hemat)", shortLabel: "Low", timeoutMs: 18e3 },
    medium: { id: "medium", label: "Medium (Seimbang)", shortLabel: "Medium", timeoutMs: 26e3 },
    high: { id: "high", label: "High (Mendalam / Lebih Lama)", shortLabel: "High", timeoutMs: 36e3 },
    xhigh: { id: "xhigh", label: "XHigh (Maksimal / Paling Lama)", shortLabel: "XHigh", timeoutMs: 45e3 }
  };
  var ACTIVE_FREE_MODELS = [
    {
      id: "gemini-3.5-flash-lite",
      name: "Gemini 3.5 Flash-Lite",
      label: "Gemini 3.5 Flash-Lite (Rekomendasi Utama - Kuota Tinggi)",
      desc: "Model ringan untuk eksekusi berulang dengan kuota harian tinggi di Free Tier",
      thinkingLevels: ["minimal", "low", "medium", "high"],
      defaultThinkingLevel: "minimal"
    },
    {
      id: "gemini-helium",
      name: "Gemini Helium",
      label: "Gemini Helium (Baru Gen-4 - Cepat & 5 Level Effort)",
      desc: "Generasi 4 terbaru gratis di AI Studio, konteks 1M token, mendukung 5 level effort dari minimal sampai xhigh",
      thinkingLevels: ["minimal", "low", "medium", "high", "xhigh"],
      defaultThinkingLevel: "low"
    },
    {
      id: "gemini-4-hydrogen",
      name: "Gemini 4 Hydrogen",
      label: "Gemini 4 Hydrogen (Gen-4 Seimbang)",
      desc: "Generasi 4 gratis di AI Studio, konteks 1M token, akurasi dan kecepatan seimbang",
      thinkingLevels: ["low", "medium", "high", "xhigh"],
      defaultThinkingLevel: "low"
    },
    {
      id: "gemini-3.8-flash",
      name: "Gemini 3.8 Flash",
      label: "Gemini 3.8 Flash (Flagship Gen-3)",
      desc: "Flagship generasi 3 di Free Tier untuk penalaran kompleks",
      thinkingLevels: ["low", "medium", "high"],
      defaultThinkingLevel: "low"
    },
    {
      id: "gemini-3.6-flash",
      name: "Gemini 3.6 Flash",
      label: "Gemini 3.6 Flash (Seimbang)",
      desc: "Seimbang antara kecepatan respon dan pemahaman teks",
      thinkingLevels: ["minimal", "low", "medium", "high"],
      defaultThinkingLevel: "minimal"
    },
    {
      id: "gemini-3.1-flash-lite",
      name: "Gemini 3.1 Flash-Lite",
      label: "Gemini 3.1 Flash-Lite (Ringan & Cepat)",
      desc: "Latensi rendah dan hemat token di Free Tier",
      thinkingLevels: ["minimal", "low", "medium", "high"],
      defaultThinkingLevel: "minimal"
    },
    {
      id: "gemini-3-flash-preview",
      name: "Gemini 3 Flash Preview",
      label: "Gemini 3 Flash Preview (Free Tier)",
      desc: "Varian preview cepat yang tersedia gratis di AI Studio",
      thinkingLevels: ["minimal", "low", "medium", "high"],
      defaultThinkingLevel: "minimal"
    }
  ];
  var VALID_FREE_MODEL_IDS = ACTIVE_FREE_MODELS.map((m) => m.id);
  function getModelMeta(modelId) {
    return ACTIVE_FREE_MODELS.find((m) => m.id === modelId) || ACTIVE_FREE_MODELS[0];
  }
  function getSupportedThinkingLevels(modelId) {
    return getModelMeta(modelId).thinkingLevels || ["low", "medium", "high"];
  }
  function resolveThinkingLevelForModel(modelId, requestedLevel = null) {
    const meta = getModelMeta(modelId);
    const allowed = meta.thinkingLevels || ["low"];
    if (requestedLevel && allowed.includes(requestedLevel)) {
      return requestedLevel;
    }
    if (requestedLevel === "minimal" && allowed.includes("low")) {
      return "low";
    }
    if (requestedLevel === "xhigh" && allowed.includes("high")) {
      return "high";
    }
    return meta.defaultThinkingLevel || allowed[0];
  }

  // src/utils/storage.js
  var Storage = {
    /**
     * Memeriksa apakah context extension masih valid dan aktif
     */
    isContextValid() {
      try {
        return typeof chrome !== "undefined" && !!chrome.runtime && !!chrome.runtime.id;
      } catch {
        return false;
      }
    },
    /**
     * Wrapper aman untuk chrome.runtime.sendMessage agar kebal terhadap "Extension context invalidated"
     */
    async sendMessage(payload, fallback = null) {
      return new Promise((resolve) => {
        try {
          if (!this.isContextValid() || !chrome.runtime?.sendMessage) {
            resolve(fallback);
            return;
          }
          chrome.runtime.sendMessage(payload, (response) => {
            try {
              if (chrome.runtime?.lastError) {
                resolve(fallback);
                return;
              }
            } catch {
              resolve(fallback);
              return;
            }
            resolve(response !== void 0 ? response : fallback);
          });
        } catch {
          resolve(fallback);
        }
      });
    },
    /**
     * Wrapper aman untuk chrome.storage.onChanged.addListener
     */
    onChanged(listener) {
      try {
        if (this.isContextValid() && chrome.storage?.onChanged?.addListener) {
          chrome.storage.onChanged.addListener(listener);
          return true;
        }
      } catch {
      }
      return false;
    },
    /**
     * Mengambil satu atau beberapa nilai dari chrome.storage.local
     */
    async get(keys, defaults = {}) {
      return new Promise((resolve) => {
        try {
          if (this.isContextValid() && chrome.storage && chrome.storage.local) {
            chrome.storage.local.get(keys, (result) => {
              if (chrome.runtime?.lastError) {
                console.log("[Storage] Info reading storage:", chrome.runtime.lastError.message);
                resolve(this._getLocalStorageFallback(keys, defaults));
              } else {
                resolve(Object.assign({}, defaults, result));
              }
            });
          } else {
            resolve(this._getLocalStorageFallback(keys, defaults));
          }
        } catch (e) {
          if (e.message && e.message.includes("Extension context invalidated")) {
            console.warn("[Storage] Extension context invalidated (ekstensi baru di-reload). Menggunakan fallback lokal.");
          } else {
            console.error("[Storage] Get failed:", e);
          }
          resolve(this._getLocalStorageFallback(keys, defaults));
        }
      });
    },
    /**
     * Menyimpan pasangan key-value ke chrome.storage.local
     */
    async set(items) {
      return new Promise((resolve) => {
        try {
          if (this.isContextValid() && chrome.storage && chrome.storage.local) {
            chrome.storage.local.set(items, () => {
              try {
                void chrome.runtime?.lastError;
              } catch {
              }
              resolve(true);
            });
          } else {
            this._setLocalStorageFallback(items);
            resolve(true);
          }
        } catch (e) {
          this._setLocalStorageFallback(items);
          resolve(true);
        }
      });
    },
    /**
     * Menghapus satu atau beberapa keys dari chrome.storage.local
     */
    async remove(keys) {
      return new Promise((resolve) => {
        try {
          if (this.isContextValid() && chrome.storage && chrome.storage.local) {
            chrome.storage.local.remove(keys, () => {
              try {
                void chrome.runtime?.lastError;
              } catch {
              }
              resolve(true);
            });
          } else {
            const keyList = Array.isArray(keys) ? keys : [keys];
            keyList.forEach((k) => {
              try {
                localStorage.removeItem(k);
              } catch {
              }
            });
            resolve(true);
          }
        } catch {
          resolve(true);
        }
      });
    },
    /**
     * Mengambil semua data dari chrome.storage.local (atau fallback localStorage)
     */
    async getAll() {
      return new Promise((resolve) => {
        try {
          if (this.isContextValid() && chrome.storage && chrome.storage.local) {
            chrome.storage.local.get(null, (result) => {
              if (chrome.runtime?.lastError) {
                console.log("[Storage] Info reading all storage:", chrome.runtime.lastError.message);
                resolve(this._getAllLocalStorageFallback());
              } else {
                resolve(result || {});
              }
            });
          } else {
            resolve(this._getAllLocalStorageFallback());
          }
        } catch (e) {
          resolve(this._getAllLocalStorageFallback());
        }
      });
    },
    _getAllLocalStorageFallback() {
      const res = {};
      if (typeof localStorage === "undefined") return res;
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k) continue;
        try {
          const val = localStorage.getItem(k);
          if (val !== null) {
            try {
              res[k] = JSON.parse(val);
            } catch {
              res[k] = val;
            }
          }
        } catch {
        }
      }
      return res;
    },
    _getLocalStorageFallback(keys, defaults = {}) {
      const res = Object.assign({}, defaults);
      if (typeof localStorage === "undefined") return res;
      const keyList = Array.isArray(keys) ? keys : [keys];
      keyList.forEach((k) => {
        try {
          const val = localStorage.getItem(k);
          if (val !== null) {
            try {
              res[k] = JSON.parse(val);
            } catch {
              res[k] = val;
            }
          }
        } catch {
        }
      });
      return res;
    },
    _setLocalStorageFallback(items) {
      if (typeof localStorage === "undefined") return;
      const sensitiveKeys = [
        "geminiApiKey",
        "geminiApiKeys",
        "mentari_auth_token",
        "mentari_smart_question_memory",
        "mentari_completed_quiz_ids",
        "mentari_auto_pilot_state"
      ];
      for (const [k, v] of Object.entries(items)) {
        if (sensitiveKeys.includes(k)) continue;
        try {
          localStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v));
        } catch {
        }
      }
    },
    /**
     * Auto-migrasi transparan dari localStorage lama ke chrome.storage.local.
     * Dipanggil saat ekstensi pertama kali aktif.
     */
    async autoMigrateLegacyStorage() {
      try {
        if (typeof window === "undefined" || !window.localStorage) return;
        const { mentari_legacy_migrated } = await this.get("mentari_legacy_migrated", { mentari_legacy_migrated: false });
        if (mentari_legacy_migrated) return;
        const legacyKeys = [
          "mentari_auth_token",
          "mentari_user_info",
          "mentari_course_data",
          "geminiApiKey",
          "gemini_model",
          "gemini_quota",
          "mentari_auto_finish_quiz",
          "access"
        ];
        const validModels = VALID_FREE_MODEL_IDS;
        const toMigrate = {};
        let hasData = false;
        const existing = await this.get(["gemini_model", "geminiApiKey"]);
        for (const k of legacyKeys) {
          const raw = localStorage.getItem(k);
          if (raw) {
            try {
              if (k === "geminiApiKey") {
                if (!existing.geminiApiKey) {
                  try {
                    toMigrate[k] = atob(raw);
                  } catch {
                    toMigrate[k] = raw;
                  }
                  hasData = true;
                }
              } else if (k === "gemini_model") {
                let parsedModel = raw;
                try {
                  parsedModel = JSON.parse(raw);
                } catch {
                }
                if (!existing.gemini_model && validModels.includes(parsedModel)) {
                  toMigrate[k] = parsedModel;
                  hasData = true;
                }
              } else {
                if (!existing[k]) {
                  toMigrate[k] = JSON.parse(raw);
                  hasData = true;
                }
              }
            } catch {
              if (!existing[k]) {
                toMigrate[k] = raw;
                hasData = true;
              }
            }
          }
        }
        toMigrate.mentari_legacy_migrated = true;
        await this.set(toMigrate);
        try {
          localStorage.removeItem("geminiApiKey");
        } catch {
        }
        console.log("[Storage] Auto-migrasi dari legacy localStorage berhasil diselesaikan.");
      } catch (e) {
        console.log("[Storage] Auto-migrasi info:", e.message);
      }
    }
  };

  // src/utils/theme.js
  var ThemeHelper = {
    detectSystemTheme() {
      try {
        if (typeof window !== "undefined" && window.matchMedia) {
          return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        }
      } catch {
      }
      return "light";
    },
    async getThemePreference() {
      try {
        const res = await Storage.get("mentari_theme", { mentari_theme: null });
        const saved = res?.mentari_theme;
        if (saved === "light" || saved === "dark") return saved;
      } catch {
      }
      return "system";
    },
    async getEffectiveTheme() {
      const pref = await this.getThemePreference();
      return pref === "system" ? this.detectSystemTheme() : pref;
    },
    async setThemePreference(pref) {
      const normalized = pref === "light" || pref === "dark" ? pref : "system";
      await Storage.set({ mentari_theme: normalized });
      const effective = normalized === "system" ? this.detectSystemTheme() : normalized;
      try {
        window.dispatchEvent(new CustomEvent("mentari-theme-changed", {
          detail: { theme: effective, preference: normalized }
        }));
      } catch {
      }
      return effective;
    },
    async setManualTheme(theme) {
      return this.setThemePreference(theme);
    },
    watchTheme(callback) {
      if (typeof callback !== "function") return;
      try {
        if (typeof window !== "undefined" && window.matchMedia) {
          const mq = window.matchMedia("(prefers-color-scheme: dark)");
          const onMediaChange = async () => {
            const pref = await this.getThemePreference();
            if (pref === "system") {
              callback(this.detectSystemTheme(), "system");
            }
          };
          if (mq.addEventListener) mq.addEventListener("change", onMediaChange);
          else if (mq.addListener) mq.addListener(onMediaChange);
        }
      } catch {
      }
      try {
        window.addEventListener("mentari-theme-changed", (e) => {
          if (e.detail?.theme) {
            callback(e.detail.theme, e.detail.preference || e.detail.theme);
          }
        });
      } catch {
      }
      Storage.onChanged((changes, area) => {
        if (area !== "local" || !changes.mentari_theme) return;
        const raw = changes.mentari_theme.newValue;
        const pref = raw === "light" || raw === "dark" ? raw : "system";
        const effective = pref === "system" ? this.detectSystemTheme() : pref;
        callback(effective, pref);
      });
    }
  };

  // src/utils/toast.js
  var ToastManager = class {
    constructor() {
      this.host = null;
      this.shadow = null;
      this.container = null;
      this._init();
    }
    _init() {
      if (typeof document === "undefined") return;
      this.host = document.createElement("div");
      this.host.id = "mentari-toast-host";
      this.host.style.position = "fixed";
      this.host.style.top = "20px";
      this.host.style.right = "20px";
      this.host.style.zIndex = "2147483647";
      this.host.style.pointerEvents = "none";
      this.shadow = this.host.attachShadow({ mode: "closed" });
      const style = document.createElement("style");
      style.textContent = `
      .toast-container {
        display: flex;
        flex-direction: column;
        gap: 10px;
        max-width: 380px;
      }
      .toast-card {
        pointer-events: auto;
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 12px 16px;
        background: rgba(18, 18, 20, 0.95);
        backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 12px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
        color: #f0f0f0;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 13px;
        line-height: 1.4;
        animation: slideIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        transition: opacity 0.25s ease, transform 0.25s ease;
      }
      .toast-card.hide {
        opacity: 0;
        transform: translateX(30px);
      }
      @keyframes slideIn {
        from { opacity: 0; transform: translateX(40px); }
        to { opacity: 1; transform: translateX(0); }
      }
      .toast-icon {
        flex-shrink: 0;
        width: 20px;
        height: 20px;
        margin-top: 1px;
      }
      .toast-content {
        flex-grow: 1;
      }
      .toast-title {
        font-weight: 600;
        font-size: 13px;
        margin-bottom: 2px;
        color: #fff;
      }
      .toast-message {
        color: #b0b3b8;
        font-size: 12px;
        word-break: break-word;
      }
      .toast-close {
        flex-shrink: 0;
        background: none;
        border: none;
        color: #777;
        cursor: pointer;
        padding: 0;
        margin-left: 4px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: color 0.2s;
      }
      .toast-close:hover {
        color: #fff;
      }
      /* Variants */
      .toast-info { border-left: 3px solid #3b82f6; }
      .toast-info .toast-icon { color: #3b82f6; }
      .toast-success { border-left: 3px solid #10b981; }
      .toast-success .toast-icon { color: #10b981; }
      .toast-warning { border-left: 3px solid #f59e0b; }
      .toast-warning .toast-icon { color: #f59e0b; }
      .toast-error { border-left: 3px solid #ef4444; }
      .toast-error .toast-icon { color: #ef4444; }
      /* Light Theme */
      .toast-card.theme-light {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        box-shadow: 0 10px 28px rgba(15, 23, 42, 0.14);
        color: #0f172a;
      }
      .toast-card.theme-light .toast-title { color: #0f172a; }
      .toast-card.theme-light .toast-message { color: #475569; }
      .toast-card.theme-light .toast-close:hover { color: #0f172a; }
    `;
      this.container = document.createElement("div");
      this.container.className = "toast-container";
      this.shadow.appendChild(style);
      this.shadow.appendChild(this.container);
      const mount = () => {
        if (document.body && !document.getElementById("mentari-toast-host")) {
          document.body.appendChild(this.host);
        }
      };
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mount);
      } else {
        mount();
      }
    }
    _getIconSvg(type) {
      switch (type) {
        case "success":
          return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`;
        case "warning":
          return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`;
        case "error":
          return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`;
        default:
          return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`;
      }
    }
    show(options) {
      if (!this.container) return;
      if (document.body && !this.host.parentElement) {
        document.body.appendChild(this.host);
      }
      const {
        title = "",
        message = "",
        type = "info",
        // 'info' | 'success' | 'warning' | 'error'
        duration = 4500
      } = typeof options === "string" ? { message: options } : options;
      const card = document.createElement("div");
      const isLightSync = ThemeHelper.detectSystemTheme() === "light";
      card.className = `toast-card toast-${type} ${isLightSync ? "theme-light" : ""}`;
      ThemeHelper.getEffectiveTheme().then((t) => {
        card.classList.toggle("theme-light", t === "light");
      }).catch(() => {
      });
      card.innerHTML = `
      <div class="toast-icon">${this._getIconSvg(type)}</div>
      <div class="toast-content">
        ${title ? `<div class="toast-title">${title}</div>` : ""}
        <div class="toast-message">${message}</div>
      </div>
      <button class="toast-close" aria-label="Tutup">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
    `;
      const closeBtn = card.querySelector(".toast-close");
      const dismiss = () => {
        card.classList.add("hide");
        setTimeout(() => {
          if (card.parentElement) card.remove();
        }, 250);
      };
      closeBtn.addEventListener("click", dismiss);
      if (duration > 0) {
        setTimeout(dismiss, duration);
      }
      this.container.appendChild(card);
    }
    _notify(type, defaultTitle, defaultDuration, message, titleOrDuration) {
      const isNumericArg = typeof titleOrDuration === "number" && Number.isFinite(titleOrDuration);
      const title = isNumericArg || !titleOrDuration ? defaultTitle : String(titleOrDuration);
      const duration = isNumericArg ? titleOrDuration : defaultDuration;
      this.show({ title, message, type, duration });
    }
    success(message, titleOrDuration) {
      this._notify("success", "Berhasil", 4500, message, titleOrDuration);
    }
    error(message, titleOrDuration) {
      this._notify("error", "Terjadi Kesalahan", 6e3, message, titleOrDuration);
    }
    warning(message, titleOrDuration) {
      this._notify("warning", "Perhatian", 4500, message, titleOrDuration);
    }
    info(message, titleOrDuration) {
      this._notify("info", "Informasi", 4500, message, titleOrDuration);
    }
  };
  var Toast = new ToastManager();

  // src/utils/course-parser.js
  var MATERIAL_TYPE_LABELS = {
    POWER_POINT: "Power Point",
    BUKU_ISBN: "Buku ISBN",
    VIDEO_AJAR: "Video Ajar",
    ARTIKEL_RISET: "Artikel Riset",
    MATERI_LAINNYA: "Materi Lainnya",
    PENUGASAN_TERSTRUKTUR: "Penugasan"
  };
  var MATERIAL_TEMPLATES = new Set(Object.keys(MATERIAL_TYPE_LABELS));
  function escapeHtml(value) {
    if (value === null || value === void 0) return "";
    return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  // src/utils/khs-survey-helper.js
  var KHS_SURVEY_MODES = [
    {
      id: "scale_1",
      label: "Skala 1",
      shortLabel: "1",
      scale: 1,
      desc: "Kurang / Tidak Pernah / Tidak Mampu"
    },
    {
      id: "scale_2",
      label: "Skala 2",
      shortLabel: "2",
      scale: 2,
      desc: "Cukup / Kadang-kadang / Kurang Mampu"
    },
    {
      id: "scale_3",
      label: "Skala 3",
      shortLabel: "3",
      scale: 3,
      desc: "Baik / Sering / Mampu"
    },
    {
      id: "scale_4",
      label: "Skala 4",
      shortLabel: "4",
      scale: 4,
      desc: "Sangat Baik / Selalu / Sangat Mampu"
    },
    {
      id: "ai",
      label: "Mode AI",
      shortLabel: "AI",
      scale: null,
      desc: "Analisis dari data Mentari & catatan singkat"
    }
  ];
  var KHS_AI_STYLES = [
    {
      id: "proportional",
      label: "Proporsional (Min. Skala 2, Rekomendasi)",
      minScale: 2
    },
    {
      id: "strict",
      label: "Ketat Berbasis LMS (Skala 1-4)",
      minScale: 1
    }
  ];
  function normalizeTitle(text) {
    return String(text || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  }
  function getCourseNoteKey({ courseCode = "", courseTitle = "" } = {}) {
    const cleanCode = String(courseCode || "").trim().toUpperCase();
    if (cleanCode) return cleanCode;
    return normalizeTitle(courseTitle);
  }
  function filterBatchPending(catalog, excludedKeys) {
    if (!Array.isArray(catalog) || catalog.length === 0) return [];
    const excluded = excludedKeys instanceof Set ? excludedKeys : new Set(Array.isArray(excludedKeys) ? excludedKeys : []);
    return catalog.filter((item) => {
      const key = String(item?.key || getCourseNoteKey(item) || "").trim();
      return !excluded.has(key);
    });
  }
  function applyCourseQueueOrder(items, orderedKeys) {
    if (!Array.isArray(items) || items.length === 0) return [];
    const byKey = /* @__PURE__ */ new Map();
    items.forEach((item) => {
      const key = String(item?.key || getCourseNoteKey(item) || "").trim();
      if (key && !byKey.has(key)) byKey.set(key, item);
    });
    const out = [];
    const used = /* @__PURE__ */ new Set();
    if (Array.isArray(orderedKeys)) {
      orderedKeys.forEach((rawKey) => {
        const key = String(rawKey || "").trim();
        if (!key || used.has(key) || !byKey.has(key)) return;
        used.add(key);
        out.push(byKey.get(key));
      });
    }
    items.forEach((item) => {
      const key = String(item?.key || getCourseNoteKey(item) || "").trim();
      if (!key || used.has(key)) return;
      used.add(key);
      out.push(item);
    });
    return out;
  }
  function reorderCourseKeys(keys, fromIndex, toIndex) {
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
  function formatScaleDistribution(scales) {
    const counts = { 1: 0, 2: 0, 3: 0, 4: 0 };
    (Array.isArray(scales) ? scales : []).forEach((s) => {
      const num = Math.min(4, Math.max(1, Math.round(Number(s) || 0)));
      if (counts[num] !== void 0) counts[num] += 1;
    });
    const parts = [];
    for (let sc = 1; sc <= 4; sc++) {
      if (counts[sc] > 0) parts.push(`${counts[sc]}x Skala ${sc}`);
    }
    return parts.length > 0 ? parts.join(", ") : "-";
  }
  function resolveCourseNote(courseNotesMap, course = {}) {
    if (!courseNotesMap || typeof courseNotesMap !== "object") return "";
    const key = getCourseNoteKey(course);
    if (key && typeof courseNotesMap[key] === "string" && courseNotesMap[key].trim()) {
      return courseNotesMap[key].trim();
    }
    return typeof courseNotesMap.__global__ === "string" ? courseNotesMap.__global__.trim() : "";
  }
  function extractMentariCourseEvidence(storageSnapshot, { courseCode = "", courseTitle = "" } = {}) {
    const cleanCode = String(courseCode || "").trim().toUpperCase();
    const normTitle = normalizeTitle(courseTitle);
    const caches = [];
    if (storageSnapshot && typeof storageSnapshot === "object") {
      for (const [key, val] of Object.entries(storageSnapshot)) {
        if (!key.startsWith("mentari_cached_data_") || !val || typeof val !== "object") continue;
        if (Array.isArray(val.courses) && val.courses.length > 0) {
          caches.push(val);
        }
      }
      caches.sort((a, b) => Number(b.updatedAt || b.lastSyncedAt || 0) - Number(a.updatedAt || a.lastSyncedAt || 0));
    }
    const syncedCoursesCount = caches.length > 0 ? caches[0].courses.length : 0;
    const cacheAvailable = syncedCoursesCount > 0;
    let emptySummary = "Cache Mentari belum tersinkron. Buka mentari.unpam.ac.id sekali agar data materi dan forum terbaca.";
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
      fullCourseCode: "",
      courseTitle: String(courseTitle || "").trim(),
      lecturer: "",
      kelas: "",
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
    if (!cacheAvailable || !cleanCode && !normTitle) return empty;
    for (const cache of caches) {
      const matchedCourse = cache.courses.find((c) => {
        const fullCode = String(c?.kode_course || c?.kode || "").toUpperCase();
        const idMk = String(c?.id_mata_kuliah || "").toUpperCase();
        if (cleanCode && (idMk === cleanCode || fullCode.includes(cleanCode))) {
          return true;
        }
        if (normTitle) {
          const cTitle = normalizeTitle(c?.nama_mata_kuliah || String(c?.coursename || "").split("#")[0].replace(/^\[\d+\]\s*/, ""));
          if (cTitle && (cTitle === normTitle || cTitle.includes(normTitle) || normTitle.includes(cTitle))) {
            return true;
          }
        }
        return false;
      });
      if (!matchedCourse) continue;
      const fullCourseCode = String(matchedCourse.kode_course || matchedCourse.kode || "");
      const details = cache.courseDetails?.[fullCourseCode] || null;
      const forumsMeta = cache.courseForumsMeta?.[fullCourseCode] || null;
      const examItems = Array.isArray(cache.examItems) ? cache.examItems.filter((ex) => String(ex?.courseCode || "") === fullCourseCode) : [];
      const sections = Array.isArray(details?.sections) ? details.sections.filter((s) => !s?.isExamSection) : [];
      const totalMeetings = details?.progress?.totalMeetings || sections.length;
      let meetingsWithMaterials = 0;
      let materialCount = 0;
      for (const s of sections) {
        const mats = Array.isArray(s?.materials) ? s.materials.length : 0;
        if (mats > 0 || s?.hasMaterials) meetingsWithMaterials += 1;
        materialCount += mats;
      }
      const activeForumsCount = Number(forumsMeta?.activeCount || 0);
      const unavailableForumsCount = Array.isArray(forumsMeta?.unavailableMeetings) ? forumsMeta.unavailableMeetings.length : 0;
      const examCount = examItems.length;
      const gradedExamCount = examItems.filter((ex) => ex?.status === "GRADED").length;
      const hasExamGradeComment = examItems.some((ex) => Boolean(ex?.gradeComment));
      const lecturer = String(
        matchedCourse.nama_dosen || examItems.find((ex) => ex?.lecturer)?.lecturer || ""
      ).trim();
      const resolvedTitle = String(
        details?.title || matchedCourse.nama_mata_kuliah || courseTitle || fullCourseCode
      ).trim();
      const kelas = String(details?.kelas || matchedCourse.id_kelas || "").trim();
      const summaryLines = [];
      if (lecturer) summaryLines.push(`Dosen: ${lecturer}`);
      summaryLines.push(`Materi LMS: ${meetingsWithMaterials}/${totalMeetings || 0} pertemuan berisi materi (${materialCount} berkas/tautan)`);
      summaryLines.push(`Forum Diskusi: ${activeForumsCount} aktif, ${unavailableForumsCount} belum dibuka`);
      if (examCount > 0) {
        summaryLines.push(`Ujian UTS/UAS: ${gradedExamCount}/${examCount} sudah dinilai${hasExamGradeComment ? " (ada catatan dosen)" : ""}`);
      }
      return {
        matched: true,
        cacheAvailable: true,
        syncedCoursesCount,
        courseCode: cleanCode || String(matchedCourse.id_mata_kuliah || "").toUpperCase(),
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
  var SCALE_LABEL_PATTERNS = [
    { scale: 1, tests: ["tidak pernah", "tidak mampu", "sangat tidak", "kurang sekali", "sangat kurang"] },
    { scale: 2, tests: ["kadang-kadang", "kadang kadang", "kurang mampu", "tidak mampu seluruhnya", "cukup"] },
    { scale: 3, tests: ["sering", "mampu", "baik"] },
    { scale: 4, tests: ["selalu", "sangat mampu", "sangat baik", "sangat setuju", "sangat puas"] }
  ];
  function pickOptionIndexForScale(optionLabels, scale1to4) {
    const labels = Array.isArray(optionLabels) ? optionLabels : [];
    if (labels.length === 0) return -1;
    const targetScale = Math.min(4, Math.max(1, Math.round(Number(scale1to4) || 4)));
    const checkOrder = targetScale === 4 ? [4] : targetScale === 2 ? [2] : targetScale === 1 ? [1] : [3];
    for (const s of checkOrder) {
      const entry = SCALE_LABEL_PATTERNS.find((x) => x.scale === s);
      if (!entry) continue;
      for (let i = 0; i < labels.length; i++) {
        const lower = String(labels[i] || "").toLowerCase().trim();
        if (s === 3 && (lower.includes("sangat mampu") || lower.includes("sangat baik") || lower.includes("kurang mampu") || lower.includes("tidak mampu"))) {
          continue;
        }
        if (s === 1 && lower.includes("sangat")) {
          continue;
        }
        if (s === 2 && lower.includes("sangat")) {
          continue;
        }
        if (entry.tests.some((kw) => lower === kw || lower.includes(kw))) {
          return i;
        }
      }
    }
    return Math.min(labels.length - 1, Math.max(0, targetScale - 1));
  }
  function buildKhsAiBatchPrompt({
    courseTitle = "",
    courseCode = "",
    stepTitle = "",
    stepIndex = 1,
    totalSteps = 6,
    questions = [],
    mentariEvidence = null,
    studentNote = "",
    aiStyle = "proportional"
  }) {
    const isProportional = aiStyle !== "strict";
    const styleRule = isProportional ? "- Mode Proporsional (minimal Skala 2): JANGAN memberi Skala 1 hanya karena berkas tidak diunggah ke LMS, sebab dosen bisa membagikan materi di luar LMS (grup chat/tatap muka). Turunkan ke Skala 2 atau 3 jika data LMS minim atau ada catatan minus dari mahasiswa." : "- Mode Ketat Berbasis LMS (Skala 1-4): Gunakan skala 1 sampai 4 penuh secara ketat sesuai bukti LMS Mentari dan catatan mahasiswa.";
    const systemInstruction = [
      "Anda membantu mahasiswa Universitas Pamulang mengisi kuesioner evaluasi dosen KHS secara objektif dan proporsional.",
      "Skala: 1 = Tidak Pernah/Tidak Mampu/Kurang, 2 = Kadang-kadang/Kurang Mampu/Cukup, 3 = Sering/Mampu/Baik, 4 = Selalu/Sangat Mampu/Sangat Baik.",
      "Aturan penilaian:",
      "- Pertanyaan daring, LMS, materi, RPS, forum, dan penilaian mengacu pada data Mentari yang diberikan.",
      "- Pertanyaan tatap muka/luring mengacu pada catatan singkat mahasiswa. Jika catatan mahasiswa kosong, beri skor wajar 3 atau 4 secara seimbang tanpa mengarang keluhan negatif.",
      styleRule,
      '- Keluarkan HANYA JSON valid tanpa markdown dengan format: {"answers":[{"index":0,"scale":4}],"reason":"Alasan singkat 1 kalimat merujuk data Mentari atau catatan."}'
    ].join("\n");
    const evidenceBlock = mentariEvidence?.matched ? mentariEvidence.summaryLines.map((l) => `- ${l}`).join("\n") : "- Data LMS Mentari belum tersinkron di cache lokal.";
    const noteBlock = String(studentNote || "").trim() ? String(studentNote).trim() : "(Tidak ada catatan tambahan dari mahasiswa)";
    const qLines = (Array.isArray(questions) ? questions : []).map((q, idx) => {
      const opts = Array.isArray(q.options) ? q.options.join(" | ") : "1 | 2 | 3 | 4";
      return `${idx}. ${q.text} [Opsi: ${opts}]`;
    }).join("\n");
    const prompt = [
      `Mata Kuliah: ${courseTitle || "-"}${courseCode ? ` (${courseCode})` : ""}`,
      `Tahap ${stepIndex}/${totalSteps}: ${stepTitle || "Evaluasi Dosen"}`,
      "",
      "Data Objektif LMS Mentari:",
      evidenceBlock,
      "",
      `Catatan Mahasiswa (luring/pengalaman langsung): ${noteBlock}`,
      "",
      "Daftar Pertanyaan:",
      qLines,
      "",
      `Kembalikan JSON dengan tepat ${questions.length} item di array "answers" (index 0 sampai ${Math.max(0, questions.length - 1)}) dan satu field string "reason" singkat (1 kalimat).`
    ].join("\n");
    return { systemInstruction, prompt };
  }
  function parseKhsAiBatchResponse(rawText, questionCount, fallbackScale = 4, { minScale = 1 } = {}) {
    const count = Math.max(0, Number(questionCount) || 0);
    const safeMin = Math.min(4, Math.max(1, Math.round(Number(minScale) || 1)));
    const safeFallback = Math.min(4, Math.max(safeMin, Math.round(Number(fallbackScale) || 4)));
    const scales = new Array(count).fill(safeFallback);
    if (count === 0) {
      return { ok: true, scales, usedFallbackCount: 0, reason: "" };
    }
    let cleaned = String(rawText || "").trim();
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
        } catch {
        }
      }
    }
    if (!parsed) {
      return { ok: false, scales, usedFallbackCount: count, reason: "" };
    }
    const filled = /* @__PURE__ */ new Set();
    const clampScale = (v) => {
      const num = Number(v);
      if (!Number.isFinite(num)) return null;
      return Math.min(4, Math.max(safeMin, Math.round(num)));
    };
    if (Array.isArray(parsed)) {
      for (let i = 0; i < Math.min(count, parsed.length); i++) {
        const item = parsed[i];
        if (item && typeof item === "object") {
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
        if (item && typeof item === "object") {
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
    const reason = parsed && !Array.isArray(parsed) && typeof parsed.reason === "string" ? parsed.reason.trim().replace(/\s+/g, " ").slice(0, 180) : "";
    const usedFallbackCount = count - filled.size;
    return {
      ok: filled.size > 0,
      scales,
      usedFallbackCount,
      reason
    };
  }

  // src/content/QuickSurvey.js
  var GLOBAL_NOTE_KEY = "__global__";
  var KhsSurveyAssistant = class {
    constructor() {
      this.currentTheme = ThemeHelper.detectSystemTheme();
      this.host = null;
      this.shadow = null;
      this.isOpen = false;
      this.isMinimized = false;
      this.isRunning = false;
      this.shouldStop = false;
      this.selectedMode = "scale_4";
      this.selectedModel = DEFAULT_FREE_MODEL;
      this.selectedEffort = resolveThinkingLevelForModel(DEFAULT_FREE_MODEL, "minimal");
      this.aiStyle = "proportional";
      this.autoNext = true;
      this.autoSaveNonAi = false;
      this.autoSaveAi = false;
      this.hasApiKey = false;
      this.queueOrder = [];
      this.excludedBatchKeys = /* @__PURE__ */ new Set();
      this.queueOpen = true;
      this.noteScope = "course";
      this.selectedNoteCourseKey = "";
      this.courseNotes = {};
      this._noteSaveTimer = null;
      this.aiStepLogs = [];
      this._isQueueAnimating = false;
      this._isQueueDragging = false;
      this.activeCourse = { courseCode: "", courseTitle: "" };
      this.mentariEvidence = null;
      this.statusMessage = "Siap digunakan di halaman KHS My UNPAM.";
      this.statusKind = "idle";
      this.observer = null;
      this._syncTimer = null;
      this._customPositioned = false;
      this._init();
    }
    async _init() {
      this.currentTheme = await ThemeHelper.getEffectiveTheme();
      ThemeHelper.watchTheme((t) => {
        this.currentTheme = t;
        this._applyTheme();
      });
      await this._loadPrefsAndKeys();
      Storage.onChanged((changes, area) => {
        if (area !== "local") return;
        let touchedAi = false;
        if (changes.gemini_model) {
          const next = changes.gemini_model.newValue;
          if (next && VALID_FREE_MODEL_IDS.includes(next)) {
            this.selectedModel = next;
            this.selectedEffort = resolveThinkingLevelForModel(next, this.selectedEffort);
            touchedAi = true;
          }
        }
        if (changes.gemini_thinking_level) {
          this.selectedEffort = resolveThinkingLevelForModel(this.selectedModel, changes.gemini_thinking_level.newValue);
          touchedAi = true;
        }
        if (changes.geminiApiKey || changes.geminiApiKeys) {
          this._refreshApiKeyStatus();
        }
        if (changes.khs_course_notes && changes.khs_course_notes.newValue && typeof changes.khs_course_notes.newValue === "object") {
          this.courseNotes = { ...changes.khs_course_notes.newValue };
          this._syncNoteControlsDom();
        }
        if (changes.khs_queue_order && Array.isArray(changes.khs_queue_order.newValue)) {
          this.queueOrder = changes.khs_queue_order.newValue.slice();
          this._syncQueueDom();
        }
        if (touchedAi && this.shadow) {
          this._syncAiControlsDom();
        }
      });
      document.addEventListener("click", (e) => {
        const btn = e.target?.closest?.("table.q-table tbody tr button");
        if (!btn || !/isi\s+kuesioner/i.test(btn.textContent || "")) return;
        const info = this._readCourseFromRow(btn.closest("tr"));
        if (info.courseCode || info.courseTitle) {
          this._setActiveCourse(info);
        }
      }, true);
      window.addEventListener("mentari-survey-trigger", () => {
        if (this.isOpen && !this.isMinimized) {
          this.closePanel();
        } else {
          this.openPanel();
        }
      });
      window.addEventListener("resize", () => {
        if (this.host && this._customPositioned) {
          const rect = this.host.getBoundingClientRect();
          this._applyPanelPosition({ left: rect.left, top: rect.top });
        }
      });
      this._startModalObserver();
      this._injectFallbackDockButtonIfNeeded();
    }
    async _loadPrefsAndKeys() {
      try {
        const data = await Storage.get([
          "khs_survey_mode",
          "khs_auto_next",
          "khs_auto_save",
          "khs_ai_auto_save",
          "khs_ai_style",
          "khs_course_notes",
          "khs_queue_order",
          "gemini_model",
          "gemini_thinking_level"
        ]);
        if (data.khs_survey_mode && KHS_SURVEY_MODES.some((m) => m.id === data.khs_survey_mode)) {
          this.selectedMode = data.khs_survey_mode;
        }
        if (typeof data.khs_auto_next === "boolean") this.autoNext = data.khs_auto_next;
        if (typeof data.khs_auto_save === "boolean") this.autoSaveNonAi = data.khs_auto_save;
        if (typeof data.khs_ai_auto_save === "boolean") this.autoSaveAi = data.khs_ai_auto_save;
        if (data.khs_ai_style && KHS_AI_STYLES.some((s) => s.id === data.khs_ai_style)) {
          this.aiStyle = data.khs_ai_style;
        }
        if (data.khs_course_notes && typeof data.khs_course_notes === "object") {
          this.courseNotes = { ...data.khs_course_notes };
        }
        if (Array.isArray(data.khs_queue_order)) {
          this.queueOrder = data.khs_queue_order.slice();
        }
        const resolvedModel = data.gemini_model && VALID_FREE_MODEL_IDS.includes(data.gemini_model) ? data.gemini_model : DEFAULT_FREE_MODEL;
        this.selectedModel = resolvedModel;
        this.selectedEffort = resolveThinkingLevelForModel(resolvedModel, data.gemini_thinking_level);
      } catch {
      }
      await this._refreshApiKeyStatus();
    }
    _getCurrentAutoSave() {
      return this.selectedMode === "ai" ? this.autoSaveAi : this.autoSaveNonAi;
    }
    _getActiveNoteStorageKey() {
      if (this.noteScope === "global") return GLOBAL_NOTE_KEY;
      return this.selectedNoteCourseKey || "";
    }
    _setActiveCourse(info) {
      this.activeCourse = {
        courseCode: String(info?.courseCode || "").trim(),
        courseTitle: String(info?.courseTitle || "").trim()
      };
      const key = getCourseNoteKey(this.activeCourse);
      if (key && !this.excludedBatchKeys.has(key)) {
        this.selectedNoteCourseKey = key;
      }
      this._refreshMentariEvidence();
      this._syncQueueDom();
      this._syncNoteControlsDom();
    }
    async _refreshApiKeyStatus() {
      try {
        const res = await Storage.sendMessage({ action: "getGeminiApiKeys" }, null);
        this.hasApiKey = Boolean(res?.activeKey || Array.isArray(res?.keys) && res.keys.length > 0);
        this._renderApiKeyWarning();
      } catch {
        this.hasApiKey = false;
      }
    }
    async _refreshMentariEvidence() {
      try {
        const all = await Storage.get(null);
        this.mentariEvidence = extractMentariCourseEvidence(all, this.activeCourse);
        if (this.isOpen) this._renderContextCard();
      } catch {
        this.mentariEvidence = null;
      }
    }
    _injectFallbackDockButtonIfNeeded() {
      setTimeout(() => {
        if (document.getElementById("mentari-myunpam-dock-host") || document.getElementById("mentari-survey-btn-host")) {
          return;
        }
        const host = document.createElement("div");
        host.id = "mentari-survey-btn-host";
        host.style.position = "fixed";
        host.style.bottom = "20px";
        host.style.left = "20px";
        host.style.zIndex = "2147483640";
        const shadow = host.attachShadow({ mode: "closed" });
        const style = document.createElement("style");
        style.textContent = `
        .fallback-btn {
          background: #14161a;
          color: #f8fafc;
          border: 1px solid #2e3440;
          border-radius: 8px;
          padding: 8px 14px;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(0,0,0,0.3);
        }
        .fallback-btn.theme-light {
          background: #ffffff;
          color: #0f172a;
          border-color: #cbd5e1;
        }
      `;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `fallback-btn ${this.currentTheme === "light" ? "theme-light" : ""}`;
        btn.textContent = "Kuesioner KHS";
        btn.addEventListener("click", () => window.dispatchEvent(new CustomEvent("mentari-survey-trigger")));
        shadow.appendChild(style);
        shadow.appendChild(btn);
        document.body.appendChild(host);
      }, 500);
    }
    _startModalObserver() {
      if (this.observer || typeof MutationObserver === "undefined") return;
      this.observer = new MutationObserver(() => {
        if (!this.isOpen) return;
        clearTimeout(this._syncTimer);
        this._syncTimer = setTimeout(() => {
          this._syncLiveStatusFromDom();
        }, 180);
      });
      const target = document.body || document.documentElement;
      if (target) {
        this.observer.observe(target, { childList: true, subtree: true, attributes: false });
      }
    }
    _getThemeIconMarkup() {
      if (this.currentTheme === "dark") {
        return '<svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
      }
      return '<svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
    _clampPanelPosition(left, top) {
      const rect = this.host?.getBoundingClientRect() || { width: 388, height: 480 };
      const width = rect.width || 388;
      const height = Math.min(rect.height || 480, window.innerHeight - 24);
      const maxLeft = Math.max(12, window.innerWidth - width - 12);
      const maxTop = Math.max(12, window.innerHeight - height - 12);
      return {
        left: Math.max(12, Math.min(maxLeft, Math.round(left))),
        top: Math.max(12, Math.min(maxTop, Math.round(top)))
      };
    }
    _applyPanelPosition(pos) {
      if (!this.host) return;
      if (!pos || !Number.isFinite(pos.left) || !Number.isFinite(pos.top)) {
        this._customPositioned = false;
        this.host.style.top = "84px";
        this.host.style.right = "20px";
        this.host.style.left = "auto";
        this.host.style.bottom = "auto";
        return;
      }
      const clamped = this._clampPanelPosition(pos.left, pos.top);
      this._customPositioned = true;
      this.host.style.left = `${clamped.left}px`;
      this.host.style.top = `${clamped.top}px`;
      this.host.style.right = "auto";
      this.host.style.bottom = "auto";
    }
    _makePanelDraggable(handleEl) {
      if (!handleEl || !this.host) return;
      let dragging = false;
      let startX = 0;
      let startY = 0;
      let originLeft = 0;
      let originTop = 0;
      handleEl.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button, a, input, select, textarea")) return;
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        const rect = this.host.getBoundingClientRect();
        originLeft = rect.left;
        originTop = rect.top;
        this._applyPanelPosition({ left: originLeft, top: originTop });
        handleEl.style.cursor = "grabbing";
        try {
          handleEl.setPointerCapture(e.pointerId);
        } catch {
        }
      });
      handleEl.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        this._applyPanelPosition({
          left: originLeft + (e.clientX - startX),
          top: originTop + (e.clientY - startY)
        });
      });
      const stopDrag = (e) => {
        if (!dragging) return;
        dragging = false;
        handleEl.style.cursor = "grab";
        try {
          handleEl.releasePointerCapture(e.pointerId);
        } catch {
        }
        const rect = this.host.getBoundingClientRect();
        Storage.set({ khs_panel_pos: { left: Math.round(rect.left), top: Math.round(rect.top) } });
      };
      handleEl.addEventListener("pointerup", stopDrag);
      handleEl.addEventListener("pointercancel", stopDrag);
      handleEl.addEventListener("dblclick", (e) => {
        if (e.target.closest("button")) return;
        this._applyPanelPosition(null);
        Storage.remove("khs_panel_pos");
        Toast.info("Posisi panel Kuesioner KHS dikembalikan ke kanan atas.");
      });
    }
    _createPanel() {
      if (this.host) return;
      this.host = document.createElement("div");
      this.host.id = "mentari-khs-survey-host";
      this.host.style.position = "fixed";
      this.host.style.top = "84px";
      this.host.style.right = "20px";
      this.host.style.zIndex = "2147483642";
      this.host.style.display = "none";
      this.shadow = this.host.attachShadow({ mode: "closed" });
      const style = document.createElement("style");
      style.textContent = `
      * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          transition-duration: 0.01ms !important;
        }
      }
      .panel {
        width: 388px;
        max-width: calc(100vw - 24px);
        max-height: calc(100vh - 108px);
        background: #14161a;
        color: #f8fafc;
        border: 1px solid #2e3440;
        border-radius: 12px;
        box-shadow: 0 18px 44px rgba(0, 0, 0, 0.48);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        opacity: 1;
        transform: translateY(0);
        transition: opacity 160ms cubic-bezier(0.2, 0, 0, 1), transform 160ms cubic-bezier(0.2, 0, 0, 1), width 180ms cubic-bezier(0.2, 0, 0, 1);
      }
      .panel.is-entering {
        opacity: 0;
        transform: translateY(6px);
      }
      .panel.theme-light {
        background: #ffffff;
        color: #0f172a;
        border-color: #cbd5e1;
        box-shadow: 0 16px 38px rgba(15, 23, 42, 0.16);
      }
      .panel-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 10px 12px;
        background: #1c1f26;
        border-bottom: 1px solid #2e3440;
        cursor: grab;
        user-select: none;
        touch-action: none;
        flex-shrink: 0;
      }
      .panel.theme-light .panel-head {
        background: #f8fafc;
        border-bottom-color: #cbd5e1;
      }
      .head-title-wrap {
        display: flex;
        align-items: center;
        gap: 7px;
        min-width: 0;
      }
      .head-grip {
        color: #a1aebf;
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
      }
      .panel.theme-light .head-grip {
        color: #64748b;
      }
      .head-title {
        font-size: 13px;
        font-weight: 700;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .head-actions {
        display: flex;
        align-items: center;
        gap: 2px;
        flex-shrink: 0;
      }
      .icon-btn {
        background: transparent;
        border: 1px solid transparent;
        color: #a1aebf;
        width: 28px;
        height: 28px;
        border-radius: 6px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, opacity 140ms ease;
      }
      .icon-btn:hover {
        background: #262b35;
        color: #f8fafc;
        border-color: #3c4454;
      }
      .panel.theme-light .icon-btn {
        color: #475569;
      }
      .panel.theme-light .icon-btn:hover {
        background: #e2e8f0;
        color: #0f172a;
        border-color: #cbd5e1;
      }
      .panel-body-shell {
        display: grid;
        grid-template-rows: 1fr;
        opacity: 1;
        min-height: 0;
        flex: 1 1 auto;
        overflow: hidden;
        transition: grid-template-rows 180ms cubic-bezier(0.2, 0, 0, 1), opacity 150ms ease;
      }
      .panel-body {
        padding: 12px 14px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-height: 0;
        transition: padding 180ms cubic-bezier(0.2, 0, 0, 1);
      }
      .panel.minimized .panel-body-shell {
        grid-template-rows: 0fr;
        opacity: 0;
        pointer-events: none;
      }
      .panel.minimized .panel-body {
        padding-top: 0;
        padding-bottom: 0;
        overflow: hidden;
      }
      .panel.minimized {
        width: 290px;
      }
      .collapse-shell {
        display: grid;
        grid-template-rows: 0fr;
        opacity: 0;
        pointer-events: none;
        transition: grid-template-rows 180ms cubic-bezier(0.2, 0, 0, 1), opacity 150ms ease, margin-top 180ms cubic-bezier(0.2, 0, 0, 1);
      }
      .collapse-shell.open {
        grid-template-rows: 1fr;
        opacity: 1;
        pointer-events: auto;
      }
      .collapse-inner {
        min-height: 0;
        overflow: hidden;
      }
      .collapse-shell.open.queue-shell {
        margin-top: 6px;
      }
      .collapse-shell.open.ai-shell {
        margin-top: 10px;
      }
      .collapse-shell.open.note-course-shell {
        margin-top: 9px;
      }
      .ctx-card {
        background: #1c1f26;
        border: 1px solid #2e3440;
        border-radius: 8px;
        padding: 9px 11px;
        font-size: 11.5px;
        line-height: 1.45;
      }
      .panel.theme-light .ctx-card {
        background: #f8fafc;
        border-color: #cbd5e1;
      }
      .ctx-title {
        font-size: 12px;
        font-weight: 700;
        color: #f8fafc;
        margin-bottom: 2px;
      }
      .panel.theme-light .ctx-title {
        color: #0f172a;
      }
      .ctx-sub {
        color: #a1aebf;
        font-size: 11px;
      }
      .panel.theme-light .ctx-sub {
        color: #475569;
      }
      .ctx-lines {
        margin-top: 5px;
        display: flex;
        flex-direction: column;
        gap: 2px;
        color: #cbd5e1;
        font-size: 11px;
      }
      .panel.theme-light .ctx-lines {
        color: #334155;
      }
      .section-label,
      .field-label {
        display: block;
        font-size: 11px;
        font-weight: 600;
        color: #cbd5e1;
        margin-bottom: 4px;
      }
      .panel.theme-light .section-label,
      .panel.theme-light .field-label {
        color: #334155;
      }
      .select-input,
      .note-input {
        width: 100%;
        background: #14161a;
        border: 1px solid #3c4454;
        color: #f8fafc;
        border-radius: 8px;
        padding: 6px 9px;
        font-size: 11.5px;
        font-family: inherit;
      }
      .select-input {
        cursor: pointer;
      }
      .select-input:disabled,
      .note-input:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .note-input {
        resize: vertical;
        min-height: 54px;
      }
      .panel.theme-light .select-input,
      .panel.theme-light .note-input {
        background: #ffffff;
        border-color: #cbd5e1;
        color: #0f172a;
      }

      /* Antrean prioritas */
      .queue-wrap {
        display: flex;
        flex-direction: column;
        gap: 0;
      }
      .queue-toggle {
        width: 100%;
        background: #1c1f26;
        border: 1px solid #2e3440;
        color: #f8fafc;
        border-radius: 8px;
        padding: 7px 10px;
        font-size: 11.5px;
        font-weight: 600;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        cursor: pointer;
        transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, opacity 140ms ease;
      }
      .queue-toggle:hover {
        border-color: #64748b;
      }
      .panel.theme-light .queue-toggle {
        background: #f8fafc;
        border-color: #cbd5e1;
        color: #0f172a;
      }
      .panel.theme-light .queue-toggle:hover {
        border-color: #1e3a8a;
      }
      .queue-chevron {
        transition: transform 180ms cubic-bezier(0.2, 0, 0, 1);
        flex-shrink: 0;
      }
      .queue-toggle[aria-expanded="true"] .queue-chevron {
        transform: rotate(180deg);
      }
      .queue-list {
        display: flex;
        flex-direction: column;
        gap: 4px;
        background: #1c1f26;
        border: 1px solid #2e3440;
        border-radius: 8px;
        padding: 6px;
        max-height: 176px;
        overflow-y: auto;
      }
      .panel.theme-light .queue-list {
        background: #f8fafc;
        border-color: #cbd5e1;
      }
      .queue-row {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 5px 6px;
        border-radius: 6px;
        background: #14161a;
        border: 1px solid #2e3440;
        position: relative;
        user-select: none;
        will-change: transform;
        transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, opacity 140ms ease;
      }
      .panel.theme-light .queue-row {
        background: #ffffff;
        border-color: #e2e8f0;
      }
      .queue-row.is-unchecked {
        opacity: 0.62;
      }
      .queue-row.is-dragging {
        z-index: 12;
        cursor: grabbing;
        border-color: #f59e0b;
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.42);
        transition: box-shadow 140ms ease, border-color 140ms ease !important;
      }
      .panel.theme-light .queue-row.is-dragging {
        border-color: #1e3a8a;
        box-shadow: 0 8px 20px rgba(15, 23, 42, 0.16);
      }
      .queue-row.is-shifting {
        transition: transform 180ms cubic-bezier(0.2, 0, 0, 1) !important;
      }
      .queue-row.is-settling {
        z-index: 12;
        transition: transform 150ms cubic-bezier(0.2, 0, 0, 1), box-shadow 150ms ease, border-color 150ms ease !important;
      }
      .queue-drag-handle {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        cursor: grab;
        touch-action: none;
        padding: 1px 2px;
        border-radius: 5px;
        flex-shrink: 0;
      }
      .queue-drag-handle:active {
        cursor: grabbing;
      }
      .queue-grip {
        color: #a1aebf;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 2px;
        flex-shrink: 0;
      }
      .panel.theme-light .queue-grip {
        color: #64748b;
      }
      .queue-rank {
        min-width: 18px;
        height: 18px;
        border-radius: 5px;
        background: #262b35;
        color: #f8fafc;
        font-size: 10.5px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .panel.theme-light .queue-rank {
        background: #e2e8f0;
        color: #1e293b;
      }
      .queue-chk {
        width: 14px;
        height: 14px;
        cursor: pointer;
        accent-color: #1e3a8a;
        flex-shrink: 0;
      }
      .queue-name-btn {
        flex: 1;
        min-width: 0;
        background: transparent;
        border: none;
        color: #f8fafc;
        font-size: 11px;
        font-weight: 500;
        text-align: left;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 5px;
        padding: 1px 0;
      }
      .panel.theme-light .queue-name-btn {
        color: #0f172a;
      }
      .queue-name-text {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .queue-note-tag {
        font-size: 9.5px;
        font-weight: 700;
        padding: 1px 5px;
        border-radius: 4px;
        background: #262b35;
        color: #cbd5e1;
        border: 1px solid #3c4454;
        flex-shrink: 0;
      }
      .panel.theme-light .queue-note-tag {
        background: #f1f5f9;
        color: #334155;
        border-color: #cbd5e1;
      }
      .queue-move-btns {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        flex-shrink: 0;
      }
      .queue-move-btn {
        width: 22px;
        height: 22px;
        border-radius: 5px;
        background: transparent;
        border: 1px solid transparent;
        color: #a1aebf;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, opacity 140ms ease;
      }
      .queue-move-btn:hover:not(:disabled) {
        background: #262b35;
        color: #f8fafc;
        border-color: #3c4454;
      }
      .panel.theme-light .queue-move-btn {
        color: #475569;
      }
      .panel.theme-light .queue-move-btn:hover:not(:disabled) {
        background: #e2e8f0;
        color: #0f172a;
      }
      .queue-move-btn:disabled {
        opacity: 0.3;
        cursor: not-allowed;
      }
      .queue-empty {
        font-size: 11px;
        color: #a1aebf;
        padding: 4px;
      }
      .panel.theme-light .queue-empty {
        color: #475569;
      }

      /* Mode penilaian */
      .mode-grid {
        display: grid;
        grid-template-columns: repeat(4, 1fr) 1.35fr;
        gap: 5px;
      }
      .mode-btn {
        background: #1c1f26;
        border: 1px solid #3c4454;
        color: #f8fafc;
        border-radius: 8px;
        padding: 7px 4px;
        font-size: 11.5px;
        font-weight: 700;
        cursor: pointer;
        text-align: center;
        transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, opacity 140ms ease;
      }
      .mode-btn:hover {
        border-color: #f59e0b;
      }
      .mode-btn.active {
        background: #1e3a8a;
        border-color: #1e3a8a;
        color: #ffffff;
      }
      .mode-btn.mode-ai.active {
        background: #b45309;
        border-color: #b45309;
        color: #ffffff;
      }
      .panel.theme-light .mode-btn {
        background: #f8fafc;
        border-color: #cbd5e1;
        color: #0f172a;
      }
      .panel.theme-light .mode-btn:hover {
        border-color: #1e3a8a;
      }
      .panel.theme-light .mode-btn.active {
        background: #1e3a8a;
        border-color: #1e3a8a;
        color: #ffffff;
      }
      .panel.theme-light .mode-btn.mode-ai.active {
        background: #b45309;
        border-color: #b45309;
        color: #ffffff;
      }
      .mode-desc {
        margin-top: 4px;
        font-size: 11px;
        color: #a1aebf;
      }
      .panel.theme-light .mode-desc {
        color: #475569;
      }

      /* Panel konfigurasi AI netral */
      .ai-box {
        background: #1c1f26;
        border: 1px solid #2e3440;
        border-radius: 10px;
        padding: 11px;
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .panel.theme-light .ai-box {
        background: #f8fafc;
        border-color: #cbd5e1;
      }
      .ai-two-col {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .ai-divider {
        height: 1px;
        background: #2e3440;
      }
      .panel.theme-light .ai-divider {
        background: #e2e8f0;
      }
      .scope-segment {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 3px;
        padding: 3px;
        border-radius: 8px;
        background: #14161a;
        border: 1px solid #2e3440;
      }
      .panel.theme-light .scope-segment {
        background: #e2e8f0;
        border-color: #cbd5e1;
      }
      .scope-seg-btn {
        background: transparent;
        border: 1px solid transparent;
        color: #a1aebf;
        border-radius: 6px;
        padding: 5px 8px;
        font-size: 11px;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, opacity 140ms ease;
      }
      .scope-seg-btn.active {
        background: #262b35;
        border-color: #3c4454;
        color: #f8fafc;
      }
      .panel.theme-light .scope-seg-btn {
        color: #334155;
      }
      .panel.theme-light .scope-seg-btn.active {
        background: #ffffff;
        border-color: #cbd5e1;
        color: #0f172a;
      }
      .note-meta-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 6px;
        margin-top: 4px;
      }
      .note-count {
        font-size: 10.5px;
        color: #a1aebf;
      }
      .panel.theme-light .note-count {
        color: #475569;
      }
      .link-btn {
        background: transparent;
        border: none;
        color: #cbd5e1;
        font-size: 10.5px;
        font-weight: 600;
        cursor: pointer;
        padding: 2px 4px;
        border-radius: 4px;
        text-decoration: underline;
      }
      .panel.theme-light .link-btn {
        color: #334155;
      }
      .link-btn:disabled {
        opacity: 0.45;
        cursor: not-allowed;
        text-decoration: none;
      }
      .ai-log {
        background: #14161a;
        border: 1px solid #2e3440;
        border-radius: 8px;
        padding: 8px 10px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-height: 132px;
        overflow-y: auto;
        font-size: 10.5px;
        line-height: 1.45;
      }
      .panel.theme-light .ai-log {
        background: #ffffff;
        border-color: #cbd5e1;
      }
      .ai-log.hidden {
        display: none;
      }
      .ai-log-title {
        font-size: 10.5px;
        font-weight: 700;
        color: #cbd5e1;
      }
      .panel.theme-light .ai-log-title {
        color: #334155;
      }
      .ai-log-item {
        border-top: 1px solid #2e3440;
        padding-top: 5px;
      }
      .panel.theme-light .ai-log-item {
        border-top-color: #e2e8f0;
      }
      .ai-log-head {
        font-weight: 700;
        color: #f8fafc;
      }
      .panel.theme-light .ai-log-head {
        color: #0f172a;
      }
      .ai-log-reason {
        color: #a1aebf;
      }
      .panel.theme-light .ai-log-reason {
        color: #475569;
      }
      .api-warn {
        background: #2c1b05;
        border: 1px solid #92400e;
        color: #fde68a;
        border-radius: 8px;
        padding: 8px;
        font-size: 11px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }
      .panel.theme-light .api-warn {
        background: #fef3c7;
        border-color: #d97706;
        color: #92400e;
      }
      .api-warn.hidden {
        display: none;
      }
      .toggles-row {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .chk-row {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 11.5px;
        cursor: pointer;
      }
      .chk-row input {
        width: 15px;
        height: 15px;
        cursor: pointer;
        accent-color: #1e3a8a;
        flex-shrink: 0;
      }
      .status-bar {
        background: #1c1f26;
        border: 1px solid #2e3440;
        border-radius: 8px;
        padding: 8px 10px;
        font-size: 11.5px;
        line-height: 1.4;
        color: #e2e8f0;
      }
      .panel.theme-light .status-bar {
        background: #f8fafc;
        border-color: #cbd5e1;
        color: #0f172a;
      }
      .status-bar.ok {
        border-color: #059669;
        color: #6ee7b7;
      }
      .panel.theme-light .status-bar.ok {
        background: #ecfdf5;
        border-color: #6ee7b7;
        color: #065f46;
      }
      .status-bar.warn {
        border-color: #92400e;
        color: #fde68a;
      }
      .panel.theme-light .status-bar.warn {
        background: #fffbeb;
        border-color: #f59e0b;
        color: #92400e;
      }
      .actions-row {
        display: flex;
        gap: 7px;
        flex-wrap: wrap;
      }
      .act-btn {
        flex: 1;
        min-width: 110px;
        border-radius: 8px;
        padding: 8px 10px;
        font-size: 12px;
        font-weight: 700;
        cursor: pointer;
        border: 1px solid #3c4454;
        background: #1c1f26;
        color: #f8fafc;
        text-align: center;
        text-decoration: none;
        transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease, opacity 140ms ease;
      }
      .act-btn:hover:not(:disabled) {
        background: #262b35;
        border-color: #64748b;
      }
      .act-btn.primary {
        background: #1e3a8a;
        border-color: #1e3a8a;
        color: #ffffff;
      }
      .act-btn.primary:hover:not(:disabled) {
        background: #1e40af;
        border-color: #1e40af;
      }
      .act-btn.stop {
        background: #b91c1c;
        border-color: #b91c1c;
        color: #ffffff;
      }
      .act-btn.sm {
        flex: 0 0 auto;
        min-width: auto;
        padding: 5px 8px;
        font-size: 11px;
      }
      .panel.theme-light .act-btn {
        background: #f8fafc;
        border-color: #cbd5e1;
        color: #0f172a;
      }
      .panel.theme-light .act-btn:hover:not(:disabled) {
        background: #e2e8f0;
      }
      .panel.theme-light .act-btn.primary {
        background: #1e3a8a;
        border-color: #1e3a8a;
        color: #ffffff;
      }
      .panel.theme-light .act-btn.stop {
        background: #b91c1c;
        border-color: #b91c1c;
        color: #ffffff;
      }
      .act-btn:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .hidden {
        display: none !important;
      }
      button:focus-visible,
      select:focus-visible,
      textarea:focus-visible,
      input:focus-visible,
      a:focus-visible {
        outline: 2px solid #f59e0b;
        outline-offset: 2px;
      }
      .panel.theme-light button:focus-visible,
      .panel.theme-light select:focus-visible,
      .panel.theme-light textarea:focus-visible,
      .panel.theme-light input:focus-visible,
      .panel.theme-light a:focus-visible {
        outline-color: #1e3a8a;
      }
    `;
      const modelOpts = ACTIVE_FREE_MODELS.map((m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.label)}</option>`).join("");
      const styleOpts = KHS_AI_STYLES.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.label)}</option>`).join("");
      const modeBtns = KHS_SURVEY_MODES.map((m) => `<button type="button" class="mode-btn ${m.id === "ai" ? "mode-ai" : ""} ${m.id === this.selectedMode ? "active" : ""}" data-khs-mode="${escapeHtml(m.id)}" title="${escapeHtml(m.desc)}">${escapeHtml(m.id === "ai" ? "AI" : m.shortLabel)}</button>`).join("");
      const panel = document.createElement("div");
      panel.className = `panel ${this.currentTheme === "light" ? "theme-light" : ""}`;
      panel.setAttribute("role", "region");
      panel.setAttribute("aria-label", "Panel Kuesioner KHS");
      panel.innerHTML = `
      <div class="panel-head" id="khs-panel-drag-handle" title="Tarik untuk memindahkan (klik ganda reset ke kanan atas)">
        <div class="head-title-wrap">
          <span class="head-grip" aria-hidden="true">
            <svg width="10" height="14" viewBox="0 0 10 14" fill="currentColor">
              <circle cx="2.5" cy="2.5" r="1.2"/>
              <circle cx="7.5" cy="2.5" r="1.2"/>
              <circle cx="2.5" cy="7" r="1.2"/>
              <circle cx="7.5" cy="7" r="1.2"/>
              <circle cx="2.5" cy="11.5" r="1.2"/>
              <circle cx="7.5" cy="11.5" r="1.2"/>
            </svg>
          </span>
          <span class="head-title">Kuesioner KHS</span>
        </div>
        <div class="head-actions">
          <button type="button" class="icon-btn" id="btn-khs-settings" aria-label="Pengaturan Mentari Mod" title="Pengaturan">
            <svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </button>
          <button type="button" class="icon-btn" id="btn-khs-theme" aria-label="Ganti tema" title="Ganti tema">
            ${this._getThemeIconMarkup()}
          </button>
          <button type="button" class="icon-btn" id="btn-khs-min" aria-label="Minimize panel" title="Minimize">
            <svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
          <button type="button" class="icon-btn" id="btn-khs-close" aria-label="Tutup panel" title="Tutup">
            <svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      </div>
      <div class="panel-body-shell">
        <div class="panel-body">
          <div class="ctx-card" id="khs-ctx-card"></div>

          <div class="queue-wrap" id="khs-queue-wrap">
            <button type="button" class="queue-toggle" id="btn-khs-queue-toggle" aria-expanded="${this.queueOpen ? "true" : "false"}" aria-controls="khs-queue-list">
              <span id="khs-queue-label">Antrean Mata Kuliah</span>
              <svg class="queue-chevron" width="13" height="13" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
            <div class="collapse-shell queue-shell ${this.queueOpen ? "open" : ""}" id="khs-queue-shell" aria-hidden="${this.queueOpen ? "false" : "true"}">
              <div class="collapse-inner">
                <div class="queue-list" id="khs-queue-list" aria-label="Daftar prioritas mata kuliah"></div>
              </div>
            </div>
          </div>

          <div class="mode-block">
            <div>
              <div class="section-label">Mode Penilaian</div>
              <div class="mode-grid">${modeBtns}</div>
              <div class="mode-desc" id="khs-mode-desc"></div>
            </div>

            <div class="collapse-shell ai-shell ${this.selectedMode === "ai" ? "open" : ""}" id="khs-ai-shell" aria-hidden="${this.selectedMode === "ai" ? "false" : "true"}">
              <div class="collapse-inner">
                <div class="ai-box" id="khs-ai-box">
                  <div class="api-warn hidden" id="khs-api-warn">
                    <span>API Key Gemini belum terpasang.</span>
                    <button type="button" class="act-btn sm primary" id="btn-khs-setup-key">Atur Key</button>
                  </div>
                  <div>
                    <label class="field-label" for="khs-ai-model">Model Gemini AI (Free Tier)</label>
                    <select id="khs-ai-model" class="select-input">${modelOpts}</select>
                  </div>
                  <div class="ai-two-col">
                    <div>
                      <label class="field-label" for="khs-ai-effort">Effort</label>
                      <select id="khs-ai-effort" class="select-input"></select>
                    </div>
                    <div>
                      <label class="field-label" for="khs-ai-style">Gaya Penilaian</label>
                      <select id="khs-ai-style" class="select-input">${styleOpts}</select>
                    </div>
                  </div>

                  <div class="ai-divider"></div>

                  <div class="note-scope-group">
                    <div class="scope-segment" role="group" aria-label="Cakupan catatan AI">
                      <button type="button" class="scope-seg-btn active" id="btn-note-scope-course" data-note-scope="course">Matkul Terpilih</button>
                      <button type="button" class="scope-seg-btn" id="btn-note-scope-global" data-note-scope="global">Catatan Umum</button>
                    </div>

                    <div class="collapse-shell note-course-shell open" id="khs-note-course-wrap" aria-hidden="false">
                      <div class="collapse-inner">
                        <label class="field-label" for="khs-note-course">Pilih Mata Kuliah (dari Antrean)</label>
                        <select id="khs-note-course" class="select-input"></select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label class="field-label" id="khs-note-label" for="khs-student-note">Catatan Pengalaman Kuliah (opsional)</label>
                    <textarea id="khs-student-note" class="note-input" placeholder="Tulis pengalaman kuliah untuk mata kuliah terpilih..."></textarea>
                    <div class="note-meta-row">
                      <span class="note-count" id="khs-note-count">0/0 matkul di antrean punya catatan</span>
                      <button type="button" class="link-btn" id="btn-khs-clear-note">Hapus catatan</button>
                    </div>
                  </div>

                  <div class="ai-log hidden" id="khs-ai-log" aria-live="polite"></div>
                </div>
              </div>
            </div>
          </div>

          <div class="toggles-row">
            <label class="chk-row">
              <input type="checkbox" id="chk-khs-autonext" ${this.autoNext ? "checked" : ""} />
              <span>Auto-Lanjut 6 Tahap (SELANJUTNYA otomatis)</span>
            </label>
            <label class="chk-row">
              <input type="checkbox" id="chk-khs-autosave" />
              <span id="lbl-khs-autosave">Auto-Simpan di Tahap 6 (SIMPAN otomatis)</span>
            </label>
          </div>

          <div class="status-bar" id="khs-status-bar" role="status"></div>

          <div class="actions-row" id="khs-actions-row">
            <button type="button" class="act-btn primary" id="btn-khs-run-one">Isi Prioritas #1</button>
            <button type="button" class="act-btn" id="btn-khs-run-batch">Batch (0)</button>
            <button type="button" class="act-btn stop hidden" id="btn-khs-stop">Hentikan</button>
          </div>
          <a class="act-btn hidden" id="btn-khs-goto-page" href="https://my.unpam.ac.id/data-akademik/khs">Buka Halaman KHS</a>
        </div>
      </div>
    `;
      this.shadow.appendChild(style);
      this.shadow.appendChild(panel);
      document.body.appendChild(this.host);
      ["keydown", "keypress", "keyup", "input", "mousedown", "pointerdown"].forEach((evt) => {
        this.host.addEventListener(evt, (e) => e.stopPropagation(), false);
      });
      this.host.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && this.isOpen) this.closePanel();
      });
      this._makePanelDraggable(this.shadow.getElementById("khs-panel-drag-handle"));
      this.shadow.getElementById("btn-khs-settings")?.addEventListener("click", () => {
        window.dispatchEvent(new CustomEvent("mentari-myunpam-settings"));
      });
      this.shadow.getElementById("btn-khs-theme")?.addEventListener("click", async () => {
        const next = this.currentTheme === "dark" ? "light" : "dark";
        await ThemeHelper.setThemePreference(next);
        Toast.info(`Tema diubah ke: ${next === "light" ? "Mode Terang" : "Mode Gelap"}`);
      });
      this.shadow.getElementById("btn-khs-close")?.addEventListener("click", () => this.closePanel());
      this.shadow.getElementById("btn-khs-min")?.addEventListener("click", () => {
        this.isMinimized = !this.isMinimized;
        panel.classList.toggle("minimized", this.isMinimized);
      });
      const btnQueueToggle = this.shadow.getElementById("btn-khs-queue-toggle");
      const queueShell = this.shadow.getElementById("khs-queue-shell");
      btnQueueToggle?.addEventListener("click", () => {
        this.queueOpen = !this.queueOpen;
        btnQueueToggle.setAttribute("aria-expanded", this.queueOpen ? "true" : "false");
        queueShell?.classList.toggle("open", this.queueOpen);
        queueShell?.setAttribute("aria-hidden", this.queueOpen ? "false" : "true");
      });
      this.shadow.querySelectorAll("[data-khs-mode]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const mode = btn.getAttribute("data-khs-mode") || "scale_4";
          this.selectedMode = mode;
          Storage.set({ khs_survey_mode: mode });
          this._syncModeDom();
        });
      });
      const selModel = this.shadow.getElementById("khs-ai-model");
      const selEffort = this.shadow.getElementById("khs-ai-effort");
      const selStyle = this.shadow.getElementById("khs-ai-style");
      selModel?.addEventListener("change", () => {
        this.selectedModel = selModel.value;
        this.selectedEffort = resolveThinkingLevelForModel(this.selectedModel, this.selectedEffort);
        Storage.set({ gemini_model: this.selectedModel, gemini_thinking_level: this.selectedEffort });
        this._syncAiControlsDom();
      });
      selEffort?.addEventListener("change", () => {
        this.selectedEffort = resolveThinkingLevelForModel(this.selectedModel, selEffort.value);
        Storage.set({ gemini_thinking_level: this.selectedEffort });
      });
      selStyle?.addEventListener("change", () => {
        this.aiStyle = KHS_AI_STYLES.some((s) => s.id === selStyle.value) ? selStyle.value : "proportional";
        Storage.set({ khs_ai_style: this.aiStyle });
      });
      this.shadow.querySelectorAll("[data-note-scope]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this._flushPendingNoteSave();
          this.noteScope = btn.getAttribute("data-note-scope") === "global" ? "global" : "course";
          this._syncNoteControlsDom();
        });
      });
      const selNoteCourse = this.shadow.getElementById("khs-note-course");
      selNoteCourse?.addEventListener("change", async () => {
        this._flushPendingNoteSave();
        const chosenKey = selNoteCourse.value || "";
        this.selectedNoteCourseKey = chosenKey;
        const match = this._getCheckedOrderedItems().find((i) => i.key === chosenKey);
        if (match) {
          this.activeCourse = { courseCode: match.courseCode, courseTitle: match.courseTitle };
          await this._refreshMentariEvidence();
        }
        this._syncNoteControlsDom();
      });
      const noteInput = this.shadow.getElementById("khs-student-note");
      noteInput?.addEventListener("input", (e) => {
        const noteKey = this._getActiveNoteStorageKey();
        if (!noteKey) return;
        const val = String(e.target.value || "");
        if (val.trim()) this.courseNotes[noteKey] = val;
        else delete this.courseNotes[noteKey];
        clearTimeout(this._noteSaveTimer);
        this._noteSaveTimer = setTimeout(() => this._persistCourseNotes(), 180);
        this._updateNoteMeta();
        this._syncQueueNoteTags();
      });
      this.shadow.getElementById("btn-khs-clear-note")?.addEventListener("click", () => {
        const noteKey = this._getActiveNoteStorageKey();
        if (!noteKey) return;
        delete this.courseNotes[noteKey];
        clearTimeout(this._noteSaveTimer);
        this._persistCourseNotes();
        this._syncNoteControlsDom();
        this._syncQueueNoteTags();
      });
      this.shadow.getElementById("btn-khs-setup-key")?.addEventListener("click", () => {
        window.dispatchEvent(new CustomEvent("mentari-update-api-key"));
      });
      const chkNext = this.shadow.getElementById("chk-khs-autonext");
      chkNext?.addEventListener("change", () => {
        this.autoNext = chkNext.checked;
        Storage.set({ khs_auto_next: this.autoNext });
      });
      const chkSave = this.shadow.getElementById("chk-khs-autosave");
      chkSave?.addEventListener("change", () => {
        if (this.selectedMode === "ai") {
          this.autoSaveAi = chkSave.checked;
          Storage.set({ khs_ai_auto_save: this.autoSaveAi });
        } else {
          this.autoSaveNonAi = chkSave.checked;
          Storage.set({ khs_auto_save: this.autoSaveNonAi });
        }
      });
      this.shadow.getElementById("btn-khs-run-one")?.addEventListener("click", () => this.runSingleCourse());
      this.shadow.getElementById("btn-khs-run-batch")?.addEventListener("click", () => this.runBatchAllCourses());
      this.shadow.getElementById("btn-khs-stop")?.addEventListener("click", () => {
        this.shouldStop = true;
        this._setStatus("Menghentikan proses setelah langkah saat ini...", "warn");
      });
      Storage.get("khs_panel_pos", { khs_panel_pos: null }).then((res) => {
        if (res?.khs_panel_pos) this._applyPanelPosition(res.khs_panel_pos);
      });
      this._syncModeDom();
      this._syncAiControlsDom();
      this._syncQueueDom();
      this._syncNoteControlsDom();
      this._renderApiKeyWarning();
      this._renderContextCard();
      this._renderAiLog();
      this._setStatus(this.statusMessage, this.statusKind);
    }
    _persistCourseNotes() {
      Storage.set({ khs_course_notes: { ...this.courseNotes } });
    }
    _flushPendingNoteSave() {
      if (this._noteSaveTimer) {
        clearTimeout(this._noteSaveTimer);
        this._noteSaveTimer = null;
        this._persistCourseNotes();
      }
    }
    _getPendingButtonItems() {
      return this._getPendingKhsButtons().map((btn) => {
        const info = this._readCourseFromRow(btn.closest("tr"));
        return {
          btn,
          key: getCourseNoteKey(info),
          courseCode: info.courseCode,
          courseTitle: info.courseTitle
        };
      });
    }
    _getOrderedPendingItems() {
      return applyCourseQueueOrder(this._getPendingButtonItems(), this.queueOrder);
    }
    _getCheckedOrderedItems() {
      return filterBatchPending(this._getOrderedPendingItems(), this.excludedBatchKeys);
    }
    _syncActiveCourseToTopPriority() {
      if (this._getOpenSurveyModal()) return;
      const prevActiveKey = getCourseNoteKey(this.activeCourse);
      const top = this._getCheckedOrderedItems()[0] || this._getOrderedPendingItems()[0] || null;
      if (!top) {
        if (prevActiveKey) {
          this.activeCourse = { courseCode: "", courseTitle: "" };
          this._refreshMentariEvidence();
        }
        return;
      }
      const nextCourse = { courseCode: top.courseCode, courseTitle: top.courseTitle };
      if (top.key !== prevActiveKey) {
        this.activeCourse = nextCourse;
        if (!this.excludedBatchKeys.has(top.key) && (!this.selectedNoteCourseKey || this.selectedNoteCourseKey === prevActiveKey || this.excludedBatchKeys.has(this.selectedNoteCourseKey))) {
          this.selectedNoteCourseKey = top.key;
        }
        this._refreshMentariEvidence();
      }
    }
    _moveQueueItem(fromIdx, toIdx, { animateFlip = true } = {}) {
      const queueList = this.shadow?.getElementById("khs-queue-list");
      const reducedMotion = Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
      const prevTops = /* @__PURE__ */ new Map();
      if (animateFlip && !reducedMotion && queueList) {
        queueList.querySelectorAll(".queue-row").forEach((r) => {
          const key = r.getAttribute("data-queue-key");
          if (key) prevTops.set(key, r.getBoundingClientRect().top);
        });
      }
      const ordered = this._getOrderedPendingItems();
      const keys = ordered.map((i) => i.key);
      const nextOrder = reorderCourseKeys(keys, fromIdx, toIdx);
      this.queueOrder = nextOrder;
      Storage.set({ khs_queue_order: nextOrder });
      this._syncActiveCourseToTopPriority();
      this._syncQueueDom();
      this._syncNoteControlsDom();
      if (prevTops.size > 0 && queueList) {
        const movedRows = [];
        queueList.querySelectorAll(".queue-row").forEach((r) => {
          const key = r.getAttribute("data-queue-key");
          if (!key || !prevTops.has(key)) return;
          const deltaY = prevTops.get(key) - r.getBoundingClientRect().top;
          if (Math.abs(deltaY) < 1) return;
          r.style.transition = "none";
          r.style.transform = `translateY(${deltaY}px)`;
          movedRows.push(r);
        });
        if (movedRows.length > 0) {
          void queueList.offsetHeight;
          requestAnimationFrame(() => {
            movedRows.forEach((r) => {
              r.style.transition = "transform 180ms cubic-bezier(0.2, 0, 0, 1)";
              r.style.transform = "translateY(0)";
            });
            setTimeout(() => {
              movedRows.forEach((r) => {
                r.style.transition = "";
                r.style.transform = "";
              });
            }, 200);
          });
        }
      }
    }
    _bindQueueRowDrag(queueList) {
      queueList.querySelectorAll(".queue-drag-handle").forEach((handle) => {
        handle.addEventListener("pointerdown", (e) => {
          if (this.isRunning || this._isQueueAnimating || e.button !== 0) return;
          const row = handle.closest(".queue-row");
          if (!row) return;
          const rows = Array.from(queueList.querySelectorAll(".queue-row"));
          if (rows.length < 2) return;
          const fromIdx = Number(row.getAttribute("data-queue-idx"));
          if (!Number.isFinite(fromIdx) || fromIdx < 0 || fromIdx >= rows.length) return;
          e.preventDefault();
          const rects = rows.map((r) => r.getBoundingClientRect());
          const pitch = rects[1].top - rects[0].top || rects[0].height + 4;
          const startY = e.clientY;
          const minDy = rects[0].top - rects[fromIdx].top - 4;
          const maxDy = rects[rows.length - 1].top - rects[fromIdx].top + 4;
          let activated = false;
          let targetIdx = fromIdx;
          try {
            handle.setPointerCapture(e.pointerId);
          } catch {
          }
          const applySiblingShifts = () => {
            rows.forEach((r, i) => {
              if (i === fromIdx) return;
              if (fromIdx < targetIdx && i > fromIdx && i <= targetIdx) {
                r.style.transform = `translateY(${-pitch}px)`;
              } else if (fromIdx > targetIdx && i >= targetIdx && i < fromIdx) {
                r.style.transform = `translateY(${pitch}px)`;
              } else {
                r.style.transform = "";
              }
            });
          };
          const onMove = (ev) => {
            const rawDy = ev.clientY - startY;
            if (!activated) {
              if (Math.abs(rawDy) < 3) return;
              activated = true;
              this._isQueueDragging = true;
              row.classList.add("is-dragging");
              rows.forEach((r, idx) => {
                if (idx !== fromIdx) r.classList.add("is-shifting");
              });
            }
            const dy = Math.max(minDy, Math.min(maxDy, rawDy));
            row.style.transform = `translateY(${dy}px)`;
            const dragCenterY = rects[fromIdx].top + rects[fromIdx].height / 2 + dy;
            let nextTargetIdx = fromIdx;
            if (dy > 0) {
              for (let i = fromIdx + 1; i < rows.length; i++) {
                if (dragCenterY > rects[i].top + rects[i].height / 2) nextTargetIdx = i;
              }
            } else if (dy < 0) {
              for (let i = fromIdx - 1; i >= 0; i--) {
                if (dragCenterY < rects[i].top + rects[i].height / 2) nextTargetIdx = i;
              }
            }
            if (nextTargetIdx !== targetIdx) {
              targetIdx = nextTargetIdx;
              applySiblingShifts();
            }
          };
          const onEnd = (ev) => {
            handle.removeEventListener("pointermove", onMove);
            handle.removeEventListener("pointerup", onEnd);
            handle.removeEventListener("pointercancel", onEnd);
            try {
              handle.releasePointerCapture(ev.pointerId);
            } catch {
            }
            if (!activated) return;
            const finalTargetIdx = ev.type === "pointercancel" ? fromIdx : targetIdx;
            if (finalTargetIdx !== targetIdx) {
              targetIdx = finalTargetIdx;
              applySiblingShifts();
            }
            const settleDy = rects[finalTargetIdx].top - rects[fromIdx].top;
            const reducedMotion = Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
            this._isQueueDragging = false;
            this._isQueueAnimating = true;
            row.classList.remove("is-dragging");
            row.classList.add("is-settling");
            row.style.transform = `translateY(${settleDy}px)`;
            const finish = () => {
              rows.forEach((r) => {
                r.classList.remove("is-settling", "is-shifting", "is-dragging");
                r.style.transform = "";
              });
              this._isQueueAnimating = false;
              if (finalTargetIdx !== fromIdx) {
                this._moveQueueItem(fromIdx, finalTargetIdx, { animateFlip: false });
              }
            };
            if (reducedMotion) finish();
            else setTimeout(finish, 155);
          };
          handle.addEventListener("pointermove", onMove);
          handle.addEventListener("pointerup", onEnd);
          handle.addEventListener("pointercancel", onEnd);
        });
      });
    }
    _syncQueueNoteTags() {
      const queueList = this.shadow?.getElementById("khs-queue-list");
      if (!queueList) return;
      queueList.querySelectorAll(".queue-row").forEach((row) => {
        const key = row.getAttribute("data-queue-key") || "";
        const hasNote = Boolean(String(this.courseNotes[key] || "").trim());
        const btn = row.querySelector(".queue-name-btn");
        if (!btn) return;
        const tag = btn.querySelector(".queue-note-tag");
        if (hasNote && !tag) {
          const span = document.createElement("span");
          span.className = "queue-note-tag";
          span.textContent = "Catatan";
          btn.appendChild(span);
        } else if (!hasNote && tag) {
          tag.remove();
        }
      });
      const sel = this.shadow?.getElementById("khs-note-course");
      if (sel) {
        const checked = this._getCheckedOrderedItems();
        Array.from(sel.options).forEach((opt) => {
          const idx = checked.findIndex((i) => i.key === opt.value);
          if (idx < 0) return;
          const item = checked[idx];
          const hasNote = Boolean(String(this.courseNotes[item.key] || "").trim());
          opt.textContent = `${idx + 1}. ${item.courseTitle || item.courseCode}${hasNote ? " [Catatan]" : ""}`;
        });
      }
    }
    _syncQueueDom() {
      if (!this.shadow || this._isQueueDragging || this._isQueueAnimating) return;
      const queueWrap = this.shadow.getElementById("khs-queue-wrap");
      const queueList = this.shadow.getElementById("khs-queue-list");
      const queueLabel = this.shadow.getElementById("khs-queue-label");
      if (!queueList) return;
      const ordered = this._getOrderedPendingItems();
      const pendingKeySet = new Set(ordered.map((i) => i.key));
      for (const k of Array.from(this.excludedBatchKeys)) {
        if (!pendingKeySet.has(k)) this.excludedBatchKeys.delete(k);
      }
      const checked = filterBatchPending(ordered, this.excludedBatchKeys);
      queueWrap?.classList.toggle("hidden", ordered.length === 0);
      if (queueLabel) {
        queueLabel.textContent = `Antrean Mata Kuliah (${checked.length}/${ordered.length} dipilih)`;
      }
      if (!this._getOpenSurveyModal()) {
        const activeKey = getCourseNoteKey(this.activeCourse);
        const stillValid = activeKey && pendingKeySet.has(activeKey);
        if (!stillValid) {
          const fallback = checked[0] || ordered[0] || null;
          const nextCourse = fallback ? { courseCode: fallback.courseCode, courseTitle: fallback.courseTitle } : { courseCode: "", courseTitle: "" };
          if (getCourseNoteKey(nextCourse) !== activeKey) {
            this.activeCourse = nextCourse;
            this._refreshMentariEvidence();
          }
        }
      }
      if (ordered.length === 0) {
        queueList.innerHTML = '<div class="queue-empty">Semua kuesioner sudah selesai.</div>';
        this._updateRunButtons();
        return;
      }
      let rankCounter = 0;
      queueList.innerHTML = ordered.map((item, idx) => {
        const isChecked = !this.excludedBatchKeys.has(item.key);
        if (isChecked) rankCounter += 1;
        const rankText = isChecked ? String(rankCounter) : "-";
        const hasNote = Boolean(String(this.courseNotes[item.key] || "").trim());
        const label = item.courseTitle || item.courseCode;
        return `
        <div class="queue-row ${isChecked ? "" : "is-unchecked"}" data-queue-key="${escapeHtml(item.key)}" data-queue-idx="${idx}">
          <span class="queue-drag-handle" title="Tarik untuk ubah urutan" aria-hidden="true">
            <span class="queue-grip">
              <svg width="10" height="14" viewBox="0 0 10 14" fill="currentColor">
                <circle cx="2.5" cy="2.5" r="1.15"/>
                <circle cx="7.5" cy="2.5" r="1.15"/>
                <circle cx="2.5" cy="7" r="1.15"/>
                <circle cx="7.5" cy="7" r="1.15"/>
                <circle cx="2.5" cy="11.5" r="1.15"/>
                <circle cx="7.5" cy="11.5" r="1.15"/>
              </svg>
            </span>
            <span class="queue-rank">${rankText}</span>
          </span>
          <input type="checkbox" class="queue-chk" data-queue-chk="${escapeHtml(item.key)}" aria-label="Masukkan ${escapeHtml(label)} ke antrean" ${isChecked ? "checked" : ""} ${this.isRunning ? "disabled" : ""} />
          <button type="button" class="queue-name-btn" data-queue-preview="${escapeHtml(item.key)}" title="Lihat data Mentari ${escapeHtml(label)}">
            <span class="queue-name-text">${escapeHtml(label)}</span>
            ${hasNote ? '<span class="queue-note-tag">Catatan</span>' : ""}
          </button>
          <span class="queue-move-btns">
            <button type="button" class="queue-move-btn" data-move-up="${idx}" aria-label="Naikkan urutan ${escapeHtml(label)}" title="Naikkan" ${idx === 0 || this.isRunning ? "disabled" : ""}>
              <svg width="12" height="12" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="18 15 12 9 6 15"/></svg>
            </button>
            <button type="button" class="queue-move-btn" data-move-down="${idx}" aria-label="Turunkan urutan ${escapeHtml(label)}" title="Turunkan" ${idx === ordered.length - 1 || this.isRunning ? "disabled" : ""}>
              <svg width="12" height="12" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><polyline points="6 9 12 15 18 9"/></svg>
            </button>
          </span>
        </div>
      `;
      }).join("");
      queueList.querySelectorAll("[data-queue-chk]").forEach((chk) => {
        chk.addEventListener("change", () => {
          const key = chk.getAttribute("data-queue-chk") || "";
          if (chk.checked) this.excludedBatchKeys.delete(key);
          else this.excludedBatchKeys.add(key);
          this._syncActiveCourseToTopPriority();
          this._syncQueueDom();
          this._syncNoteControlsDom();
        });
      });
      queueList.querySelectorAll("[data-queue-preview]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          const key = btn.getAttribute("data-queue-preview") || "";
          const item = ordered.find((i) => i.key === key);
          if (!item) return;
          this.activeCourse = { courseCode: item.courseCode, courseTitle: item.courseTitle };
          if (!this.excludedBatchKeys.has(key)) {
            this.selectedNoteCourseKey = key;
          }
          await this._refreshMentariEvidence();
          this._syncNoteControlsDom();
        });
      });
      queueList.querySelectorAll("[data-move-up]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-move-up"));
          this._moveQueueItem(idx, idx - 1);
        });
      });
      queueList.querySelectorAll("[data-move-down]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-move-down"));
          this._moveQueueItem(idx, idx + 1);
        });
      });
      this._bindQueueRowDrag(queueList);
      this._updateRunButtons();
    }
    _updateNoteMeta() {
      const checked = this._getCheckedOrderedItems();
      const countEl = this.shadow?.getElementById("khs-note-count");
      const clearBtn = this.shadow?.getElementById("btn-khs-clear-note");
      const noteKey = this._getActiveNoteStorageKey();
      const withNotes = checked.filter((c) => String(this.courseNotes[c.key] || "").trim().length > 0).length;
      if (countEl) {
        countEl.textContent = `${withNotes}/${checked.length} matkul di antrean punya catatan`;
      }
      if (clearBtn) {
        clearBtn.disabled = !noteKey || !String(this.courseNotes[noteKey] || "").trim();
      }
    }
    _syncNoteControlsDom() {
      if (!this.shadow) return;
      const btnCourse = this.shadow.getElementById("btn-note-scope-course");
      const btnGlobal = this.shadow.getElementById("btn-note-scope-global");
      const courseWrap = this.shadow.getElementById("khs-note-course-wrap");
      const selCourse = this.shadow.getElementById("khs-note-course");
      const labelEl = this.shadow.getElementById("khs-note-label");
      const input = this.shadow.getElementById("khs-student-note");
      if (!input || !selCourse) return;
      const isGlobal = this.noteScope === "global";
      btnCourse?.classList.toggle("active", !isGlobal);
      btnGlobal?.classList.toggle("active", isGlobal);
      courseWrap?.classList.toggle("open", !isGlobal);
      courseWrap?.setAttribute("aria-hidden", isGlobal ? "true" : "false");
      const checked = this._getCheckedOrderedItems();
      if (!isGlobal) {
        if (checked.length === 0) {
          this.selectedNoteCourseKey = "";
          selCourse.innerHTML = '<option value="">Centang minimal 1 mata kuliah di Antrean atas</option>';
          selCourse.disabled = true;
          input.disabled = true;
          input.value = "";
          input.placeholder = "Centang mata kuliah di Antrean untuk menulis catatan...";
          if (labelEl) labelEl.textContent = "Catatan Khusus Mata Kuliah";
          this._updateNoteMeta();
          return;
        }
        if (!checked.some((i) => i.key === this.selectedNoteCourseKey)) {
          this.selectedNoteCourseKey = checked[0].key;
        }
        selCourse.disabled = false;
        input.disabled = false;
        selCourse.innerHTML = checked.map((item, idx) => {
          const hasNote = Boolean(String(this.courseNotes[item.key] || "").trim());
          const label = `${idx + 1}. ${item.courseTitle || item.courseCode}${hasNote ? " [Catatan]" : ""}`;
          return `<option value="${escapeHtml(item.key)}">${escapeHtml(label)}</option>`;
        }).join("");
        selCourse.value = this.selectedNoteCourseKey;
        const activeItem = checked.find((i) => i.key === this.selectedNoteCourseKey);
        const name = activeItem?.courseTitle || activeItem?.courseCode || "Mata Kuliah";
        if (labelEl) labelEl.textContent = `Catatan untuk: ${name}`;
        input.placeholder = `Tulis pengalaman kuliah untuk ${name}...`;
      } else {
        input.disabled = false;
        if (labelEl) labelEl.textContent = "Catatan Umum (fallback opsional)";
        input.placeholder = "Dipakai jika mata kuliah belum punya catatan khusus...";
      }
      const noteKey = this._getActiveNoteStorageKey();
      const currentVal = noteKey ? String(this.courseNotes[noteKey] || "") : "";
      if (input.value !== currentVal) input.value = currentVal;
      this._updateNoteMeta();
    }
    _syncAutoSaveControlDom() {
      const chk = this.shadow?.getElementById("chk-khs-autosave");
      const lbl = this.shadow?.getElementById("lbl-khs-autosave");
      if (chk) chk.checked = this._getCurrentAutoSave();
      if (lbl) {
        lbl.textContent = this.selectedMode === "ai" ? "Auto-Simpan Tahap 6 (Mode AI, matikan untuk tinjau dulu)" : "Auto-Simpan di Tahap 6 (SIMPAN otomatis)";
      }
    }
    _renderAiLog() {
      const box = this.shadow?.getElementById("khs-ai-log");
      if (!box) return;
      if (this.aiStepLogs.length === 0) {
        box.classList.add("hidden");
        box.innerHTML = "";
        return;
      }
      box.classList.remove("hidden");
      const itemsHtml = this.aiStepLogs.map((entry) => {
        const reasonHtml = entry.reason ? `<div class="ai-log-reason">${escapeHtml(entry.reason)}</div>` : "";
        return `<div class="ai-log-item"><div class="ai-log-head">Tahap ${entry.step}/${entry.total}: ${escapeHtml(entry.dist)}</div>${reasonHtml}</div>`;
      }).join("");
      box.innerHTML = `<div class="ai-log-title">Hasil Analisis AI</div>${itemsHtml}`;
      box.scrollTop = box.scrollHeight;
    }
    _applyTheme() {
      const isLight = this.currentTheme === "light";
      this.shadow?.querySelector(".panel")?.classList.toggle("theme-light", isLight);
      document.getElementById("mentari-survey-btn-host")?.shadowRoot?.querySelector(".fallback-btn")?.classList.toggle("theme-light", isLight);
      const themeBtn = this.shadow?.getElementById("btn-khs-theme");
      if (themeBtn) {
        themeBtn.innerHTML = this._getThemeIconMarkup();
        const label = isLight ? "Ganti ke Mode Gelap" : "Ganti ke Mode Terang";
        themeBtn.setAttribute("aria-label", label);
        themeBtn.title = label;
      }
    }
    _syncModeDom() {
      if (!this.shadow) return;
      this.shadow.querySelectorAll("[data-khs-mode]").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-khs-mode") === this.selectedMode);
      });
      const modeObj = KHS_SURVEY_MODES.find((m) => m.id === this.selectedMode) || KHS_SURVEY_MODES[3];
      const descEl = this.shadow.getElementById("khs-mode-desc");
      if (descEl) descEl.textContent = modeObj.desc;
      const aiShell = this.shadow.getElementById("khs-ai-shell");
      const showAi = this.selectedMode === "ai";
      if (aiShell) {
        aiShell.classList.toggle("open", showAi);
        aiShell.setAttribute("aria-hidden", showAi ? "false" : "true");
      }
      this._syncAutoSaveControlDom();
      if (this.selectedMode === "ai") this._syncNoteControlsDom();
    }
    _syncAiControlsDom() {
      if (!this.shadow) return;
      const selModel = this.shadow.getElementById("khs-ai-model");
      const selEffort = this.shadow.getElementById("khs-ai-effort");
      const selStyle = this.shadow.getElementById("khs-ai-style");
      if (selModel) selModel.value = this.selectedModel;
      if (selStyle) selStyle.value = this.aiStyle;
      if (selEffort) {
        const allowed = getSupportedThinkingLevels(this.selectedModel);
        this.selectedEffort = resolveThinkingLevelForModel(this.selectedModel, this.selectedEffort);
        selEffort.innerHTML = allowed.map((lvl) => {
          const meta = THINKING_LEVEL_META[lvl] || { label: lvl };
          return `<option value="${escapeHtml(lvl)}" ${lvl === this.selectedEffort ? "selected" : ""}>${escapeHtml(meta.label)}</option>`;
        }).join("");
      }
    }
    _renderApiKeyWarning() {
      const warn = this.shadow?.getElementById("khs-api-warn");
      if (!warn) return;
      warn.classList.toggle("hidden", this.hasApiKey);
    }
    _renderContextCard() {
      const card = this.shadow?.getElementById("khs-ctx-card");
      if (!card) return;
      const isKhsPage = /\/data-akademik\/khs/i.test(window.location.pathname);
      const pendingBtns = isKhsPage ? this._getPendingKhsButtons() : [];
      const modal = this._getOpenSurveyModal();
      const stepInfo = modal ? this._getStepperInfo(modal) : null;
      if (!isKhsPage && !modal) {
        card.innerHTML = `
        <div class="ctx-title">Buka Halaman KHS Terlebih Dahulu</div>
        <div class="ctx-sub">Fitur kuesioner penilaian dosen bekerja di menu Akademik lalu KHS.</div>
      `;
        return;
      }
      const titleText = this.activeCourse.courseTitle ? `${this.activeCourse.courseTitle}${this.activeCourse.courseCode ? ` (${this.activeCourse.courseCode})` : ""}` : pendingBtns.length > 0 ? `${pendingBtns.length} mata kuliah belum dinilai` : "Semua mata kuliah sudah dinilai";
      const stepLine = stepInfo ? `Modal aktif: Tahap ${stepInfo.current}/${stepInfo.total}` : `Antrean KHS tersisa: ${pendingBtns.length} matkul`;
      const evidenceLines = this.mentariEvidence?.summaryLines?.length ? `<div class="ctx-lines">${this.mentariEvidence.summaryLines.map((l) => `<div>${escapeHtml(l)}</div>`).join("")}</div>` : "";
      card.innerHTML = `
      <div class="ctx-title">${escapeHtml(titleText)}</div>
      <div class="ctx-sub">${escapeHtml(stepLine)}</div>
      ${evidenceLines}
    `;
    }
    _updateRunButtons() {
      if (!this.shadow) return;
      const isKhsPage = /\/data-akademik\/khs/i.test(window.location.pathname);
      const modal = this._getOpenSurveyModal();
      const checked = isKhsPage ? this._getCheckedOrderedItems() : [];
      const actionsRow = this.shadow.getElementById("khs-actions-row");
      const gotoLink = this.shadow.getElementById("btn-khs-goto-page");
      const btnOne = this.shadow.getElementById("btn-khs-run-one");
      const btnBatch = this.shadow.getElementById("btn-khs-run-batch");
      const btnStop = this.shadow.getElementById("btn-khs-stop");
      const canRun = isKhsPage || Boolean(modal);
      actionsRow?.classList.toggle("hidden", !canRun);
      gotoLink?.classList.toggle("hidden", canRun);
      if (btnOne) {
        btnOne.disabled = this.isRunning || !modal && checked.length === 0;
        btnOne.textContent = modal ? "Isi Modal Aktif" : "Isi Prioritas #1";
        btnOne.title = !modal && checked[0] ? `Kerjakan ${checked[0].courseTitle || checked[0].courseCode}` : "";
      }
      if (btnBatch) {
        btnBatch.disabled = this.isRunning || checked.length === 0;
        btnBatch.textContent = `Batch (${checked.length})`;
      }
      if (btnStop) btnStop.classList.toggle("hidden", !this.isRunning);
    }
    _syncLiveStatusFromDom() {
      if (!this.shadow) return;
      this._syncQueueDom();
      this._renderContextCard();
      if (this.selectedMode === "ai") this._syncNoteControlsDom();
    }
    _setStatus(msg, kind = "idle") {
      this.statusMessage = msg;
      this.statusKind = kind;
      const el = this.shadow?.getElementById("khs-status-bar");
      if (!el) return;
      el.textContent = msg;
      el.className = `status-bar ${kind === "ok" ? "ok" : kind === "warn" ? "warn" : ""}`;
    }
    async openPanel() {
      this._createPanel();
      this._applyTheme();
      this.isOpen = true;
      this.isMinimized = false;
      const panel = this.shadow?.querySelector(".panel");
      panel?.classList.remove("minimized");
      if (panel) {
        panel.classList.add("is-entering");
        this.host.style.display = "block";
        void panel.offsetHeight;
        requestAnimationFrame(() => panel.classList.remove("is-entering"));
      } else {
        this.host.style.display = "block";
      }
      await this._refreshApiKeyStatus();
      this._syncQueueDom();
      await this._refreshMentariEvidence();
      this._syncLiveStatusFromDom();
      this._syncNoteControlsDom();
    }
    closePanel() {
      this._flushPendingNoteSave();
      this.isOpen = false;
      if (this.host) this.host.style.display = "none";
    }
    _readCourseFromRow(row) {
      if (!row) return { courseCode: "", courseTitle: "" };
      const cells = row.querySelectorAll("td");
      const courseCode = String(cells[0]?.textContent || "").trim();
      const courseTitle = String(cells[1]?.textContent || "").trim();
      return { courseCode, courseTitle };
    }
    _getPendingKhsButtons() {
      const btns = Array.from(document.querySelectorAll("table.q-table tbody tr button"));
      return btns.filter((b) => {
        const style = window.getComputedStyle(b);
        if (style.display === "none" || style.visibility === "hidden" || b.disabled) return false;
        return /isi\s+kuesioner/i.test(b.textContent || "");
      });
    }
    _getOpenSurveyModal() {
      const dialogs = Array.from(document.querySelectorAll('div[role="dialog"].q-dialog'));
      return dialogs.find((d) => {
        const style = window.getComputedStyle(d);
        if (style.display === "none" || style.visibility === "hidden") return false;
        return /KUESIONER\s+PENILAIAN\s+DOSEN/i.test(d.textContent || "");
      }) || null;
    }
    _getStepperInfo(modal) {
      const tabs = Array.from(modal.querySelectorAll(".q-stepper__tab"));
      const activeIdx = tabs.findIndex((t) => t.classList.contains("q-stepper__tab--active"));
      const current = activeIdx >= 0 ? activeIdx + 1 : 1;
      const total = tabs.length || 6;
      const title = activeIdx >= 0 ? String(tabs[activeIdx].textContent || "").replace(/^(edit|settings|done|check)\s*/i, "").trim() : "Evaluasi Dosen";
      return { current, total, title };
    }
    _getStepQuestions(modal) {
      const fields = Array.from(modal.querySelectorAll("label.q-field"));
      const items = [];
      for (const field of fields) {
        const group = field.querySelector('[role="radiogroup"]');
        if (!group) continue;
        const radios = Array.from(group.querySelectorAll('[role="radio"].q-radio'));
        if (radios.length === 0) continue;
        const qText = String(field.querySelector(".q-field__label")?.textContent || "").trim();
        const options = radios.map((r) => String(r.getAttribute("aria-label") || r.querySelector(".q-radio__label")?.textContent || "").trim());
        items.push({ text: qText || `Pertanyaan ${items.length + 1}`, options, radios });
      }
      return items;
    }
    _findModalActionButton(modal, pattern) {
      const btns = Array.from(modal.querySelectorAll("button"));
      return btns.find((b) => pattern.test(String(b.textContent || "").trim()) && !b.disabled) || null;
    }
    async _waitFor(predicate, timeoutMs = 7e3, intervalMs = 120) {
      const start = Date.now();
      while (Date.now() - start < timeoutMs) {
        if (this.shouldStop) return null;
        const res = predicate();
        if (res) return res;
        await new Promise((r) => setTimeout(r, intervalMs));
      }
      return null;
    }
    async _selectQuasarRadio(radioEl, { fastBatch = false } = {}) {
      if (!radioEl) return false;
      if (radioEl.getAttribute("aria-checked") === "true") return true;
      if (fastBatch) {
        radioEl.click();
        await new Promise((r) => setTimeout(r, 14));
        if (radioEl.getAttribute("aria-checked") === "true") return true;
        const inner2 = radioEl.querySelector(".q-radio__inner") || radioEl;
        inner2.click();
        await new Promise((r) => setTimeout(r, 18));
        return radioEl.getAttribute("aria-checked") === "true";
      }
      radioEl.scrollIntoView({ block: "center", behavior: "instant" });
      await Humanizer.naturalClick(radioEl, { fast: true });
      await Humanizer.randomDelay(45, 90);
      if (radioEl.getAttribute("aria-checked") === "true") return true;
      const inner = radioEl.querySelector(".q-radio__inner") || radioEl;
      inner.click();
      await Humanizer.randomDelay(60, 110);
      return radioEl.getAttribute("aria-checked") === "true";
    }
    async _resolveScalesForStep(stepInfo, questions) {
      const modeObj = KHS_SURVEY_MODES.find((m) => m.id === this.selectedMode);
      if (modeObj && modeObj.scale !== null) {
        return {
          scales: questions.map(() => modeObj.scale),
          usedAi: false
        };
      }
      const activeNote = resolveCourseNote(this.courseNotes, this.activeCourse);
      const minScale = this.aiStyle === "proportional" ? 2 : 1;
      const { systemInstruction, prompt } = buildKhsAiBatchPrompt({
        courseTitle: this.activeCourse.courseTitle,
        courseCode: this.activeCourse.courseCode,
        stepTitle: stepInfo.title,
        stepIndex: stepInfo.current,
        totalSteps: stepInfo.total,
        questions: questions.map((q) => ({ text: q.text, options: q.options })),
        mentariEvidence: this.mentariEvidence,
        studentNote: activeNote,
        aiStyle: this.aiStyle
      });
      this._setStatus(`Meminta analisis AI (${this.selectedModel} / ${this.selectedEffort}) untuk Tahap ${stepInfo.current}/${stepInfo.total}...`, "idle");
      const res = await Storage.sendMessage({
        action: "generateGeminiContent",
        prompt,
        systemInstruction,
        model: this.selectedModel,
        thinkingLevel: this.selectedEffort
      }, { success: false, error: "Context ekstensi perlu dimuat ulang. Refresh halaman My UNPAM lalu coba lagi." });
      if (!res?.success) {
        throw new Error(res?.error || "Permintaan AI gagal.");
      }
      const parsed = parseKhsAiBatchResponse(res.text, questions.length, 4, { minScale });
      const dist = formatScaleDistribution(parsed.scales);
      this.aiStepLogs.push({
        step: stepInfo.current,
        total: stepInfo.total,
        dist,
        reason: parsed.reason
      });
      this._renderAiLog();
      return {
        scales: parsed.scales,
        usedAi: true,
        usedFallbackCount: parsed.usedFallbackCount,
        dist
      };
    }
    async _fillCurrentModal({ forceAutoNext = false, forceAutoSave = false } = {}) {
      const allowNext = forceAutoNext || this.autoNext;
      const allowSave = forceAutoSave || this._getCurrentAutoSave();
      for (let guard = 0; guard < 8; guard++) {
        if (this.shouldStop) return { status: "stopped" };
        const modal = this._getOpenSurveyModal();
        if (!modal) return { status: "closed" };
        const stepInfo = this._getStepperInfo(modal);
        this._renderContextCard();
        const questions = this._getStepQuestions(modal);
        if (questions.length === 0) {
          await new Promise((r) => setTimeout(r, 200));
          continue;
        }
        const { scales, usedAi, usedFallbackCount, dist } = await this._resolveScalesForStep(stepInfo, questions);
        const isFastNonAi = !usedAi;
        const targets = questions.map((q, i) => q.radios[pickOptionIndexForScale(q.options, scales[i])] || null);
        let checkedCount = 0;
        for (let i = 0; i < targets.length; i++) {
          if (this.shouldStop) return { status: "stopped" };
          const ok = await this._selectQuasarRadio(targets[i], { fastBatch: isFastNonAi });
          if (ok) checkedCount += 1;
        }
        if (isFastNonAi) {
          await new Promise((r) => setTimeout(r, 25));
          checkedCount = 0;
          for (const targetRadio of targets) {
            if (!targetRadio) continue;
            if (targetRadio.getAttribute("aria-checked") !== "true") {
              await this._selectQuasarRadio(targetRadio, { fastBatch: true });
            }
            if (targetRadio.getAttribute("aria-checked") === "true") checkedCount += 1;
          }
        }
        const aiNote = usedAi ? ` | ${dist}${usedFallbackCount > 0 ? ` (${usedFallbackCount} fallback)` : ""}` : "";
        this._setStatus(`Tahap ${stepInfo.current}/${stepInfo.total}: ${checkedCount}/${questions.length} soal terisi${aiNote}.`, "ok");
        const btnSave = this._findModalActionButton(modal, /^simpan$/i);
        const btnNext = this._findModalActionButton(modal, /^selanjutnya$/i);
        if (btnSave) {
          if (allowSave) {
            if (isFastNonAi) await new Promise((r) => setTimeout(r, 140));
            else await Humanizer.randomDelay(280, 440);
            btnSave.click();
            this._setStatus(`Tahap ${stepInfo.current}/${stepInfo.total} disimpan.`, "ok");
            return { status: "saved", isFastNonAi };
          }
          this._setStatus(`Tahap ${stepInfo.current}/${stepInfo.total} siap ditinjau (${checkedCount}/${questions.length} soal). Klik SIMPAN bila sudah sesuai.`, "ok");
          Toast.success(`Kuesioner siap disimpan (${checkedCount}/${questions.length} soal di tahap akhir).`, "Siap Simpan");
          return { status: "ready_to_save", isFastNonAi };
        }
        if (btnNext && allowNext) {
          const prevStep = stepInfo.current;
          if (isFastNonAi) await new Promise((r) => setTimeout(r, 110));
          else await Humanizer.randomDelay(220, 360);
          btnNext.click();
          const changed = await this._waitFor(() => {
            const m = this._getOpenSurveyModal();
            if (!m) return "closed";
            const info = this._getStepperInfo(m);
            if (info.current !== prevStep) return "next";
            if (this._findModalActionButton(m, /^simpan$/i)) return "save_ready";
            return null;
          }, 6500);
          if (!changed) {
            this._setStatus(`Belum bisa lanjut dari Tahap ${prevStep}. Cek apakah ada soal yang belum terpilih.`, "warn");
            return { status: "stuck", isFastNonAi };
          }
          await new Promise((r) => setTimeout(r, isFastNonAi ? 120 : 220));
          continue;
        }
        this._setStatus(`Tahap ${stepInfo.current}/${stepInfo.total} selesai diisi (${checkedCount}/${questions.length}).`, "ok");
        return { status: "step_filled", isFastNonAi };
      }
      return { status: "done", isFastNonAi: true };
    }
    async runSingleCourse() {
      if (this.isRunning) return;
      this._flushPendingNoteSave();
      if (this.selectedMode === "ai" && !this.hasApiKey) {
        this._setStatus("Pasang API Key Gemini dulu sebelum memakai Mode AI.", "warn");
        window.dispatchEvent(new CustomEvent("mentari-update-api-key"));
        return;
      }
      this.aiStepLogs = [];
      this._renderAiLog();
      this.isRunning = true;
      this.shouldStop = false;
      this._syncQueueDom();
      try {
        let modal = this._getOpenSurveyModal();
        if (!modal) {
          const checked = this._getCheckedOrderedItems();
          if (checked.length === 0) {
            this._setStatus("Centang minimal 1 mata kuliah di Antrean terlebih dulu.", "warn");
            return;
          }
          const target = checked[0];
          this._setActiveCourse({ courseCode: target.courseCode, courseTitle: target.courseTitle });
          await this._refreshMentariEvidence();
          this._setStatus(`Membuka ${target.courseTitle || target.courseCode}...`, "idle");
          target.btn.click();
          modal = await this._waitFor(() => this._getOpenSurveyModal(), 7e3);
          if (!modal) {
            this._setStatus("Modal kuesioner belum terbuka. Coba klik Isi Kuesioner manual.", "warn");
            return;
          }
          await new Promise((r) => setTimeout(r, 220));
        } else if (!this.mentariEvidence) {
          await this._refreshMentariEvidence();
        }
        const result = await this._fillCurrentModal();
        if (result.status === "saved") {
          await this._waitFor(() => !this._getOpenSurveyModal(), 6e3);
          await new Promise((r) => setTimeout(r, 220));
          this.activeCourse = { courseCode: "", courseTitle: "" };
          this.selectedNoteCourseKey = "";
        } else if (result.status === "stopped") {
          this._setStatus("Proses dihentikan oleh pengguna.", "warn");
        }
      } catch (e) {
        this._setStatus(`Gagal mengisi: ${e.message}`, "warn");
        Toast.error(`Gagal mengisi kuesioner KHS: ${e.message}`);
      } finally {
        this.isRunning = false;
        this.shouldStop = false;
        this._syncLiveStatusFromDom();
      }
    }
    async runBatchAllCourses() {
      if (this.isRunning) return;
      this._flushPendingNoteSave();
      if (this.selectedMode === "ai" && !this.hasApiKey) {
        this._setStatus("Pasang API Key Gemini dulu sebelum memakai Mode AI.", "warn");
        window.dispatchEvent(new CustomEvent("mentari-update-api-key"));
        return;
      }
      const initialChecked = this._getCheckedOrderedItems();
      if (initialChecked.length === 0 && !this._getOpenSurveyModal()) {
        this._setStatus("Tidak ada mata kuliah yang dicentang untuk Batch.", "warn");
        return;
      }
      this.aiStepLogs = [];
      this._renderAiLog();
      this.isRunning = true;
      this.shouldStop = false;
      this._syncQueueDom();
      let completed = 0;
      try {
        for (let round = 0; round < 30; round++) {
          if (this.shouldStop) {
            this._setStatus(`Batch dihentikan (${completed} matkul tersimpan).`, "warn");
            break;
          }
          let modal = this._getOpenSurveyModal();
          const beforeCount = this._getPendingKhsButtons().length;
          if (!modal) {
            const pending = this._getCheckedOrderedItems();
            if (pending.length === 0) {
              this._setStatus(`Selesai. ${completed} mata kuliah sudah dinilai dan disimpan.`, "ok");
              Toast.success(`Batch KHS selesai (${completed} mata kuliah).`, "Selesai");
              break;
            }
            const nextItem = pending[0];
            this.aiStepLogs = [];
            this._renderAiLog();
            this._setActiveCourse({ courseCode: nextItem.courseCode, courseTitle: nextItem.courseTitle });
            await this._refreshMentariEvidence();
            this._setStatus(`Membuka matkul ${completed + 1}: ${nextItem.courseTitle || nextItem.courseCode}...`, "idle");
            nextItem.btn.click();
            modal = await this._waitFor(() => this._getOpenSurveyModal(), 8e3);
            if (!modal) {
              this._setStatus("Gagal membuka modal kuesioner berikutnya.", "warn");
              break;
            }
            await new Promise((r) => setTimeout(r, 220));
          }
          const res = await this._fillCurrentModal({ forceAutoNext: true, forceAutoSave: true });
          if (res.status === "saved") {
            completed += 1;
            await this._waitFor(() => !this._getOpenSurveyModal(), 8e3);
            await this._waitFor(() => this._getPendingKhsButtons().length < beforeCount, 4e3);
            this.activeCourse = { courseCode: "", courseTitle: "" };
            this.selectedNoteCourseKey = "";
            this._syncQueueDom();
            await new Promise((r) => setTimeout(r, res.isFastNonAi ? 220 : 400));
            continue;
          }
          if (res.status === "stopped") {
            this._setStatus(`Batch dihentikan (${completed} matkul tersimpan).`, "warn");
          }
          break;
        }
      } catch (e) {
        this._setStatus(`Batch berhenti karena error: ${e.message}`, "warn");
        Toast.error(`Batch KHS gagal: ${e.message}`);
      } finally {
        this.isRunning = false;
        this.shouldStop = false;
        this._syncLiveStatusFromDom();
      }
    }
  };
  if (typeof window !== "undefined") {
    new KhsSurveyAssistant();
  }
})();
