'use strict';

(() => {
  /* ========================
     1. STORAGE KEYS & BETA UI LANGUAGE
     ======================== */
  const LANG_KEY = 'sync-check.language';
  const SOUND_KEY = 'sync-check.sound';
  const DRAFT_KEY = 'sync-check.draft';
  const UI_LANGS = ['en', 'zh-TW'];

  const EXTRA_I18N = {
    en: {
      pageTitle: 'SyncCheck — Telepathy Spectrum Quiz',
      feelTags: ['Hard Left', 'Leaning Left', 'Dead Center', 'Leaning Right', 'Hard Right'],
      challengeTitle: a => `${a} challenged your telepathy!`,
      challengeSub: a => `Slide the pointer to guess where ${a} actually lands on these 5 spectrums`,
      diffClose: d => `Off by ${d}`,
      tiers: [
        { min: 90, emoji: '💘', name: 'Soulmates · Certified Mind Reader' },
        { min: 78, emoji: '⚡', name: 'Telepathic Duo · Insane Sync' },
        { min: 62, emoji: '🥂', name: 'Good Vibes · Mild Signal Loss' },
        { min: 45, emoji: '🫠', name: 'Plastic Besties · Awkward Silence' },
        { min: 0, emoji: '🛸', name: 'Parallel Universe Strangers' }
      ],
      roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => {
        const lead = score >= 85
          ? `Unreal! ${b} literally has a wiretap inside ${a}'s brain!`
          : score >= 65
          ? `Solid instincts! ${b} knows ${a} well, minus one hilarious blind spot.`
          : `Yikes! Does ${b} even know ${a}? Time for a serious coffee catch-up!`;
        return {
          lead,
          bestLabel: '🎯 Best Hit: ',
          bestQuoted: `"${bestQ}"`,
          bestTail: ` (off by just ${bestD})`,
          worstLabel: '💥 Biggest Wreck: ',
          worstQuoted: `"${worstQ}"`,
          worstTail: ` (off by ${worstD} — total plot twist!)`
        };
      }
    },
    'zh-TW': {
      pageTitle: 'SyncCheck 心電感應光譜考卷',
      feelTags: ['極左死忠派', '偏向左邊', '端水中間派', '偏向右邊', '極右狂熱派'],
      challengeTitle: a => `${a} 向你發起心電感應挑戰！`,
      challengeSub: a => `憑直覺拖動指針，猜猜 ${a} 在這 5 題的真實光譜位置`,
      diffClose: d => `誤差 ±${d}`,
      tiers: [
        { min: 90, emoji: '💘', name: '靈魂伴侶 · 讀心術滿級' },
        { min: 78, emoji: '⚡', name: '心電感應達人 · 默契超標' },
        { min: 62, emoji: '🥂', name: '微醺好搭檔 · 偶爾斷線' },
        { min: 45, emoji: '🫠', name: '塑料情誼警告 · 靠愛發電' },
        { min: 0, emoji: '🛸', name: '平行宇宙陌生人 · 重新認識吧' }
      ],
      roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => {
        const lead = score >= 85
          ? `太扯了！${b} 根本在 ${a} 腦袋裡裝了竊聽器！`
          : score >= 65
          ? `還不錯喔！${b} 對 ${a} 算有兩把刷子，但關鍵時刻還是會踩雷。`
          : `笑死，${b} 確定你們真的熟嗎？這默契建議直接重修！`;
        return {
          lead,
          bestLabel: '🎯 最神準：',
          bestQuoted: `「${bestQ}」`,
          bestTail: `（只差 ${bestD} 分，根本肚子裡的蛔蟲）`,
          worstLabel: '💥 最翻車：',
          worstQuoted: `「${worstQ}」`,
          worstTail: `（誤差高達 ${worstD} 分，完全猜反笑爛）`
        };
      }
    }
  };

  const PACKS = [
    {
      id: 0,
      emoji: '💘',
      name: { 'zh-TW': '情侶靈魂拷問', en: 'Couple Soul Quiz' },
      desc: { 'zh-TW': '冷戰、查手機、黏人度一次攤牌', en: 'Fights, phones & clinginess' },
      defaults: [22, 78, 86, 35, 68],
      questions: [
        {
          'zh-TW': { q: '吵架冷戰極限', l: '3 分鐘就哄', r: '撐到世界末日' },
          en: { q: 'Silent Treatment Limit', l: 'Make up in 3 min', r: 'Until the apocalypse' }
        },
        {
          'zh-TW': { q: '對香菜的愛恨值', l: '死敵 0 容忍', r: '靈魂伴侶加爆' },
          en: { q: 'Cilantro Love / Hate', l: 'Mortal enemy', r: 'Soulmate, pile it on' }
        },
        {
          'zh-TW': { q: '中樂透一億的第一念頭', l: '全存定存不說', r: '明天離職環遊世界' },
          en: { q: 'Win $10M Lottery', l: 'Quietly invest all', r: 'Quit tomorrow & fly' }
        },
        {
          'zh-TW': { q: '訊息已讀不回忍耐度', l: '10 分鐘開始腦補', r: '三天沒回也無感' },
          en: { q: 'Left on Read Tolerance', l: 'Spiral in 10 min', r: 'Chill for 3 days' }
        },
        {
          'zh-TW': { q: '旅遊行程安排風格', l: '隨緣睡到自然醒', r: 'Excel 精準到分鐘' },
          en: { q: 'Vacation Planning Style', l: 'Pure vibes & naps', r: 'Minute-by-minute Excel' }
        }
      ]
    },
    {
      id: 1,
      emoji: '👯‍♀️',
      name: { 'zh-TW': '閨蜜死黨互損', en: 'Bestie Roast' },
      desc: { 'zh-TW': '遲到、社牛社恐、八卦雷達', en: 'Lateness, drama & social battery' },
      defaults: [82, 30, 91, 18, 74],
      questions: [
        {
          'zh-TW': { q: '說「我快到了」的真實狀態', l: '已經在樓下等', r: '剛洗完頭還沒出門' },
          en: { q: '"I\'m 5 Min Away" Reality', l: 'Already waiting outside', r: 'Just out of shower' }
        },
        {
          'zh-TW': { q: '聚會電力耗盡的速度', l: '1 小時就想逃回家', r: '續攤到天亮都不累' },
          en: { q: 'Social Battery Life', l: 'Escape after 1 hr', r: 'Afterparty till dawn' }
        },
        {
          'zh-TW': { q: '聽到驚天八卦的嘴嚴程度', l: '帶進棺材絕不說', r: '5 分鐘內全群組知道' },
          en: { q: 'Keeping Juicy Secrets', l: 'Take it to the grave', r: 'Group chat knows in 5m' }
        },
        {
          'zh-TW': { q: '凌晨兩點網購的衝動程度', l: '冷靜關閉視窗', r: '閉眼刷卡明天再說' },
          en: { q: '2 AM Impulse Shopping', l: 'Close tab peacefully', r: 'One-click checkout' }
        },
        {
          'zh-TW': { q: '被前任半夜傳「睡了嗎」的反應', l: '秒封鎖加截圖吐槽', r: '心軟回「怎麼了」' },
          en: { q: 'Ex Texts "U Up?" at 2 AM', l: 'Instant block & roast', r: 'Reply "What\'s up?"' }
        }
      ]
    },
    {
      id: 2,
      emoji: '🌶️',
      name: { 'zh-TW': '吃貨與生活怪癖', en: 'Foodie & Quirks' },
      desc: { 'zh-TW': '火鍋芋頭、披薩鳳梨、鬧鐘地獄', en: 'Pineapple pizza, alarms & hotpot' },
      defaults: [88, 12, 65, 92, 40],
      questions: [
        {
          'zh-TW': { q: '火鍋裡放芋頭的立場', l: '邪教必須立法禁止', r: '煮爛融進湯底最神' },
          en: { q: 'Pineapple on Pizza', l: 'Illegal culinary crime', r: 'Sweet & savory heaven' }
        },
        {
          'zh-TW': { q: '早上起床設鬧鐘的數量', l: '1 個秒醒自律王者', r: '15 個間隔 3 分鐘' },
          en: { q: 'Morning Alarm Count', l: '1 alarm, instant rise', r: '15 alarms, 3 min apart' }
        },
        {
          'zh-TW': { q: '吃薯條配番茄醬的方式', l: '整包擠滿沾好沾滿', r: '純原味派絕不沾醬' },
          en: { q: 'Fries & Ketchup Method', l: 'Drown them in sauce', r: 'Pure salt, zero dip' }
        },
        {
          'zh-TW': { q: '手機電量剩多少會開始焦慮', l: '掉到 60% 就找插頭', r: '剩 2% 還在滑限動' },
          en: { q: 'Phone Battery Anxiety', l: 'Panic at 60%', r: 'Scrolling calmly at 2%' }
        },
        {
          'zh-TW': { q: '洗澡時開個人演唱會的音量', l: '安靜速戰速決', r: '小巨蛋安可連唱半小時' },
          en: { q: 'Shower Concert Volume', l: 'Silent speed-run', r: 'Sold-out stadium encore' }
        }
      ]
    }
  ];

  /* ========================
     2. ULTRA-SHORT URL HASH CODEC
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
    return rawQs.map(item => {
      if (!item || typeof item !== 'object') return null;
      const q = String(item.q ?? '').trim().slice(0, 36);
      const l = String(item.l ?? '').trim().slice(0, 20);
      const r = String(item.r ?? '').trim().slice(0, 20);
      if (!q || !l || !r) return null;
      return { q, l, r };
    }).every(Boolean)
      ? rawQs.map(item => ({
        q: String(item.q).trim().slice(0, 36),
        l: String(item.l).trim().slice(0, 20),
        r: String(item.r).trim().slice(0, 20)
      }))
      : null;
  }

  function buildQuizHash(packId, vals, name, customQs) {
    const pid = Math.max(0, Math.min(PACKS.length - 1, Number(packId) || 0));
    const cleanVals = vals.map(clampScore);
    const cleanName = sanitizeName(name, 'Momo');
    const cleanCustom = customQs ? sanitizeCustomQs(customQs) : null;
    if (!cleanCustom) {
      const code6 = encodeVals6(cleanVals);
      const nameTok = /^[A-Za-z0-9_-]{1,12}$/.test(cleanName)
        ? cleanName
        : '~' + utf8ToB64Url(cleanName);
      return `#s=${pid}${code6}.${nameTok}`;
    }
    const payload = { p: pid, v: cleanVals, n: cleanName, q: cleanCustom };
    return `#c=${utf8ToB64Url(JSON.stringify(payload))}`;
  }

  function parseQuizHash(hash) {
    if (!hash || typeof hash !== 'string') return null;
    try {
      if (hash.startsWith('#s=')) {
        const body = hash.slice(3);
        const dot = body.indexOf('.');
        if (dot !== 7) return null;
        const packId = parseInt(body[0], 10);
        if (!Number.isInteger(packId) || packId < 0 || packId >= PACKS.length) return null;
        const vals = decodeVals6(body.slice(1, 7));
        if (!vals) return null;
        const rawName = body.slice(dot + 1);
        if (!rawName || rawName.length > 64) return null;
        const decoded = rawName.startsWith('~') ? b64UrlToUtf8(rawName.slice(1)) : rawName;
        return { packId, vals, name: sanitizeName(decoded, 'Momo'), customQs: null };
      }
      if (hash.startsWith('#c=')) {
        const raw = hash.slice(3);
        if (raw.length > 4096) return null;
        const obj = JSON.parse(b64UrlToUtf8(raw));
        if (!obj || !Array.isArray(obj.v) || obj.v.length !== 5) return null;
        const packId = Number.isInteger(obj.p) && obj.p >= 0 && obj.p < PACKS.length ? obj.p : 0;
        const customQs = sanitizeCustomQs(obj.q);
        return {
          packId,
          vals: obj.v.map(clampScore),
          name: sanitizeName(obj.n, 'Momo'),
          customQs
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
     4. LANGUAGE RESOLUTION
     ======================== */
  function matchUiLang(tag) {
    const matched = matchLanguage(tag);
    if (!matched) return;
    return matched === 'zh-TW' ? 'zh-TW' : 'en';
  }

  let langChoice = matchUiLang(new URLSearchParams(location.search).get('lang'));
  try { langChoice ||= matchUiLang(localStorage.getItem(LANG_KEY)); } catch {}

  function activeLang() {
    if (langChoice && UI_LANGS.includes(langChoice)) return langChoice;
    const detected = detectLanguage(navigator.languages, navigator.language);
    return detected === 'zh-TW' ? 'zh-TW' : 'en';
  }

  /* ========================
     5. STATE & PERSISTENCE
     ======================== */
  const state = {
    lang: activeLang(),
    view: 'creator', // 'creator' | 'guesser' | 'result'
    packId: 0,
    creatorName: '',
    guesserName: '',
    creatorVals: [...PACKS[0].defaults],
    customEdited: false,
    customQs: null,
    editingIdx: -1,
    generatedHash: '',
    activeQuiz: null,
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
      if (Number.isInteger(d.packId) && d.packId >= 0 && d.packId < PACKS.length) {
        state.packId = d.packId;
      }
      if (typeof d.creatorName === 'string') {
        state.creatorName = d.creatorName.slice(0, 12);
      }
      if (Array.isArray(d.creatorVals) && d.creatorVals.length === 5) {
        state.creatorVals = d.creatorVals.map(clampScore);
      } else {
        state.creatorVals = [...PACKS[state.packId].defaults];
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
        packId: state.packId,
        creatorName: state.creatorName,
        creatorVals: state.creatorVals,
        customEdited: state.customEdited,
        customQs: state.customQs
      }));
    } catch {}
  }

  function getQuestionsFor(packId, customQs) {
    if (customQs && customQs.length === 5) return customQs;
    const pid = Math.max(0, Math.min(PACKS.length - 1, packId));
    return PACKS[pid].questions.map(item => ({
      q: item[state.lang].q,
      l: item[state.lang].l,
      r: item[state.lang].r
    }));
  }

  // Expose safe update guard for site.js (never force-reload mid-quiz)
  window.syncCheckCanUpdate = () => state.view === 'creator' && !state.dirty;

  /* ========================
     6. DOM HELPERS
     ======================== */
  const el = id => document.getElementById(id);
  const languageSelect = el('language');
  const helpDialog = el('helpDialog');
  const viewCreator = el('viewCreator');
  const viewGuesser = el('viewGuesser');
  const viewResult = el('viewResult');
  const chipA = el('chipA');
  const chipB = el('chipB');
  const chipR = el('chipR');
  const packGrid = el('packGrid');
  const creatorQList = el('creatorQList');
  const creatorNameInput = el('creatorName');
  const guesserNameInput = el('guesserName');
  const shareBox = el('shareBox');
  const toastEl = el('toast');
  const storyModal = el('storyModal');
  const shareStoryBtn = el('shareStoryBtn');

  el('version').textContent = typeof RELEASE === 'string' ? RELEASE : 'v001';

  // Populate Beta UI language selector (Auto + English + 繁體中文)
  languageSelect.add(new Option('', 'auto'));
  for (const code of UI_LANGS) {
    languageSelect.add(new Option(messages[code].name, code));
  }

  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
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
    btn.textContent = soundOn ? '🔊' : '🔇';
    btn.setAttribute('aria-pressed', String(soundOn));
    btn.setAttribute('aria-label', soundOn ? t.soundOn : t.soundOff);
    btn.title = soundOn ? t.soundOn : t.soundOff;
  }

  function applyI18n() {
    state.lang = activeLang();
    const t = messages[state.lang];
    const x = EXTRA_I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = 'ltr';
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
    if (!shareBox.classList.contains('hidden')) updateShareBoxUI();
  }

  function setView(v, scroll = true) {
    state.view = v;
    viewCreator.classList.toggle('hidden', v !== 'creator');
    viewGuesser.classList.toggle('hidden', v !== 'guesser');
    viewResult.classList.toggle('hidden', v !== 'result');

    chipA.className = 'role-chip' + (v === 'creator' ? ' active-a' : '');
    chipB.className = 'role-chip' + (v === 'guesser' ? ' active-b' : '');
    chipR.className = 'role-chip' + (v === 'result' ? ' active-r' : '');

    if (scroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ========================
     7. CREATOR A RENDERING
     ======================== */
  function refreshGeneratedHashIfOpen() {
    if (shareBox.classList.contains('hidden')) return;
    const creator = sanitizeName(state.creatorName, 'Momo');
    state.generatedHash = buildQuizHash(
      state.packId,
      state.creatorVals,
      creator,
      state.customEdited ? state.customQs : null
    );
    updateShareBoxUI();
  }

  function renderPacks() {
    packGrid.replaceChildren();
    for (const p of PACKS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pack-btn' + (p.id === state.packId ? ' selected' : '');
      btn.setAttribute('aria-pressed', String(p.id === state.packId));

      const em = document.createElement('span');
      em.className = 'pack-emoji';
      em.setAttribute('aria-hidden', 'true');
      em.textContent = p.emoji;

      const textWrap = document.createElement('div');
      const nameDiv = document.createElement('div');
      nameDiv.className = 'pack-name';
      nameDiv.textContent = p.name[state.lang];
      const descDiv = document.createElement('div');
      descDiv.className = 'pack-desc';
      descDiv.textContent = p.desc[state.lang];
      textWrap.append(nameDiv, descDiv);

      btn.append(em, textWrap);
      btn.addEventListener('click', () => {
        state.packId = p.id;
        state.creatorVals = [...p.defaults];
        state.customEdited = false;
        state.customQs = null;
        state.editingIdx = -1;
        state.dirty = true;
        shareBox.classList.add('hidden');
        saveDraft();
        playTone(540, 0.05);
        renderPacks();
        renderCreatorQuestions();
      });
      packGrid.append(btn);
    }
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
    const qs = getQuestionsFor(state.packId, state.customQs);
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
      editBtn.className = 'icon-btn';
      editBtn.setAttribute('aria-label', `${t.editBtnTitle} ${i + 1}`);
      editBtn.setAttribute('aria-expanded', String(isEditing));
      editBtn.title = t.editBtnTitle;
      editBtn.textContent = isEditing ? '✓' : '✏️';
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
            state.customQs = getQuestionsFor(state.packId, null);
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

  function updateShareBoxUI() {
    const t = messages[state.lang];
    const baseUrl = location.href.split('#')[0];
    const shortBase = baseUrl.length > 34 ? '…/' + baseUrl.split('/').filter(Boolean).pop() : baseUrl;
    const preview = el('urlPreviewText');
    const hashSpan = document.createElement('span');
    hashSpan.className = 'hash-highlight';
    hashSpan.textContent = state.generatedHash;
    preview.replaceChildren(document.createTextNode(shortBase), hashSpan);

    const len = state.generatedHash.length;
    el('hashLenBadge').textContent = state.customEdited
      ? `${t.customHint} · ${len} chars`
      : `Hash ${len} chars · ${t.serverFree}`;
  }

  /* ========================
     8. GUESSER B FLOW
     ======================== */
  let lastBTick = 5;

  function enterGuesserMode(quizObj) {
    state.activeQuiz = quizObj;
    state.guessVals = [50, 50, 50, 50, 50];
    state.guessStep = 0;
    lastBTick = 5;
    setView('guesser');
    renderGuesser();
  }

  function getFeelTag(v) {
    const tags = EXTRA_I18N[state.lang].feelTags;
    if (v <= 18) return tags[0];
    if (v <= 40) return tags[1];
    if (v <= 60) return tags[2];
    if (v <= 82) return tags[3];
    return tags[4];
  }

  function renderGuesser() {
    const t = messages[state.lang];
    const x = EXTRA_I18N[state.lang];
    const quiz = state.activeQuiz;
    if (!quiz) return;
    const qs = getQuestionsFor(quiz.packId, quiz.customQs);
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
      nextBtn.textContent = `${t.nextQ} →`;
    }
  }

  /* ========================
     9. RESULT CALCULATION & SAFE RENDER
     ======================== */
  function computeResults() {
    const quiz = state.activeQuiz;
    const qs = getQuestionsFor(quiz.packId, quiz.customQs);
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

    const tiers = EXTRA_I18N[state.lang].tiers;
    const tier = tiers.find(tr => score >= tr.min) || tiers[tiers.length - 1];
    return { rows, score, best, worst, tier };
  }

  function renderResult(animate = true) {
    const t = messages[state.lang];
    const x = EXTRA_I18N[state.lang];
    const quiz = state.activeQuiz;
    const nameA = sanitizeName(quiz.name, 'Momo');
    const nameB = sanitizeName(guesserNameInput.value || state.guesserName, 'Alex');
    state.guesserName = nameB;

    const res = computeResults();
    el('resultPair').textContent = `${nameA} ✕ ${nameB}`;
    el('tierBadge').textContent = `${res.tier.emoji} ${res.tier.name}`;

    // Safe DOM construction (prevents XSS from custom #c= or #s= hashes)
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

    const pid = Math.max(0, Math.min(PACKS.length - 1, quiz.packId));
    el('resultPackLabel').textContent = `${PACKS[pid].emoji} ${PACKS[pid].name[state.lang]}`;
    el('legendA').textContent = `${nameA} ${t.realAns}`;
    el('legendB').textContent = `${nameB} ${t.guessAns}`;

    if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
      pinA.className = 'pin pin-a';
      pinA.style.left = `${r.a}%`;
      const tagA = document.createElement('span');
      tagA.className = 'pin-tag' + (r.a < 10 ? ' edge-left' : (r.a > 90 ? ' edge-right' : ''));
      tagA.textContent = String(r.a);
      pinA.append(tagA);

      const pinB = document.createElement('div');
      pinB.className = 'pin pin-b';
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

  function generateStoryPng() {
    const t = messages[state.lang];
    const quiz = state.activeQuiz;
    const nameA = sanitizeName(quiz.name, 'Momo');
    const nameB = sanitizeName(state.guesserName, 'Alex');
    const res = computeResults();

    const W = 1080;
    const H = 1920;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans TC", "PingFang TC", sans-serif';

    const bg = ctx.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#1e1b4b');
    bg.addColorStop(0.5, '#3b0764');
    bg.addColorStop(1, '#0f172a');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const orb1 = ctx.createRadialGradient(220, 260, 20, 220, 260, 420);
    orb1.addColorStop(0, 'rgba(236, 72, 153, 0.42)');
    orb1.addColorStop(1, 'rgba(236, 72, 153, 0)');
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, W, H);

    const orb2 = ctx.createRadialGradient(880, 1550, 20, 880, 1550, 460);
    orb2.addColorStop(0, 'rgba(6, 182, 212, 0.34)');
    orb2.addColorStop(1, 'rgba(6, 182, 212, 0)');
    ctx.fillStyle = orb2;
    ctx.fillRect(0, 0, W, H);

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.font = `700 32px ${fontFamily}`;
    ctx.fillText(t.storyHeader, W / 2, 118);

    // Pair Pill
    ctx.font = `800 32px ${fontFamily}`;
    const pairText = truncateCanvasText(ctx, `${nameA}  ✕  ${nameB}`, 580);
    const pillW = Math.max(360, ctx.measureText(pairText).width + 88);
    roundRect(ctx, W / 2 - pillW / 2, 152, pillW, 66, 33);
    ctx.fillStyle = 'rgba(255,255,255,0.14)';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText(pairText, W / 2, 196);

    // Big Score
    const scoreGrad = ctx.createLinearGradient(300, 260, 780, 420);
    scoreGrad.addColorStop(0, '#f9a8d4');
    scoreGrad.addColorStop(0.5, '#ffffff');
    scoreGrad.addColorStop(1, '#67e8f9');
    ctx.fillStyle = scoreGrad;
    ctx.font = `900 180px ${fontFamily}`;
    ctx.fillText(`${res.score}%`, W / 2, 408);

    // Tier Badge
    roundRect(ctx, 112, 454, W - 224, 80, 40);
    const tierGrad = ctx.createLinearGradient(112, 454, W - 112, 534);
    tierGrad.addColorStop(0, '#ec4899');
    tierGrad.addColorStop(0.55, '#8b5cf6');
    tierGrad.addColorStop(1, '#06b6d4');
    ctx.fillStyle = tierGrad;
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 33px ${fontFamily}`;
    ctx.fillText(truncateCanvasText(ctx, `${res.tier.emoji} ${res.tier.name}`, W - 280), W / 2, 506);

    // Spectrum card
    roundRect(ctx, 64, 584, W - 128, 1084, 44);
    ctx.fillStyle = 'rgba(255,255,255,0.96)';
    ctx.fill();

    // Legend
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ec4899';
    ctx.beginPath(); ctx.arc(126, 650, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1e1b4b';
    ctx.font = `700 27px ${fontFamily}`;
    ctx.fillText(truncateCanvasText(ctx, `${nameA} ${t.realAns}`, 380), 154, 659);

    ctx.fillStyle = '#06b6d4';
    ctx.beginPath(); ctx.arc(570, 650, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1e1b4b';
    ctx.fillText(truncateCanvasText(ctx, `${nameB} ${t.guessAns}`, 380), 598, 659);

    // 5 Rows
    res.rows.forEach((r, idx) => {
      const yBase = 740 + idx * 185;
      const xStart = 116;
      const xEnd = W - 116;
      const trackW = xEnd - xStart;

      ctx.textAlign = 'left';
      ctx.fillStyle = '#1e1b4b';
      ctx.font = `800 30px ${fontFamily}`;
      ctx.fillText(truncateCanvasText(ctx, `${idx + 1}. ${r.q}`, trackW - 150), xStart, yBase);

      const isBest = idx === res.best.idx;
      const isWorst = idx === res.worst.idx && res.worst.diff > res.best.diff;
      ctx.textAlign = 'right';
      ctx.fillStyle = isBest ? '#059669' : (isWorst ? '#e11d48' : '#7c3aed');
      ctx.font = `800 26px ${fontFamily}`;
      ctx.fillText(isBest ? `🎯 ±${r.diff}` : (isWorst ? `💥 ±${r.diff}` : `±${r.diff}`), xEnd, yBase);

      const ty = yBase + 54;
      roundRect(ctx, xStart, ty - 10, trackW, 20, 10);
      ctx.fillStyle = '#ede9fe';
      ctx.fill();

      const xa = xStart + (r.a / 100) * trackW;
      const xb = xStart + (r.b / 100) * trackW;
      const bx = Math.min(xa, xb);
      const bw = Math.max(12, Math.abs(xa - xb));
      roundRect(ctx, bx, ty - 10, bw, 20, 10);
      const brGrad = ctx.createLinearGradient(bx, ty, bx + bw, ty);
      brGrad.addColorStop(0, '#ec4899');
      brGrad.addColorStop(1, '#06b6d4');
      ctx.fillStyle = brGrad;
      ctx.fill();

      ctx.beginPath(); ctx.arc(xb, ty, 20, 0, Math.PI * 2);
      ctx.fillStyle = '#06b6d4'; ctx.fill();
      ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; ctx.stroke();

      ctx.beginPath(); ctx.arc(xa, ty, 20, 0, Math.PI * 2);
      ctx.fillStyle = '#ec4899'; ctx.fill();
      ctx.lineWidth = 5; ctx.strokeStyle = '#ffffff'; ctx.stroke();

      // Numeric labels near pins
      ctx.font = `800 20px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#be185d';
      ctx.fillText(String(r.a), Math.max(xStart + 18, Math.min(xEnd - 18, xa)), ty - 28);
      ctx.fillStyle = '#0e7490';
      ctx.fillText(String(r.b), Math.max(xStart + 18, Math.min(xEnd - 18, xb)), ty + 42);

      // Pole labels
      ctx.font = `600 23px ${fontFamily}`;
      ctx.fillStyle = '#64748b';
      ctx.textAlign = 'left';
      ctx.fillText(truncateCanvasText(ctx, r.l, trackW * 0.44), xStart, ty + 78);
      ctx.textAlign = 'right';
      ctx.fillText(truncateCanvasText(ctx, r.r, trackW * 0.44), xEnd, ty + 78);
    });

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 34px ${fontFamily}`;
    ctx.fillText(t.storyFooter, W / 2, 1768);
    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.font = `600 25px ${fontFamily}`;
    ctx.fillText(t.storySub, W / 2, 1828);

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
    const colors = ['#ec4899', '#8b5cf6', '#06b6d4', '#f59e0b', '#10b981', '#f43f5e'];
    const pieces = Array.from({ length: 60 }, () => ({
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
  function fallbackCopy(text, okMsg) {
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
    showToast(copied ? okMsg : messages[state.lang].copyFailed);
  }

  function copyText(text, okMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(okMsg),
        () => fallbackCopy(text, okMsg)
      );
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function buildShareUrl(hash) {
    return location.href.split('#')[0] + hash;
  }

  /* ========================
     13. EVENT BINDINGS
     ======================== */
  languageSelect.onchange = () => {
    langChoice = matchUiLang(languageSelect.value);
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
    state.creatorVals = [...PACKS[state.packId].defaults];
    state.customEdited = false;
    state.customQs = null;
    state.editingIdx = -1;
    state.dirty = false;
    shareBox.classList.add('hidden');
    saveDraft();
    renderCreatorQuestions();
    showToast(messages[state.lang].resetDone);
    playTone(440, 0.06);
  });

  el('randomizeABtn').addEventListener('click', () => {
    state.creatorVals = state.creatorVals.map(() => Math.floor(Math.random() * 91) + 5);
    state.dirty = true;
    saveDraft();
    renderCreatorQuestions();
    refreshGeneratedHashIfOpen();
    playTone(520, 0.06);
  });

  el('generateBtn').addEventListener('click', () => {
    const creator = sanitizeName(creatorNameInput.value || state.creatorName, 'Momo');
    state.creatorName = creatorNameInput.value.trim().slice(0, 12);
    state.generatedHash = buildQuizHash(
      state.packId,
      state.creatorVals,
      creator,
      state.customEdited ? state.customQs : null
    );
    saveDraft();
    try { history.replaceState(null, '', state.generatedHash); } catch {}
    shareBox.classList.remove('hidden');
    updateShareBoxUI();
    playChime();
    shareBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
      customQs: state.customEdited ? state.customQs : null
    });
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

  el('quickGuessBtn').addEventListener('click', () => {
    const v = Math.floor(Math.random() * 91) + 5;
    state.guessVals[state.guessStep] = v;
    el('bSlider').value = String(v);
    el('bBigVal').textContent = String(v);
    el('bFeelTag').textContent = getFeelTag(v);
    playTone(560, 0.05);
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

    storyModal.classList.add('open');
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

  function closeStoryModal() {
    storyModal.classList.remove('open');
  }
  el('closeModalBtn').addEventListener('click', closeStoryModal);
  el('closeModalBtn2').addEventListener('click', closeStoryModal);
  storyModal.addEventListener('click', e => { if (e.target === storyModal) closeStoryModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && storyModal.classList.contains('open')) closeStoryModal();
  });

  el('counterBtn').addEventListener('click', () => {
    const nextPack = (state.activeQuiz.packId + 1) % PACKS.length;
    state.packId = nextPack;
    state.creatorName = sanitizeName(state.guesserName, '');
    creatorNameInput.value = state.creatorName;
    state.creatorVals = [...PACKS[nextPack].defaults];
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
    enterGuesserMode(state.activeQuiz);
  });

  el('copyScoreTextBtn').addEventListener('click', () => {
    const res = computeResults();
    const nameA = sanitizeName(state.activeQuiz.name, 'Momo');
    const nameB = sanitizeName(state.guesserName, 'Alex');
    const txt = state.lang === 'zh-TW'
      ? `💘 SyncCheck 心電感應報告\n${nameA} ✕ ${nameB}：${res.score}%（${res.tier.name}）\n🎯 最神準：${res.best.q}（±${res.best.diff}）\n💥 最翻車：${res.worst.q}（±${res.worst.diff}）`
      : `💘 SyncCheck Telepathy Score\n${nameA} ✕ ${nameB}: ${res.score}% (${res.tier.name})\n🎯 Best Hit: ${res.best.q} (±${res.best.diff})\n💥 Biggest Wreck: ${res.worst.q} (±${res.worst.diff})`;
    copyText(txt, messages[state.lang].copiedText);
  });

  el('copyQuizFromResultBtn').addEventListener('click', () => {
    const q = state.activeQuiz;
    const h = buildQuizHash(q.packId, q.vals, q.name, q.customQs);
    copyText(buildShareUrl(h), messages[state.lang].copied);
  });

  window.addEventListener('hashchange', () => {
    const incoming = parseQuizHash(location.hash);
    if (incoming) {
      state.generatedHash = location.hash;
      enterGuesserMode(incoming);
    }
  });

  /* ========================
     14. INIT
     ======================== */
  loadDraft();
  creatorNameInput.value = state.creatorName;
  applyI18n();

  const incoming = parseQuizHash(location.hash);
  if (incoming) {
    state.generatedHash = location.hash;
    enterGuesserMode(incoming);
  } else {
    setView('creator', false);
  }
})();
