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

// src/utils/semver.js
function normalizeVersion(version) {
  return String(version || "").trim().replace(/^v/i, "").split("-")[0].trim();
}
function compareVersions(a, b) {
  const pa = normalizeVersion(a).split(".").map((n) => parseInt(n, 10) || 0);
  const pb = normalizeVersion(b).split(".").map((n) => parseInt(n, 10) || 0);
  const len = Math.max(3, pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const va = pa[i] || 0;
    const vb = pb[i] || 0;
    if (va > vb) return 1;
    if (va < vb) return -1;
  }
  return 0;
}
function parseGithubRelease(data, currentVersion) {
  const current = normalizeVersion(currentVersion || "0.0.0");
  const latestVersion = normalizeVersion(data?.tag_name || data?.name || "");
  const cmp = latestVersion ? compareVersions(latestVersion, current) : 0;
  const assets = Array.isArray(data?.assets) ? data.assets : [];
  const zipAsset = assets.find((a) => /-extension\.zip$/i.test(String(a?.name || ""))) || assets.find((a) => /\.zip$/i.test(String(a?.name || "")));
  return {
    success: Boolean(latestVersion),
    currentVersion: current,
    latestVersion,
    tagName: String(data?.tag_name || latestVersion),
    hasUpdate: cmp > 0,
    isAheadOfRemote: cmp < 0,
    releaseUrl: String(data?.html_url || "https://github.com/Abubkr12/Mentari-Unpam/releases/latest"),
    zipDownloadUrl: String(zipAsset?.browser_download_url || ""),
    zipFileName: String(zipAsset?.name || ""),
    releaseNotes: String(data?.body || "").slice(0, 600),
    publishedAt: data?.published_at || "",
    checkedAt: Date.now(),
    fromCache: false
  };
}

