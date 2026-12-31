'use strict';

// Built-in spectrum packs (IDs 0..2 preserved for full v001 #s= compatibility)
// plus Mix 5 metadata and localized dynamic copy across all 18 languages.
const PACK_META = [
  { id: 0, emoji: '💘', defaults: [22, 78, 86, 35, 68] },
  { id: 1, emoji: '👯‍♀️', defaults: [82, 30, 91, 18, 74] },
  { id: 2, emoji: '🌶️', defaults: [88, 12, 65, 92, 40] },
  { id: 3, emoji: '💼', defaults: [78, 25, 84, 60, 42] },
  { id: 4, emoji: '✈️', defaults: [35, 82, 28, 70, 55] },
  { id: 5, emoji: '💍', defaults: [72, 48, 85, 30, 64] },
  { id: 6, emoji: '👨‍👩‍👧', defaults: [60, 35, 78, 84, 42] },
  { id: 7, emoji: '🎒', defaults: [40, 76, 68, 88, 52] },
  { id: 8, emoji: '🍻', defaults: [86, 44, 72, 65, 38] },
  { id: 9, emoji: '🏫', defaults: [32, 74, 58, 82, 46] }
];

const MIX_META = {
  en: { name: 'Mix 5', desc: 'Random 5 from all 25' },
  'zh-TW': { name: '隨機抽 5 題', desc: '25 題庫大亂鬥' },
  'zh-CN': { name: '随机抽 5 题', desc: '25 题库大乱斗' },
  ja: { name: 'ランダム5問', desc: '全25問からシャッフル' },
  ko: { name: '랜덤 5문제', desc: '25문제 중 무작위 추출' },
  es: { name: 'Mezcla 5', desc: '5 al azar de 25' },
  pt: { name: 'Mix 5', desc: '5 aleatórias de 25' },
  fr: { name: 'Mix 5', desc: '5 au hasard sur 25' },
  de: { name: 'Mix 5', desc: '5 zufällige aus 25' },
  it: { name: 'Mix 5', desc: '5 a caso su 25' },
  ru: { name: 'Микс 5', desc: '5 случайных из 25' },
  tr: { name: 'Karışık 5', desc: '25 sorudan rastgele 5' },
  ar: { name: 'كوكتيل ٥', desc: '٥ أسئلة عشوائية من ٢٥' },
  hi: { name: 'मिक्स 5', desc: '25 में से कोई भी 5' },
  bn: { name: 'মিক্স ৫', desc: '২৫টি থেকে এলোমেলো ৫টি' },
  id: { name: 'Acak 5', desc: '5 acak dari 25 soal' },
  vi: { name: 'Trộn 5 câu', desc: 'Ngẫu nhiên 5/25 câu' },
  th: { name: 'สุ่ม 5 ข้อ', desc: 'สุ่มจากคลัง 25 ข้อ' }
};

const GAME_I18N = {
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
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `Unreal! ${b} literally has a wiretap inside ${a}'s brain!`
        : score >= 65
        ? `Solid instincts! ${b} knows ${a} well, minus one hilarious blind spot.`
        : `Yikes! Does ${b} even know ${a}? Time for a serious coffee catch-up!`,
      bestLabel: '🎯 Best Hit: ',
      bestQuoted: `"${bestQ}"`,
      bestTail: ` (off by just ${bestD})`,
      worstLabel: '💥 Biggest Wreck: ',
      worstQuoted: `"${worstQ}"`,
      worstTail: ` (off by ${worstD} — total plot twist!)`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 SyncCheck Telepathy Score\n${a} ✕ ${b}: ${score}% (${tier})\n🎯 Best Hit: ${bestQ} (±${bestD})\n💥 Biggest Wreck: ${worstQ} (±${worstD})`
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
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `太扯了！${b} 根本在 ${a} 腦袋裡裝了竊聽器！`
        : score >= 65
        ? `還不錯喔！${b} 對 ${a} 算有兩把刷子，但關鍵時刻還是會踩雷。`
        : `笑死，${b} 確定你們真的熟嗎？這默契建議直接重修！`,
      bestLabel: '🎯 最神準：',
      bestQuoted: `「${bestQ}」`,
      bestTail: `（只差 ${bestD} 分，根本肚子裡的蛔蟲）`,
      worstLabel: '💥 最翻車：',
      worstQuoted: `「${worstQ}」`,
      worstTail: `（誤差高達 ${worstD} 分，完全猜反笑爛）`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 SyncCheck 心電感應報告\n${a} ✕ ${b}：${score}%（${tier}）\n🎯 最神準：${bestQ}（±${bestD}）\n💥 最翻車：${worstQ}（±${worstD}）`
  },
  'zh-CN': {
    pageTitle: 'SyncCheck 心电感应光谱考卷',
    feelTags: ['极左死忠派', '偏向左边', '端水中间派', '偏向右边', '极右狂热派'],
    challengeTitle: a => `${a} 向你发起心电感应挑战！`,
    challengeSub: a => `凭直觉拖动指针，猜猜 ${a} 在这 5 题的真实光谱位置`,
    diffClose: d => `误差 ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: '灵魂伴侣 · 读心术满级' },
      { min: 78, emoji: '⚡', name: '心电感应达人 · 默契超标' },
      { min: 62, emoji: '🥂', name: '微醺好搭档 · 偶尔断线' },
      { min: 45, emoji: '🫠', name: '塑料情谊警告 · 靠爱发电' },
      { min: 0, emoji: '🛸', name: '平行宇宙陌生人 · 重新认识吧' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `太离谱了！${b} 简直在 ${a} 脑袋里装了窃听器！`
        : score >= 65
        ? `还不错哦！${b} 对 ${a} 算很了解，但关键时刻还是会踩雷。`
        : `笑死，${b} 确定你们真的熟吗？这默契建议直接重修！`,
      bestLabel: '🎯 最神准：',
      bestQuoted: `“${bestQ}”`,
      bestTail: `（只差 ${bestD} 分，简直肚子里的蛔虫）`,
      worstLabel: '💥 最翻车：',
      worstQuoted: `“${worstQ}”`,
      worstTail: `（误差高达 ${worstD} 分，完全猜反笑哭）`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 SyncCheck 心电感应报告\n${a} ✕ ${b}：${score}%（${tier}）\n🎯 最神准：${bestQ}（±${bestD}）\n💥 最翻车：${worstQ}（±${worstD}）`
  },
  ja: {
    pageTitle: 'SyncCheck 以心伝心スペクトラムクイズ',
    feelTags: ['振り切り左', 'やや左寄り', 'ど真ん中', 'やや右寄り', '振り切り右'],
    challengeTitle: a => `${a} から以心伝心の挑戦状！`,
    challengeSub: a => `直感でスライダーを動かし、${a} の本音を5問当ててみよう`,
    diffClose: d => `誤差 ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: 'ソウルメイト · 読心術マスター' },
      { min: 78, emoji: '⚡', name: '以心伝心コンビ · シンクロ抜群' },
      { min: 62, emoji: '🥂', name: 'いい感じ · たまに電波弱め' },
      { min: 45, emoji: '🫠', name: 'ギリギリ友達 · 気まずい沈黙' },
      { min: 0, emoji: '🛸', name: 'パラレルワールドの他人' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `やばすぎ！${b} は ${a} の脳内を完全に盗聴してるレベル！`
        : score >= 65
        ? `なかなかの読み！でも1問だけ盛大に地雷を踏んでるよ。`
        : `待って、${b} って本当に ${a} のこと知ってる？今すぐ作戦会議！`,
      bestLabel: '🎯 神的中：',
      bestQuoted: `「${bestQ}」`,
      bestTail: `（誤差わずか ${bestD}）`,
      worstLabel: '💥 大事故：',
      worstQuoted: `「${worstQ}」`,
      worstTail: `（誤差 ${worstD}、真逆すぎて草）`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 SyncCheck 以心伝心レポート\n${a} ✕ ${b}：${score}%（${tier}）\n🎯 神的中：${bestQ}（±${bestD}）\n💥 大事故：${worstQ}（±${worstD}）`
  },
  ko: {
    pageTitle: 'SyncCheck 텔레파시 스펙트럼 퀴즈',
    feelTags: ['완전 왼쪽', '살짝 왼쪽', '딱 중간', '살짝 오른쪽', '완전 오른쪽'],
    challengeTitle: a => `${a} 님의 텔레파시 도전장!`,
    challengeSub: a => `직감으로 슬라이더를 움직여 ${a} 님의 진짜 답을 맞혀 보세요`,
    diffClose: d => `오차 ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: '소울메이트 · 독심술 만렙' },
      { min: 78, emoji: '⚡', name: '텔레파시 듀오 · 찰떡 케미' },
      { min: 62, emoji: '🥂', name: '무난한 사이 · 가끔 끊김' },
      { min: 45, emoji: '🫠', name: '비즈니스 친구 · 어색한 정적' },
      { min: 0, emoji: '🛸', name: '평행우주 남남 · 다시 알아가요' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `미쳤다! ${b} 님, ${a} 님 머릿속에 도청기 달았죠?`
        : score >= 65
        ? `오, 꽤 잘 아는데요? 결정적인 한 문제만 빗나갔네요.`
        : `잠깐, ${b} 님 진짜 ${a} 님 아는 거 맞아요? 커피 한잔 시급합니다!`,
      bestLabel: '🎯 신들린 적중: ',
      bestQuoted: `"${bestQ}"`,
      bestTail: ` (오차 단 ${bestD})`,
      worstLabel: '💥 대참사: ',
      worstQuoted: `"${worstQ}"`,
      worstTail: ` (오차 ${worstD} — 완전 반대로 찍음!)`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 SyncCheck 텔레파시 결과\n${a} ✕ ${b}: ${score}% (${tier})\n🎯 적중: ${bestQ} (±${bestD})\n💥 대참사: ${worstQ} (±${worstD})`
  },
  es: {
    pageTitle: 'SyncCheck — Quiz de Telepatía',
    feelTags: ['Muy a la izquierda', 'Algo a la izquierda', 'Justo en el centro', 'Algo a la derecha', 'Muy a la derecha'],
    challengeTitle: a => `¡${a} puso a prueba tu telepatía!`,
    challengeSub: a => `Desliza para adivinar dónde cae ${a} en estos 5 espectros`,
    diffClose: d => `Error ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: 'Almas gemelas · Mente conectada' },
      { min: 78, emoji: '⚡', name: 'Dúo telepático · Sincronía brutal' },
      { min: 62, emoji: '🥂', name: 'Buena vibra · Algo de estática' },
      { min: 45, emoji: '🫠', name: 'Amistad de plástico · Silencio incómodo' },
      { min: 0, emoji: '🛸', name: 'Extraños de universos paralelos' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `¡Qué locura! ${b} tiene un micrófono oculto en la mente de ${a}.`
        : score >= 65
        ? `¡Nada mal! ${b} conoce bien a ${a}, salvo un resbalón épico.`
        : `¡Madre mía! ¿Seguro que ${b} conoce a ${a}? Toca ponerse al día con un café.`,
      bestLabel: '🎯 Pleno: ',
      bestQuoted: `«${bestQ}»`,
      bestTail: ` (solo ±${bestD})`,
      worstLabel: '💥 Mayor patinazo: ',
      worstQuoted: `«${worstQ}»`,
      worstTail: ` (error de ${worstD} — ¡giro dramático!)`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 Resultado SyncCheck\n${a} ✕ ${b}: ${score}% (${tier})\n🎯 Pleno: ${bestQ} (±${bestD})\n💥 Patinazo: ${worstQ} (±${worstD})`
  },
  pt: {
    pageTitle: 'SyncCheck — Quiz de Telepatia',
    feelTags: ['Bem à esquerda', 'Mais à esquerda', 'No meio', 'Mais à direita', 'Bem à direita'],
    challengeTitle: a => `${a} desafiou sua telepatia!`,
    challengeSub: a => `Arraste para adivinhar onde ${a} realmente está nestes 5 espectros`,
    diffClose: d => `Erro ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: 'Almas gêmeas · Mente lida' },
      { min: 78, emoji: '⚡', name: 'Dupla telepática · Sintonia absurda' },
      { min: 62, emoji: '🥂', name: 'Boa vibe · Falha leve de sinal' },
      { min: 45, emoji: '🫠', name: 'Amizade duvidosa · Climão' },
      { min: 0, emoji: '🛸', name: 'Estranhos de universos paralelos' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `Surreal! ${b} praticamente instalou uma escuta na mente de ${a}!`
        : score >= 65
        ? `Mandou bem! ${b} conhece ${a}, tirando um escorregão hilário.`
        : `Eita! ${b} tem certeza que conhece ${a}? Bora marcar um café urgente!`,
      bestLabel: '🎯 Acerto épico: ',
      bestQuoted: `“${bestQ}”`,
      bestTail: ` (erro de só ${bestD})`,
      worstLabel: '💥 Maior mico: ',
      worstQuoted: `“${worstQ}”`,
      worstTail: ` (erro de ${worstD} — chute total!)`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 Resultado SyncCheck\n${a} ✕ ${b}: ${score}% (${tier})\n🎯 Acerto: ${bestQ} (±${bestD})\n💥 Mico: ${worstQ} (±${worstD})`
  },
  fr: {
    pageTitle: 'SyncCheck — Quiz Télépathie',
    feelTags: ['Tout à gauche', 'Plutôt gauche', 'Pile au centre', 'Plutôt droite', 'Tout à droite'],
    challengeTitle: a => `${a} met ta télépathie au défi !`,
    challengeSub: a => `Fais glisser pour deviner les vraies réponses de ${a} sur ces 5 axes`,
    diffClose: d => `Écart ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: 'Âmes sœurs · Lecture mentale pro' },
      { min: 78, emoji: '⚡', name: 'Duo télépathe · Synchro folle' },
      { min: 62, emoji: '🥂', name: 'Bon feeling · Légère friture' },
      { min: 45, emoji: '🫠', name: 'Amitié fragile · Silence gênant' },
      { min: 0, emoji: '🛸', name: 'Inconnus d’univers parallèles' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `Dingue ! ${b} a littéralement un micro dans la tête de ${a} !`
        : score >= 65
        ? `Pas mal ! ${b} cerne bien ${a}, à part un joli raté.`
        : `Aïe ! ${b} connaît vraiment ${a} ? Un bon café s’impose !`,
      bestLabel: '🎯 Coup de maître : ',
      bestQuoted: `« ${bestQ} »`,
      bestTail: ` (écart de ${bestD} seulement)`,
      worstLabel: '💥 Gros flop : ',
      worstQuoted: `« ${worstQ} »`,
      worstTail: ` (écart de ${worstD} — total contre-pied !)`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 Score SyncCheck\n${a} ✕ ${b} : ${score}% (${tier})\n🎯 Top : ${bestQ} (±${bestD})\n💥 Flop : ${worstQ} (±${worstD})`
  },
  de: {
    pageTitle: 'SyncCheck — Telepathie-Quiz',
    feelTags: ['Ganz links', 'Eher links', 'Exakt Mitte', 'Eher rechts', 'Ganz rechts'],
    challengeTitle: a => `${a} fordert deine Telepathie heraus!`,
    challengeSub: a => `Schiebe den Regler und rate, wo ${a} bei diesen 5 Fragen wirklich liegt`,
    diffClose: d => `Abweichung ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: 'Seelenverwandte · Gedankenleser' },
      { min: 78, emoji: '⚡', name: 'Telepathie-Duo · Top-Sync' },
      { min: 62, emoji: '🥂', name: 'Gute Vibes · Kleines Funkloch' },
      { min: 45, emoji: '🫠', name: 'Zweck-Freunde · Betretene Stille' },
      { min: 0, emoji: '🛸', name: 'Fremde aus Parallelwelten' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `Krass! ${b} hat wohl eine Wanze in ${a}s Kopf installiert!`
        : score >= 65
        ? `Starkes Bauchgefühl! Nur bei einer Frage ging’s völlig daneben.`
        : `Autsch! Kennt ${b} überhaupt ${a}? Zeit für ein langes Kaffeegespräch!`,
      bestLabel: '🎯 Volltreffer: ',
      bestQuoted: `„${bestQ}“`,
      bestTail: ` (nur ${bestD} daneben)`,
      worstLabel: '💥 Totalausfall: ',
      worstQuoted: `„${worstQ}“`,
      worstTail: ` (${worstD} daneben — komplett falsch!)`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 SyncCheck-Ergebnis\n${a} ✕ ${b}: ${score}% (${tier})\n🎯 Treffer: ${bestQ} (±${bestD})\n💥 Patzer: ${worstQ} (±${worstD})`
  },
  it: {
    pageTitle: 'SyncCheck — Quiz Telepatia',
    feelTags: ['Tutto a sinistra', 'Verso sinistra', 'In centro', 'Verso destra', 'Tutto a destra'],
    challengeTitle: a => `${a} ha sfidato la tua telepatia!`,
    challengeSub: a => `Scorri per indovinare dove si colloca davvero ${a} in questi 5 spettri`,
    diffClose: d => `Scarto ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: 'Anime gemelle · Mente letta' },
      { min: 78, emoji: '⚡', name: 'Duo telepatico · Sintonia assurda' },
      { min: 62, emoji: '🥂', name: 'Buon feeling · Qualche interferenza' },
      { min: 45, emoji: '🫠', name: 'Amicizia fragile · Silenzio imbarazzante' },
      { min: 0, emoji: '🛸', name: 'Sconosciuti di universi paralleli' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `Assurdo! ${b} ha una cimice nella testa di ${a}!`
        : score >= 65
        ? `Niente male! ${b} conosce bene ${a}, a parte uno scivolone epico.`
        : `Aiuto! Ma ${b} conosce davvero ${a}? Urge un caffè di recupero!`,
      bestLabel: '🎯 Centro pieno: ',
      bestQuoted: `«${bestQ}»`,
      bestTail: ` (solo ±${bestD})`,
      worstLabel: '💥 Disastro totale: ',
      worstQuoted: `«${worstQ}»`,
      worstTail: ` (scarto di ${worstD} — colpo di scena!)`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 Report SyncCheck\n${a} ✕ ${b}: ${score}% (${tier})\n🎯 Top: ${bestQ} (±${bestD})\n💥 Flop: ${worstQ} (±${worstD})`
  },
  ru: {
    pageTitle: 'SyncCheck — Тест телепатии',
    feelTags: ['Крайне слева', 'Ближе к левому', 'Ровно в центре', 'Ближе к правому', 'Крайне справа'],
    challengeTitle: a => `${a} бросает вызов твоей телепатии!`,
    challengeSub: a => `Двигай ползунок и угадай настоящие ответы ${a} по 5 шкалам`,
    diffClose: d => `Разница ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: 'Родственные души · Читаешь мысли' },
      { min: 78, emoji: '⚡', name: 'Телепаты · Безумный синхрон' },
      { min: 62, emoji: '🥂', name: 'Хороший вайб · Лёгкие помехи' },
      { min: 45, emoji: '🫠', name: 'Пластиковая дружба · Неловкая пауза' },
      { min: 0, emoji: '🛸', name: 'Незнакомцы из разных вселенных' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `Невероятно! ${b} будто поставил прослушку в голову ${a}!`
        : score >= 65
        ? `Неплохо! ${b} отлично знает ${a}, кроме одного смешного промаха.`
        : `Ой-ой! ${b} вообще знаком с ${a}? Пора срочно на кофе!`,
      bestLabel: '🎯 Точное попадание: ',
      bestQuoted: `«${bestQ}»`,
      bestTail: ` (разница всего ${bestD})`,
      worstLabel: '💥 Главный провал: ',
      worstQuoted: `«${worstQ}»`,
      worstTail: ` (ошибка на ${worstD} — вот это поворот!)`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 Отчёт SyncCheck\n${a} ✕ ${b}: ${score}% (${tier})\n🎯 Точно: ${bestQ} (±${bestD})\n💥 Провал: ${worstQ} (±${worstD})`
  },
  tr: {
    pageTitle: 'SyncCheck — Telepati Testi',
    feelTags: ['Tam sol', 'Sola yakın', 'Tam orta', 'Sağa yakın', 'Tam sağ'],
    challengeTitle: a => `${a} telepatine meydan okudu!`,
    challengeSub: a => `Kaydırıcıyı oynat ve ${a} kişisinin 5 sorudaki gerçek yerini tahmin et`,
    diffClose: d => `Fark ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: 'Ruh ikizleri · Zihin okuyucu' },
      { min: 78, emoji: '⚡', name: 'Telepati ikilisi · Süper uyum' },
      { min: 62, emoji: '🥂', name: 'İyi enerji · Hafif parazit' },
      { min: 45, emoji: '🫠', name: 'Plastik dostluk · Garip sessizlik' },
      { min: 0, emoji: '🛸', name: 'Paralel evren yabancıları' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `İnanılmaz! ${b}, ${a} kişisinin beynine dinleme cihazı takmış resmen!`
        : score >= 65
        ? `Fena değil! Bir komik ıska dışında gayet iyi tanıyorsun.`
        : `Eyvah! ${b} gerçekten ${a} kişisini tanıyor mu? Acil kahve zamanı!`,
      bestLabel: '🎯 Tam isabet: ',
      bestQuoted: `“${bestQ}”`,
      bestTail: ` (sadece ±${bestD})`,
      worstLabel: '💥 Büyük çuvallama: ',
      worstQuoted: `“${worstQ}”`,
      worstTail: ` (${worstD} fark — ters köşe!)`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 SyncCheck Sonucu\n${a} ✕ ${b}: ${score}% (${tier})\n🎯 İsabet: ${bestQ} (±${bestD})\n💥 Çuvallama: ${worstQ} (±${worstD})`
  },
  ar: {
    pageTitle: 'SyncCheck — اختبار التخاطر',
    feelTags: ['أقصى اليسار', 'أقرب لليسار', 'في المنتصف', 'أقرب لليمين', 'أقصى اليمين'],
    challengeTitle: a => `${a} يتحدى قدرتك على التخاطر!`,
    challengeSub: a => `حرّك المؤشر لتخمين إجابات ${a} الحقيقية في هذه الأسئلة الخمسة`,
    diffClose: d => `الفرق ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: 'توأم روح · قارئ أفكار محترف' },
      { min: 78, emoji: '⚡', name: 'ثنائي التخاطر · تناغم مذهل' },
      { min: 62, emoji: '🥂', name: 'أجواء جميلة · تشويش خفيف' },
      { min: 45, emoji: '🫠', name: 'صحبة سطحية · صمت محرج' },
      { min: 0, emoji: '🛸', name: 'غرباء من كون موازٍ' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `مذهل! يبدو أن ${b} يقرأ أفكار ${a} مباشرة!`
        : score >= 65
        ? `تخمين رائع! ${b} يعرف ${a} جيدًا باستثناء زلّة واحدة طريفة.`
        : `يا إلهي! هل يعرف ${b} حقًا ${a}؟ حان وقت جلسة قهوة صريحة!`,
      bestLabel: '🎯 أدق تخمين: ',
      bestQuoted: `«${bestQ}»`,
      bestTail: ` (فارق ${bestD} فقط)`,
      worstLabel: '💥 أكبر صدمة: ',
      worstQuoted: `«${worstQ}»`,
      worstTail: ` (فارق ${worstD} — عكس التوقعات تمامًا!)`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 نتيجة SyncCheck\n${a} ✕ ${b}: ${score}% (${tier})\n🎯 أدق تخمين: ${bestQ} (±${bestD})\n💥 أكبر صدمة: ${worstQ} (±${worstD})`
  },
  hi: {
    pageTitle: 'SyncCheck — टेलीपैथी क्विज़',
    feelTags: ['पक्का बायाँ', 'थोड़ा बायाँ', 'बिल्कुल बीच', 'थोड़ा दायाँ', 'पक्का दायाँ'],
    challengeTitle: a => `${a} ने तुम्हारी टेलीपैथी को चुनौती दी!`,
    challengeSub: a => `स्लाइडर घुमाओ और अंदाज़ा लगाओ कि ${a} इन 5 सवालों में कहाँ हैं`,
    diffClose: d => `अंतर ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: 'सोलमेट्स · पक्का माइंड रीडर' },
      { min: 78, emoji: '⚡', name: 'टेलीपैथी जोड़ी · गज़ब की ट्यूनिंग' },
      { min: 62, emoji: '🥂', name: 'अच्छी वाइब · हल्का नेटवर्क लॉस' },
      { min: 45, emoji: '🫠', name: 'प्लास्टिक दोस्ती · अजीब सन्नाटा' },
      { min: 0, emoji: '🛸', name: 'दूसरी दुनिया के अजनबी' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `कमाल हो गया! ${b} ने तो ${a} का दिमाग ही हैक कर लिया!`
        : score >= 65
        ? `बढ़िया अंदाज़ा! बस एक मज़ेदार सवाल में चूक हो गई।`
        : `अरे बाप रे! क्या ${b} सच में ${a} को जानते हैं? कॉफ़ी मीटअप ज़रूरी है!`,
      bestLabel: '🎯 सबसे सटीक: ',
      bestQuoted: `“${bestQ}”`,
      bestTail: ` (सिर्फ़ ±${bestD})`,
      worstLabel: '💥 सबसे बड़ा फ़्लॉप: ',
      worstQuoted: `“${worstQ}”`,
      worstTail: ` (${worstD} का फ़र्क़ — पूरा ट्विस्ट!)`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 SyncCheck रिपोर्ट\n${a} ✕ ${b}: ${score}% (${tier})\n🎯 सटीक: ${bestQ} (±${bestD})\n💥 फ़्लॉप: ${worstQ} (±${worstD})`
  },
  bn: {
    pageTitle: 'SyncCheck — টেলিপ্যাথি কুইজ',
    feelTags: ['একদম বাম', 'একটু বাম', 'মাঝামাঝি', 'একটু ডান', 'একদম ডান'],
    challengeTitle: a => `${a} তোমার টেলিপ্যাথিকে চ্যালেঞ্জ করেছে!`,
    challengeSub: a => `স্লাইডার ঘুরিয়ে অনুমান করো এই ৫টি প্রশ্নে ${a}-এর আসল অবস্থান`,
    diffClose: d => `পার্থক্য ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: 'সোলমেট · মনের কথা পড়া পাকা' },
      { min: 78, emoji: '⚡', name: 'টেলিপ্যাথি জুটি · দারুণ মিল' },
      { min: 62, emoji: '🥂', name: 'ভালো ভাইব · হালকা সিগন্যাল লস' },
      { min: 45, emoji: '🫠', name: 'প্লাস্টিক বন্ধুত্ব · অস্বস্তিকর নীরবতা' },
      { min: 0, emoji: '🛸', name: 'অন্য গ্রহের অচেনা মানুষ' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `অবিশ্বাস্য! ${b} তো ${a}-এর মাথায় রীতিমতো মাইক লাগিয়ে রেখেছে!`
        : score >= 65
        ? `ভালোই অনুমান! শুধু একটা মজার প্রশ্নে একটু গড়বড় হলো।`
        : `হায় রে! ${b} কি সত্যিই ${a}-কে চেনে? দ্রুত কফি আড্ডা দরকার!`,
      bestLabel: '🎯 সেরা নিশানা: ',
      bestQuoted: `“${bestQ}”`,
      bestTail: ` (মাত্র ±${bestD})`,
      worstLabel: '💥 বড় ধাক্কা: ',
      worstQuoted: `“${worstQ}”`,
      worstTail: ` (${worstD} পার্থক্য — পুরো উল্টো!)`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 SyncCheck রিপোর্ট\n${a} ✕ ${b}: ${score}% (${tier})\n🎯 সেরা: ${bestQ} (±${bestD})\n💥 গড়বড়: ${worstQ} (±${worstD})`
  },
  id: {
    pageTitle: 'SyncCheck — Kuis Telepati',
    feelTags: ['Mentok kiri', 'Agak kiri', 'Pas tengah', 'Agak kanan', 'Mentok kanan'],
    challengeTitle: a => `${a} menantang telepatimu!`,
    challengeSub: a => `Geser pointer untuk menebak posisi asli ${a} di 5 spektrum ini`,
    diffClose: d => `Selisih ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: 'Soulmate · Pembaca pikiran sejati' },
      { min: 78, emoji: '⚡', name: 'Duo telepati · Se-frekuensi banget' },
      { min: 62, emoji: '🥂', name: 'Asyik · Sinyal agak putus-putus' },
      { min: 45, emoji: '🫠', name: 'Teman plastik · Hening canggung' },
      { min: 0, emoji: '🛸', name: 'Orang asing beda semesta' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `Gila sih! ${b} kayak pasang penyadap di otak ${a}!`
        : score >= 65
        ? `Lumayan banget! Cuma satu tebakan aja yang meleset kocak.`
        : `Waduh! ${b} beneran kenal ${a}? Waktunya ngopi serius nih!`,
      bestLabel: '🎯 Paling akurat: ',
      bestQuoted: `“${bestQ}”`,
      bestTail: ` (selisih cuma ${bestD})`,
      worstLabel: '💥 Paling meleset: ',
      worstQuoted: `“${worstQ}”`,
      worstTail: ` (selisih ${worstD} — plot twist!)`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 Skor SyncCheck\n${a} ✕ ${b}: ${score}% (${tier})\n🎯 Akurat: ${bestQ} (±${bestD})\n💥 Meleset: ${worstQ} (±${worstD})`
  },
  vi: {
    pageTitle: 'SyncCheck — Đố tâm linh',
    feelTags: ['Cực trái', 'Hơi trái', 'Chính giữa', 'Hơi phải', 'Cực phải'],
    challengeTitle: a => `${a} thách thức khả năng thần giao cách cảm của bạn!`,
    challengeSub: a => `Kéo thanh trượt để đoán câu trả lời thật của ${a} ở 5 câu hỏi`,
    diffClose: d => `Lệch ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: 'Tri kỷ · Đọc vị như thần' },
      { min: 78, emoji: '⚡', name: 'Cặp đôi tâm linh · Ăn ý đỉnh cao' },
      { min: 62, emoji: '🥂', name: 'Hợp cạ · Lâu lâu mất sóng' },
      { min: 45, emoji: '🫠', name: 'Bạn bè sương sương · Hơi gượng' },
      { min: 0, emoji: '🛸', name: 'Người lạ từ vũ trụ song song' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `Không thể tin nổi! ${b} như gắn máy nghe lén trong đầu ${a}!`
        : score >= 65
        ? `Khá chuẩn đấy! Chỉ có một pha đoán trật cười xỉu thôi.`
        : `Toang rồi! ${b} có thật sự quen ${a} không vậy? Đi cà phê gấp!`,
      bestLabel: '🎯 Chuẩn nhất: ',
      bestQuoted: `“${bestQ}”`,
      bestTail: ` (chỉ lệch ${bestD})`,
      worstLabel: '💥 Toang nhất: ',
      worstQuoted: `“${worstQ}”`,
      worstTail: ` (lệch tận ${worstD} — ngược hoàn toàn!)`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 Kết quả SyncCheck\n${a} ✕ ${b}: ${score}% (${tier})\n🎯 Chuẩn: ${bestQ} (±${bestD})\n💥 Toang: ${worstQ} (±${worstD})`
  },
  th: {
    pageTitle: 'SyncCheck — แบบทดสอบใจตรงกัน',
    feelTags: ['ซ้ายสุดขั้ว', 'ค่อนไปทางซ้าย', 'ตรงกลางเป๊ะ', 'ค่อนไปทางขวา', 'ขวาสุดขั้ว'],
    challengeTitle: a => `${a} ท้าประลองพลังใจตรงกัน!`,
    challengeSub: a => `เลื่อนแถบเพื่อทายคำตอบจริงของ ${a} ทั้ง 5 ข้อ`,
    diffClose: d => `คลาดเคลื่อน ±${d}`,
    tiers: [
      { min: 90, emoji: '💘', name: 'เนื้อคู่ · อ่านใจทะลุปรุโปร่ง' },
      { min: 78, emoji: '⚡', name: 'คู่หูโทรจิต · จูนติดสุดๆ' },
      { min: 62, emoji: '🥂', name: 'เคมีดี · สัญญาณขาดๆ หายๆ' },
      { min: 45, emoji: '🫠', name: 'เพื่อนพลาสติก · เงียบแบบเกร็งๆ' },
      { min: 0, emoji: '🛸', name: 'คนแปลกหน้าคนละจักรวาล' }
    ],
    roastParts: (a, b, bestQ, bestD, worstQ, worstD, score) => ({
      lead: score >= 85
        ? `สุดเกิน! ${b} แอบติดเครื่องดักฟังไว้ในหัว ${a} แน่ๆ!`
        : score >= 65
        ? `เดาแม่นใช้ได้เลย! พลาดแค่ข้อเดียวแบบฮาๆ`
        : `ว้าย! ${b} รู้จัก ${a} จริงหรือเปล่าเนี่ย? ต้องนัดจิบกาแฟด่วนแล้ว!`,
      bestLabel: '🎯 แม่นสุด: ',
      bestQuoted: `“${bestQ}”`,
      bestTail: ` (ต่างแค่ ±${bestD})`,
      worstLabel: '💥 พังสุด: ',
      worstQuoted: `“${worstQ}”`,
      worstTail: ` (ต่างตั้ง ${worstD} — สลับขั้วสุดๆ!)`
    }),
    shareText: (a, b, score, tier, bestQ, bestD, worstQ, worstD) =>
      `💘 ผลทดสอบ SyncCheck\n${a} ✕ ${b}: ${score}% (${tier})\n🎯 แม่นสุด: ${bestQ} (±${bestD})\n💥 พังสุด: ${worstQ} (±${worstD})`
  }
};

