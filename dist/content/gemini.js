(() => {
  // src/utils/models.js
  var DEFAULT_FREE_MODEL = "gemini-3.5-flash-lite";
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

  // src/content/gemini.js
  var ALL_MODELS = ACTIVE_FREE_MODELS.map((m) => ({ id: m.id, name: m.name }));
  var GeminiChatbot = class {
    constructor() {
      this.host = null;
      this.shadow = null;
      this.isOpen = false;
      this.chatHistory = [];
      this._init();
    }
    async _init() {
      const { gemini_chat_history_v2 } = await Storage.get("gemini_chat_history_v2", { gemini_chat_history_v2: [] });
      this.chatHistory = Array.isArray(gemini_chat_history_v2) ? gemini_chat_history_v2 : [];
      this._syncRouteState();
      if (typeof window !== "undefined") {
        window.addEventListener("mentari-route-change", () => {
          this._syncRouteState();
        });
      }
    }
    _syncRouteState() {
      const isLogin = typeof window !== "undefined" && window.location.pathname.startsWith("/login");
      if (isLogin) {
        if (this.host) {
          this.host.remove();
          this.host = null;
          this.shadow = null;
        }
        this.isOpen = false;
        return;
      }
      this._injectFloatingTrigger();
    }
    _injectFloatingTrigger() {
      if (document.getElementById("mentari-gemini-chat-host")) return;
      this.host = document.createElement("div");
      this.host.id = "mentari-gemini-chat-host";
      this.host.style.position = "fixed";
      this.host.style.bottom = "24px";
      this.host.style.left = "24px";
      this.host.style.zIndex = "2147483640";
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
      .chat-trigger {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: linear-gradient(135deg, #f59e0b, #d97706);
        color: #0f172a;
        border: 1px solid rgba(255, 255, 255, 0.25);
        box-shadow: 0 8px 22px rgba(245, 158, 11, 0.35);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.22s ease;
      }
      .chat-trigger:hover {
        transform: scale(1.07);
        box-shadow: 0 10px 26px rgba(245, 158, 11, 0.48);
      }
      .chat-trigger:active {
        transform: scale(0.96);
      }
      .chat-window {
        position: absolute;
        bottom: 60px;
        left: 0;
        width: 380px;
        max-width: 90vw;
        height: 520px;
        max-height: 80vh;
        background: #141519;
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 14px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        opacity: 0;
        visibility: hidden;
        transform: translateY(14px) scale(0.96);
        transition: opacity 0.24s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.24s cubic-bezier(0.16, 1, 0.3, 1), transform 0.26s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .chat-window.open {
        opacity: 1;
        visibility: visible;
        transform: translateY(0) scale(1);
      }
      .chat-header {
        padding: 12px 16px;
        background: #18191e;
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: #f8fafc;
        gap: 8px;
      }
      .chat-title-group {
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
        overflow: hidden;
      }
      .chat-title-group svg {
        color: #f59e0b;
        flex-shrink: 0;
      }
      .chat-model-select {
        background: #1b1c22;
        border: 1px solid rgba(255, 255, 255, 0.14);
        color: #f59e0b;
        padding: 4px 8px;
        border-radius: 8px;
        font-size: 11px;
        font-weight: 600;
        outline: none;
        cursor: pointer;
        max-width: 170px;
        transition: border-color 0.18s ease;
      }
      .chat-model-select:focus { border-color: #f59e0b; }
      .chat-model-select option {
        background: #141519;
        color: #f1f5f9;
      }
      .chat-close {
        background: transparent;
        border: none;
        color: #94a3b8;
        cursor: pointer;
        padding: 5px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background-color 0.18s ease, color 0.18s ease;
      }
      .chat-close:hover {
        color: #ffffff;
        background: rgba(255, 255, 255, 0.08);
      }
      .chat-body {
        flex-grow: 1;
        padding: 16px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 12px;
        scrollbar-width: thin;
        scrollbar-color: rgba(255, 255, 255, 0.18) transparent;
      }
      .chat-window.theme-light .chat-body {
        scrollbar-color: #cbd5e1 transparent;
      }
      .msg {
        max-width: 85%;
        padding: 10px 14px;
        border-radius: 12px;
        font-size: 13px;
        line-height: 1.45;
        word-break: break-word;
      }
      .msg-user {
        align-self: flex-end;
        background: #f59e0b;
        color: #0f172a;
        font-weight: 500;
        border-bottom-right-radius: 2px;
      }
      .msg-ai {
        align-self: flex-start;
        background: #1b1c22;
        color: #f1f5f9;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-bottom-left-radius: 2px;
      }
      .chips-row {
        display: flex;
        gap: 6px;
        padding: 8px 14px;
        overflow-x: auto;
        border-top: 1px solid rgba(255, 255, 255, 0.06);
      }
      .chip {
        flex-shrink: 0;
        background: #1b1c22;
        border: 1px solid rgba(255, 255, 255, 0.1);
        color: #cbd5e1;
        font-size: 11px;
        padding: 4px 10px;
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.18s ease;
      }
      .chip:hover {
        background: rgba(245, 158, 11, 0.16);
        border-color: rgba(245, 158, 11, 0.45);
        color: #fbbf24;
      }
      .chat-footer {
        padding: 12px 14px;
        background: #18191e;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        gap: 8px;
      }
      .chat-input {
        flex-grow: 1;
        background: #0f1014;
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 10px;
        padding: 9px 12px;
        color: #f8fafc;
        font-size: 13px;
        outline: none;
        transition: border-color 0.18s ease;
      }
      .chat-input:focus { border-color: #f59e0b; }
      .chat-send {
        background: #f59e0b;
        color: #0f172a;
        border: none;
        border-radius: 10px;
        width: 36px;
        height: 36px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background-color 0.18s ease, transform 0.15s ease;
      }
      .chat-send:hover { background: #fbbf24; transform: translateY(-1px); }

      /* Light Theme */
      .chat-window.theme-light {
        background: #ffffff;
        border-color: #e2e8f0;
        box-shadow: 0 24px 56px rgba(15, 23, 42, 0.16);
      }
      .chat-window.theme-light .chat-header {
        background: #f8fafc;
        border-bottom-color: #e2e8f0;
        color: #0f172a;
      }
      .chat-window.theme-light .chat-title-group svg { color: #1e3a8a; }
      .chat-window.theme-light .chat-model-select {
        background: #ffffff;
        border-color: #cbd5e1;
        color: #1e3a8a;
      }
      .chat-window.theme-light .chat-model-select:focus { border-color: #1e3a8a; }
      .chat-window.theme-light .chat-model-select option {
        background: #ffffff;
        color: #0f172a;
      }
      .chat-window.theme-light .chat-close { color: #64748b; }
      .chat-window.theme-light .chat-close:hover {
        color: #0f172a;
        background: #e2e8f0;
      }
      .chat-window.theme-light .msg-user {
        background: #1e3a8a;
        color: #ffffff;
      }
      .chat-window.theme-light .msg-ai {
        background: #f8fafc;
        color: #0f172a;
        border-color: #e2e8f0;
      }
      .chat-window.theme-light .chips-row { border-top-color: #e2e8f0; }
      .chat-window.theme-light .chip {
        background: #f8fafc;
        border-color: #cbd5e1;
        color: #334155;
      }
      .chat-window.theme-light .chip:hover {
        background: #eff6ff;
        border-color: #93c5fd;
        color: #1e3a8a;
      }
      .chat-window.theme-light .chat-footer {
        background: #f8fafc;
        border-top-color: #e2e8f0;
      }
      .chat-window.theme-light .chat-input {
        background: #ffffff;
        border-color: #cbd5e1;
        color: #0f172a;
      }
      .chat-window.theme-light .chat-input:focus { border-color: #1e3a8a; }
      .chat-window.theme-light .chat-send {
        background: #1e3a8a;
        color: #ffffff;
      }
      .chat-window.theme-light .chat-send:hover { background: #1e40af; }
    `;
      const container = document.createElement("div");
      container.innerHTML = `
      <button class="chat-trigger" id="btn-trigger" title="Tanya AI Gemini">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
        </svg>
      </button>

      <div class="chat-window" id="chat-window">
        <div class="chat-header">
          <div class="chat-title-group">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
            <select class="chat-model-select" id="chat-model-select" title="Ganti Model AI">
              ${ALL_MODELS.map((m) => `<option value="${m.id}">${m.name}</option>`).join("")}
            </select>
          </div>
          <button class="chat-close" id="btn-close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div class="chat-body" id="chat-body">
          <div class="msg msg-ai">Halo! Ada materi kuliah atau soal Mentari yang ingin kamu diskusikan?</div>
        </div>

        <div class="chips-row">
          <button class="chip" data-prompt="Jelaskan secara ringkas poin utama materi ini:">Ringkas</button>
          <button class="chip" data-prompt="Buatkan contoh penerapan di dunia nyata untuk:">Contoh Nyata</button>
          <button class="chip" data-prompt="Buatkan rangkuman dalam format poin-poin:">Poin-poin</button>
        </div>

        <div class="chat-footer">
          <input type="text" class="chat-input" id="chat-input" placeholder="Ketik pertanyaan...">
          <button class="chat-send" id="btn-send">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </div>
      </div>
    `;
      this.shadow.appendChild(style);
      this.shadow.appendChild(container);
      document.body.appendChild(this.host);
      const trigger = this.shadow.getElementById("btn-trigger");
      const windowEl = this.shadow.getElementById("chat-window");
      const closeBtn = this.shadow.getElementById("btn-close");
      const input = this.shadow.getElementById("chat-input");
      const sendBtn = this.shadow.getElementById("btn-send");
      const body = this.shadow.getElementById("chat-body");
      const modelSelect = this.shadow.getElementById("chat-model-select");
      const validModelIds = ALL_MODELS.map((m) => m.id);
      ThemeHelper.getEffectiveTheme().then((t) => {
        windowEl?.classList.toggle("theme-light", t === "light");
      });
      ThemeHelper.watchTheme((t) => {
        windowEl?.classList.toggle("theme-light", t === "light");
      });
      Storage.get("gemini_model").then(({ gemini_model }) => {
        if (gemini_model && validModelIds.includes(gemini_model)) {
          modelSelect.value = gemini_model;
        } else {
          modelSelect.value = DEFAULT_FREE_MODEL;
          Storage.set({ gemini_model: DEFAULT_FREE_MODEL });
        }
      });
      modelSelect.addEventListener("change", () => {
        const chosen = modelSelect.value;
        if (chosen && validModelIds.includes(chosen)) {
          Storage.set({ gemini_model: chosen });
          Toast.info(`Model Chat diubah ke: ${modelSelect.options[modelSelect.selectedIndex].text}`);
        }
      });
      Storage.onChanged((changes, area) => {
        if (area === "local" && changes.gemini_model) {
          const newModel = changes.gemini_model.newValue;
          if (newModel && validModelIds.includes(newModel) && modelSelect.value !== newModel) {
            modelSelect.value = newModel;
          }
        }
      });
      trigger.addEventListener("click", () => {
        this.isOpen = !this.isOpen;
        window.dispatchEvent(new CustomEvent("mentari-gemini-chat-toggle", { detail: { isOpen: this.isOpen } }));
        if (this.isOpen) {
          windowEl.classList.add("open");
          input.focus();
        } else {
          windowEl.classList.remove("open");
        }
      });
      closeBtn.addEventListener("click", () => {
        this.isOpen = false;
        window.dispatchEvent(new CustomEvent("mentari-gemini-chat-toggle", { detail: { isOpen: false } }));
        windowEl.classList.remove("open");
      });
      const handleSend = async () => {
        const text = input.value.trim();
        if (!text) return;
        this._appendMessage("user", text);
        input.value = "";
        const loadingEl = this._appendMessage("ai", "Sedang memikirkan jawaban...");
        const res = await Storage.sendMessage({
          action: "generateGeminiContent",
          prompt: text,
          systemInstruction: "Kamu adalah asisten belajar mahasiswa Universitas Pamulang (UNPAM). Jawablah dengan cerdas, ramah, dan solutif.",
          model: modelSelect.value
        }, { success: false, error: "Ekstensi baru dimuat ulang. Refresh halaman lalu coba lagi." });
        if (res && res.success) {
          loadingEl.textContent = res.text;
        } else {
          loadingEl.textContent = "Gagal mendapatkan jawaban: " + (res ? res.error : "Koneksi error");
        }
        body.scrollTop = body.scrollHeight;
      };
      sendBtn.addEventListener("click", handleSend);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") handleSend();
      });
      this.shadow.querySelectorAll(".chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          input.value = chip.getAttribute("data-prompt") + " ";
          input.focus();
        });
      });
    }
    _appendMessage(role, text) {
      const body = this.shadow.getElementById("chat-body");
      const msg = document.createElement("div");
      msg.className = `msg msg-${role}`;
      msg.textContent = text;
      body.appendChild(msg);
      body.scrollTop = body.scrollHeight;
      return msg;
    }
  };
  if (typeof window !== "undefined") {
    new GeminiChatbot();
  }
})();
