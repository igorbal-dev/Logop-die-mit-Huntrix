/* АЛЬБОМ НАКЛЕЕК — маленькая радость за каждую сделанную станцию (яйцо — за целый урок, это долго для 5 лет).
   За станцию — одна наклейка: случайная картинка-слово, которой ещё нет. Все собраны — пошли «золотые» повторы.
   Альбом открывается кнопкой-книжкой на стартовом экране и на карте; текста нет; нажатие на наклейку — Zoey называет слово
   (ещё одно повторение словаря). Хранение — в общем прогрессе: d.album = {got: [имена по порядку], seen: n}. */
(function(){
  const P = SA.P, A = SA.A;
  const LIST = ['kuh', 'katze', 'hund', 'schaf', 'frosch', 'maus', 'baer', 'vogel', 'gans', 'esel', 'loewe', 'zebra', 'schwein', 'schnecke', 'wal', 'wurm', 'fisch', 'schlange', 'specht',
    'auto', 'zug', 'bus', 'rakete', 'schiff', 'rad', 'ball', 'puppe', 'teddy', 'trommel', 'kiste',
    'apfel', 'banane', 'birne', 'pfirsich', 'zitrone', 'tomate', 'gurke', 'moehre', 'pilz', 'ei', 'brot', 'broetchen', 'keks', 'kuchen', 'pizza', 'nudel', 'eis', 'milch', 'saft',
    'baum', 'tanne', 'rose', 'sonne', 'mond', 'wolke', 'haus', 'tuer', 'dach', 'zelt', 'insel',
    'tisch', 'lampe', 'licht', 'tasse', 'teller', 'kanne', 'topf', 'gabel', 'loeffel', 'flasche', 'dose', 'schere', 'seife', 'tasche',
    'schuh', 'socke', 'hut', 'ring', 'herz', 'nase', 'kopf', 'zahn', 'fuss', 'hand', 'mama', 'papa', 'oma',
    'hase', 'hahn', 'tonne', 'hose', 'nuss', 'bett', 'buch', 'fenster', 'stuhl', 'blume', 'ballon', 'kaese', 'wurst', 'affe', 'igel', 'ente', 'biene', 'pferd', 'elefant', 'feder', 'fahne',
    'vase', 'fee', 'sofa', 'salat', 'schal', 'schaukel', 'schneemann', 'schirm', 'roller', 'lolli', 'leiter', 'koch', 'becher', 'kirsche', 'koffer', 'kamm', 'kerze', 'glas', 'geschenk',
    'dino', 'tiger', 'telefon', 'nest', 'muetze', 'pinguin', 'bagger', 'brille', 'jacke', 'stern'];
  const pool = () => LIST.filter(n => SA.hasPic(n));
  const BOOK = `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 12 C19 8 11 8 6 10 V38 C11 36 19 36 24 40 C29 36 37 36 42 38 V10 C37 8 29 8 24 12 Z" fill="#fff" stroke="#4a3550" stroke-width="3" stroke-linejoin="round"/><path d="M24 12 V40" stroke="#4a3550" stroke-width="3"/><path d="M33 16 l2 4.2 4.6.6 -3.4 3.2 .9 4.6 -4.1 -2.3 -4.1 2.3 .9 -4.6 -3.4 -3.2 4.6 -.6 z" fill="#ffd84d" stroke="#4a3550" stroke-width="1.6" stroke-linejoin="round"/><circle cx="14.5" cy="21" r="4" fill="#ff7a9a" stroke="#4a3550" stroke-width="1.6"/><rect x="11" y="28" width="7" height="6" rx="1.5" fill="#5aa9ff" stroke="#4a3550" stroke-width="1.6"/></svg>`;
  const ARROW = d => `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="${d > 0 ? 'M9 4l8 8-8 8' : 'M15 4l-8 8 8 8'}"/></svg>`;
  const Al = SA.Album = {};
  Al.total = () => pool().length;
  Al.have = () => { const got = P.load().album.got; return pool().filter(n => got.includes(n)).length; };

  /* ---------- кнопки-книжки на стартовом экране и на карте ---------- */
  const btns = [];
  function mount(){
    for (const id of ['#home', '#map']){
      const host = SA.$(id); if (!host || host.querySelector('.albumBtn')) continue;
      const b = SA.el('button', 'albumBtn', BOOK + '<i></i>'); b.setAttribute('aria-label', 'Альбом наклеек');
      b.addEventListener('click', () => Al.open()); host.appendChild(b); btns.push(b);
    }
    Al.refresh();
  }
  Al.refresh = () => { const a = P.load().album, fresh = a.got.length > a.seen; btns.forEach(b => b.classList.toggle('new', fresh)); };

  /* ---------- награда после станции: наклейка появляется, блестит и улетает в альбом ---------- */
  Al.award = async host => {
    const r = P.albumAdd(pool()); if (!r) return;
    const fast = SA.AUTO || SA.quick();
    const s = SA.el('div', 'stickerFly' + (r.gold ? ' gold' : ''), `<div class="rays"></div><div class="stk">${SA.pic(r.name)}</div>`);
    host.appendChild(s);
    try {
      A.sfx.sparkle();
      s.animate([{transform: 'translate(-50%,-50%) scale(.1) rotate(-25deg)', opacity: 0}, {transform: 'translate(-50%,-50%) scale(1.12) rotate(4deg)', opacity: 1, offset: .7}, {transform: 'translate(-50%,-50%) scale(1) rotate(-3deg)', opacity: 1}], {duration: 500/SA.SPEED, fill: 'forwards', easing: 'ease-out'});
      await SA.sleep(fast ? 500 : 650);
      if (!fast){
        const keys = (r.gold ? ['t3_sticker_gold'] : ['t3_sticker1', 't3_sticker2', 't3_sticker3']).filter(k => A.LINES[k]);
        if (keys.length) await A.sayOne(keys); else await SA.sleep(900);
        await SA.sleep(150);
      }
      A.sfx.whoosh && A.sfx.whoosh();
      const hb = host.getBoundingClientRect(), dx = -hb.left - hb.width/2 + 40, dy = innerHeight - hb.top - hb.height/2 - 40;       /* в левый нижний угол — туда, где книжка на карте */
      s.animate([{transform: 'translate(-50%,-50%) scale(1) rotate(-3deg)', opacity: 1}, {transform: `translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.12) rotate(40deg)`, opacity: .2}], {duration: 450/SA.SPEED, fill: 'forwards', easing: 'ease-in'});
      await SA.sleep(450);
    } finally { s.remove(); Al.refresh(); }
  };

  /* ---------- сам альбом ---------- */
  let ov = null, page = 0;
  const layout = () => { const w = innerWidth, h = innerHeight, r = w/h; return r > 1.8 ? [6, 2] : r > 1 ? [5, 3] : r > .62 ? [4, 4] : [3, 5]; };
  async function name(n, el){
    el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop');
    const key = 't3_w_' + n;
    if (!A.ctx) A.unlock();
    try { A.sfx.pop(); } catch(e){}
    if (!A.LINES[key]) return;
    A.cut(); await A.loadSounds([key]);
    A.say(key, {always: true}).catch(() => {});
  }
  function draw(){
    const d = P.load(), got = d.album.got, all = pool(), [cols, rows] = layout(), per = cols*rows, pages = Math.max(1, Math.ceil(all.length/per));
    page = SA.clamp(page, 0, pages - 1);
    const cnt = {}; got.forEach(n => cnt[n] = (cnt[n] || 0) + 1);
    const fresh = new Set(got.slice(d.album.seen));
    const grid = ov.querySelector('.agrid'); grid.style.gridTemplateColumns = `repeat(${cols},1fr)`; grid.style.gridTemplateRows = `repeat(${rows},1fr)`; grid.innerHTML = '';
    all.slice(page*per, page*per + per).forEach((n, i) => {
      const k = page*per + i, has = !!cnt[n];
      const c = SA.el('div', 'slot' + (has ? ' has' : '') + (cnt[n] > 1 ? ' gold' : '') + (fresh.has(n) ? ' fresh' : ''));
      if (has){ c.innerHTML = `<div class="stk" style="transform:rotate(${((k*37) % 13) - 6}deg)">${SA.pic(n)}</div>${cnt[n] > 1 ? `<b class="gs">${SA.pic('star')}</b>` : ''}`; c.addEventListener('pointerdown', e => { e.preventDefault(); name(n, c); }); }
      else c.innerHTML = '<div class="hole"><span>?</span></div>';
      grid.appendChild(c);
    });
    ov.querySelector('.aprev').disabled = page === 0; ov.querySelector('.anext').disabled = page >= pages - 1;
    const dots = ov.querySelector('.adots'); dots.innerHTML = '';
    for (let i = 0; i < pages; i++){ const full = all.slice(i*per, i*per + per).every(n => cnt[n]); dots.appendChild(SA.el('i', (i === page ? 'now' : '') + (full ? ' all' : ''))); }
  }
  Al.open = () => {
    if (ov) return;
    try { A.cut(); } catch(e){}
    ov = SA.el('section', '', `<button class="aclose" aria-label="Закрыть"><svg viewBox="0 0 24 24" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
      <button class="aprev" aria-label="Назад">${ARROW(-1)}</button><div class="agrid"></div><button class="anext" aria-label="Вперёд">${ARROW(1)}</button><div class="adots"></div>`);
    ov.id = 'album'; SA.$('#stage').appendChild(ov);
    /* открываем на странице с самой новой наклейкой */
    const d = P.load(), all = pool(), [c, r] = layout(), last = d.album.got[d.album.got.length - 1];
    page = last && d.album.got.length > d.album.seen ? Math.floor(Math.max(0, all.indexOf(last))/(c*r)) : 0;
    draw();
    const go = dir => { page += dir; try { A.sfx.pop(); } catch(e){} draw(); };
    ov.querySelector('.aprev').addEventListener('click', () => go(-1));
    ov.querySelector('.anext').addEventListener('click', () => go(1));
    ov.querySelector('.aclose').addEventListener('click', Al.close);
    /* листать можно и пальцем */
    let x0 = null; ov.addEventListener('pointerdown', e => { x0 = e.clientX; });
    ov.addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 60){ const b = ov.querySelector(dx < 0 ? '.anext' : '.aprev'); if (!b.disabled) go(dx < 0 ? 1 : -1); } });
    addEventListener('resize', onResize);
    P.albumSeen(); Al.refresh();
  };
  const onResize = () => { if (ov) draw(); };
  Al.close = () => { if (!ov) return; removeEventListener('resize', onResize); ov.remove(); ov = null; try { A.cut(); } catch(e){} Al.refresh(); };

  mount();
  /* значок «есть новые» обновляется при каждом показе карты и стартового экрана (renderHome объявляется позже, в main.js) */
  const wrap = name => { const f = SA[name]; if (typeof f !== 'function' || f._alb) return; SA[name] = function(){ const r = f.apply(this, arguments); Al.refresh(); return r; }; SA[name]._alb = true; };
  wrap('openMap'); setTimeout(() => { wrap('renderHome'); wrap('goHome'); Al.refresh(); }, 0);
})();