const PACK_I18N = {
  "en": [
    {
      "name": "Couple Soul Quiz",
      "desc": "Fights, phones & clinginess",
      "questions": [
        {
          "q": "Silent Treatment Limit",
          "l": "Make up in 3 min",
          "r": "Until the apocalypse"
        },
        {
          "q": "Cilantro Love / Hate",
          "l": "Mortal enemy",
          "r": "Soulmate, pile it on"
        },
        {
          "q": "Win $10M Lottery",
          "l": "Quietly invest all",
          "r": "Quit tomorrow & fly"
        },
        {
          "q": "Left on Read Tolerance",
          "l": "Spiral in 10 min",
          "r": "Chill for 3 days"
        },
        {
          "q": "Vacation Planning Style",
          "l": "Pure vibes & naps",
          "r": "Minute-by-minute Excel"
        }
      ]
    },
    {
      "name": "Bestie Roast",
      "desc": "Lateness, drama & social battery",
      "questions": [
        {
          "q": "\"I'm 5 Min Away\" Reality",
          "l": "Already waiting outside",
          "r": "Just out of shower"
        },
        {
          "q": "Social Battery Life",
          "l": "Escape after 1 hr",
          "r": "Afterparty till dawn"
        },
        {
          "q": "Keeping Juicy Secrets",
          "l": "Take it to the grave",
          "r": "Group chat knows in 5m"
        },
        {
          "q": "2 AM Impulse Shopping",
          "l": "Close tab peacefully",
          "r": "One-click checkout"
        },
        {
          "q": "Ex Texts \"U Up?\" at 2 AM",
          "l": "Instant block & roast",
          "r": "Reply \"What's up?\""
        }
      ]
    },
    {
      "name": "Foodie & Quirks",
      "desc": "Pineapple pizza, alarms & quirks",
      "questions": [
        {
          "q": "Pineapple on Pizza",
          "l": "Illegal culinary crime",
          "r": "Sweet & savory heaven"
        },
        {
          "q": "Morning Alarm Count",
          "l": "1 alarm, instant rise",
          "r": "15 alarms, 3 min apart"
        },
        {
          "q": "Fries & Ketchup Method",
          "l": "Drown them in sauce",
          "r": "Pure salt, zero dip"
        },
        {
          "q": "Phone Battery Anxiety",
          "l": "Panic at 60%",
          "r": "Scrolling calmly at 2%"
        },
        {
          "q": "Shower Concert Volume",
          "l": "Silent speed-run",
          "r": "Sold-out stadium encore"
        }
      ]
    },
    {
      "name": "Office Survival",
      "desc": "Meetings, bosses & clocking out",
      "questions": [
        {
          "q": "\"Could Be an Email\" Meetings",
          "l": "Love every live sync",
          "r": "Pure soul-crushing pain"
        },
        {
          "q": "Clocking Out at 6:00 PM",
          "l": "Wait for boss to leave",
          "r": "Gone at 5:59:59"
        },
        {
          "q": "Boss Texts After Hours",
          "l": "Reply in 10 seconds",
          "r": "Mute until Monday"
        },
        {
          "q": "Workday Drink Dependency",
          "l": "Plain water only",
          "r": "2 coffees + iced boba"
        },
        {
          "q": "\"Got a Quick Sec?\" Ping",
          "l": "Instant panic spiral",
          "r": "Zen, reply tomorrow"
        }
      ]
    },
    {
      "name": "Travel Buddy Check",
      "desc": "Alarms, wrong turns & lines",
      "questions": [
        {
          "q": "Vacation Wake-Up Time",
          "l": "Sleep until noon",
          "r": "6 AM sunrise mission"
        },
        {
          "q": "Taking a Wrong Turn",
          "l": "Blame the map loudly",
          "r": "Bonus side quest!"
        },
        {
          "q": "Viral Food Queue Limit",
          "l": "Leave after 10 min",
          "r": "Wait 2 hrs happily"
        },
        {
          "q": "Photo-Taking Patience",
          "l": "One snap, keep walking",
          "r": "50 shots, director mode"
        },
        {
          "q": "Souvenir Shopping Energy",
          "l": "Carry-on minimalist",
          "r": "Buy a spare suitcase"
        }
      ]
    },
    {
      "name": "5 Things Before Dating",
      "desc": "Texting, bills, exes & rituals",
      "questions": [
        {
          "q": "Texting Reply Speed",
          "l": "Instant 3-sec reply",
          "r": "Reply in 3 business days"
        },
        {
          "q": "Splitting Date Bills",
          "l": "Exact 50/50 split",
          "r": "Take turns treating"
        },
        {
          "q": "Ex-Partner Boundaries",
          "l": "Zero contact forever",
          "r": "Still chill as friends"
        },
        {
          "q": "Personal Space Need",
          "l": "Texting 24/7 nonstop",
          "r": "Need solo recharge days"
        },
        {
          "q": "Holiday & Anniversary Vibe",
          "l": "Skip it, just chill",
          "r": "Full surprise & flowers"
        }
      ]
    },
    {
      "name": "Do You Know Your Kid?",
      "desc": "Stress, weekends & screen habits",
      "questions": [
        {
          "q": "Biggest Daily Stress",
          "l": "Grades & homework",
          "r": "Friends & social drama"
        },
        {
          "q": "Dream Weekend Plan",
          "l": "Cozy couch & gaming",
          "r": "Out exploring all day"
        },
        {
          "q": "Ultimate Comfort Reward",
          "l": "Favorite snack feast",
          "r": "Extra free screen time"
        },
        {
          "q": "When Venting About a Bad Day",
          "l": "Just listen, no advice",
          "r": "Help me fix it ASAP"
        },
        {
          "q": "Phone & Screen Habits",
          "l": "Barely touch my phone",
          "r": "Glued till bedtime"
        }
      ]
    },
    {
      "name": "Do Parents Know Teens?",
      "desc": "After school, late nights & cash",
      "questions": [
        {
          "q": "After-School Routine",
          "l": "Straight home to rest",
          "r": "Hang out with friends"
        },
        {
          "q": "Late-Night Study vs Sleep",
          "l": "Asleep by 10 PM sharp",
          "r": "2 AM owl mode daily"
        },
        {
          "q": "Who Hears Secrets First?",
          "l": "Tell parents right away",
          "r": "Besties only, top secret"
        },
        {
          "q": "Dream Major & Career",
          "l": "Follow family advice",
          "r": "100% my own wild path"
        },
        {
          "q": "Pocket Money Spending",
          "l": "Save every single coin",
          "r": "Broke in 48 hours flat"
        }
      ]
    },
    {
      "name": "10-Year Besties Check",
      "desc": "2 AM calls, chats & trips",
      "questions": [
        {
          "q": "Spontaneous 2 AM Call",
          "l": "Phone on DND till noon",
          "r": "Pick up in 2 rings"
        },
        {
          "q": "Group Chat Energy",
          "l": "Silent ghost lurker",
          "r": "Meme spammer nonstop"
        },
        {
          "q": "First Order at a Restaurant",
          "l": "Same safe dish forever",
          "r": "Wildest menu special"
        },
        {
          "q": "Handling Awkward Silence",
          "l": "Totally comfy in quiet",
          "r": "Panic-talk nonsense"
        },
        {
          "q": "Group Trip Planning",
          "l": "Wing it at the airport",
          "r": "Color-coded spreadsheet"
        }
      ]
    },
    {
      "name": "Who in Class Knows Me?",
      "desc": "Seats, cramming & group work",
      "questions": [
        {
          "q": "Dream Classroom Seat",
          "l": "Front row teacher pet",
          "r": "Back corner by window"
        },
        {
          "q": "Exam Prep Strategy",
          "l": "Study 2 weeks early",
          "r": "All-nighter before exam"
        },
        {
          "q": "Group Project Role",
          "l": "Take charge & carry all",
          "r": "Chill helper, do my bit"
        },
        {
          "q": "Favorite Recess Activity",
          "l": "Power nap on the desk",
          "r": "Sprint to snack shop"
        },
        {
          "q": "Morning Arrival Timing",
          "l": "15 min early every day",
          "r": "Slide in as bell rings"
        }
      ]
    }
  ],
  "zh-TW": [
    {
      "name": "情侶靈魂拷問",
      "desc": "冷戰、查手機、黏人度攤牌",
      "questions": [
        {
          "q": "吵架冷戰極限",
          "l": "3 分鐘就哄",
          "r": "撐到世界末日"
        },
        {
          "q": "對香菜的愛恨值",
          "l": "死敵 0 容忍",
          "r": "靈魂伴侶加爆"
        },
        {
          "q": "中樂透一億的第一念頭",
          "l": "全存定存不說",
          "r": "明天離職環遊世界"
        },
        {
          "q": "訊息已讀不回忍耐度",
          "l": "10 分鐘開始腦補",
          "r": "三天沒回也無感"
        },
        {
          "q": "旅遊行程安排風格",
          "l": "隨緣睡到自然醒",
          "r": "Excel 精準到分鐘"
        }
      ]
    },
    {
      "name": "閨蜜死黨互損",
      "desc": "遲到、社恐、八卦雷達",
      "questions": [
        {
          "q": "說「我快到了」的真實狀態",
          "l": "已經在樓下等",
          "r": "剛洗完頭還沒出門"
        },
        {
          "q": "聚會電力耗盡的速度",
          "l": "1 小時就想逃回家",
          "r": "續攤到天亮都不累"
        },
        {
          "q": "聽到驚天八卦的嘴嚴程度",
          "l": "帶進棺材絕不說",
          "r": "5 分鐘內全群組知道"
        },
        {
          "q": "凌晨兩點網購的衝動程度",
          "l": "冷靜關閉視窗",
          "r": "閉眼刷卡明天再說"
        },
        {
          "q": "被前任半夜傳「睡了嗎」的反應",
          "l": "秒封鎖加截圖吐槽",
          "r": "心軟回「怎麼了」"
        }
      ]
    },
    {
      "name": "吃貨與生活怪癖",
      "desc": "火鍋芋頭、鬧鐘與怪癖",
      "questions": [
        {
          "q": "火鍋裡放芋頭的立場",
          "l": "邪教必須立法禁止",
          "r": "煮爛融進湯底最神"
        },
        {
          "q": "早上起床設鬧鐘的數量",
          "l": "1 個秒醒自律王者",
          "r": "15 個間隔 3 分鐘"
        },
        {
          "q": "吃薯條配番茄醬的方式",
          "l": "整包擠滿沾好沾滿",
          "r": "純原味派絕不沾醬"
        },
        {
          "q": "手機電量剩多少會開始焦慮",
          "l": "掉到 60% 就找插頭",
          "r": "剩 2% 還在滑限動"
        },
        {
          "q": "洗澡時開個人演唱會的音量",
          "l": "安靜速戰速決",
          "r": "小巨蛋安可連唱半小時"
        }
      ]
    },
    {
      "name": "職場社畜生存",
      "desc": "開會、已讀主管、準時下班",
      "questions": [
        {
          "q": "「其實寄信就好」的會議忍耐度",
          "l": "超愛即時同步討論",
          "r": "內心翻白眼到後腦"
        },
        {
          "q": "傍晚 6 點準時下班的執行力",
          "l": "看主管走了沒才敢動",
          "r": "5:59:59 準時消失"
        },
        {
          "q": "下班後收到主管訊息的反應",
          "l": "10 秒內秒回「收到」",
          "r": "靜音裝死等週一再看"
        },
        {
          "q": "上班日咖啡／手搖依賴度",
          "l": "只喝溫開水養生",
          "r": "兩杯美式再加一杯珍奶"
        },
        {
          "q": "收到「方便問個問題嗎」的心態",
          "l": "立刻腦補自己要被裁員",
          "r": "佛系放著有空再回"
        }
      ]
    },
    {
      "name": "旅行夥伴考驗",
      "desc": "早起、迷路、排隊與拍照",
      "questions": [
        {
          "q": "出國旅遊的早起底線",
          "l": "睡到中午退房再說",
          "r": "6 點鬧鐘衝日出行程"
        },
        {
          "q": "不小心走錯路的心態",
          "l": "立刻皺眉怪地圖怪隊友",
          "r": "當作解鎖隱藏版巷弄"
        },
        {
          "q": "排隊名店的等待極限",
          "l": "超過 10 分鐘直接換間",
          "r": "排兩小時也甘願等"
        },
        {
          "q": "幫旅伴拍照的耐心指數",
          "l": "喀擦一張收工走人",
          "r": "連拍 50 張兼職導演"
        },
        {
          "q": "伴手禮與免稅店戰鬥力",
          "l": "登機箱極簡主義",
          "r": "直接再買一個行李箱"
        }
      ]
    },
    {
      "name": "交往前應該知道的五件事",
      "desc": "回訊、AA制、前任與儀式感",
      "questions": [
        {
          "q": "訊息回覆速度習慣",
          "l": "3 秒內必秒回",
          "r": "看心情三天後回"
        },
        {
          "q": "約會帳單怎麼分",
          "l": "算到個位數 AA 制",
          "r": "輪流請客不計較"
        },
        {
          "q": "對前任的邊界感",
          "l": "全平台封鎖零聯絡",
          "r": "還能當普通朋友"
        },
        {
          "q": "需要個人空間的程度",
          "l": "24 小時黏著報備",
          "r": "每週必留獨處日"
        },
        {
          "q": "節日與紀念日儀式感",
          "l": "平常心不用特別過",
          "r": "鮮花驚喜樣樣不能少"
        }
      ]
    },
    {
      "name": "你真的了解自己的孩子嗎？",
      "desc": "壓力、週末、傾聽與手機習慣",
      "questions": [
        {
          "q": "目前最大的壓力來源",
          "l": "課業考試與成績",
          "r": "人際交友與煩惱"
        },
        {
          "q": "最夢幻的週末過法",
          "l": "宅家耍廢打電動",
          "r": "出門玩瘋一整天"
        },
        {
          "q": "最愛的療癒小獎勵",
          "l": "大吃最愛的美食",
          "r": "多給自由滑手機時間"
        },
        {
          "q": "心情不好抱怨時想要什麼",
          "l": "聽我說就好別說教",
          "r": "直接給我解決辦法"
        },
        {
          "q": "平時用手機螢幕的程度",
          "l": "佛系很少在滑",
          "r": "黏在手上到睡前"
        }
      ]
    },
    {
      "name": "爸媽有多了解高中生？",
      "desc": "放學、熬夜、心事與零用錢",
      "questions": [
        {
          "q": "放學後最想做的事",
          "l": "立刻回家躺平充電",
          "r": "跟同學去逛街續攤"
        },
        {
          "q": "晚上熬夜讀書 vs 睡覺",
          "l": "十點準時躺平睡覺",
          "r": "凌晨兩點還在夜貓"
        },
        {
          "q": "有秘密第一個跟誰說",
          "l": "馬上跟爸媽分享",
          "r": "只跟死黨說絕不外流"
        },
        {
          "q": "未來科系與職涯選擇",
          "l": "參考爸媽的建議",
          "r": "完全照自己夢想走"
        },
        {
          "q": "零用錢的花費風格",
          "l": "精打細算存小金庫",
          "r": "兩天內光速月光族"
        }
      ]
    },
    {
      "name": "認識十年的朋友，默契有幾分？",
      "desc": "深夜來電、群組與旅遊默契",
      "questions": [
        {
          "q": "凌晨兩點突然打電話來",
          "l": "勿擾模式睡到中午",
          "r": "響兩聲秒接挺到底"
        },
        {
          "q": "在群組裡的活躍程度",
          "l": "萬年潛水已讀幽靈",
          "r": "迷因廢話洗版王者"
        },
        {
          "q": "去餐廳第一個會點的菜",
          "l": "十年如一日點安全牌",
          "r": "專挑最怪的新品踩雷"
        },
        {
          "q": "兩個人突然冷場的反應",
          "l": "安靜滑手機也超自在",
          "r": "焦慮找話題尬聊到底"
        },
        {
          "q": "一起出國玩的行程風格",
          "l": "到機場再說全憑感覺",
          "r": "表格排滿分秒不差"
        }
      ]
    },
    {
      "name": "全班誰最了解我？",
      "desc": "座位、抱佛腳與分組報告",
      "questions": [
        {
          "q": "教室裡最想坐的位子",
          "l": "講台第一排搖滾區",
          "r": "最後排靠窗神仙位"
        },
        {
          "q": "段考前的讀書節奏",
          "l": "兩週前就排表溫習",
          "r": "考前一晚臨時抱佛腳"
        },
        {
          "q": "分組報告時的角色",
          "l": "扛下全組的凱瑞組長",
          "r": "佛系配合交完我那份"
        },
        {
          "q": "下課十分鐘最常做什麼",
          "l": "立刻趴桌補眠充電",
          "r": "衝福利社搶食物聊天"
        },
        {
          "q": "早上到學校的時間點",
          "l": "提早十五分鐘悠閒到",
          "r": "打鐘前最後一秒滑壘"
        }
      ]
    }
  ],
  "zh-CN": [
    {
      "name": "情侣灵魂拷问",
      "desc": "冷战、秒回、黏人度摊牌",
      "questions": [
        {
          "q": "吵架冷战极限",
          "l": "3 分钟就哄",
          "r": "撑到世界末日"
        },
        {
          "q": "对香菜的爱恨值",
          "l": "死敌 0 容忍",
          "r": "灵魂伴侣加爆"
        },
        {
          "q": "中彩票一亿的第一念头",
          "l": "全存定期不说",
          "r": "明天辞职环游世界"
        },
        {
          "q": "消息已读不回忍耐度",
          "l": "10 分钟开始脑补",
          "r": "三天没回也无感"
        },
        {
          "q": "旅游行程安排风格",
          "l": "随缘睡到自然醒",
          "r": "Excel 精准到分钟"
        }
      ]
    },
    {
      "name": "闺蜜死党互损",
      "desc": "迟到、社恐、八卦雷达",
      "questions": [
        {
          "q": "说“我快到了”的真实状态",
          "l": "已经在楼下等",
          "r": "刚洗完头还没出门"
        },
        {
          "q": "聚会电量耗尽的速度",
          "l": "1 小时就想逃回家",
          "r": "续摊到天亮都不累"
        },
        {
          "q": "听到惊天八卦的嘴严程度",
          "l": "带进棺材绝不说",
          "r": "5 分钟内全群知道"
        },
        {
          "q": "凌晨两点网购的冲动程度",
          "l": "冷静关闭页面",
          "r": "闭眼下单明天再说"
        },
        {
          "q": "被前任半夜发“睡了吗”的反应",
          "l": "秒拉黑加截图吐槽",
          "r": "心软回“怎么了”"
        }
      ]
    },
    {
      "name": "吃货与生活怪癖",
      "desc": "火锅芋头、闹钟与怪癖",
      "questions": [
        {
          "q": "火锅里放芋头的立场",
          "l": "邪教必须禁止",
          "r": "煮烂融进汤底绝了"
        },
        {
          "q": "早上起床定闹钟的数量",
          "l": "1 个秒醒自律王者",
          "r": "15 个间隔 3 分钟"
        },
        {
          "q": "吃薯条配番茄酱的方式",
          "l": "整包挤满沾好沾满",
          "r": "纯原味派绝不沾酱"
        },
        {
          "q": "手机电量剩多少会焦虑",
          "l": "掉到 60% 就找插头",
          "r": "剩 2% 还在刷视频"
        },
        {
          "q": "洗澡时开个人演唱会的音量",
          "l": "安静速战速决",
          "r": "体育馆安可连唱半小时"
        }
      ]
    },
    {
      "name": "职场打工人",
      "desc": "开会、已读老板、准点下班",
      "questions": [
        {
          "q": "“发邮件就行”的会议忍耐度",
          "l": "超爱实时同步沟通",
          "r": "内心白眼翻上天"
        },
        {
          "q": "傍晚 6 点准时下班的执行力",
          "l": "看老板走了没才动",
          "r": "5:59:59 准时消失"
        },
        {
          "q": "下班后收到老板消息的反应",
          "l": "10 秒内秒回“收到”",
          "r": "静音装睡周一再看"
        },
        {
          "q": "工作日咖啡/奶茶依赖度",
          "l": "只喝温开水养生",
          "r": "两杯美式加一杯奶茶"
        },
        {
          "q": "收到“在吗，问个事”的心态",
          "l": "立刻脑补自己要被炒",
          "r": "佛系放着有空再回"
        }
      ]
    },
    {
      "name": "旅行搭子考验",
      "desc": "早起、迷路、排队与拍照",
      "questions": [
        {
          "q": "出门旅行的早起底线",
          "l": "睡到中午退房再说",
          "r": "6 点闹钟冲日出行程"
        },
        {
          "q": "不小心走错路的心态",
          "l": "立刻皱眉怪导航队友",
          "r": "当成解锁隐藏小巷"
        },
        {
          "q": "排队网红店的等待极限",
          "l": "超过 10 分钟直接走",
          "r": "排两小时也甘心等"
        },
        {
          "q": "帮旅伴拍照的耐心指数",
          "l": "咔嚓一张收工走人",
          "r": "连拍 50 张兼职导演"
        },
        {
          "q": "伴手礼与免税店战斗力",
          "l": "登机箱极简主义",
          "r": "直接再买一个行李箱"
        }
      ]
    },
    {
      "name": "恋爱前该知道的五件事",
      "desc": "回消息、AA制、前任与仪式感",
      "questions": [
        {
          "q": "消息回复速度习惯",
          "l": "3 秒内必秒回",
          "r": "看心情三天后再回"
        },
        {
          "q": "约会账单怎么分",
          "l": "精确到分 AA 制",
          "r": "轮流请客不计较"
        },
        {
          "q": "对前任的边界感",
          "l": "全网拉黑零联系",
          "r": "还能当普通朋友"
        },
        {
          "q": "需要个人空间的程度",
          "l": "24 小时黏着报备",
          "r": "每周必留独处日"
        },
        {
          "q": "节日与纪念日仪式感",
          "l": "平常心不用特意过",
          "r": "鲜花惊喜一样不少"
        }
      ]
    },
    {
      "name": "你真的了解自己的孩子吗？",
      "desc": "压力、周末、倾听与手机习惯",
      "questions": [
        {
          "q": "目前最大的压力来源",
          "l": "学业考试与成绩",
          "r": "人际交友与烦恼"
        },
        {
          "q": "最梦幻的周末过法",
          "l": "宅家躺平打游戏",
          "r": "出门疯玩一整天"
        },
        {
          "q": "最爱的治愈小奖励",
          "l": "大吃最爱的美食",
          "r": "多给自由刷手机时间"
        },
        {
          "q": "心情不好吐槽时想要啥",
          "l": "听我说就好别说教",
          "r": "直接给我解决办法"
        },
        {
          "q": "平时玩手机的程度",
          "l": "佛系很少在刷",
          "r": "长在手上到睡前"
        }
      ]
    },
    {
      "name": "爸妈有多了解高中生？",
      "desc": "放学、熬夜、心事与零花钱",
      "questions": [
        {
          "q": "放学后最想做的事",
          "l": "立刻回家躺平回血",
          "r": "跟同学去逛街续摊"
        },
        {
          "q": "晚上熬夜学习 vs 睡觉",
          "l": "十点准时躺平睡觉",
          "r": "凌晨两点还在修仙"
        },
        {
          "q": "有秘密第一个跟谁说",
          "l": "马上跟爸妈分享",
          "r": "只跟死党说绝不外传"
        },
        {
          "q": "未来专业与职业选择",
          "l": "参考爸妈的建议",
          "r": "完全按自己梦想走"
        },
        {
          "q": "零花钱的花费风格",
          "l": "精打细算存小金库",
          "r": "两天内光速月光族"
        }
      ]
    },
    {
      "name": "认识十年的朋友默契几分？",
      "desc": "深夜来电、群聊与旅游默契",
      "questions": [
        {
          "q": "凌晨两点突然打电话来",
          "l": "免打扰睡到中午",
          "r": "响两声秒接挺到底"
        },
        {
          "q": "在群聊里的活跃程度",
          "l": "万年潜水已读幽灵",
          "r": "表情包废话刷屏王"
        },
        {
          "q": "去餐厅第一个会点的菜",
          "l": "十年如一日安全牌",
          "r": "专挑最怪新品踩雷"
        },
        {
          "q": "两个人突然冷场的反应",
          "l": "安静刷手机也自在",
          "r": "焦虑找话题尬聊到底"
        },
        {
          "q": "一起旅游的行程风格",
          "l": "到机场再说全凭感觉",
          "r": "表格排满分秒不差"
        }
      ]
    },
    {
      "name": "全班谁最了解我？",
      "desc": "座位、抱佛脚与小组作业",
      "questions": [
        {
          "q": "教室里最想坐的位置",
          "l": "讲台第一排摇滚区",
          "r": "最后一排靠窗神位"
        },
        {
          "q": "大考前的复习节奏",
          "l": "两周前就排表复习",
          "r": "考前一晚临时抱佛脚"
        },
        {
          "q": "小组作业里的角色",
          "l": "扛下全组的带飞组长",
          "r": "佛系配合交完我那份"
        },
        {
          "q": "课间十分钟最常干啥",
          "l": "立刻趴桌补觉回血",
          "r": "冲小卖部抢零食聊天"
        },
        {
          "q": "早上到学校的时间点",
          "l": "提前十五分钟悠闲到",
          "r": "打铃前最后一秒滑铲"
        }
      ]
    }
  ],
  "ja": [
    {
      "name": "恋人ガチ診断",
      "desc": "ケンカ・既読・甘え度",
      "questions": [
        {
          "q": "ケンカの冷戦リミット",
          "l": "3分で謝って仲直り",
          "r": "地球滅亡まで無言"
        },
        {
          "q": "パクチーへの愛憎",
          "l": "天敵、絶対ムリ",
          "r": "追いパクチー最高"
        },
        {
          "q": "宝くじ10億円当たったら",
          "l": "黙って堅実に貯金",
          "r": "明日辞めて世界一周"
        },
        {
          "q": "既読スルー耐性",
          "l": "10分で不安爆発",
          "r": "3日放置でも平気"
        },
        {
          "q": "旅行の計画スタイル",
          "l": "行き当たりばったり",
          "r": "分単位のExcel管理"
        }
      ]
    },
    {
      "name": "親友ツッコミ編",
      "desc": "遅刻・社交電池・秘密保持",
      "questions": [
        {
          "q": "「あと5分で着く」の実態",
          "l": "もう目の前にいる",
          "r": "風呂上がりで未出発"
        },
        {
          "q": "飲み会バッテリー切れ速度",
          "l": "1時間で帰りたい",
          "r": "朝まで二次会コース"
        },
        {
          "q": "ヤバい噂の口の堅さ",
          "l": "墓場まで持っていく",
          "r": "5分で全員に共有"
        },
        {
          "q": "深夜2時のポチり衝動",
          "l": "そっと画面を閉じる",
          "r": "即決、明日の私に任す"
        },
        {
          "q": "元恋人から深夜「起きてる？」",
          "l": "即ブロック＆晒し",
          "r": "「どうしたの？」と返信"
        }
      ]
    },
    {
      "name": "グルメ＆生活クセ",
      "desc": "パイナップルピザ・目覚まし",
      "questions": [
        {
          "q": "酢豚・ピザのパイナップル",
          "l": "法律で禁止すべき",
          "r": "甘じょっぱい神の組み合わせ"
        },
        {
          "q": "朝のアラーム個数",
          "l": "1個でスパッと起床",
          "r": "3分おきに15個セット"
        },
        {
          "q": "ポテトのケチャップ量",
          "l": "たっぷり浸して食べる",
          "r": "塩のみ、つけない派"
        },
        {
          "q": "スマホ充電の焦りライン",
          "l": "60%で充電器を探す",
          "r": "2%でも余裕でスクロール"
        },
        {
          "q": "お風呂ライブの音量",
          "l": "無音でスピード入浴",
          "r": "ドーム公演アンコール"
        }
      ]
    },
    {
      "name": "職場サバイバル",
      "desc": "会議・上司連絡・定時退社",
      "questions": [
        {
          "q": "「メールで済む会議」耐性",
          "l": "対面で話せて嬉しい",
          "r": "魂が抜けそうになる"
        },
        {
          "q": "18時定時ダッシュ力",
          "l": "上司が帰るまで様子見",
          "r": "17:59:59に消滅"
        },
        {
          "q": "退勤後の上司からの連絡",
          "l": "10秒で「承知です」",
          "r": "月曜まで完全ミュート"
        },
        {
          "q": "仕事中のドリンク依存度",
          "l": "水だけで余裕",
          "r": "コーヒー2杯＋甘い飲料"
        },
        {
          "q": "「ちょっと時間ある？」通知",
          "l": "即座に最悪を想像",
          "r": "明日返信でいいや"
        }
      ]
    },
    {
      "name": "旅の相棒チェック",
      "desc": "早起き・迷子・行列・写真",
      "questions": [
        {
          "q": "旅行先の起床スタイル",
          "l": "昼まで寝ていたい",
          "r": "6時起きで朝日ミッション"
        },
        {
          "q": "道に迷った時の態度",
          "l": "地図と相方にイライラ",
          "r": "隠しイベント発見！"
        },
        {
          "q": "行列グルメの待ち時間",
          "l": "10分超えたら別店へ",
          "r": "2時間でも楽しく並ぶ"
        },
        {
          "q": "相棒の写真撮影の忍耐力",
          "l": "1枚撮ってすぐ出発",
          "r": "監督モードで50連写"
        },
        {
          "q": "お土産・免税店の購買力",
          "l": "機内持ち込みのみ",
          "r": "スーツケース買い足し"
        }
      ]
    },
    {
      "name": "付き合う前の5つの質問",
      "desc": "返信・割り勘・元恋人・記念日",
      "questions": [
        {
          "q": "LINEの返信スピード",
          "l": "3秒以内に即レス",
          "r": "気分で3日後に返信"
        },
        {
          "q": "デートの会計スタイル",
          "l": "1円単位できっちり割る",
          "r": "交互におごり合う"
        },
        {
          "q": "元恋人との距離感",
          "l": "即ブロックで連絡ゼロ",
          "r": "普通に友達でいられる"
        },
        {
          "q": "ひとりの時間の必要度",
          "l": "24時間ずっと連絡",
          "r": "週に1日は完全ソロ"
        },
        {
          "q": "イベント・記念日の熱量",
          "l": "スルーして普段通り",
          "r": "花束＆サプライズ必須"
        }
      ]
    },
    {
      "name": "わが子のこと知ってる？",
      "desc": "悩み・休日・ご褒美・スマホ",
      "questions": [
        {
          "q": "今いちばんのストレス",
          "l": "勉強やテストの成績",
          "r": "友達関係やSNSの悩み"
        },
        {
          "q": "理想の休日の過ごし方",
          "l": "家でゴロゴロ＆ゲーム",
          "r": "朝から外で遊び尽くす"
        },
        {
          "q": "最高のご褒美は？",
          "l": "大好物のおやつ＆ご飯",
          "r": "スマホ・ゲーム時間延長"
        },
        {
          "q": "愚痴を聞いてほしい時",
          "l": "説教なし・ただ聞いて",
          "r": "すぐ解決策を一緒に考えて"
        },
        {
          "q": "普段のスマホ依存度",
          "l": "ほとんど触らない派",
          "r": "寝る直前まで手放さない"
        }
      ]
    },
    {
      "name": "親は高校生をわかってる？",
      "desc": "放課後・夜更かし・お小遣い",
      "questions": [
        {
          "q": "放課後の過ごし方",
          "l": "まっすぐ帰宅して休む",
          "r": "友達と寄り道＆遊び"
        },
        {
          "q": "夜の勉強 vs 睡眠",
          "l": "22時にはきっちり就寝",
          "r": "深夜2時が本番の夜型"
        },
        {
          "q": "秘密を最初に話す相手",
          "l": "すぐ親に相談する",
          "r": "親友だけ・親には絶対内緒"
        },
        {
          "q": "将来の進路・夢の選び方",
          "l": "親のアドバイス重視",
          "r": "100%自分の好きな道"
        },
        {
          "q": "お小遣いの使い方",
          "l": "コツコツ貯金マスター",
          "r": "2日で使い切る豪快派"
        }
      ]
    },
    {
      "name": "10年来の親友チェック",
      "desc": "深夜電話・グループ・旅行",
      "questions": [
        {
          "q": "深夜2時の突然の電話",
          "l": "おやすみモードで昼まで無視",
          "r": "2コールで即出て聞く"
        },
        {
          "q": "グループLINEでの存在感",
          "l": "既読スルーの永遠ROM専",
          "r": "スタンプ＆ネタ連投王"
        },
        {
          "q": "お店で最初に頼むもの",
          "l": "10年変わらぬ定番メニュー",
          "r": "一番クセ強な期間限定"
        },
        {
          "q": "ふとした沈黙への反応",
          "l": "無言でも全く気まずくない",
          "r": "焦ってどうでもいい話をする"
        },
        {
          "q": "友達との旅行プラン",
          "l": "空港に着いてからノリで決める",
          "r": "分刻みの完璧しおり作成"
        }
      ]
    },
    {
      "name": "クラスで一番私を知る人",
      "desc": "席・一夜漬け・グループ課題",
      "questions": [
        {
          "q": "教室で一番座りたい席",
          "l": "教卓すぐ前の最前列",
          "r": "一番後ろの窓際の特等席"
        },
        {
          "q": "テスト前の勉強スタイル",
          "l": "2週間前から計画的に",
          "r": "前日の夜に全力一夜漬け"
        },
        {
          "q": "グループ発表での役割",
          "l": "全部まとめるキャリー担当",
          "r": "自分の分だけ平和にこなす"
        },
        {
          "q": "休み時間の定番行動",
          "l": "即机に突っ伏して爆睡",
          "r": "購買へダッシュ＆おしゃべり"
        },
        {
          "q": "朝の登校タイミング",
          "l": "15分前には余裕で着席",
          "r": "チャイム直前にスライディング"
        }
      ]
    }
  ],
  "ko": [
    {
      "name": "연인 영혼 털기",
      "desc": "냉전·읽씹·집착 테스트",
      "questions": [
        {
          "q": "싸우고 냉전 한계",
          "l": "3분 만에 먼저 풀기",
          "r": "지구 멸망까지 침묵"
        },
        {
          "q": "고수 호불호 지수",
          "l": "절대 못 먹음",
          "r": "곱빼기로 추가"
        },
        {
          "q": "로또 1등 당첨 시",
          "l": "조용히 전액 저축",
          "r": "내일 퇴사 후 세계여행"
        },
        {
          "q": "읽씹 참을성",
          "l": "10분이면 상상 폭발",
          "r": "3일 잠수도 쿨하게 OK"
        },
        {
          "q": "여행 계획 스타일",
          "l": "느낌 가는 대로",
          "r": "분 단위 엑셀 일정"
        }
      ]
    },
    {
      "name": "찐친 팩폭 모드",
      "desc": "지각·기빨림·비밀 유지력",
      "questions": [
        {
          "q": "“거의 다 왔어”의 실체",
          "l": "이미 문 앞 대기 중",
          "r": "방금 머리 감고 말리는 중"
        },
        {
          "q": "모임 사회배터리 수명",
          "l": "1시간이면 귀가 본능",
          "r": "해 뜰 때까지 3차 가능"
        },
        {
          "q": "대박 가십 입무게",
          "l": "무덤까지 비밀",
          "r": "5분 만에 단톡방 전파"
        },
        {
          "q": "새벽 2시 충동구매",
          "l": "얌전히 창 닫기",
          "r": "눈 감고 바로 결제"
        },
        {
          "q": "전 애인의 새벽 “자니?”",
          "l": "즉시 차단 & 캡처 공유",
          "r": "“무슨 일이야?” 답장"
        }
      ]
    },
    {
      "name": "먹방 & 생활 습관",
      "desc": "민초·알람·배터리 강박",
      "questions": [
        {
          "q": "하와이안 파인애플 피자",
          "l": "용납 불가 범죄",
          "r": "단짠 천국의 맛"
        },
        {
          "q": "아침 알람 개수",
          "l": "1개로 단번에 기상",
          "r": "3분 간격 15개 설정"
        },
        {
          "q": "감자튀김 케첩 스타일",
          "l": "소스 범벅으로 찍기",
          "r": "순수 소금파 노소스"
        },
        {
          "q": "폰 배터리 불안 기준",
          "l": "60%부터 충전기 탐색",
          "r": "2%에도 여유롭게 시청"
        },
        {
          "q": "샤워 콘서트 볼륨",
          "l": "조용히 초고속 샤워",
          "r": "고척돔 앙코르 30분"
        }
      ]
    },
    {
      "name": "직장인 생존기",
      "desc": "회의·상사 연락·칼퇴력",
      "questions": [
        {
          "q": "“메일로 될 회의” 참기",
          "l": "실시간 수다 환영",
          "r": "영혼 가출 직전"
        },
        {
          "q": "6시 정시 칼퇴력",
          "l": "상사 눈치 보고 대기",
          "r": "5:59:59 투명인간화"
        },
        {
          "q": "퇴근 후 상사 카톡",
          "l": "10초 내 “넵!” 칼답",
          "r": "월요일까지 무음 잠수"
        },
        {
          "q": "출근 음료 의존도",
          "l": "생수면 충분함",
          "r": "아아 2잔 + 달달한 음료"
        },
        {
          "q": "“잠깐 시간 되세요?”",
          "l": "해고 시나리오 가동",
          "r": "마음의 평화, 내일 답장"
        }
      ]
    },
    {
      "name": "여행 메이트 검증",
      "desc": "기상·길치·웨이팅·사진",
      "questions": [
        {
          "q": "여행지 아침 기상",
          "l": "점심까지 푹 자기",
          "r": "새벽 6시 일출 출격"
        },
        {
          "q": "길 잘못 들었을 때",
          "l": "지도랑 친구 탓하기",
          "r": "숨은 골목 보너스!"
        },
        {
          "q": "맛집 웨이팅 한계",
          "l": "10분 넘으면 패스",
          "r": "2시간도 즐겁게 대기"
        },
        {
          "q": "인생샷 촬영 인내심",
          "l": "한 장 찍고 이동",
          "r": "감독 빙의 50연사"
        },
        {
          "q": "기념품·면세점 전투력",
          "l": "기내용 캐리어 미니멀",
          "r": "캐리어 하나 더 구매"
        }
      ]
    },
    {
      "name": "사귀기 전 알아야 할 5가지",
      "desc": "답장·더치페이·전애인·기념일",
      "questions": [
        {
          "q": "카톡 답장 속도 스타일",
          "l": "3초 컷 칼답장",
          "r": "기분 따라 3일 뒤 답장"
        },
        {
          "q": "데이트 비용 계산법",
          "l": "1원까지 깔끔한 더치페이",
          "r": "번갈아 사며 쿨하게"
        },
        {
          "q": "전 애인과의 거리감",
          "l": "완전 차단·연락 제로",
          "r": "쿨하게 친구로 지냄"
        },
        {
          "q": "개인 시간 필요 정도",
          "l": "24시간 찰싹 붙어 연락",
          "r": "매주 혼자만의 충전 필수"
        },
        {
          "q": "기념일·이벤트 중요도",
          "l": "평소처럼 편하게 패스",
          "r": "꽃다발·서프라이즈 필수"
        }
      ]
    },
    {
      "name": "우리 아이 얼마나 알까?",
      "desc": "스트레스·주말·보상·폰 습관",
      "questions": [
        {
          "q": "요즘 가장 큰 스트레스",
          "l": "공부·시험·성적 압박",
          "r": "친구 관계와 인간관계"
        },
        {
          "q": "꿈꾸는 완벽한 주말",
          "l": "집콕 소파·게임 풀코스",
          "r": "하루 종일 밖에서 놀기"
        },
        {
          "q": "최고의 힐링 보상",
          "l": "최애 간식·맛집 플렉스",
          "r": "자유 스마트폰 시간 추가"
        },
        {
          "q": "속상해서 하소연할 때",
          "l": "조언 말고 그냥 들어줘",
          "r": "바로 해결책 같이 찾아줘"
        },
        {
          "q": "평소 스마트폰 사용량",
          "l": "거의 안 만지는 무소유",
          "r": "잠들기 직전까지 한몸"
        }
      ]
    },
    {
      "name": "부모는 고등학생을 알까?",
      "desc": "하교·밤샘·비밀·용돈 습관",
      "questions": [
        {
          "q": "하교 후 가장 하고 싶은 일",
          "l": "칼퇴근 집 가서 기절",
          "r": "친구들과 놀다 들어가기"
        },
        {
          "q": "밤늦게 공부 vs 꿀잠",
          "l": "밤 10시 칼취침 모범생",
          "r": "새벽 2시 올빼미 모드"
        },
        {
          "q": "비밀 생기면 첫 공유 대상",
          "l": "부모님께 바로 말함",
          "r": "찐친만 아는 극비 사항"
        },
        {
          "q": "진로·전공 선택 기준",
          "l": "부모님 조언 적극 반영",
          "r": "100% 내 꿈대로 직진"
        },
        {
          "q": "용돈 소비 스타일",
          "l": "한 푼도 안 쓰고 저축왕",
          "r": "이틀 만에 탕진잼"
        }
      ]
    },
    {
      "name": "10년 지기 찐친 케미 테스트",
      "desc": "새벽 전화·단톡방·여행 스타일",
      "questions": [
        {
          "q": "새벽 2시 갑작스런 전화",
          "l": "방해금지·낮까지 무시",
          "r": "벨 두 번에 바로 받음"
        },
        {
          "q": "단톡방에서의 존재감",
          "l": "읽씹 전문 유령 눈팅러",
          "r": "짤·드립 폭격기 도배왕"
        },
        {
          "q": "식당 가면 첫 주문 메뉴",
          "l": "10년째 똑같은 안전빵",
          "r": "제일 특이한 신메뉴 도전"
        },
        {
          "q": "둘이 갑자기 어색한 침묵",
          "l": "말 없어도 완전 편안함",
          "r": "당황해서 아무 말 대잔치"
        },
        {
          "q": "같이 떠나는 여행 계획",
          "l": "공항 가서 즉흥으로 결정",
          "r": "분 단위 컬러 엑셀 계획"
        }
      ]
    },
    {
      "name": "우리 반 누가 날 제일 알아?",
      "desc": "자리·벼락치기·조별과제",
      "questions": [
        {
          "q": "교실에서 최애 자리",
          "l": "교탁 바로 앞 1열 직관",
          "r": "맨 뒷줄 창가 명당자리"
        },
        {
          "q": "시험 기간 공부 스타일",
          "l": "2주 전부터 계획적 공부",
          "r": "시험 전날 밤샘 벼락치기"
        },
        {
          "q": "조별과제에서의 내 역할",
          "l": "전부 하드캐리하는 조장",
          "r": "내 몫만 평화롭게 완수"
        },
        {
          "q": "쉬는 시간 최애 루틴",
          "l": "책상에 엎드려 꿀잠 충전",
          "r": "매점으로 전력 질주"
        },
        {
          "q": "아침 등교 타이밍",
          "l": "15분 전 여유롭게 도착",
          "r": "종 치기 1초 전 세이프"
        }
      ]
    }
  ],
  "es": [
    {
      "name": "Pareja al Límite",
      "desc": "Peleas, vistos y celos",
      "questions": [
        {
          "q": "Límite de ley del hielo",
          "l": "Arreglo en 3 min",
          "r": "Hasta el fin del mundo"
        },
        {
          "q": "Amor/odio al cilantro",
          "l": "Enemigo mortal",
          "r": "Échale el doble"
        },
        {
          "q": "Ganar 10M en la lotería",
          "l": "Invertirlo en silencio",
          "r": "Renunciar y volar ya"
        },
        {
          "q": "Que te dejen en visto",
          "l": "Drama en 10 min",
          "r": "Tranquilo 3 días"
        },
        {
          "q": "Organizar vacaciones",
          "l": "Improvisar y dormir",
          "r": "Excel al minuto"
        }
      ]
    },
    {
      "name": "Mejores Amigos",
      "desc": "Impuntualidad, salseo y batería",
      "questions": [
        {
          "q": "«Llego en 5 min» real",
          "l": "Ya estoy abajo",
          "r": "Recién salí de la ducha"
        },
        {
          "q": "Batería social",
          "l": "Huyo en 1 hora",
          "r": "Hasta el amanecer"
        },
        {
          "q": "Guardar un cotilleo",
          "l": "A la tumba",
          "r": "Al grupo en 5 min"
        },
        {
          "q": "Compras a las 2 AM",
          "l": "Cierro la pestaña",
          "r": "Pago con un clic"
        },
        {
          "q": "Ex escribe «¿despierto?»",
          "l": "Bloqueo y captura",
          "r": "Respondo «¿qué pasa?»"
        }
      ]
    },
    {
      "name": "Comida y Manías",
      "desc": "Pizza con piña y alarmas",
      "questions": [
        {
          "q": "Piña en la pizza",
          "l": "Delito culinario",
          "r": "Gloria agridulce"
        },
        {
          "q": "Alarmas para despertar",
          "l": "1 alarma y arriba",
          "r": "15 alarmas cada 3 min"
        },
        {
          "q": "Patatas y kétchup",
          "l": "Bañadas en salsa",
          "r": "Solo sal, sin salsa"
        },
        {
          "q": "Ansiedad de batería",
          "l": "Pánico al 60%",
          "r": "Relax al 2%"
        },
        {
          "q": "Concierto en la ducha",
          "l": "Silencio exprés",
          "r": "Gira mundial de 30 min"
        }
      ]
    },
    {
      "name": "Supervivencia Laboral",
      "desc": "Reuniones, jefes y salida",
      "questions": [
        {
          "q": "Reunión que era un email",
          "l": "Amo vernos en vivo",
          "r": "Tortura absoluta"
        },
        {
          "q": "Salir puntual a las 6",
          "l": "Espero al jefe",
          "r": "Me voy a las 5:59:59"
        },
        {
          "q": "Mensaje del jefe tarde",
          "l": "Contesto en 10 seg",
          "r": "Silencio hasta el lunes"
        },
        {
          "q": "Dependencia del café",
          "l": "Solo agua natural",
          "r": "2 cafés y algo dulce"
        },
        {
          "q": "«¿Tienes un segundo?»",
          "l": "Pánico instantáneo",
          "r": "Zen, respondo mañana"
        }
      ]
    },
    {
      "name": "Compañero de Viaje",
      "desc": "Madrugones, filas y fotos",
      "questions": [
        {
          "q": "Despertar en vacaciones",
          "l": "Dormir hasta mediodía",
          "r": "6 AM a ver el alba"
        },
        {
          "q": "Perderse en otra ciudad",
          "l": "Culpar al mapa",
          "r": "¡Misión secundaria!"
        },
        {
          "q": "Fila por comida viral",
          "l": "Me voy en 10 min",
          "r": "Espero 2 h feliz"
        },
        {
          "q": "Paciencia para fotos",
          "l": "Una foto y seguimos",
          "r": "50 tomas modo director"
        },
        {
          "q": "Compras de recuerdos",
          "l": "Solo mochila mínima",
          "r": "Compro otra maleta"
        }
      ]
    },
    {
      "name": "5 Cosas Antes de Salir",
      "desc": "Mensajes, cuentas, ex y fechas",
      "questions": [
        {
          "q": "Velocidad al responder",
          "l": "Respondo en 3 segundos",
          "r": "Tardo 3 días hábiles"
        },
        {
          "q": "Dividir la cuenta",
          "l": "50/50 exacto al céntimo",
          "r": "Hoy invito yo, luego tú"
        },
        {
          "q": "Límites con los ex",
          "l": "Contacto cero de por vida",
          "r": "Seguimos siendo amigos"
        },
        {
          "q": "Necesidad de espacio",
          "l": "Chat 24/7 sin parar",
          "r": "Días a solas obligatorios"
        },
        {
          "q": "Fechas y aniversarios",
          "l": "Sin líos, plan tranqui",
          "r": "Flores y sorpresa total"
        }
      ]
    },
    {
      "name": "¿Conoces a tu Hijo/a?",
      "desc": "Estrés, findes y pantallas",
      "questions": [
        {
          "q": "Mayor estrés diario",
          "l": "Notas y tareas",
          "r": "Amigos y dramas sociales"
        },
        {
          "q": "Fin de semana soñado",
          "l": "Sofá, manta y videojuegos",
          "r": "Salir a explorar todo el día"
        },
        {
          "q": "Mejor premio o consuelo",
          "l": "Festín de comida favorita",
          "r": "Más tiempo libre de pantalla"
        },
        {
          "q": "Cuando se desahoga",
          "l": "Solo escucha, sin sermón",
          "r": "Ayúdame a resolverlo ya"
        },
        {
          "q": "Uso del móvil y pantallas",
          "l": "Casi ni toca el teléfono",
          "r": "Pegado hasta dormir"
        }
      ]
    },
    {
      "name": "¿Entienden a su Teen?",
      "desc": "Salida, trasnochar y dinero",
      "questions": [
        {
          "q": "Plan al salir de clase",
          "l": "Directo a casa a dormir",
          "r": "Quedar con amigos siempre"
        },
        {
          "q": "Estudiar tarde vs dormir",
          "l": "En la cama a las 22:00",
          "r": "Modo búho a las 2 AM"
        },
        {
          "q": "¿Quién sabe tus secretos?",
          "l": "Se lo cuento a mis padres",
          "r": "Solo a mi mejor amigo/a"
        },
        {
          "q": "Carrera y futuro soñado",
          "l": "Seguir consejo familiar",
          "r": "100% mi propio camino"
        },
        {
          "q": "Estilo con la paga",
          "l": "Ahorro cada centavo",
          "r": "Sin dinero en 48 horas"
        }
      ]
    },
    {
      "name": "Amigos de 10 Años",
      "desc": "Llamadas, grupos y viajes",
      "questions": [
        {
          "q": "Llamada a las 2 AM",
          "l": "No molestar hasta el mediodía",
          "r": "Contesto al segundo tono"
        },
        {
          "q": "Rol en el grupo de chat",
          "l": "Fantasma que solo lee",
          "r": "Spam de memes sin parar"
        },
        {
          "q": "Qué pides en un bar",
          "l": "Lo mismo de siempre",
          "r": "El plato más raro del menú"
        },
        {
          "q": "Silencio incómodo",
          "l": "Cero estrés, pura paz",
          "r": "Hablo tonterías sin parar"
        },
        {
          "q": "Planear viaje juntos",
          "l": "Improvisar en el aeropuerto",
          "r": "Excel con colores y horas"
        }
      ]
    },
    {
      "name": "¿Quién de Clase Me Conoce?",
      "desc": "Sitios, exámenes y grupos",
      "questions": [
        {
          "q": "Asiento ideal en clase",
          "l": "Primera fila junto al profe",
          "r": "Esquina trasera y ventana"
        },
        {
          "q": "Estudiar para exámenes",
          "l": "Dos semanas antes",
          "r": "Sin dormir la noche antes"
        },
        {
          "q": "Rol en trabajo grupal",
          "l": "Líder que carga con todo",
          "r": "Hago mi parte sin drama"
        },
        {
          "q": "Plan favorito en el recreo",
          "l": "Siesta rápida en el pupitre",
          "r": "Correr por snacks y charla"
        },
        {
          "q": "Hora de llegada en la mañana",
          "l": "15 min antes cada día",
          "r": "Entrar justo con el timbre"
        }
      ]
    }
  ],
  "pt": [
    {
      "name": "Casal na Berlinda",
      "desc": "Brigas, vácuo e ciúmes",
      "questions": [
        {
          "q": "Limite do gelo na briga",
          "l": "Faço as pazes em 3 min",
          "r": "Até o fim do mundo"
        },
        {
          "q": "Amor/ódio ao coentro",
          "l": "Inimigo mortal",
          "r": "Coloca em dobro"
        },
        {
          "q": "Ganhar R$ 50 milhões",
          "l": "Investir em silêncio",
          "r": "Pedir demissão amanhã"
        },
        {
          "q": "Visualizar e não responder",
          "l": "Surto em 10 min",
          "r": "Tranquilo por 3 dias"
        },
        {
          "q": "Planejar viagem",
          "l": "Só vibe e soneca",
          "r": "Planilha minuto a minuto"
        }
      ]
    },
    {
      "name": "Melhores Amigos",
      "desc": "Atraso, fofoca e bateria social",
      "questions": [
        {
          "q": "«Chego em 5 min» real",
          "l": "Já estou lá embaixo",
          "r": "Saindo do banho ainda"
        },
        {
          "q": "Bateria social",
          "l": "Quero ir em 1 hora",
          "r": "After até amanhecer"
        },
        {
          "q": "Guardar segredo quente",
          "l": "Levo para o túmulo",
          "r": "Grupo sabe em 5 min"
        },
        {
          "q": "Compras às 2h da manhã",
          "l": "Fecho a aba na paz",
          "r": "Compro em um clique"
        },
        {
          "q": "Ex manda «tá acordado?»",
          "l": "Bloqueio e print",
          "r": "Respondo «oi, tudo?»"
        }
      ]
    },
    {
      "name": "Comida & Manias",
      "desc": "Pizza de abacaxi e alarmes",
      "questions": [
        {
          "q": "Abacaxi na pizza",
          "l": "Crime inafiançável",
          "r": "Paraíso agridoce"
        },
        {
          "q": "Alarmes de manhã",
          "l": "1 alarme e acordo",
          "r": "15 alarmes de 3 em 3m"
        },
        {
          "q": "Batata com ketchup",
          "l": "Afogada no molho",
          "r": "Só sal, sem molho"
        },
        {
          "q": "Pânico de bateria",
          "l": "Agonia com 60%",
          "r": "Rolando feed com 2%"
        },
        {
          "q": "Show no chuveiro",
          "l": "Silêncio total",
          "r": "Bis de estádio lotado"
        }
      ]
    },
    {
      "name": "Sobrevivência no Trabalho",
      "desc": "Reunião, chefe e ponto",
      "questions": [
        {
          "q": "Reunião que era e-mail",
          "l": "Amo falar ao vivo",
          "r": "Tortura emocional"
        },
        {
          "q": "Sair cravado às 18h",
          "l": "Espero o chefe sair",
          "r": "Sumo às 17:59:59"
        },
        {
          "q": "Chefe manda msg tarde",
          "l": "Respondo em 10 seg",
          "r": "Silencioso até segunda"
        },
        {
          "q": "Vício em café no trampo",
          "l": "Só água pura",
          "r": "2 cafés e energético"
        },
        {
          "q": "«Tem um minutinho?»",
          "l": "Pânico imediato",
          "r": "Zen, vejo amanhã"
        }
      ]
    },
    {
      "name": "Parceiro de Viagem",
      "desc": "Acordar cedo, fila e foto",
      "questions": [
        {
          "q": "Acordar nas férias",
          "l": "Dormir até meio-dia",
          "r": "6h pro nascer do sol"
        },
        {
          "q": "Errar o caminho",
          "l": "Culpar o GPS alto",
          "r": "Missão bônus!"
        },
        {
          "q": "Fila de comida famosa",
          "l": "Desisto em 10 min",
          "r": "Espero 2 h numa boa"
        },
        {
          "q": "Paciência para fotos",
          "l": "1 foto e vambora",
          "r": "50 poses modo diretor"
        },
        {
          "q": "Compras e lembrancinhas",
          "l": "Só bagagem de mão",
          "r": "Compro mala extra"
        }
      ]
    },
    {
      "name": "5 Coisas Antes de Namorar",
      "desc": "Mensagens, conta, ex e datas",
      "questions": [
        {
          "q": "Velocidade de resposta",
          "l": "Respondo em 3 segundos",
          "r": "Só em 3 dias úteis"
        },
        {
          "q": "Dividir a conta no date",
          "l": "50/50 na ponta do lápis",
          "r": "Revezar quem paga"
        },
        {
          "q": "Limites com ex",
          "l": "Contato zero pra sempre",
          "r": "Ainda somos amigos de boa"
        },
        {
          "q": "Necessidade de espaço",
          "l": "Conversar 24h por dia",
          "r": "Preciso de dias sozinho"
        },
        {
          "q": "Datas comemorativas",
          "l": "De boa, sem frescura",
          "r": "Flores e surpresa completa"
        }
      ]
    },
    {
      "name": "Você Conhece Seu Filho?",
      "desc": "Estresse, fds e telas",
      "questions": [
        {
          "q": "Maior estresse do dia",
          "l": "Notas e lição de casa",
          "r": "Amigos e tretas sociais"
        },
        {
          "q": "Fim de semana dos sonhos",
          "l": "Sofá, coberta e games",
          "r": "Sair e curtir o dia todo"
        },
        {
          "q": "Melhor recompensa",
          "l": "Lanche favorito caprichado",
          "r": "Tempo extra livre na tela"
        },
        {
          "q": "Quando desabafa um dia ruim",
          "l": "Só escute, sem sermão",
          "r": "Me ajude a resolver logo"
        },
        {
          "q": "Hábito com celular",
          "l": "Mal encosta no aparelho",
          "r": "Grudado até dormir"
        }
      ]
    },
    {
      "name": "Pais Entendem Adolescentes?",
      "desc": "Saída, madrugada e mesada",
      "questions": [
        {
          "q": "Rotina pós-aula",
          "l": "Direto pra casa descansar",
          "r": "Dar rolê com os amigos"
        },
        {
          "q": "Estudar tarde vs dormir",
          "l": "Na cama às 22h em ponto",
          "r": "Modo coruja às 2h da manhã"
        },
        {
          "q": "Quem sabe os segredos?",
          "l": "Conto pros pais na hora",
          "r": "Só melhores amigos sabem"
        },
        {
          "q": "Faculdade e carreira",
          "l": "Seguir conselho da família",
          "r": "100% meu próprio caminho"
        },
        {
          "q": "Como gasta a mesada",
          "l": "Guarda cada moedinha",
          "r": "Zera tudo em 48 horas"
        }
      ]
    },
    {
      "name": "Amigos de 10 Anos",
      "desc": "Ligações, grupo e viagens",
      "questions": [
        {
          "q": "Ligação às 2h da manhã",
          "l": "Não perturbe até meio-dia",
          "r": "Atendo no segundo toque"
        },
        {
          "q": "Energia no grupo do zap",
          "l": "Fantasma que só visualiza",
          "r": "Flood de memes sem parar"
        },
        {
          "q": "Primeiro pedido no menu",
          "l": "Mesmo prato há 10 anos",
          "r": "O item mais doido da casa"
        },
        {
          "q": "Silêncio constrangedor",
          "l": "Total paz no silêncio",
          "r": "Falo besteira sem parar"
        },
        {
          "q": "Planejar viagem juntos",
          "l": "Decidir tudo no aeroporto",
          "r": "Planilha com hora marcada"
        }
      ]
    },
    {
      "name": "Quem da Sala Me Conhece?",
      "desc": "Carteira, prova e trabalho",
      "questions": [
        {
          "q": "Lugar ideal na sala",
          "l": "Primeira fila perto da lousa",
          "r": "Fundão perto da janela"
        },
        {
          "q": "Estudo pra prova",
          "l": "Duas semanas antes",
          "r": "Virar a noite na véspera"
        },
        {
          "q": "Papel no trabalho em grupo",
          "l": "Líder que carrega o grupo",
          "r": "Faço minha parte na paz"
        },
        {
          "q": "Melhor plano no recreio",
          "l": "Cochilo rápido na carteira",
          "r": "Correr pra cantina e fofoca"
        },
        {
          "q": "Horário de chegada",
          "l": "15 min antes todo dia",
          "r": "Entrar junto com o sinal"
        }
      ]
    }
  ],
  "fr": [
    {
      "name": "Couple au Détecteur",
      "desc": "Disputes, vus et fusion",
      "questions": [
        {
          "q": "Limite du silence radio",
          "l": "Réconcilié en 3 min",
          "r": "Jusqu’à l’apocalypse"
        },
        {
          "q": "Coriandre : amour ou haine",
          "l": "Ennemi juré",
          "r": "Double dose SVP"
        },
        {
          "q": "Gagner 10M au loto",
          "l": "Investir en secret",
          "r": "Démission et tour du monde"
        },
        {
          "q": "Tolérance au « vu »",
          "l": "Panique en 10 min",
          "r": "Zen pendant 3 jours"
        },
        {
          "q": "Organisation des vacances",
          "l": "Au feeling et siestes",
          "r": "Excel à la minute"
        }
      ]
    },
    {
      "name": "Clash Meilleurs Amis",
      "desc": "Retard, potins et batterie",
      "questions": [
        {
          "q": "« J’arrive dans 5 min »",
          "l": "Déjà devant la porte",
          "r": "Tout juste sous la douche"
        },
        {
          "q": "Batterie sociale",
          "l": "Fuite après 1 h",
          "r": "After jusqu’à l’aube"
        },
        {
          "q": "Tenir un gros secret",
          "l": "Dans la tombe",
          "r": "Sur le groupe en 5 min"
        },
        {
          "q": "Achats impulsifs à 2 h",
          "l": "Ferme l’onglet calme",
          "r": "Achat en un clic"
        },
        {
          "q": "Texto de l’ex à 2 h",
          "l": "Blocage et capture",
          "r": "Répond « ça va ? »"
        }
      ]
    },
    {
      "name": "Bouffe & Manies",
      "desc": "Pizza ananas et réveils",
      "questions": [
        {
          "q": "Ananas sur la pizza",
          "l": "Crime culinaire",
          "r": "Délice sucré-salé"
        },
        {
          "q": "Nombre de réveils",
          "l": "1 seul, debout direct",
          "r": "15 réveils toutes les 3 m"
        },
        {
          "q": "Frites et ketchup",
          "l": "Noyées dans la sauce",
          "r": "Sel pur, zéro sauce"
        },
        {
          "q": "Anxiété de batterie",
          "l": "Panique à 60 %",
          "r": "Tranquille à 2 %"
        },
        {
          "q": "Concert sous la douche",
          "l": "Silence express",
          "r": "Stade complet, rappel !"
        }
      ]
    },
    {
      "name": "Survie au Bureau",
      "desc": "Réunions, chef et 18 h",
      "questions": [
        {
          "q": "Réunion qui valait un mail",
          "l": "J’adore échanger live",
          "r": "Souffrance ultime"
        },
        {
          "q": "Partir pile à 18 h",
          "l": "J’attends le chef",
          "r": "Disparu à 17 h 59"
        },
        {
          "q": "Message du chef le soir",
          "l": "Réponse en 10 s",
          "r": "Muet jusqu’à lundi"
        },
        {
          "q": "Dépendance café/boissons",
          "l": "Juste de l’eau",
          "r": "2 cafés + bubble tea"
        },
        {
          "q": "« T’as 2 minutes ? »",
          "l": "Panique immédiate",
          "r": "Zen, demain matin"
        }
      ]
    },
    {
      "name": "Pote de Voyage",
      "desc": "Réveil, détours et photos",
      "questions": [
        {
          "q": "Réveil en vacances",
          "l": "Grasse mat jusqu’à midi",
          "r": "6 h pour le lever du jour"
        },
        {
          "q": "Se tromper de chemin",
          "l": "Engueuler la carte",
          "r": "Quête secondaire bonus !"
        },
        {
          "q": "Attente resto tendance",
          "l": "Abandon après 10 min",
          "r": "2 h avec le sourire"
        },
        {
          "q": "Patience pour les photos",
          "l": "1 cliché et on avance",
          "r": "50 prises, réalisateur"
        },
        {
          "q": "Shopping souvenirs",
          "l": "Cabine minimaliste",
          "r": "Achète une valise extra"
        }
      ]
    },
    {
      "name": "5 Choses Avant de Sortir",
      "desc": "Messages, addition, ex et fêtes",
      "questions": [
        {
          "q": "Vitesse de réponse",
          "l": "Réponse en 3 secondes",
          "r": "Réponse sous 3 jours ouvrés"
        },
        {
          "q": "Partager l'addition",
          "l": "50/50 au centime près",
          "r": "Chacun son tour sans compter"
        },
        {
          "q": "Limites avec les ex",
          "l": "Zéro contact à vie",
          "r": "Toujours potes sans souci"
        },
        {
          "q": "Besoin d'espace perso",
          "l": "Messages 24h/24 non-stop",
          "r": "Journées solo obligatoires"
        },
        {
          "q": "Fêtes et anniversaires",
          "l": "Tranquille, sans chichi",
          "r": "Fleurs et grande surprise"
        }
      ]
    },
    {
      "name": "Connais-tu Ton Enfant ?",
      "desc": "Stress, week-ends et écrans",
      "questions": [
        {
          "q": "Plus grand stress",
          "l": "Notes et devoirs",
          "r": "Amis et histoires sociales"
        },
        {
          "q": "Week-end de rêve",
          "l": "Canapé et jeux vidéo",
          "r": "Dehors à fond toute la journée"
        },
        {
          "q": "Récompense préférée",
          "l": "Festin de snacks favoris",
          "r": "Temps d'écran en bonus"
        },
        {
          "q": "En cas de coup de mou",
          "l": "Écoute-moi, zéro conseil",
          "r": "Aide-moi à régler ça vite"
        },
        {
          "q": "Rapport au téléphone",
          "l": "Touche à peine à l'écran",
          "r": "Collé jusqu'au coucher"
        }
      ]
    },
    {
      "name": "Les Parents & Les Ados",
      "desc": "Sorties, nuits et argent",
      "questions": [
        {
          "q": "Juste après les cours",
          "l": "Direct maison pour dormir",
          "r": "Traîner avec les potes"
        },
        {
          "q": "Réviser tard vs dormir",
          "l": "Au lit à 22h pile",
          "r": "Mode hibou jusqu'à 2h"
        },
        {
          "q": "À qui confier un secret ?",
          "l": "Direct aux parents",
          "r": "Meilleurs potes, top secret"
        },
        {
          "q": "Études et métier rêvé",
          "l": "Suivre l'avis familial",
          "r": "100% ma propre voie"
        },
        {
          "q": "Gestion de l'argent",
          "l": "Économise chaque centime",
          "r": "À sec en 48 heures"
        }
      ]
    },
    {
      "name": "Amis Depuis 10 Ans",
      "desc": "Appels tardifs, groupe et voyages",
      "questions": [
        {
          "q": "Appel surprise à 2h du mat",
          "l": "Mode avion jusqu'à midi",
          "r": "Je décroche en 2 sonneries"
        },
        {
          "q": "Rôle dans le chat de groupe",
          "l": "Fantôme qui lit sans parler",
          "r": "Mitraillette à mèmes"
        },
        {
          "q": "Commande au resto",
          "l": "Même plat depuis 10 ans",
          "r": "Le plat le plus fou"
        },
        {
          "q": "Face à un blanc gênant",
          "l": "Silence 100% confortable",
          "r": "Je parle pour rien en panique"
        },
        {
          "q": "Organiser un voyage",
          "l": "Impro totale à l'aéroport",
          "r": "Tableau Excel minute par minute"
        }
      ]
    },
    {
      "name": "Qui en Classe Me Connaît ?",
      "desc": "Places, révisions et exposés",
      "questions": [
        {
          "q": "Place idéale en classe",
          "l": "Premier rang devant le prof",
          "r": "Au fond près de la fenêtre"
        },
        {
          "q": "Révisions avant exam",
          "l": "Deux semaines en avance",
          "r": "Nuit blanche la veille"
        },
        {
          "q": "Rôle en travail de groupe",
          "l": "Chef qui porte tout le monde",
          "r": "Je fais ma part au calme"
        },
        {
          "q": "Activité à la récré",
          "l": "Sieste express sur la table",
          "r": "Course aux snacks et potins"
        },
        {
          "q": "Arrivée le matin",
          "l": "15 min d'avance chaque jour",
          "r": "Glissade pile à la sonnerie"
        }
      ]
    }
  ],
  "de": [
    {
      "name": "Paar-Härtetest",
      "desc": "Streit, Gelesen & Klammern",
      "questions": [
        {
          "q": "Schmoll-Limit im Streit",
          "l": "Versöhnt in 3 Min.",
          "r": "Bis zum Weltuntergang"
        },
        {
          "q": "Koriander-Meinung",
          "l": "Todfeind, niemals",
          "r": "Doppelte Portion!"
        },
        {
          "q": "10 Mio. im Lotto gewinnen",
          "l": "Still anlegen",
          "r": "Morgen kündigen & weg"
        },
        {
          "q": "Auf „Gelesen“ lassen",
          "l": "Kopfkino nach 10 Min.",
          "r": "3 Tage egal"
        },
        {
          "q": "Urlaubsplanung",
          "l": "Frei Schnauze & Schlaf",
          "r": "Excel auf die Minute"
        }
      ]
    },
    {
      "name": "Beste-Freunde-Roast",
      "desc": "Verspätung, Tratsch & Akku",
      "questions": [
        {
          "q": "„Bin in 5 Min. da“",
          "l": "Stehe schon vor der Tür",
          "r": "Komme aus der Dusche"
        },
        {
          "q": "Sozialer Akku",
          "l": "Nach 1 Std. heim",
          "r": "Feiern bis zum Morgen"
        },
        {
          "q": "Heftiges Geheimnis",
          "l": "Mit ins Grab",
          "r": "Nach 5 Min. im Gruppenchat"
        },
        {
          "q": "2-Uhr-Impulskauf",
          "l": "Tab ruhig schließen",
          "r": "Ein-Klick-Bestellung"
        },
        {
          "q": "Ex schreibt nachts „Wach?“",
          "l": "Block & Screenshot",
          "r": "„Was ist los?“ tippen"
        }
      ]
    },
    {
      "name": "Foodie & Macken",
      "desc": "Pizza Hawaii & Wecker",
      "questions": [
        {
          "q": "Ananas auf Pizza",
          "l": "Kulinarisches Verbrechen",
          "r": "Süß-salziger Himmel"
        },
        {
          "q": "Anzahl Morgenwecker",
          "l": "1 Wecker, sofort wach",
          "r": "15 Wecker alle 3 Min."
        },
        {
          "q": "Pommes mit Ketchup",
          "l": "Ertränken in Soße",
          "r": "Nur Salz, ohne Dip"
        },
        {
          "q": "Akku-Panik-Level",
          "l": "Bei 60 % nervös",
          "r": "Bei 2 % noch chillen"
        },
        {
          "q": "Dusch-Konzert-Lautstärke",
          "l": "Lautloses Blitzduschen",
          "r": "Stadion-Zugabe 30 Min."
        }
      ]
    },
    {
      "name": "Büro-Überleben",
      "desc": "Meetings, Chef & Feierabend",
      "questions": [
        {
          "q": "Meeting statt E-Mail",
          "l": "Lieb’s live zu reden",
          "r": "Reine Seelenqual"
        },
        {
          "q": "Pünktlich um 18 Uhr raus",
          "l": "Warte auf den Chef",
          "r": "Um 17:59:59 weg"
        },
        {
          "q": "Chef schreibt abends",
          "l": "Antwort in 10 Sek.",
          "r": "Stumm bis Montag"
        },
        {
          "q": "Kaffee-Abhängigkeit",
          "l": "Nur stilles Wasser",
          "r": "2 Kaffee + Süßkram"
        },
        {
          "q": "„Hast du kurz Zeit?“",
          "l": "Sofort Panikmodus",
          "r": "Zen, morgen antworten"
        }
      ]
    },
    {
      "name": "Reisebuddy-Check",
      "desc": "Frühstück, Umwege & Fotos",
      "questions": [
        {
          "q": "Aufstehen im Urlaub",
          "l": "Bis mittags schlafen",
          "r": "6 Uhr Sonnenaufgang"
        },
        {
          "q": "Falsch abbiegen",
          "l": "Schimpfen auf die Karte",
          "r": "Gratis-Nebenquest!"
        },
        {
          "q": "Schlange für Trend-Food",
          "l": "Nach 10 Min. weiter",
          "r": "2 Std. fröhlich warten"
        },
        {
          "q": "Foto-Geduld",
          "l": "1 Klick und weiter",
          "r": "50 Fotos, Regie-Modus"
        },
        {
          "q": "Souvenir-Shopping",
          "l": "Minimal-Handgepäck",
          "r": "Extra-Koffer kaufen"
        }
      ]
    },
    {
      "name": "5 Dinge vorm Daten",
      "desc": "Antworten, Rechnung, Ex & Feiern",
      "questions": [
        {
          "q": "Antwort-Tempo im Chat",
          "l": "Antwort in 3 Sekunden",
          "r": "Erst in 3 Werktagen"
        },
        {
          "q": "Rechnung beim Date",
          "l": "Genau 50/50 teilen",
          "r": "Abwechselnd einladen"
        },
        {
          "q": "Kontakt zu Ex-Partnern",
          "l": "Null Kontakt für immer",
          "r": "Locker noch befreundet"
        },
        {
          "q": "Bedarf an Me-Time",
          "l": "24/7 pausenlos texten",
          "r": "Feste Solo-Tage nötig"
        },
        {
          "q": "Jahrestage & Feiertage",
          "l": "Ganz entspannt ignorieren",
          "r": "Blumen & volle Überraschung"
        }
      ]
    },
    {
      "name": "Kennst du dein Kind?",
      "desc": "Stress, Wochenende & Handy",
      "questions": [
        {
          "q": "Größter Alltagsstress",
          "l": "Noten & Hausaufgaben",
          "r": "Freunde & soziales Drama"
        },
        {
          "q": "Traum-Wochenende",
          "l": "Couch & Zocken pur",
          "r": "Den ganzen Tag unterwegs"
        },
        {
          "q": "Beste Belohnung",
          "l": "Lieblings-Snack-Fest",
          "r": "Extra Bildschirmzeit"
        },
        {
          "q": "Bei Frust ablassen",
          "l": "Nur zuhören, kein Rat",
          "r": "Sofort Lösung finden"
        },
        {
          "q": "Handy-Gewohnheiten",
          "l": "Kaum am Bildschirm",
          "r": "Festgeklebt bis ins Bett"
        }
      ]
    },
    {
      "name": "Verstehen Eltern Teens?",
      "desc": "Nach der Schule, Nacht & Geld",
      "questions": [
        {
          "q": "Direkt nach der Schule",
          "l": "Sofort heim & chillen",
          "r": "Mit Freunden abhängen"
        },
        {
          "q": "Lernen vs. Schlafen",
          "l": "Punkt 22 Uhr im Bett",
          "r": "Nachteule bis 2 Uhr früh"
        },
        {
          "q": "Wer erfährt Geheimnisse?",
          "l": "Direkt an die Eltern",
          "r": "Nur beste Freunde, geheim"
        },
        {
          "q": "Traumberuf & Studium",
          "l": "Rat der Familie folgen",
          "r": "100% mein eigener Weg"
        },
        {
          "q": "Umgang mit Taschengeld",
          "l": "Jeden Cent sparen",
          "r": "In 48 Stunden pleite"
        }
      ]
    },
    {
      "name": "10-Jahre-Freunde-Check",
      "desc": "Nachtanruf, Chat & Reisen",
      "questions": [
        {
          "q": "Spontaner 2-Uhr-Anruf",
          "l": "Nicht stören bis mittags",
          "r": "Nach 2x Klingeln dran"
        },
        {
          "q": "Gruppenchat-Rolle",
          "l": "Stiller Mitleser-Geist",
          "r": "Meme-Spam ohne Pause"
        },
        {
          "q": "Erste Bestellung im Lokal",
          "l": "Seit 10 Jahren dasselbe",
          "r": "Verrücktestes Tagesgericht"
        },
        {
          "q": "Peinliche Stille",
          "l": "Schweigen voll entspannt",
          "r": "Panisch drauflos reden"
        },
        {
          "q": "Urlaubsplanung",
          "l": "Am Flughafen improvisieren",
          "r": "Farbcodierte Excel-Liste"
        }
      ]
    },
    {
      "name": "Wer in der Klasse kennt mich?",
      "desc": "Sitzplatz, Pauken & Gruppen",
      "questions": [
        {
          "q": "Traumplatz im Raum",
          "l": "Erste Reihe beim Lehrer",
          "r": "Hinten in der Fensterecke"
        },
        {
          "q": "Lernen vor Klausuren",
          "l": "2 Wochen vorher starten",
          "r": "Nachtschicht vorm Test"
        },
        {
          "q": "Rolle bei Gruppenarbeit",
          "l": "Chef, trägt das ganze Team",
          "r": "Mache entspannt meinen Teil"
        },
        {
          "q": "Lieblings-Pausenplan",
          "l": "Powernap auf dem Tisch",
          "r": "Sprint zum Kiosk"
        },
        {
          "q": "Ankunft am Morgen",
          "l": "Immer 15 Min zu früh",
          "r": "Rein mit dem Klingeln"
        }
      ]
    }
  ],
  "it": [
    {
      "name": "Coppia alla Prova",
      "desc": "Litigi, visualizzato e gelosia",
      "questions": [
        {
          "q": "Limite di silenzio",
          "l": "Pace in 3 minuti",
          "r": "Fino all’apocalisse"
        },
        {
          "q": "Coriandolo: amore/odio",
          "l": "Nemico giurato",
          "r": "Doppio grazie"
        },
        {
          "q": "Vincere 10M alla lotteria",
          "l": "Investire in silenzio",
          "r": "Dimettersi e partire"
        },
        {
          "q": "Lasciati col visualizzato",
          "l": "Panico in 10 min",
          "r": "Sereno per 3 giorni"
        },
        {
          "q": "Piano vacanze",
          "l": "Improvvisare e dormire",
          "r": "Excel al minuto"
        }
      ]
    },
    {
      "name": "Amici senza Filtri",
      "desc": "Ritardi, gossip e batterie",
      "questions": [
        {
          "q": "«Arrivo tra 5 min» vero",
          "l": "Già sotto casa",
          "r": "Appena uscito dalla doccia"
        },
        {
          "q": "Batteria sociale",
          "l": "Scappo dopo 1 ora",
          "r": "Fino all’alba"
        },
        {
          "q": "Tenere un segreto",
          "l": "Nella tomba",
          "r": "In chat entro 5 min"
        },
        {
          "q": "Shopping alle 2 di notte",
          "l": "Chiudo la scheda",
          "r": "Compra in un clic"
        },
        {
          "q": "Ex scrive «sei sveglio?»",
          "l": "Blocco e screenshot",
          "r": "Rispondo «dimmi»"
        }
      ]
    },
    {
      "name": "Cibo & Fissazioni",
      "desc": "Pizza all’ananas e sveglie",
      "questions": [
        {
          "q": "Ananas sulla pizza",
          "l": "Reato alimentare",
          "r": "Delizia agrodolce"
        },
        {
          "q": "Quante sveglie al mattino",
          "l": "1 sola e in piedi",
          "r": "15 sveglie ogni 3 min"
        },
        {
          "q": "Patatine e ketchup",
          "l": "Affogate nella salsa",
          "r": "Solo sale, zero salsa"
        },
        {
          "q": "Ansia batteria telefono",
          "l": "Panico al 60%",
          "r": "Relax totale al 2%"
        },
        {
          "q": "Concerto sotto la doccia",
          "l": "Silenzio lampo",
          "r": "Bis da stadio"
        }
      ]
    },
    {
      "name": "Sopravvivenza Ufficio",
      "desc": "Riunioni, capi e uscita",
      "questions": [
        {
          "q": "Call che bastava una mail",
          "l": "Adoro parlarci live",
          "r": "Agonia pura"
        },
        {
          "q": "Uscire spaccati alle 18",
          "l": "Aspetto il capo",
          "r": "Sparisco alle 17:59"
        },
        {
          "q": "Capo scrive di sera",
          "l": "Rispondo in 10 sec",
          "r": "Muto fino a lunedì"
        },
        {
          "q": "Dipendenza da caffè",
          "l": "Solo acqua naturale",
          "r": "2 caffè + bubble tea"
        },
        {
          "q": "«Hai un secondo?»",
          "l": "Panico immediato",
          "r": "Zen, rispondo domani"
        }
      ]
    },
    {
      "name": "Compagno di Viaggio",
      "desc": "Alba, file e foto",
      "questions": [
        {
          "q": "Sveglia in vacanza",
          "l": "Dormire fino a tardi",
          "r": "Alle 6 per l’alba"
        },
        {
          "q": "Sbagliare strada",
          "l": "Incolpare la mappa",
          "r": "Avventura extra!"
        },
        {
          "q": "Coda per cibo virale",
          "l": "Via dopo 10 min",
          "r": "Aspetto 2 ore felice"
        },
        {
          "q": "Pazienza per le foto",
          "l": "Uno scatto e via",
          "r": "50 pose da regista"
        },
        {
          "q": "Souvenir e duty-free",
          "l": "Solo bagaglio a mano",
          "r": "Compro altra valigia"
        }
      ]
    },
    {
      "name": "5 Cose Prima di Uscire",
      "desc": "Chat, conto, ex e ricorrenze",
      "questions": [
        {
          "q": "Velocità di risposta",
          "l": "Rispondo in 3 secondi",
          "r": "Dopo 3 giorni lavorativi"
        },
        {
          "q": "Dividere il conto",
          "l": "50/50 al centesimo",
          "r": "Offriamo a turno"
        },
        {
          "q": "Confini con gli ex",
          "l": "Contatto zero per sempre",
          "r": "Ancora amici tranquilli"
        },
        {
          "q": "Bisogno di spazio",
          "l": "Chat 24/7 senza sosta",
          "r": "Giorni da solo/a sacri"
        },
        {
          "q": "Feste e anniversari",
          "l": "Relax, nessuna formalità",
          "r": "Fiori e sorpresa totale"
        }
      ]
    },
    {
      "name": "Conosci Tuo Figlio?",
      "desc": "Stress, weekend e schermi",
      "questions": [
        {
          "q": "Stress principale",
          "l": "Voti e compiti",
          "r": "Amici e drammi sociali"
        },
        {
          "q": "Weekend da sogno",
          "l": "Divano e videogiochi",
          "r": "Fuori tutto il giorno"
        },
        {
          "q": "Premio preferito",
          "l": "Scorta di snack preferiti",
          "r": "Tempo extra allo schermo"
        },
        {
          "q": "Quando si sfoga",
          "l": "Solo ascolto, zero prediche",
          "r": "Aiutami a risolvere subito"
        },
        {
          "q": "Uso dello smartphone",
          "l": "Lo tocca pochissimo",
          "r": "Incollato fino a notte"
        }
      ]
    },
    {
      "name": "Genitori vs Adolescenti",
      "desc": "Dopo scuola, notte e paghetta",
      "questions": [
        {
          "q": "Subito dopo scuola",
          "l": "Dritto a casa a riposare",
          "r": "Uscire con gli amici"
        },
        {
          "q": "Studiare tardi vs dormire",
          "l": "A letto alle 22 spaccate",
          "r": "Gufo fino alle 2 di notte"
        },
        {
          "q": "Chi sa i segreti?",
          "l": "Lo dico subito ai genitori",
          "r": "Solo migliori amici, segreto"
        },
        {
          "q": "Studio e carriera futura",
          "l": "Seguire i consigli di casa",
          "r": "100% la mia strada"
        },
        {
          "q": "Gestione della paghetta",
          "l": "Risparmio ogni centesimo",
          "r": "Al verde in 48 ore"
        }
      ]
    },
    {
      "name": "Amici da 10 Anni",
      "desc": "Chiamate, gruppi e viaggi",
      "questions": [
        {
          "q": "Chiamata alle 2 di notte",
          "l": "Non disturbare fino a pranzo",
          "r": "Rispondo al secondo squillo"
        },
        {
          "q": "Energia nella chat",
          "l": "Fantasma che legge e tace",
          "r": "Spam di meme infinito"
        },
        {
          "q": "Primo ordine al ristorante",
          "l": "Solito piatto da 10 anni",
          "r": "Il piatto più assurdo"
        },
        {
          "q": "Silenzio imbarazzante",
          "l": "Pace totale nel silenzio",
          "r": "Parlo a raffica nel panico"
        },
        {
          "q": "Organizzare un viaggio",
          "l": "Improvvisare in aeroporto",
          "r": "Foglio Excel al minuto"
        }
      ]
    },
    {
      "name": "Chi in Classe Mi Conosce?",
      "desc": "Banchi, studio e gruppi",
      "questions": [
        {
          "q": "Banco dei sogni",
          "l": "Prima fila davanti al prof",
          "r": "Ultimo banco alla finestra"
        },
        {
          "q": "Studio per le verifiche",
          "l": "Due settimane prima",
          "r": "Nottata prima dell'esame"
        },
        {
          "q": "Ruolo nei lavori di gruppo",
          "l": "Leader che trascina tutti",
          "r": "Faccio la mia parte sereno"
        },
        {
          "q": "Attività all'intervallo",
          "l": "Pisolino lampo sul banco",
          "r": "Corsa al bar per merenda"
        },
        {
          "q": "Arrivo al mattino",
          "l": "15 min prima ogni giorno",
          "r": "Dentro sull'ultima campanella"
        }
      ]
    }
  ],
  "ru": [
    {
      "name": "Проверка пары",
      "desc": "Ссоры, игнор и ревность",
      "questions": [
        {
          "q": "Лимит молчанки в ссоре",
          "l": "Мирюсь за 3 мин",
          "r": "До конца света"
        },
        {
          "q": "Отношение к кинзе",
          "l": "Злейший враг",
          "r": "Сыпь двойную порцию"
        },
        {
          "q": "Выиграть 10M в лотерею",
          "l": "Тихо вложить всё",
          "r": "Уволиться и улететь"
        },
        {
          "q": "Прочитал и не ответил",
          "l": "Паника за 10 мин",
          "r": "Спокоен 3 дня"
        },
        {
          "q": "Планирование отпуска",
          "l": "На чилле и без плана",
          "r": "Excel по минутам"
        }
      ]
    },
    {
      "name": "Прожарка друзей",
      "desc": "Опоздания, сплетни и заряд",
      "questions": [
        {
          "q": "«Буду через 5 минут»",
          "l": "Уже жду внизу",
          "r": "Только вышел из душа"
        },
        {
          "q": "Социальная батарейка",
          "l": "Домой через 1 час",
          "r": "Афтепати до утра"
        },
        {
          "q": "Хранить горячий секрет",
          "l": "Унесу в могилу",
          "r": "В чате через 5 мин"
        },
        {
          "q": "Шопинг в 2 часа ночи",
          "l": "Спокойно закрою сайт",
          "r": "Покупка в один клик"
        },
        {
          "q": "Бывший пишет «спишь?»",
          "l": "Блок и скриншот",
          "r": "Отвечу «что случилось?»"
        }
      ]
    },
    {
      "name": "Еда и причуды",
      "desc": "Пицца с ананасом и будильники",
      "questions": [
        {
          "q": "Ананасы в пицце",
          "l": "Преступление века",
          "r": "Сладко-солёный рай"
        },
        {
          "q": "Сколько будильников утром",
          "l": "1 штука и сразу встал",
          "r": "15 штук через 3 мин"
        },
        {
          "q": "Картошка фри и кетчуп",
          "l": "Утопить в соусе",
          "r": "Только соль без соуса"
        },
        {
          "q": "Паника из-за заряда",
          "l": "Стресс уже на 60%",
          "r": "Листаю ленту на 2%"
        },
        {
          "q": "Концерт в душе",
          "l": "Молча и быстро",
          "r": "Бисы на стадион"
        }
      ]
    },
    {
      "name": "Выживание в офисе",
      "desc": "Созвоны, босс и конец дня",
      "questions": [
        {
          "q": "Созвон вместо письма",
          "l": "Обожаю живые встречи",
          "r": "Пытка для души"
        },
        {
          "q": "Уход ровно в 18:00",
          "l": "Жду, пока уйдёт босс",
          "r": "Исчезаю в 17:59:59"
        },
        {
          "q": "Сообщение босса вечером",
          "l": "Ответ за 10 секунд",
          "r": "Без звука до понедельника"
        },
        {
          "q": "Зависимость от кофе",
          "l": "Только чистая вода",
          "r": "2 кофе и сладкий напиток"
        },
        {
          "q": "«Есть минутка?» в чате",
          "l": "Сразу паника и стресс",
          "r": "Дзен, отвечу завтра"
        }
      ]
    },
    {
      "name": "Попутчик мечты",
      "desc": "Подъём, очереди и фото",
      "questions": [
        {
          "q": "Подъём в отпуске",
          "l": "Спать до обеда",
          "r": "В 6 утра на рассвет"
        },
        {
          "q": "Свернули не туда",
          "l": "Ругаю карту и всех",
          "r": "Бонусный сайд-квест!"
        },
        {
          "q": "Очередь за хайп-едой",
          "l": "Уйду через 10 мин",
          "r": "2 часа жду с улыбкой"
        },
        {
          "q": "Терпение для фото",
          "l": "1 кадр и идём дальше",
          "r": "50 дублей как режиссёр"
        },
        {
          "q": "Сувениры и дьюти-фри",
          "l": "Только ручная кладь",
          "r": "Куплю лишний чемодан"
        }
      ]
    },
    {
      "name": "5 Вещей До Отношений",
      "desc": "Ответы, счёт, бывшие и даты",
      "questions": [
        {
          "q": "Скорость ответа в чате",
          "l": "Ответ за 3 секунды",
          "r": "Ответ через 3 дня"
        },
        {
          "q": "Как делить счёт",
          "l": "Строго 50/50 до копейки",
          "r": "Угощаем по очереди"
        },
        {
          "q": "Границы с бывшими",
          "l": "Ноль общения навсегда",
          "r": "Спокойно дружим дальше"
        },
        {
          "q": "Личное пространство",
          "l": "На связи 24/7 без пауз",
          "r": "Нужны дни в одиночестве"
        },
        {
          "q": "Праздники и даты",
          "l": "Без пафоса, просто чилл",
          "r": "Цветы и полный сюрприз"
        }
      ]
    },
    {
      "name": "Знаешь Ли Ты Ребёнка?",
      "desc": "Стресс, выходные и гаджеты",
      "questions": [
        {
          "q": "Главный стресс дня",
          "l": "Оценки и домашка",
          "r": "Друзья и общение"
        },
        {
          "q": "Идеальные выходные",
          "l": "Диван и видеоигры",
          "r": "Гулять весь день напролёт"
        },
        {
          "q": "Лучшая награда",
          "l": "Пир из любимых вкусностей",
          "r": "Доп. время в телефоне"
        },
        {
          "q": "Когда жалуется на день",
          "l": "Просто слушай, без советов",
          "r": "Срочно помоги решить"
        },
        {
          "q": "Привычка к экрану",
          "l": "Почти не трогает телефон",
          "r": "В руках до самого сна"
        }
      ]
    },
    {
      "name": "Понимают Ли Подростка?",
      "desc": "После школы, ночь и деньги",
      "questions": [
        {
          "q": "Сразу после уроков",
          "l": "Срочно домой отдыхать",
          "r": "Гулять с друзьями"
        },
        {
          "q": "Учёба ночью vs сон",
          "l": "Спать ровно в 22:00",
          "r": "Режим совы до 2 ночи"
        },
        {
          "q": "Кто узнаёт секреты?",
          "l": "Сразу говорю родителям",
          "r": "Только лучшим друзьям"
        },
        {
          "q": "Выбор вуза и карьеры",
          "l": "Совет семьи на первом месте",
          "r": "100% свой дикий путь"
        },
        {
          "q": "Трата карманных денег",
          "l": "Коплю каждую копейку",
          "r": "Ноль на счету за 48 ч"
        }
      ]
    },
    {
      "name": "Друзья 10 Лет: Тест",
      "desc": "Ночной звонок, чат и трипы",
      "questions": [
        {
          "q": "Звонок в 2 часа ночи",
          "l": "Без звука до полудня",
          "r": "Беру на втором гудке"
        },
        {
          "q": "Роль в общем чате",
          "l": "Тихий призрак-читатель",
          "r": "Спам мемами без конца"
        },
        {
          "q": "Первый заказ в кафе",
          "l": "Одно и то же 10 лет",
          "r": "Самое странное блюдо"
        },
        {
          "q": "Неловкая пауза",
          "l": "Молчим и нам кайфово",
          "r": "В панике несу чушь"
        },
        {
          "q": "План общей поездки",
          "l": "Решим всё в аэропорту",
          "r": "Таблица по минутам"
        }
      ]
    },
    {
      "name": "Кто В Классе Знает Меня?",
      "desc": "Парта, зубрёжка и проекты",
      "questions": [
        {
          "q": "Любимая парта в классе",
          "l": "Первая у доски",
          "r": "Задняя у самого окна"
        },
        {
          "q": "Подготовка к экзамену",
          "l": "Учу за 2 недели",
          "r": "Вся ночь перед сдачей"
        },
        {
          "q": "Роль в групповом проекте",
          "l": "Лидер, тащу всю команду",
          "r": "Спокойно делаю свою часть"
        },
        {
          "q": "План на перемену",
          "l": "Быстрый сон на парте",
          "r": "Спринт в буфет и болтовня"
        },
        {
          "q": "Приход утром в школу",
          "l": "За 15 минут до звонка",
          "r": "Влетаю ровно со звонком"
        }
      ]
    }
  ],
  "tr": [
    {
      "name": "Çift Sorgusu",
      "desc": "Küsme, görüldü ve kıskançlık",
      "questions": [
        {
          "q": "Küs kalma sınırı",
          "l": "3 dakikada barışırım",
          "r": "Kıyamete kadar susarım"
        },
        {
          "q": "Kişniş aşkı / nefreti",
          "l": "Can düşmanım",
          "r": "Bol bol ekle!"
        },
        {
          "q": "Piyangodan 10M çıksa",
          "l": "Sessizce yatırım",
          "r": "Yarın istifa ve gezi"
        },
        {
          "q": "Görüldü yemeye tahammül",
          "l": "10 dakikada kurarım",
          "r": "3 gün umursamam"
        },
        {
          "q": "Tatil planlama tarzı",
          "l": "Akışına bırak & uyu",
          "r": "Dakika dakika Excel"
        }
      ]
    },
    {
      "name": "Kanka Atışması",
      "desc": "Geç kalma, dedikodu ve pil",
      "questions": [
        {
          "q": "“5 dk’ya oradayım” gerçeği",
          "l": "Kapıda bekliyorum",
          "r": "Duştan yeni çıktım"
        },
        {
          "q": "Sosyal pil ömrü",
          "l": "1 saatte kaçış",
          "r": "Sabaha kadar devam"
        },
        {
          "q": "Büyük sırrı tutma",
          "l": "Mezara kadar sır",
          "r": "5 dk’da grupta yayılır"
        },
        {
          "q": "Gece 2 alışveriş dürtüsü",
          "l": "Sekmeyi sakince kapat",
          "r": "Tek tıkla sipariş"
        },
        {
          "q": "Eski sevgili “uyudun mu?”",
          "l": "Anında engel ve SS",
          "r": "“Ne oldu?” yaz"
        }
      ]
    },
    {
      "name": "Yemek & Huylar",
      "desc": "Ananaslı pizza ve alarmlar",
      "questions": [
        {
          "q": "Pizzada ananas",
          "l": "Mutfak suçu resmen",
          "r": "Tatlı-tuzlu cennet"
        },
        {
          "q": "Sabah alarm sayısı",
          "l": "1 alarm hemen uyan",
          "r": "3 dk arayla 15 alarm"
        },
        {
          "q": "Patates & ketçap tarzı",
          "l": "Sosa boğarım",
          "r": "Sadece tuz, sossuz"
        },
        {
          "q": "Telefon şarj paniği",
          "l": "%60’ta priz ararım",
          "r": "%2’de rahat kaydırırım"
        },
        {
          "q": "Duş konseri sesi",
          "l": "Sessiz ve hızlı",
          "r": "Stadyum bis konseri"
        }
      ]
    },
    {
      "name": "Ofis Hayatta Kalma",
      "desc": "Toplantı, patron ve mesai",
      "questions": [
        {
          "q": "E-posta olacak toplantı",
          "l": "Canlı konuşmak güzel",
          "r": "Saf ruhsal işkence"
        },
        {
          "q": "Tam 18:00’de çıkış",
          "l": "Patron çıksın beklerim",
          "r": "17:59:59’da buhar olurum"
        },
        {
          "q": "Mesai sonrası patron mesajı",
          "l": "10 saniyede cevap",
          "r": "Pazartesiye kadar sessiz"
        },
        {
          "q": "İş yerinde kahve bağımlılığı",
          "l": "Sadece sade su",
          "r": "2 kahve + tatlı içecek"
        },
        {
          "q": "“1 dk müsait misin?” mesajı",
          "l": "Anında panik atağı",
          "r": "Zen, yarın dönerim"
        }
      ]
    },
    {
      "name": "Yol Arkadaşı Testi",
      "desc": "Erken kalkma, sıra ve foto",
      "questions": [
        {
          "q": "Tatilde uyanma saati",
          "l": "Öğlene kadar uyku",
          "r": "06:00 gün doğumu görevi"
        },
        {
          "q": "Yolu şaşırınca tepki",
          "l": "Haritaya kızarım",
          "r": "Bonus yan görev!"
        },
        {
          "q": "Popüler yemek sırası",
          "l": "10 dk’da vazgeçerim",
          "r": "2 saat keyifle beklerim"
        },
        {
          "q": "Fotoğraf çekme sabrı",
          "l": "Tek kare yeter",
          "r": "50 poz yönetmen modu"
        },
        {
          "q": "Hediyelik & free-shop",
          "l": "Minimal kabin bagajı",
          "r": "Ekstra valiz alırım"
        }
      ]
    },
    {
      "name": "Sevgili Olmadan 5 Şey",
      "desc": "Mesaj, hesap, eski sevgili",
      "questions": [
        {
          "q": "Mesaja Dönüş Hızı",
          "l": "3 saniyede anında cevap",
          "r": "3 iş günü sonra dönüş"
        },
        {
          "q": "Hesap Ödeme Tarzı",
          "l": "Kuruşuna kadar yarı yarıya",
          "r": "Sırayla ısmarlarız"
        },
        {
          "q": "Eski Sevgili Sınırı",
          "l": "Sonsuza dek sıfır iletişim",
          "r": "Arkadaş kalabiliriz"
        },
        {
          "q": "Kişisel Alan İhtiyacı",
          "l": "7/24 durmadan mesajlaşma",
          "r": "Haftalık tek başıma gün"
        },
        {
          "q": "Özel Gün & Yıldönümü",
          "l": "Gerek yok, rahat takılalım",
          "r": "Çiçek ve tam sürpriz şart"
        }
      ]
    },
    {
      "name": "Çocuğunu Ne Kadar Tanıyorsun?",
      "desc": "Stres, hafta sonu ve ekran",
      "questions": [
        {
          "q": "En Büyük Stres Kaynağı",
          "l": "Notlar ve ödevler",
          "r": "Arkadaşlar ve sosyal dert"
        },
        {
          "q": "Hayaldeki Hafta Sonu",
          "l": "Koltukta keyif ve oyun",
          "r": "Tüm gün dışarıda gezmek"
        },
        {
          "q": "En Sevilen Ödül",
          "l": "En sevdiği atıştırmalık",
          "r": "Ekstra serbest ekran süresi"
        },
        {
          "q": "Dertleşirken Ne İster?",
          "l": "Sadece dinle, öğüt verme",
          "r": "Hemen çözüm bulalım"
        },
        {
          "q": "Telefon & Ekran Alışkanlığı",
          "l": "Neredeyse hiç dokunmaz",
          "r": "Uyuyana kadar elinde"
        }
      ]
    },
    {
      "name": "Aileler Gençleri Tanıyor mu?",
      "desc": "Okul çıkışı, gece ve harçlık",
      "questions": [
        {
          "q": "Okul Çıkışı Rutini",
          "l": "Direkt eve gidip dinlenmek",
          "r": "Arkadaşlarla takılmak"
        },
        {
          "q": "Gece Ders vs Uyku",
          "l": "22:00'de kesin uyku",
          "r": "Gece 2'de baykuş modu"
        },
        {
          "q": "Sırları İlk Kim Duyar?",
          "l": "Hemen aileme anlatırım",
          "r": "Sadece kankam bilir"
        },
        {
          "q": "Bölüm & Kariyer Hayali",
          "l": "Aile tavsiyesine uyarım",
          "r": "%100 kendi yolumu çizerim"
        },
        {
          "q": "Harçlık Harcama Tarzı",
          "l": "Her kuruşu biriktiririm",
          "r": "48 saatte biter gider"
        }
      ]
    },
    {
      "name": "10 Yıllık Dostluk Testi",
      "desc": "Gece araması, grup ve tatil",
      "questions": [
        {
          "q": "Gece 2'de Ani Arama",
          "l": "Öğlene kadar rahatsız etme",
          "r": "İkinci çalışta açarım"
        },
        {
          "q": "Grup Sohbeti Enerjisi",
          "l": "Sessiz hayalet okuyucu",
          "r": "Durmadan meme bombardımanı"
        },
        {
          "q": "Restoranda İlk Sipariş",
          "l": "10 yıldır aynı güvenli yemek",
          "r": "Menüdeki en çılgın şey"
        },
        {
          "q": "Garip Sessizlik Anı",
          "l": "Sessizlikte bile çok rahat",
          "r": "Panikten saçmalayıp durur"
        },
        {
          "q": "Birlikte Tatil Planı",
          "l": "Havalimanında doğaçlama",
          "r": "Dakikası dakikasına Excel"
        }
      ]
    },
    {
      "name": "Sınıfta Beni En İyi Kim Tanır?",
      "desc": "Sıra, sınav ve grup ödevi",
      "questions": [
        {
          "q": "Hayaldeki Sınıf Sırası",
          "l": "Öğretmen önü ilk sıra",
          "r": "En arka cam kenarı"
        },
        {
          "q": "Sınava Çalışma Tarzı",
          "l": "2 hafta önceden planlı",
          "r": "Son gece sabahlamak"
        },
        {
          "q": "Grup Ödevinde Rolü",
          "l": "Lider olup herkesi taşır",
          "r": "Kendi payımı yapar geçerim"
        },
        {
          "q": "Teneffüs Favorisi",
          "l": "Sırada hızlı şekerleme",
          "r": "Kantine koşup sohbet"
        },
        {
          "q": "Sabah Okula Varış",
          "l": "Her gün 15 dk erken",
          "r": "Zil çalarken son saniye"
        }
      ]
    }
  ],
  "ar": [
    {
      "name": "اختبار الثنائي",
      "desc": "الخصام، قراءة الرسائل والغيرة",
      "questions": [
        {
          "q": "حد الصمت وقت الزعل",
          "l": "تصالح خلال ٣ دقائق",
          "r": "حتى نهاية العالم"
        },
        {
          "q": "حب أو كره الكزبرة",
          "l": "عدو لدود",
          "r": "ضاعفها من فضلك"
        },
        {
          "q": "لو ربحت ١٠ ملايين",
          "l": "استثمار بصمت",
          "r": "استقالة وسفر غدًا"
        },
        {
          "q": "الصبر على «تمت القراءة»",
          "l": "أقلق خلال ١٠ دقائق",
          "r": "مرتاح لثلاثة أيام"
        },
        {
          "q": "أسلوب تخطيط الإجازة",
          "l": "عفوية ونوم طويل",
          "r": "جدول إكسل بالدقيقة"
        }
      ]
    },
    {
      "name": "مقالب الأصدقاء",
      "desc": "التأخير، الأسرار والطاقة",
      "questions": [
        {
          "q": "حقيقة «وصلت بعد ٥ دقائق»",
          "l": "أنتظر عند الباب",
          "r": "خرجت من الاستحمام الآن"
        },
        {
          "q": "عمر البطارية الاجتماعية",
          "l": "أهرب بعد ساعة",
          "r": "سهرة حتى الفجر"
        },
        {
          "q": "كتمان الأسرار الساخنة",
          "l": "إلى القبر فورًا",
          "r": "في المجموعة بعد ٥ د"
        },
        {
          "q": "التسوق الساعة ٢ فجرًا",
          "l": "أغلق الصفحة بهدوء",
          "r": "شراء بنقرة واحدة"
        },
        {
          "q": "رسالة من الحبيب السابق ليلاً",
          "l": "حظر وتصوير شاشة",
          "r": "أرد «خير؟»"
        }
      ]
    },
    {
      "name": "الطعام والغرائب",
      "desc": "بيتزا الأناناس والمنبهات",
      "questions": [
        {
          "q": "الأناناس على البيتزا",
          "l": "جريمة بحق المطبخ",
          "r": "لذة حلوة ومالحة"
        },
        {
          "q": "عدد منبهات الصباح",
          "l": "منبه واحد وأستيقظ",
          "r": "١٥ منبهًا كل ٣ دقائق"
        },
        {
          "q": "البطاطس مع الكاتشب",
          "l": "إغراق بالصلصة",
          "r": "ملح فقط دون صلصة"
        },
        {
          "q": "توتر بطارية الهاتف",
          "l": "أقلق عند ٦٠٪",
          "r": "هادئ عند ٢٪"
        },
        {
          "q": "الغناء أثناء الاستحمام",
          "l": "صمت وسرعة",
          "r": "حفل استاد لمدة نصف ساعة"
        }
      ]
    },
    {
      "name": "النجاة في العمل",
      "desc": "الاجتماعات، المدير والمغادرة",
      "questions": [
        {
          "q": "اجتماع كان يكفيه إيميل",
          "l": "أحب النقاش المباشر",
          "r": "عذاب نفسي صافي"
        },
        {
          "q": "المغادرة تمام الساعة ٦",
          "l": "أنتظر خروج المدير",
          "r": "أختفي ٥:٥٩:٥٩"
        },
        {
          "q": "رسالة المدير بعد الدوام",
          "l": "أرد خلال ١٠ ثوانٍ",
          "r": "صامت حتى الاثنين"
        },
        {
          "q": "إدمان القهوة بالعمل",
          "l": "ماء فقط",
          "r": "قهوتان ومشروب حلو"
        },
        {
          "q": "رسالة «عندك دقيقة؟»",
          "l": "ذعر فوري",
          "r": "هدوء وأرد غدًا"
        }
      ]
    },
    {
      "name": "رفيق السفر",
      "desc": "الاستيقاظ، الانتظار والصور",
      "questions": [
        {
          "q": "الاستيقاظ في السفر",
          "l": "النوم حتى الظهر",
          "r": "السادسة لمهمة الشروق"
        },
        {
          "q": "الضياع في الطريق",
          "l": "ألوم الخريطة بغضب",
          "r": "مغامرة إضافية!"
        },
        {
          "q": "طابور مطعم مشهور",
          "l": "أغادر بعد ١٠ دقائق",
          "r": "أنتظر ساعتين بسعادة"
        },
        {
          "q": "الصبر على التصوير",
          "l": "صورة واحدة ونمشي",
          "r": "٥٠ لقطة وضع المخرج"
        },
        {
          "q": "شراء الهدايا والتذكارات",
          "l": "حقيبة يد خفيفة",
          "r": "شراء حقيبة إضافية"
        }
      ]
    },
    {
      "name": "5 أشياء قبل الارتباط",
      "desc": "الردود، الحساب، السابق والمناسبات",
      "questions": [
        {
          "q": "سرعة الرد على الرسائل",
          "l": "رد فوري خلال 3 ثوانٍ",
          "r": "الرد بعد 3 أيام عمل"
        },
        {
          "q": "تقسيم فاتورة الخروج",
          "l": "بالنصف تماماً بدقة",
          "r": "نعزم بعضنا بالتناوب"
        },
        {
          "q": "الحدود مع الحبيب السابق",
          "l": "قطع تواصل للأبد",
          "r": "عادي نبقى أصدقاء"
        },
        {
          "q": "الحاجة للمساحة الشخصية",
          "l": "محادثة 24/7 بلا توقف",
          "r": "أحتاج أياماً لنفسي"
        },
        {
          "q": "المناسبات والأعياد",
          "l": "عادي بدون تكلف",
          "r": "ورد ومفاجأة كاملة"
        }
      ]
    },
    {
      "name": "هل تعرف طفلك حقاً؟",
      "desc": "التوتر، العطلة وعادات الشاشة",
      "questions": [
        {
          "q": "أكبر مصدر توتر يومي",
          "l": "الدرجات والواجبات",
          "r": "الأصدقاء والمشاكل الاجتماعية"
        },
        {
          "q": "عطلة نهاية الأسبوع المثالية",
          "l": "البيت وألعاب الفيديو",
          "r": "الخروج واللعب طوال اليوم"
        },
        {
          "q": "أفضل مكافأة مريحة",
          "l": "وليمة من أكلته المفضلة",
          "r": "وقت إضافي على الشاشة"
        },
        {
          "q": "عندما يفضفض عن يوم سيئ",
          "l": "اسمعني فقط بلا نصائح",
          "r": "ساعدني أجد حلاً فوراً"
        },
        {
          "q": "عادة استخدام الهاتف",
          "l": "نادراً ما يلمسه",
          "r": "ملتصق به حتى النوم"
        }
      ]
    },
    {
      "name": "هل يفهم الأهل المراهق؟",
      "desc": "بعد المدرسة، السهر والمصروف",
      "questions": [
        {
          "q": "روتين ما بعد المدرسة",
          "l": "للبيت فوراً للراحة",
          "r": "الخروج مع الأصدقاء"
        },
        {
          "q": "السهر للدراسة أم النوم",
          "l": "نوم 10 مساءً بالضبط",
          "r": "سهر حتى 2 فجراً يومياً"
        },
        {
          "q": "من يعرف الأسرار أولاً؟",
          "l": "أخبر والديّ فوراً",
          "r": "أعز صديق فقط، سر تام"
        },
        {
          "q": "التخصص والمهنة المستقبلية",
          "l": "أتبع نصيحة العائلة",
          "r": "100% طريقي الخاص"
        },
        {
          "q": "أسلوب صرف المصروف",
          "l": "أوفر كل قرش",
          "r": "ينتهي خلال 48 ساعة"
        }
      ]
    },
    {
      "name": "اختبار أصدقاء 10 سنوات",
      "desc": "مكالمات الليل، القروب والسفر",
      "questions": [
        {
          "q": "مكالمة مفاجئة 2 فجراً",
          "l": "عدم إزعاج حتى الظهر",
          "r": "أرد من ثاني رنة"
        },
        {
          "q": "دورك في قروب الشلة",
          "l": "شبح صامت يقرأ فقط",
          "r": "إرسال ميمز بلا توقف"
        },
        {
          "q": "أول طلب في المطعم",
          "l": "نفس الطبق منذ 10 سنوات",
          "r": "أغرب طبق في القائمة"
        },
        {
          "q": "التعامل مع الصمت المحرج",
          "l": "راحة تامة في الصمت",
          "r": "أتكلم بأي شيء بتوتر"
        },
        {
          "q": "تخطيط السفر معاً",
          "l": "نرتجل في المطار",
          "r": "جدول إكسل بالدقيقة"
        }
      ]
    },
    {
      "name": "من بالصف يعرفني أكثر؟",
      "desc": "المقعد، المذاكرة والمشاريع",
      "questions": [
        {
          "q": "المقعد المفضل بالصف",
          "l": "الصف الأول عند المعلم",
          "r": "آخر مقعد بجانب النافذة"
        },
        {
          "q": "طريقة المذاكرة للاختبار",
          "l": "قبل أسبوعين بنظام",
          "r": "سهر ليلة الاختبار فقط"
        },
        {
          "q": "الدور في مشروع المجموعة",
          "l": "القائد الذي يحمل الكل",
          "r": "أنجز جزئي بهدوء"
        },
        {
          "q": "أفضل نشاط بالفسحة",
          "l": "غفوة سريعة على الطاولة",
          "r": "سباق للمقصف وسوالف"
        },
        {
          "q": "وقت الوصول صباحاً",
          "l": "قبل 15 دقيقة يومياً",
          "r": "أدخل مع رنة الجرس"
        }
      ]
    }
  ],
  "hi": [
    {
      "name": "कपल सोल क्विज़",
      "desc": "नाराज़गी, सीन ज़ोन और आदतें",
      "questions": [
        {
          "q": "लड़ाई में चुप्पी की हद",
          "l": "3 मिनट में मना लूँ",
          "r": "प्रलय तक चुप रहूँ"
        },
        {
          "q": "धनिये से प्यार/नफ़रत",
          "l": "पक्का दुश्मन",
          "r": "डबल डाल दो यार"
        },
        {
          "q": "10 करोड़ लॉटरी लगे तो",
          "l": "चुपचाप निवेश",
          "r": "कल इस्तीफ़ा और वर्ल्ड टूर"
        },
        {
          "q": "मेसेज सीन करके न रिप्लाई",
          "l": "10 मिनट में टेंशन",
          "r": "3 दिन भी चिल"
        },
        {
          "q": "ट्रिप प्लानिंग स्टाइल",
          "l": "बिना प्लान, नींद पक्की",
          "r": "मिनट-दर-मिनट एक्सेल"
        }
      ]
    },
    {
      "name": "बेस्टी रोस्ट",
      "desc": "देरी, गॉसिप और सोशल बैटरी",
      "questions": [
        {
          "q": "“5 मिनट में पहुँचा” का सच",
          "l": "गेट पर खड़ा हूँ",
          "r": "अभी नहाकर निकला हूँ"
        },
        {
          "q": "पार्टी सोशल बैटरी",
          "l": "1 घंटे में घर भागना",
          "r": "सुबह तक आफ्टरपार्टी"
        },
        {
          "q": "बड़ा राज़ छिपाने की क्षमता",
          "l": "क़ब्र तक साथ जाएगा",
          "r": "5 मिनट में ग्रुप चैट"
        },
        {
          "q": "रात 2 बजे ऑनलाइन शॉपिंग",
          "l": "टैब शांति से बंद",
          "r": "एक क्लिक में ऑर्डर"
        },
        {
          "q": "एक्स का रात 2 बजे “जागे हो?”",
          "l": "ब्लॉक और स्क्रीनशॉट",
          "r": "रिप्लाई “क्या हुआ?”"
        }
      ]
    },
    {
      "name": "फ़ूडी और अजीब आदतें",
      "desc": "अनानास पिज़्ज़ा और अलार्म",
      "questions": [
        {
          "q": "पिज़्ज़ा पर अनानास",
          "l": "बिल्कुल गुनाह है",
          "r": "खट्टा-मीठा स्वर्ग"
        },
        {
          "q": "सुबह के अलार्म की गिनती",
          "l": "1 अलार्म में उठना",
          "r": "3 मिनट पर 15 अलार्म"
        },
        {
          "q": "फ़्राइज़ और केचप",
          "l": "सॉस में डुबोकर",
          "r": "सिर्फ़ नमक, नो सॉस"
        },
        {
          "q": "बैटरी लो होने की घबराहट",
          "l": "60% पर चार्जर ढूँढना",
          "r": "2% पर भी मज़े से स्क्रॉल"
        },
        {
          "q": "नहाते वक़्त कॉन्सर्ट",
          "l": "चुपचाप जल्दी नहाना",
          "r": "स्टेडियम वाला एन्कोर"
        }
      ]
    },
    {
      "name": "ऑफ़िस सर्वाइवल",
      "desc": "मीटिंग, बॉस और छुट्टी",
      "questions": [
        {
          "q": "मीटिंग जो ईमेल हो सकती थी",
          "l": "लाइव बात अच्छी लगती है",
          "r": "असली यातना है भाई"
        },
        {
          "q": "शाम 6 बजे ठीक निकलना",
          "l": "बॉस के जाने का इंतज़ार",
          "r": "5:59:59 पर ग़ायब"
        },
        {
          "q": "छुट्टी के बाद बॉस का मेसेज",
          "l": "10 सेकंड में जवाब",
          "r": "सोमवार तक म्यूट"
        },
        {
          "q": "काम में कॉफ़ी/चाय की लत",
          "l": "सिर्फ़ सादा पानी",
          "r": "2 कॉफ़ी + मीठी ड्रिंक"
        },
        {
          "q": "“एक मिनट है?” पिंग",
          "l": "तुरंत पैनिक मोड",
          "r": "शांत, कल जवाब दूँगा"
        }
      ]
    },
    {
      "name": "ट्रैवल बडी चेक",
      "desc": "सुबह उठना, लाइन और फ़ोटो",
      "questions": [
        {
          "q": "छुट्टी में जागने का समय",
          "l": "दोपहर तक सोना",
          "r": "सुबह 6 बजे सनराइज़"
        },
        {
          "q": "गलत रास्ता पकड़ लेने पर",
          "l": "मैप पर गुस्सा करना",
          "r": "बोनस साइड क्वेस्ट!"
        },
        {
          "q": "फ़ेमस फ़ूड लाइन की हद",
          "l": "10 मिनट में चल दो",
          "r": "2 घंटे ख़ुशी से इंतज़ार"
        },
        {
          "q": "फ़ोटो खींचने का सब्र",
          "l": "1 क्लिक और आगे बढ़ो",
          "r": "50 शॉट्स डायरेक्टर मोड"
        },
        {
          "q": "सॉवेनियर और शॉपिंग",
          "l": "मिनिमल कैरी-ऑन",
          "r": "एक्स्ट्रा सूटकेस ख़रीदो"
        }
      ]
    },
    {
      "name": "डेटिंग से पहले 5 बातें",
      "desc": "रिप्लाई, बिल, एक्स और सरप्राइज",
      "questions": [
        {
          "q": "मैसेज रिप्लाई की स्पीड",
          "l": "3 सेकंड में तुरंत रिप्लाई",
          "r": "3 दिन बाद आराम से"
        },
        {
          "q": "डेट का बिल कैसे बांटें",
          "l": "एकदम 50/50 हिसाब",
          "r": "बारी-बारी से ट्रीट दें"
        },
        {
          "q": "एक्स के साथ सीमाएं",
          "l": "हमेशा के लिए नो कॉन्टैक्ट",
          "r": "दोस्त बनकर ठीक हैं"
        },
        {
          "q": "पर्सनल स्पेस की ज़रूरत",
          "l": "24/7 लगातार चैटिंग",
          "r": "अकेले रहने के दिन ज़रूरी"
        },
        {
          "q": "त्योहार और एनिवर्सरी",
          "l": "सिंपल और रिलैक्स",
          "r": "फूल और पूरा सरप्राइज"
        }
      ]
    },
    {
      "name": "अपने बच्चे को कितना जानते हैं?",
      "desc": "तनाव, वीकेंड और फोन आदतें",
      "questions": [
        {
          "q": "सबसे बड़ा रोज़ का तनाव",
          "l": "नंबर और होमवर्क",
          "r": "दोस्त और सोशल ड्रामा"
        },
        {
          "q": "ड्रीम वीकेंड प्लान",
          "l": "घर पर आराम और गेमिंग",
          "r": "पूरा दिन बाहर घूमना"
        },
        {
          "q": "सबसे प्यारा इनाम",
          "l": "पसंदीदा स्नैक्स की दावत",
          "r": "एक्स्ट्रा फ्री स्क्रीन टाइम"
        },
        {
          "q": "बुरे दिन की शिकायत पर",
          "l": "बस सुनो, सलाह मत दो",
          "r": "जल्दी हल निकालने में मदद"
        },
        {
          "q": "फोन इस्तेमाल की आदत",
          "l": "फोन कम ही छूते हैं",
          "r": "सोने तक हाथ में चिपका"
        }
      ]
    },
    {
      "name": "पेरेंट्स टीन्स को कितना जानते हैं?",
      "desc": "स्कूल के बाद, रात और पॉकेट मनी",
      "questions": [
        {
          "q": "स्कूल के बाद का प्लान",
          "l": "सीधे घर जाकर आराम",
          "r": "दोस्तों के साथ घूमना"
        },
        {
          "q": "रात को पढ़ाई बनाम नींद",
          "l": "रात 10 बजे पक्का सोना",
          "r": "रात 2 बजे तक उल्लू मोड"
        },
        {
          "q": "राज़ सबसे पहले किसे बताएं?",
          "l": "माता-पिता को तुरंत",
          "r": "सिर्फ बेस्टी को, टॉप सीक्रेट"
        },
        {
          "q": "करियर और सब्जेक्ट चॉइस",
          "l": "परिवार की सलाह मानें",
          "r": "100% अपना खुद का रास्ता"
        },
        {
          "q": "पॉकेट मनी खर्च का अंदाज़",
          "l": "एक-एक पैसा बचाएं",
          "r": "48 घंटे में पूरा साफ"
        }
      ]
    },
    {
      "name": "10 साल की दोस्ती टेस्ट",
      "desc": "रात का कॉल, ग्रुप और ट्रिप",
      "questions": [
        {
          "q": "रात 2 बजे अचानक कॉल",
          "l": "दोपहर तक DND मोड",
          "r": "दूसरी रिंग पर उठा लूं"
        },
        {
          "q": "ग्रुप चैट में एनर्जी",
          "l": "चुपचाप पढ़ने वाला भूत",
          "r": "लगातार मीम भेजने वाला"
        },
        {
          "q": "रेस्टोरेंट में पहला ऑर्डर",
          "l": "10 साल से वही सेफ डिश",
          "r": "मेनू की सबसे अजीब डिश"
        },
        {
          "q": "अजीब खामोशी का सामना",
          "l": "चुप रहने में भी कूल",
          "r": "घबराकर बकवास शुरू"
        },
        {
          "q": "ट्रिप की प्लानिंग",
          "l": "एयरपोर्ट पर देखा जाएगा",
          "r": "मिनट-दर-मिनट एक्सेल शीट"
        }
      ]
    },
    {
      "name": "क्लास में मुझे कौन जानता है?",
      "desc": "सीट, पढ़ाई और ग्रुप प्रोजेक्ट",
      "questions": [
        {
          "q": "क्लास में पसंदीदा सीट",
          "l": "टीचर के सामने पहली लाइन",
          "r": "पीछे खिड़की वाला कोना"
        },
        {
          "q": "एग्जाम की तैयारी",
          "l": "2 हफ्ते पहले से पढ़ाई",
          "r": "एग्जाम से एक रात पहले"
        },
        {
          "q": "ग्रुप प्रोजेक्ट में रोल",
          "l": "लीडर बनकर सब संभालना",
          "r": "अपना हिस्सा आराम से करना"
        },
        {
          "q": "ब्रेक का पसंदीदा काम",
          "l": "डेस्क पर झपकी लेना",
          "r": "कैंटीन भागना और गपशप"
        },
        {
          "q": "सुबह स्कूल पहुंचने का समय",
          "l": "रोज़ 15 मिनट पहले",
          "r": "घंटी बजते ही एंट्री"
        }
      ]
    }
  ],
  "bn": [
    {
      "name": "কাপল সোল কুইজ",
      "desc": "মান-অভিমান, সিন জোন ও অভ্যাস",
      "questions": [
        {
          "q": "ঝগড়ায় চুপ থাকার সীমা",
          "l": "৩ মিনিটে মানিয়ে নিই",
          "r": "পৃথিবী শেষ হওয়া পর্যন্ত"
        },
        {
          "q": "ধনেপাতা পছন্দ/অপছন্দ",
          "l": "একদম সহ্য হয় না",
          "r": "দ্বিগুণ দাও!"
        },
        {
          "q": "লটারি জিতলে প্রথম কাজ",
          "l": "চুপচাপ জমানো",
          "r": "কালই চাকরি ছেড়ে ভ্রমণ"
        },
        {
          "q": "সিন করে রিপ্লাই না দিলে",
          "l": "১০ মিনিটে চিন্তা শুরু",
          "r": "৩ দিনেও শান্ত"
        },
        {
          "q": "ভ্রমণ প্ল্যান করার স্টাইল",
          "l": "হিসাব ছাড়াই ঘুম ও মজা",
          "r": "মিনিট মেপে এক্সেল"
        }
      ]
    },
    {
      "name": "বেস্টি রোস্ট",
      "desc": "দেরি, আড্ডা ও গোপন কথা",
      "questions": [
        {
          "q": "“৫ মিনিটে আসছি”র আসল মানে",
          "l": "নিচে দাঁড়িয়ে আছি",
          "r": "সবে গোসল করে বেরোলাম"
        },
        {
          "q": "আড্ডার সোশ্যাল ব্যাটারি",
          "l": "১ ঘণ্টায় বাড়ি ফিরতে চাই",
          "r": "ভোর পর্যন্ত চলুক"
        },
        {
          "q": "বড় গোপন কথা রাখার ক্ষমতা",
          "l": "একদম পেটে থাকবে",
          "r": "৫ মিনিটে গ্রুপে ফাঁস"
        },
        {
          "q": "রাত ২টায় অনলাইন শপিং",
          "l": "ট্যাব বন্ধ করে ঘুম",
          "r": "এক ক্লিকে অর্ডার"
        },
        {
          "q": "প্রাক্তনের রাতের “জেগে আছো?”",
          "l": "ব্লক ও স্ক্রিনশট",
          "r": "“কী হয়েছে?” রিপ্লাই"
        }
      ]
    },
    {
      "name": "খাদ্যরসিক ও অভ্যাস",
      "desc": "আনারস পিৎজা ও অ্যালার্ম",
      "questions": [
        {
          "q": "পিৎজায় আনারস",
          "l": "খাবার নিয়ে অপরাধ",
          "r": "টক-মিষ্টি স্বর্গ"
        },
        {
          "q": "সকালে কয়টা অ্যালার্ম",
          "l": "১টাতেই উঠে পড়ি",
          "r": "৩ মিনিট পর পর ১৫টা"
        },
        {
          "q": "ফ্রাইজ ও কেচাপ",
          "l": "সসে ডুবিয়ে খাই",
          "r": "শুধু লবণ, সস ছাড়া"
        },
        {
          "q": "ফোনের চার্জ নিয়ে টেনশন",
          "l": "৬০% হলেই চার্জার",
          "r": "২% চার্জেও রিলস"
        },
        {
          "q": "গোসলের গান কত জোরে",
          "l": "চুপচাপ দ্রুত গোসল",
          "r": "স্টেডিয়াম কনসার্ট"
        }
      ]
    },
    {
      "name": "অফিস সার্ভাইভাল",
      "desc": "মিটিং, বস ও ছুটি",
      "questions": [
        {
          "q": "মেইলে যা হতো তার মিটিং",
          "l": "সরাসরি কথা ভালো",
          "r": "একদম যন্ত্রণা"
        },
        {
          "q": "ঠিক ৬টায় অফিস ছাড়া",
          "l": "বস যাওয়া পর্যন্ত অপেক্ষা",
          "r": "৫:৫৯:৫৯-এ হাওয়া"
        },
        {
          "q": "ছুটির পর বসের মেসেজ",
          "l": "১০ সেকেন্ডে রিপ্লাই",
          "r": "সোমবার পর্যন্ত মিউট"
        },
        {
          "q": "অফিসে চা/কফির নেশা",
          "l": "শুধু পানি",
          "r": "২ কাপ কফি + কোল্ড ড্রিংক"
        },
        {
          "q": "“একটু সময় হবে?” মেসেজ",
          "l": "সাথে সাথে ভয় লাগে",
          "r": "কাল রিপ্লাই দেব"
        }
      ]
    },
    {
      "name": "ভ্রমণ সঙ্গী পরীক্ষা",
      "desc": "সকাল, লাইন ও ছবি",
      "questions": [
        {
          "q": "ট্যুরে ঘুম থেকে ওঠা",
          "l": "দুপুর পর্যন্ত ঘুম",
          "r": "ভোর ৬টায় সূর্যোদয়"
        },
        {
          "q": "রাস্তা ভুল করলে",
          "l": "ম্যাপের ওপর রাগ",
          "r": "নতুন অলিগলি ঘোরা!"
        },
        {
          "q": "জনপ্রিয় খাবারের লাইন",
          "l": "১০ মিনিটে চলে যাই",
          "r": "২ ঘণ্টাও হাসিমুখে"
        },
        {
          "q": "ছবি তোলার ধৈর্য",
          "l": "১ ক্লিক শেষ",
          "r": "পরিচালক হয়ে ৫০টা ছবি"
        },
        {
          "q": "উপহার ও শপিং",
          "l": "ছোট ব্যাগই যথেষ্ট",
          "r": "আরেকটা সুটকেস কিনি"
        }
      ]
    },
    {
      "name": "প্রেমের আগে ৫টি কথা",
      "desc": "রিপ্লাই, বিল, এক্স ও সারপ্রাইজ",
      "questions": [
        {
          "q": "মেসেজ রিপ্লাই স্পিড",
          "l": "৩ সেকেন্ডে ঝটপট রিপ্লাই",
          "r": "৩ দিন পর আরামে উত্তর"
        },
        {
          "q": "ডেটের বিল ভাগ করা",
          "l": "একদম ৫০/৫০ হিসাব",
          "r": "পালা করে খাওয়ানো"
        },
        {
          "q": "এক্সের সাথে সীমানা",
          "l": "চিরতরে যোগাযোগ বন্ধ",
          "r": "বন্ধু হিসেবে ঠিক আছে"
        },
        {
          "q": "নিজের স্পেসের চাহিদা",
          "l": "২৪/৭ লাগাতার চ্যাটিং",
          "r": "একা থাকার দিন চাই"
        },
        {
          "q": "উৎসব ও বার্ষিকী",
          "l": "সাধারণ, কোনো ঝামেলা নেই",
          "r": "ফুল আর পুরো সারপ্রাইজ"
        }
      ]
    },
    {
      "name": "সন্তানকে কতটা চেনেন?",
      "desc": "চাপ, ছুটি ও ফোনের অভ্যাস",
      "questions": [
        {
          "q": "দিনের সবচেয়ে বড় চাপ",
          "l": "নম্বর ও হোমওয়ার্ক",
          "r": "বন্ধু ও সোশ্যাল ঝামেলা"
        },
        {
          "q": "স্বপ্নের ছুটির দিন",
          "l": "ঘরে বসে গেম ও আরাম",
          "r": "সারাদিন বাইরে ঘোরা"
        },
        {
          "q": "সেরা পুরস্কার",
          "l": "প্রিয় খাবারের ভোজ",
          "r": "বাড়তি স্ক্রিন টাইম"
        },
        {
          "q": "মন খারাপের কথা বললে",
          "l": "শুধু শোনো, উপদেশ নয়",
          "r": "দ্রুত সমাধান করে দাও"
        },
        {
          "q": "ফোন ব্যবহারের অভ্যাস",
          "l": "খুব কম ফোন ছোঁয়",
          "r": "ঘুমানো পর্যন্ত হাতে থাকে"
        }
      ]
    },
    {
      "name": "বাবা-মা কি টিনএজার বোঝেন?",
      "desc": "স্কুল ছুটি, রাত জাগা ও হাতখরচ",
      "questions": [
        {
          "q": "স্কুল ছুটির পর",
          "l": "সোজা বাড়ি গিয়ে বিশ্রাম",
          "r": "বন্ধুদের সাথে আড্ডা"
        },
        {
          "q": "রাত জেগে পড়া বনাম ঘুম",
          "l": "রাত ১০টায় সোজা ঘুম",
          "r": "রাত ২টা পর্যন্ত পেঁচা মোড"
        },
        {
          "q": "গোপন কথা আগে কাকে?",
          "l": "বাবা-মাকে সাথে সাথে",
          "r": "শুধু বেস্টিকে, টপ সিক্রেট"
        },
        {
          "q": "ভবিষ্যৎ ক্যারিয়ার পছন্দ",
          "l": "পরিবারের পরামর্শ মেনে",
          "r": "১০০% নিজের স্বপ্নের পথ"
        },
        {
          "q": "হাতখরচ খরচের ধরন",
          "l": "প্রতিটি টাকা জমানো",
          "r": "৪৮ ঘণ্টায় সব শেষ"
        }
      ]
    },
    {
      "name": "১০ বছরের বন্ধুত্ব টেস্ট",
      "desc": "রাতের কল, গ্রুপ ও ট্রিপ",
      "questions": [
        {
          "q": "রাত ২টায় হঠাৎ কল",
          "l": "দুপুর পর্যন্ত সাইলেন্ট",
          "r": "দুই রিংয়েই ফোন তোলা"
        },
        {
          "q": "গ্রুপ চ্যাটে ভূমিকা",
          "l": "চুপচাপ পড়া নীরব ভূত",
          "r": "লাগাতার মিম স্প্যামার"
        },
        {
          "q": "রেস্টুরেন্টে প্রথম অর্ডার",
          "l": "১০ বছর একই নিরাপদ খাবার",
          "r": "মেনুর সবচেয়ে অদ্ভুত পদ"
        },
        {
          "q": "অস্বস্তিকর নীরবতা",
          "l": "চুপ থাকলেও দারুণ শান্তি",
          "r": "ঘাবড়ে আবোলতাবোল বকা"
        },
        {
          "q": "ঘুরতে যাওয়ার প্ল্যান",
          "l": "এয়ারপোর্টে গিয়ে ঠিক হবে",
          "r": "মিনিট ধরে এক্সেল শিট"
        }
      ]
    },
    {
      "name": "ক্লাসে আমায় কে বেশি চেনে?",
      "desc": "সিট, পরীক্ষা ও গ্রুপ কাজ",
      "questions": [
        {
          "q": "ক্লাসের প্রিয় সিট",
          "l": "শিক্ষকের সামনে প্রথম বেঞ্চ",
          "r": "পেছনে জানালার কোণা"
        },
        {
          "q": "পরীক্ষার প্রস্তুতি",
          "l": "২ সপ্তাহ আগে থেকে পড়া",
          "r": "আগের রাতে জেগে পড়া"
        },
        {
          "q": "গ্রুপ প্রজেক্টে ভূমিকা",
          "l": "লিডার হয়ে সব সামলানো",
          "r": "নিজের অংশ শান্তিতে করা"
        },
        {
          "q": "টিফিন ব্রেকের প্ল্যান",
          "l": "ডেস্কে মাথা রেখে ঘুম",
          "r": "ক্যান্টিনে দৌড় আর আড্ডা"
        },
        {
          "q": "সকালে স্কুলে আসা",
          "l": "রোজ ১৫ মিনিট আগে",
          "r": "ঘণ্টা বাজার শেষ সেকেন্ডে"
        }
      ]
    }
  ],
  "id": [
    {
      "name": "Tes Pasangan",
      "desc": "Ngambek, read doang & bucin",
      "questions": [
        {
          "q": "Batas diem-dieman",
          "l": "3 menit baikan",
          "r": "Sampai akhir zaman"
        },
        {
          "q": "Suka/benci daun ketumbar",
          "l": "Musuh bebuyutan",
          "r": "Minta dobel!"
        },
        {
          "q": "Menang lotre 10M",
          "l": "Simpan diam-diam",
          "r": "Resign & keliling dunia"
        },
        {
          "q": "Sabar di-read doang",
          "l": "Overthinking 10 mnt",
          "r": "Santai 3 hari"
        },
        {
          "q": "Gaya rencana liburan",
          "l": "Spontan & tidur",
          "r": "Excel per menit"
        }
      ]
    },
    {
      "name": "Roasting Bestie",
      "desc": "Telat, gosip & baterai sosial",
      "questions": [
        {
          "q": "Arti “5 mnt lagi nyampe”",
          "l": "Udah di depan",
          "r": "Baru selesai mandi"
        },
        {
          "q": "Baterai sosial nongkrong",
          "l": "1 jam pengen pulang",
          "r": "Lanjut sampai subuh"
        },
        {
          "q": "Jaga rahasia panas",
          "l": "Bawa sampai mati",
          "r": "5 mnt masuk grup"
        },
        {
          "q": "Belanja impulsif jam 2 pagi",
          "l": "Tutup tab kalem",
          "r": "Checkout satu klik"
        },
        {
          "q": "Mantan chat “udah tidur?”",
          "l": "Blokir & screenshot",
          "r": "Balas “kenapa?”"
        }
      ]
    },
    {
      "name": "Kuliner & Kebiasaan",
      "desc": "Pizza nanas & alarm",
      "questions": [
        {
          "q": "Nanas di atas pizza",
          "l": "Kejahatan kuliner",
          "r": "Manis gurih mantap"
        },
        {
          "q": "Jumlah alarm pagi",
          "l": "1 alarm langsung melek",
          "r": "15 alarm tiap 3 menit"
        },
        {
          "q": "Makan kentang & saus",
          "l": "Banjir saus",
          "r": "Garam doang, polos"
        },
        {
          "q": "Panik baterai HP",
          "l": "60% langsung cari cas",
          "r": "2% masih santai scroll"
        },
        {
          "q": "Volume konser mandi",
          "l": "Hening ngebut",
          "r": "Encore stadion 30 mnt"
        }
      ]
    },
    {
      "name": "Survival Kantor",
      "desc": "Rapat, bos & jam pulang",
      "questions": [
        {
          "q": "Rapat yang cukup email",
          "l": "Suka diskusi langsung",
          "r": "Siksaan batin"
        },
        {
          "q": "Pulang teng jam 6 sore",
          "l": "Tunggu bos pulang",
          "r": "5:59:59 menghilang"
        },
        {
          "q": "Bos chat di luar jam",
          "l": "Balas 10 detik",
          "r": "Mute sampai Senin"
        },
        {
          "q": "Candu kopi di kantor",
          "l": "Air putih aja",
          "r": "2 kopi + es boba"
        },
        {
          "q": "Ping “ada waktu bentar?”",
          "l": "Langsung panik berat",
          "r": "Zen, balas besok"
        }
      ]
    },
    {
      "name": "Cek Partner Traveling",
      "desc": "Bangun pagi, antre & foto",
      "questions": [
        {
          "q": "Jam bangun saat liburan",
          "l": "Tidur sampai siang",
          "r": "Jam 6 kejar sunrise"
        },
        {
          "q": "Salah jalan di kota orang",
          "l": "Nyalahin Google Maps",
          "r": "Misi sampingan seru!"
        },
        {
          "q": "Antre kuliner viral",
          "l": "10 mnt cabut",
          "r": "2 jam tetap sabar"
        },
        {
          "q": "Sabar fotoin temen",
          "l": "Sekali jepret jalan",
          "r": "50 pose mode sutradara"
        },
        {
          "q": "Belanja oleh-oleh",
          "l": "Koper kabin minimalis",
          "r": "Beli koper tambahan"
        }
      ]
    },
    {
      "name": "5 Hal Sebelum Pacaran",
      "desc": "Chat, patungan, mantan & kado",
      "questions": [
        {
          "q": "Kecepatan Balas Chat",
          "l": "Balas kilat 3 detik",
          "r": "Balas 3 hari kerja"
        },
        {
          "q": "Bagi Tagihan Kencan",
          "l": "Split bill 50/50 persis",
          "r": "Gantian traktir santai"
        },
        {
          "q": "Batasan Sama Mantan",
          "l": "Blokir total selamanya",
          "r": "Masih santai berteman"
        },
        {
          "q": "Kebutuhan Me-Time",
          "l": "Chat 24/7 tanpa henti",
          "r": "Wajib hari sendiri"
        },
        {
          "q": "Momen & Anniversary",
          "l": "Santai aja tanpa ribet",
          "r": "Bunga & kejutan lengkap"
        }
      ]
    },
    {
      "name": "Kenal Anakmu Sendiri?",
      "desc": "Stres, akhir pekan & HP",
      "questions": [
        {
          "q": "Sumber Stres Terbesar",
          "l": "Nilai & tugas sekolah",
          "r": "Teman & drama sosial"
        },
        {
          "q": "Akhir Pekan Impian",
          "l": "Rebahan & main game",
          "r": "Main di luar seharian"
        },
        {
          "q": "Hadiah Penghibur Terbaik",
          "l": "Jajan makanan favorit",
          "r": "Bonus waktu main HP"
        },
        {
          "q": "Saat Curhat Hari Buruk",
          "l": "Dengarkan aja, no ceramah",
          "r": "Bantu cari solusi cepat"
        },
        {
          "q": "Kebiasaan Main HP",
          "l": "Jarang sentuh layar",
          "r": "Nempel sampai tidur"
        }
      ]
    },
    {
      "name": "Ortu Paham Anak SMA?",
      "desc": "Pulang sekolah, begadang & uang",
      "questions": [
        {
          "q": "Kebiasaan Pulang Sekolah",
          "l": "Langsung pulang rebahan",
          "r": "Nongkrong bareng teman"
        },
        {
          "q": "Belajar Malam vs Tidur",
          "l": "Tidur pas jam 10 malam",
          "r": "Mode kalong jam 2 pagi"
        },
        {
          "q": "Curhat Rahasia ke Siapa?",
          "l": "Langsung cerita ke ortu",
          "r": "Cuma bestie, rahasia ketat"
        },
        {
          "q": "Jurusan & Karier Impian",
          "l": "Ikut saran keluarga",
          "r": "100% jalan pilihanku"
        },
        {
          "q": "Gaya Pakai Uang Jajan",
          "l": "Nabung tiap recehan",
          "r": "Ludes dalam 48 jam"
        }
      ]
    },
    {
      "name": "Tes Sahabat 10 Tahun",
      "desc": "Telepon malam, grup & liburan",
      "questions": [
        {
          "q": "Telepon Jam 2 Pagi",
          "l": "Mode hening sampai siang",
          "r": "Angkat di dering kedua"
        },
        {
          "q": "Peran di Grup Chat",
          "l": "Hantu baca doang",
          "r": "Spam meme tak berhenti"
        },
        {
          "q": "Menu Pertama di Resto",
          "l": "Menu aman yang sama terus",
          "r": "Menu paling aneh & baru"
        },
        {
          "q": "Saat Hening Canggung",
          "l": "Diam pun tetap nyaman",
          "r": "Panik ngomong ngawur"
        },
        {
          "q": "Rencana Liburan Bareng",
          "l": "Spontan pas di bandara",
          "r": "Excel rapi per menit"
        }
      ]
    },
    {
      "name": "Siapa di Kelas Paling Kenal?",
      "desc": "Bangku, SKS & kerja kelompok",
      "questions": [
        {
          "q": "Bangku Kelas Impian",
          "l": "Baris depan dekat guru",
          "r": "Pojok belakang dekat jendela"
        },
        {
          "q": "Gaya Belajar Ujian",
          "l": "Cicil 2 minggu sebelum",
          "r": "Sistem kebut semalam"
        },
        {
          "q": "Peran Kerja Kelompok",
          "l": "Ketua yang gendong tim",
          "r": "Santai kerjakan bagianku"
        },
        {
          "q": "Favorit Saat Istirahat",
          "l": "Tidur kilat di meja",
          "r": "Lari ke kantin & gosip"
        },
        {
          "q": "Waktu Datang Pagi",
          "l": "15 menit lebih awal",
          "r": "Masuk pas bel bunyi"
        }
      ]
    }
  ],
  "vi": [
    {
      "name": "Tra hỏi cặp đôi",
      "desc": "Giận dỗi, seen & độ bám",
      "questions": [
        {
          "q": "Giới hạn chiến tranh lạnh",
          "l": "3 phút làm lành",
          "r": "Im lặng tới tận thế"
        },
        {
          "q": "Yêu/ghét rau mùi",
          "l": "Kẻ thù không đội trời chung",
          "r": "Cho thêm gấp đôi!"
        },
        {
          "q": "Trúng số độc đắc",
          "l": "Gửi tiết kiệm bí mật",
          "r": "Mai nghỉ việc đi chơi"
        },
        {
          "q": "Chịu đựng bị seen",
          "l": "10 phút là suy diễn",
          "r": "3 ngày cũng kệ"
        },
        {
          "q": "Kiểu lên lịch du lịch",
          "l": "Ngủ nướng tùy hứng",
          "r": "Excel từng phút"
        }
      ]
    },
    {
      "name": "Bóc phốt bạn thân",
      "desc": "Đi trễ, buôn dưa & pin",
      "questions": [
        {
          "q": "Câu “5 phút nữa tới”",
          "l": "Đã đứng dưới nhà",
          "r": "Vừa tắm xong chưa đi"
        },
        {
          "q": "Pin giao tiếp xã hội",
          "l": "1 tiếng muốn về",
          "r": "Tăng 3 tới sáng"
        },
        {
          "q": "Giữ bí mật chấn động",
          "l": "Mang xuống mồ",
          "r": "5 phút cả nhóm biết"
        },
        {
          "q": "Chốt đơn lúc 2 giờ sáng",
          "l": "Tắt app đi ngủ",
          "r": "1 chạm thanh toán luôn"
        },
        {
          "q": "Người yêu cũ nhắn đêm",
          "l": "Chặn và chụp màn hình",
          "r": "Nhắn lại “sao thế?”"
        }
      ]
    },
    {
      "name": "Ẩm thực & tật lạ",
      "desc": "Pizza dứa & báo thức",
      "questions": [
        {
          "q": "Dứa trên bánh pizza",
          "l": "Tội ác ẩm thực",
          "r": "Chua ngọt đỉnh cao"
        },
        {
          "q": "Số báo thức buổi sáng",
          "l": "1 cái dậy ngay",
          "r": "15 cái cách 3 phút"
        },
        {
          "q": "Khoai tây chiên chấm sốt",
          "l": "Ngập trong tương cà",
          "r": "Nguyên vị không chấm"
        },
        {
          "q": "Áp lực pin điện thoại",
          "l": "60% đã tìm ổ sạc",
          "r": "2% vẫn lướt bình tĩnh"
        },
        {
          "q": "Liveshow phòng tắm",
          "l": "Im lặng tắm nhanh",
          "r": "Hát encore 30 phút"
        }
      ]
    },
    {
      "name": "Sinh tồn công sở",
      "desc": "Họp hành, sếp & tan ca",
      "questions": [
        {
          "q": "Cuộc họp chỉ cần gửi mail",
          "l": "Thích trao đổi trực tiếp",
          "r": "Cực hình thật sự"
        },
        {
          "q": "Tan làm đúng 18:00",
          "l": "Đợi sếp về mới dám",
          "r": "17:59:59 biến mất"
        },
        {
          "q": "Sếp nhắn sau giờ làm",
          "l": "Trả lời trong 10 giây",
          "r": "Tắt tiếng đợi thứ Hai"
        },
        {
          "q": "Nghiện cà phê/trà sữa",
          "l": "Chỉ uống nước lọc",
          "r": "2 ly cà phê + trà sữa"
        },
        {
          "q": "Tin “Hỏi chút được không?”",
          "l": "Hoảng loạn ngay lập tức",
          "r": "Bình tĩnh, mai trả lời"
        }
      ]
    },
    {
      "name": "Bạn đồng hành du lịch",
      "desc": "Dậy sớm, xếp hàng & chụp",
      "questions": [
        {
          "q": "Giờ dậy khi đi du lịch",
          "l": "Ngủ tới trưa mới dậy",
          "r": "6 giờ săn bình minh"
        },
        {
          "q": "Lỡ đi nhầm đường",
          "l": "Bực mình trách bản đồ",
          "r": "Nhiệm vụ phụ bất ngờ!"
        },
        {
          "q": "Xếp hàng quán nổi tiếng",
          "l": "Quá 10 phút bỏ qua",
          "r": "Đợi 2 tiếng vẫn vui"
        },
        {
          "q": "Kiên nhẫn chụp ảnh",
          "l": "1 tấm là đi tiếp",
          "r": "50 tấm như đạo diễn"
        },
        {
          "q": "Mua quà & miễn thuế",
          "l": "Gọn nhẹ xách tay",
          "r": "Mua thêm vali mới"
        }
      ]
    },
    {
      "name": "5 Điều Trước Khi Yêu",
      "desc": "Nhắn tin, chia tiền, người cũ",
      "questions": [
        {
          "q": "Tốc độ trả lời tin nhắn",
          "l": "Rep ngay trong 3 giây",
          "r": "3 ngày sau mới trả lời"
        },
        {
          "q": "Chia hóa đơn hẹn hò",
          "l": "Chia đôi 50/50 chuẩn chỉnh",
          "r": "Thay phiên nhau mời"
        },
        {
          "q": "Ranh giới với người cũ",
          "l": "Chặn sạch không liên hệ",
          "r": "Vẫn làm bạn bình thường"
        },
        {
          "q": "Nhu cầu không gian riêng",
          "l": "Nhắn tin 24/7 không nghỉ",
          "r": "Cần ngày ở một mình"
        },
        {
          "q": "Lễ tết và ngày kỷ niệm",
          "l": "Thoải mái, không cầu kỳ",
          "r": "Hoa và bất ngờ đầy đủ"
        }
      ]
    },
    {
      "name": "Bạn Có Hiểu Con Mình?",
      "desc": "Áp lực, cuối tuần & điện thoại",
      "questions": [
        {
          "q": "Áp lực lớn nhất mỗi ngày",
          "l": "Điểm số và bài tập",
          "r": "Bạn bè và chuyện xã giao"
        },
        {
          "q": "Cuối tuần trong mơ",
          "l": "Nằm nhà chơi game thư giãn",
          "r": "Đi chơi khám phá cả ngày"
        },
        {
          "q": "Phần thưởng thích nhất",
          "l": "Tiệc món ngon yêu thích",
          "r": "Thêm giờ dùng điện thoại"
        },
        {
          "q": "Khi con than buồn",
          "l": "Chỉ lắng nghe, đừng giảng giải",
          "r": "Giúp tìm cách giải quyết ngay"
        },
        {
          "q": "Thói quen dùng điện thoại",
          "l": "Ít khi chạm vào máy",
          "r": "Dính chặt tới lúc ngủ"
        }
      ]
    },
    {
      "name": "Bố Mẹ Hiểu Học Sinh Cấp 3?",
      "desc": "Tan học, thức khuya & tiền tiêu",
      "questions": [
        {
          "q": "Thói quen sau giờ học",
          "l": "Về thẳng nhà nghỉ ngơi",
          "r": "Đi chơi tụ tập với bạn"
        },
        {
          "q": "Thức khuya học hay ngủ",
          "l": "Đúng 10 giờ tối đi ngủ",
          "r": "Cú đêm tới 2 giờ sáng"
        },
        {
          "q": "Bí mật kể cho ai đầu tiên?",
          "l": "Kể ngay với bố mẹ",
          "r": "Chỉ bạn thân biết, tuyệt mật"
        },
        {
          "q": "Chọn ngành & nghề mơ ước",
          "l": "Nghe theo lời khuyên gia đình",
          "r": "100% theo đam mê riêng"
        },
        {
          "q": "Cách tiêu tiền tiêu vặt",
          "l": "Tiết kiệm từng đồng lẻ",
          "r": "Hết sạch trong 48 giờ"
        }
      ]
    },
    {
      "name": "Kiểm Tra Bạn Thân 10 Năm",
      "desc": "Gọi đêm, nhóm chat & du lịch",
      "questions": [
        {
          "q": "Cuộc gọi lúc 2 giờ sáng",
          "l": "Im lặng ngủ tới trưa",
          "r": "Chuông 2 tiếng là bắt máy"
        },
        {
          "q": "Vai trò trong nhóm chat",
          "l": "Tàu ngầm chỉ xem không nói",
          "r": "Thánh spam meme liên tục"
        },
        {
          "q": "Món gọi đầu tiên ở quán",
          "l": "10 năm chỉ một món quen",
          "r": "Thử ngay món lạ nhất"
        },
        {
          "q": "Khi cả hai bỗng im lặng",
          "l": "Im lặng vẫn cực thoải mái",
          "r": "Hoảng lên nói chuyện tào lao"
        },
        {
          "q": "Lên lịch đi du lịch chung",
          "l": "Ra sân bay rồi tính tiếp",
          "r": "File Excel chuẩn từng phút"
        }
      ]
    },
    {
      "name": "Ai Trong Lớp Hiểu Tôi Nhất?",
      "desc": "Chỗ ngồi, ôn thi & làm nhóm",
      "questions": [
        {
          "q": "Chỗ ngồi mơ ước ở lớp",
          "l": "Bàn đầu sát bục giảng",
          "r": "Góc cuối cạnh cửa sổ"
        },
        {
          "q": "Chiến thuật ôn thi",
          "l": "Học trước hẳn 2 tuần",
          "r": "Thức trắng đêm trước thi"
        },
        {
          "q": "Vai trò làm bài nhóm",
          "l": "Nhóm trưởng gánh cả đội",
          "r": "Làm tốt phần mình thôi"
        },
        {
          "q": "Giờ ra chơi hay làm gì",
          "l": "Gục xuống bàn ngủ bù",
          "r": "Chạy xuống căng tin tám chuyện"
        },
        {
          "q": "Giờ đến trường buổi sáng",
          "l": "Sớm 15 phút mỗi ngày",
          "r": "Vào lớp đúng tiếng trống"
        }
      ]
    }
  ],
  "th": [
    {
      "name": "จับเข่าคุยคู่รัก",
      "desc": "งอน เงียบ อ่านไม่ตอบ",
      "questions": [
        {
          "q": "ขีดจำกัดความเงียบตอนงอน",
          "l": "ง้อใน 3 นาที",
          "r": "เงียบยันโลกแตก"
        },
        {
          "q": "ความรัก/เกลียดผักชี",
          "l": "ศัตรูตัวฉกาจ",
          "r": "ใส่เพิ่มสองเท่า!"
        },
        {
          "q": "ถูกหวยรางวัลใหญ่",
          "l": "เก็บเงียบๆ ลงทุน",
          "r": "ลาออกพรุ่งนี้เที่ยวเลย"
        },
        {
          "q": "ทนโดนอ่านไม่ตอบ",
          "l": "10 นาทีเริ่มคิดมาก",
          "r": "หาย 3 วันก็ชิล"
        },
        {
          "q": "สไตล์จัดทริปเที่ยว",
          "l": "นอนตื่นสายตามใจ",
          "r": "ตารางเป๊ะทุกนาที"
        }
      ]
    },
    {
      "name": "เม้าท์แรงเพื่อนซี้",
      "desc": "สาย ช็อตฟีล เก็บความลับ",
      "questions": [
        {
          "q": "ความจริงของ “ใกล้ถึงแล้ว”",
          "l": "รออยู่หน้าประตูแล้ว",
          "r": "เพิ่งอาบน้ำเสร็จ"
        },
        {
          "q": "แบตสังคมหมดเร็วแค่ไหน",
          "l": "1 ชม. อยากกลับบ้าน",
          "r": "ต่อยันเช้าก็ไม่เหนื่อย"
        },
        {
          "q": "เก็บความลับสุดพีค",
          "l": "ตายไปกับความลับ",
          "r": "5 นาทีรู้ทั้งกลุ่ม"
        },
        {
          "q": "ช้อปปิ้งตอนตีสอง",
          "l": "ปิดแท็บอย่างสงบ",
          "r": "กดสั่งทันทีค่อยคิด"
        },
        {
          "q": "แฟนเก่าทัก “นอนยัง” ดึกๆ",
          "l": "บล็อกแล้วแคปประจาน",
          "r": "ตอบ “มีอะไรเหรอ”"
        }
      ]
    },
    {
      "name": "สายกิน & นิสัยแปลก",
      "desc": "พิซซ่าสับปะรด นาฬิกาปลุก",
      "questions": [
        {
          "q": "สับปะรดบนหน้าพิซซ่า",
          "l": "อาชญากรรมอาหาร",
          "r": "อร่อยหวานเค็มลงตัว"
        },
        {
          "q": "จำนวนนาฬิกาปลุก",
          "l": "ปลุกเดียวตื่นเป๊ะ",
          "r": "15 รอบห่าง 3 นาที"
        },
        {
          "q": "เฟรนช์ฟรายส์กับซอส",
          "l": "ชุ่มซอสแบบจัดเต็ม",
          "r": "โรยเกลือเพียวๆ"
        },
        {
          "q": "แบตเหลือกี่เปอร์ถึงลน",
          "l": "60% ก็หาสายชาร์จ",
          "r": "2% ยังไถฟีดชิล"
        },
        {
          "q": "คอนเสิร์ตในห้องน้ำ",
          "l": "อาบเงียบๆ ไวสุด",
          "r": "อังกอร์เต็มสเตเดียม"
        }
      ]
    },
    {
      "name": "เอาตัวรอดออฟฟิศ",
      "desc": "ประชุม หัวหน้า เลิกงาน",
      "questions": [
        {
          "q": "ประชุมที่ส่งเมลก็จบ",
          "l": "ชอบคุยสดมากกว่า",
          "r": "ทรมานใจสุดๆ"
        },
        {
          "q": "เลิกงานตรงเวลา 6 โมง",
          "l": "รอหัวหน้าออกก่อน",
          "r": "17:59:59 หายตัว"
        },
        {
          "q": "หัวหน้าทักนอกเวลางาน",
          "l": "ตอบใน 10 วินาที",
          "r": "ปิดเสียงรอวันจันทร์"
        },
        {
          "q": "ติดกาแฟ/ชานมตอนทำงาน",
          "l": "ดื่มแค่น้ำเปล่า",
          "r": "กาแฟ 2 + ชานมอีก 1"
        },
        {
          "q": "ทัก “ว่างแป๊บไหม”",
          "l": "แพนิกทันทีทันใด",
          "r": "ใจเย็น พรุ่งนี้ตอบ"
        }
      ]
    },
    {
      "name": "เช็กคู่หูสายเที่ยว",
      "desc": "ตื่นเช้า ต่อคิว ถ่ายรูป",
      "questions": [
        {
          "q": "เวลาตื่นตอนไปเที่ยว",
          "l": "นอนยันเที่ยง",
          "r": "6 โมงเช้าล่าพระอาทิตย์"
        },
        {
          "q": "หลงทางระหว่างเที่ยว",
          "l": "บ่นแมปหัวร้อน",
          "r": "ถือเป็นเควสต์ลับ!"
        },
        {
          "q": "ต่อคิวร้านดังสุดฮิต",
          "l": "เกิน 10 นาทีเปลี่ยนร้าน",
          "r": "รอ 2 ชม. ก็ยอม"
        },
        {
          "q": "ความอดทนถ่ายรูปให้กัน",
          "l": "แชะเดียวจบเดินต่อ",
          "r": "50 ช็อตโหมดผู้กำกับ"
        },
        {
          "q": "ช้อปของฝาก & ดิวตี้ฟรี",
          "l": "ใบเล็กมินิมอล",
          "r": "ซื้อกระเป๋าเพิ่มเลย"
        }
      ]
    },
    {
      "name": "5 เรื่องที่ควรรู้ก่อนคบ",
      "desc": "ตอบแชท หารเงิน แฟนเก่า วันสำคัญ",
      "questions": [
        {
          "q": "ความไวในการตอบแชท",
          "l": "ตอบไวใน 3 วินาที",
          "r": "ตอบอีกที 3 วันทำการ"
        },
        {
          "q": "วิธีหารค่าอาหารตอนเดท",
          "l": "หารเป๊ะ 50/50 ทุกบาท",
          "r": "สลับกันเลี้ยงสบายๆ"
        },
        {
          "q": "ขอบเขตกับแฟนเก่า",
          "l": "ตัดขาดไม่ติดต่อตลอดไป",
          "r": "ยังเป็นเพื่อนกันได้ชิลๆ"
        },
        {
          "q": "ความต้องการพื้นที่ส่วนตัว",
          "l": "แชทติดกัน 24 ชั่วโมง",
          "r": "ต้องมีวันอยู่คนเดียว"
        },
        {
          "q": "เทศกาลและวันครบรอบ",
          "l": "เฉยๆ ไม่ต้องจัดเต็ม",
          "r": "ดอกไม้เซอร์ไพรส์ต้องมา"
        }
      ]
    },
    {
      "name": "คุณรู้จักลูกดีแค่ไหน?",
      "desc": "ความเครียด วันหยุด และมือถือ",
      "questions": [
        {
          "q": "เรื่องเครียดที่สุดตอนนี้",
          "l": "เกรดและการบ้าน",
          "r": "เพื่อนและเรื่องสังคม"
        },
        {
          "q": "วันหยุดสุดสัปดาห์ในฝัน",
          "l": "นอนชิลเล่นเกมอยู่บ้าน",
          "r": "ออกไปเที่ยวลุยทั้งวัน"
        },
        {
          "q": "รางวัลปลอบใจที่ชอบสุด",
          "l": "จัดเต็มของกินสุดโปรด",
          "r": "เพิ่มเวลาเล่นมือถือฟรี"
        },
        {
          "q": "เวลาบ่นเรื่องแย่ๆ อยากได้อะไร",
          "l": "ฟังอย่างเดียวไม่ต้องสอน",
          "r": "ช่วยหาทางแก้ให้เลย"
        },
        {
          "q": "นิสัยการเล่นมือถือ",
          "l": "แทบไม่ค่อยจับเลย",
          "r": "ติดหนึบจนถึงเวลานอน"
        }
      ]
    },
    {
      "name": "พ่อแม่เข้าใจวัยรุ่นแค่ไหน?",
      "desc": "หลังเลิกเรียน นอนดึก ค่าขนม",
      "questions": [
        {
          "q": "หลังเลิกเรียนอยากทำอะไร",
          "l": "รีบกลับบ้านไปนอนพัก",
          "r": "ไปเที่ยวแฮงเอาท์กับเพื่อน"
        },
        {
          "q": "อ่านหนังสือดึก vs นอนไว",
          "l": "4 ทุ่มเป๊ะหลับสบาย",
          "r": "สายนกฮูกโต้รุ่งตี 2"
        },
        {
          "q": "มีความลับบอกใครคนแรก",
          "l": "เล่าให้พ่อแม่ฟังทันที",
          "r": "บอกแค่เพื่อนซี้ ความลับสุดยอด"
        },
        {
          "q": "การเลือกคณะและอาชีพ",
          "l": "ทำตามคำแนะนำครอบครัว",
          "r": "ลุยตามฝันตัวเอง 100%"
        },
        {
          "q": "สไตล์การใช้ค่าขนม",
          "l": "เก็บออมทุกบาททุกสตางค์",
          "r": "หมดเกลี้ยงใน 48 ชั่วโมง"
        }
      ]
    },
    {
      "name": "เช็กความซี้เพื่อน 10 ปี",
      "desc": "โทรดึก แชทกลุ่ม และทริปเที่ยว",
      "questions": [
        {
          "q": "โทรหาตอนตี 2 แบบไม่บอก",
          "l": "ปิดเสียงหลับยาวถึงเที่ยง",
          "r": "ดัง 2 ทีรับสายทันที"
        },
        {
          "q": "บทบาทในแชทกลุ่มเพื่อน",
          "l": "สายซุ่มอ่านไม่เคยตอบ",
          "r": "เจ้าพ่อสแปมมีมไม่หยุด"
        },
        {
          "q": "เมนูแรกที่สั่งในร้านอาหาร",
          "l": "เมนูเดิมซ้ำมา 10 ปี",
          "r": "ลองเมนูแปลกสุดในร้าน"
        },
        {
          "q": "เมื่อจู่ๆ เดดแอร์เงียบกริบ",
          "l": "เงียบก็ยังสบายใจสุดๆ",
          "r": "ลนรีบชวนคุยไปเรื่อย"
        },
        {
          "q": "สไตล์จัดทริปเที่ยวด้วยกัน",
          "l": "ไปด้นสดเอาที่สนามบิน",
          "r": "ตาราง Excel เป๊ะทุกนาที"
        }
      ]
    },
    {
      "name": "ใครในห้องรู้จักฉันดีสุด?",
      "desc": "ที่นั่ง อ่านสอบ และงานกลุ่ม",
      "questions": [
        {
          "q": "ที่นั่งในฝันในห้องเรียน",
          "l": "แถวหน้าสุดติดโต๊ะครู",
          "r": "หลังห้องมุมริมหน้าต่าง"
        },
        {
          "q": "สไตล์อ่านหนังสือสอบ",
          "l": "อ่านล่วงหน้า 2 สัปดาห์",
          "r": "โต้รุ่งคืนก่อนสอบเท่านั้น"
        },
        {
          "q": "บทบาทตอนทำงานกลุ่ม",
          "l": "หัวหน้าสายแบกทั้งกลุ่ม",
          "r": "ทำส่วนตัวเองชิลๆ จบ"
        },
        {
          "q": "พักเบรกชอบทำอะไรมากสุด",
          "l": "ฟุบโต๊ะงีบชาร์จพลัง",
          "r": "วิ่งไปโรงอาหารเม้าท์มอย"
        },
        {
          "q": "เวลาไปถึงโรงเรียนตอนเช้า",
          "l": "มาก่อนเวลา 15 นาทีทุกวัน",
          "r": "สไลด์เข้าห้องตอนออดดัง"
        }
      ]
    }
  ]
};

if (typeof module !== 'undefined') module.exports = { PACK_META, MIX_META, GAME_I18N, PACK_I18N };
