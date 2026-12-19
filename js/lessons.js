/* Программа: уроки по 5 упражнений (~3 мин каждое при 15 мин на урок). Порядок внутри урока — методический и всегда один:
   1 разминка (дыхание + рот, Rumi) → 2 слушаем (Mira) → 3 звуки и слоги (Zoey) → [танец] → 4 слова (Zoey) → 5 игра с теми же словами (Zoey).
   Сначала слышим и различаем, потом произносим звук, потом слог, потом слово, потом слово в игре.
   Уроки 1–5 — вводный курс по группам звуков (план, раздел 6): 1 гласные и звукоподражания, 2 губы M/B/P,
   3 кончик языка T/D/N/L, 4 задний язык K/G, 5 шипящие S/Sch на слух. После урока 5 круг повторяется «сложнее». */
(function(){
  const X = SA.X, T = SA.T, A = SA.A, P = SA.P;
  const say = k => A.say(k);
  const spent = E => E.sec - E.left();
  /* сделать каждое задание хотя бы раз, потом повторять (сложнее), пока есть время доли */
  /* rounds — сколько раз максимум пройти список (раньше станция крутила одно и то же до 3 минут — скучно) */
  /* сколько кругов: 10–15 мин урока — 2–3, 30 мин — 4; короткий список (1–2 задания) — не больше 2, чтобы не надоело */
  async function fill(E, share, fns, {min = fns.length, again = true, cap = 2, rounds} = {}){
    rounds = rounds ?? (fns.length <= 2 ? 2 : SA.clamp(Math.round(E.sec*5/60/7) + 1, 2, 4));
    /* быстрый режим проверки: каждое задание один раз, без повторов (из длинного списка — равномерно cap штук) */
    if (SA.quick()){
      const n = Math.min(fns.length, cap);
      for (let i = 0; i < n; i++) await fns[n > 1 ? Math.round(i*(fns.length - 1)/(n - 1)) : 0]({level: E.level});      /* первое и последнее, равномерно */
      return;
    }
    const t0 = SA.now(), used = () => (SA.now() - t0)/1000*SA.SPEED;
    let i = 0, seq = fns;
    while (i < min || (again && i < fns.length*rounds && used() < share && E.left() > 15)){
      if (i && i % fns.length === 0 && fns.length > 2){ const lastFn = seq[fns.length - 1]; do seq = SA.shuffle(fns); while (seq[0] === lastFn); }      /* новый круг — другой порядок, без того же задания два раза подряд */
      await seq[i % fns.length]({level: E.level + (i >= fns.length ? 1 : 0)}); i++; if (!again && i >= fns.length) break; }
  }
  const pairs = list => list.map(([a, b]) => () => X.sameRound('t2_s_' + a, 't2_s_' + b, 'silben'));
  const animalPairs = () => { const v = Object.values(X.ANIMALS); return [0, 1, 2, 3, 4, 5].map(k => () => { const a = SA.pick(v), b = k % 2 ? a : SA.pick(v.filter(x => x !== a)); return X.sameRound(a, b, 'tiere'); }); };

  /* ---------- шаблоны упражнений ---------- */
  /* breath — имена дыхательных игр (X.BREATH) или функции; на втором круге игры другие (X.pickBreath) */
  /* extra — игры языком на «сыром» микрофоне (лошадка-щелчки), идут сразу после дыхания */
  const warmup = (breath, mirror, extra = []) => async E => {
    T.body(1, 'hello'); if (X.once('hallo1') && E.first) await say('t1_hallo'); else await A.sayOne(['t1_los', 't1_los2', 't1_los3']);
    const names = breath.filter(b => typeof b === 'string');
    const fns = names.length === breath.length ? X.pickBreath(names, E.level).map(k => o => X.BREATH[k](o)) : breath;
    try { await fill(E, E.sec*(extra.length ? 0.3 : 0.4), fns); for (const f of extra) await f({level: E.level}); } finally { if (!fns.length) SA.C.stop(); }
    await SA.M.breathClose();                 /* дальше снова обычный микрофон */
    await X.mirrorStart();
    try { await fill(E, E.sec*0.6 - 10, X.pickMirror(mirror, E.level).map(id => o => X.exercise(id, o)), {cap: 99}); }
    finally { X.mirrorStop(); }
    T.body(1, 'bye'); await say('t1_ende');
  };
  /* «Немецкий уголок» (с 19.12): у Эмили немецкий слабее русского — в каждой станции «слушаем» после звуков
     одна короткая языковая игра (понимание слов, цвета, счёт, предлоги, глаголы, рифмы, один/много, что лишнее, кто как говорит, большой/маленький, части тела).
     Каждый раз другая (X.pickFresh), 2 раунда. Ответ нажатием — объективно. */
  const LANG = {
    quatsch: () => { const ws = X.MEHRZAHL.length ? [...X.MEHRZAHL, ...Object.keys(SA.WORDS).filter(w => SA.hasPic(w) && A.LINES['t2_n_' + w])] : ['ball']; return X.quatsch(SA.pick(ws), Math.random() < 0.5); },
    farbe: o => X.farbe(SA.pick(Object.keys(X.FARBEN)), o),
    zahl: o => X.zahl(1 + Math.floor(Math.random()*(o.level > 0 ? 5 : 3)), SA.pick(X.ZAHL_W)),
    mehrzahl: () => X.mehrzahl(SA.pick(X.MEHRZAHL)),
    passt: () => X.passtRandom(),
    reim: () => X.reimRandom(),
    verb: o => X.verbRandom(o),
    tier: o => X.tierRandom(o),
    gross: () => X.grossRandom(),
    koerper: () => X.koerperRandom(),
    wo: o => X.wo(SA.pick(o.level > 0 ? X.WO : ['auf', 'unter', 'in']), o)
  };
  const langCorner = (planned) => { const k = X.pickFresh('sa-lang-last', Object.keys(LANG), [planned || 'quatsch'], P.prog().cycle || P.prog().lesson > 1 ? 1 : 0)[0]; return [LANG[k], LANG[k]]; };
  const listen = (parts, lang) => async E => {
    T.body(2, 'hello'); if (E.first && X.once('hallo2')) await say('t2_hallo'); else await A.sayOne(['t2_los', 't2_los2', 't2_los3']);
    if (lang !== false && !SA.quick()) parts = [...parts, [null, langCorner(lang)]];
    for (let i = 0; i < parts.length; i++){
      const [pre, fns] = parts[i];
      if (pre) await pre();
      await fill(E, (E.left() - 10)/(parts.length - i), fns, {min: Math.min(2, fns.length), cap: 1, rounds: fns.length === 1 ? 6 : undefined});
    }
    await X.listenBye();
  };
  const sounds = fns => async E => {
    T.face(3); if (X.once('hallo3') && E.first) await say('t3_sprechen_intro'); else await A.sayOne(['t3_los', 't3_los2', 't3_los3']);
    await fill(E, E.sec - 12, fns);
  };
  /* слова урока. На первом круге — список урока; на следующих — другие слова на те же звуки из запаса (pool).
     Набор зависит только от круга, поэтому «слова» и «игра» одного урока берут одни и те же слова. */
  const seeded = (a, seed) => { a = a.slice(); let x = seed*9301 + 49297; for (let i = a.length - 1; i > 0; i--){ x = (x*9301 + 49297) % 233280; const j = Math.floor(x/233280*(i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const set = (base, pool) => () => { const c = P.prog().cycle; if (!c || !pool) return base; return seeded([...new Set([...base, ...pool])], c*7 + base.length).slice(0, base.length); };
  const words = (list, intro) => async E => {
    T.face(3);
    if (intro){ X.once('woerter'); await say(intro); } else await A.sayOne(['t3_los', 't3_los2', 't3_los3']);      /* одно вступление, не три */
    const ws = typeof list === 'function' ? list() : list;
    await fill(E, E.sec - 12, ws.map((w, i) => () => X.word(w, SA.quick() ? i === 0 : i === 2)));
  };
  /* две разные игры (js/games.js); вторая — если осталось время. На втором круге — случайные (X.pickGames) */
  const game = (kinds, list) => async E => {
    const ws = typeof list === 'function' ? list() : list, ks = X.pickGames(kinds, E.level);
    if (SA.quick()){ for (const k of ks) await X.game(k, SA.shuffle(ws).slice(0, 2)); return; }
    await X.game(ks[0], SA.shuffle(ws));
    if (E.left() > 70) await X.game(ks[1], SA.shuffle(ws));
  };
  /* слова, которые родитель отметил «пока трудно» (или давно не повторяли) — для урока-повторения */
  function hardWords(){
    const d = P.load(), cnt = {};
    /* «трудно» +1, потом «получилось» −1: слово, которое уже получается, из повторения уходит */
    for (const s of d.sessions) for (const it of s.items) if (it.mark && /^(wort|spiel):/.test(it.id || '')) { const w = it.id.split(':')[1]; cnt[w] = (cnt[w] || 0) + (it.mark === 'hard' ? 1 : -1); }
    const hard = Object.keys(cnt).filter(w => cnt[w] > 0).sort((a, b) => cnt[b] - cnt[a]).slice(0, 6);
    const pool = ['ball', 'mama', 'nase', 'kuh', 'auto', 'teddy', 'maus', 'keks', 'lampe', 'puppe'];
    return [...hard, ...SA.shuffle(pool.filter(w => !hard.includes(w)))].slice(0, 6);
  }

  /* слова уроков: [первый круг, запас на те же звуки для следующих кругов] */
  const W1 = set(['auto', 'ei', 'ball', 'baum', 'oma', 'puppe'], ['mama', 'papa', 'maus', 'kuh', 'mond', 'banane']);
  const W2 = set(['mama', 'papa', 'maus', 'mond', 'banane', 'ball'], ['baum', 'puppe', 'oma', 'tomate']);
  const W3 = set(['tuer', 'teddy', 'nase', 'nudel', 'loeffel', 'lampe'], ['tasse', 'tanne', 'topf', 'tasche', 'tomate', 'tisch']);
  const W4 = set(['kuh', 'katze', 'keks', 'kuchen', 'gabel', 'gurke'], ['kopf', 'kanne']);

  /* уроки 6–10: новые дыхательные игры и игры-закрепления (js/games3.js) — если какой-то нет, берётся похожая старая */
  const br = (...ks) => { const old = ['pusteblume', 'kerzen', 'ballon', 'floete', 'suppe', 'blasen', 'windrad', 'blaetter', 'wolke', 'rennen']; return ks.map((k, i) => X.BREATH[k] ? k : old[(i*3 + ks.length) % old.length]); };
  const gm = (...ks) => { const ok = ks.filter(k => X.GAMES[k]); return [...ok, 'kiste', 'ballons'].slice(0, 2); };
  const fc = f => T.img['3_face_' + f] ? f : 'talk_open';
  const storyPick = () => { const xmas = X.seasonStory && X.seasonStory(); if (xmas) return xmas; const ids = X.STORY_IDS || Object.keys(X.STORIES || {}); return X.pickFresh('sa-story-last', ids, [ids[0]], 1)[0]; };      /* каждый раз другая история */
  const W6 = set(['fisch', 'feder', 'fahne', 'fuss', 'wal', 'wolke'], ['vase', 'hase', 'hose', 'hut', 'hahn', 'frosch', 'telefon', 'sofa']);
  const W7 = set(['loewe', 'lampe', 'leiter', 'lolli', 'rose', 'roller'], ['rad', 'ring', 'rakete', 'blume', 'ballon', 'igel', 'teller', 'esel']);
  const W8 = set(['sonne', 'socke', 'salat', 'sofa', 'seife', 'saft'], ['eis', 'bus', 'maus', 'nase', 'hase', 'hose', 'glas', 'nuss']);
  const W9 = set(['schaf', 'schuh', 'schal', 'schaukel', 'schirm', 'schneemann'], ['fisch', 'tisch', 'tasche', 'flasche', 'schwein', 'schere']);
  const W10 = set(['geschenk', 'kerze', 'kuchen', 'ballon', 'stern', 'lolli'], ['buch', 'blume', 'dino', 'koffer', 'teddy', 'puppe']);
  const PHR10 = [['t3_p_h1', 'hase'], ['t3_p_h2', 'hut'], ['t3_p_m1', 'mama'], ['t3_p_b1', 'ball'], ['t3_p_n1', 'nase'], ['t3_p_ich1', 'kind'], ['t3_p_ich2', 'kuchen'], ['t3_p_ich3', 'stern'],
    ['t3_p_kg1', 'kuh'], ['t3_p_s2', 'maus'], ['t3_p_l3', 'ball'], ['t3_p_td1', 'teddy']];
  SA.LESSONS = [
    {n: 1, name: 'Гласные и голоса животных', ex: [
      {id: 'warmup', t: 1, icon: 'pusteblume', name: 'Одуванчик, шарик, рот и язык', run: warmup(['pusteblume', 'ballon'], ['frosch', 'kuss', 'loewe', 'zaun', 'pfannkuchen', 'uhr'])},
      {id: 'listen', t: 2, icon: 'ohr', name: 'Кто так говорит? Одинаковые или разные?', run: listen([[X.animalsIntro, [o => X.whoRound(o)]], [null, animalPairs()]])},
      {id: 'sounds', t: 3, icon: 'mund', name: 'Гласные А-О-И-У, Muh, Mäh', run: sounds([() => X.vowel('a'), () => X.vowel('o'), () => X.vowel('i'), () => X.vowel('u'),
        () => X.tier('muh'), () => X.tier('maeh', true), () => X.tier('wau'), () => X.tier('miau')])},
      {id: 'words', t: 3, icon: 'ball', name: 'Слова: Auto, Ei, Ball…', run: words(W1)},
      {id: 'game', t: 3, icon: 'kiste', name: 'Сундучок и шарики', run: game(['kiste', 'ballons'], W1)}]},
    {n: 2, name: 'Губы: M, B, P', ex: [
      {id: 'warmup', t: 1, icon: 'flamme', name: 'Свечки, дудочка, улыбка ↔ трубочка', run: warmup(['kerzen', 'floete'], ['wechsel', 'kuss', 'hamster', 'pusten', 'pfannkuchen'])},
      {id: 'listen', t: 2, icon: 'ohr', name: 'Хлопни на «М», одинаковые слоги', run: listen([[null, [() => X.klatsch('m', SA.shuffle(['ma', 'sa', 'mo', 'ta', 'mu', 'ka', 'mi', 'la', 'ma']).map(s => 't2_s_' + s))]],
        [null, pairs([['ma', 'ma'], ['ma', 'pa'], ['pa', 'pa'], ['ba', 'pa'], ['ma', 'na'], ['ba', 'ba']])]])},
      {id: 'sounds', t: 3, icon: 'baer', name: 'Ммм, ma-mo-mu, ba-bo-bu, pa-po-pu', run: sounds([() => X.syll('t3_mmm', {pic: 'baer', intro: 't3_mmm_intro'}),
        () => X.syll('t3_r_ma', {face: 'talk_open', intro: 't3_silben_intro', hear: true}), () => X.syll('t3_r_ba', {face: 'talk_open'}), () => X.syll('t3_r_pa', {face: 'talk_open'})])},
      {id: 'words', t: 3, icon: 'banane', name: 'Mama, Papa, Maus, Mond…', run: words(W2)},
      {id: 'game', t: 3, icon: 'rakete', name: 'Ракета и паровозик', run: game(['rakete', 'zug'], W2)}]},
    {n: 3, name: 'Кончик языка: T, D, N, L', ex: [
      {id: 'warmup', t: 1, icon: 'schiff', name: 'Кораблики, лошадка, гимнастика языка', run: warmup(['rennen', 'windrad'], ['pfannkuchen', 'nadel', 'schaukel', 'zaehne', 'maler', 'uhr'], [o => X.pferd(o)])},
      {id: 'listen', t: 2, icon: 'trommel', name: 'Прохлопать слоги, одинаковые слоги', run: listen([[null, [['banane', 3], ['auto', 2], ['ball', 1], ['teddy', 2], ['lampe', 2], ['nudel', 2]].map(([w, n]) => () => X.trommel(w, n))],
        [null, pairs([['ta', 'ta'], ['ta', 'ka'], ['da', 'ga'], ['na', 'na'], ['la', 'na'], ['da', 'da']])]])},
      {id: 'sounds', t: 3, icon: 'trommel', name: 'ta-ta-ta, na-na, la-la, da-do-du', run: sounds([() => X.syll('t3_r_ta', {pic: 'trommel', intro: 't3_trommel_sil'}),
        () => X.syll('t3_r_na', {face: 'talk_open', hear: true}), () => X.syll('t3_r_la', {face: 'talk_open'}), () => X.syll('t3_r_da', {face: 'talk_o'})])},
      {id: 'words', t: 3, icon: 'teddy', name: 'Tür, Teddy, Nase, Nudel…', run: words(W3)},
      {id: 'game', t: 3, icon: 'keks', name: 'Покорми зверька и башня', run: game(['fuettern', 'turm'], W3)}]},
    {n: 4, name: 'Задний язык: K, G', ex: [
      {id: 'warmup', t: 1, icon: 'tasse', name: 'Суп, пузыри, язык горкой', run: warmup(['suppe', 'blasen'], ['zaun', 'berg', 'kinn', 'loewe', 'schaukel'])},
      {id: 'listen', t: 2, icon: 'ohr', name: 'ka–ta, Kopf или Topf?', run: listen([[null, pairs([['ka', 'ta'], ['ga', 'da'], ['ka', 'ka'], ['ta', 'ta'], ['ga', 'ga'], ['ka', 'ga']])],
        [null, [() => X.zeig(['kopf', 'topf']), () => X.zeig(['kanne', 'tanne'])]]])},
      {id: 'sounds', t: 3, icon: 'specht', name: 'Дятел: ka-ko-ku, ga-go-gu', run: sounds([() => X.syll('t3_r_ka', {pic: 'specht', intro: 't3_specht'}), () => X.syll('t3_r_ga', {face: 'talk_open', hear: true}),
        () => X.syll('t3_rr_k', {pic: 'specht'}), () => X.syll('t3_r_kg', {face: 'talk_open'})])},
      {id: 'words', t: 3, icon: 'kuchen', name: 'Kuh, Katze, Keks, Kuchen…', run: words(W4)},
      {id: 'game', t: 3, icon: 'fisch', name: 'Рыбалка и сад', run: game(['angeln', 'blumen'], W4)}]},
    {n: 5, name: 'Шипящие на слух: S и Sch', ex: [
      {id: 'warmup', t: 1, icon: 'schlange', name: 'Змея, поезд, футбол языком, лошадка', run: warmup([() => X.hiss('schlange'), () => X.hiss('zug'), o => X.football(o)], ['zaun', 'berg', 'tasse', 'marmelade', 'pilz'], [o => X.pferd(o)])},
      {id: 'listen', t: 2, icon: 'zug', name: 'Змея или поезд? Хлопни на «Ш»', run: listen([[null, [() => X.schlangeZug()]],
        [null, [() => X.klatsch('sch', SA.shuffle(['scha', 'sa', 'schu', 'su', 'ma', 'scho', 'so', 'scha']).map(s => 't2_s_' + s))]],
        [null, [() => X.zeig(['tasche', 'tasse']), () => X.zeig(['fisch', 'tisch'])]]])},
      {id: 'sounds', t: 3, icon: 'schlange', name: 'ссс и шшш с картинкой рта', run: sounds([() => X.syll('t3_sss', {face: 'snd_s', intro: 't3_zisch_intro'}), () => X.syll('t3_schsch', {face: 'snd_sch', hear: true}),
        () => X.syll('t3_r_s', {face: 'snd_s'}), () => X.syll('t3_r_sch', {face: 'snd_sch'})])},
      {id: 'words', t: 3, icon: 'tasse', name: 'Повторяем трудные слова', run: words(hardWords, 't3_wiederholen')},
      {id: 'game', t: 3, icon: 'kiste', name: 'Дорожка к кладу и картинка-загадка', run: game(['weg', 'puzzle'], hardWords)}]},
    /* ---------- уроки 6–10 (с 19.12): второй вводный круг — звуки, которые у немецких детей 5 лет ещё в работе ---------- */
    {n: 6, name: 'Ветерок: F, W, H', ex: [
      {id: 'warmup', t: 1, icon: 'feder', name: 'Пёрышко, самолётик, губы и зубы', run: warmup(br('feder', 'papierflieger'), ['zaun', 'kuss', 'wechsel', 'hamster', 'pfannkuchen'])},
      {id: 'listen', t: 2, icon: 'ohr', name: 'Хлопни на «Ф», что начинается на F и H', run: listen([[null, [() => X.klatsch('f', SA.shuffle(['fa', 'sa', 'fo', 'ma', 'fu', 'ta', 'wa', 'fa', 'ha']).map(s => 't2_s_' + s))]],
        [null, [o => X.anlautRandom('f', o), o => X.anlautRandom('h', o)]]], 'farbe')},
      {id: 'sounds', t: 3, icon: 'flamme', name: 'ффф, fa-fo-fu, wa-wo-wu, ha-ho-hu', run: sounds([() => X.syll('t3_laut_f', {face: fc('snd_f'), intro: 't3_wind_intro'}), () => X.syll('t3_r_f', {face: fc('snd_f'), hear: true}),
        () => X.syll('t3_r_w', {face: fc('snd_f')}), () => X.syll('t3_r_h', {face: 'talk_open', intro: 't3_h_intro'})])},
      {id: 'words', t: 3, icon: 'fisch', name: 'Fisch, Feder, Fahne, Wal…', run: words(W6)},
      {id: 'game', t: 3, icon: 'eis', name: 'Мороженое и радуга', run: game(gm('eis', 'regenbogen'), W6)}]},
    {n: 7, name: 'Язык вверх и горло: L и R', ex: [
      {id: 'warmup', t: 1, icon: 'drachen', name: 'Костёр, воздушный змей, лошадка, язык вверх', run: warmup(br('lagerfeuer', 'drachen'), ['nadel', 'schaukel', 'maler', 'pilz', 'zaehne'], [o => X.pferd(o)])},
      {id: 'listen', t: 2, icon: 'ohr', name: 'Хлопни на «Л», рифмы', run: listen([[null, [() => X.klatsch('l', SA.shuffle(['la', 'na', 'la', 'da', 'ma', 'la', 'ta', 'ra', 'la']).map(s => 't2_s_' + s))]],
        [null, [() => X.reimRandom(), o => X.anlautRandom('l', o), o => X.anlautRandom('r', o)]]], 'verb')},
      {id: 'sounds', t: 3, icon: 'lampe', name: 'la-la, all-oll, ra-ro-ru, la-ra', run: sounds([() => X.syll('t3_r_la', {face: fc('snd_l'), intro: 't3_laut_intro_l'}), () => X.syll('t3_rr_l', {face: fc('snd_l'), hear: true}),
        () => X.syll('t3_r_r', {face: 'talk_open', intro: 't3_laut_intro_r'}), () => X.syll('t3_r_lr', {face: 'talk_open'})])},
      {id: 'words', t: 3, icon: 'loewe', name: 'Löwe, Lampe, Leiter, Rose…', run: words(W7)},
      {id: 'game', t: 3, icon: 'stern', name: 'Бусы и аквариум', run: game(gm('kette', 'aquarium'), W7)}]},
    {n: 8, name: 'Змейка: S', ex: [
      {id: 'warmup', t: 1, icon: 'schlange', name: 'Бабочка, футбол языком, заборчик и горка', run: warmup([o => X.BREATH[X.BREATH.schmetterling ? 'schmetterling' : 'pusteblume'](o), () => X.hiss('schlange'), o => X.football(o)], ['zaun', 'berg', 'zaehne', 'pfannkuchen'])},
      {id: 'listen', t: 2, icon: 'schlange', name: 'Змея или поезд? Хлопни на «С»', run: listen([[null, [() => X.schlangeZug()]],
        [null, [() => X.klatsch('s', SA.shuffle(['sa', 'scha', 'su', 'ma', 'si', 'schu', 'so', 'ta', 'sa']).map(s => 't2_s_' + s))]],
        [null, [o => X.anlautRandom('s', o), () => X.zeig(['tasse', 'tasche'])]]], 'mehrzahl')},
      {id: 'sounds', t: 3, icon: 'schlange', name: 'ссс, sa-so-su, ass-oss, za-sa', run: sounds([() => X.syll('t3_sss', {face: fc('snd_s'), intro: 't3_laut_intro_s'}), () => X.syll('t3_r_s', {face: fc('snd_s'), hear: true}),
        () => X.syll('t3_rr_s', {face: fc('snd_s')}), () => X.syll('t3_r_zs', {face: fc('snd_s')})])},
      {id: 'words', t: 3, icon: 'sonne', name: 'Sonne, Socke, Salat, Sofa…', run: words(W8)},
      {id: 'game', t: 3, icon: 'pizza', name: 'Пицца и замок', run: game(gm('pizza', 'burg', 'marienkaefer'), W8)}]},
    {n: 9, name: 'Паровоз: Sch', ex: [
      {id: 'warmup', t: 1, icon: 'zug', name: 'Ватные шарики, паровоз, чашечка и грибок', run: warmup([o => X.BREATH[X.BREATH.watte ? 'watte' : 'kerzen'](o), () => X.hiss('zug')], ['kuss', 'tasse', 'pilz', 'marmelade', 'maler'], [o => X.pferd(o)])},
      {id: 'listen', t: 2, icon: 'zug', name: 'Хлопни на «Ш», Fisch или Tisch?', run: listen([[null, [() => X.klatsch('sch', SA.shuffle(['scha', 'sa', 'schu', 'su', 'ma', 'scho', 'so', 'scha']).map(s => 't2_s_' + s))]],
        [null, [o => X.anlautRandom('sch', o), () => X.zeig(['fisch', 'tisch'])]]], 'passt')},
      {id: 'sounds', t: 3, icon: 'zug', name: 'шшш, scha-scho-schu, asch-osch, sa-scha', run: sounds([() => X.syll('t3_schsch', {face: fc('snd_sch'), intro: 't3_laut_intro_sch'}), () => X.syll('t3_r_sch', {face: fc('snd_sch'), hear: true}),
        () => X.syll('t3_rr_sch', {face: fc('snd_sch')}), () => X.syll('t3_r_ssch', {face: fc('snd_sch')})])},
      {id: 'words', t: 3, icon: 'schaf', name: 'Schaf, Schuh, Schal, Schirm…', run: words(W9)},
      {id: 'game', t: 3, icon: 'zug', name: 'Паровозик и аквариум', run: game(gm('zug', 'aquarium'), W9)}]},
    {n: 10, name: 'Истории и фразы', ex: [
      {id: 'warmup', t: 1, icon: 'ballon', name: 'Пузыри, змей, весь рот', run: warmup(br('blasen', 'drachen'), ['frosch', 'kuss', 'loewe', 'zaun', 'nadel', 'uhr'])},
      {id: 'listen', t: 2, icon: 'buch', name: 'История с Mira, где мяч?', run: listen([[null, [o => X.story ? X.story(storyPick(), o) : X.reimRandom()]],
        [null, [o => X.wo(SA.pick(X.WO), o), o => X.verbRandom(o)]]], false)},
      {id: 'sounds', t: 3, icon: 'mund', name: 'Маленькие фразы', run: async E => { T.face(3); await say('t3_saetze_los');
        await fill(E, E.sec - 12, SA.shuffle(PHR10).slice(0, 6).map(([key, pic]) => async () => { const b = X.board(); X.bigCard(b, SA.pic(pic)); await X.repeatItem({id: 'satz:' + key, model: key, vis: 'talk_open', words: 3, showPic: b}); })); }},
      {id: 'words', t: 3, icon: 'geschenk', name: 'Что пропало? и слова', run: async E => { T.face(3); await A.sayOne(['t3_los', 't3_los2', 't3_los3']); const ws = W10();
        await fill(E, E.sec - 12, [() => X.wasFehlt(SA.shuffle(ws).slice(0, 3)), ...ws.slice(0, 4).map(w => () => X.word(w, false)), () => X.wasFehlt(SA.shuffle(ws).slice(0, 3))], {rounds: 1}); }},
      {id: 'game', t: 3, icon: 'kerze', name: 'Подарки и салют', run: game(['geschenke', 'feuerwerk'], W10)}]}
  ];

  /* ========== УРОК ПОД ТРУДНЫЙ ЗВУК (js/sounds.js) ==========
     1 гимнастика именно для этого звука → 2 «слышишь звук?» (+ пары Kopf/Topf) → 3 звук отдельно / слоги → танец → 4 слова или фразы этапа → 5 игра с теми же словами.
     Пока звук не получается отдельно и в слогах, слова — БЕЗ этого звука (словарь), чтобы не закреплять неправильный звук. */
  const HAS = {sch: w => /sch/.test(w), s: w => /s|ß|z/.test(w.replace(/sch/g, '')), z: w => /z/.test(w), kg: w => /k|g/.test(w.replace(/ng/g, '')), l: w => /l/.test(w),
    r: w => /r/.test(w), ch: w => /ch/.test(w.replace(/sch/g, '')), fw: w => /f|w|v/.test(w), td: w => /t|d|z/.test(w)};
  SA.soundHas = (code, w) => HAS[code](w);
  const ALLW = () => Object.keys(A.LINES).filter(k => k.startsWith('t3_w_')).map(k => k.slice(5)).filter(w => SA.hasPic(w) && A.LINES['t3_s_' + w]).sort();
  const LOS3 = ['t3_los', 't3_los2', 't3_los3'];
  SA.soundLesson = code => {
    const S = SA.SOUNDS[code], st = P.sndStage(code), si = SA.STAGES.indexOf(st), tag = {snd: code, stage: st};
    const lid = () => P.prog().k || 0;
    const others = () => seeded(ALLW().filter(w => !HAS[code](w)), lid() + 3);
    const face = () => S.face && T.img['3_face_' + S.face] ? S.face : null;
    /* слова станций 4 и 5 (одни и те же в одном уроке) */
    const wordList = () => st === 'anfang' ? seeded(S.start, lid()).slice(0, 6) : st === 'ende' ? seeded(S.end, lid()).slice(0, 6)
      : st === 'satz' ? seeded([...S.start, ...S.end], lid()).slice(0, 6) : others().slice(0, 6);
    const counted = st === 'anfang' || st === 'ende';
    const breathFns = () => [...X.pickBreath(['pusteblume', 'kerzen'], 1), ...(S.breath || [])].map(k => o => X.BREATH[k](o));
    const extra = (S.extra || []).map(k => o => X[k](o));
    /* слушаем: слова с этим звуком и без, вперемешку */
    const tgt = st === 'ende' || st === 'satz' || !S.start.length ? [...S.end, ...S.start] : S.start;
    const hoerFns = () => { const yes = seeded(tgt, lid() + 1).slice(0, 4), no = others().slice(0, 3);
      return seeded([...yes.map(w => [w, true]), ...no.map(w => [w, false])], lid() + 2).map(([w, h]) => () => X.hoer(code, w, h, tag)); };
    /* станция 3: звук отдельно / слоги; объяснение «как сделать звук» — один раз, по-немецки, а русская подсказка — если не выходит */
    const iso = (t) => () => X.syll(S.iso, {face: face(), pic: S.sym, tag: t, prompts: ['t3_jetzt_du', 't3_jetzt_du2', 't3_ru_laut_' + code]});
    const syl = (key, t) => () => X.syll(key, {face: face(), pic: S.sym, tag: t, prompts: ['t3_jetzt_du', 't3_jetzt_du2', 't3_ru_laut_' + code]});
    const sylls = t => [S.syl, S.syl3, S.syl2].filter(Boolean).map(k => syl(k, t));
    const soundFns = () => st === 'hoeren' ? (S.iso ? [iso(null), syl(S.syl, null)] : [syl(S.syl, null)])
      : st === 'allein' ? [iso(tag), iso(tag), iso(tag)] : st === 'silben' ? sylls(tag) : [...(S.iso ? [iso(null)] : []), ...sylls(null)];
    const phrase = ([key, , pic]) => async () => { const b = X.board(); X.bigCard(b, SA.pic(pic)); if (X.once('satz')){ T.face(3); await say('t3_satz_intro'); }
      await X.repeatItem({id: 'satz:' + key, model: key, vis: 'talk_open', words: 4, showPic: b, tag}); };
    const name = `Звук ${S.name} — ${SA.STAGE_RU[st]}`;
    return {n: 'snd', code, name, ex: [
      {id: 'warmup', t: 1, icon: 'pusteblume', name: `Гимнастика для ${S.name}`, run: E => warmup(breathFns(), S.mirror, extra)(E)},
      {id: 'listen', t: 2, icon: 'ohr', name: `Слышишь ${S.name}?`, run: E => listen([[null, hoerFns()], ...(S.pairs ? [[null, S.pairs.map(p => () => X.zeig(p))]] : []),
        /* через урок — история с Mira, где много слов с этим звуком (понимание + звук на слух); в другие уроки — «немецкий уголок» */
        ...(X.storyFor && lid() % 2 ? [[null, [o => { const id = X.storyFor(code); return id ? X.story(id, o) : X.reimRandom(); }]]] : [])], lid() % 2 ? false : undefined)(E)},
      {id: 'sounds', t: 3, icon: S.sym, name: st === 'allein' || st === 'hoeren' ? `${S.name} отдельно` : `Слоги с ${S.name}`, run: async E => {
        T.face(3); await A.sayOne(LOS3);
        if (X.once('laut_intro_' + code)){ const b = X.board(); if (face()) X.bigCard(b, `<img class="pic" style="object-fit:contain" src="${T.src(3, 'face_' + face())}" alt="">`); else X.bigCard(b, SA.pic(S.sym)); T.face(3); await say('t3_laut_intro_' + code); }
        await fill(E, E.sec - 12, soundFns(), {rounds: st === 'allein' ? 1 : undefined});
      }},
      {id: 'words', t: 3, icon: st === 'satz' ? 'mund' : 'ball', name: st === 'satz' ? `Фразы с ${S.name}` : counted ? `Слова с ${S.name} (${SA.STAGE_RU[st]})` : 'Слова (новые немецкие)', run: async E => {
        if (st === 'satz'){ T.face(3); await A.sayOne(LOS3); await fill(E, E.sec - 12, seeded(S.phr, lid()).map(phrase)); return; }
        T.face(3); await A.sayOne(LOS3);
        const ws = wordList();
        await fill(E, E.sec - 12, ws.map((w, i) => () => X.word(w, SA.quick() ? i === 0 : i === 2, counted ? tag : null)));
      }},
      {id: 'game', t: 3, icon: 'kiste', name: 'Игра с этими словами', run: async E => {
        const ws = wordList(), ks = X.pickGames(['kiste', 'zug'], 1), t = counted ? tag : null;
        if (SA.quick()){ await X.game(ks[0], SA.shuffle(ws).slice(0, 2), t); return; }
        await X.game(ks[0], SA.shuffle(ws), t);
        if (E.left() > 70) await X.game(ks[1], SA.shuffle(ws), t);
      }}]};
  };
  /* какой урок сейчас: под звук (если родитель отметил звуки) или общий из уроков 1–5 */
  SA.curLesson = (pr = P.prog()) => pr.kind === 'sound' && SA.SOUNDS[pr.snd] ? SA.soundLesson(pr.snd) : SA.LESSONS[(pr.lesson - 1) % SA.LESSONS.length];
})();
