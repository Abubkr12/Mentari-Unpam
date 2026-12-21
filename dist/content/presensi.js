(() => {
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

  // src/utils/unpam-auth.js
  var UnpamAuth = {
    _cachedToken: null,
    _activeAccountId: null,
    _snifferInjected: false,
    /**
     * Mendekode payload JWT secara aman dengan normalisasi Base64URL
     */
    decodeJwtPayload(token) {
      if (!token || typeof token !== "string") return null;
      const parts = token.split(".");
      if (parts.length !== 3) return null;
      try {
        let b64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
        while (b64.length % 4) b64 += "=";
        const jsonStr = decodeURIComponent(
          atob(b64).split("").map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)).join("")
        );
        return JSON.parse(jsonStr);
      } catch (e) {
        return null;
      }
    },
    /**
     * Memeriksa validitas dan masa berlaku (exp) token JWT
     */
    isTokenValid(token) {
      if (!token || typeof token !== "string") return false;
      const payload = this.decodeJwtPayload(token);
      if (!payload) {
        const parts = token.split(".");
        return parts.length === 3 && parts[1].length > 10;
      }
      if (typeof payload.exp === "number") {
        const isExpired = payload.exp * 1e3 <= Date.now() + 3e4;
        if (isExpired) {
          console.log("[UnpamAuth] Token kedaluwarsa (exp:", payload.exp, "now:", Math.floor(Date.now() / 1e3), ")");
          return false;
        }
      }
      return true;
    },
    /**
     * Mendapatkan identitas mahasiswa (NIM/ID) dari payload token
     */
    getUserIdentifier(token) {
      const payload = this.decodeJwtPayload(token);
      return payload?.nim || payload?.username || payload?.id || payload?.sub || "default";
    },
    /**
     * Menghapus token usang/tidak valid dari memori dan storage
     */
    clearInvalidToken() {
      this._cachedToken = null;
      if (typeof window !== "undefined") {
        delete window.lastAuthToken;
        try {
          window.dispatchEvent(new CustomEvent("mentari-token-invalidated"));
        } catch {
        }
      }
      try {
        localStorage.removeItem("mentari_auth_token");
        sessionStorage.removeItem("mentari_auth_token");
      } catch {
      }
      Storage.remove(["mentari_auth_token", "access"]);
    },
    // Scan native Mentari storage keys before extension cache so account switches take effect immediately.
    getLiveStorageToken() {
      if (typeof localStorage === "undefined") return null;
      try {
        for (const priorityKey of ["access", "token"]) {
          const val = localStorage.getItem(priorityKey);
          const extracted = this._extractJwtFromValue(val, priorityKey);
          if (extracted && this.isTokenValid(extracted)) {
            return extracted;
          }
        }
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (!key || key.startsWith("mentari_")) continue;
          const val = localStorage.getItem(key);
          const extracted = this._extractJwtFromValue(val, key);
          if (extracted && this.isTokenValid(extracted)) {
            return extracted;
          }
        }
      } catch (e) {
        console.log("[UnpamAuth] Live storage scan info:", e.message);
      }
      return null;
    },
    _clearStaleAccountSession() {
      this._cachedToken = null;
      if (typeof window !== "undefined") {
        delete window.lastAuthToken;
      }
      try {
        localStorage.removeItem("mentari_auth_token");
        localStorage.removeItem("mentari_user_info");
        sessionStorage.removeItem("mentari_auth_token");
      } catch {
      }
      Storage.remove(["mentari_auth_token", "mentari_user_info", "mentari_cached_courses", "mentari_cached_forums", "access"]);
    },
    _detectAccountSwitch(token) {
      if (!token) return null;
      const nextId = this.getUserIdentifier(token);
      if (!nextId || nextId === "default") return null;
      let prevId = this._activeAccountId;
      if (!prevId && typeof localStorage !== "undefined") {
        try {
          const prevRaw = localStorage.getItem("mentari_auth_token");
          if (prevRaw && prevRaw !== token) {
            const parsedPrevId = this.getUserIdentifier(prevRaw);
            if (parsedPrevId && parsedPrevId !== "default") prevId = parsedPrevId;
          }
        } catch {
        }
      }
      this._activeAccountId = nextId;
      if (prevId && prevId !== "default" && prevId !== nextId) {
        return { prevUserId: prevId, nextUserId: nextId };
      }
      return null;
    },
    /**
     * Mengambil token autentikasi (JWT) mahasiswa dari berbagai sumber
     */
    async getAuthToken() {
      const liveToken = this.getLiveStorageToken();
      if (liveToken) {
        if (liveToken !== this._cachedToken) {
          this._saveCapturedToken(liveToken);
        }
        return liveToken;
      }
      if (this._cachedToken) {
        if (this.isTokenValid(this._cachedToken)) {
          return this._cachedToken;
        }
        this.clearInvalidToken();
      }
      if (typeof window !== "undefined" && window.lastAuthToken) {
        if (this.isTokenValid(window.lastAuthToken)) {
          this._cachedToken = window.lastAuthToken;
          return this._cachedToken;
        }
        delete window.lastAuthToken;
      }
      if (typeof localStorage !== "undefined") {
        const directLocal = localStorage.getItem("mentari_auth_token");
        if (directLocal && directLocal.startsWith("eyJ")) {
          if (this.isTokenValid(directLocal)) {
            this._saveCapturedToken(directLocal);
            return directLocal;
          } else {
            try {
              localStorage.removeItem("mentari_auth_token");
            } catch {
            }
          }
        }
      }
      const stored = await Storage.get(["mentari_auth_token", "access"]);
      if (stored.mentari_auth_token) {
        if (this.isTokenValid(stored.mentari_auth_token)) {
          this._cachedToken = stored.mentari_auth_token;
          this._activeAccountId = this._activeAccountId || this.getUserIdentifier(stored.mentari_auth_token);
          return this._cachedToken;
        } else {
          Storage.remove("mentari_auth_token");
        }
      }
      if (stored.access) {
        if (this.isTokenValid(stored.access)) {
          this._cachedToken = stored.access;
          this._activeAccountId = this._activeAccountId || this.getUserIdentifier(stored.access);
          return this._cachedToken;
        } else {
          Storage.remove("access");
        }
      }
      if (typeof localStorage !== "undefined") {
        try {
          for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            const val = localStorage.getItem(key);
            const extracted = this._extractJwtFromValue(val, key);
            if (extracted && this.isTokenValid(extracted)) {
              this._saveCapturedToken(extracted);
              return extracted;
            }
          }
        } catch (e) {
          console.log("[UnpamAuth] Scan localStorage info:", e.message);
        }
      }
      if (typeof sessionStorage !== "undefined") {
        try {
          const directSession = sessionStorage.getItem("mentari_auth_token");
          if (directSession && directSession.startsWith("eyJ") && this.isTokenValid(directSession)) {
            this._saveCapturedToken(directSession);
            return directSession;
          }
          for (let i = 0; i < sessionStorage.length; i++) {
            const key = sessionStorage.key(i);
            const val = sessionStorage.getItem(key);
            const extracted = this._extractJwtFromValue(val, key);
            if (extracted && this.isTokenValid(extracted)) {
              this._saveCapturedToken(extracted);
              return extracted;
            }
          }
        } catch (e) {
          console.log("[UnpamAuth] Scan sessionStorage info:", e.message);
        }
      }
      if (typeof document !== "undefined" && document.cookie) {
        const cookies = document.cookie.split(";");
        for (const cookie of cookies) {
          const parts = cookie.trim().split("=");
          if (parts.length >= 2) {
            const cVal = decodeURIComponent(parts.slice(1).join("="));
            if (cVal.includes("eyJ")) {
              const extracted = this._extractJwtFromValue(cVal);
              if (extracted && this.isTokenValid(extracted)) {
                this._saveCapturedToken(extracted);
                return extracted;
              }
            }
          }
        }
      }
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("mentari-request-token-sync"));
      }
      return null;
    },
    /**
     * Mengambil XSRF-TOKEN dari cookie untuk MyUnpam
     */
    getXsrfToken() {
      if (typeof document === "undefined" || !document.cookie) return "";
      const cookies = document.cookie.split(";");
      for (const c of cookies) {
        const trimmed = c.trim();
        if (trimmed.startsWith("XSRF-TOKEN=")) {
          return decodeURIComponent(trimmed.substring(11));
        }
      }
      return "";
    },
    /**
     * Menyiapkan opsi header lengkap untuk request ke API UNPAM
     */
    async getFetchOptions(extraHeaders = {}) {
      const token = await this.getAuthToken();
      const xsrf = this.getXsrfToken();
      const headers = {
        "Accept": "application/json, text/plain, */*",
        ...extraHeaders
      };
      if (token) {
        headers["Authorization"] = `Bearer ${token}`;
      }
      if (xsrf) {
        headers["X-XSRF-TOKEN"] = xsrf;
      }
      return {
        headers,
        credentials: "include"
      };
    },
    /**
     * Alias kompatibilitas untuk getToken
     */
    async getToken() {
      return this.getAuthToken();
    },
    /**
     * Alias kompatibilitas untuk getXSRFToken
     */
    getXSRFToken() {
      return this.getXsrfToken();
    },
    /**
     * Pasang pendengar event dari Main World Sniffer dan fallback DOM injection
     */
    installLiveSniffer() {
      if (typeof window === "undefined" || this._listenersInstalled) return;
      this._listenersInstalled = true;
      const self = this;
      window.addEventListener("mentari-token-captured", (e) => {
        const token = e.detail?.token || e.detail;
        if (token && typeof token === "string") {
          self._saveCapturedToken(token);
        }
      });
      window.addEventListener("message", (e) => {
        if (e.data && e.data.type === "MENTARI_TOKEN_CAPTURED" && e.data.token) {
          self._saveCapturedToken(e.data.token);
        }
      });
      if (!this._snifferInjected && typeof chrome !== "undefined" && chrome.runtime?.getURL) {
        this._snifferInjected = true;
        try {
          const scriptId = "mentari-injected-sniffer";
          if (!document.getElementById(scriptId)) {
            const s = document.createElement("script");
            s.id = scriptId;
            const isDist = chrome.runtime.getURL("manifest.json").includes("/dist/") || !chrome.runtime.getManifest().content_scripts?.[0]?.js?.[0]?.startsWith("dist/");
            s.src = chrome.runtime.getURL(isDist ? "content/main-sniffer.js" : "dist/content/main-sniffer.js");
            (document.head || document.documentElement).appendChild(s);
          }
        } catch (err) {
          console.log("[UnpamAuth] Fallback sniffer injection notice:", err.message);
        }
      }
      if (window.XMLHttpRequest && XMLHttpRequest.prototype.setRequestHeader) {
        const originalSetHeader = XMLHttpRequest.prototype.setRequestHeader;
        XMLHttpRequest.prototype.setRequestHeader = function(header, value) {
          if (header && typeof header === "string" && header.toLowerCase() === "authorization") {
            if (value && typeof value === "string" && value.includes("Bearer ")) {
              const token = value.split("Bearer ")[1]?.trim();
              if (token && token.startsWith("eyJ")) {
                self._saveCapturedToken(token);
              }
            }
          }
          return originalSetHeader.apply(this, arguments);
        };
      }
      if (window.fetch) {
        const originalFetch = window.fetch;
        window.fetch = async function(resource, config) {
          try {
            if (config && config.headers) {
              let authHeader = null;
              if (config.headers instanceof Headers) {
                authHeader = config.headers.get("authorization") || config.headers.get("Authorization");
              } else if (typeof config.headers === "object") {
                authHeader = config.headers["authorization"] || config.headers["Authorization"];
              }
              if (authHeader && typeof authHeader === "string" && authHeader.includes("Bearer ")) {
                const token = authHeader.split("Bearer ")[1]?.trim();
                if (token && token.startsWith("eyJ")) {
                  self._saveCapturedToken(token);
                }
              }
            }
          } catch {
          }
          return originalFetch.apply(this, arguments);
        };
      }
    },
    _extractJwtFromValue(val, keyName = "") {
      if (!val || typeof val !== "string") return null;
      let clean = val.trim();
      if (clean.startsWith('"') && clean.endsWith('"') || clean.startsWith("'") && clean.endsWith("'")) {
        clean = clean.slice(1, -1);
      }
      if (clean.startsWith("eyJ") && clean.split(".").length === 3) {
        return clean;
      }
      if (clean.includes("Bearer eyJ")) {
        const m = clean.match(/Bearer\s+(eyJ[a-zA-Z0-9_\-\.]+)/);
        if (m) return m[1];
      }
      if (clean.startsWith("[") && clean.endsWith("]")) {
        try {
          const arr = JSON.parse(clean);
          if (Array.isArray(arr)) {
            for (const item of arr) {
              if (typeof item === "string" && item.startsWith("eyJ") && item.split(".").length === 3) {
                return item;
              }
              if (item && typeof item === "object") {
                const candidates = [item.token, item.access_token, item.accessToken, item.jwt, item.access, item.authToken];
                for (const c of candidates) {
                  if (typeof c === "string" && c.startsWith("eyJ") && c.split(".").length === 3) {
                    return c;
                  }
                }
              }
            }
          }
        } catch {
        }
      }
      if (clean.startsWith("{") && clean.endsWith("}")) {
        try {
          const obj = JSON.parse(clean);
          const candidates = [obj.token, obj.access_token, obj.accessToken, obj.jwt, obj.access, obj.authToken];
          for (const c of candidates) {
            if (typeof c === "string" && c.startsWith("eyJ")) {
              return c;
            }
          }
        } catch {
        }
      }
      return null;
    },
    _saveCapturedToken(token) {
      if (!token || !this.isTokenValid(token)) return;
      const switchInfo = this._detectAccountSwitch(token);
      if (switchInfo) {
        this._clearStaleAccountSession();
      }
      this._cachedToken = token;
      if (typeof window !== "undefined") {
        window.lastAuthToken = token;
      }
      try {
        localStorage.setItem("mentari_auth_token", token);
      } catch {
      }
      Storage.set({ mentari_auth_token: token });
      if (switchInfo && typeof window !== "undefined") {
        try {
          window.dispatchEvent(new CustomEvent("mentari-account-switched", { detail: switchInfo }));
        } catch {
        }
      }
    }
  };
  if (typeof window !== "undefined") {
    UnpamAuth.installLiveSniffer();
  }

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
  function getBrandSvgMarkup(size = 20) {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true">
    <path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5 0.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z"/>
  </svg>`;
  }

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

  // src/utils/settings-panel.js
  function getSettingsPanelCss() {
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
  function renderSettingsPanelHtml() {
    const modelOptions = ACTIVE_FREE_MODELS.map((m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.label)}</option>`).join("");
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
  function mountSettingsPanel(rootEl, { onOpenApiKey } = {}) {
    if (!rootEl) return null;
    const selModel = rootEl.querySelector("#mm-set-model");
    const selThinking = rootEl.querySelector("#mm-set-thinking");
    const selTheme = rootEl.querySelector("#mm-set-theme");
    const chkAutoFinish = rootEl.querySelector("#mm-set-auto-finish");
    const chkAutoFallback = rootEl.querySelector("#mm-set-auto-fallback");
    const inpProdi = rootEl.querySelector("#mm-set-prodi");
    const chkAutoUpdate = rootEl.querySelector("#mm-set-auto-update");
    const btnApiKey = rootEl.querySelector("#mm-set-btn-apikey");
    const apiKeySummary = rootEl.querySelector("#mm-set-apikey-summary");
    const btnStatusToggle = rootEl.querySelector("#mm-set-btn-model-status");
    const statusPanel = rootEl.querySelector("#mm-set-model-status-panel");
    const statusSummary = rootEl.querySelector("#mm-set-model-status-summary");
    const statusList = rootEl.querySelector("#mm-set-model-status-list");
    const btnCheckHealth = rootEl.querySelector("#mm-set-btn-check-health");
    const versionLabel = rootEl.querySelector("#mm-set-version-label");
    const btnCheckUpdate = rootEl.querySelector("#mm-set-btn-check-update");
    const updateBox = rootEl.querySelector("#mm-set-update-box");
    const renderThinking = (modelId, preferred = null) => {
      if (!selThinking) return "low";
      const supported = getSupportedThinkingLevels(modelId);
      const resolved = resolveThinkingLevelForModel(modelId, preferred);
      selThinking.innerHTML = supported.map((lvl) => `<option value="${escapeHtml(lvl)}">${escapeHtml(THINKING_LEVEL_META[lvl]?.label || lvl)}</option>`).join("");
      selThinking.value = resolved;
      return resolved;
    };
    const renderApiKeySummary = async () => {
      if (!apiKeySummary) return;
      const res = await Storage.sendMessage({ action: "getGeminiApiKeys" }, null);
      const count = Array.isArray(res?.keys) ? res.keys.length : 0;
      apiKeySummary.textContent = count > 0 ? `${count} API Key Gemini tersimpan di pool lokal (sinkron dengan Mentari).` : "Belum ada API Key Gemini tersimpan. Tambahkan untuk memakai Mode AI.";
    };
    const renderModelStatus = async () => {
      if (!statusList) return;
      const res = await Storage.sendMessage({ action: "getModelTelemetry" }, null);
      if (!res) return;
      const { models = ACTIVE_FREE_MODELS, activeModel = DEFAULT_FREE_MODEL, hasKey = false, telemetry } = res;
      const modelStats = telemetry?.models || {};
      const activeStats = modelStats[activeModel];
      if (statusSummary) {
        if (!hasKey) {
          statusSummary.textContent = "API Key belum dipasang: klik Atur API Key terlebih dulu";
        } else if (activeStats?.status === "daily_exhausted") {
          statusSummary.textContent = `Model aktif (${activeModel}) kena limit harian`;
        } else if (activeStats?.status === "rate_limited") {
          const secLeft = Math.max(1, Math.ceil((activeStats.cooldownUntil - Date.now()) / 1e3));
          statusSummary.textContent = `Model aktif cooldown ${secLeft} detik`;
        } else {
          const todayReqs = Object.values(modelStats).reduce((s, m) => s + (m.requestsToday || 0), 0);
          statusSummary.textContent = `${models.length} model Free Tier aktif, ${todayReqs} request lokal hari ini`;
        }
      }
      statusList.innerHTML = "";
      models.forEach((m) => {
        const st = modelStats[m.id] || {};
        const isActive = m.id === activeModel;
        const rpmNow = Array.isArray(st.recentTimestamps) ? st.recentTimestamps.length : 0;
        const reqToday = st.requestsToday || 0;
        const tokToday = st.tokensToday || 0;
        let badgeClass = "ready";
        let badgeText = "Siap";
        if (!hasKey) {
          badgeClass = "unconfigured";
          badgeText = "Butuh Key";
        } else if (st.status === "daily_exhausted") {
          badgeClass = "exhausted";
          badgeText = "Limit Harian";
        } else if (st.status === "rate_limited" && st.cooldownUntil > Date.now()) {
          const secLeft = Math.max(1, Math.ceil((st.cooldownUntil - Date.now()) / 1e3));
          badgeClass = "limited";
          badgeText = `Cooldown ${secLeft}s`;
        } else if (st.status === "unavailable") {
          badgeClass = "exhausted";
          badgeText = "404";
        } else if (st.status === "error") {
          badgeClass = "limited";
          badgeText = "Gangguan";
        }
        const row = document.createElement("div");
        row.className = `mm-set-model-row ${isActive ? "is-active" : ""}`;
        row.innerHTML = `
        <div>
          <div class="mm-set-model-name">${escapeHtml(m.name)}${isActive ? " (Aktif)" : ""}</div>
          <div class="mm-set-model-metrics">${reqToday} req hari ini, ${rpmNow} RPM, ${tokToday.toLocaleString("id-ID")} token</div>
        </div>
        <span class="mm-set-badge ${badgeClass}" title="${escapeHtml(st.lastError || "")}">${escapeHtml(badgeText)}</span>
      `;
        statusList.appendChild(row);
      });
    };
    const renderUpdateBox = (info) => {
      if (!updateBox) return;
      if (!info) {
        updateBox.classList.remove("has-update");
        updateBox.innerHTML = "<div>Status pembaruan belum diperiksa. Klik <b>Periksa Pembaruan</b> untuk mengecek rilis GitHub.</div>";
        return;
      }
      if (!info.success) {
        updateBox.classList.remove("has-update");
        updateBox.innerHTML = `<div>${escapeHtml(info.error || "Gagal memeriksa rilis terbaru.")}</div>`;
        return;
      }
      if (info.hasUpdate) {
        updateBox.classList.add("has-update");
        const dlHref = escapeHtml(info.zipDownloadUrl || info.releaseUrl);
        const dlLabel = info.zipFileName ? `Unduh ${escapeHtml(info.zipFileName)}` : "Buka Halaman Rilis";
        const notesHtml = info.releaseNotes ? `<div class="mm-set-update-notes">${escapeHtml(info.releaseNotes)}</div>` : "";
        updateBox.innerHTML = `
        <div><b>Versi baru tersedia: v${escapeHtml(info.latestVersion)}</b> (Terpasang: v${escapeHtml(info.currentVersion)})</div>
        ${notesHtml}
        <div class="mm-set-actions-row">
          <a class="mm-set-btn mm-set-primary" href="${dlHref}" target="_blank" rel="noopener noreferrer" download>${dlLabel}</a>
          <button class="mm-set-btn" id="mm-set-btn-open-ext" type="button">Buka chrome://extensions</button>
        </div>
      `;
        updateBox.querySelector("#mm-set-btn-open-ext")?.addEventListener("click", async () => {
          const res = await Storage.sendMessage({ action: "openExtensionsPage" }, null);
          if (!res?.success) {
            Toast.info("Buka chrome://extensions/ di tab baru untuk reload ekstensi.");
          }
        });
      } else {
        updateBox.classList.remove("has-update");
        const latestText = info.latestVersion ? `v${escapeHtml(info.latestVersion)}` : "terbaru";
        const line = info.isAheadOfRemote ? `Versi terpasang v${escapeHtml(info.currentVersion)} lebih baru dari rilis GitHub (${latestText}).` : `Versi terpasang v${escapeHtml(info.currentVersion)} sudah terbaru (${latestText}).`;
        updateBox.innerHTML = `
        <div>${line}</div>
        <div class="mm-set-actions-row">
          <a class="mm-set-btn" href="${escapeHtml(info.releaseUrl || "https://github.com/Abubkr12/Mentari-Unpam/releases")}" target="_blank" rel="noopener noreferrer">Lihat Rilis GitHub</a>
        </div>
      `;
      }
    };
    const syncFromStorage = async () => {
      const data = await Storage.get([
        "gemini_model",
        "gemini_thinking_level",
        "mentari_auto_finish_quiz",
        "gemini_auto_fallback",
        "mentari_student_prodi",
        "mentari_auto_check_update"
      ]);
      const resolvedModel = data.gemini_model && VALID_FREE_MODEL_IDS.includes(data.gemini_model) ? data.gemini_model : DEFAULT_FREE_MODEL;
      if (selModel) selModel.value = resolvedModel;
      renderThinking(resolvedModel, data.gemini_thinking_level);
      if (selTheme) selTheme.value = await ThemeHelper.getThemePreference();
      if (chkAutoFinish) chkAutoFinish.checked = Boolean(data.mentari_auto_finish_quiz);
      if (chkAutoFallback) chkAutoFallback.checked = data.gemini_auto_fallback === true;
      if (inpProdi) inpProdi.value = String(data.mentari_student_prodi || "");
      if (chkAutoUpdate) chkAutoUpdate.checked = data.mentari_auto_check_update !== false;
      if (versionLabel) {
        let ver = "2.3.0";
        try {
          if (Storage.isContextValid() && chrome.runtime?.getManifest) {
            ver = chrome.runtime.getManifest().version || ver;
          }
        } catch {
        }
        versionLabel.textContent = `Versi terpasang: v${ver}`;
      }
      await renderApiKeySummary();
      await renderModelStatus();
    };
    selModel?.addEventListener("change", () => {
      const chosen = selModel.value;
      if (!VALID_FREE_MODEL_IDS.includes(chosen)) return;
      const nextLevel = renderThinking(chosen, selThinking?.value);
      Storage.set({ gemini_model: chosen, gemini_thinking_level: nextLevel });
      Toast.success(`Model Gemini diubah ke ${chosen} (${THINKING_LEVEL_META[nextLevel]?.shortLabel || nextLevel}).`);
      renderModelStatus();
    });
    selThinking?.addEventListener("change", () => {
      const modelId = selModel?.value || DEFAULT_FREE_MODEL;
      const resolved = resolveThinkingLevelForModel(modelId, selThinking.value);
      Storage.set({ gemini_thinking_level: resolved });
      Toast.success(`Effort diubah ke ${THINKING_LEVEL_META[resolved]?.label || resolved}.`);
    });
    btnStatusToggle?.addEventListener("click", () => {
      const opening = !statusPanel?.classList.contains("open");
      statusPanel?.classList.toggle("open", opening);
      btnStatusToggle.setAttribute("aria-expanded", opening ? "true" : "false");
      if (opening) renderModelStatus();
    });
    btnCheckHealth?.addEventListener("click", async () => {
      btnCheckHealth.disabled = true;
      btnCheckHealth.textContent = "Memeriksa...";
      const res = await Storage.sendMessage(
        { action: "checkModelsHealth" },
        { success: false, error: "Context ekstensi perlu dimuat ulang. Refresh halaman lalu coba lagi." }
      );
      btnCheckHealth.disabled = false;
      btnCheckHealth.textContent = "Cek Koneksi API";
      if (res?.success) {
        Toast.success("Status koneksi model berhasil diperbarui.");
        renderModelStatus();
      } else {
        Toast.warning(res?.error || "Gagal memeriksa koneksi Google API.");
      }
    });
    btnApiKey?.addEventListener("click", () => {
      if (typeof onOpenApiKey === "function") {
        onOpenApiKey();
      } else {
        window.dispatchEvent(new CustomEvent("mentari-update-api-key"));
      }
    });
    selTheme?.addEventListener("change", async () => {
      const pref = selTheme.value;
      await ThemeHelper.setThemePreference(pref);
      const label = pref === "system" ? "Ikuti Sistem" : pref === "light" ? "Mode Terang" : "Mode Gelap";
      Toast.info(`Tema diubah ke: ${label}`);
    });
    chkAutoFinish?.addEventListener("change", () => {
      Storage.set({ mentari_auto_finish_quiz: chkAutoFinish.checked });
      Toast.info(`Otomatis selesai kuis: ${chkAutoFinish.checked ? "Aktif" : "Nonaktif"}`);
    });
    chkAutoFallback?.addEventListener("change", () => {
      Storage.set({ gemini_auto_fallback: chkAutoFallback.checked });
      Toast.info(`Fallback model cadangan: ${chkAutoFallback.checked ? "Aktif" : "Nonaktif"}`);
    });
    let prodiTimer = null;
    inpProdi?.addEventListener("input", () => {
      clearTimeout(prodiTimer);
      prodiTimer = setTimeout(() => {
        Storage.set({ mentari_student_prodi: inpProdi.value.trim() });
      }, 180);
    });
    chkAutoUpdate?.addEventListener("change", () => {
      Storage.set({ mentari_auto_check_update: chkAutoUpdate.checked });
      Toast.info(`Cek pembaruan otomatis: ${chkAutoUpdate.checked ? "Aktif" : "Nonaktif"}`);
    });
    btnCheckUpdate?.addEventListener("click", async () => {
      btnCheckUpdate.disabled = true;
      btnCheckUpdate.textContent = "Memeriksa...";
      const res = await Storage.sendMessage({ action: "checkExtensionUpdate", force: true }, null);
      btnCheckUpdate.disabled = false;
      btnCheckUpdate.textContent = "Periksa Pembaruan";
      if (!res) {
        Toast.warning("Gagal memeriksa pembaruan ekstensi.");
        return;
      }
      renderUpdateBox(res);
      if (!res.success) {
        Toast.warning(res.error || "Gagal menghubungi GitHub.");
      } else if (res.hasUpdate) {
        Toast.success(`Pembaruan v${res.latestVersion} tersedia.`);
      } else {
        Toast.info(`Ekstensi sudah terbaru (v${res.currentVersion}).`);
      }
    });
    Storage.onChanged((changes, area) => {
      if (area !== "local") return;
      if (changes.gemini_model || changes.gemini_thinking_level) {
        const nextModel = changes.gemini_model?.newValue && VALID_FREE_MODEL_IDS.includes(changes.gemini_model.newValue) ? changes.gemini_model.newValue : selModel?.value || DEFAULT_FREE_MODEL;
        if (selModel && selModel.value !== nextModel) selModel.value = nextModel;
        renderThinking(nextModel, changes.gemini_thinking_level?.newValue ?? selThinking?.value);
        renderModelStatus();
      }
      if (changes.mentari_theme && selTheme) {
        const raw = changes.mentari_theme.newValue;
        const pref = raw === "light" || raw === "dark" ? raw : "system";
        if (selTheme.value !== pref) selTheme.value = pref;
      }
      if (changes.mentari_auto_finish_quiz && chkAutoFinish) {
        chkAutoFinish.checked = Boolean(changes.mentari_auto_finish_quiz.newValue);
      }
      if (changes.gemini_auto_fallback && chkAutoFallback) {
        chkAutoFallback.checked = changes.gemini_auto_fallback.newValue === true;
      }
      if (changes.mentari_student_prodi && inpProdi) {
        const next = String(changes.mentari_student_prodi.newValue || "");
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

  // src/content/presensi.js
  var PresensiTracker = class {
    constructor() {
      this.host = null;
      this.shadow = null;
      this.dockHost = null;
      this.dockShadow = null;
      this.coursesData = [];
      this.mentariCache = null;
      this.studentPhotoUrl = null;
      this.activeHubTab = "presensi";
      this.jadwalLoaded = false;
      this.settingsController = null;
      this.currentTheme = ThemeHelper.detectSystemTheme();
      this._init();
    }
    async _init() {
      try {
        this.currentTheme = await ThemeHelper.getEffectiveTheme();
        ThemeHelper.watchTheme((newTheme) => {
          this.currentTheme = newTheme;
          this._applyTheme();
        });
      } catch {
      }
      UnpamAuth.installLiveSniffer();
      this._injectMainSniffer();
      window.addEventListener("mentari-presensi-popup", () => {
        this.openModal("presensi");
      });
      window.addEventListener("mentari-myunpam-settings", () => {
        this.openModal("settings");
      });
      await this._injectUnifiedDock();
      this._applyTheme();
      this._tryExtractStudentPhoto();
    }
    _getThemeIconMarkup() {
      if (this.currentTheme === "dark") {
        return '<svg width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
      }
      return '<svg width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
    _applyTheme() {
      const isLight = this.currentTheme === "light";
      if (this.dockShadow) {
        this.dockShadow.querySelector(".dock-container")?.classList.toggle("theme-light", isLight);
      }
      if (this.shadow) {
        this.shadow.querySelector(".overlay")?.classList.toggle("theme-light", isLight);
        this.shadow.querySelector(".modal")?.classList.toggle("theme-light", isLight);
        const themeBtn = this.shadow.getElementById("btn-hub-theme");
        if (themeBtn) {
          themeBtn.innerHTML = this._getThemeIconMarkup();
          const label = isLight ? "Ganti ke Mode Gelap" : "Ganti ke Mode Terang";
          themeBtn.setAttribute("aria-label", label);
          themeBtn.title = label;
        }
      }
    }
    _injectMainSniffer() {
      if (document.getElementById("mentari-main-sniffer")) return;
      try {
        const isDist = chrome.runtime.getURL("manifest.json").includes("/dist/") || !chrome.runtime.getManifest().content_scripts?.[0]?.js?.[0]?.startsWith("dist/");
        const s = document.createElement("script");
        s.id = "mentari-main-sniffer";
        s.src = chrome.runtime.getURL(isDist ? "content/main-sniffer.js" : "dist/content/main-sniffer.js");
        (document.head || document.documentElement).appendChild(s);
      } catch (e) {
      }
    }
    /**
     * Mengambil URL foto profil mahasiswa dari DOM MyUnpam (sidebar / nav / user card)
     */
    _tryExtractStudentPhoto(courseObj = {}) {
      const apiCandidate = courseObj.foto || courseObj.foto_url || courseObj.url_foto || courseObj.foto_mahasiswa || courseObj.avatar || courseObj.photo;
      if (apiCandidate && typeof apiCandidate === "string" && (apiCandidate.startsWith("http") || apiCandidate.startsWith("/"))) {
        this.studentPhotoUrl = apiCandidate;
        return apiCandidate;
      }
      if (this.studentPhotoUrl) return this.studentPhotoUrl;
      if (typeof document !== "undefined") {
        const sidebarImgs = document.querySelectorAll(".sidebar img, aside img, nav img, .user-panel img, .profile-user-img, img.rounded-circle, img.rounded-full");
        for (const img of sidebarImgs) {
          const src = img.currentSrc || img.src || "";
          if (!src) continue;
          const sLower = src.toLowerCase();
          if (sLower.includes("logo") || sLower.includes("icon") || sLower.includes(".svg") || sLower.includes("banner")) {
            continue;
          }
          if (img.naturalWidth >= 28 || img.getBoundingClientRect().width >= 28) {
            this.studentPhotoUrl = src;
            return src;
          }
        }
        const allImgs = document.querySelectorAll("img");
        for (const img of allImgs) {
          const src = img.currentSrc || img.src || "";
          const alt = (img.alt || "").toLowerCase();
          const sLower = src.toLowerCase();
          if (sLower.includes("logo") || sLower.includes("icon") || sLower.includes(".svg")) continue;
          if (sLower.includes("/storage/") || sLower.includes("/foto") || sLower.includes("/mahasiswa") || sLower.includes("/avatar") || sLower.includes("/upload") || sLower.includes("/profile") || alt.includes("foto") || alt.includes("profil") || alt.includes("mahasiswa")) {
            this.studentPhotoUrl = src;
            return src;
          }
        }
        const bgCandidates = document.querySelectorAll('.sidebar [style*="background-image"], aside [style*="background-image"], .user-panel [style*="background-image"]');
        for (const el of bgCandidates) {
          const bg = el.style.backgroundImage || "";
          const m = bg.match(/url\(["']?([^"']+)["']?\)/);
          if (m && m[1] && !m[1].includes("logo") && !m[1].includes(".svg")) {
            this.studentPhotoUrl = m[1];
            return m[1];
          }
        }
      }
      return null;
    }
    _clampDockPosition(left, top) {
      const rect = this.dockHost?.getBoundingClientRect() || { width: 320, height: 48 };
      const maxLeft = Math.max(12, window.innerWidth - rect.width - 12);
      const maxTop = Math.max(12, window.innerHeight - rect.height - 12);
      return {
        left: Math.max(12, Math.min(maxLeft, Math.round(left))),
        top: Math.max(12, Math.min(maxTop, Math.round(top)))
      };
    }
    _applyDockPosition(pos) {
      if (!this.dockHost) return;
      if (!pos || !Number.isFinite(pos.left) || !Number.isFinite(pos.top)) {
        this.dockHost.style.left = "20px";
        this.dockHost.style.bottom = "20px";
        this.dockHost.style.top = "auto";
        this.dockHost.style.right = "auto";
        return;
      }
      const clamped = this._clampDockPosition(pos.left, pos.top);
      this.dockHost.style.left = `${clamped.left}px`;
      this.dockHost.style.top = `${clamped.top}px`;
      this.dockHost.style.bottom = "auto";
      this.dockHost.style.right = "auto";
    }
    async _injectUnifiedDock() {
      if (document.getElementById("mentari-myunpam-dock-host")) return;
      document.getElementById("mentari-presensi-trigger-host")?.remove();
      document.getElementById("mentari-survey-btn-host")?.remove();
      const host = document.createElement("div");
      host.id = "mentari-myunpam-dock-host";
      host.style.position = "fixed";
      host.style.bottom = "20px";
      host.style.left = "20px";
      host.style.zIndex = "2147483640";
      this.dockHost = host;
      const shadow = host.attachShadow({ mode: "closed" });
      this.dockShadow = shadow;
      const style = document.createElement("style");
      style.textContent = `
      * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          transition-duration: 0.01ms !important;
        }
      }
      .dock-container {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px;
        background: #14161a;
        border: 1px solid #2e3440;
        border-radius: 12px;
        box-shadow: 0 10px 28px rgba(0, 0, 0, 0.4);
        user-select: none;
      }
      .dock-container.theme-light {
        background: #ffffff;
        border-color: #cbd5e1;
        box-shadow: 0 10px 26px rgba(15, 23, 42, 0.14);
      }
      .dock-grip {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 6px 6px 6px 7px;
        color: #f59e0b;
        cursor: grab;
        border-radius: 8px;
        touch-action: none;
      }
      .dock-grip:active {
        cursor: grabbing;
      }
      .dock-grip-dots {
        color: #a1aebf;
        display: inline-flex;
        align-items: center;
      }
      .dock-container.theme-light .dock-grip {
        color: #b45309;
      }
      .dock-container.theme-light .dock-grip-dots {
        color: #64748b;
      }
      .dock-divider {
        width: 1px;
        height: 20px;
        background: #2e3440;
      }
      .dock-container.theme-light .dock-divider {
        background: #e2e8f0;
      }
      .dock-btn {
        border: 1px solid #2e3440;
        background: #1c1f26;
        color: #f8fafc;
        padding: 7px 11px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        white-space: nowrap;
        transition: background-color 0.14s ease, border-color 0.14s ease;
      }
      .dock-btn:hover {
        background: #262b35;
        border-color: #64748b;
      }
      .dock-btn:active {
        background: #2e3440;
      }
      .dock-btn.dock-btn-survey {
        background: #1e3a8a;
        border-color: #1e3a8a;
        color: #ffffff;
      }
      .dock-btn.dock-btn-survey:hover {
        background: #1e40af;
        border-color: #1e40af;
      }
      .dock-btn.dock-btn-icon {
        padding: 7px 8px;
      }
      .dock-container.theme-light .dock-btn {
        background: #f8fafc;
        border-color: #cbd5e1;
        color: #0f172a;
      }
      .dock-container.theme-light .dock-btn:hover {
        background: #e2e8f0;
        border-color: #94a3b8;
      }
      .dock-container.theme-light .dock-btn.dock-btn-survey {
        background: #1e3a8a;
        border-color: #1e3a8a;
        color: #ffffff;
      }
      .dock-container.theme-light .dock-btn.dock-btn-survey:hover {
        background: #1e40af;
        border-color: #1e40af;
      }
      .dock-btn:focus-visible {
        outline: 2px solid #f59e0b;
        outline-offset: 2px;
      }
      .dock-container.theme-light .dock-btn:focus-visible {
        outline-color: #1e3a8a;
      }
      .dock-btn:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }
      @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      .spinning {
        animation: spin 0.8s linear infinite;
      }
    `;
      const container = document.createElement("div");
      container.className = `dock-container${this.currentTheme === "light" ? " theme-light" : ""}`;
      container.innerHTML = `
      <div class="dock-grip" id="dock-drag-handle" title="Tarik untuk memindahkan (klik ganda reset posisi)">
        <span class="dock-grip-dots" aria-hidden="true">
          <svg width="10" height="14" viewBox="0 0 10 14" fill="currentColor">
            <circle cx="2.5" cy="2.5" r="1.2"/>
            <circle cx="7.5" cy="2.5" r="1.2"/>
            <circle cx="2.5" cy="7" r="1.2"/>
            <circle cx="7.5" cy="7" r="1.2"/>
            <circle cx="2.5" cy="11.5" r="1.2"/>
            <circle cx="7.5" cy="11.5" r="1.2"/>
          </svg>
        </span>
        ${getBrandSvgMarkup(16)}
      </div>
      <div class="dock-divider"></div>
      <button class="dock-btn" id="btn-dock-presensi" type="button" title="Buka Rekap Kehadiran Kuliah">
        <svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        <span>Presensi</span>
      </button>
      <button class="dock-btn dock-btn-survey" id="btn-dock-survey" type="button" title="Buka Panel Kuesioner Penilaian Dosen KHS">
        <svg width="14" height="14" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
        </svg>
        <span>Kuesioner KHS</span>
      </button>
      <button class="dock-btn dock-btn-icon" id="btn-dock-settings" type="button" aria-label="Pengaturan Mentari Mod" title="Pengaturan (sinkron dengan Mentari)">
        <svg width="15" height="15" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="3"></circle>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
        </svg>
      </button>
    `;
      container.querySelector("#btn-dock-presensi")?.addEventListener("click", () => this.openModal("presensi"));
      container.querySelector("#btn-dock-survey")?.addEventListener("click", () => {
        window.dispatchEvent(new CustomEvent("mentari-survey-trigger"));
      });
      container.querySelector("#btn-dock-settings")?.addEventListener("click", () => this.openModal("settings"));
      const gripEl = container.querySelector("#dock-drag-handle");
      if (gripEl) {
        let dragging = false;
        let startX = 0;
        let startY = 0;
        let originLeft = 0;
        let originTop = 0;
        gripEl.addEventListener("pointerdown", (e) => {
          dragging = true;
          startX = e.clientX;
          startY = e.clientY;
          const rect = host.getBoundingClientRect();
          originLeft = rect.left;
          originTop = rect.top;
          host.style.left = `${originLeft}px`;
          host.style.top = `${originTop}px`;
          host.style.bottom = "auto";
          host.style.right = "auto";
          try {
            gripEl.setPointerCapture(e.pointerId);
          } catch {
          }
        });
        gripEl.addEventListener("pointermove", (e) => {
          if (!dragging) return;
          this._applyDockPosition({
            left: originLeft + (e.clientX - startX),
            top: originTop + (e.clientY - startY)
          });
        });
        const finishDrag = (e) => {
          if (!dragging) return;
          dragging = false;
          try {
            gripEl.releasePointerCapture(e.pointerId);
          } catch {
          }
          const rect = host.getBoundingClientRect();
          Storage.set({ myunpam_dock_pos: { left: Math.round(rect.left), top: Math.round(rect.top) } });
        };
        gripEl.addEventListener("pointerup", finishDrag);
        gripEl.addEventListener("pointercancel", finishDrag);
        gripEl.addEventListener("dblclick", () => {
          this._applyDockPosition(null);
          Storage.remove("myunpam_dock_pos");
        });
      }
      shadow.appendChild(style);
      shadow.appendChild(container);
      document.body.appendChild(host);
      const saved = await Storage.get("myunpam_dock_pos", { myunpam_dock_pos: null });
      if (saved?.myunpam_dock_pos) {
        this._applyDockPosition(saved.myunpam_dock_pos);
      }
      window.addEventListener("resize", () => {
        if (this.dockHost && this.dockHost.style.top && this.dockHost.style.top !== "auto") {
          const rect = this.dockHost.getBoundingClientRect();
          this._applyDockPosition({ left: rect.left, top: rect.top });
        }
      });
    }
    _switchHubTab(tabName) {
      const nextTab = tabName === "settings" ? "settings" : "presensi";
      this.activeHubTab = nextTab;
      if (!this.shadow) return;
      this.shadow.querySelectorAll("[data-hub-tab]").forEach((btn) => {
        const isMatch = btn.getAttribute("data-hub-tab") === nextTab;
        btn.classList.toggle("active", isMatch);
        btn.setAttribute("aria-selected", isMatch ? "true" : "false");
      });
      const presensiPane = this.shadow.getElementById("hub-pane-presensi");
      const settingsPane = this.shadow.getElementById("hub-pane-settings");
      const refreshBtn = this.shadow.getElementById("btn-refresh-presensi");
      presensiPane?.classList.toggle("hidden", nextTab !== "presensi");
      settingsPane?.classList.toggle("hidden", nextTab !== "settings");
      refreshBtn?.classList.toggle("hidden", nextTab !== "presensi");
      if (nextTab === "settings") {
        this.settingsController?.refresh();
      } else if (!this.jadwalLoaded) {
        this._loadJadwal();
      }
    }
    async openModal(initialTab = "presensi") {
      if (!this.host) {
        this._createModal();
      }
      this._applyTheme();
      this._switchHubTab(initialTab);
      const overlay = this.shadow.querySelector(".overlay");
      overlay?.classList.add("open");
      if (initialTab === "presensi" && !this.jadwalLoaded) {
        await this._loadJadwal();
      }
    }
    _createModal() {
      this.host = document.createElement("div");
      this.host.id = "mentari-presensi-modal-host";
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
      
      /* Scrollbar halus modern */
      ::-webkit-scrollbar {
        width: 6px;
        height: 6px;
      }
      ::-webkit-scrollbar-track {
        background: transparent;
      }
      ::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.15);
        border-radius: 4px;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: rgba(245, 158, 11, 0.45);
      }

      .overlay {
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.42);
        z-index: 2147483642;
        display: flex;
        align-items: center;
        justify-content: center;
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.16s ease, visibility 0.16s ease;
      }
      .overlay.theme-light {
        background: rgba(15, 23, 42, 0.24);
      }
      .overlay.open {
        opacity: 1;
        visibility: visible;
      }
      .modal {
        width: 860px;
        max-width: 95vw;
        height: 700px;
        max-height: 90vh;
        background: #14161a;
        border: 1px solid #2e3440;
        border-radius: 12px;
        box-shadow: 0 22px 54px rgba(0, 0, 0, 0.5);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        color: #f8fafc;
        position: relative;
      }
      .header {
        padding: 14px 20px;
        background: #1c1f26;
        border-bottom: 1px solid #2e3440;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        cursor: grab;
        user-select: none;
        touch-action: none;
      }
      .header:active { cursor: grabbing; }
      .title-group {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .title-icon-box {
        width: 30px;
        height: 30px;
        border-radius: 8px;
        background: #14161a;
        border: 1px solid #2e3440;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #f59e0b;
      }
      .title-text {
        font-size: 15px;
        font-weight: 700;
        color: #f8fafc;
      }
      .header-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        cursor: default;
      }
      .btn-refresh {
        background: #14161a;
        border: 1px solid #3c4454;
        color: #f8fafc;
        padding: 6px 11px;
        border-radius: 8px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .btn-refresh:hover {
        background: #262b35;
        border-color: #64748b;
      }
      .icon-action-btn,
      .close-btn {
        background: transparent;
        border: 1px solid transparent;
        color: #a1aebf;
        cursor: pointer;
        width: 32px;
        height: 32px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
      }
      .icon-action-btn:hover,
      .close-btn:hover {
        color: #f8fafc;
        background: #262b35;
        border-color: #3c4454;
      }
      .hub-tabs {
        display: flex;
        gap: 6px;
        padding: 8px 20px;
        background: #14161a;
        border-bottom: 1px solid #2e3440;
      }
      .hub-tab-btn {
        background: transparent;
        border: 1px solid transparent;
        color: #a1aebf;
        padding: 7px 14px;
        border-radius: 8px;
        font-size: 12.5px;
        font-weight: 600;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 7px;
      }
      .hub-tab-btn:hover {
        background: #1c1f26;
        color: #f8fafc;
      }
      .hub-tab-btn.active {
        background: #1e3a8a;
        border-color: #1e3a8a;
        color: #ffffff;
      }
      .hub-pane {
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        overflow: hidden;
      }
      .hub-pane-scroll {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        padding: 16px 20px;
      }
      .hidden {
        display: none !important;
      }
      button:focus-visible,
      select:focus-visible,
      input:focus-visible,
      a:focus-visible {
        outline: 2px solid #f59e0b;
        outline-offset: 2px;
      }
      .modal.theme-light button:focus-visible,
      .modal.theme-light select:focus-visible,
      .modal.theme-light input:focus-visible,
      .modal.theme-light a:focus-visible {
        outline-color: #1e3a8a;
      }

      /* Hero Profile & Dual Attendance Metrics */
      .profile-hero {
        padding: 18px 22px;
        background: rgba(15, 23, 42, 0.6);
        border-bottom: 1px solid rgba(255, 255, 255, 0.07);
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .profile-top-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        flex-wrap: wrap;
      }
      .profile-student {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .student-avatar {
        width: 52px;
        height: 52px;
        border-radius: 50%;
        background: #1c1f26;
        border: 2px solid #f59e0b;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #f59e0b;
        flex-shrink: 0;
        overflow: hidden;
        position: relative;
      }
      .student-avatar-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 50%;
      }
      .student-info {
        flex: 1;
        min-width: 0;
      }
      .student-name {
        font-size: 16px;
        font-weight: 800;
        color: #ffffff;
        line-height: 1.35;
        margin-bottom: 6px;
        word-break: break-word;
      }
      .student-meta-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        align-items: center;
      }
      .meta-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 3px 8px;
        border-radius: 6px;
        font-size: 11px;
        font-weight: 500;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.08);
        color: #cbd5e1;
      }
      .meta-pill b {
        color: #fff;
        font-weight: 700;
      }

      /* Dual Attendance Metrics Grid */
      .attendance-dual-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      @media (max-width: 680px) {
        .attendance-dual-grid {
          grid-template-columns: 1fr;
        }
      }
      .att-box {
        background: rgba(255, 255, 255, 0.035);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 12px;
        padding: 12px 16px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .att-box.primary {
        border-color: rgba(16, 185, 129, 0.4);
        background: #182320;
      }
      .att-box.secondary {
        border-color: rgba(245, 158, 11, 0.35);
        background: #1f1c18;
      }
      .att-box-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 6px;
      }
      .att-box-title {
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.6px;
        color: #94a3b8;
      }
      .att-badge-tag {
        font-size: 9px;
        font-weight: 800;
        padding: 2px 6px;
        border-radius: 4px;
        text-transform: uppercase;
      }
      .tag-active {
        background: rgba(16, 185, 129, 0.2);
        color: #34d399;
        border: 1px solid rgba(16, 185, 129, 0.4);
      }
      .tag-target {
        background: rgba(245, 158, 11, 0.2);
        color: #fbbf24;
        border: 1px solid rgba(245, 158, 11, 0.4);
      }

      .att-metric-row {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        margin-bottom: 6px;
      }
      .att-percentage {
        font-size: 24px;
        font-weight: 900;
        line-height: 1;
      }
      .att-percentage.safe { color: #34d399; }
      .att-percentage.warn { color: #fbbf24; }
      .att-percentage.danger { color: #f87171; }
      .att-percentage.neutral { color: #94a3b8; }
      .att-counts {
        font-size: 11px;
        color: #94a3b8;
      }
      .att-counts b {
        color: #fff;
      }
      
      .att-status-line {
        font-size: 11px;
        font-weight: 700;
        margin-bottom: 8px;
      }
      .att-status-line.safe { color: #34d399; }
      .att-status-line.warn { color: #fbbf24; }
      .att-status-line.danger { color: #f87171; }
      .att-status-line.neutral { color: #94a3b8; }

      /* Progress Track */
      .att-progress-track {
        height: 7px;
        background: #2e3440;
        border-radius: 4px;
        position: relative;
        overflow: hidden;
      }
      .att-progress-fill {
        height: 100%;
        border-radius: 4px;
        transition: width 0.35s ease;
      }
      .att-progress-fill.safe {
        background: #10b981;
      }
      .att-progress-fill.warn {
        background: #f59e0b;
      }
      .att-progress-fill.danger {
        background: #ef4444;
      }
      .att-progress-fill.semester {
        background: #3b82f6;
      }

      /* Pinned 75% UAS Marker */
      .att-track-wrapper {
        position: relative;
        padding-top: 14px;
      }
      .uas-marker {
        position: absolute;
        left: 75%;
        top: 0;
        bottom: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        pointer-events: none;
      }
      .uas-marker-tag {
        position: absolute;
        top: 0;
        transform: translateX(-50%);
        font-size: 8px;
        font-weight: 800;
        color: #fbbf24;
        background: rgba(245, 158, 11, 0.25);
        border: 1px solid rgba(245, 158, 11, 0.4);
        padding: 0 4px;
        border-radius: 3px;
        white-space: nowrap;
      }
      .uas-marker-line {
        position: absolute;
        top: 14px;
        bottom: 0;
        width: 2px;
        background: #f59e0b;
      }
      .att-note-sub {
        font-size: 10px;
        color: #64748b;
        margin-top: 6px;
      }

      /* Content Area */
      .content {
        padding: 18px 22px;
        overflow-y: auto;
        flex: 1;
        min-height: 0; /* CRITICAL: Mencegah overflow layout bug pada nested flex */
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      
      /* Course Card - Anti Flex-Shrink Bug */
      .course-card {
        flex-shrink: 0 !important; /* CRITICAL FIX: Mencegah card lain menciut gepeng saat accordion dibuka */
        width: 100%;
        background: rgba(255, 255, 255, 0.025);
        border: 1px solid rgba(255, 255, 255, 0.07);
        border-radius: 12px;
        overflow: hidden;
        transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .course-card:hover {
        border-color: rgba(212, 175, 55, 0.35);
        background: rgba(255, 255, 255, 0.04);
      }
      .course-card.is-open {
        border-color: rgba(99, 102, 241, 0.5);
        background: rgba(255, 255, 255, 0.045);
        box-shadow: 0 6px 24px rgba(0, 0, 0, 0.35);
      }
      .course-header {
        padding: 14px 18px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: pointer;
        user-select: none;
        gap: 12px;
      }
      .course-title-group {
        display: flex;
        flex-direction: column;
        gap: 6px;
        flex: 1;
        min-width: 0;
      }
      .course-name {
        font-size: 14px;
        font-weight: 700;
        color: #f8fafc;
        line-height: 1.4;
      }
      .course-stats-badges {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        line-height: 1.4;
      }
      .stat-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 7px;
        border-radius: 6px;
        font-size: 11px;
        font-weight: 500;
        line-height: 1.35;
      }
      .stat-pill b { font-weight: 700; }
      .stat-pill.sks { background: rgba(148, 163, 184, 0.12); color: #cbd5e1; border: 1px solid rgba(148, 163, 184, 0.2); }
      .stat-pill.hadir { background: rgba(16, 185, 129, 0.12); color: #34d399; border: 1px solid rgba(16, 185, 129, 0.25); }
      .stat-pill.alpa { background: rgba(239, 68, 68, 0.12); color: #f87171; border: 1px solid rgba(239, 68, 68, 0.25); }
      .stat-pill.berjalan { background: rgba(245, 158, 11, 0.12); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.25); }
      .stat-pill.total { background: rgba(99, 102, 241, 0.12); color: #a5b4fc; border: 1px solid rgba(99, 102, 241, 0.25); }

      .course-header-right {
        display: flex;
        align-items: center;
        gap: 12px;
        flex-shrink: 0;
      }
      .badge-rate {
        font-size: 12px;
        font-weight: 800;
        padding: 4px 10px;
        border-radius: 8px;
        white-space: nowrap;
      }
      .badge-rate-high {
        background: rgba(16, 185, 129, 0.15);
        color: #34d399;
        border: 1px solid rgba(16, 185, 129, 0.3);
      }
      .badge-rate-mid {
        background: rgba(245, 158, 11, 0.15);
        color: #fbbf24;
        border: 1px solid rgba(245, 158, 11, 0.3);
      }
      .badge-rate-low {
        background: rgba(239, 68, 68, 0.15);
        color: #f87171;
        border: 1px solid rgba(239, 68, 68, 0.3);
      }
      .badge-rate-neutral {
        background: rgba(100, 116, 139, 0.15);
        color: #94a3b8;
        border: 1px solid rgba(100, 116, 139, 0.3);
      }
      .chevron-icon {
        color: #94a3b8;
        transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
      }

      /* Meeting Details Grid */
      .meeting-details {
        padding: 14px 18px 18px;
        display: none;
        border-top: 1px solid rgba(255, 255, 255, 0.06);
        background: rgba(0, 0, 0, 0.2);
        animation: fadeIn 0.2s ease;
      }
      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(-4px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .meeting-details.open {
        display: block;
      }
      .meeting-grid-title {
        font-size: 11px;
        font-weight: 700;
        color: #94a3b8;
        margin-bottom: 10px;
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .meeting-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
        gap: 8px;
      }
      .meeting-pill {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 8px 10px;
        border-radius: 8px;
        font-size: 11px;
        font-weight: 600;
        background: rgba(255, 255, 255, 0.02);
        border: 1px solid rgba(255, 255, 255, 0.06);
      }
      .meeting-pill.hadir {
        background: rgba(16, 185, 129, 0.1);
        border-color: rgba(16, 185, 129, 0.28);
        color: #34d399;
      }
      .meeting-pill.alpa {
        background: rgba(239, 68, 68, 0.1);
        border-color: rgba(239, 68, 68, 0.28);
        color: #f87171;
      }
      .meeting-pill.pending {
        background: rgba(100, 116, 139, 0.08);
        border-color: rgba(100, 116, 139, 0.2);
        color: #64748b;
      }
      .pill-status-text {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-weight: 700;
      }

      /* Loader & Empty states */
      .loader-container {
        text-align: center;
        padding: 50px 20px;
        color: #94a3b8;
        font-size: 13px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 12px;
      }
      .loader-spinner {
        width: 32px;
        height: 32px;
        border: 3px solid rgba(212, 175, 55, 0.2);
        border-top-color: #f59e0b;
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }
      .btn-scan {
        background: #1e3a8a;
        color: #ffffff;
        border: 1px solid #1e3a8a;
        padding: 8px 16px;
        border-radius: 8px;
        font-weight: 700;
        font-size: 12px;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        margin-top: 8px;
      }
      .btn-scan:hover {
        background: #1e40af;
        border-color: #1e40af;
      }

      /* \u2500\u2500\u2500 Light Theme Overrides \u2500\u2500\u2500 */
      .modal.theme-light {
        background: #ffffff;
        border-color: #e2e8f0;
        box-shadow: 0 24px 56px rgba(15, 23, 42, 0.16);
        color: #0f172a;
      }
      .modal.theme-light ::-webkit-scrollbar-thumb { background: #cbd5e1; }
      .modal.theme-light ::-webkit-scrollbar-thumb:hover { background: #94a3b8; }
      .modal.theme-light .header {
        background: #f8fafc;
        border-bottom-color: #e2e8f0;
      }
      .modal.theme-light .title-icon-box {
        background: #fffbeb;
        border-color: #fde68a;
        color: #b45309;
      }
      .modal.theme-light .title-text { color: #0f172a; }
      .modal.theme-light .hub-tabs {
        background: #ffffff;
        border-bottom-color: #e2e8f0;
      }
      .modal.theme-light .hub-tab-btn {
        color: #475569;
      }
      .modal.theme-light .hub-tab-btn:hover {
        background: #f1f5f9;
        color: #0f172a;
      }
      .modal.theme-light .hub-tab-btn.active {
        background: #1e3a8a;
        border-color: #1e3a8a;
        color: #ffffff;
      }
      .modal.theme-light .icon-action-btn,
      .modal.theme-light .close-btn { color: #475569; }
      .modal.theme-light .icon-action-btn:hover,
      .modal.theme-light .close-btn:hover {
        color: #0f172a;
        background: #e2e8f0;
        border-color: #cbd5e1;
      }
      .modal.theme-light .btn-refresh {
        background: #ffffff;
        border-color: #cbd5e1;
        color: #0f172a;
      }
      .modal.theme-light .btn-refresh:hover {
        background: #f1f5f9;
        border-color: #1e3a8a;
      }
      .modal.theme-light .profile-hero {
        background: #f8fafc;
        border-bottom-color: #e2e8f0;
      }
      .modal.theme-light .student-name { color: #0f172a; }
      .modal.theme-light .meta-pill {
        background: #ffffff;
        border-color: #e2e8f0;
        color: #475569;
      }
      .modal.theme-light .meta-pill b { color: #0f172a; }
      .modal.theme-light .att-box {
        background: #ffffff;
        border-color: #e2e8f0;
      }
      .modal.theme-light .att-box.primary {
        border-color: #a7f3d0;
        background: #f0fdf4;
      }
      .modal.theme-light .att-box.secondary {
        border-color: #bfdbfe;
        background: #eff6ff;
      }
      .modal.theme-light .att-box-title,
      .modal.theme-light .att-counts,
      .modal.theme-light .att-note-sub { color: #64748b; }
      .modal.theme-light .att-counts b { color: #0f172a; }
      .modal.theme-light .att-progress-track { background: #e2e8f0; }
      .modal.theme-light .course-card {
        background: #ffffff;
        border-color: #e2e8f0;
      }
      .modal.theme-light .course-card:hover {
        border-color: #93c5fd;
        background: #f8fafc;
      }
      .modal.theme-light .course-card.is-open {
        border-color: #1e3a8a;
        background: #ffffff;
        box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
      }
      .modal.theme-light .course-name { color: #0f172a; }
      .modal.theme-light .stat-pill.sks { background: #f1f5f9; color: #475569; border-color: #cbd5e1; }
      .modal.theme-light .stat-pill.hadir { background: #ecfdf5; color: #059669; border-color: #a7f3d0; }
      .modal.theme-light .stat-pill.alpa { background: #fef2f2; color: #dc2626; border-color: #fecaca; }
      .modal.theme-light .stat-pill.berjalan { background: #fffbeb; color: #b45309; border-color: #fde68a; }
      .modal.theme-light .stat-pill.total { background: #eff6ff; color: #1e3a8a; border-color: #bfdbfe; }
      .modal.theme-light .meeting-details {
        border-top-color: #e2e8f0;
        background: #f8fafc;
      }
      .modal.theme-light .meeting-pill {
        background: #ffffff;
        border-color: #e2e8f0;
      }
      .modal.theme-light .meeting-pill.hadir { background: #ecfdf5; border-color: #a7f3d0; color: #059669; }
      .modal.theme-light .meeting-pill.alpa { background: #fef2f2; border-color: #fecaca; color: #dc2626; }
      .modal.theme-light .meeting-pill.pending { background: #f1f5f9; border-color: #cbd5e1; color: #64748b; }
      .modal.theme-light .btn-scan {
        background: #1e3a8a;
        color: #ffffff;
      }
      .modal.theme-light .btn-scan:hover { background: #1e40af; }
      ${getSettingsPanelCss()}
    `;
      const overlay = document.createElement("div");
      overlay.className = "overlay";
      overlay.innerHTML = `
      <div class="modal" id="presensi-modal-dialog" role="dialog" aria-modal="true" aria-label="My UNPAM Hub">
        <div class="header" id="presensi-modal-header">
          <div class="title-group">
            <div class="title-icon-box">${getBrandSvgMarkup(16)}</div>
            <div class="title-text">My UNPAM Hub</div>
          </div>
          <div class="header-actions">
            <button class="btn-refresh" id="btn-refresh-presensi" type="button">
              <svg id="refresh-icon" width="13" height="13" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="23 4 23 10 17 10"></polyline>
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
              </svg>
              Muat Ulang
            </button>
            <button class="icon-action-btn" id="btn-hub-theme" type="button" aria-label="Ganti tema" title="Ganti tema">
              ${this._getThemeIconMarkup()}
            </button>
            <button class="close-btn" id="btn-close" type="button" aria-label="Tutup modal" title="Tutup">
              <svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
        <div class="hub-tabs" role="tablist">
          <button class="hub-tab-btn active" type="button" role="tab" aria-selected="true" data-hub-tab="presensi">Rekap Presensi</button>
          <button class="hub-tab-btn" type="button" role="tab" aria-selected="false" data-hub-tab="settings">Pengaturan</button>
        </div>
        <div class="hub-pane" id="hub-pane-presensi" role="tabpanel">
          <div id="presensi-info-bar"></div>
          <div class="content" id="presensi-list">
            <div class="loader-container">
              <div class="loader-spinner"></div>
              <div>Memuat data jadwal dan presensi dari server My UNPAM...</div>
            </div>
          </div>
        </div>
        <div class="hub-pane hidden" id="hub-pane-settings" role="tabpanel">
          <div class="hub-pane-scroll" id="hub-settings-scroll">
            ${renderSettingsPanelHtml()}
          </div>
        </div>
      </div>
    `;
      this.shadow.appendChild(style);
      this.shadow.appendChild(overlay);
      document.body.appendChild(this.host);
      ["keydown", "keypress", "keyup", "input", "mousedown", "pointerdown"].forEach((evt) => {
        this.host.addEventListener(evt, (e) => e.stopPropagation(), false);
      });
      const close = () => {
        overlay.classList.remove("open");
        const dlg = this.shadow.getElementById("presensi-modal-dialog");
        if (dlg && !dlg.style.left) {
          dlg.style.transform = "";
        }
      };
      this.host.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && overlay.classList.contains("open")) {
          close();
        }
      });
      this.shadow.getElementById("btn-close")?.addEventListener("click", close);
      this.shadow.getElementById("btn-hub-theme")?.addEventListener("click", async () => {
        const next = this.currentTheme === "dark" ? "light" : "dark";
        await ThemeHelper.setThemePreference(next);
        Toast.info(`Tema diubah ke: ${next === "light" ? "Mode Terang" : "Mode Gelap"}`);
      });
      this.shadow.querySelectorAll("[data-hub-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this._switchHubTab(btn.getAttribute("data-hub-tab"));
        });
      });
      const refreshBtn = this.shadow.getElementById("btn-refresh-presensi");
      const refreshIcon = this.shadow.getElementById("refresh-icon");
      refreshBtn?.addEventListener("click", async () => {
        refreshIcon?.classList.add("spinning");
        UnpamAuth._cachedToken = null;
        await this._loadJadwal();
        refreshIcon?.classList.remove("spinning");
      });
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) close();
      });
      const settingsRoot = this.shadow.getElementById("hub-settings-scroll");
      this.settingsController = mountSettingsPanel(settingsRoot, {
        onOpenApiKey: () => {
          close();
          window.dispatchEvent(new CustomEvent("mentari-update-api-key"));
        }
      });
      const modalEl = this.shadow.getElementById("presensi-modal-dialog");
      const headerEl = this.shadow.getElementById("presensi-modal-header");
      this._makeDraggable(modalEl, headerEl);
    }
    _makeDraggable(modalEl, handleEl) {
      if (!modalEl || !handleEl) return;
      let isDragging = false;
      let startX = 0;
      let startY = 0;
      let initialLeft = 0;
      let initialTop = 0;
      handleEl.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button, a, input, select, textarea")) return;
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        const rect = modalEl.getBoundingClientRect();
        initialLeft = rect.left;
        initialTop = rect.top;
        modalEl.style.position = "fixed";
        modalEl.style.left = `${initialLeft}px`;
        modalEl.style.top = `${initialTop}px`;
        modalEl.style.margin = "0";
        modalEl.style.transform = "none";
        handleEl.style.cursor = "grabbing";
        try {
          handleEl.setPointerCapture(e.pointerId);
        } catch {
        }
      });
      handleEl.addEventListener("pointermove", (ev) => {
        if (!isDragging) return;
        const maxLeft = Math.max(12, window.innerWidth - modalEl.offsetWidth - 12);
        const maxTop = Math.max(12, window.innerHeight - modalEl.offsetHeight - 12);
        const newLeft = Math.max(12, Math.min(maxLeft, initialLeft + (ev.clientX - startX)));
        const newTop = Math.max(12, Math.min(maxTop, initialTop + (ev.clientY - startY)));
        modalEl.style.left = `${newLeft}px`;
        modalEl.style.top = `${newTop}px`;
      });
      const stopDrag = (ev) => {
        if (!isDragging) return;
        isDragging = false;
        handleEl.style.cursor = "grab";
        try {
          handleEl.releasePointerCapture(ev.pointerId);
        } catch {
        }
      };
      handleEl.addEventListener("pointerup", stopDrag);
      handleEl.addEventListener("pointercancel", stopDrag);
    }
    async _loadJadwal() {
      const listEl = this.shadow.getElementById("presensi-list");
      const infoBarEl = this.shadow.getElementById("presensi-info-bar");
      listEl.innerHTML = `
      <div class="loader-container">
        <div class="loader-spinner"></div>
        <div>Menghubungkan ke API MyUnpam...</div>
      </div>
    `;
      infoBarEl.innerHTML = "";
      try {
        let options = await UnpamAuth.getFetchOptions();
        if (!options.headers["Authorization"]) {
          window.dispatchEvent(new CustomEvent("mentari-request-token-sync"));
          await new Promise((r) => setTimeout(r, 600));
          options = await UnpamAuth.getFetchOptions();
        }
        if (!options.headers["Authorization"]) {
          listEl.innerHTML = `
          <div class="loader-container" style="color:#fbbf24;">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <div style="font-weight:700; font-size:15px; color:#fff;">Sesi Login Belum Terdeteksi</div>
            <div style="font-size:12px; color:#94a3b8; max-width:440px; line-height:1.5;">
              Silakan klik menu perkuliahan/presensi di halaman MyUnpam atau refresh tab agar ekstensi dapat menyadap token aktif kamu secara otomatis.
            </div>
            <button class="btn-scan" id="btn-rescan-token">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="23 4 23 10 17 10"></polyline>
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
              </svg>
              Pindai Sesi Sekarang
            </button>
          </div>
        `;
          this.shadow.getElementById("btn-rescan-token")?.addEventListener("click", () => {
            UnpamAuth._cachedToken = null;
            this._loadJadwal();
          });
          return;
        }
        try {
          const token = await UnpamAuth.getAuthToken();
          const userId = UnpamAuth.getUserIdentifier(token);
          const stored = await Storage.get([`mentari_cached_data_${userId}`, "mentari_cached_courses", "mentari_cached_forums"]);
          this.mentariCache = stored[`mentari_cached_data_${userId}`] || {};
        } catch (e) {
          this.mentariCache = {};
        }
        const res = await fetch("https://my.unpam.ac.id/api/presensi/mahasiswa/jadwal-kuliah", {
          method: "GET",
          headers: options.headers,
          credentials: "include"
        });
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}: Gagal mengambil jadwal presensi.`);
        }
        const data = await res.json();
        const rawCourses = Array.isArray(data) ? data : data.data || [];
        if (rawCourses.length === 0) {
          listEl.innerHTML = `
          <div class="loader-container">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="8" y1="12" x2="16" y2="12"></line>
            </svg>
            <div style="color:#cbd5e1; font-weight:600;">Tidak ada jadwal kuliah aktif ditemukan pada semester ini.</div>
          </div>
        `;
          return;
        }
        listEl.innerHTML = `
        <div class="loader-container">
          <div class="loader-spinner"></div>
          <div>Memuat rincian kehadiran tiap pertemuan...</div>
        </div>
      `;
        this._tryExtractStudentPhoto(rawCourses[0] || {});
        const enrichedCourses = await Promise.all(rawCourses.map(async (c) => {
          const idKelas = c.id_kelas || c.id;
          const idMataKuliah = c.id_mata_kuliah || c.id_mk;
          let pertemuan = [];
          if (idKelas && idMataKuliah) {
            try {
              const pRes = await fetch(`https://my.unpam.ac.id/api/presensi/mahasiswa/jadwal-pertemuan/${idKelas}/${idMataKuliah}`, {
                method: "GET",
                headers: options.headers,
                credentials: "include"
              });
              if (pRes.ok) {
                const pData = await pRes.json();
                pertemuan = Array.isArray(pData) ? pData : pData.data || [];
              }
            } catch (err) {
              console.log(`[Presensi] Info fetch pertemuan ${c.nama_mata_kuliah}:`, err.message);
            }
          }
          return {
            ...c,
            pertemuan
          };
        }));
        this.coursesData = enrichedCourses;
        this.jadwalLoaded = true;
        this._renderPresensiDashboard(enrichedCourses);
      } catch (e) {
        listEl.innerHTML = `
        <div class="loader-container" style="color:#f87171;">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="8" x2="12" y2="12"></line>
            <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <div style="font-weight:700;">Terjadi Kesalahan: ${e.message}</div>
        </div>
      `;
        Toast.error("Gagal mengambil data presensi: " + e.message);
      }
    }
    _renderPresensiDashboard(courses) {
      const listEl = this.shadow.getElementById("presensi-list");
      const infoBarEl = this.shadow.getElementById("presensi-info-bar");
      const first = courses[0] || {};
      const nim = first.nim || "-";
      const namaMhs = first.nama_mahasiswa || "-";
      const semester = first.nama_semester_registrasi || first.semester || "-";
      const photoUrl = this.studentPhotoUrl || this._tryExtractStudentPhoto(first);
      const totalSks = courses.reduce((acc, c) => acc + (Number(c.sks) || 0), 0);
      let totalSesiAktifSemua = 0;
      let totalHadirSemua = 0;
      let totalAlpaSemua = 0;
      let totalIzinSemua = 0;
      let totalPertemuanSemester = 0;
      courses.forEach((c) => {
        const meetings = c.pertemuan || [];
        totalPertemuanSemester += meetings.length;
        meetings.forEach((m) => {
          const s = (m.presensi_status || m.status || "").toLowerCase().trim();
          const isHadir = s === "hadir" || s === "h";
          const isAlpa = s === "alpa" || s === "tidak hadir" || s === "a" || s === "mangkir";
          const isIzinSakit = s === "izin" || s === "sakit" || s === "i" || s === "s";
          if (isHadir) {
            totalHadirSemua++;
            totalSesiAktifSemua++;
          } else if (isAlpa) {
            totalAlpaSemua++;
            totalSesiAktifSemua++;
          } else if (isIzinSakit) {
            totalIzinSemua++;
            totalSesiAktifSemua++;
          }
        });
      });
      const totalPersentaseBerjalan = totalSesiAktifSemua > 0 ? (totalHadirSemua / totalSesiAktifSemua * 100).toFixed(1) : "100.0";
      const numPctBerjalan = Number(totalPersentaseBerjalan);
      let uasStatusClass = "safe";
      let uasStatusText = "Syarat UAS terpenuhi";
      if (numPctBerjalan >= 75) {
        uasStatusClass = "safe";
        uasStatusText = "Syarat UAS terpenuhi (>=75%)";
      } else if (numPctBerjalan >= 70) {
        uasStatusClass = "warn";
        uasStatusText = "Waspada batas UAS (70-74%)";
      } else {
        uasStatusClass = "danger";
        uasStatusText = "Di bawah batas UAS (<75%)";
      }
      const totalPersentaseSemester = totalPertemuanSemester > 0 ? (totalHadirSemua / totalPertemuanSemester * 100).toFixed(1) : "0.0";
      const targetUasSessions = Math.ceil(totalPertemuanSemester * 0.75);
      infoBarEl.innerHTML = `
      <div class="profile-hero">
        <div class="profile-top-row">
          <div class="profile-student">
            <div class="student-avatar ${photoUrl ? "has-photo" : ""}">
              ${photoUrl ? `
                <img src="${photoUrl}" alt="${namaMhs}" class="student-avatar-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                <div class="student-avatar-fallback" style="display:none; width:100%; height:100%; align-items:center; justify-content:center;">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </div>
              ` : `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              `}
            </div>
            <div class="student-info">
              <div class="student-name" title="${namaMhs}">${namaMhs}</div>
              <div class="student-meta-row">
                <span class="meta-pill">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="7" y1="9" x2="17" y2="9"></line>
                    <line x1="7" y1="13" x2="13" y2="13"></line>
                  </svg>
                  NIM: <b>${nim}</b>
                </span>
                <span class="meta-pill">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                  </svg>
                  <b>${semester}</b>
                </span>
                <span class="meta-pill">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                  </svg>
                  <b>${courses.length} MK</b> (${totalSks} SKS)
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="attendance-dual-grid">
          <!-- Card 1: Kehadiran Berjalan (Acuan Utama Mahasiswa) -->
          <div class="att-box primary">
            <div class="att-box-header">
              <span class="att-box-title">KEHADIRAN BERJALAN</span>
              <span class="att-badge-tag tag-active">Acuan Utama</span>
            </div>
            <div class="att-metric-row">
              <div class="att-percentage ${uasStatusClass}">${totalPersentaseBerjalan}%</div>
              <div class="att-counts"><b>${totalHadirSemua}</b> / ${totalSesiAktifSemua} Sesi Terlaksana</div>
            </div>
            <div class="att-status-line ${uasStatusClass}">
              ${uasStatusText} (Mangkir: ${totalAlpaSemua})
            </div>
            <div class="att-progress-track">
              <div class="att-progress-fill ${uasStatusClass}" style="width: ${Math.min(100, Math.max(0, numPctBerjalan))}%;"></div>
            </div>
            <div class="att-note-sub">Dihitung murni dari sesi yang sudah dibuka/berjalan di Mentari.</div>
          </div>

          <!-- Card 2: Progres Semester Penuh (Target Akhir) -->
          <div class="att-box secondary">
            <div class="att-box-header">
              <span class="att-box-title">PROGRES SEMESTER</span>
              <span class="att-badge-tag tag-target">Target Penuh</span>
            </div>
            <div class="att-metric-row">
              <div class="att-percentage" style="color:#cbd5e1;">${totalPersentaseSemester}%</div>
              <div class="att-counts"><b>${totalHadirSemua}</b> / ${totalPertemuanSemester} Sesi Semester</div>
            </div>
            <div class="att-status-line" style="color:#fbbf24;">
              Target 75% UAS: Minimal <b>${targetUasSessions} Sesi</b> Hadir
            </div>
            <div class="att-track-wrapper">
              <div class="uas-marker" title="Target Kelulusan Presensi UAS UNPAM (75%)">
                <span class="uas-marker-tag">75% UAS</span>
                <span class="uas-marker-line"></span>
              </div>
              <div class="att-progress-track">
                <div class="att-progress-fill semester" style="width: ${Math.min(100, Math.max(0, Number(totalPersentaseSemester)))}%;"></div>
              </div>
            </div>
            <div class="att-note-sub">Akumulasi sesi dari awal hingga akhir semester.</div>
          </div>
        </div>
      </div>
    `;
      listEl.innerHTML = "";
      courses.forEach((c, idx) => {
        const meetings = c.pertemuan || [];
        const totalMeetings = meetings.length;
        let hadirCount = 0;
        let alpaCount = 0;
        let izinCount = 0;
        let sesiAktifCourse = 0;
        meetings.forEach((m) => {
          const s = (m.presensi_status || m.status || "").toLowerCase().trim();
          if (s === "hadir" || s === "h") {
            hadirCount++;
            sesiAktifCourse++;
          } else if (s === "alpa" || s === "tidak hadir" || s === "a" || s === "mangkir") {
            alpaCount++;
            sesiAktifCourse++;
          } else if (s === "izin" || s === "sakit" || s === "i" || s === "s") {
            izinCount++;
            sesiAktifCourse++;
          }
        });
        const courseBerjalanPct = sesiAktifCourse > 0 ? (hadirCount / sesiAktifCourse * 100).toFixed(1) : null;
        let badgeClass = "badge-rate-neutral";
        let badgeLabel = "Belum Ada Sesi";
        if (courseBerjalanPct !== null) {
          const numC = Number(courseBerjalanPct);
          badgeLabel = `${courseBerjalanPct}%`;
          if (numC >= 75) {
            badgeClass = "badge-rate-high";
          } else if (numC >= 70) {
            badgeClass = "badge-rate-mid";
          } else {
            badgeClass = "badge-rate-low";
          }
        }
        const card = document.createElement("div");
        card.className = "course-card";
        let meetingItemsHtml = "";
        if (meetings.length === 0) {
          meetingItemsHtml = `
          <div style="font-size:12px; color:#94a3b8; padding:12px 4px; display:flex; align-items:center; gap:6px;">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            Data rincian presensi per pertemuan belum diterbitkan oleh dosen kelas ini.
          </div>
        `;
        } else {
          meetingItemsHtml = `
          <div class="meeting-grid-title">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
            </svg>
            Rincian Status Kehadiran (${hadirCount} Hadir dari ${sesiAktifCourse} Sesi Berjalan, Total ${totalMeetings} Pertemuan)
          </div>
          <div class="meeting-grid">
            ${meetings.map((m, mIdx) => {
            const status = (m.presensi_status || m.status || "").toLowerCase().trim();
            let pillClass = "pending";
            let label = "Belum Tersedia";
            let iconSvg = `
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
              `;
            if (status === "hadir" || status === "h") {
              pillClass = "hadir";
              label = "Hadir";
              iconSvg = `
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                `;
            } else if (status === "alpa" || status === "tidak hadir" || status === "a" || status === "mangkir") {
              pillClass = "alpa";
              label = "Alpa";
              iconSvg = `
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                `;
            } else if (status === "izin" || status === "sakit" || status === "i" || status === "s") {
              pillClass = "pending";
              label = status.toUpperCase();
              iconSvg = `
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="16" x2="12" y2="12"></line>
                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                  </svg>
                `;
            } else if (status) {
              pillClass = "pending";
              label = m.presensi_status || m.status;
            }
            return `
                <div class="meeting-pill ${pillClass}">
                  <span>P-${m.urutan || mIdx + 1}</span>
                  <span class="pill-status-text">${iconSvg} ${label}</span>
                </div>
              `;
          }).join("")}
          </div>
        `;
        }
        card.innerHTML = `
        <div class="course-header" data-target="details-${idx}">
          <div class="course-title-group">
            <div class="course-name">${c.nama_mata_kuliah || c.mata_kuliah || "Mata Kuliah"}</div>
            <div class="course-stats-badges">
              <span class="stat-pill sks">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                </svg>
                SKS: <b>${c.sks || "-"}</b>
              </span>
              <span class="stat-pill hadir">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                Hadir: <b>${hadirCount}</b>
              </span>
              <span class="stat-pill alpa">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
                Mangkir: <b>${alpaCount}</b>
              </span>
              <span class="stat-pill berjalan">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                Sesi Berjalan: <b>${sesiAktifCourse}</b>
              </span>
              <span class="stat-pill total">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                Target: <b>${totalMeetings || 14} Sesi</b>
              </span>
            </div>
          </div>
          <div class="course-header-right">
            <div class="badge-rate ${badgeClass}">${badgeLabel}</div>
            <svg class="chevron-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </div>
        <div class="meeting-details" id="details-${idx}">
          ${meetingItemsHtml}
        </div>
      `;
        const headerEl = card.querySelector(".course-header");
        const detailsEl = card.querySelector(`#details-${idx}`);
        const chevronEl = card.querySelector(".chevron-icon");
        headerEl.addEventListener("click", () => {
          const isCurrentlyOpen = detailsEl.classList.contains("open");
          this.shadow.querySelectorAll(".meeting-details.open").forEach((openDetails) => {
            openDetails.classList.remove("open");
            const parent = openDetails.closest(".course-card");
            if (parent) {
              parent.classList.remove("is-open");
              const chev = parent.querySelector(".chevron-icon");
              if (chev) chev.style.transform = "none";
            }
          });
          if (!isCurrentlyOpen) {
            detailsEl.classList.add("open");
            card.classList.add("is-open");
            chevronEl.style.transform = "rotate(180deg)";
          }
        });
        listEl.appendChild(card);
      });
    }
  };
  if (typeof window !== "undefined") {
    new PresensiTracker();
  }
})();
