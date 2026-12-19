/* НОВЫЕ ИГРЫ на существующих движках (реплики — content/de/lines.json, ключи t1_<id>…, t3_g_<id>…):
   A) 6 дыхательных игр (движок X.breathGame из tasks.js) — разные типы выдоха:
      feder (долгий ровный), schmetterling (серия выдохов по 0,5 с), drachen (долгий сильный), lagerfeuer (мягкий долгий),
      papierflieger (долгий ровный), watte (короткие «пф»).
   B) 6 игр-закреплений (движок X.game из games.js): eis, pizza, regenbogen, aquarium, kette, burg.
   Все игры не проигрываются: finish() доводит картинку до конца. */
(function(){
  const X = SA.X, A = SA.A, T = SA.T;
  const say = (k, o) => A.say(k, o), sleep = SA.sleep;
  const place = X.place, svgEl = X.svgEl;
  const S = 'stroke="#4a3550" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  const svg = (body, vb = '0 0 200 200') => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block;overflow:visible">${body}</svg>`;
  const put = (host, css, html = '', cls = '') => { const d = SA.el('div', cls, html); d.style.cssText = 'position:absolute;' + css; host.appendChild(d); return d; };
  const anim = async (el, frames, ms, opt = {}) => { el.animate(frames, {duration: ms/SA.SPEED, fill: 'forwards', easing: 'ease-out', ...opt}); await sleep(ms); };
  const COLORS = ['#ff7a9a', '#5aa9ff', '#ffd84d', '#7bd36a', '#b06cff', '#ff9a4d', '#4dd0c8'];
  const mini = (w, css) => `<div style="position:absolute;${css}">${SA.pic(w)}</div>`;
  const chime = (i = 0) => A.sfx.tone(523*Math.pow(2, (i % 7)*2/12), 523*Math.pow(2, (i % 7)*2/12)*1.01, 220, 'triangle', .16);
  const W = () => SA.$('#board').clientWidth, H = () => SA.$('#board').clientHeight;
  const cloudSVG = (face) => svg(`<path d="M50 130 q-46 0 -40 -40 q6 -34 46 -30 q10 -44 60 -44 q52 0 62 46 q46 -6 52 34 q4 34 -40 34 z" fill="#fff" ${S}/>${face ? '<circle cx="96" cy="84" r="6" fill="#2a1f33"/><circle cx="140" cy="84" r="6" fill="#2a1f33"/><path d="M100 102 q18 14 36 0" fill="none" stroke="#4a3550" stroke-width="5" stroke-linecap="round"/>' : ''}`, '0 0 240 150');
  const sky = b => put(b, 'inset:0;border-radius:inherit;background:linear-gradient(#bfe6ff,#eef8ff 70%)');
  const burst = (b, x, y, c) => { const f = put(b, `left:${x}%;top:${y}%;width:22%;aspect-ratio:1;pointer-events:none`); A.sfx.noise(220, 600, .22);
    for (let i = 0; i < 12; i++){ const a = i/12*Math.PI*2, d = SA.el('i', ''); d.style.cssText = `position:absolute;left:46%;top:46%;width:9%;height:9%;border-radius:50%;background:${COLORS[(c + i) % 7]}`; f.appendChild(d);
      d.animate([{transform: 'none', opacity: 1}, {transform: `translate(${Math.cos(a)*480}%,${Math.sin(a)*480}%)`, opacity: 0}], {duration: 1100/SA.SPEED, fill: 'forwards', easing: 'ease-out'}); }
    setTimeout(() => f.remove(), 1300); };

  /* ================= A. ДЫХАНИЕ ================= */
  /* 1. Feder — пёрышко поднимается к облаку, пока дуешь; без выдоха медленно опускается, но не ниже достигнутой ступеньки */
  X.feder = (o = {}) => X.breathGame({id: 'feder', intro: 't1_feder_intro', again: 't1_feder2', ru: 't1_ru_feder', scene(b){
    sky(b);
    const cl = put(b, 'left:34%;width:36%;top:2%;aspect-ratio:240/150', cloudSVG(true));
    put(b, 'left:0;right:0;bottom:0;height:8%;background:#8fd06a;border-top:5px solid #4a8f3e');
    const fe = put(b, 'left:39%;width:26%;bottom:8%;aspect-ratio:1;transition:transform .12s linear', svg(`<g transform="rotate(28 100 100)"><path d="M100 14 q46 40 30 110 q-8 34 -30 50 q-22 -16 -30 -50 q-16 -70 30 -110 z" fill="#fff" ${S}/><path d="M100 30 V192" ${S} stroke="#b06cff"/><path d="M100 70 l-24 -14 M100 70 l24 -14 M100 100 l-28 -14 M100 100 l28 -14 M100 130 l-24 -14 M100 130 l24 -14" stroke="#c9b6e8" stroke-width="4" stroke-linecap="round"/></g>`));
    const sway = fe.firstChild.animate([{transform: 'rotate(-8deg)'}, {transform: 'rotate(8deg)'}], {duration: 900, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out'});
    const need = o.level > 0 ? 4500 : 3500, stepMs = need/4; let f = 0, floor = 0, lastAir = SA.now();
    const draw = () => { fe.style.transform = `translateY(${-f/need*H()*0.5}px)`; };
    const iv = setInterval(() => { if (!fe.isConnected){ clearInterval(iv); return; } if (SA.now() - lastAir > 250 && f > floor && f < need){ f = Math.max(floor, f - 45); draw(); } }, 100);
    return {tick(ms){ lastAir = SA.now(); f = Math.min(need, f + ms); const fl = Math.floor(f/stepMs)*stepMs; if (fl > floor){ floor = fl; chime(Math.round(fl/stepMs)); } draw(); }, done: () => f >= need,
      async finish(){ clearInterval(iv); f = need; draw(); sway.cancel(); cl.classList.add('pop'); A.sfx.sparkle(); SA.starEl(b); await sleep(700); }};
  }});

  /* 2. Schmetterling — бабочка перелетает с цветка на цветок: каждый выдох ≥ 0,5 с — один перелёт */
  X.schmetterling = (o = {}) => X.breathGame({id: 'schmetterling', intro: 't1_schmetterling_intro', again: 't1_schmetterling2', ru: 't1_ru_schmetterling', scene(b){
    sky(b); put(b, 'left:0;right:0;bottom:0;height:14%;background:#8fd06a;border-top:5px solid #4a8f3e');
    const n = o.level > 0 ? 6 : 5, xs = Array.from({length: n + 1}, (_, i) => 3 + i*(80/n)), w = Math.min(15, 78/n);
    xs.forEach((x, i) => put(b, `left:${x}%;width:${w}%;bottom:10%;height:${i ? 40 + (i % 2)*10 : 24}%`, i ? svg(`<path d="M50 200 V70" stroke="#3e9a4a" stroke-width="7"/><path d="M50 150 q-28 -6 -34 -30 q26 4 34 22" fill="#7bd36a" ${S} stroke-width="3"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${(50 + Math.cos(a*Math.PI/180)*26).toFixed(0)}" cy="${(40 + Math.sin(a*Math.PI/180)*26).toFixed(0)}" r="19" fill="${COLORS[i % 7]}" ${S} stroke-width="3"/>`).join('')}<circle cx="50" cy="40" r="15" fill="#ffd84d" ${S} stroke-width="3"/>`, '0 0 100 200')
      : svg(`<path d="M50 200 V120" stroke="#3e9a4a" stroke-width="7"/><path d="M50 130 q-44 -10 -46 -60 q44 6 46 60 z M50 130 q44 -10 46 -60 q-44 6 -46 60 z" fill="#7bd36a" ${S} stroke-width="3"/>`, '0 0 100 200')));
    const top = i => i ? 100 - 10 - (40 + (i % 2)*10) - 15 : 100 - 10 - 24 - 6;
    const bf = put(b, `left:${xs[0] + w/2 - 8}%;top:${top(0)}%;width:16%;aspect-ratio:1;transition:left .5s ease-in-out,top .5s ease-in-out;z-index:4`, svg(`<g class="wg"><path d="M100 100 q-70 -80 -84 -20 q-6 40 84 30 z M100 100 q70 -80 84 -20 q6 40 -84 30 z" fill="#b06cff" ${S}/><path d="M100 108 q-60 6 -56 48 q30 20 56 -40 z M100 108 q60 6 56 48 q-30 20 -56 -40 z" fill="#ff7a9a" ${S}/></g><ellipse cx="100" cy="106" rx="9" ry="38" fill="#4a3550"/><path d="M96 70 q-10 -24 -22 -24 M104 70 q10 -24 22 -24" fill="none" stroke="#4a3550" stroke-width="4" stroke-linecap="round"/>`));
    const wg = bf.querySelector('.wg'); wg.style.transformOrigin = '100px 100px';
    wg.animate([{transform: 'scaleX(1)'}, {transform: 'scaleX(.45)'}], {duration: 260, iterations: Infinity, direction: 'alternate'});
    let at = 0, acc = 0, thr = 500;
    const hop = () => { if (at >= n) return; at++; bf.style.left = (xs[at] + w/2 - 8) + '%'; bf.style.top = top(at) + '%'; chime(at); };
    return {tick(ms){ acc += ms; if (acc >= thr){ acc = 0; thr = 900; hop(); } }, puff(){ acc = 0; thr = 500; }, done: () => at >= n,
      async finish(){ while (at < n){ hop(); await sleep(350); } await sleep(500); A.sfx.sparkle(); SA.starEl(b); await sleep(500); }};
  }});

  /* 3. Drachen — воздушный змей взлетает высоко, ленточки развеваются */
  X.drachen = (o = {}) => X.breathGame({id: 'drachen', intro: 't1_drachen_intro', again: 't1_drachen2', ru: 't1_ru_drachen', scene(b){
    sky(b); put(b, 'left:-10%;right:-10%;bottom:-14%;height:30%;background:#8fd06a;border:5px solid #4a8f3e;border-radius:50%');
    put(b, 'left:6%;width:22%;top:8%;aspect-ratio:240/150;opacity:.9', cloudSVG()); put(b, 'right:4%;width:26%;top:28%;aspect-ratio:240/150;opacity:.8', cloudSVG());
    const line = put(b, 'inset:0;pointer-events:none', `<svg width="100%" height="100%" style="position:absolute;inset:0"><path fill="none" stroke="#4a3550" stroke-width="3"/></svg>`).querySelector('path');
    const kid = put(b, 'left:3%;bottom:6%;height:30%;aspect-ratio:1', SA.pic('kind'));
    const k = put(b, 'left:14%;bottom:20%;height:34%;aspect-ratio:.8', svg(`<path class="tl" d="M80 160 q-30 30 0 56 q30 26 0 54" fill="none" stroke="#ff7a9a" stroke-width="7" stroke-linecap="round"/><path d="M80 4 L150 70 L80 160 L10 70 Z" fill="#ffd84d" ${S}/><path d="M80 4 V160 M10 70 H150" ${S} stroke-width="3"/><path d="M80 4 L150 70 L80 70 Z" fill="#ff7a59" ${S} stroke-width="3"/><path d="M10 70 L80 160 L80 70 Z" fill="#5aa9ff" ${S} stroke-width="3"/>`, '0 0 160 280'));
    const tl = k.querySelector('.tl'); tl.style.transformOrigin = '80px 160px';
    const wave = tl.animate([{transform: 'rotate(-14deg)'}, {transform: 'rotate(14deg)'}], {duration: 500, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out'}); wave.playbackRate = .3;
    const need = o.level > 0 ? 5000 : 4000; let f = 0, lastAir = 0;
    const draw = () => { const p = f/need, dx = p*W()*0.5, dy = -p*H()*0.4; k.style.transform = `translate(${dx}px,${dy}px) rotate(${14 - p*8 + Math.sin(f/300)*3}deg)`;
      const kr = k.getBoundingClientRect(), br = b.getBoundingClientRect(), hr = kid.getBoundingClientRect();
      line.setAttribute('d', `M${hr.right - br.left - hr.width*0.2} ${hr.top - br.top + hr.height*0.55} Q${(hr.right + kr.left)/2 - br.left} ${kr.bottom - br.top + 20} ${kr.left - br.left + kr.width/2} ${kr.top - br.top + kr.height*0.57}`); };
    requestAnimationFrame(draw);
    const iv = setInterval(() => { if (!k.isConnected){ clearInterval(iv); return; } wave.playbackRate = SA.now() - lastAir < 300 ? 1.6 : .3; }, 200);
    return {tick(ms){ lastAir = SA.now(); f = Math.min(need, f + ms); draw(); if (Math.random() < 0.04) A.sfx.noise(90, 1800, .04); }, done: () => f >= need,
      async finish(){ clearInterval(iv); f = need; draw(); wave.playbackRate = 1.6; A.sfx.sparkle(); SA.starEl(b); kid.classList.add('pop'); await sleep(900); }};
  }});

  /* 4. Lagerfeuer — раздуть костёр мягким долгим выдохом; в конце поджаривается зефир */
  X.lagerfeuer = (o = {}) => X.breathGame({id: 'lagerfeuer', intro: 't1_lagerfeuer_intro', again: 't1_lagerfeuer2', ru: 't1_ru_lagerfeuer', scene(b){
    put(b, 'inset:0;border-radius:inherit;background:linear-gradient(#2a2358,#5a4a9a 75%,#3e7a4a 75%)');
    [[10, 8], [28, 18], [52, 6], [74, 14], [90, 26], [40, 28]].forEach(([x, y], i) => put(b, `left:${x}%;top:${y}%;width:${i % 2 ? 1.2 : 2}%;aspect-ratio:1;border-radius:50%;background:#fff6b0`).animate([{opacity: .3}, {opacity: 1}], {duration: 700 + i*200, iterations: Infinity, direction: 'alternate'}));
    const glow = put(b, 'left:22%;width:56%;bottom:2%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(255,190,80,.55),rgba(255,190,80,0) 65%);opacity:.15');
    const fire = put(b, 'left:32%;width:36%;bottom:8%;aspect-ratio:1', svg(`<g class="fl" style="transform-origin:100px 170px"><path d="M100 10 q50 60 44 110 q-4 46 -44 50 q-40 -4 -44 -50 q-4 -40 20 -60 q4 22 14 26 q-8 -40 10 -76 z" fill="#ff7a2e" ${S}/><path d="M100 80 q24 34 20 58 q-2 22 -20 24 q-18 -2 -20 -24 q-2 -24 20 -58 z" fill="#ffd84d"/></g><path d="M30 166 L170 190 M170 166 L30 190" stroke="#8a5a2b" stroke-width="20" stroke-linecap="round"/><path d="M30 166 L170 190 M170 166 L30 190" stroke="#4a3550" stroke-width="26" stroke-linecap="round" opacity=".18"/>`));
    const fl = fire.querySelector('.fl');
    fl.animate([{transform: 'var(--s) skewX(-3deg)'}, {transform: 'var(--s) skewX(3deg)'}], {duration: 240, iterations: Infinity, direction: 'alternate'});
    const stick = put(b, 'right:-60%;width:44%;bottom:34%;aspect-ratio:4;transition:right .7s ease-out', svg(`<path d="M60 30 H400" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/><rect class="mm" x="14" y="6" width="56" height="48" rx="16" fill="#fff" ${S}/>`, '0 0 400 60'));
    const need = o.level > 0 ? 4500 : 3500; let f = 0;
    const draw = () => { const p = f/need; fl.style.setProperty('--s', `scale(${0.22 + 0.78*p})`); glow.style.opacity = 0.15 + 0.85*p; }; draw();
    return {tick(ms){ f = Math.min(need, f + ms); draw(); if (Math.random() < 0.08) A.sfx.noise(40, 900 + Math.random()*900, .06); }, done: () => f >= need,
      async finish(){ f = need; draw(); stick.style.right = '2%'; await sleep(800); stick.querySelector('.mm').animate([{fill: '#fff'}, {fill: '#e8b06a'}], {duration: 900/SA.SPEED, fill: 'forwards'}); A.sfx.noise(500, 3000, .08); await sleep(900); A.sfx.sparkle(); SA.starEl(b); await say('t1_lagerfeuer_ende'); }};
  }});

  /* 5. Papierflieger — бумажный самолётик летит над домиками, пока дуешь */
  X.papierflieger = (o = {}) => X.breathGame({id: 'papierflieger', intro: 't1_papierflieger_intro', again: 't1_papierflieger2', ru: 't1_ru_papierflieger', scene(b){
    sky(b); put(b, 'left:0;right:0;bottom:0;height:8%;background:#8fd06a;border-top:5px solid #4a8f3e');
    put(b, 'left:8%;width:20%;top:5%;aspect-ratio:240/150;opacity:.9', cloudSVG()); put(b, 'left:56%;width:24%;top:10%;aspect-ratio:240/150;opacity:.85', cloudSVG());
    [['#ff7a9a', 34], ['#ffd84d', 26], ['#5aa9ff', 38], ['#7bd36a', 28], ['#b06cff', 34]].forEach(([c, h], i) => put(b, `left:${4 + i*19}%;width:16%;bottom:6%;height:${h}%`, svg(`<rect x="10" y="60" width="100" height="140" fill="${c}" ${S}/><path d="M0 64 L60 8 L120 64 Z" fill="#c9462b" ${S}/><rect x="26" y="88" width="26" height="26" rx="3" fill="#fff" ${S} stroke-width="3"/><rect x="68" y="88" width="26" height="26" rx="3" fill="#fff" ${S} stroke-width="3"/><rect x="46" y="140" width="28" height="60" rx="3" fill="#8a5a2b" ${S} stroke-width="3"/>`, '0 0 120 200')).firstChild.setAttribute('preserveAspectRatio', 'xMidYMax meet'));
    const pl = put(b, 'left:1%;width:20%;top:22%;aspect-ratio:1.6;z-index:4', svg(`<path d="M6 60 L154 8 L100 96 L78 66 Z" fill="#fff" ${S}/><path d="M154 8 L78 66 L70 100 L100 96" fill="#e6ecf5" ${S}/><path d="M154 8 L78 66" ${S} stroke-width="3"/>`, '0 0 160 106'));
    const need = o.level > 0 ? 4500 : 3500; let f = 0;
    const draw = () => { const p = f/need; pl.style.transform = `translate(${p*W()*0.74}px,${Math.sin(p*9)*H()*0.07}px) rotate(${Math.cos(p*9)*8}deg)`; }; draw();
    return {tick(ms){ f = Math.min(need, f + ms); draw(); }, done: () => f >= need,
      async finish(){ f = need; draw(); A.sfx.whoosh(); pl.animate([{}, {transform: `translate(${W()*1.1}px,${-H()*0.3}px) rotate(-16deg)`}], {duration: 800/SA.SPEED, easing: 'ease-in', fill: 'forwards'}); await sleep(600); A.sfx.sparkle(); SA.starEl(b); await sleep(500); }};
  }});

  /* 6. Wattebällchen — сдуть ватные шарики со стола по одному короткими «пф» */
  X.watte = (o = {}) => X.breathGame({id: 'watte', intro: 't1_watte_intro', again: 't1_watte2', ru: 't1_ru_watte', scene(b){
    const n = o.level > 0 ? 6 : 5;
    put(b, 'left:5%;right:22%;top:58%;height:7%;background:#c99a6a;border:5px solid #4a3550;border-radius:10px');
    put(b, 'left:10%;width:4%;top:64%;bottom:0;background:#a8774b;border:5px solid #4a3550;border-top:0'); put(b, 'right:27%;width:4%;top:64%;bottom:0;background:#a8774b;border:5px solid #4a3550;border-top:0');
    const basket = put(b, 'right:1%;width:20%;bottom:2%;aspect-ratio:1.1', svg(`<path d="M20 70 h180 l-18 110 q-2 12 -14 12 h-116 q-12 0 -14 -12 z" fill="#ffb14d" ${S}/><path d="M34 100 h152 M40 130 h140 M46 160 h128" stroke="#d9822b" stroke-width="5"/><path d="M14 70 h192" ${S} stroke-width="9"/>`, '0 0 220 200'));
    const balls = []; for (let i = 0; i < n; i++){ const sz = Math.min(13, 66/n); balls.push(put(b, `left:${8 + (n - 1 - i)*(66/n)}%;width:${sz}%;aspect-ratio:1;top:58%;margin-top:-${sz*0.92}%`, svg(`<path d="M40 150 q-34 -6 -26 -42 q-14 -40 26 -44 q10 -40 52 -30 q40 -24 60 14 q40 6 30 46 q14 40 -28 50 q-30 26 -62 8 q-30 14 -52 -2 z" fill="#fff" ${S}/><path d="M70 96 q12 -12 24 0 M112 112 q12 -10 22 2" fill="none" stroke="#d9d3e6" stroke-width="5" stroke-linecap="round"/>`))); }
    let out = 0, acc = 0;
    const off = () => { const e = balls[out++]; if (!e) return; A.sfx.puff();
      e.animate([{transform: 'none'}, {transform: `translate(${W()*0.5}px,${-H()*0.12}px) rotate(300deg)`, offset: .6}, {transform: `translate(${W()*0.62}px,${H()*0.3}px) rotate(540deg) scale(.5)`, opacity: 0}], {duration: 800/SA.SPEED, easing: 'ease-in', fill: 'forwards'});
      setTimeout(() => { basket.classList.remove('pop'); void basket.offsetWidth; basket.classList.add('pop'); chime(out); }, 700/SA.SPEED); };
    return {tick(ms){ acc += ms; if (acc >= 450){ acc = 0; off(); } }, puff(){ acc = 0; off(); }, done: () => out >= n,
      async finish(){ while (out < n){ off(); await sleep(200); } await sleep(800); A.sfx.sparkle(); SA.starEl(b); await sleep(400); }};
  }});
  Object.assign(X.BREATH, {feder: X.feder, schmetterling: X.schmetterling, drachen: X.drachen, lagerfeuer: X.lagerfeuer, papierflieger: X.papierflieger, watte: X.watte});

  /* ================= B. ИГРЫ-ЗАКРЕПЛЕНИЯ ================= */
  Object.assign(X.GAMES, {
    /* 14. Мороженое: каждое слово — шарик на рожок, в конце вишенка */
    eis: {name: 'Мороженое', intro: 't3_g_eis_intro', ru: 't3_g_eis_ru', ende: 't3_g_eis_ende', setup(b, ws){
      /* шарики лежат горкой (3-2-1): так они крупные при любом числе слов */
      const n = Math.max(ws.length, 1); let r = 1; while (r*(r + 1)/2 < n) r++; r = Math.max(r, 2);
      const d = Math.min(30, 68/(1 + 0.72*(r - 1))), st = put(b, 'left:56%;bottom:2%;height:96%;aspect-ratio:1;transform:translateX(-50%)');
      put(st, `left:${50 - (r*d*0.86 + 4)/2}%;width:${r*d*0.86 + 4}%;bottom:0;height:30%`, `<svg viewBox="0 0 200 100" preserveAspectRatio="none" style="width:100%;height:100%;display:block;overflow:visible"><path d="M4 6 H196 L100 98 Z" fill="#e8b06a" ${S} vector-effect="non-scaling-stroke"/><path d="M40 6 L118 80 M90 6 L140 56 M160 6 L82 80 M110 6 L60 56" stroke="#c98a3e" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`);
      const slot = k => { let j = 0, cnt = r, i = k; while (i >= cnt && cnt > 1){ i -= cnt; cnt--; j++; } return [50 + (i - (cnt - 1)/2)*d*0.86 - d/2, 26 + j*d*0.72, j]; };
      let last = null;
      return {peek: 'left:3%;top:4%;height:30%', async step(w, k, peek){
        const [x, y, j] = slot(k);
        const sc = put(st, `left:${x}%;width:${d}%;bottom:${y}%;aspect-ratio:1;border-radius:50%;background:${COLORS[k % 7]};border:5px solid #4a3550;box-sizing:border-box;z-index:${j + 1}`, mini(w, 'left:17%;top:15%;width:66%;height:66%;background:#fff;border-radius:50%;padding:7%;box-sizing:border-box'));
        last = [x, y]; peek.style.opacity = '0';
        await anim(sc, [{transform: 'translateY(-300%)'}, {transform: 'translateY(6%) scale(1.08,.92)', offset: .85}, {transform: 'none'}], 550, {easing: 'ease-in'}); A.sfx.tone(260, 180, 120, 'triangle', .28); },
        async finish(){ if (last) put(st, `left:${last[0] + d*0.28}%;width:${d*0.44}%;bottom:${last[1] + d*0.86}%;aspect-ratio:1;z-index:20`, svg(`<path d="M100 110 q10 -70 60 -90" fill="none" stroke="#3e9a4a" stroke-width="10" stroke-linecap="round"/><circle cx="100" cy="130" r="56" fill="#e8304a" ${S}/><ellipse cx="80" cy="112" rx="12" ry="18" fill="#fff" opacity=".6"/>`), 'pop');
          A.sfx.sparkle(); st.classList.add('wobble'); await sleep(900); st.classList.remove('wobble'); }};
    }},
    /* 15. Пицца: каждое слово кладёт начинку; в конце пицца готова, мишка облизывается */
    pizza: {name: 'Пицца', intro: 't3_g_pizza_intro', ru: 't3_g_pizza_ru', ende: 't3_g_pizza_ende', setup(b, ws){
      const shelf = put(b, '', '', 'shelf'); shelf.style.position = 'absolute';
      const pz = put(b, 'left:50%;top:2%;height:70%;aspect-ratio:1;transform:translateX(-50%)', svg(`<circle cx="100" cy="100" r="94" fill="#e8b06a" ${S}/><circle cx="100" cy="100" r="78" fill="#e8452e"/><circle cx="100" cy="100" r="72" fill="#ffe08a"/><g class="tp"></g><g class="steam" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0"><path d="M70 60 q-12 -20 0 -40 M100 54 q-12 -20 0 -40 M130 60 q-12 -20 0 -40"/></g>`));
      const tp = pz.querySelector('.tp');
      const TOP = [(x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#c9302b" stroke="#4a3550" stroke-width="3"/><circle cx="${x - 4}" cy="${y - 3}" r="2.5" fill="#f2a09a"/><circle cx="${x + 5}" cy="${y + 4}" r="2.5" fill="#f2a09a"/>`,
        (x, y) => `<path d="M${x - 13} ${y} q13 -22 26 0 z" fill="#f4ecdf" stroke="#4a3550" stroke-width="3"/><rect x="${x - 4}" y="${y}" width="8" height="10" rx="3" fill="#f4ecdf" stroke="#4a3550" stroke-width="3"/>`,
        (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#2a1f33"/><circle cx="${x}" cy="${y}" r="3.5" fill="#ffe08a"/>`,
        (x, y) => `<path d="M${x - 14} ${y - 4} q14 16 28 0" fill="none" stroke="#3e9a4a" stroke-width="8" stroke-linecap="round"/>`,
        (x, y) => `<circle cx="${x}" cy="${y}" r="12" fill="#ff5a5a" stroke="#4a3550" stroke-width="3"/><path d="M${x - 6} ${y} h12 M${x} ${y - 6} v12" stroke="#ffd0c8" stroke-width="3"/>`,
        (x, y) => `<path d="M${x} ${y - 12} q14 12 0 24 q-14 -12 0 -24 z" fill="#57c26a" stroke="#4a3550" stroke-width="3"/>`,
        (x, y) => `<rect x="${x - 10}" y="${y - 10}" width="20" height="20" rx="4" fill="#ffd84d" stroke="#4a3550" stroke-width="3"/>`];
      return {async step(w, k, peek){ peek.style.transform = 'translate(130%,10%) scale(.3)'; await sleep(300);
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); let h = '';
        for (let i = 0; i < 3; i++){ const a = (k*47 + i*120 + 20)*Math.PI/180, r = 18 + ((k*31 + i*23) % 44); h += TOP[k % TOP.length](Math.round(100 + Math.cos(a)*r), Math.round(100 + Math.sin(a)*r)); }
        g.innerHTML = h; tp.appendChild(g); g.animate([{opacity: 0, transform: 'translateY(-14px)'}, {opacity: 1, transform: 'none'}], {duration: 350/SA.SPEED});
        A.sfx.tone(420, 300, 140, 'triangle', .2); shelf.appendChild(SA.el('div', 'pop', SA.pic(w))); await sleep(300); },
        async finish(){ pz.querySelector('.steam').animate([{opacity: 0, transform: 'translateY(6px)'}, {opacity: .9, transform: 'translateY(-4px)'}], {duration: 700, iterations: Infinity, direction: 'alternate'});
          put(b, 'left:2%;top:18%;width:24%;aspect-ratio:1', SA.pic('baer'), 'pop'); A.sfx.sparkle(); A.sfx.tone(500, 300, 200, 'triangle', .2, .4); await sleep(1100); }};
    }},
    /* 16. Радуга: каждое слово — новая дуга; в конце выходит солнце */
    regenbogen: {name: 'Радуга', intro: 't3_g_regenbogen_intro', ru: 't3_g_regenbogen_ru', ende: 't3_g_regenbogen_ende', setup(b, ws){
      const shelf = put(b, '', '', 'shelf'); shelf.style.position = 'absolute';
      const RC = ['#ff5a5a', '#ff9a4d', '#ffd84d', '#7bd36a', '#4dd0c8', '#5aa9ff', '#b06cff'], n = Math.max(ws.length, 1), bands = n >= 7 ? n : 7;
      const th = 84/bands, arcs = Array.from({length: bands}, (_, i) => { const r = 150 - th/2 - i*th, len = Math.PI*r; return `<path d="M${200 - r} 160 A${r} ${r} 0 0 1 ${200 + r} 160" fill="none" stroke="${RC[i % 7]}" stroke-width="${th + .6}" stroke-dasharray="${len}" stroke-dashoffset="${len}" data-l="${len}"/>`; }).join('');
      const rb = put(b, 'left:50%;top:5%;height:62%;aspect-ratio:400/172;transform:translateX(-50%);max-width:92%', svg(arcs + `<g class="c1" style="opacity:0"><ellipse cx="50" cy="156" rx="52" ry="22" fill="#fff" ${S} stroke-width="4"/><circle cx="34" cy="140" r="20" fill="#fff"/><circle cx="64" cy="134" r="24" fill="#fff"/></g><g class="c2" style="opacity:0"><ellipse cx="350" cy="156" rx="52" ry="22" fill="#fff" ${S} stroke-width="4"/><circle cx="334" cy="134" r="24" fill="#fff"/><circle cx="366" cy="140" r="20" fill="#fff"/></g>`, '0 0 400 172'));
      const ps = [...rb.querySelectorAll('path[data-l]')]; let shown = 0;
      const add = async () => { const p = ps[shown++]; if (!p) return; chime(shown); p.animate([{strokeDashoffset: p.dataset.l}, {strokeDashoffset: 0}], {duration: 600/SA.SPEED, fill: 'forwards', easing: 'ease-in-out'}); await sleep(450); };
      return {async step(w, k, peek){ peek.style.transform = 'translate(120%,-10%) scale(.3)'; const upto = Math.round((k + 1)*bands/n); while (shown < upto) await add(); shelf.appendChild(SA.el('div', 'pop', SA.pic(w))); },
        async finish(){ while (shown < bands) await add(); rb.querySelectorAll('.c1,.c2').forEach(c => c.animate([{opacity: 0}, {opacity: 1}], {duration: 400, fill: 'forwards'}));
          put(b, 'left:2%;top:1%;height:24%;aspect-ratio:1', SA.pic('sonne'), 'pop'); A.sfx.sparkle(); await sleep(1000); }};
    }},
    /* 17. Аквариум: каждое слово — новая рыбка с картинкой */
    aquarium: {name: 'Аквариум', intro: 't3_g_aquarium_intro', ru: 't3_g_aquarium_ru', ende: 't3_g_aquarium_ende', setup(b, ws){
      const n = Math.max(ws.length, 1), cols = n > 3 ? Math.ceil(n/2) : n, rows = n > 3 ? 2 : 1;
      const tank = put(b, 'left:3%;right:3%;top:5%;bottom:4%;border:6px solid #4a3550;border-radius:26px;overflow:hidden;background:linear-gradient(#bfe9ff,#5fb2ea)');
      put(tank, 'left:0;right:0;bottom:0;height:10%;background:#f1d48a;border-top:4px solid #d9b25a');
      [8, 24, 78, 92].forEach((x, i) => put(tank, `left:${x}%;bottom:6%;width:5%;height:${22 + (i % 2)*12}%;transform-origin:50% 100%`, svg(`<path d="M20 200 q-24 -50 0 -100 q24 -50 0 -100" fill="none" stroke="#3e9a4a" stroke-width="14" stroke-linecap="round"/>`, '0 0 40 200')).animate([{transform: 'rotate(-6deg)'}, {transform: 'rotate(6deg)'}], {duration: 1400 + i*200, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out'}));
      const bubble = () => { const e = put(tank, `left:${10 + Math.random()*80}%;bottom:8%;width:${2 + Math.random()*2}%;aspect-ratio:1`, '', 'bubble'); e.animate([{transform: 'none', opacity: .9}, {transform: `translateY(-${H()*0.8}px)`, opacity: .2}], {duration: 2400/SA.SPEED, easing: 'ease-in', fill: 'forwards'}); setTimeout(() => e.remove(), 2500); };
      const fishes = [];
      return {peek: 'left:38%;top:8%;height:30%', async step(w, k, peek){
        const cw = 92/cols, wd = Math.min(cw*0.8, rows === 1 ? 30 : 24), x = 4 + (k % cols)*cw + (cw - wd)/2, y = rows === 1 ? 28 : 8 + Math.floor(k/cols)*40;
        const dir = k % 2 ? -1 : 1, c = COLORS[(k + 1) % 7];
        const f = put(tank, `left:${x}%;top:${y}%;width:${wd}%;aspect-ratio:1.45`, `<div style="position:absolute;inset:0;transform:scaleX(${dir})">` + svg(`<path d="M170 70 l28 -34 v68 z" fill="${c}" ${S}/><path d="M16 70 q64 -76 158 0 q-94 76 -158 0 z" fill="${c}" ${S}/><path d="M92 20 q14 -18 34 -6 l-10 16 z" fill="${c}" ${S} stroke-width="4"/><circle cx="42" cy="60" r="8" fill="#2a1f33"/><circle cx="44" cy="57" r="3" fill="#fff"/><path d="M28 80 q8 6 16 0" fill="none" stroke="#4a3550" stroke-width="4" stroke-linecap="round"/>`, '0 0 200 140') + '</div>'
          + mini(w, `${dir > 0 ? 'left:36%' : 'right:36%'};top:20%;width:38%;height:58%;background:#fff;border-radius:50%;padding:3%;box-sizing:border-box;border:3px solid #4a3550`));
        fishes.push(f); peek.style.opacity = '0'; A.sfx.noise(180, 1200, .2); bubble(); bubble();
        await anim(f, [{transform: `translateX(${-dir*W()*0.9}px)`}, {transform: 'none'}], 900);
        f.animate([{transform: 'translate(0,0)'}, {transform: `translate(${dir*8}%,-8%)`}], {duration: 1100 + (k % 3)*250, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out'}); },
        async finish(){ for (let i = 0; i < 10; i++){ bubble(); await sleep(70); } A.sfx.sparkle(); fishes.forEach(f => f.classList.add('wobble')); await sleep(900); fishes.forEach(f => f.classList.remove('wobble')); }};
    }},
    /* 18. Бусы: каждое слово — бусина на нитку; в конце бусы получает мишка */
    kette: {name: 'Бусы', intro: 't3_g_kette_intro', ru: 't3_g_kette_ru', ende: 't3_g_kette_ende', setup(b, ws){
      const n = Math.max(ws.length, 2), box = put(b, 'left:4%;right:4%;top:30%;height:66%;transform-origin:50% 0;transition:transform .9s ease-in-out');
      const yAt = t => 6 + 50*(1 - Math.pow(2*t - 1, 2));          /* провисающая нитка (доля высоты) */
      put(box, 'inset:0', `<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="width:100%;height:100%;overflow:visible"><path d="M2 ${yAt(0)} ${Array.from({length: 21}, (_, i) => `L${2 + i*4.8} ${yAt(i/20)}`).join(' ')}" fill="none" stroke="#4a3550" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>`);
      const d = Math.min(17, 94/n);                                  /* бусины крупнее и вплотную — картинку видно и на iPad */
      return {peek: 'left:38%;top:2%;height:26%', async step(w, k, peek){
        const t = n === 1 ? .5 : (k + .5)/n, bead = put(box, `left:${2 + t*96 - d/2}%;top:${yAt(t)}%;width:${d}%;aspect-ratio:1;margin-top:-${d/5}%;border-radius:50%;background:${COLORS[k % 7]};border:5px solid #4a3550;box-sizing:border-box`, mini(w, 'inset:7%;background:#fff;border-radius:50%;padding:5%;box-sizing:border-box'));
        peek.style.opacity = '0'; chime(k);
        await anim(bead, [{transform: `translateX(${-W()*0.9}px) rotate(-360deg)`}, {transform: 'none'}], 700); },
        async finish(){ const bear = put(b, 'left:36%;top:1%;width:28%;aspect-ratio:1;z-index:0', SA.pic('baer'), 'pop'); void bear; await sleep(400); box.style.zIndex = 2; box.style.transform = 'translateY(-14%) scale(.5)'; await sleep(900); A.sfx.sparkle(); SA.starEl(b); await sleep(600); }};
    }},
    /* 19. Песочный замок: каждое слово — новая часть замка; в конце флаги и салют */
    burg: {name: 'Замок', intro: 't3_g_burg_intro', ru: 't3_g_burg_ru', ende: 't3_g_burg_ende', setup(b, ws){
      put(b, 'inset:0;border-radius:inherit;background:linear-gradient(#bfe6ff 62%,#5fb2ea 62%,#5fb2ea 74%,#f1d48a 74%)');
      const F = 'fill="#f1c56a"', zin = (x, y, w, k) => Array.from({length: k}, (_, i) => `<rect x="${x + i*w/k + w/k*0.15}" y="${y - 12}" width="${w/k*0.7}" height="14" ${F} ${S} stroke-width="4"/>`).join('');
      const flag = (x, y, c) => `<path d="M${x} ${y} v-36" ${S} stroke-width="4"/><path d="M${x} ${y - 36} l26 9 l-26 9 z" fill="${c}" ${S} stroke-width="3"/>`;
      const parts = [`<rect x="60" y="150" width="180" height="80" ${F} ${S}/>${zin(60, 150, 180, 6)}`,
        `<rect x="22" y="110" width="56" height="120" ${F} ${S}/>${zin(22, 110, 56, 3)}`, `<rect x="222" y="110" width="56" height="120" ${F} ${S}/>${zin(222, 110, 56, 3)}`,
        `<rect x="112" y="70" width="76" height="100" ${F} ${S}/>${zin(112, 70, 76, 4)}`,
        `<path d="M126 230 v-34 q0 -24 24 -24 q24 0 24 24 v34 z" fill="#8a5a2b" ${S}/><rect x="40" y="140" width="18" height="26" rx="9" fill="#4a3550"/><rect x="242" y="140" width="18" height="26" rx="9" fill="#4a3550"/><rect x="140" y="98" width="20" height="28" rx="10" fill="#4a3550"/>`,
        flag(50, 98, '#ff5a5a') + flag(250, 98, '#5aa9ff'), flag(150, 58, '#ffd84d'),
        `<path d="M8 236 q10 -16 20 0 z" fill="#ff7a9a" ${S} stroke-width="3"/><path d="M270 238 l8 -14 l8 14 l-14 -9 h12 z" fill="#ff9a4d" ${S} stroke-width="3"/><circle cx="96" cy="238" r="7" fill="#fff" ${S} stroke-width="3"/>`];
      const cs = put(b, 'left:54%;bottom:3%;height:88%;aspect-ratio:300/250;transform:translateX(-50%);max-width:74%', svg(parts.map(p => `<g style="opacity:0">${p}</g>`).join(''), '0 0 300 250'));
      const gs = [...cs.querySelectorAll('svg > g')], n = Math.max(ws.length, 1); let shown = 0;
      const add = async () => { const g = gs[shown++]; if (!g) return; chime(shown); g.style.opacity = '1'; g.animate([{transform: 'translateY(26px)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 450/SA.SPEED, fill: 'forwards'}); A.sfx.noise(120, 500, .1); await sleep(350); };
      return {peek: 'left:3%;top:4%;height:30%', async step(w, k){ const upto = Math.max(shown + 1, Math.round((k + 1)*gs.length/n)); while (shown < Math.min(upto, gs.length)) await add(); },
        async finish(){ while (shown < gs.length) await add(); for (let i = 0; i < 3; i++){ burst(b, 12 + i*30, 4 + (i % 2)*14, i*2); await sleep(350); } A.sfx.sparkle(); await sleep(500); }};
    }}
  });
})();
