'use strict';

// Built-in spectrum packs (IDs 0..2 preserved for full v001 #s= compatibility)
// plus Mix 5 metadata and localized dynamic copy across all 18 languages.
const PACK_META = [
  { id: 0, emoji: '💘', defaults: [22, 78, 86, 35, 68] },
  { id: 1, emoji: '👯‍♀️', defaults: [82, 30, 91, 18, 74] },
  { id: 2, emoji: '🌶️', defaults: [88, 12, 65, 92, 40] },
  { id: 3, emoji: '💼', defaults: [78, 25, 84, 60, 42] },
  { id: 4, emoji: '✈️', defaults: [35, 82, 28, 70, 55] }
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
  en: [
    {
      name: 'Couple Soul Quiz', desc: 'Fights, phones & clinginess',
      questions: [
        { q: 'Silent Treatment Limit', l: 'Make up in 3 min', r: 'Until the apocalypse' },
        { q: 'Cilantro Love / Hate', l: 'Mortal enemy', r: 'Soulmate, pile it on' },
        { q: 'Win $10M Lottery', l: 'Quietly invest all', r: 'Quit tomorrow & fly' },
        { q: 'Left on Read Tolerance', l: 'Spiral in 10 min', r: 'Chill for 3 days' },
        { q: 'Vacation Planning Style', l: 'Pure vibes & naps', r: 'Minute-by-minute Excel' }
      ]
    },
    {
      name: 'Bestie Roast', desc: 'Lateness, drama & social battery',
      questions: [
        { q: '"I\'m 5 Min Away" Reality', l: 'Already waiting outside', r: 'Just out of shower' },
        { q: 'Social Battery Life', l: 'Escape after 1 hr', r: 'Afterparty till dawn' },
        { q: 'Keeping Juicy Secrets', l: 'Take it to the grave', r: 'Group chat knows in 5m' },
        { q: '2 AM Impulse Shopping', l: 'Close tab peacefully', r: 'One-click checkout' },
        { q: 'Ex Texts "U Up?" at 2 AM', l: 'Instant block & roast', r: 'Reply "What\'s up?"' }
      ]
    },
    {
      name: 'Foodie & Quirks', desc: 'Pineapple pizza, alarms & quirks',
      questions: [
        { q: 'Pineapple on Pizza', l: 'Illegal culinary crime', r: 'Sweet & savory heaven' },
        { q: 'Morning Alarm Count', l: '1 alarm, instant rise', r: '15 alarms, 3 min apart' },
        { q: 'Fries & Ketchup Method', l: 'Drown them in sauce', r: 'Pure salt, zero dip' },
        { q: 'Phone Battery Anxiety', l: 'Panic at 60%', r: 'Scrolling calmly at 2%' },
        { q: 'Shower Concert Volume', l: 'Silent speed-run', r: 'Sold-out stadium encore' }
      ]
    },
    {
      name: 'Office Survival', desc: 'Meetings, bosses & clocking out',
      questions: [
        { q: '"Could Be an Email" Meetings', l: 'Love every live sync', r: 'Pure soul-crushing pain' },
        { q: 'Clocking Out at 6:00 PM', l: 'Wait for boss to leave', r: 'Gone at 5:59:59' },
        { q: 'Boss Texts After Hours', l: 'Reply in 10 seconds', r: 'Mute until Monday' },
        { q: 'Workday Drink Dependency', l: 'Plain water only', r: '2 coffees + iced boba' },
        { q: '"Got a Quick Sec?" Ping', l: 'Instant panic spiral', r: 'Zen, reply tomorrow' }
      ]
    },
    {
      name: 'Travel Buddy Check', desc: 'Alarms, wrong turns & lines',
      questions: [
        { q: 'Vacation Wake-Up Time', l: 'Sleep until noon', r: '6 AM sunrise mission' },
        { q: 'Taking a Wrong Turn', l: 'Blame the map loudly', r: 'Bonus side quest!' },
        { q: 'Viral Food Queue Limit', l: 'Leave after 10 min', r: 'Wait 2 hrs happily' },
        { q: 'Photo-Taking Patience', l: 'One snap, keep walking', r: '50 shots, director mode' },
        { q: 'Souvenir Shopping Energy', l: 'Carry-on minimalist', r: 'Buy a spare suitcase' }
      ]
    }
  ],
  'zh-TW': [
    {
      name: '情侶靈魂拷問', desc: '冷戰、查手機、黏人度攤牌',
      questions: [
        { q: '吵架冷戰極限', l: '3 分鐘就哄', r: '撐到世界末日' },
        { q: '對香菜的愛恨值', l: '死敵 0 容忍', r: '靈魂伴侶加爆' },
        { q: '中樂透一億的第一念頭', l: '全存定存不說', r: '明天離職環遊世界' },
        { q: '訊息已讀不回忍耐度', l: '10 分鐘開始腦補', r: '三天沒回也無感' },
        { q: '旅遊行程安排風格', l: '隨緣睡到自然醒', r: 'Excel 精準到分鐘' }
      ]
    },
    {
      name: '閨蜜死黨互損', desc: '遲到、社恐、八卦雷達',
      questions: [
        { q: '說「我快到了」的真實狀態', l: '已經在樓下等', r: '剛洗完頭還沒出門' },
        { q: '聚會電力耗盡的速度', l: '1 小時就想逃回家', r: '續攤到天亮都不累' },
        { q: '聽到驚天八卦的嘴嚴程度', l: '帶進棺材絕不說', r: '5 分鐘內全群組知道' },
        { q: '凌晨兩點網購的衝動程度', l: '冷靜關閉視窗', r: '閉眼刷卡明天再說' },
        { q: '被前任半夜傳「睡了嗎」的反應', l: '秒封鎖加截圖吐槽', r: '心軟回「怎麼了」' }
      ]
    },
    {
      name: '吃貨與生活怪癖', desc: '火鍋芋頭、鬧鐘與怪癖',
      questions: [
        { q: '火鍋裡放芋頭的立場', l: '邪教必須立法禁止', r: '煮爛融進湯底最神' },
        { q: '早上起床設鬧鐘的數量', l: '1 個秒醒自律王者', r: '15 個間隔 3 分鐘' },
        { q: '吃薯條配番茄醬的方式', l: '整包擠滿沾好沾滿', r: '純原味派絕不沾醬' },
        { q: '手機電量剩多少會開始焦慮', l: '掉到 60% 就找插頭', r: '剩 2% 還在滑限動' },
        { q: '洗澡時開個人演唱會的音量', l: '安靜速戰速決', r: '小巨蛋安可連唱半小時' }
      ]
    },
    {
      name: '職場社畜生存', desc: '開會、已讀主管、準時下班',
      questions: [
        { q: '「其實寄信就好」的會議忍耐度', l: '超愛即時同步討論', r: '內心翻白眼到後腦' },
        { q: '傍晚 6 點準時下班的執行力', l: '看主管走了沒才敢動', r: '5:59:59 準時消失' },
        { q: '下班後收到主管訊息的反應', l: '10 秒內秒回「收到」', r: '靜音裝死等週一再看' },
        { q: '上班日咖啡／手搖依賴度', l: '只喝溫開水養生', r: '兩杯美式再加一杯珍奶' },
        { q: '收到「方便問個問題嗎」的心態', l: '立刻腦補自己要被裁員', r: '佛系放著有空再回' }
      ]
    },
    {
      name: '旅行夥伴考驗', desc: '早起、迷路、排隊與拍照',
      questions: [
        { q: '出國旅遊的早起底線', l: '睡到中午退房再說', r: '6 點鬧鐘衝日出行程' },
        { q: '不小心走錯路的心態', l: '立刻皺眉怪地圖怪隊友', r: '當作解鎖隱藏版巷弄' },
        { q: '排隊名店的等待極限', l: '超過 10 分鐘直接換間', r: '排兩小時也甘願等' },
        { q: '幫旅伴拍照的耐心指數', l: '喀擦一張收工走人', r: '連拍 50 張兼職導演' },
        { q: '伴手禮與免稅店戰鬥力', l: '登機箱極簡主義', r: '直接再買一個行李箱' }
      ]
    }
  ],
  'zh-CN': [
    {
      name: '情侣灵魂拷问', desc: '冷战、秒回、黏人度摊牌',
      questions: [
        { q: '吵架冷战极限', l: '3 分钟就哄', r: '撑到世界末日' },
        { q: '对香菜的爱恨值', l: '死敌 0 容忍', r: '灵魂伴侣加爆' },
        { q: '中彩票一亿的第一念头', l: '全存定期不说', r: '明天辞职环游世界' },
        { q: '消息已读不回忍耐度', l: '10 分钟开始脑补', r: '三天没回也无感' },
        { q: '旅游行程安排风格', l: '随缘睡到自然醒', r: 'Excel 精准到分钟' }
      ]
    },
    {
      name: '闺蜜死党互损', desc: '迟到、社恐、八卦雷达',
      questions: [
        { q: '说“我快到了”的真实状态', l: '已经在楼下等', r: '刚洗完头还没出门' },
        { q: '聚会电量耗尽的速度', l: '1 小时就想逃回家', r: '续摊到天亮都不累' },
        { q: '听到惊天八卦的嘴严程度', l: '带进棺材绝不说', r: '5 分钟内全群知道' },
        { q: '凌晨两点网购的冲动程度', l: '冷静关闭页面', r: '闭眼下单明天再说' },
        { q: '被前任半夜发“睡了吗”的反应', l: '秒拉黑加截图吐槽', r: '心软回“怎么了”' }
      ]
    },
    {
      name: '吃货与生活怪癖', desc: '火锅芋头、闹钟与怪癖',
      questions: [
        { q: '火锅里放芋头的立场', l: '邪教必须禁止', r: '煮烂融进汤底绝了' },
        { q: '早上起床定闹钟的数量', l: '1 个秒醒自律王者', r: '15 个间隔 3 分钟' },
        { q: '吃薯条配番茄酱的方式', l: '整包挤满沾好沾满', r: '纯原味派绝不沾酱' },
        { q: '手机电量剩多少会焦虑', l: '掉到 60% 就找插头', r: '剩 2% 还在刷视频' },
        { q: '洗澡时开个人演唱会的音量', l: '安静速战速决', r: '体育馆安可连唱半小时' }
      ]
    },
    {
      name: '职场打工人', desc: '开会、已读老板、准点下班',
      questions: [
        { q: '“发邮件就行”的会议忍耐度', l: '超爱实时同步沟通', r: '内心白眼翻上天' },
        { q: '傍晚 6 点准时下班的执行力', l: '看老板走了没才动', r: '5:59:59 准时消失' },
        { q: '下班后收到老板消息的反应', l: '10 秒内秒回“收到”', r: '静音装睡周一再看' },
        { q: '工作日咖啡/奶茶依赖度', l: '只喝温开水养生', r: '两杯美式加一杯奶茶' },
        { q: '收到“在吗，问个事”的心态', l: '立刻脑补自己要被炒', r: '佛系放着有空再回' }
      ]
    },
    {
      name: '旅行搭子考验', desc: '早起、迷路、排队与拍照',
      questions: [
        { q: '出门旅行的早起底线', l: '睡到中午退房再说', r: '6 点闹钟冲日出行程' },
        { q: '不小心走错路的心态', l: '立刻皱眉怪导航队友', r: '当成解锁隐藏小巷' },
        { q: '排队网红店的等待极限', l: '超过 10 分钟直接走', r: '排两小时也甘心等' },
        { q: '帮旅伴拍照的耐心指数', l: '咔嚓一张收工走人', r: '连拍 50 张兼职导演' },
        { q: '伴手礼与免税店战斗力', l: '登机箱极简主义', r: '直接再买一个行李箱' }
      ]
    }
  ],
  ja: [
    {
      name: '恋人ガチ診断', desc: 'ケンカ・既読・甘え度',
      questions: [
        { q: 'ケンカの冷戦リミット', l: '3分で謝って仲直り', r: '地球滅亡まで無言' },
        { q: 'パクチーへの愛憎', l: '天敵、絶対ムリ', r: '追いパクチー最高' },
        { q: '宝くじ10億円当たったら', l: '黙って堅実に貯金', r: '明日辞めて世界一周' },
        { q: '既読スルー耐性', l: '10分で不安爆発', r: '3日放置でも平気' },
        { q: '旅行の計画スタイル', l: '行き当たりばったり', r: '分単位のExcel管理' }
      ]
    },
    {
      name: '親友ツッコミ編', desc: '遅刻・社交電池・秘密保持',
      questions: [
        { q: '「あと5分で着く」の実態', l: 'もう目の前にいる', r: '風呂上がりで未出発' },
        { q: '飲み会バッテリー切れ速度', l: '1時間で帰りたい', r: '朝まで二次会コース' },
        { q: 'ヤバい噂の口の堅さ', l: '墓場まで持っていく', r: '5分で全員に共有' },
        { q: '深夜2時のポチり衝動', l: 'そっと画面を閉じる', r: '即決、明日の私に任す' },
        { q: '元恋人から深夜「起きてる？」', l: '即ブロック＆晒し', r: '「どうしたの？」と返信' }
      ]
    },
    {
      name: 'グルメ＆生活クセ', desc: 'パイナップルピザ・目覚まし',
      questions: [
        { q: '酢豚・ピザのパイナップル', l: '法律で禁止すべき', r: '甘じょっぱい神の組み合わせ' },
        { q: '朝のアラーム個数', l: '1個でスパッと起床', r: '3分おきに15個セット' },
        { q: 'ポテトのケチャップ量', l: 'たっぷり浸して食べる', r: '塩のみ、つけない派' },
        { q: 'スマホ充電の焦りライン', l: '60%で充電器を探す', r: '2%でも余裕でスクロール' },
        { q: 'お風呂ライブの音量', l: '無音でスピード入浴', r: 'ドーム公演アンコール' }
      ]
    },
    {
      name: '職場サバイバル', desc: '会議・上司連絡・定時退社',
      questions: [
        { q: '「メールで済む会議」耐性', l: '対面で話せて嬉しい', r: '魂が抜けそうになる' },
        { q: '18時定時ダッシュ力', l: '上司が帰るまで様子見', r: '17:59:59に消滅' },
        { q: '退勤後の上司からの連絡', l: '10秒で「承知です」', r: '月曜まで完全ミュート' },
        { q: '仕事中のドリンク依存度', l: '水だけで余裕', r: 'コーヒー2杯＋甘い飲料' },
        { q: '「ちょっと時間ある？」通知', l: '即座に最悪を想像', r: '明日返信でいいや' }
      ]
    },
    {
      name: '旅の相棒チェック', desc: '早起き・迷子・行列・写真',
      questions: [
        { q: '旅行先の起床スタイル', l: '昼まで寝ていたい', r: '6時起きで朝日ミッション' },
        { q: '道に迷った時の態度', l: '地図と相方にイライラ', r: '隠しイベント発見！' },
        { q: '行列グルメの待ち時間', l: '10分超えたら別店へ', r: '2時間でも楽しく並ぶ' },
        { q: '相棒の写真撮影の忍耐力', l: '1枚撮ってすぐ出発', r: '監督モードで50連写' },
        { q: 'お土産・免税店の購買力', l: '機内持ち込みのみ', r: 'スーツケース買い足し' }
      ]
    }
  ],
  ko: [
    {
      name: '연인 영혼 털기', desc: '냉전·읽씹·집착 테스트',
      questions: [
        { q: '싸우고 냉전 한계', l: '3분 만에 먼저 풀기', r: '지구 멸망까지 침묵' },
        { q: '고수 호불호 지수', l: '절대 못 먹음', r: '곱빼기로 추가' },
        { q: '로또 1등 당첨 시', l: '조용히 전액 저축', r: '내일 퇴사 후 세계여행' },
        { q: '읽씹 참을성', l: '10분이면 상상 폭발', r: '3일 잠수도 쿨하게 OK' },
        { q: '여행 계획 스타일', l: '느낌 가는 대로', r: '분 단위 엑셀 일정' }
      ]
    },
    {
      name: '찐친 팩폭 모드', desc: '지각·기빨림·비밀 유지력',
      questions: [
        { q: '“거의 다 왔어”의 실체', l: '이미 문 앞 대기 중', r: '방금 머리 감고 말리는 중' },
        { q: '모임 사회배터리 수명', l: '1시간이면 귀가 본능', r: '해 뜰 때까지 3차 가능' },
        { q: '대박 가십 입무게', l: '무덤까지 비밀', r: '5분 만에 단톡방 전파' },
        { q: '새벽 2시 충동구매', l: '얌전히 창 닫기', r: '눈 감고 바로 결제' },
        { q: '전 애인의 새벽 “자니?”', l: '즉시 차단 & 캡처 공유', r: '“무슨 일이야?” 답장' }
      ]
    },
    {
      name: '먹방 & 생활 습관', desc: '민초·알람·배터리 강박',
      questions: [
        { q: '하와이안 파인애플 피자', l: '용납 불가 범죄', r: '단짠 천국의 맛' },
        { q: '아침 알람 개수', l: '1개로 단번에 기상', r: '3분 간격 15개 설정' },
        { q: '감자튀김 케첩 스타일', l: '소스 범벅으로 찍기', r: '순수 소금파 노소스' },
        { q: '폰 배터리 불안 기준', l: '60%부터 충전기 탐색', r: '2%에도 여유롭게 시청' },
        { q: '샤워 콘서트 볼륨', l: '조용히 초고속 샤워', r: '고척돔 앙코르 30분' }
      ]
    },
    {
      name: '직장인 생존기', desc: '회의·상사 연락·칼퇴력',
      questions: [
        { q: '“메일로 될 회의” 참기', l: '실시간 수다 환영', r: '영혼 가출 직전' },
        { q: '6시 정시 칼퇴력', l: '상사 눈치 보고 대기', r: '5:59:59 투명인간화' },
        { q: '퇴근 후 상사 카톡', l: '10초 내 “넵!” 칼답', r: '월요일까지 무음 잠수' },
        { q: '출근 음료 의존도', l: '생수면 충분함', r: '아아 2잔 + 달달한 음료' },
        { q: '“잠깐 시간 되세요?”', l: '해고 시나리오 가동', r: '마음의 평화, 내일 답장' }
      ]
    },
    {
      name: '여행 메이트 검증', desc: '기상·길치·웨이팅·사진',
      questions: [
        { q: '여행지 아침 기상', l: '점심까지 푹 자기', r: '새벽 6시 일출 출격' },
        { q: '길 잘못 들었을 때', l: '지도랑 친구 탓하기', r: '숨은 골목 보너스!' },
        { q: '맛집 웨이팅 한계', l: '10분 넘으면 패스', r: '2시간도 즐겁게 대기' },
        { q: '인생샷 촬영 인내심', l: '한 장 찍고 이동', r: '감독 빙의 50연사' },
        { q: '기념품·면세점 전투력', l: '기내용 캐리어 미니멀', r: '캐리어 하나 더 구매' }
      ]
    }
  ],
  es: [
    {
      name: 'Pareja al Límite', desc: 'Peleas, vistos y celos',
      questions: [
        { q: 'Límite de ley del hielo', l: 'Arreglo en 3 min', r: 'Hasta el fin del mundo' },
        { q: 'Amor/odio al cilantro', l: 'Enemigo mortal', r: 'Échale el doble' },
        { q: 'Ganar 10M en la lotería', l: 'Invertirlo en silencio', r: 'Renunciar y volar ya' },
        { q: 'Que te dejen en visto', l: 'Drama en 10 min', r: 'Tranquilo 3 días' },
        { q: 'Organizar vacaciones', l: 'Improvisar y dormir', r: 'Excel al minuto' }
      ]
    },
    {
      name: 'Mejores Amigos', desc: 'Impuntualidad, salseo y batería',
      questions: [
        { q: '«Llego en 5 min» real', l: 'Ya estoy abajo', r: 'Recién salí de la ducha' },
        { q: 'Batería social', l: 'Huyo en 1 hora', r: 'Hasta el amanecer' },
        { q: 'Guardar un cotilleo', l: 'A la tumba', r: 'Al grupo en 5 min' },
        { q: 'Compras a las 2 AM', l: 'Cierro la pestaña', r: 'Pago con un clic' },
        { q: 'Ex escribe «¿despierto?»', l: 'Bloqueo y captura', r: 'Respondo «¿qué pasa?»' }
      ]
    },
    {
      name: 'Comida y Manías', desc: 'Pizza con piña y alarmas',
      questions: [
        { q: 'Piña en la pizza', l: 'Delito culinario', r: 'Gloria agridulce' },
        { q: 'Alarmas para despertar', l: '1 alarma y arriba', r: '15 alarmas cada 3 min' },
        { q: 'Patatas y kétchup', l: 'Bañadas en salsa', r: 'Solo sal, sin salsa' },
        { q: 'Ansiedad de batería', l: 'Pánico al 60%', r: 'Relax al 2%' },
        { q: 'Concierto en la ducha', l: 'Silencio exprés', r: 'Gira mundial de 30 min' }
      ]
    },
    {
      name: 'Supervivencia Laboral', desc: 'Reuniones, jefes y salida',
      questions: [
        { q: 'Reunión que era un email', l: 'Amo vernos en vivo', r: 'Tortura absoluta' },
        { q: 'Salir puntual a las 6', l: 'Espero al jefe', r: 'Me voy a las 5:59:59' },
        { q: 'Mensaje del jefe tarde', l: 'Contesto en 10 seg', r: 'Silencio hasta el lunes' },
        { q: 'Dependencia del café', l: 'Solo agua natural', r: '2 cafés y algo dulce' },
        { q: '«¿Tienes un segundo?»', l: 'Pánico instantáneo', r: 'Zen, respondo mañana' }
      ]
    },
    {
      name: 'Compañero de Viaje', desc: 'Madrugones, filas y fotos',
      questions: [
        { q: 'Despertar en vacaciones', l: 'Dormir hasta mediodía', r: '6 AM a ver el alba' },
        { q: 'Perderse en otra ciudad', l: 'Culpar al mapa', r: '¡Misión secundaria!' },
        { q: 'Fila por comida viral', l: 'Me voy en 10 min', r: 'Espero 2 h feliz' },
        { q: 'Paciencia para fotos', l: 'Una foto y seguimos', r: '50 tomas modo director' },
        { q: 'Compras de recuerdos', l: 'Solo mochila mínima', r: 'Compro otra maleta' }
      ]
    }
  ],
  pt: [
    {
      name: 'Casal na Berlinda', desc: 'Brigas, vácuo e ciúmes',
      questions: [
        { q: 'Limite do gelo na briga', l: 'Faço as pazes em 3 min', r: 'Até o fim do mundo' },
        { q: 'Amor/ódio ao coentro', l: 'Inimigo mortal', r: 'Coloca em dobro' },
        { q: 'Ganhar R$ 50 milhões', l: 'Investir em silêncio', r: 'Pedir demissão amanhã' },
        { q: 'Visualizar e não responder', l: 'Surto em 10 min', r: 'Tranquilo por 3 dias' },
        { q: 'Planejar viagem', l: 'Só vibe e soneca', r: 'Planilha minuto a minuto' }
      ]
    },
    {
      name: 'Melhores Amigos', desc: 'Atraso, fofoca e bateria social',
      questions: [
        { q: '«Chego em 5 min» real', l: 'Já estou lá embaixo', r: 'Saindo do banho ainda' },
        { q: 'Bateria social', l: 'Quero ir em 1 hora', r: 'After até amanhecer' },
        { q: 'Guardar segredo quente', l: 'Levo para o túmulo', r: 'Grupo sabe em 5 min' },
        { q: 'Compras às 2h da manhã', l: 'Fecho a aba na paz', r: 'Compro em um clique' },
        { q: 'Ex manda «tá acordado?»', l: 'Bloqueio e print', r: 'Respondo «oi, tudo?»' }
      ]
    },
    {
      name: 'Comida & Manias', desc: 'Pizza de abacaxi e alarmes',
      questions: [
        { q: 'Abacaxi na pizza', l: 'Crime inafiançável', r: 'Paraíso agridoce' },
        { q: 'Alarmes de manhã', l: '1 alarme e acordo', r: '15 alarmes de 3 em 3m' },
        { q: 'Batata com ketchup', l: 'Afogada no molho', r: 'Só sal, sem molho' },
        { q: 'Pânico de bateria', l: 'Agonia com 60%', r: 'Rolando feed com 2%' },
        { q: 'Show no chuveiro', l: 'Silêncio total', r: 'Bis de estádio lotado' }
      ]
    },
    {
      name: 'Sobrevivência no Trabalho', desc: 'Reunião, chefe e ponto',
      questions: [
        { q: 'Reunião que era e-mail', l: 'Amo falar ao vivo', r: 'Tortura emocional' },
        { q: 'Sair cravado às 18h', l: 'Espero o chefe sair', r: 'Sumo às 17:59:59' },
        { q: 'Chefe manda msg tarde', l: 'Respondo em 10 seg', r: 'Silencioso até segunda' },
        { q: 'Vício em café no trampo', l: 'Só água pura', r: '2 cafés e energético' },
        { q: '«Tem um minutinho?»', l: 'Pânico imediato', r: 'Zen, vejo amanhã' }
      ]
    },
    {
      name: 'Parceiro de Viagem', desc: 'Acordar cedo, fila e foto',
      questions: [
        { q: 'Acordar nas férias', l: 'Dormir até meio-dia', r: '6h pro nascer do sol' },
        { q: 'Errar o caminho', l: 'Culpar o GPS alto', r: 'Missão bônus!' },
        { q: 'Fila de comida famosa', l: 'Desisto em 10 min', r: 'Espero 2 h numa boa' },
        { q: 'Paciência para fotos', l: '1 foto e vambora', r: '50 poses modo diretor' },
        { q: 'Compras e lembrancinhas', l: 'Só bagagem de mão', r: 'Compro mala extra' }
      ]
    }
  ],
  fr: [
    {
      name: 'Couple au Détecteur', desc: 'Disputes, vus et fusion',
      questions: [
        { q: 'Limite du silence radio', l: 'Réconcilié en 3 min', r: 'Jusqu’à l’apocalypse' },
        { q: 'Coriandre : amour ou haine', l: 'Ennemi juré', r: 'Double dose SVP' },
        { q: 'Gagner 10M au loto', l: 'Investir en secret', r: 'Démission et tour du monde' },
        { q: 'Tolérance au « vu »', l: 'Panique en 10 min', r: 'Zen pendant 3 jours' },
        { q: 'Organisation des vacances', l: 'Au feeling et siestes', r: 'Excel à la minute' }
      ]
    },
    {
      name: 'Clash Meilleurs Amis', desc: 'Retard, potins et batterie',
      questions: [
        { q: '« J’arrive dans 5 min »', l: 'Déjà devant la porte', r: 'Tout juste sous la douche' },
        { q: 'Batterie sociale', l: 'Fuite après 1 h', r: 'After jusqu’à l’aube' },
        { q: 'Tenir un gros secret', l: 'Dans la tombe', r: 'Sur le groupe en 5 min' },
        { q: 'Achats impulsifs à 2 h', l: 'Ferme l’onglet calme', r: 'Achat en un clic' },
        { q: 'Texto de l’ex à 2 h', l: 'Blocage et capture', r: 'Répond « ça va ? »' }
      ]
    },
    {
      name: 'Bouffe & Manies', desc: 'Pizza ananas et réveils',
      questions: [
        { q: 'Ananas sur la pizza', l: 'Crime culinaire', r: 'Délice sucré-salé' },
        { q: 'Nombre de réveils', l: '1 seul, debout direct', r: '15 réveils toutes les 3 m' },
        { q: 'Frites et ketchup', l: 'Noyées dans la sauce', r: 'Sel pur, zéro sauce' },
        { q: 'Anxiété de batterie', l: 'Panique à 60 %', r: 'Tranquille à 2 %' },
        { q: 'Concert sous la douche', l: 'Silence express', r: 'Stade complet, rappel !' }
      ]
    },
    {
      name: 'Survie au Bureau', desc: 'Réunions, chef et 18 h',
      questions: [
        { q: 'Réunion qui valait un mail', l: 'J’adore échanger live', r: 'Souffrance ultime' },
        { q: 'Partir pile à 18 h', l: 'J’attends le chef', r: 'Disparu à 17 h 59' },
        { q: 'Message du chef le soir', l: 'Réponse en 10 s', r: 'Muet jusqu’à lundi' },
        { q: 'Dépendance café/boissons', l: 'Juste de l’eau', r: '2 cafés + bubble tea' },
        { q: '« T’as 2 minutes ? »', l: 'Panique immédiate', r: 'Zen, demain matin' }
      ]
    },
    {
      name: 'Pote de Voyage', desc: 'Réveil, détours et photos',
      questions: [
        { q: 'Réveil en vacances', l: 'Grasse mat jusqu’à midi', r: '6 h pour le lever du jour' },
        { q: 'Se tromper de chemin', l: 'Engueuler la carte', r: 'Quête secondaire bonus !' },
        { q: 'Attente resto tendance', l: 'Abandon après 10 min', r: '2 h avec le sourire' },
        { q: 'Patience pour les photos', l: '1 cliché et on avance', r: '50 prises, réalisateur' },
        { q: 'Shopping souvenirs', l: 'Cabine minimaliste', r: 'Achète une valise extra' }
      ]
    }
  ],
  de: [
    {
      name: 'Paar-Härtetest', desc: 'Streit, Gelesen & Klammern',
      questions: [
        { q: 'Schmoll-Limit im Streit', l: 'Versöhnt in 3 Min.', r: 'Bis zum Weltuntergang' },
        { q: 'Koriander-Meinung', l: 'Todfeind, niemals', r: 'Doppelte Portion!' },
        { q: '10 Mio. im Lotto gewinnen', l: 'Still anlegen', r: 'Morgen kündigen & weg' },
        { q: 'Auf „Gelesen“ lassen', l: 'Kopfkino nach 10 Min.', r: '3 Tage egal' },
        { q: 'Urlaubsplanung', l: 'Frei Schnauze & Schlaf', r: 'Excel auf die Minute' }
      ]
    },
    {
      name: 'Beste-Freunde-Roast', desc: 'Verspätung, Tratsch & Akku',
      questions: [
        { q: '„Bin in 5 Min. da“', l: 'Stehe schon vor der Tür', r: 'Komme aus der Dusche' },
        { q: 'Sozialer Akku', l: 'Nach 1 Std. heim', r: 'Feiern bis zum Morgen' },
        { q: 'Heftiges Geheimnis', l: 'Mit ins Grab', r: 'Nach 5 Min. im Gruppenchat' },
        { q: '2-Uhr-Impulskauf', l: 'Tab ruhig schließen', r: 'Ein-Klick-Bestellung' },
        { q: 'Ex schreibt nachts „Wach?“', l: 'Block & Screenshot', r: '„Was ist los?“ tippen' }
      ]
    },
    {
      name: 'Foodie & Macken', desc: 'Pizza Hawaii & Wecker',
      questions: [
        { q: 'Ananas auf Pizza', l: 'Kulinarisches Verbrechen', r: 'Süß-salziger Himmel' },
        { q: 'Anzahl Morgenwecker', l: '1 Wecker, sofort wach', r: '15 Wecker alle 3 Min.' },
        { q: 'Pommes mit Ketchup', l: 'Ertränken in Soße', r: 'Nur Salz, ohne Dip' },
        { q: 'Akku-Panik-Level', l: 'Bei 60 % nervös', r: 'Bei 2 % noch chillen' },
        { q: 'Dusch-Konzert-Lautstärke', l: 'Lautloses Blitzduschen', r: 'Stadion-Zugabe 30 Min.' }
      ]
    },
    {
      name: 'Büro-Überleben', desc: 'Meetings, Chef & Feierabend',
      questions: [
        { q: 'Meeting statt E-Mail', l: 'Lieb’s live zu reden', r: 'Reine Seelenqual' },
        { q: 'Pünktlich um 18 Uhr raus', l: 'Warte auf den Chef', r: 'Um 17:59:59 weg' },
        { q: 'Chef schreibt abends', l: 'Antwort in 10 Sek.', r: 'Stumm bis Montag' },
        { q: 'Kaffee-Abhängigkeit', l: 'Nur stilles Wasser', r: '2 Kaffee + Süßkram' },
        { q: '„Hast du kurz Zeit?“', l: 'Sofort Panikmodus', r: 'Zen, morgen antworten' }
      ]
    },
    {
      name: 'Reisebuddy-Check', desc: 'Frühstück, Umwege & Fotos',
      questions: [
        { q: 'Aufstehen im Urlaub', l: 'Bis mittags schlafen', r: '6 Uhr Sonnenaufgang' },
        { q: 'Falsch abbiegen', l: 'Schimpfen auf die Karte', r: 'Gratis-Nebenquest!' },
        { q: 'Schlange für Trend-Food', l: 'Nach 10 Min. weiter', r: '2 Std. fröhlich warten' },
        { q: 'Foto-Geduld', l: '1 Klick und weiter', r: '50 Fotos, Regie-Modus' },
        { q: 'Souvenir-Shopping', l: 'Minimal-Handgepäck', r: 'Extra-Koffer kaufen' }
      ]
    }
  ],
  it: [
    {
      name: 'Coppia alla Prova', desc: 'Litigi, visualizzato e gelosia',
      questions: [
        { q: 'Limite di silenzio', l: 'Pace in 3 minuti', r: 'Fino all’apocalisse' },
        { q: 'Coriandolo: amore/odio', l: 'Nemico giurato', r: 'Doppio grazie' },
        { q: 'Vincere 10M alla lotteria', l: 'Investire in silenzio', r: 'Dimettersi e partire' },
        { q: 'Lasciati col visualizzato', l: 'Panico in 10 min', r: 'Sereno per 3 giorni' },
        { q: 'Piano vacanze', l: 'Improvvisare e dormire', r: 'Excel al minuto' }
      ]
    },
    {
      name: 'Amici senza Filtri', desc: 'Ritardi, gossip e batterie',
      questions: [
        { q: '«Arrivo tra 5 min» vero', l: 'Già sotto casa', r: 'Appena uscito dalla doccia' },
        { q: 'Batteria sociale', l: 'Scappo dopo 1 ora', r: 'Fino all’alba' },
        { q: 'Tenere un segreto', l: 'Nella tomba', r: 'In chat entro 5 min' },
        { q: 'Shopping alle 2 di notte', l: 'Chiudo la scheda', r: 'Compra in un clic' },
        { q: 'Ex scrive «sei sveglio?»', l: 'Blocco e screenshot', r: 'Rispondo «dimmi»' }
      ]
    },
    {
      name: 'Cibo & Fissazioni', desc: 'Pizza all’ananas e sveglie',
      questions: [
        { q: 'Ananas sulla pizza', l: 'Reato alimentare', r: 'Delizia agrodolce' },
        { q: 'Quante sveglie al mattino', l: '1 sola e in piedi', r: '15 sveglie ogni 3 min' },
        { q: 'Patatine e ketchup', l: 'Affogate nella salsa', r: 'Solo sale, zero salsa' },
        { q: 'Ansia batteria telefono', l: 'Panico al 60%', r: 'Relax totale al 2%' },
        { q: 'Concerto sotto la doccia', l: 'Silenzio lampo', r: 'Bis da stadio' }
      ]
    },
    {
      name: 'Sopravvivenza Ufficio', desc: 'Riunioni, capi e uscita',
      questions: [
        { q: 'Call che bastava una mail', l: 'Adoro parlarci live', r: 'Agonia pura' },
        { q: 'Uscire spaccati alle 18', l: 'Aspetto il capo', r: 'Sparisco alle 17:59' },
        { q: 'Capo scrive di sera', l: 'Rispondo in 10 sec', r: 'Muto fino a lunedì' },
        { q: 'Dipendenza da caffè', l: 'Solo acqua naturale', r: '2 caffè + bubble tea' },
        { q: '«Hai un secondo?»', l: 'Panico immediato', r: 'Zen, rispondo domani' }
      ]
    },
    {
      name: 'Compagno di Viaggio', desc: 'Alba, file e foto',
      questions: [
        { q: 'Sveglia in vacanza', l: 'Dormire fino a tardi', r: 'Alle 6 per l’alba' },
        { q: 'Sbagliare strada', l: 'Incolpare la mappa', r: 'Avventura extra!' },
        { q: 'Coda per cibo virale', l: 'Via dopo 10 min', r: 'Aspetto 2 ore felice' },
        { q: 'Pazienza per le foto', l: 'Uno scatto e via', r: '50 pose da regista' },
        { q: 'Souvenir e duty-free', l: 'Solo bagaglio a mano', r: 'Compro altra valigia' }
      ]
    }
  ],
  ru: [
    {
      name: 'Проверка пары', desc: 'Ссоры, игнор и ревность',
      questions: [
        { q: 'Лимит молчанки в ссоре', l: 'Мирюсь за 3 мин', r: 'До конца света' },
        { q: 'Отношение к кинзе', l: 'Злейший враг', r: 'Сыпь двойную порцию' },
        { q: 'Выиграть 10M в лотерею', l: 'Тихо вложить всё', r: 'Уволиться и улететь' },
        { q: 'Прочитал и не ответил', l: 'Паника за 10 мин', r: 'Спокоен 3 дня' },
        { q: 'Планирование отпуска', l: 'На чилле и без плана', r: 'Excel по минутам' }
      ]
    },
    {
      name: 'Прожарка друзей', desc: 'Опоздания, сплетни и заряд',
      questions: [
        { q: '«Буду через 5 минут»', l: 'Уже жду внизу', r: 'Только вышел из душа' },
        { q: 'Социальная батарейка', l: 'Домой через 1 час', r: 'Афтепати до утра' },
        { q: 'Хранить горячий секрет', l: 'Унесу в могилу', r: 'В чате через 5 мин' },
        { q: 'Шопинг в 2 часа ночи', l: 'Спокойно закрою сайт', r: 'Покупка в один клик' },
        { q: 'Бывший пишет «спишь?»', l: 'Блок и скриншот', r: 'Отвечу «что случилось?»' }
      ]
    },
    {
      name: 'Еда и причуды', desc: 'Пицца с ананасом и будильники',
      questions: [
        { q: 'Ананасы в пицце', l: 'Преступление века', r: 'Сладко-солёный рай' },
        { q: 'Сколько будильников утром', l: '1 штука и сразу встал', r: '15 штук через 3 мин' },
        { q: 'Картошка фри и кетчуп', l: 'Утопить в соусе', r: 'Только соль без соуса' },
        { q: 'Паника из-за заряда', l: 'Стресс уже на 60%', r: 'Листаю ленту на 2%' },
        { q: 'Концерт в душе', l: 'Молча и быстро', r: 'Бисы на стадион' }
      ]
    },
    {
      name: 'Выживание в офисе', desc: 'Созвоны, босс и конец дня',
      questions: [
        { q: 'Созвон вместо письма', l: 'Обожаю живые встречи', r: 'Пытка для души' },
        { q: 'Уход ровно в 18:00', l: 'Жду, пока уйдёт босс', r: 'Исчезаю в 17:59:59' },
        { q: 'Сообщение босса вечером', l: 'Ответ за 10 секунд', r: 'Без звука до понедельника' },
        { q: 'Зависимость от кофе', l: 'Только чистая вода', r: '2 кофе и сладкий напиток' },
        { q: '«Есть минутка?» в чате', l: 'Сразу паника и стресс', r: 'Дзен, отвечу завтра' }
      ]
    },
    {
      name: 'Попутчик мечты', desc: 'Подъём, очереди и фото',
      questions: [
        { q: 'Подъём в отпуске', l: 'Спать до обеда', r: 'В 6 утра на рассвет' },
        { q: 'Свернули не туда', l: 'Ругаю карту и всех', r: 'Бонусный сайд-квест!' },
        { q: 'Очередь за хайп-едой', l: 'Уйду через 10 мин', r: '2 часа жду с улыбкой' },
        { q: 'Терпение для фото', l: '1 кадр и идём дальше', r: '50 дублей как режиссёр' },
        { q: 'Сувениры и дьюти-фри', l: 'Только ручная кладь', r: 'Куплю лишний чемодан' }
      ]
    }
  ],
  tr: [
    {
      name: 'Çift Sorgusu', desc: 'Küsme, görüldü ve kıskançlık',
      questions: [
        { q: 'Küs kalma sınırı', l: '3 dakikada barışırım', r: 'Kıyamete kadar susarım' },
        { q: 'Kişniş aşkı / nefreti', l: 'Can düşmanım', r: 'Bol bol ekle!' },
        { q: 'Piyangodan 10M çıksa', l: 'Sessizce yatırım', r: 'Yarın istifa ve gezi' },
        { q: 'Görüldü yemeye tahammül', l: '10 dakikada kurarım', r: '3 gün umursamam' },
        { q: 'Tatil planlama tarzı', l: 'Akışına bırak & uyu', r: 'Dakika dakika Excel' }
      ]
    },
    {
      name: 'Kanka Atışması', desc: 'Geç kalma, dedikodu ve pil',
      questions: [
        { q: '“5 dk’ya oradayım” gerçeği', l: 'Kapıda bekliyorum', r: 'Duştan yeni çıktım' },
        { q: 'Sosyal pil ömrü', l: '1 saatte kaçış', r: 'Sabaha kadar devam' },
        { q: 'Büyük sırrı tutma', l: 'Mezara kadar sır', r: '5 dk’da grupta yayılır' },
        { q: 'Gece 2 alışveriş dürtüsü', l: 'Sekmeyi sakince kapat', r: 'Tek tıkla sipariş' },
        { q: 'Eski sevgili “uyudun mu?”', l: 'Anında engel ve SS', r: '“Ne oldu?” yaz' }
      ]
    },
    {
      name: 'Yemek & Huylar', desc: 'Ananaslı pizza ve alarmlar',
      questions: [
        { q: 'Pizzada ananas', l: 'Mutfak suçu resmen', r: 'Tatlı-tuzlu cennet' },
        { q: 'Sabah alarm sayısı', l: '1 alarm hemen uyan', r: '3 dk arayla 15 alarm' },
        { q: 'Patates & ketçap tarzı', l: 'Sosa boğarım', r: 'Sadece tuz, sossuz' },
        { q: 'Telefon şarj paniği', l: '%60’ta priz ararım', r: '%2’de rahat kaydırırım' },
        { q: 'Duş konseri sesi', l: 'Sessiz ve hızlı', r: 'Stadyum bis konseri' }
      ]
    },
    {
      name: 'Ofis Hayatta Kalma', desc: 'Toplantı, patron ve mesai',
      questions: [
        { q: 'E-posta olacak toplantı', l: 'Canlı konuşmak güzel', r: 'Saf ruhsal işkence' },
        { q: 'Tam 18:00’de çıkış', l: 'Patron çıksın beklerim', r: '17:59:59’da buhar olurum' },
        { q: 'Mesai sonrası patron mesajı', l: '10 saniyede cevap', r: 'Pazartesiye kadar sessiz' },
        { q: 'İş yerinde kahve bağımlılığı', l: 'Sadece sade su', r: '2 kahve + tatlı içecek' },
        { q: '“1 dk müsait misin?” mesajı', l: 'Anında panik atağı', r: 'Zen, yarın dönerim' }
      ]
    },
    {
      name: 'Yol Arkadaşı Testi', desc: 'Erken kalkma, sıra ve foto',
      questions: [
        { q: 'Tatilde uyanma saati', l: 'Öğlene kadar uyku', r: '06:00 gün doğumu görevi' },
        { q: 'Yolu şaşırınca tepki', l: 'Haritaya kızarım', r: 'Bonus yan görev!' },
        { q: 'Popüler yemek sırası', l: '10 dk’da vazgeçerim', r: '2 saat keyifle beklerim' },
        { q: 'Fotoğraf çekme sabrı', l: 'Tek kare yeter', r: '50 poz yönetmen modu' },
        { q: 'Hediyelik & free-shop', l: 'Minimal kabin bagajı', r: 'Ekstra valiz alırım' }
      ]
    }
  ],
  ar: [
    {
      name: 'اختبار الثنائي', desc: 'الخصام، قراءة الرسائل والغيرة',
      questions: [
        { q: 'حد الصمت وقت الزعل', l: 'تصالح خلال ٣ دقائق', r: 'حتى نهاية العالم' },
        { q: 'حب أو كره الكزبرة', l: 'عدو لدود', r: 'ضاعفها من فضلك' },
        { q: 'لو ربحت ١٠ ملايين', l: 'استثمار بصمت', r: 'استقالة وسفر غدًا' },
        { q: 'الصبر على «تمت القراءة»', l: 'أقلق خلال ١٠ دقائق', r: 'مرتاح لثلاثة أيام' },
        { q: 'أسلوب تخطيط الإجازة', l: 'عفوية ونوم طويل', r: 'جدول إكسل بالدقيقة' }
      ]
    },
    {
      name: 'مقالب الأصدقاء', desc: 'التأخير، الأسرار والطاقة',
      questions: [
        { q: 'حقيقة «وصلت بعد ٥ دقائق»', l: 'أنتظر عند الباب', r: 'خرجت من الاستحمام الآن' },
        { q: 'عمر البطارية الاجتماعية', l: 'أهرب بعد ساعة', r: 'سهرة حتى الفجر' },
        { q: 'كتمان الأسرار الساخنة', l: 'إلى القبر فورًا', r: 'في المجموعة بعد ٥ د' },
        { q: 'التسوق الساعة ٢ فجرًا', l: 'أغلق الصفحة بهدوء', r: 'شراء بنقرة واحدة' },
        { q: 'رسالة من الحبيب السابق ليلاً', l: 'حظر وتصوير شاشة', r: 'أرد «خير؟»' }
      ]
    },
    {
      name: 'الطعام والغرائب', desc: 'بيتزا الأناناس والمنبهات',
      questions: [
        { q: 'الأناناس على البيتزا', l: 'جريمة بحق المطبخ', r: 'لذة حلوة ومالحة' },
        { q: 'عدد منبهات الصباح', l: 'منبه واحد وأستيقظ', r: '١٥ منبهًا كل ٣ دقائق' },
        { q: 'البطاطس مع الكاتشب', l: 'إغراق بالصلصة', r: 'ملح فقط دون صلصة' },
        { q: 'توتر بطارية الهاتف', l: 'أقلق عند ٦٠٪', r: 'هادئ عند ٢٪' },
        { q: 'الغناء أثناء الاستحمام', l: 'صمت وسرعة', r: 'حفل استاد لمدة نصف ساعة' }
      ]
    },
    {
      name: 'النجاة في العمل', desc: 'الاجتماعات، المدير والمغادرة',
      questions: [
        { q: 'اجتماع كان يكفيه إيميل', l: 'أحب النقاش المباشر', r: 'عذاب نفسي صافي' },
        { q: 'المغادرة تمام الساعة ٦', l: 'أنتظر خروج المدير', r: 'أختفي ٥:٥٩:٥٩' },
        { q: 'رسالة المدير بعد الدوام', l: 'أرد خلال ١٠ ثوانٍ', r: 'صامت حتى الاثنين' },
        { q: 'إدمان القهوة بالعمل', l: 'ماء فقط', r: 'قهوتان ومشروب حلو' },
        { q: 'رسالة «عندك دقيقة؟»', l: 'ذعر فوري', r: 'هدوء وأرد غدًا' }
      ]
    },
    {
      name: 'رفيق السفر', desc: 'الاستيقاظ، الانتظار والصور',
      questions: [
        { q: 'الاستيقاظ في السفر', l: 'النوم حتى الظهر', r: 'السادسة لمهمة الشروق' },
        { q: 'الضياع في الطريق', l: 'ألوم الخريطة بغضب', r: 'مغامرة إضافية!' },
        { q: 'طابور مطعم مشهور', l: 'أغادر بعد ١٠ دقائق', r: 'أنتظر ساعتين بسعادة' },
        { q: 'الصبر على التصوير', l: 'صورة واحدة ونمشي', r: '٥٠ لقطة وضع المخرج' },
        { q: 'شراء الهدايا والتذكارات', l: 'حقيبة يد خفيفة', r: 'شراء حقيبة إضافية' }
      ]
    }
  ],
  hi: [
    {
      name: 'कपल सोल क्विज़', desc: 'नाराज़गी, सीन ज़ोन और आदतें',
      questions: [
        { q: 'लड़ाई में चुप्पी की हद', l: '3 मिनट में मना लूँ', r: 'प्रलय तक चुप रहूँ' },
        { q: 'धनिये से प्यार/नफ़रत', l: 'पक्का दुश्मन', r: 'डबल डाल दो यार' },
        { q: '10 करोड़ लॉटरी लगे तो', l: 'चुपचाप निवेश', r: 'कल इस्तीफ़ा और वर्ल्ड टूर' },
        { q: 'मेसेज सीन करके न रिप्लाई', l: '10 मिनट में टेंशन', r: '3 दिन भी चिल' },
        { q: 'ट्रिप प्लानिंग स्टाइल', l: 'बिना प्लान, नींद पक्की', r: 'मिनट-दर-मिनट एक्सेल' }
      ]
    },
    {
      name: 'बेस्टी रोस्ट', desc: 'देरी, गॉसिप और सोशल बैटरी',
      questions: [
        { q: '“5 मिनट में पहुँचा” का सच', l: 'गेट पर खड़ा हूँ', r: 'अभी नहाकर निकला हूँ' },
        { q: 'पार्टी सोशल बैटरी', l: '1 घंटे में घर भागना', r: 'सुबह तक आफ्टरपार्टी' },
        { q: 'बड़ा राज़ छिपाने की क्षमता', l: 'क़ब्र तक साथ जाएगा', r: '5 मिनट में ग्रुप चैट' },
        { q: 'रात 2 बजे ऑनलाइन शॉपिंग', l: 'टैब शांति से बंद', r: 'एक क्लिक में ऑर्डर' },
        { q: 'एक्स का रात 2 बजे “जागे हो?”', l: 'ब्लॉक और स्क्रीनशॉट', r: 'रिप्लाई “क्या हुआ?”' }
      ]
    },
    {
      name: 'फ़ूडी और अजीब आदतें', desc: 'अनानास पिज़्ज़ा और अलार्म',
      questions: [
        { q: 'पिज़्ज़ा पर अनानास', l: 'बिल्कुल गुनाह है', r: 'खट्टा-मीठा स्वर्ग' },
        { q: 'सुबह के अलार्म की गिनती', l: '1 अलार्म में उठना', r: '3 मिनट पर 15 अलार्म' },
        { q: 'फ़्राइज़ और केचप', l: 'सॉस में डुबोकर', r: 'सिर्फ़ नमक, नो सॉस' },
        { q: 'बैटरी लो होने की घबराहट', l: '60% पर चार्जर ढूँढना', r: '2% पर भी मज़े से स्क्रॉल' },
        { q: 'नहाते वक़्त कॉन्सर्ट', l: 'चुपचाप जल्दी नहाना', r: 'स्टेडियम वाला एन्कोर' }
      ]
    },
    {
      name: 'ऑफ़िस सर्वाइवल', desc: 'मीटिंग, बॉस और छुट्टी',
      questions: [
        { q: 'मीटिंग जो ईमेल हो सकती थी', l: 'लाइव बात अच्छी लगती है', r: 'असली यातना है भाई' },
        { q: 'शाम 6 बजे ठीक निकलना', l: 'बॉस के जाने का इंतज़ार', r: '5:59:59 पर ग़ायब' },
        { q: 'छुट्टी के बाद बॉस का मेसेज', l: '10 सेकंड में जवाब', r: 'सोमवार तक म्यूट' },
        { q: 'काम में कॉफ़ी/चाय की लत', l: 'सिर्फ़ सादा पानी', r: '2 कॉफ़ी + मीठी ड्रिंक' },
        { q: '“एक मिनट है?” पिंग', l: 'तुरंत पैनिक मोड', r: 'शांत, कल जवाब दूँगा' }
      ]
    },
    {
      name: 'ट्रैवल बडी चेक', desc: 'सुबह उठना, लाइन और फ़ोटो',
      questions: [
        { q: 'छुट्टी में जागने का समय', l: 'दोपहर तक सोना', r: 'सुबह 6 बजे सनराइज़' },
        { q: 'गलत रास्ता पकड़ लेने पर', l: 'मैप पर गुस्सा करना', r: 'बोनस साइड क्वेस्ट!' },
        { q: 'फ़ेमस फ़ूड लाइन की हद', l: '10 मिनट में चल दो', r: '2 घंटे ख़ुशी से इंतज़ार' },
        { q: 'फ़ोटो खींचने का सब्र', l: '1 क्लिक और आगे बढ़ो', r: '50 शॉट्स डायरेक्टर मोड' },
        { q: 'सॉवेनियर और शॉपिंग', l: 'मिनिमल कैरी-ऑन', r: 'एक्स्ट्रा सूटकेस ख़रीदो' }
      ]
    }
  ],
  bn: [
    {
      name: 'কাপল সোল কুইজ', desc: 'মান-অভিমান, সিন জোন ও অভ্যাস',
      questions: [
        { q: 'ঝগড়ায় চুপ থাকার সীমা', l: '৩ মিনিটে মানিয়ে নিই', r: 'পৃথিবী শেষ হওয়া পর্যন্ত' },
        { q: 'ধনেপাতা পছন্দ/অপছন্দ', l: 'একদম সহ্য হয় না', r: 'দ্বিগুণ দাও!' },
        { q: 'লটারি জিতলে প্রথম কাজ', l: 'চুপচাপ জমানো', r: 'কালই চাকরি ছেড়ে ভ্রমণ' },
        { q: 'সিন করে রিপ্লাই না দিলে', l: '১০ মিনিটে চিন্তা শুরু', r: '৩ দিনেও শান্ত' },
        { q: 'ভ্রমণ প্ল্যান করার স্টাইল', l: 'হিসাব ছাড়াই ঘুম ও মজা', r: 'মিনিট মেপে এক্সেল' }
      ]
    },
    {
      name: 'বেস্টি রোস্ট', desc: 'দেরি, আড্ডা ও গোপন কথা',
      questions: [
        { q: '“৫ মিনিটে আসছি”র আসল মানে', l: 'নিচে দাঁড়িয়ে আছি', r: 'সবে গোসল করে বেরোলাম' },
        { q: 'আড্ডার সোশ্যাল ব্যাটারি', l: '১ ঘণ্টায় বাড়ি ফিরতে চাই', r: 'ভোর পর্যন্ত চলুক' },
        { q: 'বড় গোপন কথা রাখার ক্ষমতা', l: 'একদম পেটে থাকবে', r: '৫ মিনিটে গ্রুপে ফাঁস' },
        { q: 'রাত ২টায় অনলাইন শপিং', l: 'ট্যাব বন্ধ করে ঘুম', r: 'এক ক্লিকে অর্ডার' },
        { q: 'প্রাক্তনের রাতের “জেগে আছো?”', l: 'ব্লক ও স্ক্রিনশট', r: '“কী হয়েছে?” রিপ্লাই' }
      ]
    },
    {
      name: 'খাদ্যরসিক ও অভ্যাস', desc: 'আনারস পিৎজা ও অ্যালার্ম',
      questions: [
        { q: 'পিৎজায় আনারস', l: 'খাবার নিয়ে অপরাধ', r: 'টক-মিষ্টি স্বর্গ' },
        { q: 'সকালে কয়টা অ্যালার্ম', l: '১টাতেই উঠে পড়ি', r: '৩ মিনিট পর পর ১৫টা' },
        { q: 'ফ্রাইজ ও কেচাপ', l: 'সসে ডুবিয়ে খাই', r: 'শুধু লবণ, সস ছাড়া' },
        { q: 'ফোনের চার্জ নিয়ে টেনশন', l: '৬০% হলেই চার্জার', r: '২% চার্জেও রিলস' },
        { q: 'গোসলের গান কত জোরে', l: 'চুপচাপ দ্রুত গোসল', r: 'স্টেডিয়াম কনসার্ট' }
      ]
    },
    {
      name: 'অফিস সার্ভাইভাল', desc: 'মিটিং, বস ও ছুটি',
      questions: [
        { q: 'মেইলে যা হতো তার মিটিং', l: 'সরাসরি কথা ভালো', r: 'একদম যন্ত্রণা' },
        { q: 'ঠিক ৬টায় অফিস ছাড়া', l: 'বস যাওয়া পর্যন্ত অপেক্ষা', r: '৫:৫৯:৫৯-এ হাওয়া' },
        { q: 'ছুটির পর বসের মেসেজ', l: '১০ সেকেন্ডে রিপ্লাই', r: 'সোমবার পর্যন্ত মিউট' },
        { q: 'অফিসে চা/কফির নেশা', l: 'শুধু পানি', r: '২ কাপ কফি + কোল্ড ড্রিংক' },
        { q: '“একটু সময় হবে?” মেসেজ', l: 'সাথে সাথে ভয় লাগে', r: 'কাল রিপ্লাই দেব' }
      ]
    },
    {
      name: 'ভ্রমণ সঙ্গী পরীক্ষা', desc: 'সকাল, লাইন ও ছবি',
      questions: [
        { q: 'ট্যুরে ঘুম থেকে ওঠা', l: 'দুপুর পর্যন্ত ঘুম', r: 'ভোর ৬টায় সূর্যোদয়' },
        { q: 'রাস্তা ভুল করলে', l: 'ম্যাপের ওপর রাগ', r: 'নতুন অলিগলি ঘোরা!' },
        { q: 'জনপ্রিয় খাবারের লাইন', l: '১০ মিনিটে চলে যাই', r: '২ ঘণ্টাও হাসিমুখে' },
        { q: 'ছবি তোলার ধৈর্য', l: '১ ক্লিক শেষ', r: 'পরিচালক হয়ে ৫০টা ছবি' },
        { q: 'উপহার ও শপিং', l: 'ছোট ব্যাগই যথেষ্ট', r: 'আরেকটা সুটকেস কিনি' }
      ]
    }
  ],
  id: [
    {
      name: 'Tes Pasangan', desc: 'Ngambek, read doang & bucin',
      questions: [
        { q: 'Batas diem-dieman', l: '3 menit baikan', r: 'Sampai akhir zaman' },
        { q: 'Suka/benci daun ketumbar', l: 'Musuh bebuyutan', r: 'Minta dobel!' },
        { q: 'Menang lotre 10M', l: 'Simpan diam-diam', r: 'Resign & keliling dunia' },
        { q: 'Sabar di-read doang', l: 'Overthinking 10 mnt', r: 'Santai 3 hari' },
        { q: 'Gaya rencana liburan', l: 'Spontan & tidur', r: 'Excel per menit' }
      ]
    },
    {
      name: 'Roasting Bestie', desc: 'Telat, gosip & baterai sosial',
      questions: [
        { q: 'Arti “5 mnt lagi nyampe”', l: 'Udah di depan', r: 'Baru selesai mandi' },
        { q: 'Baterai sosial nongkrong', l: '1 jam pengen pulang', r: 'Lanjut sampai subuh' },
        { q: 'Jaga rahasia panas', l: 'Bawa sampai mati', r: '5 mnt masuk grup' },
        { q: 'Belanja impulsif jam 2 pagi', l: 'Tutup tab kalem', r: 'Checkout satu klik' },
        { q: 'Mantan chat “udah tidur?”', l: 'Blokir & screenshot', r: 'Balas “kenapa?”' }
      ]
    },
    {
      name: 'Kuliner & Kebiasaan', desc: 'Pizza nanas & alarm',
      questions: [
        { q: 'Nanas di atas pizza', l: 'Kejahatan kuliner', r: 'Manis gurih mantap' },
        { q: 'Jumlah alarm pagi', l: '1 alarm langsung melek', r: '15 alarm tiap 3 menit' },
        { q: 'Makan kentang & saus', l: 'Banjir saus', r: 'Garam doang, polos' },
        { q: 'Panik baterai HP', l: '60% langsung cari cas', r: '2% masih santai scroll' },
        { q: 'Volume konser mandi', l: 'Hening ngebut', r: 'Encore stadion 30 mnt' }
      ]
    },
    {
      name: 'Survival Kantor', desc: 'Rapat, bos & jam pulang',
      questions: [
        { q: 'Rapat yang cukup email', l: 'Suka diskusi langsung', r: 'Siksaan batin' },
        { q: 'Pulang teng jam 6 sore', l: 'Tunggu bos pulang', r: '5:59:59 menghilang' },
        { q: 'Bos chat di luar jam', l: 'Balas 10 detik', r: 'Mute sampai Senin' },
        { q: 'Candu kopi di kantor', l: 'Air putih aja', r: '2 kopi + es boba' },
        { q: 'Ping “ada waktu bentar?”', l: 'Langsung panik berat', r: 'Zen, balas besok' }
      ]
    },
    {
      name: 'Cek Partner Traveling', desc: 'Bangun pagi, antre & foto',
      questions: [
        { q: 'Jam bangun saat liburan', l: 'Tidur sampai siang', r: 'Jam 6 kejar sunrise' },
        { q: 'Salah jalan di kota orang', l: 'Nyalahin Google Maps', r: 'Misi sampingan seru!' },
        { q: 'Antre kuliner viral', l: '10 mnt cabut', r: '2 jam tetap sabar' },
        { q: 'Sabar fotoin temen', l: 'Sekali jepret jalan', r: '50 pose mode sutradara' },
        { q: 'Belanja oleh-oleh', l: 'Koper kabin minimalis', r: 'Beli koper tambahan' }
      ]
    }
  ],
  vi: [
    {
      name: 'Tra hỏi cặp đôi', desc: 'Giận dỗi, seen & độ bám',
      questions: [
        { q: 'Giới hạn chiến tranh lạnh', l: '3 phút làm lành', r: 'Im lặng tới tận thế' },
        { q: 'Yêu/ghét rau mùi', l: 'Kẻ thù không đội trời chung', r: 'Cho thêm gấp đôi!' },
        { q: 'Trúng số độc đắc', l: 'Gửi tiết kiệm bí mật', r: 'Mai nghỉ việc đi chơi' },
        { q: 'Chịu đựng bị seen', l: '10 phút là suy diễn', r: '3 ngày cũng kệ' },
        { q: 'Kiểu lên lịch du lịch', l: 'Ngủ nướng tùy hứng', r: 'Excel từng phút' }
      ]
    },
    {
      name: 'Bóc phốt bạn thân', desc: 'Đi trễ, buôn dưa & pin',
      questions: [
        { q: 'Câu “5 phút nữa tới”', l: 'Đã đứng dưới nhà', r: 'Vừa tắm xong chưa đi' },
        { q: 'Pin giao tiếp xã hội', l: '1 tiếng muốn về', r: 'Tăng 3 tới sáng' },
        { q: 'Giữ bí mật chấn động', l: 'Mang xuống mồ', r: '5 phút cả nhóm biết' },
        { q: 'Chốt đơn lúc 2 giờ sáng', l: 'Tắt app đi ngủ', r: '1 chạm thanh toán luôn' },
        { q: 'Người yêu cũ nhắn đêm', l: 'Chặn và chụp màn hình', r: 'Nhắn lại “sao thế?”' }
      ]
    },
    {
      name: 'Ẩm thực & tật lạ', desc: 'Pizza dứa & báo thức',
      questions: [
        { q: 'Dứa trên bánh pizza', l: 'Tội ác ẩm thực', r: 'Chua ngọt đỉnh cao' },
        { q: 'Số báo thức buổi sáng', l: '1 cái dậy ngay', r: '15 cái cách 3 phút' },
        { q: 'Khoai tây chiên chấm sốt', l: 'Ngập trong tương cà', r: 'Nguyên vị không chấm' },
        { q: 'Áp lực pin điện thoại', l: '60% đã tìm ổ sạc', r: '2% vẫn lướt bình tĩnh' },
        { q: 'Liveshow phòng tắm', l: 'Im lặng tắm nhanh', r: 'Hát encore 30 phút' }
      ]
    },
    {
      name: 'Sinh tồn công sở', desc: 'Họp hành, sếp & tan ca',
      questions: [
        { q: 'Cuộc họp chỉ cần gửi mail', l: 'Thích trao đổi trực tiếp', r: 'Cực hình thật sự' },
        { q: 'Tan làm đúng 18:00', l: 'Đợi sếp về mới dám', r: '17:59:59 biến mất' },
        { q: 'Sếp nhắn sau giờ làm', l: 'Trả lời trong 10 giây', r: 'Tắt tiếng đợi thứ Hai' },
        { q: 'Nghiện cà phê/trà sữa', l: 'Chỉ uống nước lọc', r: '2 ly cà phê + trà sữa' },
        { q: 'Tin “Hỏi chút được không?”', l: 'Hoảng loạn ngay lập tức', r: 'Bình tĩnh, mai trả lời' }
      ]
    },
    {
      name: 'Bạn đồng hành du lịch', desc: 'Dậy sớm, xếp hàng & chụp',
      questions: [
        { q: 'Giờ dậy khi đi du lịch', l: 'Ngủ tới trưa mới dậy', r: '6 giờ săn bình minh' },
        { q: 'Lỡ đi nhầm đường', l: 'Bực mình trách bản đồ', r: 'Nhiệm vụ phụ bất ngờ!' },
        { q: 'Xếp hàng quán nổi tiếng', l: 'Quá 10 phút bỏ qua', r: 'Đợi 2 tiếng vẫn vui' },
        { q: 'Kiên nhẫn chụp ảnh', l: '1 tấm là đi tiếp', r: '50 tấm như đạo diễn' },
        { q: 'Mua quà & miễn thuế', l: 'Gọn nhẹ xách tay', r: 'Mua thêm vali mới' }
      ]
    }
  ],
  th: [
    {
      name: 'จับเข่าคุยคู่รัก', desc: 'งอน เงียบ อ่านไม่ตอบ',
      questions: [
        { q: 'ขีดจำกัดความเงียบตอนงอน', l: 'ง้อใน 3 นาที', r: 'เงียบยันโลกแตก' },
        { q: 'ความรัก/เกลียดผักชี', l: 'ศัตรูตัวฉกาจ', r: 'ใส่เพิ่มสองเท่า!' },
        { q: 'ถูกหวยรางวัลใหญ่', l: 'เก็บเงียบๆ ลงทุน', r: 'ลาออกพรุ่งนี้เที่ยวเลย' },
        { q: 'ทนโดนอ่านไม่ตอบ', l: '10 นาทีเริ่มคิดมาก', r: 'หาย 3 วันก็ชิล' },
        { q: 'สไตล์จัดทริปเที่ยว', l: 'นอนตื่นสายตามใจ', r: 'ตารางเป๊ะทุกนาที' }
      ]
    },
    {
      name: 'เม้าท์แรงเพื่อนซี้', desc: 'สาย ช็อตฟีล เก็บความลับ',
      questions: [
        { q: 'ความจริงของ “ใกล้ถึงแล้ว”', l: 'รออยู่หน้าประตูแล้ว', r: 'เพิ่งอาบน้ำเสร็จ' },
        { q: 'แบตสังคมหมดเร็วแค่ไหน', l: '1 ชม. อยากกลับบ้าน', r: 'ต่อยันเช้าก็ไม่เหนื่อย' },
        { q: 'เก็บความลับสุดพีค', l: 'ตายไปกับความลับ', r: '5 นาทีรู้ทั้งกลุ่ม' },
        { q: 'ช้อปปิ้งตอนตีสอง', l: 'ปิดแท็บอย่างสงบ', r: 'กดสั่งทันทีค่อยคิด' },
        { q: 'แฟนเก่าทัก “นอนยัง” ดึกๆ', l: 'บล็อกแล้วแคปประจาน', r: 'ตอบ “มีอะไรเหรอ”' }
      ]
    },
    {
      name: 'สายกิน & นิสัยแปลก', desc: 'พิซซ่าสับปะรด นาฬิกาปลุก',
      questions: [
        { q: 'สับปะรดบนหน้าพิซซ่า', l: 'อาชญากรรมอาหาร', r: 'อร่อยหวานเค็มลงตัว' },
        { q: 'จำนวนนาฬิกาปลุก', l: 'ปลุกเดียวตื่นเป๊ะ', r: '15 รอบห่าง 3 นาที' },
        { q: 'เฟรนช์ฟรายส์กับซอส', l: 'ชุ่มซอสแบบจัดเต็ม', r: 'โรยเกลือเพียวๆ' },
        { q: 'แบตเหลือกี่เปอร์ถึงลน', l: '60% ก็หาสายชาร์จ', r: '2% ยังไถฟีดชิล' },
        { q: 'คอนเสิร์ตในห้องน้ำ', l: 'อาบเงียบๆ ไวสุด', r: 'อังกอร์เต็มสเตเดียม' }
      ]
    },
    {
      name: 'เอาตัวรอดออฟฟิศ', desc: 'ประชุม หัวหน้า เลิกงาน',
      questions: [
        { q: 'ประชุมที่ส่งเมลก็จบ', l: 'ชอบคุยสดมากกว่า', r: 'ทรมานใจสุดๆ' },
        { q: 'เลิกงานตรงเวลา 6 โมง', l: 'รอหัวหน้าออกก่อน', r: '17:59:59 หายตัว' },
        { q: 'หัวหน้าทักนอกเวลางาน', l: 'ตอบใน 10 วินาที', r: 'ปิดเสียงรอวันจันทร์' },
        { q: 'ติดกาแฟ/ชานมตอนทำงาน', l: 'ดื่มแค่น้ำเปล่า', r: 'กาแฟ 2 + ชานมอีก 1' },
        { q: 'ทัก “ว่างแป๊บไหม”', l: 'แพนิกทันทีทันใด', r: 'ใจเย็น พรุ่งนี้ตอบ' }
      ]
    },
    {
      name: 'เช็กคู่หูสายเที่ยว', desc: 'ตื่นเช้า ต่อคิว ถ่ายรูป',
      questions: [
        { q: 'เวลาตื่นตอนไปเที่ยว', l: 'นอนยันเที่ยง', r: '6 โมงเช้าล่าพระอาทิตย์' },
        { q: 'หลงทางระหว่างเที่ยว', l: 'บ่นแมปหัวร้อน', r: 'ถือเป็นเควสต์ลับ!' },
        { q: 'ต่อคิวร้านดังสุดฮิต', l: 'เกิน 10 นาทีเปลี่ยนร้าน', r: 'รอ 2 ชม. ก็ยอม' },
        { q: 'ความอดทนถ่ายรูปให้กัน', l: 'แชะเดียวจบเดินต่อ', r: '50 ช็อตโหมดผู้กำกับ' },
        { q: 'ช้อปของฝาก & ดิวตี้ฟรี', l: 'ใบเล็กมินิมอล', r: 'ซื้อกระเป๋าเพิ่มเลย' }
      ]
    }
  ]
};

if (typeof module !== 'undefined') module.exports = { PACK_META, MIX_META, GAME_I18N, PACK_I18N };
