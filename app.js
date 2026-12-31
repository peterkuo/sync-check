'use strict';

(() => {
  /* ========================
     1. STORAGE KEYS & CONSTANTS
     ======================== */
  const LANG_KEY = 'sync-check.language';
  const SOUND_KEY = 'sync-check.sound';
  const DRAFT_KEY = 'sync-check.draft';
  const SCHEMA_VERSION = 1;
  const OFFICIAL_APP_URL = 'https://peterkuo.github.io/sync-check/';
  const TOTAL_QS = 25;
  const SVG_NS = 'http://www.w3.org/2000/svg';

  /* ========================
     1b. GLOBAL ERROR ESCAPE HATCH
     ======================== */
  let errorBannerShown = false;
  function clearSavedSettings() {
    try { localStorage.removeItem(LANG_KEY); } catch {}
    try { localStorage.removeItem(SOUND_KEY); } catch {}
    try { localStorage.removeItem(DRAFT_KEY); } catch {}
  }

  function showErrorFallback() {
    if (errorBannerShown) return;
    errorBannerShown = true;
    const banner = document.getElementById('errorBanner');
    if (!banner) return;
    try {
      const langKey = typeof activeLang === 'function' ? activeLang() : 'en';
      const dict = typeof messages === 'object' && messages[langKey] ? messages[langKey] : null;
      if (dict) {
        const msgEl = document.getElementById('errorBannerText');
        const reloadEl = document.getElementById('errorReloadBtn');
        const resetEl = document.getElementById('errorResetBtn');
        if (msgEl && dict.errorBannerTitle) msgEl.textContent = dict.errorBannerTitle;
        if (reloadEl && dict.errorReload) reloadEl.textContent = dict.errorReload;
        if (resetEl && dict.errorReset) resetEl.textContent = dict.errorReset;
      }
    } catch {}
    const reloadBtn = document.getElementById('errorReloadBtn');
    const resetBtn = document.getElementById('errorResetBtn');
    if (reloadBtn && !reloadBtn.dataset.bound) {
      reloadBtn.dataset.bound = '1';
      reloadBtn.addEventListener('click', () => history.go(0));
    }
    if (resetBtn && !resetBtn.dataset.bound) {
      resetBtn.dataset.bound = '1';
      resetBtn.addEventListener('click', () => {
        clearSavedSettings();
        history.go(0);
      });
    }
    banner.hidden = false;
  }

  window.addEventListener('error', () => showErrorFallback());
  window.addEventListener('unhandledrejection', () => showErrorFallback());

  function prefersReducedMotion() {
    return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* ========================
     2. ULTRA-SHORT URL HASH CODEC
     #s=<packId><6scoreChars>.<nameToken>        (built-in pack, 35 bits)
     #m=<5idxChars><6scoreChars>.<nameToken>     (Mix 5, 25 bits + 35 bits)
     #c=<Base64URL-JSON>                         (custom edited questions)
     ======================== */
  const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';

  function clampScore(v) {
    const n = Math.round(Number(v));
    if (!Number.isFinite(n)) return 50;
    return Math.max(0, Math.min(100, n));
  }

  function encodeVals6(vals) {
    const v = vals.map(clampScore);
    const hi = (v[0] << 11) | (v[1] << 4) | (v[2] >> 3);
    const lo = ((v[2] & 7) << 14) | (v[3] << 7) | v[4];
    return (
      B64[(hi >> 12) & 63] + B64[(hi >> 6) & 63] + B64[hi & 63] +
      B64[(lo >> 12) & 63] + B64[(lo >> 6) & 63] + B64[lo & 63]
    );
  }

  function decodeVals6(str) {
    if (typeof str !== 'string' || str.length !== 6) return null;
    const idx = [];
    for (let i = 0; i < 6; i++) {
      const c = B64.indexOf(str[i]);
      if (c < 0) return null;
      idx.push(c);
    }
    const hi = (idx[0] << 12) | (idx[1] << 6) | idx[2];
    const lo = (idx[3] << 12) | (idx[4] << 6) | idx[5];
    const out = [
      (hi >> 11) & 127,
      (hi >> 4) & 127,
      ((hi & 15) << 3) | ((lo >> 14) & 7),
      (lo >> 7) & 127,
      lo & 127
    ];
    return out.every(n => n >= 0 && n <= 100) ? out : null;
  }

  function sanitizeMixIndices(raw) {
    if (!Array.isArray(raw) || raw.length !== 5) return null;
    const out = raw.map(Number);
    if (!out.every(n => Number.isInteger(n) && n >= 0 && n < TOTAL_QS)) return null;
    if (new Set(out).size !== 5) return null;
    return out;
  }

  function encodeIdx5(indices) {
    const bits = (indices[0] << 20) | (indices[1] << 15) | (indices[2] << 10) | (indices[3] << 5) | indices[4];
    return (
      B64[(bits >> 24) & 63] +
      B64[(bits >> 18) & 63] +
      B64[(bits >> 12) & 63] +
      B64[(bits >> 6) & 63] +
      B64[bits & 63]
    );
  }

  function decodeIdx5(str) {
    if (typeof str !== 'string' || str.length !== 5) return null;
    const c = [];
    for (let i = 0; i < 5; i++) {
      const n = B64.indexOf(str[i]);
      if (n < 0) return null;
      c.push(n);
    }
    if (c[0] > 1) return null; // top unused bits must remain 0
    const bits = (c[0] << 24) | (c[1] << 18) | (c[2] << 12) | (c[3] << 6) | c[4];
    return sanitizeMixIndices([
      (bits >> 20) & 31,
      (bits >> 15) & 31,
      (bits >> 10) & 31,
      (bits >> 5) & 31,
      bits & 31
    ]);
  }

  function drawMixIndices() {
    const pool = Array.from({ length: TOTAL_QS }, (_, i) => i);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, 5);
  }

  function defaultValsForMix(indices) {
    return indices.map(idx => PACK_META[Math.floor(idx / 5)].defaults[idx % 5]);
  }

  function utf8ToB64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replaceAll('+', '-').replaceAll('/', '_').replace(/=+$/, '');
  }

  function b64UrlToUtf8(b64) {
    if (typeof b64 !== 'string' || !/^[A-Za-z0-9_-]*$/.test(b64)) throw Error('bad-b64');
    let s = b64.replaceAll('-', '+').replaceAll('_', '/');
    while (s.length % 4) s += '=';
    const bin = atob(s);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function sanitizeName(raw, fallback) {
    const clean = String(raw ?? '').trim().slice(0, 12);
    return clean || fallback;
  }

  function sanitizeCustomQs(rawQs) {
    if (!Array.isArray(rawQs) || rawQs.length !== 5) return null;
    const mapped = rawQs.map(item => {
      if (!item || typeof item !== 'object') return null;
      const q = String(item.q ?? '').trim().slice(0, 36);
      const l = String(item.l ?? '').trim().slice(0, 20);
      const r = String(item.r ?? '').trim().slice(0, 20);
      if (!q || !l || !r) return null;
      return { q, l, r };
    });
    return mapped.every(Boolean) ? mapped : null;
  }

  function encodeNameToken(cleanName) {
    return /^[A-Za-z0-9_-]{1,12}$/.test(cleanName)
      ? cleanName
      : '~' + utf8ToB64Url(cleanName);
  }

  function buildQuizHash(packId, vals, name, customQs, mixIndices) {
    const pid = Math.max(0, Math.min(PACK_META.length - 1, Number(packId) || 0));
    const cleanVals = vals.map(clampScore);
    const cleanName = sanitizeName(name, 'Momo');
    const cleanCustom = customQs ? sanitizeCustomQs(customQs) : null;
    if (cleanCustom) {
      const payload = { p: pid, v: cleanVals, n: cleanName, q: cleanCustom };
      return `#c=${utf8ToB64Url(JSON.stringify(payload))}`;
    }
    const cleanMix = mixIndices ? sanitizeMixIndices(mixIndices) : null;
    const nameTok = encodeNameToken(cleanName);
    if (cleanMix) {
      return `#m=${encodeIdx5(cleanMix)}${encodeVals6(cleanVals)}.${nameTok}`;
    }
    return `#s=${pid}${encodeVals6(cleanVals)}.${nameTok}`;
  }

  function parseQuizHash(hash) {
    if (!hash || typeof hash !== 'string') return null;
    try {
      if (hash.startsWith('#s=')) {
        const body = hash.slice(3);
        const dot = body.indexOf('.');
        if (dot !== 7) return null;
        const packId = parseInt(body[0], 10);
        if (!Number.isInteger(packId) || packId < 0 || packId >= PACK_META.length) return null;
        const vals = decodeVals6(body.slice(1, 7));
        if (!vals) return null;
        const rawName = body.slice(dot + 1);
        if (!rawName || rawName.length > 64) return null;
        const decoded = rawName.startsWith('~') ? b64UrlToUtf8(rawName.slice(1)) : rawName;
        return { packId, vals, name: sanitizeName(decoded, 'Momo'), customQs: null, mixIndices: null };
      }
      if (hash.startsWith('#m=')) {
        const body = hash.slice(3);
        const dot = body.indexOf('.');
        if (dot !== 11) return null;
        const mixIndices = decodeIdx5(body.slice(0, 5));
        const vals = decodeVals6(body.slice(5, 11));
        if (!mixIndices || !vals) return null;
        const rawName = body.slice(dot + 1);
        if (!rawName || rawName.length > 64) return null;
        const decoded = rawName.startsWith('~') ? b64UrlToUtf8(rawName.slice(1)) : rawName;
        return { packId: 0, vals, name: sanitizeName(decoded, 'Momo'), customQs: null, mixIndices };
      }
      if (hash.startsWith('#c=')) {
        const raw = hash.slice(3);
        if (raw.length > 4096) return null;
        const obj = JSON.parse(b64UrlToUtf8(raw));
        if (!obj || !Array.isArray(obj.v) || obj.v.length !== 5) return null;
        const packId = Number.isInteger(obj.p) && obj.p >= 0 && obj.p < PACK_META.length ? obj.p : 0;
        const customQs = sanitizeCustomQs(obj.q);
        return {
          packId,
          vals: obj.v.map(clampScore),
          name: sanitizeName(obj.n, 'Momo'),
          customQs,
          mixIndices: null
        };
      }
    } catch {
      return null;
    }
    return null;
  }

  /* ========================
     3. WEBAUDIO SYNTH (gesture-gated, no silent keepalive)
     ======================== */
  let audioCtx = null;
  let soundOn = true;
  try {
    const savedSound = localStorage.getItem(SOUND_KEY);
    if (savedSound === '0') soundOn = false;
  } catch {}

  function playTone(freq, dur = 0.06, type = 'sine', gainVal = 0.05) {
    if (!soundOn) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch {}
  }

  function playChime() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      setTimeout(() => playTone(f, 0.16, 'triangle', 0.06), idx * 70);
    });
  }

  /* ========================
     4. LANGUAGE RESOLUTION (ALL 18 LOCALES)
     ======================== */
  let langChoice = matchLanguage(new URLSearchParams(location.search).get('lang'));
  try { langChoice ||= matchLanguage(localStorage.getItem(LANG_KEY)); } catch {}

  function activeLang() {
    if (langChoice && Object.hasOwn(messages, langChoice)) return langChoice;
    return detectLanguage(navigator.languages, navigator.language);
  }

  /* ========================
     5. STATE & PERSISTENCE
     ======================== */
  const state = {
    lang: activeLang(),
    view: 'creator', // 'creator' | 'guesser' | 'result'
    packId: 0,
    isMix: false,
    mixIndices: null,
    creatorName: '',
    guesserName: '',
    creatorVals: [...PACK_META[0].defaults],
    customEdited: false,
    customQs: null,
    editingIdx: -1,
    generatedHash: '',
    activeQuiz: null,
    enteredFromExternal: false,
    guessVals: [50, 50, 50, 50, 50],
    guessStep: 0,
    dirty: false,
    lastStoryDataUrl: ''
  };

  function loadDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (!d || typeof d !== 'object') return;
      // Support legacy v0 (missing schemaVersion) and v1; safely ignore unknown future schemas
      if (d.schemaVersion !== undefined && d.schemaVersion !== SCHEMA_VERSION) return;
      if (Number.isInteger(d.packId) && d.packId >= 0 && d.packId < PACK_META.length) {
        state.packId = d.packId;
      }
      if (d.isMix && Array.isArray(d.mixIndices)) {
        const cleanMix = sanitizeMixIndices(d.mixIndices);
        if (cleanMix) {
          state.isMix = true;
          state.mixIndices = cleanMix;
        }
      }
      if (typeof d.creatorName === 'string') {
        state.creatorName = d.creatorName.slice(0, 12);
      }
      if (Array.isArray(d.creatorVals) && d.creatorVals.length === 5) {
        state.creatorVals = d.creatorVals.map(clampScore);
      } else {
        state.creatorVals = state.isMix && state.mixIndices
          ? defaultValsForMix(state.mixIndices)
          : [...PACK_META[state.packId].defaults];
      }
      if (d.customEdited && Array.isArray(d.customQs)) {
        const clean = sanitizeCustomQs(d.customQs);
        if (clean) {
          state.customQs = clean;
          state.customEdited = true;
        }
      }
    } catch {}
  }

  function saveDraft() {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({
        schemaVersion: SCHEMA_VERSION,
        packId: state.packId,
        isMix: state.isMix,
        mixIndices: state.mixIndices,
        creatorName: state.creatorName,
        creatorVals: state.creatorVals,
        customEdited: state.customEdited,
        customQs: state.customQs
      }));
    } catch {}
  }

  function getQuestionsFor(packId, customQs, mixIndices) {
    if (customQs && customQs.length === 5) return customQs;
    const langPacks = PACK_I18N[state.lang] || PACK_I18N.en;
    if (mixIndices && mixIndices.length === 5) {
      return mixIndices.map(idx => {
        const entry = langPacks[Math.floor(idx / 5)].questions[idx % 5];
        return { q: entry.q, l: entry.l, r: entry.r };
      });
    }
    const pid = Math.max(0, Math.min(PACK_META.length - 1, packId));
    return langPacks[pid].questions.map(entry => ({ q: entry.q, l: entry.l, r: entry.r }));
  }

  // Fill any accidentally cleared custom question fields from defaults so custom edits are never silently dropped.
  function resolveCustomQs(packId, customQs, mixIndices) {
    if (!state.customEdited || !Array.isArray(customQs) || customQs.length !== 5) return null;
    const baseQs = getQuestionsFor(packId, null, mixIndices);
    return customQs.map((item, i) => {
      const def = baseQs[i] || { q: `Q${i + 1}`, l: '0', r: '100' };
      const q = String(item?.q ?? '').trim().slice(0, 36) || def.q;
      const l = String(item?.l ?? '').trim().slice(0, 20) || def.l;
      const r = String(item?.r ?? '').trim().slice(0, 20) || def.r;
      return { q, l, r };
    });
  }

  // Expose safe update guard for site.js (never force-reload mid-quiz)
  window.syncCheckCanUpdate = () => state.view === 'creator' && !state.dirty;

  /* ========================
     6. DOM & SVG HELPERS
     ======================== */
  const el = id => document.getElementById(id);
  const languageSelect = el('language');
  const helpDialog = el('helpDialog');
  const viewCreator = el('viewCreator');
  const viewGuesser = el('viewGuesser');
  const viewResult = el('viewResult');
  const packGrid = el('packGrid');
  const creatorQList = el('creatorQList');
  const creatorNameInput = el('creatorName');
  const guesserNameInput = el('guesserName');
  const shareBox = el('shareBox');
  const toastEl = el('toast');
  const toastTextEl = el('toastText');
  const toastUndoBtn = el('toastUndoBtn');
  const storyModal = el('storyModal');
  const shareStoryBtn = el('shareStoryBtn');

  el('version').textContent = typeof RELEASE === 'string' ? RELEASE : 'v005';

  // Populate all 18 languages (Auto + native names)
  languageSelect.add(new Option('', 'auto'));
  for (const [code, locale] of Object.entries(messages)) {
    languageSelect.add(new Option(locale.name, code));
  }

  function makeSvgIcon(paths) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('class', 'ui-ico');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    for (const def of paths) {
      const node = document.createElementNS(SVG_NS, def.tag);
      for (const [k, v] of Object.entries(def.attrs)) node.setAttribute(k, v);
      svg.append(node);
    }
    return svg;
  }

  const ICON_SOUND_ON = [
    { tag: 'polygon', attrs: { points: '11 5 6 9 2 9 2 15 6 15 11 19 11 5' } },
    { tag: 'path', attrs: { d: 'M15.54 8.46a5 5 0 0 1 0 7.07' } },
    { tag: 'path', attrs: { d: 'M19.07 4.93a10 10 0 0 1 0 14.14' } }
  ];
  const ICON_SOUND_OFF = [
    { tag: 'polygon', attrs: { points: '11 5 6 9 2 9 2 15 6 15 11 19 11 5' } },
    { tag: 'line', attrs: { x1: '23', y1: '9', x2: '17', y2: '15' } },
    { tag: 'line', attrs: { x1: '17', y1: '9', x2: '23', y2: '15' } }
  ];
  const ICON_EDIT = [
    { tag: 'path', attrs: { d: 'M12 20h9' } },
    { tag: 'path', attrs: { d: 'M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z' } }
  ];
  const ICON_CHECK = [
    { tag: 'polyline', attrs: { points: '20 6 9 17 4 12' } }
  ];

  // Top Layer Toast (R098) with optional Undo action (R099)
  let toastTimer = null;
  let activeUndoHandler = null;

  function hideToast() {
    clearTimeout(toastTimer);
    activeUndoHandler = null;
    toastEl.classList.remove('show');
    toastUndoBtn.classList.add('hidden');
    try {
      if (typeof toastEl.hidePopover === 'function' && toastEl.matches(':popover-open')) {
        toastEl.hidePopover();
      }
    } catch {}
  }

  function showToast(msg, opts = {}) {
    toastTextEl.textContent = msg;
    activeUndoHandler = typeof opts.onUndo === 'function' ? opts.onUndo : null;
    toastUndoBtn.classList.toggle('hidden', !activeUndoHandler);
    try {
      if (typeof toastEl.showPopover === 'function' && !toastEl.matches(':popover-open')) {
        toastEl.showPopover();
      }
    } catch {}
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    const dur = activeUndoHandler ? 4500 : 1800;
    toastTimer = setTimeout(hideToast, dur);
  }

  toastUndoBtn.addEventListener('click', () => {
    const fn = activeUndoHandler;
    hideToast();
    if (fn) fn();
  });

  function captureCreatorSnapshot() {
    return {
      packId: state.packId,
      isMix: state.isMix,
      mixIndices: state.mixIndices ? [...state.mixIndices] : null,
      creatorVals: [...state.creatorVals],
      customEdited: state.customEdited,
      customQs: state.customQs ? state.customQs.map(q => ({ ...q })) : null,
      editingIdx: state.editingIdx,
      dirty: state.dirty
    };
  }

  function restoreCreatorSnapshot(snap) {
    if (!snap) return;
    state.packId = snap.packId;
    state.isMix = snap.isMix;
    state.mixIndices = snap.mixIndices ? [...snap.mixIndices] : null;
    state.creatorVals = [...snap.creatorVals];
    state.customEdited = snap.customEdited;
    state.customQs = snap.customQs ? snap.customQs.map(q => ({ ...q })) : null;
    state.editingIdx = snap.editingIdx;
    state.dirty = snap.dirty;
    shareBox.classList.add('hidden');
    saveDraft();
    renderPacks();
    renderCreatorQuestions();
    playTone(540, 0.05);
  }

  let shareStatusTimer = null;
  function showShareStatus(msg) {
    const statusEl = el('shareAppStatus');
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.classList.add('show');
    clearTimeout(shareStatusTimer);
    shareStatusTimer = setTimeout(() => statusEl.classList.remove('show'), 1800);
  }

  function renderRichParagraph(node, text) {
    node.textContent = '';
    const parts = String(text || '').split(/\*\*([^*]+)\*\*/g);
    parts.forEach((part, idx) => {
      if (idx % 2 === 1) {
        const strong = document.createElement('strong');
        strong.textContent = part;
        node.append(strong);
      } else if (part) {
        node.append(document.createTextNode(part));
      }
    });
  }

  function updateSoundButton() {
    const t = messages[state.lang];
    const btn = el('soundToggle');
    btn.replaceChildren(makeSvgIcon(soundOn ? ICON_SOUND_ON : ICON_SOUND_OFF));
    btn.setAttribute('aria-pressed', String(soundOn));
    btn.setAttribute('aria-label', soundOn ? t.soundOn : t.soundOff);
    btn.title = soundOn ? t.soundOn : t.soundOff;
  }

  function applyI18n() {
    state.lang = activeLang();
    const t = messages[state.lang];
    const x = GAME_I18N[state.lang] || GAME_I18N.en;
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = x.pageTitle;
    languageSelect.options[0].textContent = t.auto;
    languageSelect.value = langChoice || 'auto';
    languageSelect.setAttribute('aria-label', t.language);
    el('help').setAttribute('aria-label', t.help);
    el('close').setAttribute('aria-label', t.close);
    el('closeModalBtn').setAttribute('aria-label', t.close);
    el('moreApps').setAttribute('aria-label', t.moreAppsLabel);

    for (const node of document.querySelectorAll('[data-text]')) {
      const key = node.dataset.text;
      if (key === 'helpHowTo' || key === 'helpPrivacy' || key === 'helpShare') {
        renderRichParagraph(node, t[key]);
      } else if (typeof t[key] === 'string') {
        node.textContent = t[key];
      }
    }

    updateSoundButton();
    renderPacks();
    renderCreatorQuestions();
    if (state.view === 'guesser') renderGuesser();
    if (state.view === 'result') renderResult(false);
  }

  function setView(v, scroll = true) {
    state.view = v;
    viewCreator.classList.toggle('hidden', v !== 'creator');
    viewGuesser.classList.toggle('hidden', v !== 'guesser');
    viewResult.classList.toggle('hidden', v !== 'result');

    if (scroll) window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  /* ========================
     7. CREATOR A RENDERING
     ======================== */
  function buildCurrentCreatorHash() {
    const creator = sanitizeName(state.creatorName, 'Momo');
    const safeCustom = resolveCustomQs(
      state.packId,
      state.customQs,
      state.isMix ? state.mixIndices : null
    );
    return buildQuizHash(
      state.packId,
      state.creatorVals,
      creator,
      safeCustom,
      state.isMix ? state.mixIndices : null
    );
  }

  function refreshGeneratedHashIfOpen() {
    if (shareBox.classList.contains('hidden')) return;
    state.generatedHash = buildCurrentCreatorHash();
  }

  function activateMixMode() {
    const shouldOfferUndo = state.dirty || state.customEdited;
    const prevSnap = shouldOfferUndo ? captureCreatorSnapshot() : null;
    const indices = drawMixIndices();
    state.isMix = true;
    state.mixIndices = indices;
    state.creatorVals = defaultValsForMix(indices);
    state.customEdited = false;
    state.customQs = null;
    state.editingIdx = -1;
    state.dirty = true;
    shareBox.classList.add('hidden');
    saveDraft();
    playTone(580, 0.05);
    setTimeout(() => playTone(740, 0.06), 55);
    renderPacks();
    renderCreatorQuestions();
    if (prevSnap) {
      showToast(messages[state.lang].packSwitched, {
        onUndo: () => restoreCreatorSnapshot(prevSnap)
      });
    }
  }

  function buildPackButton(emoji, name, desc, selected, extraClass, onClick) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pack-btn' + (extraClass ? ' ' + extraClass : '') + (selected ? ' selected' : '');
    btn.setAttribute('aria-pressed', String(selected));

    const em = document.createElement('span');
    em.className = 'pack-emoji';
    em.setAttribute('aria-hidden', 'true');
    em.textContent = emoji;

    const textWrap = document.createElement('div');
    textWrap.className = 'pack-copy';
    const nameDiv = document.createElement('div');
    nameDiv.className = 'pack-name';
    nameDiv.textContent = name;
    const descDiv = document.createElement('div');
    descDiv.className = 'pack-desc';
    descDiv.textContent = desc;
    textWrap.append(nameDiv, descDiv);

    btn.append(em, textWrap);
    btn.addEventListener('click', onClick);
    return btn;
  }

  function renderPacks() {
    packGrid.replaceChildren();
    const langPacks = PACK_I18N[state.lang] || PACK_I18N.en;
    for (const p of PACK_META) {
      const copy = langPacks[p.id];
      packGrid.append(buildPackButton(
        p.emoji,
        copy.name,
        copy.desc,
        !state.isMix && p.id === state.packId,
        '',
        () => {
          if (!state.isMix && p.id === state.packId && !state.customEdited) return;
          const shouldOfferUndo = state.dirty || state.customEdited;
          const prevSnap = shouldOfferUndo ? captureCreatorSnapshot() : null;
          state.packId = p.id;
          state.isMix = false;
          state.mixIndices = null;
          state.creatorVals = [...p.defaults];
          state.customEdited = false;
          state.customQs = null;
          state.editingIdx = -1;
          state.dirty = false;
          shareBox.classList.add('hidden');
          saveDraft();
          playTone(540, 0.05);
          renderPacks();
          renderCreatorQuestions();
          if (prevSnap) {
            showToast(messages[state.lang].packSwitched, {
              onUndo: () => restoreCreatorSnapshot(prevSnap)
            });
          }
        }
      ));
    }

    const mixCopy = MIX_META[state.lang] || MIX_META.en;
    packGrid.append(buildPackButton(
      '🎲',
      mixCopy.name,
      mixCopy.desc,
      state.isMix,
      'mix-btn',
      activateMixMode
    ));
  }

  function makePoleLabel(text, num, isRight) {
    const span = document.createElement('span');
    span.className = isRight ? 'pole-right' : 'pole-left';
    const numSpan = document.createElement('span');
    numSpan.className = 'pole-num';
    numSpan.textContent = num;
    if (isRight) span.append(document.createTextNode(text), numSpan);
    else span.append(numSpan, document.createTextNode(text));
    return span;
  }

  function renderCreatorQuestions() {
    const t = messages[state.lang];
    const qs = getQuestionsFor(
      state.packId,
      state.customEdited ? state.customQs : null,
      state.isMix ? state.mixIndices : null
    );
    creatorQList.replaceChildren();

    qs.forEach((item, i) => {
      const val = state.creatorVals[i];
      const isEditing = state.editingIdx === i;

      const card = document.createElement('div');
      card.className = 'q-card';

      const top = document.createElement('div');
      top.className = 'q-top';

      const titleWrap = document.createElement('div');
      titleWrap.className = 'q-title-wrap';
      const numBadge = document.createElement('span');
      numBadge.className = 'q-num';
      numBadge.textContent = String(i + 1);
      const titleDiv = document.createElement('div');
      titleDiv.className = 'q-title';
      titleDiv.textContent = item.q;
      titleWrap.append(numBadge, titleDiv);

      const actions = document.createElement('div');
      actions.className = 'q-actions';
      const valBadge = document.createElement('span');
      valBadge.className = 'val-badge';
      valBadge.id = `cVal_${i}`;
      valBadge.textContent = String(val);

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'icon-btn' + (isEditing ? ' is-editing' : '');
      editBtn.setAttribute('aria-label', `${t.editBtnTitle} ${i + 1}`);
      editBtn.setAttribute('aria-expanded', String(isEditing));
      editBtn.title = t.editBtnTitle;
      editBtn.replaceChildren(makeSvgIcon(isEditing ? ICON_CHECK : ICON_EDIT));
      editBtn.addEventListener('click', () => {
        state.editingIdx = state.editingIdx === i ? -1 : i;
        renderCreatorQuestions();
      });

      actions.append(valBadge, editBtn);
      top.append(titleWrap, actions);

      const sliderWrap = document.createElement('div');
      sliderWrap.className = 'slider-wrap';
      const slider = document.createElement('input');
      slider.type = 'range';
      slider.min = '0';
      slider.max = '100';
      slider.value = String(val);
      slider.className = 'spectrum-range';
      slider.setAttribute('aria-label', item.q);

      let lastTick = Math.floor(val / 10);
      slider.addEventListener('input', e => {
        const v = clampScore(e.target.value);
        state.creatorVals[i] = v;
        state.dirty = true;
        valBadge.textContent = String(v);
        if (Math.floor(v / 10) !== lastTick) {
          lastTick = Math.floor(v / 10);
          playTone(320 + v * 3.2, 0.03, 'sine', 0.03);
        }
        saveDraft();
        refreshGeneratedHashIfOpen();
      });

      const poles = document.createElement('div');
      poles.className = 'poles';
      const leftPole = makePoleLabel(item.l, '0', false);
      const rightPole = makePoleLabel(item.r, '100', true);
      poles.append(leftPole, rightPole);
      sliderWrap.append(slider, poles);

      card.append(top, sliderWrap);

      if (isEditing) {
        const editor = document.createElement('div');
        editor.className = 'q-editor';

        const qInput = document.createElement('input');
        qInput.type = 'text';
        qInput.className = 'mini-input';
        qInput.maxLength = 36;
        qInput.value = item.q;
        qInput.placeholder = t.qPlaceholder;
        qInput.setAttribute('aria-label', t.qPlaceholder);

        const row = document.createElement('div');
        row.className = 'q-editor-row';
        const lInput = document.createElement('input');
        lInput.type = 'text';
        lInput.className = 'mini-input';
        lInput.maxLength = 20;
        lInput.value = item.l;
        lInput.placeholder = t.lPlaceholder;
        lInput.setAttribute('aria-label', t.lPlaceholder);

        const rInput = document.createElement('input');
        rInput.type = 'text';
        rInput.className = 'mini-input';
        rInput.maxLength = 20;
        rInput.value = item.r;
        rInput.placeholder = t.rPlaceholder;
        rInput.setAttribute('aria-label', t.rPlaceholder);

        const ensureCustom = () => {
          if (!state.customQs) {
            state.customQs = getQuestionsFor(
              state.packId,
              null,
              state.isMix ? state.mixIndices : null
            ).map(q => ({ ...q }));
            state.customEdited = true;
          }
          state.dirty = true;
        };

        qInput.addEventListener('input', e => {
          ensureCustom();
          state.customQs[i].q = e.target.value;
          titleDiv.textContent = e.target.value || '…';
          slider.setAttribute('aria-label', e.target.value || t.qPlaceholder);
          saveDraft();
          refreshGeneratedHashIfOpen();
        });
        lInput.addEventListener('input', e => {
          ensureCustom();
          state.customQs[i].l = e.target.value;
          leftPole.replaceChildren(
            Object.assign(document.createElement('span'), { className: 'pole-num', textContent: '0' }),
            document.createTextNode(e.target.value)
          );
          saveDraft();
          refreshGeneratedHashIfOpen();
        });
        rInput.addEventListener('input', e => {
          ensureCustom();
          state.customQs[i].r = e.target.value;
          rightPole.replaceChildren(
            document.createTextNode(e.target.value),
            Object.assign(document.createElement('span'), { className: 'pole-num', textContent: '100' })
          );
          saveDraft();
          refreshGeneratedHashIfOpen();
        });

        const foot = document.createElement('div');
        foot.className = 'q-editor-foot';
        const doneBtn = document.createElement('button');
        doneBtn.type = 'button';
        doneBtn.className = 'mini-pill';
        doneBtn.textContent = t.doneEdit;
        doneBtn.addEventListener('click', () => {
          state.editingIdx = -1;
          renderCreatorQuestions();
        });
        foot.append(doneBtn);

        row.append(lInput, rInput);
        editor.append(qInput, row, foot);
        card.append(editor);
      }

      creatorQList.append(card);
    });
  }

  /* ========================
     8. GUESSER B FLOW
     ======================== */
  let lastBTick = 5;

  function enterGuesserMode(quizObj, fromExternal = false) {
    state.activeQuiz = quizObj;
    state.enteredFromExternal = Boolean(fromExternal);
    state.guessVals = [50, 50, 50, 50, 50];
    state.guessStep = 0;
    lastBTick = 5;
    setView('guesser');
    renderGuesser();
  }

  function getFeelTag(v) {
    const tags = (GAME_I18N[state.lang] || GAME_I18N.en).feelTags;
    if (v <= 18) return tags[0];
    if (v <= 40) return tags[1];
    if (v <= 60) return tags[2];
    if (v <= 82) return tags[3];
    return tags[4];
  }

  function renderGuesser() {
    const t = messages[state.lang];
    const x = GAME_I18N[state.lang] || GAME_I18N.en;
    const quiz = state.activeQuiz;
    if (!quiz) return;
    const qs = getQuestionsFor(quiz.packId, quiz.customQs, quiz.mixIndices);
    const step = state.guessStep;
    const item = qs[step];
    const val = state.guessVals[step];
    lastBTick = Math.floor(val / 10);

    el('guesserAvatar').textContent = (quiz.name || 'M').slice(0, 1).toUpperCase();
    el('guesserHeading').textContent = x.challengeTitle(quiz.name);
    el('guesserSub').textContent = x.challengeSub(quiz.name);

    const dotsWrap = el('progressDots');
    dotsWrap.replaceChildren();
    for (let idx = 0; idx < 5; idx++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'p-dot' + (idx === step ? ' active' : (idx < step ? ' done' : ''));
      dot.setAttribute('aria-label', `${idx + 1} / 5`);
      dot.addEventListener('click', () => {
        state.guessStep = idx;
        renderGuesser();
      });
      dotsWrap.append(dot);
    }

    el('progressLabel').textContent = `${step + 1} / 5`;
    el('bQNum').textContent = String(step + 1);
    el('bQTitle').textContent = item.q;
    el('bBigVal').textContent = String(val);
    el('bFeelTag').textContent = getFeelTag(val);
    const bSlider = el('bSlider');
    bSlider.value = String(val);
    bSlider.setAttribute('aria-label', item.q);

    el('bPoleLeft').replaceChildren(
      Object.assign(document.createElement('span'), { className: 'pole-num', textContent: '0' }),
      document.createTextNode(item.l)
    );
    el('bPoleRight').replaceChildren(
      document.createTextNode(item.r),
      Object.assign(document.createElement('span'), { className: 'pole-num', textContent: '100' })
    );

    el('bPrevBtn').disabled = step === 0;
    const nextBtn = el('bNextBtn');
    if (step === 4) {
      nextBtn.textContent = t.revealBtn;
    } else {
      nextBtn.textContent = state.lang === 'ar' ? `← ${t.nextQ}` : `${t.nextQ} →`;
    }

    const backLabel = el('backToCreatorText');
    if (backLabel) {
      backLabel.textContent = state.enteredFromExternal ? t.makeOwnQuiz : t.backEdit;
    }
  }

  /* ========================
     9. RESULT CALCULATION & SAFE RENDER
     ======================== */
  function computeResults() {
    const quiz = state.activeQuiz;
    const qs = getQuestionsFor(quiz.packId, quiz.customQs, quiz.mixIndices);
    const rows = qs.map((qObj, i) => {
      const a = clampScore(quiz.vals[i]);
      const b = clampScore(state.guessVals[i]);
      const diff = Math.abs(a - b);
      return { ...qObj, a, b, diff, idx: i };
    });
    const avgDiff = rows.reduce((s, r) => s + r.diff, 0) / 5;
    const score = Math.round(Math.max(0, Math.min(100, 100 - avgDiff)));

    let best = rows[0];
    let worst = rows[0];
    for (const r of rows) {
      if (r.diff < best.diff) best = r;
      if (r.diff > worst.diff) worst = r;
    }

    const tiers = (GAME_I18N[state.lang] || GAME_I18N.en).tiers;
    const tier = tiers.find(tr => score >= tr.min) || tiers[tiers.length - 1];
    return { rows, score, best, worst, tier };
  }

  function renderResult(animate = true) {
    const t = messages[state.lang];
    const x = GAME_I18N[state.lang] || GAME_I18N.en;
    const quiz = state.activeQuiz;
    const nameA = sanitizeName(quiz.name, 'Momo');
    const nameB = sanitizeName(guesserNameInput.value || state.guesserName, 'Alex');
    state.guesserName = nameB;

    const res = computeResults();
    el('resultPair').textContent = `${nameA} ✕ ${nameB}`;
    el('tierBadge').textContent = `${res.tier.emoji} ${res.tier.name}`;

    // Safe DOM construction (prevents XSS from custom #c= or #s= or #m= hashes)
    const parts = x.roastParts(nameA, nameB, res.best.q, res.best.diff, res.worst.q, res.worst.diff, res.score);
    const roastBox = el('roastBox');
    roastBox.replaceChildren(
      document.createTextNode(parts.lead),
      document.createElement('br'),
      document.createTextNode(parts.bestLabel),
      Object.assign(document.createElement('strong'), { textContent: parts.bestQuoted }),
      document.createTextNode(parts.bestTail),
      document.createElement('br'),
      document.createTextNode(parts.worstLabel),
      Object.assign(document.createElement('strong'), { textContent: parts.worstQuoted }),
      document.createTextNode(parts.worstTail)
    );

    if (quiz.mixIndices) {
      const mixCopy = MIX_META[state.lang] || MIX_META.en;
      el('resultPackLabel').textContent = mixCopy.name;
    } else {
      const pid = Math.max(0, Math.min(PACK_META.length - 1, quiz.packId));
      const langPacks = PACK_I18N[state.lang] || PACK_I18N.en;
      el('resultPackLabel').textContent = langPacks[pid].name;
    }
    el('legendA').textContent = `${nameA} · ${t.realAns}`;
    el('legendB').textContent = `${nameB} · ${t.guessAns}`;

    if (animate && !prefersReducedMotion()) {
      animateScore(res.score);
      playChime();
      if (res.score >= 65) launchConfetti();
    } else {
      el('scoreBig').textContent = `${res.score}%`;
      if (animate) playChime();
    }

    const compareList = el('compareList');
    compareList.replaceChildren();
    for (const r of res.rows) {
      const isBest = r.idx === res.best.idx;
      const isWorst = r.idx === res.worst.idx && res.worst.diff > res.best.diff;
      const isNear = Math.abs(r.a - r.b) <= 3;
      const leftPct = Math.min(r.a, r.b);
      const widthPct = Math.max(2, Math.abs(r.a - r.b));

      const item = document.createElement('div');
      item.className = 'compare-item' + (isBest ? ' best' : (isWorst ? ' worst' : ''));

      const head = document.createElement('div');
      head.className = 'compare-head';
      const qDiv = document.createElement('div');
      qDiv.className = 'compare-q';
      qDiv.textContent = `${r.idx + 1}. ${r.q}`;

      const pill = document.createElement('span');
      pill.className = 'diff-pill' + (isBest ? ' hit' : (isWorst ? ' miss' : ''));
      pill.textContent = isBest
        ? `${t.bestTag} · ${r.diff === 0 ? t.diffExact : x.diffClose(r.diff)}`
        : isWorst
        ? `${t.worstTag} · ${x.diffClose(r.diff)}`
        : (r.diff <= 5 ? t.diffExact : x.diffClose(r.diff));
      head.append(qDiv, pill);

      const trackWrap = document.createElement('div');
      trackWrap.className = 'track-wrap';
      const trackBar = document.createElement('div');
      trackBar.className = 'track-bar';

      const bridge = document.createElement('div');
      bridge.className = 'track-bridge';
      bridge.style.left = `${leftPct}%`;
      bridge.style.width = `${widthPct}%`;

      const pinA = document.createElement('div');
      pinA.className = 'pin pin-a' + (isNear ? ' near' : '');
      pinA.style.left = `${r.a}%`;
      const tagA = document.createElement('span');
      tagA.className = 'pin-tag' + (r.a < 10 ? ' edge-left' : (r.a > 90 ? ' edge-right' : ''));
      tagA.textContent = String(r.a);
      pinA.append(tagA);

      const pinB = document.createElement('div');
      pinB.className = 'pin pin-b' + (isNear ? ' near' : '');
      pinB.style.left = `${r.b}%`;
      const tagB = document.createElement('span');
      tagB.className = 'pin-tag' + (r.b < 10 ? ' edge-left' : (r.b > 90 ? ' edge-right' : ''));
      tagB.textContent = String(r.b);
      pinB.append(tagB);

      trackBar.append(bridge, pinA, pinB);
      trackWrap.append(trackBar);

      const poles = document.createElement('div');
      poles.className = 'poles';
      const pl = document.createElement('span');
      pl.className = 'pole-left';
      pl.textContent = r.l;
      const pr = document.createElement('span');
      pr.className = 'pole-right';
      pr.textContent = r.r;
      poles.append(pl, pr);

      item.append(head, trackWrap, poles);
      compareList.append(item);
    }
  }

  function animateScore(target) {
    const scoreEl = el('scoreBig');
    const start = performance.now();
    const dur = 760;
    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      scoreEl.textContent = `${Math.round(target * eased)}%`;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ========================
     10. CANVAS 9:16 IG STORY EXPORT
     ======================== */
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function truncateCanvasText(ctx, text, maxW) {
    const s = String(text || '');
    if (ctx.measureText(s).width <= maxW) return s;
    let out = s;
    while (out.length > 1 && ctx.measureText(out + '…').width > maxW) {
      out = out.slice(0, -1);
    }
    return out + '…';
  }

  function wrapCanvasText(ctx, text, maxW, maxLines) {
    const clean = String(text || '').trim();
    if (!clean) return [];
    const lines = [];
    let current = '';
    const tokens = clean.includes(' ') ? clean.split(/(\s+)/) : Array.from(clean);
    for (const tok of tokens) {
      const next = current + tok;
      if (current && ctx.measureText(next.trim()).width > maxW) {
        lines.push(current.trim());
        current = tok.trimStart();
        if (lines.length >= maxLines - 1) break;
      } else {
        current = next;
      }
    }
    const consumedLen = lines.join('').length;
    if (lines.length < maxLines && current.trim()) {
      const rest = lines.length === maxLines - 1
        ? clean.slice(Math.max(0, clean.indexOf(current.trim(), consumedLen))).trim() || current.trim()
        : current.trim();
      lines.push(truncateCanvasText(ctx, rest, maxW));
    }
    return lines.slice(0, maxLines);
  }

  function generateStoryPng() {
    const t = messages[state.lang];
    const x = GAME_I18N[state.lang] || GAME_I18N.en;
    const isRtl = state.lang === 'ar';
    const quiz = state.activeQuiz;
    const nameA = sanitizeName(quiz.name, 'Momo');
    const nameB = sanitizeName(state.guesserName, 'Alex');
    const res = computeResults();
    const roast = x.roastParts(nameA, nameB, res.best.q, res.best.diff, res.worst.q, res.worst.diff, res.score);

    const W = 1080;
    const H = 1920;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if ('direction' in ctx) ctx.direction = isRtl ? 'rtl' : 'ltr';
    const fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans TC", "PingFang TC", sans-serif';

    // Warm editorial paper canvas with refined berry header
    ctx.fillStyle = '#faf7f8';
    ctx.fillRect(0, 0, W, H);

    const headerGrad = ctx.createLinearGradient(0, 0, W, 620);
    headerGrad.addColorStop(0, '#2a1522');
    headerGrad.addColorStop(1, '#4c1432');
    roundRect(ctx, 48, 48, W - 96, 600, 44);
    ctx.fillStyle = headerGrad;
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.74)';
    ctx.font = `700 28px ${fontFamily}`;
    ctx.fillText(truncateCanvasText(ctx, t.storyHeader, W - 160), W / 2, 112);

    // Pair Pill
    ctx.font = `800 30px ${fontFamily}`;
    const pairText = truncateCanvasText(ctx, `${nameA}  ✕  ${nameB}`, 580);
    const pillW = Math.max(340, ctx.measureText(pairText).width + 80);
    roundRect(ctx, W / 2 - pillW / 2, 140, pillW, 58, 29);
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText(pairText, W / 2, 180);

    // Big Score
    ctx.fillStyle = '#ffffff';
    ctx.font = `900 164px ${fontFamily}`;
    ctx.fillText(`${res.score}%`, W / 2, 356);

    // Tier Badge
    roundRect(ctx, 140, 386, W - 280, 68, 34);
    ctx.fillStyle = '#be185d';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 31px ${fontFamily}`;
    ctx.fillText(truncateCanvasText(ctx, `${res.tier.emoji} ${res.tier.name}`, W - 320), W / 2, 431);

    // Roast lead punchline inside header card
    roundRect(ctx, 92, 476, W - 184, 142, 24);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fill();
    ctx.fillStyle = '#fdf2f6';
    ctx.font = `700 30px ${fontFamily}`;
    const roastLines = wrapCanvasText(ctx, roast.lead, W - 248, 2);
    if (roastLines.length === 1) {
      ctx.fillText(roastLines[0], W / 2, 558);
    } else if (roastLines.length >= 2) {
      ctx.fillText(roastLines[0], W / 2, 536);
      ctx.fillText(roastLines[1], W / 2, 582);
    }

    // Spectrum card
    roundRect(ctx, 48, 678, W - 96, 1054, 40);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(31, 26, 36, 0.1)';
    ctx.stroke();

    // Legend
    ctx.textAlign = 'left';
    ctx.fillStyle = '#be185d';
    ctx.beginPath(); ctx.arc(116, 742, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1f1a24';
    ctx.font = `700 26px ${fontFamily}`;
    ctx.fillText(truncateCanvasText(ctx, `${nameA} · ${t.realAns}`, 390), 142, 751);

    ctx.fillStyle = '#0e7490';
    ctx.beginPath(); ctx.arc(566, 742, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1f1a24';
    ctx.fillText(truncateCanvasText(ctx, `${nameB} · ${t.guessAns}`, 390), 592, 751);

    // 5 Rows
    res.rows.forEach((r, idx) => {
      const yBase = 830 + idx * 178;
      const xStart = 104;
      const xEnd = W - 104;
      const trackW = xEnd - xStart;

      ctx.textAlign = isRtl ? 'right' : 'left';
      ctx.fillStyle = '#1f1a24';
      ctx.font = `800 29px ${fontFamily}`;
      ctx.fillText(
        truncateCanvasText(ctx, `${idx + 1}. ${r.q}`, trackW - 150),
        isRtl ? xEnd : xStart,
        yBase
      );

      const isBest = idx === res.best.idx;
      const isWorst = idx === res.worst.idx && res.worst.diff > res.best.diff;
      ctx.textAlign = isRtl ? 'left' : 'right';
      ctx.fillStyle = isBest ? '#047857' : (isWorst ? '#be123c' : '#5b21b6');
      ctx.font = `800 25px ${fontFamily}`;
      ctx.fillText(
        isBest ? `±${r.diff} ★` : `±${r.diff}`,
        isRtl ? xStart : xEnd,
        yBase
      );

      const ty = yBase + 50;
      roundRect(ctx, xStart, ty - 9, trackW, 18, 9);
      ctx.fillStyle = '#f1edf2';
      ctx.fill();

      const xa = xStart + (r.a / 100) * trackW;
      const xb = xStart + (r.b / 100) * trackW;
      const bx = Math.min(xa, xb);
      const bw = Math.max(12, Math.abs(xa - xb));
      roundRect(ctx, bx, ty - 9, bw, 18, 9);
      const brGrad = ctx.createLinearGradient(bx, ty, bx + bw, ty);
      brGrad.addColorStop(0, '#be185d');
      brGrad.addColorStop(1, '#0e7490');
      ctx.fillStyle = brGrad;
      ctx.fill();

      const nearOffset = Math.abs(r.a - r.b) <= 3 ? 6 : 0;

      ctx.beginPath(); ctx.arc(xb, ty + nearOffset, 19, 0, Math.PI * 2);
      ctx.fillStyle = '#0e7490'; ctx.fill();
      ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; ctx.stroke();

      ctx.beginPath(); ctx.arc(xa, ty - nearOffset, 19, 0, Math.PI * 2);
      ctx.fillStyle = '#be185d'; ctx.fill();
      ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; ctx.stroke();

      // Numeric labels near pins
      ctx.font = `800 20px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#9d174d';
      ctx.fillText(String(r.a), Math.max(xStart + 18, Math.min(xEnd - 18, xa)), ty - 28);
      ctx.fillStyle = '#0e7490';
      ctx.fillText(String(r.b), Math.max(xStart + 18, Math.min(xEnd - 18, xb)), ty + 42);

      // Pole labels (axis stays 0=left, 100=right to match pin positions)
      ctx.font = `600 22px ${fontFamily}`;
      ctx.fillStyle = '#665e6f';
      ctx.textAlign = 'left';
      ctx.fillText(truncateCanvasText(ctx, r.l, trackW * 0.44), xStart, ty + 76);
      ctx.textAlign = 'right';
      ctx.fillText(truncateCanvasText(ctx, r.r, trackW * 0.44), xEnd, ty + 76);
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = '#1f1a24';
    ctx.font = `800 33px ${fontFamily}`;
    ctx.fillText(truncateCanvasText(ctx, t.storyFooter, W - 120), W / 2, 1806);
    ctx.fillStyle = '#665e6f';
    ctx.font = `600 24px ${fontFamily}`;
    ctx.fillText(truncateCanvasText(ctx, t.storySub, W - 120), W / 2, 1858);

    return canvas.toDataURL('image/png');
  }

  /* ========================
     11. CONFETTI
     ======================== */
  function launchConfetti() {
    const canvas = el('confettiCanvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const colors = ['#be185d', '#3730a3', '#0e7490', '#d97706', '#047857', '#e11d48'];
    const pieces = Array.from({ length: 56 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 140,
      w: 7 + Math.random() * 7,
      h: 5 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 4,
      vy: 3 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    let frame = 0;
    function step() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        p.vy += 0.06;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      frame++;
      if (frame < 120) requestAnimationFrame(step);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(step);
  }

  /* ========================
     12. CLIPBOARD HELPER
     ======================== */
  function copyText(text, okMsg, onDone) {
    const done = ok => {
      showToast(ok ? okMsg : messages[state.lang].copyFailed);
      if (typeof onDone === 'function') onDone(ok);
    };
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.append(ta);
      ta.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch {}
      ta.remove();
      done(copied);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => done(true), fallback);
    } else {
      fallback();
    }
  }

  function buildShareUrl(hash) {
    return location.href.split('#')[0] + hash;
  }

  /* ========================
     13. EVENT BINDINGS
     ======================== */
  languageSelect.onchange = () => {
    langChoice = matchLanguage(languageSelect.value);
    try {
      if (langChoice) localStorage.setItem(LANG_KEY, langChoice);
      else localStorage.removeItem(LANG_KEY);
    } catch {}
    if (location.protocol !== 'file:') {
      const url = new URL(location.href);
      url.searchParams.delete('lang');
      history.replaceState(null, '', url);
    }
    applyI18n();
  };

  window.addEventListener('languagechange', () => {
    if (!langChoice) applyI18n();
  });

  el('help').onclick = () => helpDialog.showModal();

  const shareAppBtn = el('shareAppBtn');
  if (shareAppBtn) {
    shareAppBtn.addEventListener('click', async () => {
      const t = messages[state.lang];
      const cleanUrl = OFFICIAL_APP_URL;
      if (typeof navigator.share === 'function') {
        try {
          await navigator.share({ title: 'SyncCheck', text: t.shareAppText, url: cleanUrl });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      copyText(cleanUrl, t.shareAppCopied, ok => {
        showShareStatus(ok ? t.shareAppCopied : t.copyFailed);
      });
      playTone(640, 0.05);
    });
  }

  el('soundToggle').addEventListener('click', () => {
    soundOn = !soundOn;
    try { localStorage.setItem(SOUND_KEY, soundOn ? '1' : '0'); } catch {}
    updateSoundButton();
    if (soundOn) playTone(580, 0.06);
  });

  creatorNameInput.addEventListener('input', e => {
    state.creatorName = e.target.value.slice(0, 12);
    state.dirty = true;
    saveDraft();
    refreshGeneratedHashIfOpen();
  });

  guesserNameInput.addEventListener('input', e => {
    state.guesserName = e.target.value.slice(0, 12);
  });

  el('resetPackBtn').addEventListener('click', () => {
    const shouldOfferUndo = state.dirty || state.customEdited;
    const prevSnap = shouldOfferUndo ? captureCreatorSnapshot() : null;
    state.creatorVals = state.isMix && state.mixIndices
      ? defaultValsForMix(state.mixIndices)
      : [...PACK_META[state.packId].defaults];
    state.customEdited = false;
    state.customQs = null;
    state.editingIdx = -1;
    state.dirty = false;
    shareBox.classList.add('hidden');
    saveDraft();
    renderCreatorQuestions();
    showToast(messages[state.lang].resetDone, prevSnap ? {
      onUndo: () => restoreCreatorSnapshot(prevSnap)
    } : {});
    playTone(440, 0.06);
  });

  el('generateBtn').addEventListener('click', () => {
    state.creatorName = creatorNameInput.value.trim().slice(0, 12);
    state.generatedHash = buildCurrentCreatorHash();
    saveDraft();
    try { history.replaceState(null, '', state.generatedHash); } catch {}
    shareBox.classList.remove('hidden');
    playChime();
    shareBox.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
  });

  el('shareQuizBtn').addEventListener('click', async () => {
    refreshGeneratedHashIfOpen();
    const url = buildShareUrl(state.generatedHash);
    const t = messages[state.lang];
    const x = GAME_I18N[state.lang] || GAME_I18N.en;
    const creator = sanitizeName(state.creatorName, 'Momo');
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'SyncCheck',
          text: x.challengeTitle(creator),
          url
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    copyText(url, t.copied);
    playTone(660, 0.06);
  });

  el('copyLinkBtn').addEventListener('click', () => {
    refreshGeneratedHashIfOpen();
    copyText(buildShareUrl(state.generatedHash), messages[state.lang].copied);
    playTone(660, 0.06);
  });

  el('simulateBBtn').addEventListener('click', () => {
    refreshGeneratedHashIfOpen();
    const parsed = parseQuizHash(state.generatedHash);
    playTone(580, 0.07);
    enterGuesserMode(parsed || {
      packId: state.packId,
      vals: [...state.creatorVals],
      name: sanitizeName(state.creatorName, 'Momo'),
      customQs: resolveCustomQs(state.packId, state.customQs, state.isMix ? state.mixIndices : null),
      mixIndices: state.isMix ? state.mixIndices : null
    }, false);
  });

  el('bSlider').addEventListener('input', e => {
    const v = clampScore(e.target.value);
    state.guessVals[state.guessStep] = v;
    el('bBigVal').textContent = String(v);
    el('bFeelTag').textContent = getFeelTag(v);
    if (Math.floor(v / 10) !== lastBTick) {
      lastBTick = Math.floor(v / 10);
      playTone(340 + v * 3.4, 0.03, 'sine', 0.03);
    }
  });

  el('bPrevBtn').addEventListener('click', () => {
    if (state.guessStep > 0) {
      state.guessStep--;
      playTone(420, 0.05);
      renderGuesser();
    }
  });

  el('bNextBtn').addEventListener('click', () => {
    if (state.guessStep < 4) {
      state.guessStep++;
      playTone(580, 0.05);
      renderGuesser();
    } else {
      setView('result');
      renderResult(true);
    }
  });

  el('backToCreatorBtn').addEventListener('click', () => {
    try { history.replaceState(null, '', location.pathname + location.search); } catch {}
    setView('creator');
  });

  el('exportStoryBtn').addEventListener('click', () => {
    const dataUrl = generateStoryPng();
    state.lastStoryDataUrl = dataUrl;
    el('storyImg').setAttribute('src', dataUrl);
    el('downloadStoryLink').setAttribute('href', dataUrl);

    // Enable native Web Share button only when the browser supports sharing PNG files
    shareStoryBtn.classList.add('hidden');
    if (navigator.canShare && navigator.share && typeof File === 'function') {
      try {
        const probe = new File([new Blob(['x'], { type: 'image/png' })], 'synccheck-story.png', { type: 'image/png' });
        if (navigator.canShare({ files: [probe] })) {
          shareStoryBtn.classList.remove('hidden');
        }
      } catch {}
    }

    lastFocusBeforeModal = document.activeElement;
    storyModal.classList.add('open');
    el('closeModalBtn').focus({ preventScroll: true });
    playTone(680, 0.07);
  });

  shareStoryBtn.addEventListener('click', async () => {
    if (!state.lastStoryDataUrl) return;
    try {
      const bin = atob(state.lastStoryDataUrl.split(',')[1]);
      const arr = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
      const file = new File([arr], 'synccheck-story.png', { type: 'image/png' });
      await navigator.share({ files: [file], title: 'SyncCheck' });
    } catch {}
  });

  let lastFocusBeforeModal = null;
  function closeStoryModal() {
    storyModal.classList.remove('open');
    if (lastFocusBeforeModal && typeof lastFocusBeforeModal.focus === 'function') {
      lastFocusBeforeModal.focus({ preventScroll: true });
      lastFocusBeforeModal = null;
    }
  }
  el('closeModalBtn').addEventListener('click', closeStoryModal);
  el('closeModalBtn2').addEventListener('click', closeStoryModal);
  storyModal.addEventListener('click', e => { if (e.target === storyModal) closeStoryModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && storyModal.classList.contains('open')) {
      closeStoryModal();
      return;
    }
    if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) return;
      if (helpDialog.open || storyModal.classList.contains('open')) return;
      e.preventDefault();
      helpDialog.showModal();
    }
  });

  el('counterBtn').addEventListener('click', () => {
    state.creatorName = sanitizeName(state.guesserName, '');
    creatorNameInput.value = state.creatorName;
    if (state.activeQuiz.mixIndices) {
      const freshMix = drawMixIndices();
      state.isMix = true;
      state.mixIndices = freshMix;
      state.creatorVals = defaultValsForMix(freshMix);
    } else {
      const nextPack = (state.activeQuiz.packId + 1) % PACK_META.length;
      state.packId = nextPack;
      state.isMix = false;
      state.mixIndices = null;
      state.creatorVals = [...PACK_META[nextPack].defaults];
    }
    state.customEdited = false;
    state.customQs = null;
    state.editingIdx = -1;
    state.dirty = false;
    shareBox.classList.add('hidden');
    saveDraft();
    try { history.replaceState(null, '', location.pathname + location.search); } catch {}
    renderPacks();
    renderCreatorQuestions();
    setView('creator');
    playTone(620, 0.07);
  });

  el('replayGuessBtn').addEventListener('click', () => {
    enterGuesserMode(state.activeQuiz, state.enteredFromExternal);
  });

  el('copyScoreTextBtn').addEventListener('click', () => {
    const res = computeResults();
    const x = GAME_I18N[state.lang] || GAME_I18N.en;
    const nameA = sanitizeName(state.activeQuiz.name, 'Momo');
    const nameB = sanitizeName(state.guesserName, 'Alex');
    const txt = x.shareText(
      nameA,
      nameB,
      res.score,
      res.tier.name,
      res.best.q,
      res.best.diff,
      res.worst.q,
      res.worst.diff
    );
    copyText(txt, messages[state.lang].copiedText);
  });

  el('copyQuizFromResultBtn').addEventListener('click', () => {
    const q = state.activeQuiz;
    const h = buildQuizHash(q.packId, q.vals, q.name, q.customQs, q.mixIndices);
    copyText(buildShareUrl(h), messages[state.lang].copied);
  });

  window.addEventListener('hashchange', () => {
    const urlPack = new URLSearchParams(location.search).get('pack');
    if (urlPack !== null && /^\d+$/.test(urlPack)) {
      const pid = Number(urlPack);
      if (pid >= 0 && pid < PACK_META.length) {
        state.packId = pid;
        state.isMix = false;
        state.mixIndices = null;
        state.creatorVals = [...PACK_META[pid].defaults];
      }
    }
    const incoming = parseQuizHash(location.hash);
    if (incoming) {
      state.generatedHash = location.hash;
      enterGuesserMode(incoming, true);
    }
  });

  /* ========================
     14. INIT
     ======================== */
  try {
    loadDraft();
    creatorNameInput.value = state.creatorName;
    applyI18n();

    const incoming = parseQuizHash(location.hash);
    if (incoming) {
      state.generatedHash = location.hash;
      enterGuesserMode(incoming, true);
    } else {
      setView('creator', false);
    }
  } catch {
    showErrorFallback();
  }
})();
