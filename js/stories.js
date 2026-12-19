/* ИСТОРИИ С MIRA — понимание немецкой речи на слух (у Эмили немецкий слабый: слушать короткий связный рассказ с картинкой —
   прямая польза для словаря и понимания). X.story(id, o):
   16 историй (8 от 18.12, 8 от 19.12, в т.ч. рождественская). 4 сцены-«страницы» (картинка собрана из готовых SA.pic на нарисованном фоне, простая анимация), Mira читает 1–2 коротких предложения;
   потом 2 вопроса на понимание — ответ нажатием на картинку (объективно, как всё «слушаем»). На втором прохождении (o.level > 0) —
   другие 2 вопроса. Быстрый режим — история целиком и 1 вопрос. Нажатие по сцене чтение НЕ пропускает.
   В каждой истории — слова на звук программы (поле snd), чтобы историю можно было подобрать под урок: X.storyFor(код).
   Реплики: t2_st_<id>_1..4 (сцены), t2_st_<id>_q1..q4 (вопросы), …_q1b (вторая формулировка), t2_ru_st_<id>_q1 (русская подсказка). */
(function(){
  const X = SA.X, A = SA.A, T = SA.T, P = SA.P;
  const say = (k, o) => A.say(k, o), sleep = SA.sleep;

  /* фон страницы: небо/стена + земля/пол + мелочи (кодом) */
  const stars = [[8, 12], [22, 30], [36, 8], [52, 22], [66, 10], [80, 28], [92, 12], [14, 46], [60, 40], [88, 48], [44, 52], [30, 18]]
    .map(([x, y], i) => `<i class="st-star" style="left:${x}%;top:${y}%;animation-delay:${(i % 5)*0.3}s"></i>`).join('');
  const BG = {
    wiese: `<div class="st-sky"></div><div class="st-hill"></div><div class="st-ground" style="background:#8fd67a;border-color:#4a8f3e"></div>`,
    zimmer: `<div class="st-sky" style="background:#ffe9c9"></div><div class="st-window"><i></i></div><div class="st-ground" style="height:24%;background:#c9945a;border-color:#8a5a3b"></div>`,
    winter: `<div class="st-sky" style="background:linear-gradient(#bcd7f2,#eef6ff)"></div><div class="st-hill" style="background:#f4f8ff"></div><div class="st-ground" style="background:#fbfdff;border-color:#c9d6e6"></div>`,
    winternacht: `<div class="st-sky" style="background:linear-gradient(#232a5c,#4a4f96)"></div>${stars}<div class="st-ground" style="background:#eef3fb;border-color:#b9c6da"></div>`,
    abend: `<div class="st-sky" style="background:#c7b8e6"></div><div class="st-window" style="background:linear-gradient(#232a5c,#4a4f96)"><i></i></div><div class="st-ground" style="height:24%;background:#9c7a5a;border-color:#6b4f3a"></div>`,
    nacht: `<div class="st-sky" style="background:linear-gradient(#232a5c,#4a4f96)"></div>${stars}<div class="st-ground" style="background:#3f7a52;border-color:#27523a"></div>`,
    all: `<div class="st-sky" style="background:linear-gradient(#171a44,#3a2f7a)"></div>${stars}`,
    mond: `<div class="st-sky" style="background:linear-gradient(#171a44,#3a2f7a)"></div>${stars}<div class="st-ground" style="height:34%;background:#e9e3c8;border-color:#b8b08e;border-radius:60% 60% 0 0/40% 40% 0 0"></div>`,
    ufer: `<div class="st-sky"></div><div class="st-ground st-water" style="height:34%"></div><div class="st-bank"></div>`,
    strasse: `<div class="st-sky"></div><div class="st-hill"></div><div class="st-ground" style="height:26%;background:#9aa0ad;border-color:#6b7080"></div><div class="st-line"></div>`
  };

  /* предмет сцены: {p: картинка, x: слева %, y: снизу %, w: ширина %, a: появление (l, r, t, b, p), d: задержка мс,
     hop: подпрыгивает, bob: покачивается, up: улетает вверх (ракета, через 2,4 с), go: уплывает вправо (через 5,5 с — все такие предметы вместе), flip: зеркально, arg: аргумент SA.pic, z} */
  const I = (p, x, y, w, o = {}) => Object.assign({p, x, y, w}, o);
  const ENTER = {l: 'translateX(-160%)', r: 'translateX(160%)', t: 'translateY(-220%)', b: 'translateY(160%)', p: 'scale(.1)'};
  function build(host, sc){
    host.innerHTML = BG[sc.bg] || BG.wiese;
    if (sc.snow){ const r = SA.el('div', 'st-rain st-snow', '<i></i>'.repeat(18)); [...r.children].forEach((d, i) => { d.style.left = (2 + i*5.5) + '%'; d.style.animationDelay = (-(i*0.61 % 4)) + 's'; }); host.appendChild(r); }
    if (sc.rain){ const r = SA.el('div', 'st-rain', '<i></i>'.repeat(14)); [...r.children].forEach((d, i) => { d.style.left = (4 + i*7) + '%'; d.style.animationDelay = (i*0.37 % 1) + 's'; }); host.appendChild(r); }
    for (const it of sc.it){
      const d = SA.el('div', 'st-it', `<div class="st-in${it.bob ? ' st-bob' : ''}"${it.flip ? ' style="transform:scaleX(-1)"' : ''}>${SA.pic(it.p, it.arg)}</div>`);
      d.style.cssText = `left:${it.x}%;bottom:${it.y}%;width:${it.w}%;z-index:${it.z || 2}`;
      host.appendChild(d);
      const sp = SA.SPEED, dl = (it.d || 0)/sp;
      if (it.a){
        d.animate([{transform: ENTER[it.a], opacity: it.a === 'p' ? 0 : 1}, {transform: 'none', opacity: 1}], {duration: (it.a === 'p' ? 450 : 1100)/sp, delay: dl, easing: it.a === 'p' ? 'cubic-bezier(.3,1.6,.5,1)' : 'ease-out', fill: 'backwards'});
        if (it.a === 'p') setTimeout(() => { if (d.isConnected) A.sfx.pop(); }, dl);
      }
      const after = dl + (it.a ? 1100/sp : 0);
      if (it.hop) d.animate([{transform: 'none'}, {transform: 'translateY(-22%)'}, {transform: 'none'}], {duration: 520/sp, delay: after, iterations: it.hop === true ? 4 : it.hop, easing: 'ease-in-out'});
      if (it.up) d.animate([{transform: 'none'}, {transform: 'translateY(-8%)', offset: .15}, {transform: 'translateY(-420%)'}], {duration: 3200/sp, delay: 2400/sp, easing: 'ease-in', fill: 'forwards'});
      if (it.go) d.animate([{transform: 'none'}, {transform: 'translateX(420%)'}], {duration: 5000/sp, delay: 5500/sp, easing: 'ease-in', fill: 'forwards'});
    }
  }

  const Q = (pics, right = 0) => ({pics, right});      /* вопрос: картинки-ответы; right — индекс верной (перед показом перемешиваются) */
  /* ---------- 8 историй ---------- */
  const S = X.STORIES = {
    /* Sch: Schaf, Schuh, Schiff, Schwein */
    schaf: {snd: 'sch', name: 'Овечка и ботинок', sc: [
      {bg: 'wiese', it: [I('sonne', 74, 64, 20, {a: 'p'}), I('baum', 2, 20, 34), I('schaf', 40, 6, 36, {a: 'l', hop: 3})]},
      {bg: 'wiese', it: [I('baum', 2, 20, 34), I('schaf', 16, 6, 36), I('schuh', 62, 6, 24, {a: 'p', d: 900, hop: 2})]},
      {bg: 'ufer', it: [I('schiff', 56, 10, 40, {bob: true}), I('schaf', 4, 8, 34, {a: 'l'}), I('schuh', 30, 10, 15, {a: 'l', z: 3})]},
      {bg: 'ufer', it: [I('schiff', 52, 10, 44, {bob: true}), I('schwein', 50, 26, 20, {a: 'p', d: 500, hop: 3, z: 3}), I('schaf', 4, 8, 34), I('schuh', 38, 14, 15, {hop: 2, z: 3})]}],
      q: [Q(['schuh', 'ball', 'hut']), Q(['schwein', 'katze']), Q(['schiff', 'haus', 'baum']), Q(['schaf', 'hund', 'kuh'])]},
    /* S: Sonne, Maus, Haus, Saft, Eis */
    sonne: {snd: 's', name: 'Мышка и мороженое', sc: [
      {bg: 'wiese', it: [I('sonne', 60, 52, 34, {a: 'p', bob: true}), I('haus', 4, 12, 40)]},
      {bg: 'wiese', it: [I('sonne', 68, 60, 26, {bob: true}), I('haus', 2, 12, 40), I('maus', 30, 4, 30, {a: 'l', d: 600, z: 3})]},
      {bg: 'wiese', it: [I('sonne', 70, 62, 24, {bob: true}), I('maus', 10, 6, 34), I('saft', 48, 6, 22, {a: 'p', d: 500}), I('eis', 72, 6, 24, {a: 'p', d: 1900, hop: 2})]},
      {bg: 'wiese', it: [I('sonne', 58, 50, 36, {bob: true}), I('maus', 22, 6, 36, {hop: 6})]}],
      q: [Q(['eis', 'pizza', 'apfel']), Q(['saft', 'milch']), Q(['maus', 'hund', 'katze']), Q(['sonne', 'mond'])]},
    /* K/G: Kuh, Katze, Kuchen, Keks, Geburtstag */
    kuh: {snd: 'kg', name: 'День рождения коровы', sc: [
      {bg: 'wiese', it: [I('baum', 66, 20, 32), I('kuh', 20, 6, 40, {a: 'p', hop: 3}), I('herz', 54, 50, 14, {a: 'p', d: 900, bob: true})]},
      {bg: 'wiese', it: [I('kuh', 4, 6, 38), I('katze', 62, 6, 28, {a: 'r'}), I('kuchen', 42, 6, 22, {a: 'r', z: 3})]},
      {bg: 'wiese', it: [I('kuh', 2, 6, 34), I('katze', 30, 6, 22), I('kuchen', 50, 4, 16, {z: 3}), I('hund', 72, 6, 26, {a: 'r'}), I('keks', 60, 30, 14, {a: 'r', d: 300, z: 3})]},
      {bg: 'wiese', it: [I('kuh', 2, 6, 34, {hop: 4}), I('katze', 34, 6, 22, {hop: 4, d: 200}), I('hund', 74, 6, 24, {hop: 4, d: 400}), I('kuchen', 54, 4, 18, {z: 3}), I('keks', 44, 30, 12, {z: 3}), I('herz', 40, 62, 16, {a: 'p', d: 600, bob: true})]}],
      q: [Q(['kuh', 'schaf', 'hund']), Q(['kuchen', 'pizza', 'banane']), Q(['hund', 'katze']), Q(['keks', 'gurke', 'apfel'])]},
    /* L: Löwe, Lampe, Löffel, Teller, Nudel */
    loewe: {snd: 'l', name: 'Лев проголодался', sc: [
      {bg: 'zimmer', it: [I('lampe', 60, 20, 30, {a: 'p'}), I('tisch', 6, 4, 46)]},
      {bg: 'zimmer', it: [I('lampe', 74, 20, 24), I('loewe', 2, 8, 40, {a: 'l'}), I('tisch', 40, 2, 40, {z: 2})]},
      {bg: 'zimmer', it: [I('loewe', 2, 8, 40), I('tisch', 46, 2, 50), I('teller', 50, 35, 26, {a: 'p', d: 400, z: 3}), I('nudel', 55, 42, 15, {a: 'p', d: 800, z: 4}), I('loeffel', 78, 37, 15, {a: 'r', d: 2600, hop: 2, z: 4})]},
      {bg: 'zimmer', it: [I('loewe', 2, 8, 42, {hop: 4}), I('tisch', 46, 2, 50), I('teller', 56, 35, 28, {z: 3}), I('star', 64, 66, 14, {a: 'p', d: 700, bob: true})]}],
      q: [Q(['loewe', 'baer', 'katze']), Q(['nudel', 'kuchen', 'apfel']), Q(['loeffel', 'gabel']), Q(['lampe', 'sonne', 'mond'])]},
    /* F/W: Frosch, Fisch, Wal, Wolke, Wasser */
    frosch: {snd: 'fw', name: 'Лягушка и кит', sc: [
      {bg: 'ufer', it: [I('frosch', 6, 10, 32), I('wolke', 56, 60, 36, {a: 'r', d: 1200})]},
      {bg: 'ufer', rain: true, it: [I('wolke', 30, 62, 40), I('frosch', 6, 10, 32, {hop: 5})]},
      {bg: 'ufer', it: [I('frosch', 4, 10, 28), I('fisch', 44, 6, 20, {a: 'b', bob: true}), I('wal', 62, 4, 36, {a: 'r', d: 2200, bob: true})]},
      {bg: 'ufer', it: [I('wal', 44, 4, 44, {bob: true, go: true}), I('frosch', 56, 30, 20, {a: 't', go: true, z: 3})]}],
      q: [Q(['frosch', 'vogel', 'maus']), Q(['wolke', 'sonne', 'rakete']), Q(['wal', 'fisch']), Q(['frosch', 'kuh', 'hund'])]},
    /* R: Rakete, Ring, Bär */
    rakete: {snd: 'r', name: 'Ракета летит на луну', sc: [
      {bg: 'nacht', it: [I('mond', 70, 62, 22, {bob: true}), I('rakete', 46, 6, 40, {arg: 1}), I('baer', 8, 6, 34, {a: 'l', hop: 2})]},
      {bg: 'nacht', it: [I('mond', 70, 62, 22, {bob: true}), I('rakete', 30, 6, 42, {arg: 1, up: true})]},
      {bg: 'mond', it: [I('rakete', 56, 22, 38, {arg: 1, a: 't'}), I('baer', 12, 18, 34, {a: 'p', d: 2400, hop: 2})]},
      {bg: 'mond', it: [I('rakete', 62, 22, 34, {arg: 1}), I('baer', 6, 18, 36), I('ring', 42, 20, 20, {a: 'p', d: 900, hop: 3}), I('star', 48, 56, 12, {a: 'p', d: 1500, bob: true})]}],
      q: [Q(['baer', 'hund', 'katze']), Q(['mond', 'sonne', 'haus']), Q(['ring', 'ball', 'schuh']), Q(['rakete', 'bus', 'auto'])]},
    /* M: Maus, Mama, Mond, Milch */
    mama: {snd: 'm', name: 'Мышонок ищет маму', sc: [
      {bg: 'nacht', it: [I('mond', 66, 56, 28, {a: 'p', bob: true}), I('haus', 4, 12, 40)]},
      {bg: 'nacht', it: [I('mond', 72, 62, 22, {bob: true}), I('maus', 34, 6, 24, {a: 'l', hop: 3})]},
      {bg: 'nacht', it: [I('mond', 72, 62, 22, {bob: true}), I('kuh', 50, 6, 42), I('maus', 14, 6, 22, {a: 'l'})]},
      {bg: 'nacht', it: [I('haus', 60, 12, 38), I('maus', 6, 6, 20), I('maus', 30, 6, 34, {a: 'r', flip: true}), I('milch', 22, 6, 14, {a: 'p', d: 1500, z: 3}), I('herz', 26, 50, 14, {a: 'p', d: 2400, bob: true})]}],
      q: [Q(['maus', 'katze', 'hund']), Q(['kuh', 'schaf', 'esel']), Q(['milch', 'saft', 'kuchen']), Q(['mond', 'sonne'])]},
    /* T/D: Teddy, Tasche, Tür, Tisch */
    teddy: {snd: 'td', name: 'Мишка Тедди едет к бабушке', sc: [
      {bg: 'zimmer', it: [I('teddy', 14, 6, 38, {hop: 2}), I('tasche', 58, 6, 28, {a: 'p', d: 600})]},
      {bg: 'strasse', it: [I('bus', 18, 4, 60, {a: 'l'}), I('teddy', 40, 40, 13, {a: 'l', z: 3})]},
      {bg: 'wiese', it: [I('haus', 40, 10, 54), I('teddy', 6, 6, 30, {a: 'l', hop: 3}), I('tasche', 30, 6, 14, {a: 'l', z: 3})]},
      {bg: 'zimmer', it: [I('tuer', 0, 16, 26), I('oma', 20, 6, 30, {a: 'p'}), I('tisch', 50, 2, 46), I('kuchen', 62, 36, 20, {a: 'p', d: 1800, hop: 2, z: 3}), I('teddy', 36, 4, 22, {a: 'l', d: 600, z: 3})]}],
      q: [Q(['oma', 'papa', 'mama']), Q(['bus', 'zug', 'auto']), Q(['tasche', 'ball', 'lampe']), Q(['kuchen', 'pizza', 'eis'])]},
    /* ---------- 19.12: ещё 7 историй — для Z и Ch (их не было) и вторые для Sch, S, L, K/G, плюс B/P для общих уроков ---------- */
    /* Z: Zug, Zoo, Zebra, Katze, Pizza */
    zug: {snd: 'z', name: 'Поезд едет в зоопарк', sc: [
      {bg: 'strasse', it: [I('sonne', 76, 62, 18, {a: 'p'}), I('zug', 20, 4, 60, {a: 'l'})]},
      {bg: 'wiese', it: [I('baum', 70, 20, 30), I('zebra', 30, 6, 40, {a: 'r', hop: 2})]},
      {bg: 'strasse', it: [I('zug', 6, 4, 62), I('zebra', 14, 34, 24, {a: 't', z: 3}), I('katze', 44, 34, 18, {a: 'p', d: 600, z: 3}), I('pizza', 64, 60, 16, {a: 'p', d: 1800, bob: true, z: 3})]},
      {bg: 'wiese', it: [I('zebra', 4, 6, 40), I('katze', 50, 6, 26, {hop: 3}), I('pizza', 46, 40, 16, {a: 'p', d: 400, z: 3}), I('herz', 30, 62, 14, {a: 'p', d: 1600, bob: true})]}],
      q: [Q(['zebra', 'pferd', 'kuh']), Q(['pizza', 'kuchen', 'eis']), Q(['zug', 'bus', 'auto']), Q(['katze', 'hund', 'maus'])]},
    /* Ch (ich-Laut): ich, Milch, Becher, möchte, Licht, dich */
    licht: {snd: 'ch', name: 'Спокойной ночи, Тедди', sc: [
      {bg: 'zimmer', it: [I('kind', 10, 6, 32, {a: 'l'}), I('tisch', 50, 2, 44), I('becher', 62, 36, 14, {a: 'p', d: 700, z: 3}), I('milch', 76, 36, 13, {a: 'p', d: 1300, z: 3})]},
      {bg: 'zimmer', it: [I('kind', 6, 6, 30), I('teddy', 56, 6, 30, {a: 'r', hop: 3}), I('becher', 40, 6, 14, {z: 3})]},
      {bg: 'abend', it: [I('bett', 36, 4, 56), I('kind', 6, 6, 28), I('licht', 74, 52, 14, {a: 'p', d: 400}), I('teddy', 54, 22, 18, {z: 3})]},
      {bg: 'abend', it: [I('bett', 22, 4, 62), I('kind', 32, 22, 22, {z: 3}), I('teddy', 54, 22, 20, {z: 3}), I('herz', 46, 58, 12, {a: 'p', d: 1500, bob: true})]}],
      q: [Q(['milch', 'saft', 'apfel']), Q(['teddy', 'katze', 'hund']), Q(['licht', 'ball', 'apfel']), Q(['bett', 'sofa', 'tisch'])]},
    /* Sch: Schnecke, Schaukel, Schaf, schubst, schön */
    schnecke: {snd: 'sch', name: 'Улитка и качели', sc: [
      {bg: 'wiese', it: [I('sonne', 74, 62, 18, {a: 'p'}), I('blume', 8, 6, 14), I('schnecke', 36, 6, 30, {a: 'l'})]},
      {bg: 'wiese', it: [I('schnecke', 6, 6, 28), I('schaukel', 46, 6, 40, {a: 'p', d: 700})]},
      {bg: 'wiese', it: [I('schaukel', 40, 6, 40), I('schnecke', 50, 24, 16, {a: 'l', z: 3}), I('schaf', 4, 6, 34, {a: 'l', d: 900, hop: 2})]},
      {bg: 'wiese', it: [I('schaukel', 40, 6, 40, {bob: true}), I('schnecke', 50, 24, 16, {hop: 5, z: 3}), I('schaf', 4, 6, 32), I('star', 74, 62, 12, {a: 'p', d: 1200, bob: true})]}],
      q: [Q(['schnecke', 'frosch', 'maus']), Q(['schaukel', 'auto', 'haus']), Q(['schaf', 'kuh', 'pferd']), Q(['schnecke', 'hase', 'pferd'])]},
    /* S: Hase, Sofa, Salat, Saft, satt */
    hase: {snd: 's', name: 'Зайчик проголодался', sc: [
      {bg: 'zimmer', it: [I('sofa', 30, 4, 56), I('hase', 44, 26, 24, {a: 'l', z: 3})]},
      {bg: 'zimmer', it: [I('hase', 4, 6, 28), I('tisch', 40, 2, 50), I('salat', 52, 35, 22, {a: 'p', d: 600, z: 3})]},
      {bg: 'zimmer', it: [I('hase', 4, 6, 28, {hop: 3}), I('tisch', 40, 2, 50), I('saft', 58, 35, 16, {a: 'p', d: 500, z: 3})]},
      {bg: 'abend', it: [I('sofa', 30, 4, 56), I('hase', 44, 26, 24, {z: 3}), I('herz', 62, 60, 12, {a: 'p', d: 900, bob: true})]}],
      q: [Q(['hase', 'katze', 'hund']), Q(['salat', 'pizza', 'kuchen']), Q(['saft', 'milch']), Q(['sofa', 'stuhl', 'tisch'])]},
    /* L: Lili, Lolli, Ballon, Leiter, langsam, toll */
    ballon: {snd: 'l', name: 'Улетел шарик', sc: [
      {bg: 'wiese', it: [I('kind', 20, 6, 30, {a: 'l'}), I('ballon', 42, 34, 16, {a: 'p', d: 600, bob: true}), I('lolli', 12, 10, 11, {a: 'p', d: 1300, z: 3})]},
      {bg: 'wiese', it: [I('kind', 6, 6, 28), I('baum', 52, 14, 44), I('ballon', 66, 58, 14, {a: 'b', bob: true, z: 3})]},
      {bg: 'wiese', it: [I('kind', 4, 6, 26), I('baum', 52, 14, 44), I('ballon', 66, 58, 14, {bob: true, z: 3}), I('leiter', 40, 6, 22, {a: 'l', d: 600, z: 3})]},
      {bg: 'wiese', it: [I('kind', 30, 6, 32, {hop: 4}), I('ballon', 50, 40, 16, {bob: true}), I('herz', 14, 56, 12, {a: 'p', d: 800, bob: true}), I('star', 76, 60, 12, {a: 'p', d: 1300, bob: true})]}],
      q: [Q(['ballon', 'vogel', 'rakete']), Q(['baum', 'haus', 'auto']), Q(['leiter', 'lampe', 'loeffel']), Q(['lolli', 'eis', 'apfel'])]},
    /* K/G: Katze, Koffer, Kamm, Keks, Gurke, Gans */
    koffer: {snd: 'kg', name: 'Кошка собирает чемодан', sc: [
      {bg: 'zimmer', it: [I('katze', 10, 6, 30, {a: 'l'}), I('koffer', 52, 4, 34, {a: 'p', d: 800})]},
      {bg: 'zimmer', it: [I('katze', 4, 6, 26), I('koffer', 52, 4, 34), I('kamm', 50, 30, 16, {a: 't', d: 300, z: 3}), I('keks', 70, 32, 12, {a: 't', d: 1500, z: 3})]},
      {bg: 'zimmer', it: [I('katze', 4, 6, 26), I('koffer', 52, 4, 34), I('gurke', 56, 32, 20, {a: 't', d: 400, z: 3})]},
      {bg: 'wiese', it: [I('katze', 4, 6, 26), I('koffer', 30, 4, 22), I('gans', 56, 6, 34, {a: 'r', hop: 3}), I('gurke', 50, 42, 16, {a: 'p', d: 1400, z: 3}), I('herz', 76, 62, 12, {a: 'p', d: 2000, bob: true})]}],
      q: [Q(['katze', 'hund', 'kuh']), Q(['keks', 'pizza', 'banane']), Q(['gans', 'kuh', 'pferd']), Q(['koffer', 'ball', 'auto'])]},
    /* Sch (к Рождеству): Schneemann, schmückt, schön, Geschenk; + Stern, Kerze, Tanne */
    weihnachten: {snd: 'sch', name: 'Снеговик наряжает ёлку', sc: [
      {bg: 'winter', snow: true, it: [I('tanne', 8, 6, 34), I('schneemann', 52, 6, 30, {a: 'p', d: 500})]},
      {bg: 'winter', snow: true, it: [I('tanne', 28, 6, 42), I('schneemann', 72, 6, 24), I('stern', 42, 56, 14, {a: 't', d: 900, z: 3})]},
      {bg: 'winter', snow: true, it: [I('tanne', 28, 6, 42), I('stern', 42, 56, 14, {z: 3}), I('schneemann', 72, 6, 24, {hop: 2}), I('kerze', 34, 24, 8, {a: 'p', d: 500, z: 3}), I('kerze', 55, 30, 8, {a: 'p', d: 1100, z: 3}), I('kerze', 44, 40, 7, {a: 'p', d: 1700, z: 3})]},
      {bg: 'winternacht', snow: true, it: [I('tanne', 30, 6, 42), I('stern', 44, 56, 14, {z: 3, bob: true}), I('kerze', 36, 24, 8, {z: 3}), I('kerze', 57, 30, 8, {z: 3}), I('geschenk', 44, 4, 16, {a: 'p', d: 600, z: 4}), I('kind', 2, 6, 26, {a: 'l', d: 1400, hop: 2}), I('herz', 76, 56, 12, {a: 'p', d: 2400, bob: true})]}],
      q: [Q(['schneemann', 'teddy', 'hund']), Q(['stern', 'mond', 'ball']), Q(['geschenk', 'schuh', 'buch']), Q(['tanne', 'haus', 'auto'])]},
    /* B/P: Papa, Baum, Blume, Biene, Banane (для общих уроков) */
    biene: {snd: 'bp', name: 'Папа и пчела', sc: [
      {bg: 'wiese', it: [I('baum', 4, 14, 40), I('papa', 34, 6, 28, {a: 'l'}), I('blume', 72, 6, 16, {a: 'p', d: 900})]},
      {bg: 'wiese', it: [I('papa', 10, 6, 28), I('blume', 66, 6, 18), I('biene', 40, 50, 14, {a: 'r', bob: true})]},
      {bg: 'wiese', it: [I('papa', 10, 6, 28), I('banane', 40, 30, 16, {a: 'p', d: 400, z: 3}), I('biene', 58, 52, 14, {bob: true})]},
      {bg: 'wiese', it: [I('papa', 6, 6, 28), I('blume', 62, 6, 20), I('biene', 64, 30, 14, {a: 'l', bob: true, z: 3}), I('herz', 40, 58, 12, {a: 'p', d: 1200, bob: true})]}],
      q: [Q(['papa', 'mama', 'oma']), Q(['biene', 'vogel', 'ballon']), Q(['banane', 'apfel', 'birne']), Q(['blume', 'banane', 'pizza'])]}
  };
  X.STORY_IDS = Object.keys(S);
  /* история под звук урока (или случайная); skip — id, которые сейчас не брать */
  /* к празднику: с 1 декабря по 6 января первая история в любом уроке — рождественская (один раз за сезон) */
  X.seasonStory = () => {
    const d = new Date(), m = d.getMonth(), season = m === 11 ? d.getFullYear() : m === 0 && d.getDate() <= 6 ? d.getFullYear() - 1 : null;
    if (season === null || !S.weihnachten) return null;
    try { if (localStorage.getItem('sa-xmas') === String(season)) return null; localStorage.setItem('sa-xmas', String(season)); } catch(e){ return null; }
    return 'weihnachten';
  };
  X.storyFor = (code, skip = []) => {
    const xmas = X.seasonStory(); if (xmas) return xmas;
    let last = null; try { last = localStorage.getItem('sa-story-' + code); } catch(e){}
    const all = X.STORY_IDS.filter(id => !skip.includes(id)), hit = all.filter(id => S[id].snd === code), fresh = hit.filter(id => id !== last);   /* не та же, что в прошлый раз */
    const id = SA.pick(fresh.length ? fresh : hit.length ? hit : all.length ? all : X.STORY_IDS);
    try { localStorage.setItem('sa-story-' + code, id); } catch(e){}
    return id;
  };

  X.story = async (id, o = {}) => {
    const st = S[id] || S[X.STORY_IDS[0]]; if (!S[id]) id = X.STORY_IDS[0];
    const k = 't2_st_' + id + '_', b = X.board();
    X.help(2, ['t2_story_intro']);
    /* «книжка»: страница 4:3 по центру доски */
    const W = b.clientWidth || 500, H = b.clientHeight || 380, w = Math.min(W*0.95, H*0.92*4/3);
    const page = SA.el('div', 'st-page pop'); page.style.cssText = `width:${w}px;height:${w*3/4}px`; b.appendChild(page);
    const scene = SA.el('div', 'st-scene'); page.appendChild(scene);
    const dots = SA.el('div', 'st-dots', '<i></i>'.repeat(st.sc.length)); page.appendChild(dots);
    build(scene, {bg: st.sc[0].bg, it: []});
    T.body(2, 'hello');
    if (X.once('story')) await say('t2_story_intro'); else await A.sayOne(['t2_story_los', 't2_story_los2']);
    for (let i = 0; i < st.sc.length; i++){
      SA.check();
      if (i){ A.sfx.tone(700, 500, 90, 'triangle', .08); scene.classList.remove('st-turn'); void scene.offsetWidth; scene.classList.add('st-turn'); }
      build(scene, st.sc[i]);
      [...dots.children].forEach((d, j) => d.classList.toggle('on', j <= i));
      T.body(2, i % 2 ? 'point' : 'listen');
      await sleep(500);
      await say(k + (i + 1));
      await sleep(1100);
    }
    T.body(2, 'praise'); A.sfx.sparkle();
    await A.sayOne(['t2_story_ende', 't2_story_ende2', 't2_story_ende3']);
    P.item({block: 'listen', id: 'story:' + id, kind: 'story', result: 'done'});
    /* вопросы: первый раз — 1-й и 2-й, на втором прохождении — 3-й и 4-й */
    const half = Math.ceil(st.q.length/2);
    let qs = st.q.map((q, i) => i).filter(i => o.level > 0 ? i >= half : i < half);
    if (SA.quick()) qs = qs.slice(0, 1);
    if (X.once('story_frage')){ T.body(2, 'point'); await say('t2_story_frage'); }
    for (const qi of qs){
      SA.check();
      const q = st.q[qi], n = qi + 1, order = SA.shuffle(q.pics.map((p, i) => i));
      const qb = X.board(), cards = X.row(qb, order.map(i => SA.pic(q.pics[i])));
      X.help(2, [k + 'q' + n]);
      T.body(2, 'listen');
      await X.answer(cards, order.indexOf(q.right), {prompts: [k + 'q' + n, k + 'q' + n + 'b', 't2_ru_st_' + id + '_q' + n]}, {block: 'listen', id: `story:${id}:q${n}`});
    }
  };
})();
