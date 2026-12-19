/* ЯЗЫКОВЫЕ ЗАДАНИЯ (Mira, ответ нажатием) — развитие немецкой речи и фонематического слуха:
   понимание слов (Quatsch), рифма, первый звук, предлоги, счёт, цвета, «что лишнее», глаголы, один/много;
   и одно задание на говорение (Zoey): «Was fehlt?». Реплики — content/de/add_lang.json.
   Правила те же: объяснение один раз за станцию, 3 попытки, никаких «неправильно» (X.answer), нем. → нем. → рус. */
(function(){
  const X = SA.X, A = SA.A, T = SA.T, M = SA.M, P = SA.P;
  const say = (k, o) => A.say(k, o), sleep = SA.sleep;
  const has = k => !!A.LINES[k];
  const pic = w => SA.pic(w === 'stern' && !SA.hasPic('stern') ? 'star' : w);
  const inW = w => !SA.WORDS || !!SA.WORDS[w];
  const ok = list => list.filter(inW);
  /* вложить готовую картинку (строка <svg …>) в другую SVG-сценку */
  const nest = (svgStr, x, y, s) => svgStr.replace('<svg ', `<svg x="${x}" y="${y}" width="${s}" height="${s}" `);
  const svg = body => `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
  const S = 'stroke="#4a3550" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  /* большая картинка сверху + ряд карточек-ответов снизу (как в «Hörst du…?») */
  const topPic = (b, html) => { const c = SA.el('div', 'card pop lgtop', html); b.appendChild(c); return c; };
  const glowSay = async (card, key) => { card.classList.add('glow'); try { await say(key); } finally { card.classList.remove('glow'); } };
  /* несколько одинаковых предметов на одной карточке (счёт, «много») */
  const POS = {1: [[60, 60, 80]], 2: [[14, 60, 80], [106, 60, 80]], 3: [[60, 8, 78], [14, 104, 78], [108, 104, 78]],
    4: [[16, 12, 78], [106, 12, 78], [16, 106, 78], [106, 106, 78]], 5: [[8, 8, 70], [122, 8, 70], [65, 65, 70], [8, 122, 70], [122, 122, 70]]};
  const many = (w, n) => svg(POS[n].map(([x, y, s]) => nest(pic(w), x, y, s)).join(''));

  /* ---------- 1. Richtig oder Quatsch? ---------- */
  /* truth: true — Mira называет картинку правильно; false — называет другое слово (случайное); строка — какое слово сказать */
  /* похожие на вид/по смыслу — «ерундой» друг для друга не называть (стаканчик на картинке и «Glas» — не ерунда) */
  const LOOKALIKE = {becher: ['glas', 'tasse'], glas: ['becher', 'tasse'], tasse: ['becher', 'glas']};
  X.quatsch = async (word, truth = true) => {
    let said = word;
    if (truth !== true){ const pool = Object.keys(SA.WORDS || {}).filter(w => w !== word && !(LOOKALIKE[word] || []).includes(w) && has('t2_n_' + w) && SA.hasPic(w)); said = typeof truth === 'string' ? truth : pool.length ? SA.pick(pool) : word; }
    const right = said === word;
    const b = X.board(); topPic(b, pic(word));
    const cards = X.row(b, [SA.pic('ja'), SA.pic('quatsch')], '46%');
    X.help(2, ['t2_quatsch_intro']);
    if (X.once('quatsch')){ T.body(2, 'point'); await say('t2_quatsch_intro'); }
    T.body(2, 'listen');
    await X.answer(cards, right ? 0 : 1, {cue: () => say('t2_n_' + said), prompts: [null, 't2_quatsch2', 't2_ru_quatsch']}, {block: 'listen', id: `quatsch:${word}${right ? '' : ':' + said}`});
    /* после «ерунды» — правильное название (учим слово) */
    T.body(2, 'point');
    if (!right){ await A.sayOne(['t2_quatsch_lach', 't2_quatsch_lach2'].filter(has)); await say('t2_n_' + word); }
  };

  /* ---------- 2. Рифма ---------- */
  X.REIME = [['haus', 'maus', 'ball'], ['tisch', 'fisch', 'lampe'], ['kopf', 'topf', 'banane'], ['kanne', 'tanne', 'keks'], ['nase', 'hase', 'auto'], ['rose', 'dose', 'apfel'],
    ['hose', 'rose', 'kuh'], ['schuh', 'kuh', 'fisch'], ['sonne', 'tonne', 'teddy'], ['zahn', 'hahn', 'socke'], ['tasche', 'flasche', 'mond'], ['wal', 'schal', 'katze'], ['nuss', 'bus', 'baum']]
    .filter(r => r.every(inW));
  X.reim = async (target, right, wrong) => {
    const b = X.board(), top = topPic(b, pic(target));
    const order = SA.shuffle([right, wrong]);
    const cards = X.row(b, order.map(pic), '46%');
    X.help(2, ['t2_reim_intro']);
    if (X.once('reim')){ T.body(2, 'point'); await say('t2_reim_intro'); }
    T.body(2, 'listen');
    /* загадка: слово сверху, потом оба варианта (называем — слова могут быть новыми) */
    const cue = async () => { await glowSay(top, 't2_w_' + target); await sleep(250); for (let i = 0; i < 2; i++){ await glowSay(cards[i], 't2_w_' + order[i]); await sleep(150); } };
    const first = await X.answer(cards, order.indexOf(right), {cue, prompts: [null, 't2_reim2', 't2_ru_reim']}, {block: 'listen', id: 'reim:' + target});
    if (first !== null){ T.body(2, 'point'); top.classList.add('glow'); await say('t2_w_' + target); top.classList.remove('glow'); await say('t2_w_' + right); }
  };
  X.reimRandom = () => X.reim(...SA.pick(X.REIME));

  /* ---------- 3. Первый звук слова ---------- */
  X.ANLAUT = {m: ['maus', 'mond', 'mama', 'milch', 'moehre', 'muetze'], b: ['ball', 'baum', 'banane', 'bus', 'birne', 'brot', 'bett', 'buch', 'biene', 'bagger', 'blume', 'ballon', 'becher', 'brille'],
    p: ['puppe', 'papa', 'pilz', 'pizza', 'pinguin'], t: ['tuer', 'teddy', 'tasse', 'tasche', 'tisch', 'tomate', 'topf', 'tanne', 'teller', 'tiger', 'telefon', 'tonne'],
    k: ['kuh', 'katze', 'keks', 'kuchen', 'kopf', 'kanne', 'kaese', 'koffer', 'kamm', 'kerze', 'kirsche', 'koch'], n: ['nase', 'nudel', 'nuss', 'nest'],
    l: ['loeffel', 'lampe', 'loewe', 'licht', 'lolli', 'leiter'], f: ['fisch', 'frosch', 'fuss', 'feder', 'fahne', 'fee', 'fenster', 'flasche', 'vogel'],
    s: ['sonne', 'socke', 'saft', 'seife', 'sofa', 'salat'], sch: ['schaf', 'schiff', 'schuh', 'schwein', 'schere', 'schlange', 'schnecke', 'schal', 'schaukel', 'schneemann', 'schirm'],
    h: ['hase', 'hahn', 'hose', 'haus', 'herz'], r: ['rakete', 'rad', 'rose', 'ring', 'roller']};
  for (const k of Object.keys(X.ANLAUT)) X.ANLAUT[k] = ok(X.ANLAUT[k]);
  /* похожие звуки не ставим рядом как «неправильные» (b/p, t/k/d, s/sch, f/w, m/n) — различать их учимся отдельно */
  const NEAR = {m: 'n', n: 'm', b: 'p', p: 'b', t: 'k', k: 't', s: 'sch', sch: 's', f: 'h', h: 'f', l: 'r', r: 'l'};
  X.anlaut = async (code, right, wrongs) => {
    const order = SA.shuffle([right, ...wrongs]);
    const b = X.board(), cards = X.row(b, order.map(pic));
    if (order.length > 2) cards.forEach(c => { c.style.flexBasis = '28%'; });
    X.help(2, ['t2_anlaut_intro']);
    if (X.once('anlaut')){ T.body(2, 'point'); await say('t2_anlaut_intro'); }
    T.body(2, 'listen');
    const cue = async () => { await say('t2_anlaut_' + code); for (let i = 0; i < order.length; i++){ await glowSay(cards[i], 't2_w_' + order[i]); await sleep(150); } };
    const first = await X.answer(cards, order.indexOf(right), {cue, prompts: [null, 't2_anlaut2', 't2_ru_anlaut']}, {block: 'listen', id: `anlaut:${code}:${right}`});
    if (first !== null){ T.body(2, 'point'); await say('t2_w_' + right); }
  };
  /* сам собирает раунд: слово на звук + n «других» (обычно 1, сложнее 2) */
  X.anlautRandom = (code, o = {}) => {
    const right = SA.pick(X.ANLAUT[code]);
    const others = SA.shuffle(Object.keys(X.ANLAUT).filter(c => c !== code && c !== NEAR[code]).flatMap(c => X.ANLAUT[c]));
    return X.anlaut(code, right, others.slice(0, o.level > 0 ? 2 : 1));
  };

  /* ---------- 4. Предлоги: Wo ist der Ball? ---------- */
  const box = (dx = 0, w = 130) => { const x = 100 + dx - w/2; return `<ellipse cx="${100 + dx}" cy="182" rx="${w/2 + 8}" ry="8" fill="#000" opacity=".1"/>` +
    `<rect x="${x}" y="84" width="${w}" height="96" rx="7" fill="#d9a05b" ${S}/><path d="M${x} 116 h${w} M${x} 148 h${w}" stroke="#a8774b" stroke-width="4"/>`; };
  const lid = (dx = 0, w = 130) => `<rect x="${100 + dx - w/2 - 7}" y="72" width="${w + 14}" height="20" rx="7" fill="#c98a45" ${S}/>`;
  const table = (dx = 0, half = 82) => `<ellipse cx="${100 + dx}" cy="184" rx="${half - 4}" ry="7" fill="#000" opacity=".1"/><path d="M${100 + dx - half + 18} 84 v96 M${100 + dx + half - 18} 84 v96" stroke="#a8774b" stroke-width="13" stroke-linecap="round"/>` +
    `<rect x="${100 + dx - half}" y="68" width="${half*2}" height="20" rx="8" fill="#d9a05b" ${S}/>`;
  const ball = (x, y, s = 74) => nest(SA.pic('ball'), x, y, s);
  /* сценки: [предлог](мебель); мебель: k — ящик (Kiste), t — стол (Tisch) */
  const SCENE = {
    auf: f => f === 't' ? svg(table() + ball(64, 9, 72)) : svg(box() + lid() + ball(63, 12)),
    unter: () => svg(ball(64, 106, 72) + table()),
    in: () => svg(`<path d="M35 86 h130 l-12 -20 h-106 z" fill="#6b4a2b" ${S}/>` + ball(63, 30) + box()),
    neben: f => f === 't' ? svg(table(-36, 60) + ball(126, 110, 70)) : svg(box(-32, 100) + lid(-32, 100) + ball(124, 108, 72)),
    hinter: () => svg(ball(110, 20) + box() + lid()),
    vor: () => svg(box() + lid() + `<ellipse cx="100" cy="192" rx="30" ry="5" fill="#000" opacity=".15"/>` + ball(60, 112, 80))
  };
  X.WO = Object.keys(SCENE);
  X.woScene = (prep, f = 'k') => SCENE[prep](f);
  X.wo = async (prep, o = {}) => {
    const f = prep === 'unter' ? 't' : 'k';
    const pool = f === 't' ? ['auf', 'neben'] : ['auf', 'in', 'neben', 'hinter', 'vor'].filter(p => p !== prep && !(prep === 'hinter' && p === 'auf') && !(prep === 'auf' && p === 'hinter'));
    const order = SA.shuffle([prep, ...SA.shuffle(pool).slice(0, o.level > 0 || f === 't' ? 2 : 1)]);
    const b = X.board(), cards = X.row(b, order.map(p => SCENE[p](f)));
    cards.forEach(c => { c.style.padding = '2%'; if (order.length > 2) c.style.flexBasis = '29%'; });
    X.help(2, ['t2_wo_intro']);
    if (X.once('wo')){ T.body(2, 'point'); await say('t2_wo_intro'); }
    T.body(2, 'listen');
    const first = await X.answer(cards, order.indexOf(prep), {cue: () => say('t2_wo_' + prep), prompts: [null, 't2_wo2_' + prep, 't2_ru_wo_' + prep]}, {block: 'listen', id: 'wo:' + prep});
    if (first !== null){ T.body(2, 'point'); await say('t2_won_' + prep); }
  };

  /* ---------- 5. Счёт 1–5 ---------- */
  X.ZAHL_W = ['apfel', 'ball', 'stern'];
  X.zahl = async (n, word = 'apfel') => {
    const others = SA.shuffle([1, 2, 3, 4, 5].filter(k => k !== n)).slice(0, 2);
    const order = SA.shuffle([n, ...others]);
    const b = X.board(), cards = X.row(b, order.map(k => many(word, k)));
    cards.forEach(c => { c.style.padding = '2.5%'; c.style.flexBasis = '29%'; });
    X.help(2, ['t2_zahl_intro']);
    if (X.once('zahl')){ T.body(2, 'point'); await say('t2_zahl_intro'); }
    T.body(2, 'listen');
    const q = `t2_zahl_${word}_${n}`;
    await X.answer(cards, order.indexOf(n), {cue: () => say(q), prompts: [null, 't2_zahl2', 't2_ru_zahl_' + n]}, {block: 'listen', id: `zahl:${word}:${n}`});
  };

  /* ---------- 6. Цвета ---------- */
  const FARBEN = X.FARBEN = {rot: '#f04a4a', blau: '#3f8cf0', gelb: '#ffd633', gruen: '#4cc35e', lila: '#9a5ae0', orange: '#ff9326', rosa: '#ff9ecb'};
  const NEARC = {rot: ['orange', 'rosa'], orange: ['rot', 'gelb'], rosa: ['rot', 'lila'], lila: ['rosa', 'blau'], gelb: ['orange'], blau: ['lila'], gruen: []};
  const balloon = col => svg(`<path d="M100 150 q-8 24 6 44" fill="none" ${S} stroke-width="4"/><ellipse cx="100" cy="82" rx="58" ry="68" fill="${col}" ${S}/><ellipse cx="78" cy="56" rx="10" ry="18" fill="#fff" opacity=".5"/><path d="M92 148 h16 l-8 10 z" fill="${col}" ${S} stroke-width="4"/>`);
  X.farbe = async (color, o = {}) => {
    const n = o.level > 0 ? 3 : 2;
    const others = SA.shuffle(Object.keys(FARBEN).filter(c => c !== color && !NEARC[color].includes(c))).slice(0, n);
    const order = SA.shuffle([color, ...others]);
    const b = X.board(), cards = X.row(b, order.map(c => balloon(FARBEN[c])));
    cards.forEach(c => { c.style.padding = '3%'; c.style.flexBasis = order.length > 3 ? '22%' : '28%'; c.style.maxWidth = order.length > 3 ? '22%' : '28%'; });
    X.help(2, ['t2_farbe_intro']);
    if (X.once('farbe')){ T.body(2, 'point'); await say('t2_farbe_intro'); }
    T.body(2, 'listen');
    await X.answer(cards, order.indexOf(color), {cue: () => say('t2_farbe_' + color), prompts: [null, 't2_farbe2_' + color, 't2_ru_farbe_' + color]}, {block: 'listen', id: 'farbe:' + color});
  };

  /* ---------- 7. Was passt nicht? ---------- */
  X.GRUPPEN = {tiere: ['kuh', 'katze', 'maus', 'schaf', 'schwein', 'frosch', 'fisch', 'gans', 'vogel', 'loewe', 'esel', 'zebra', 'wal', 'hase', 'hahn', 'affe', 'igel', 'ente', 'biene', 'pferd', 'elefant', 'tiger', 'pinguin', 'schnecke'],
    essen: ['banane', 'keks', 'kuchen', 'gurke', 'tomate', 'nudel', 'apfel', 'birne', 'moehre', 'brot', 'pizza', 'eis', 'kaese', 'wurst', 'nuss', 'kirsche', 'salat', 'zitrone', 'pfirsich', 'broetchen'],
    kleidung: ['schuh', 'socke', 'hose', 'schal', 'muetze', 'jacke'], sachen: ['auto', 'bus', 'zug', 'schiff', 'rakete', 'rad', 'roller', 'bagger']};
  for (const k of Object.keys(X.GRUPPEN)) X.GRUPPEN[k] = ok(X.GRUPPEN[k]).filter(w => SA.hasPic(w) || !SA.WORDS);
  /* words3 — три слова одной группы, odd — лишнее; group (необяз.) — имя группы для итоговой фразы «Das sind alles Tiere.» */
  X.passtNicht = async (words3, odd, group) => {
    const order = SA.shuffle([...words3, odd]);
    const b = X.board(), cards = X.row(b, order.map(pic));
    cards[0].parentElement.classList.add('g4');
    X.help(2, ['t2_passt_intro']);
    T.body(2, 'point');
    const first1 = X.once('passt');
    T.body(2, first1 ? 'point' : 'listen');
    const first = await X.answer(cards, order.indexOf(odd), {prompts: [first1 ? 't2_passt_intro' : null, 't2_passt2', 't2_ru_passt']}, {block: 'listen', id: `passt:${group || 'x'}:${odd}`});
    if (first !== null && group && has('t2_passt_' + group)){
      T.body(2, 'point'); cards.forEach((c, i) => c.classList.toggle('dim', order[i] === odd)); await say('t2_passt_' + group);
    }
  };
  X.passtRandom = () => {
    const gs = Object.keys(X.GRUPPEN).filter(g => X.GRUPPEN[g].length >= 3), g = SA.pick(gs), og = SA.pick(gs.filter(k => k !== g));
    return X.passtNicht(SA.shuffle(X.GRUPPEN[g]).slice(0, 3), SA.pick(X.GRUPPEN[og]), g);
  };

  /* ---------- 8. Глаголы: Wer schläft? ---------- */
  X.VERBEN = ['schlafen', 'essen', 'trinken', 'lachen', 'weinen', 'springen', 'laufen', 'winken', 'malen', 'singen'];
  const NEARV = {lachen: ['singen'], singen: ['lachen'], springen: ['laufen'], laufen: ['springen'], essen: ['trinken'], trinken: ['essen']};
  /* right, wrongs — имена действий без приставки (картинки v_<имя>) */
  X.verb = async (right, wrongs) => {
    const order = SA.shuffle([right, ...wrongs]);
    const b = X.board(), cards = X.row(b, order.map(v => SA.pic('v_' + v)));
    cards.forEach(c => { c.style.padding = '3%'; if (order.length > 2) c.style.flexBasis = '29%'; });
    X.help(2, ['t2_verb_intro']);
    if (X.once('verb')){ T.body(2, 'point'); await say('t2_verb_intro'); }
    T.body(2, 'listen');
    const first = await X.answer(cards, order.indexOf(right), {cue: () => say('t2_verb_' + right), prompts: [null, 't2_verb2_' + right, 't2_ru_verb_' + right]}, {block: 'listen', id: 'verb:' + right});
    if (first !== null){ T.body(2, 'point'); await say('t2_verbn_' + right); }
  };
  X.verbRandom = (o = {}) => {
    const right = SA.pick(X.VERBEN);
    return X.verb(right, SA.shuffle(X.VERBEN.filter(v => v !== right && !(NEARV[right] || []).includes(v))).slice(0, o.level > 0 ? 2 : 1));
  };

  /* ---------- 8а. Кто как говорит: Wer macht Wau, wau? (19.12) ----------
     Mira говорит звук животного по-немецки, Эмили находит животное; русская подсказка — русским звукоподражанием
     («гав-гав»), которое она знает; после ответа — образец фразы с артиклем («Der Hund macht Wau, wau!»). */
  const TIERE = ['hund', 'katze', 'kuh', 'schaf', 'frosch', 'hahn', 'esel', 'schwein', 'vogel', 'biene', 'gans'];
  Object.defineProperty(X, 'TIERE', {get: () => TIERE.filter(w => SA.hasPic(w))});     /* в момент задания: картинки pics3/pics4 подключаются позже этого файла */
  X.tierlaut = async (right, wrongs) => {
    const order = SA.shuffle([right, ...wrongs]);
    const b = X.board(), cards = X.row(b, order.map(w => SA.pic(w)));
    if (order.length > 2) cards.forEach(c => { c.style.flexBasis = '29%'; });
    X.help(2, ['t2_tier_intro']);
    if (X.once('tierlaut')){ T.body(2, 'point'); await say('t2_tier_intro'); }
    T.body(2, 'listen');
    const first = await X.answer(cards, order.indexOf(right), {cue: () => say('t2_tier_' + right), prompts: [null, 't2_tier2_' + right, 't2_ru_tier_' + right]}, {block: 'listen', id: 'tier:' + right});
    if (first !== null){ T.body(2, 'point'); await say('t2_tiern_' + right); }
  };
  let lastTier = null;
  X.tierRandom = (o = {}) => {
    const right = lastTier = SA.pick(X.TIERE.filter(w => w !== lastTier));      /* не то же животное, что в прошлом раунде */
    return X.tierlaut(right, SA.shuffle(X.TIERE.filter(w => w !== right)).slice(0, o.level > 0 ? 2 : 1));
  };

  /* ---------- 8б. Groß oder klein? (19.12) — одна и та же картинка большая и маленькая; «Wo ist der kleine Ball?» ---------- */
  const GROSS = ['ball', 'hund', 'katze', 'haus', 'auto', 'baum', 'apfel', 'fisch', 'teddy', 'maus', 'elefant', 'stern'];
  Object.defineProperty(X, 'GROSS', {get: () => GROSS.filter(w => inW(w) && (SA.hasPic(w) || w === 'stern'))});
  let lastGross = null;
  X.grossRandom = () => { const w = lastGross = SA.pick(X.GROSS.filter(x => x !== lastGross)); return X.gross(w); };
  X.gross = async (word, big = Math.random() < 0.5) => {
    const order = SA.shuffle([true, false]);                     /* true — большая картинка */
    const b = X.board(), cards = X.row(b, order.map(() => pic(word)));
    cards.forEach((c, i) => { const p = c.firstElementChild; if (p && !order[i]){ p.style.transform = 'scale(.5)'; p.style.transformOrigin = '50% 70%'; } });
    X.help(2, ['t2_gross_intro']);
    if (X.once('gross')){ T.body(2, 'point'); await say('t2_gross_intro'); }
    T.body(2, 'listen');
    const k = big ? 'gross' : 'klein';
    await X.answer(cards, order.indexOf(big), {cue: () => say(`t2_${k}_${word}`), prompts: [null, `t2_${k}2`, `t2_ru_${k}`]}, {block: 'listen', id: `${k}:${word}`});
  };

  /* ---------- 8в. Части тела: Wo ist die Nase? (19.12) ----------
     Эмили нажимает на место на рисунке. Лицо (волосы, глаза, уши, нос, рот) — крупным лицом во весь экран, чтобы
     маленький палец попадал; тело (живот, ладошки, ноги, ступни) — фигуркой целиком. Над каждой частью — прозрачная
     область нажатия побольше (.hit), она же подсвечивается (жёлтым — подсказка, зелёным — верно). */
  const SK = '#ffd9c2', INK2 = '#4a3550', ST = `stroke="${INK2}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const g = (part, art, hit) => `<g class="bp" data-part="${part}">${art}${hit.replace(/<(\w+)/g, '<$1 class="hit"')}</g>`;
  const FACE = () => `<svg viewBox="0 0 260 270" style="width:100%;height:100%">
    ${g('ohr', `<ellipse cx="42" cy="146" rx="20" ry="30" fill="${SK}" ${ST}/><ellipse cx="218" cy="146" rx="20" ry="30" fill="${SK}" ${ST}/>`,
        `<ellipse cx="38" cy="146" rx="32" ry="44"/><ellipse cx="222" cy="146" rx="32" ry="44"/>`)}
    <circle cx="130" cy="146" r="92" fill="${SK}" ${ST}/><circle cx="82" cy="180" r="13" fill="#ffb3c7"/><circle cx="178" cy="180" r="13" fill="#ffb3c7"/>
    ${g('haare', `<path d="M38 140 q-6 -112 92 -112 q98 0 92 112 q-22 -62 -92 -66 q-70 4 -92 66 z" fill="#8a5a3b" ${ST}/>`, `<path d="M30 140 q-8 -122 100 -122 q108 0 100 122 q-22 -56 -100 -60 q-78 4 -100 60 z"/>`)}
    ${g('auge', `<ellipse cx="96" cy="136" rx="17" ry="14" fill="#fff" ${ST}/><circle cx="98" cy="137" r="7" fill="${INK2}"/><ellipse cx="164" cy="136" rx="17" ry="14" fill="#fff" ${ST}/><circle cx="166" cy="137" r="7" fill="${INK2}"/>`,
        `<circle cx="96" cy="134" r="27"/><circle cx="164" cy="134" r="27"/>`)}
    ${g('nase', `<path d="M130 148 q-12 24 -2 28 q8 3 14 -3" fill="none" ${ST}/>`, `<ellipse cx="130" cy="165" rx="20" ry="22"/>`)}
    ${g('mund', `<path d="M98 198 q32 32 64 0 q-32 9 -64 0 z" fill="#e86a6a" ${ST}/>`, `<ellipse cx="130" cy="206" rx="42" ry="22"/>`)}
  </svg>`;
  const BODY = () => `<svg viewBox="0 0 220 330" style="width:100%;height:100%">
    <path d="M76 104 L36 168 M144 104 L184 168" stroke="#5aa9ff" stroke-width="22" stroke-linecap="round" fill="none"/>
    ${g('bein', `<rect x="78" y="186" width="28" height="92" rx="10" fill="#4a5a8a" ${ST}/><rect x="114" y="186" width="28" height="92" rx="10" fill="#4a5a8a" ${ST}/>`,
        `<rect x="70" y="190" width="40" height="84"/><rect x="110" y="190" width="40" height="84"/>`)}
    ${g('bauch', `<rect x="68" y="90" width="84" height="108" rx="26" fill="#5aa9ff" ${ST}/><circle cx="110" cy="160" r="4" fill="${INK2}"/>`, `<rect x="62" y="96" width="96" height="96" rx="26"/>`)}
    <circle cx="110" cy="52" r="36" fill="${SK}" ${ST}/><path d="M74 50 q0 -42 36 -42 q36 0 36 42 q-10 -22 -36 -24 q-26 2 -36 24 z" fill="#8a5a3b" ${ST}/>
    <circle cx="98" cy="54" r="4" fill="${INK2}"/><circle cx="122" cy="54" r="4" fill="${INK2}"/><path d="M100 68 q10 9 20 0" fill="none" ${ST}/>
    ${g('hand', `<circle cx="32" cy="176" r="15" fill="${SK}" ${ST}/><circle cx="188" cy="176" r="15" fill="${SK}" ${ST}/>`, `<circle cx="30" cy="178" r="30"/><circle cx="190" cy="178" r="30"/>`)}
    ${g('fuss', `<ellipse cx="86" cy="292" rx="26" ry="14" fill="#ff7a59" ${ST}/><ellipse cx="134" cy="292" rx="26" ry="14" fill="#ff7a59" ${ST}/>`,
        `<ellipse cx="84" cy="294" rx="34" ry="24"/><ellipse cx="136" cy="294" rx="34" ry="24"/>`)}
  </svg>`;
  X.KOERPER = {haare: 'face', auge: 'face', ohr: 'face', nase: 'face', mund: 'face', bauch: 'body', hand: 'body', bein: 'body', fuss: 'body'};
  X.koerper = async (part) => {
    const face = X.KOERPER[part] === 'face', b = X.board();
    const box = SA.el('div', 'kp-box pop', face ? FACE() : BODY()); b.appendChild(box);
    const parts = [...box.querySelectorAll('.bp')], right = parts.findIndex(p => p.dataset.part === part);
    X.help(2, ['t2_kp_intro']);
    if (X.once('koerper')){ T.body(2, 'point'); await say('t2_kp_intro'); }
    T.body(2, 'listen');
    const first = await X.answer(parts, right, {cue: () => say('t2_kp_' + part), prompts: [null, 't2_kp2_' + part, 't2_ru_kp_' + part]}, {block: 'listen', id: 'koerper:' + part});
    if (first !== null){ T.body(2, 'point'); await say('t2_kpn_' + part); }
  };
  let lastKp = null;
  X.koerperRandom = () => { const p = lastKp = SA.pick(Object.keys(X.KOERPER).filter(x => x !== lastKp)); return X.koerper(p); };

  /* ---------- 9. Один или много ---------- */
  X.MEHRZAHL = ['hase', 'ball', 'apfel', 'blume', 'fisch', 'katze', 'schuh', 'stern', 'auto', 'ente', 'kerze', 'banane', 'maus', 'keks'].filter(inW);
  /* viele: true — «Viele Hasen!», false — «Ein Hase.»; не задано — случайно */
  X.mehrzahl = async (word, viele = Math.random() < 0.5) => {
    const order = SA.shuffle([false, true]);
    const b = X.board(), cards = X.row(b, order.map(v => v ? many(word, SA.pick([4, 5])) : pic(word)));
    cards.forEach((c, i) => { if (order[i]) c.style.padding = '2.5%'; });
    X.help(2, ['t2_mz_intro']);
    if (X.once('mz')){ T.body(2, 'point'); await say('t2_mz_intro'); }
    /* слово новое? — сначала показать оба варианта */
    if (X.once('mz_' + word)) for (const v of [false, true]){ await glowSay(cards[order.indexOf(v)], v ? 't2_pl_' + word : 't2_ein_' + word); await sleep(150); }
    T.body(2, 'listen');
    await X.answer(cards, order.indexOf(viele), {cue: () => say(viele ? 't2_pl_' + word : 't2_ein_' + word), prompts: [null, 't2_mz2', 't2_ru_mz']}, {block: 'listen', id: `mz:${word}:${viele ? 'viele' : 'ein'}`});
  };

  /* ---------- 10. Was fehlt? (Zoey, говорение + память) ---------- */
  X.wasFehlt = async (words3) => {
    X.earOff && X.earOff();
    const b = X.board(), cards = X.row(b, words3.map(pic));
    cards.forEach(c => { c.style.flexBasis = '29%'; });
    X.help(3, ['t3_fehlt_intro']);
    T.body(3, 'point');
    if (X.once('fehlt')) await say('t3_fehlt_intro');
    for (let i = 0; i < words3.length; i++){ await glowSay(cards[i], 't3_w_' + words3[i]); await sleep(150); }
    /* «Augen zu!» — занавес со звёздами, одна картинка прячется */
    const k = Math.floor(Math.random()*words3.length), w = words3[k];
    const veil = SA.el('div', 'lgveil', '<i>★</i><i>★</i><i>★</i><i>★</i><i>★</i>'); b.appendChild(veil);
    T.body(3, 'explain'); A.sfx.whoosh && A.sfx.whoosh();
    await say('t3_fehlt_augen');
    const hidden = cards[k].innerHTML; cards[k].innerHTML = '<div class="lgq">?</div>'; cards[k].classList.add('lghole');
    await sleep(500);
    veil.classList.add('off'); await sleep(450); veil.remove();
    T.body(3, 'listen');
    await say('t3_fehlt_frage');
    let r = await M.listen({words: 1, noVoiceMs: 6000});
    if (!r.ok && !r.nomic){ await say('t3_fehlt_frage2'); T.body(3, 'listen'); r = await M.listen({words: 1, noVoiceMs: 5000}); }
    /* в любом случае картинка возвращается, и слово повторяем по образцу */
    cards[k].innerHTML = hidden; cards[k].classList.remove('lghole', 'pop'); void cards[k].offsetWidth; cards[k].classList.add('pop', 'glow');
    A.sfx.sparkle(); T.body(3, 'praise');
    await say('t3_fehlt_da');
    cards.forEach((c, i) => c.classList.toggle('dim', i !== k)); cards[k].classList.remove('glow');
    await X.repeatItem({id: 'fehlt:' + w, model: 't3_w_' + w, vis: (X.WVIS || {})[w] || (SA.WORDS && SA.WORDS[w] && SA.WORDS[w].vis) || 'talk_open', showPic: b});
  };
})();