// src/background/service-worker.js
var GEMINI_MODELS_DEFAULT = ACTIVE_FREE_MODELS;
var ACTIVE_FREE_MODEL_IDS = VALID_FREE_MODEL_IDS;
chrome.runtime.onInstalled.addListener(async (details) => {
  console.log("[Service Worker] Mentari Mod Modern Edition terpasang:", details.reason);
  const current = await chrome.storage.local.get([
    "gemini_model",
    "gemini_thinking_level",
    "available_models",
    "mentari_auto_check_update"
  ]);
  const nextModel = ACTIVE_FREE_MODEL_IDS.includes(current.gemini_model) ? current.gemini_model : DEFAULT_FREE_MODEL;
  const nextThinking = resolveThinkingLevelForModel(nextModel, current.gemini_thinking_level);
  const initPayload = {
    gemini_model: nextModel,
    gemini_thinking_level: nextThinking,
    available_models: GEMINI_MODELS_DEFAULT
  };
  if (current.mentari_auto_check_update === void 0) {
    initPayload.mentari_auto_check_update = true;
  }
  await chrome.storage.local.set(initPayload);
});
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  const { action } = request;
  switch (action) {
    case "validateGeminiApiKey":
      handleValidateApiKey(request.apiKey).then(sendResponse);
      return true;
    // async response
    case "addGeminiApiKey":
      handleAddApiKey(request.apiKey).then(sendResponse);
      return true;
    case "removeGeminiApiKey":
      handleRemoveApiKey(request.apiKey).then(sendResponse);
      return true;
    case "getGeminiApiKeys":
      handleGetApiKeys().then(sendResponse);
      return true;
    case "setActiveGeminiApiKey":
      handleSetActiveApiKey(request.apiKey).then(sendResponse);
      return true;
    case "generateGeminiContent":
      handleGenerateContent(request).then(sendResponse);
      return true;
    case "getAvailableModels":
      chrome.storage.local.get(["available_models", "gemini_model"], (data) => {
        const storedModels = Array.isArray(data.available_models) ? data.available_models : [];
        const hasValidList = storedModels.some((m) => m.id === "gemini-helium") && storedModels.some((m) => m.id === DEFAULT_FREE_MODEL);
        const resolvedModel = ACTIVE_FREE_MODEL_IDS.includes(data.gemini_model) ? data.gemini_model : DEFAULT_FREE_MODEL;
        sendResponse({
          models: hasValidList ? storedModels : GEMINI_MODELS_DEFAULT,
          activeModel: resolvedModel
        });
      });
      return true;
    case "getModelTelemetry":
      handleGetModelTelemetry().then(sendResponse);
      return true;
    case "checkModelsHealth":
      handleCheckModelsHealth().then(sendResponse);
      return true;
    case "checkExtensionUpdate":
      handleCheckUpdate(Boolean(request.force)).then(sendResponse);
      return true;
    case "openExtensionsPage":
      chrome.tabs.create({ url: "chrome://extensions/" }, () => {
        if (chrome.runtime.lastError) {
          sendResponse({ success: false, error: chrome.runtime.lastError.message });
        } else {
          sendResponse({ success: true });
        }
      });
      return true;
    default:
      sendResponse({ error: "Unknown action: " + action });
      return false;
  }
});
async function handleValidateApiKey(apiKey) {
  if (!apiKey || typeof apiKey !== "string") {
    return { valid: false, message: "API Key tidak boleh kosong." };
  }
  const cleanKey = apiKey.trim();
  const keyPattern = /^(AIza|AQ)[a-zA-Z0-9_\-\.]{20,}$/;
  if (!keyPattern.test(cleanKey)) {
    return {
      valid: false,
      message: "Format API key tidak valid. Harus diawali dengan AQ. (Auth Key baru) atau AIza... (Standard Key)."
    };
  }
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${cleanKey}`;
    const response = await fetch(url, {
      method: "GET",
      headers: { "Accept": "application/json" }
    });
    if (response.ok) {
      const store = await chrome.storage.local.get(["geminiApiKeys", "geminiApiKey"]);
      let keys = Array.isArray(store.geminiApiKeys) ? [...store.geminiApiKeys] : [];
      if (store.geminiApiKey && !keys.includes(store.geminiApiKey)) {
        keys.unshift(store.geminiApiKey);
      }
      if (!keys.includes(cleanKey)) {
        keys.push(cleanKey);
      }
      const primaryKey = store.geminiApiKey || cleanKey;
      await chrome.storage.local.set({
        geminiApiKey: primaryKey,
        geminiApiKeys: keys
      });
      return { valid: true, message: "API key valid dan berhasil dikoneksikan ke Google AI Studio!" };
    } else {
      const err = await response.json().catch(() => ({}));
      const errorMsg = err.error?.message || `HTTP ${response.status}: Key ditolak oleh Google.`;
      return { valid: false, message: errorMsg };
    }
  } catch (e) {
    return { valid: false, message: "Gagal menghubungi server Google Gemini: " + e.message };
  }
}
async function handleAddApiKey(apiKey) {
  return handleValidateApiKey(apiKey);
}
async function handleRemoveApiKey(targetKey) {
  if (!targetKey) return { success: false, message: "Key tidak valid." };
  const store = await chrome.storage.local.get(["geminiApiKeys", "geminiApiKey"]);
  let keys = Array.isArray(store.geminiApiKeys) ? store.geminiApiKeys : [];
  keys = keys.filter((k) => k !== targetKey);
  const newActive = keys[0] || "";
  await chrome.storage.local.set({
    geminiApiKeys: keys,
    geminiApiKey: newActive
  });
  return { success: true, keys, activeKey: newActive };
}
async function handleSetActiveApiKey(targetKey) {
  if (!targetKey) return { success: false, message: "Key tidak valid." };
  const store = await chrome.storage.local.get(["geminiApiKeys", "geminiApiKey"]);
  let keys = Array.isArray(store.geminiApiKeys) ? [...store.geminiApiKeys] : [];
  if (!keys.includes(targetKey)) {
    keys.unshift(targetKey);
  } else {
    keys = [targetKey, ...keys.filter((k) => k !== targetKey)];
  }
  await chrome.storage.local.set({
    geminiApiKey: targetKey,
    geminiApiKeys: keys
  });
  return { success: true, activeKey: targetKey, keys };
}
async function handleGetApiKeys() {
  const store = await chrome.storage.local.get(["geminiApiKeys", "geminiApiKey"]);
  let keys = Array.isArray(store.geminiApiKeys) ? [...store.geminiApiKeys] : [];
  if (store.geminiApiKey && !keys.includes(store.geminiApiKey)) {
    keys.unshift(store.geminiApiKey);
  }
  return {
    keys,
    activeKey: store.geminiApiKey || keys[0] || ""
  };
}
function extractResponseText(resJson) {
  const parts = resJson?.candidates?.[0]?.content?.parts || [];
  const answerParts = parts.filter((p) => !p.thought && typeof p.text === "string");
  if (answerParts.length > 0) {
    return answerParts.map((p) => p.text).join("");
  }
  return parts[0]?.text || "";
}
function getPacificDateKey() {
  try {
    return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(/* @__PURE__ */ new Date());
  } catch {
    return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  }
}
async function loadAndPruneTelemetry() {
  const todayPt = getPacificDateKey();
  const { mentari_model_telemetry } = await chrome.storage.local.get(["mentari_model_telemetry"]);
  const state = mentari_model_telemetry && mentari_model_telemetry.dayKey === todayPt ? mentari_model_telemetry : { dayKey: todayPt, models: {}, lastHealthCheckAt: 0 };
  const now = Date.now();
  const oneMinAgo = now - 6e4;
  for (const id of ACTIVE_FREE_MODEL_IDS) {
    const entry = state.models[id] || {
      status: "ready",
      requestsToday: 0,
      tokensToday: 0,
      recentTimestamps: [],
      cooldownUntil: 0,
      lastError: "",
      lastUsedAt: 0,
      endpointAvailable: null
    };
    entry.recentTimestamps = (entry.recentTimestamps || []).filter((ts) => ts > oneMinAgo);
    if (entry.status === "rate_limited" && entry.cooldownUntil > 0 && now >= entry.cooldownUntil) {
      entry.status = "ready";
      entry.cooldownUntil = 0;
      entry.lastError = "";
    }
    state.models[id] = entry;
  }
  return state;
}
async function recordModelSuccess(modelId, usageMetadata) {
  try {
    const state = await loadAndPruneTelemetry();
    const targetId = ACTIVE_FREE_MODEL_IDS.includes(modelId) ? modelId : resolveUpstreamModel(modelId);
    const entry = state.models[targetId];
    if (!entry) return;
    const now = Date.now();
    entry.status = "ready";
    entry.cooldownUntil = 0;
    entry.lastError = "";
    entry.lastUsedAt = now;
    entry.requestsToday = (entry.requestsToday || 0) + 1;
    entry.tokensToday = (entry.tokensToday || 0) + (usageMetadata?.totalTokenCount || 0);
    entry.recentTimestamps.push(now);
    entry.endpointAvailable = true;
    await chrome.storage.local.set({ mentari_model_telemetry: state });
  } catch {
  }
}
async function recordModelError(modelId, httpStatus, errData) {
  try {
    const state = await loadAndPruneTelemetry();
    const targetId = ACTIVE_FREE_MODEL_IDS.includes(modelId) ? modelId : resolveUpstreamModel(modelId);
    const entry = state.models[targetId];
    if (!entry) return;
    const now = Date.now();
    const errMsg = errData?.error?.message || `HTTP ${httpStatus}`;
    entry.lastUsedAt = now;
    entry.lastError = errMsg;
    if (httpStatus === 404) {
      entry.status = "unavailable";
      entry.endpointAvailable = false;
    } else if (httpStatus === 429) {
      const details = Array.isArray(errData?.error?.details) ? errData.error.details : [];
      const retryDetail = details.find((d) => String(d["@type"] || "").includes("RetryInfo"));
      const quotaDetail = details.find((d) => String(d["@type"] || "").includes("QuotaFailure"));
      const quotaText = JSON.stringify(quotaDetail || "") + " " + errMsg;
      const isDaily = /perday|daily|rpd/i.test(quotaText);
      if (isDaily) {
        entry.status = "daily_exhausted";
        entry.cooldownUntil = 0;
      } else {
        let retryMs = 6e4;
        if (retryDetail?.retryDelay) {
          const secMatch = String(retryDetail.retryDelay).match(/([\d.]+)s/);
          if (secMatch) retryMs = Math.max(5e3, Math.ceil(parseFloat(secMatch[1]) * 1e3));
        }
        entry.status = "rate_limited";
        entry.cooldownUntil = now + retryMs;
      }
    } else {
      entry.status = "error";
    }
    await chrome.storage.local.set({ mentari_model_telemetry: state });
  } catch {
  }
}
async function handleGetModelTelemetry() {
  const [telemetry, store] = await Promise.all([
    loadAndPruneTelemetry(),
    chrome.storage.local.get(["gemini_model", "geminiApiKey", "geminiApiKeys"])
  ]);
  const activeModel = ACTIVE_FREE_MODEL_IDS.includes(store.gemini_model) ? store.gemini_model : DEFAULT_FREE_MODEL;
  const hasKey = Boolean(store.geminiApiKey || Array.isArray(store.geminiApiKeys) && store.geminiApiKeys.length > 0);
  return {
    models: GEMINI_MODELS_DEFAULT,
    activeModel,
    hasKey,
    telemetry
  };
}
async function handleCheckModelsHealth() {
  const { geminiApiKey, geminiApiKeys } = await chrome.storage.local.get(["geminiApiKey", "geminiApiKeys"]);
  const checkKey = geminiApiKey || (Array.isArray(geminiApiKeys) ? geminiApiKeys[0] : "");
  if (!checkKey) {
    return { success: false, error: "Belum ada API Key tersimpan." };
  }
  try {
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${checkKey}&pageSize=100`, {
      method: "GET",
      headers: { "Accept": "application/json" }
    });
    const state = await loadAndPruneTelemetry();
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      return { success: false, error: errData.error?.message || `HTTP ${res.status}`, telemetry: state };
    }
    const data = await res.json();
    const liveIds = new Set((data.models || []).map((m) => String(m.name || "").replace(/^models\//, "")));
    const now = Date.now();
    state.lastHealthCheckAt = now;
    for (const id of ACTIVE_FREE_MODEL_IDS) {
      const entry = state.models[id];
      const available = liveIds.has(id);
      entry.endpointAvailable = available;
      if (!available && entry.status === "ready") {
        entry.status = "unavailable";
        entry.lastError = "Tidak tercantum di endpoint v1beta proyek ini";
      } else if (available && entry.status === "unavailable") {
        entry.status = "ready";
        entry.lastError = "";
      }
    }
    await chrome.storage.local.set({ mentari_model_telemetry: state });
    return { success: true, telemetry: state };
  } catch (e) {
    return { success: false, error: e.message };
  }
}
function resolveUpstreamModel(modelId) {
  if (!modelId) return DEFAULT_FREE_MODEL;
  if (ACTIVE_FREE_MODEL_IDS.includes(modelId)) {
    return modelId;
  }
  if (modelId === "gemini-4-argon") return "gemini-helium";
  if (modelId === "gemini-2.5-flash") return "gemini-3.8-flash";
  if (modelId === "gemini-2.5-flash-lite") return "gemini-3.5-flash-lite";
  if (modelId === "gemini-3-flash") return "gemini-3-flash-preview";
  if (modelId === "gemini-3.5-flash") return "gemini-3.6-flash";
  if (modelId === "gemini-3.7-flash") return "gemini-3.8-flash";
  return DEFAULT_FREE_MODEL;
}
function getThinkingConfigForModel(modelId, preferredLevel = null) {
  if (!modelId) return null;
  const resolved = resolveThinkingLevelForModel(modelId, preferredLevel);
  return resolved ? { thinkingLevel: resolved } : null;
}
function buildGeneratePayload({ prompt, systemInstruction, modelId, thinkingLevel = null, includeThinking = true }) {
  const payload = {
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }]
      }
    ],
    generationConfig: {
      temperature: 0.1,
      topP: 0.95,
      maxOutputTokens: 2048
    }
  };
  if (includeThinking) {
    const thinkingCfg = getThinkingConfigForModel(modelId, thinkingLevel);
    if (thinkingCfg) {
      payload.generationConfig.thinkingConfig = thinkingCfg;
    }
  }
  if (systemInstruction) {
    payload.systemInstruction = {
      parts: [{ text: systemInstruction }]
    };
  }
  return payload;
}
async function invokeModelAcrossKeys({ modelId, prompt, systemInstruction, thinkingLevel = null, keyPool, primaryKey, timeoutMs = 2e4 }) {
  let lastError = "";
  let lastStatus = 0;
  let includeThinking = true;
  for (let i = 0; i < keyPool.length; i++) {
    const currentKey = keyPool[i];
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${currentKey}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(buildGeneratePayload({ prompt, systemInstruction, modelId, thinkingLevel, includeThinking })),
        signal: controller.signal
      });
      clearTimeout(timer);
      if (response.ok) {
        const resJson = await response.json();
        const textOut = extractResponseText(resJson);
        await recordModelSuccess(modelId, resJson.usageMetadata);
        if (currentKey !== primaryKey) {
          await chrome.storage.local.set({ geminiApiKey: currentKey });
        }
        return {
          ok: true,
          text: textOut,
          keyIndex: i + 1
        };
      }
      const errData = await response.json().catch(() => ({}));
      const errMsg = errData.error?.message || `Error HTTP ${response.status}`;
      lastStatus = response.status;
      if (response.status === 400 && includeThinking && /thinking/i.test(errMsg)) {
        includeThinking = false;
        i--;
        continue;
      }
      await recordModelError(modelId, response.status, errData);
      lastError = errMsg;
      if (response.status === 404 || response.status === 400) {
        return { ok: false, lastError, httpStatus: response.status, canFallback: true };
      }
      const isQuotaOrLimit = response.status === 429 || response.status === 403 || errMsg.toLowerCase().includes("quota") || errMsg.toLowerCase().includes("rate limit") || errMsg.toLowerCase().includes("resource has been exhausted");
      if (i < keyPool.length - 1) {
        lastError = isQuotaOrLimit ? `API Key #${i + 1} kena limit: ${errMsg}` : errMsg;
        continue;
      }
      return { ok: false, lastError, httpStatus: response.status, canFallback: isQuotaOrLimit || response.status >= 500 };
    } catch (netErr) {
      clearTimeout(timer);
      const isAbort = netErr.name === "AbortError";
      lastStatus = isAbort ? 408 : 0;
      lastError = isAbort ? `Timeout ${Math.round(timeoutMs / 1e3)}s: Model ${modelId} tidak merespon tepat waktu` : netErr.message;
      await recordModelError(modelId, lastStatus, { error: { message: lastError } });
      if (i < keyPool.length - 1) continue;
    }
  }
  return { ok: false, lastError, httpStatus: lastStatus, canFallback: lastStatus === 408 || lastStatus === 0 || lastStatus >= 500 };
}
async function handleGenerateContent({ prompt, systemInstruction = "", model = null, thinkingLevel = null }) {
  const store = await chrome.storage.local.get([
    "geminiApiKey",
    "geminiApiKeys",
    "gemini_model",
    "gemini_thinking_level",
    "gemini_auto_fallback"
  ]);
  const activeModel = model || store.gemini_model || DEFAULT_FREE_MODEL;
  const targetEngineModel = resolveUpstreamModel(activeModel);
  const resolvedThinkingLevel = resolveThinkingLevelForModel(
    targetEngineModel,
    thinkingLevel || store.gemini_thinking_level
  );
  const primaryTimeoutMs = Math.max(THINKING_LEVEL_META[resolvedThinkingLevel]?.timeoutMs || 2e4, 2e4);
  const allowCrossModelFallback = store.gemini_auto_fallback === true;
  let keyPool = Array.isArray(store.geminiApiKeys) ? [...store.geminiApiKeys] : [];
  if (store.geminiApiKey && !keyPool.includes(store.geminiApiKey)) {
    keyPool.unshift(store.geminiApiKey);
  }
  if (store.geminiApiKey && keyPool.includes(store.geminiApiKey)) {
    keyPool = [store.geminiApiKey, ...keyPool.filter((k) => k !== store.geminiApiKey)];
  }
  if (keyPool.length === 0) {
    return {
      success: false,
      error: "Belum ada API Key Gemini yang disetel. Buka pengaturan untuk memasukkan API Key."
    };
  }
  let primaryAttempt = await invokeModelAcrossKeys({
    modelId: targetEngineModel,
    prompt,
    systemInstruction,
    thinkingLevel: resolvedThinkingLevel,
    keyPool,
    primaryKey: store.geminiApiKey,
    timeoutMs: primaryTimeoutMs
  });
  if (primaryAttempt.ok) {
    return {
      success: true,
      text: primaryAttempt.text,
      model: activeModel,
      engine: targetEngineModel,
      thinkingLevel: resolvedThinkingLevel,
      keyIndex: primaryAttempt.keyIndex,
      totalKeys: keyPool.length
    };
  }
  const isTransientFailure = primaryAttempt.httpStatus === 408 || primaryAttempt.httpStatus === 0 || primaryAttempt.httpStatus >= 500;
  if (isTransientFailure) {
    await new Promise((r) => setTimeout(r, 700));
    primaryAttempt = await invokeModelAcrossKeys({
      modelId: targetEngineModel,
      prompt,
      systemInstruction,
      thinkingLevel: resolvedThinkingLevel,
      keyPool,
      primaryKey: store.geminiApiKey,
      timeoutMs: primaryTimeoutMs + 6e3
    });
    if (primaryAttempt.ok) {
      return {
        success: true,
        text: primaryAttempt.text,
        model: activeModel,
        engine: targetEngineModel,
        thinkingLevel: resolvedThinkingLevel,
        keyIndex: primaryAttempt.keyIndex,
        totalKeys: keyPool.length
      };
    }
  }
  let fallbackLastError = "";
  if (allowCrossModelFallback && primaryAttempt.canFallback) {
    const fallbackCandidates = ["gemini-3.5-flash-lite", "gemini-helium", "gemini-4-hydrogen", "gemini-3.1-flash-lite", "gemini-3.6-flash"].filter((m) => m !== targetEngineModel).slice(0, 2);
    for (const fbEngine of fallbackCandidates) {
      const fbAttempt = await invokeModelAcrossKeys({
        modelId: fbEngine,
        prompt,
        systemInstruction,
        thinkingLevel: null,
        keyPool,
        primaryKey: store.geminiApiKey,
        timeoutMs: 18e3
      });
      if (fbAttempt.ok) {
        return {
          success: true,
          text: fbAttempt.text,
          model: `${activeModel} -> ${fbEngine} (Fallback)`,
          engine: fbEngine,
          thinkingLevel: resolveThinkingLevelForModel(fbEngine, null),
          keyIndex: fbAttempt.keyIndex,
          totalKeys: keyPool.length
        };
      }
      fallbackLastError = `${fbEngine}: ${fbAttempt.lastError}`;
    }
  }
  const combinedErr = fallbackLastError ? `${primaryAttempt.lastError} | Fallback gagal (${fallbackLastError})` : primaryAttempt.lastError || "Limit kuota habis.";
  return {
    success: false,
    error: `Semua API Key (${keyPool.length} key) gagal: ${combinedErr}`
  };
}
var UPDATE_CHECK_TTL_MS = 6 * 60 * 60 * 1e3;
var GITHUB_LATEST_RELEASE_URL = "https://api.github.com/repos/Abubkr12/Mentari-Unpam/releases/latest";
async function handleCheckUpdate(force = false) {
  const currentVersion = normalizeVersion(chrome.runtime.getManifest()?.version || "0.0.0");
  try {
    if (!force) {
      const stored = await chrome.storage.local.get(["mentari_update_check_cache"]);
      const cached = stored?.mentari_update_check_cache;
      if (cached && cached.success && cached.currentVersion === currentVersion && typeof cached.checkedAt === "number" && Date.now() - cached.checkedAt < UPDATE_CHECK_TTL_MS) {
        const cmp = compareVersions(cached.latestVersion, currentVersion);
        return {
          ...cached,
          hasUpdate: cmp > 0,
          isAheadOfRemote: cmp < 0,
          fromCache: true
        };
      }
    }
    const res = await fetch(GITHUB_LATEST_RELEASE_URL, {
      headers: { "Accept": "application/vnd.github.v3+json" },
      cache: force ? "no-store" : "default"
    });
    if (!res.ok) {
      const rateMsg = res.status === 403 || res.status === 429 ? "Batas akses GitHub API tercapai, coba lagi nanti." : `Gagal cek rilis GitHub (HTTP ${res.status}).`;
      return { success: false, currentVersion, error: rateMsg };
    }
    const data = await res.json();
    const payload = parseGithubRelease(data, currentVersion);
    if (payload.success) {
      await chrome.storage.local.set({ mentari_update_check_cache: payload });
    }
    return payload;
  } catch (e) {
    return {
      success: false,
      currentVersion,
      error: e?.message || "Tidak dapat menghubungi GitHub saat ini."
    };
  }
}
