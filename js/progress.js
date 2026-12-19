/* Прогресс и настройки — только на этом устройстве (localStorage 'speech-academy').
   {v: 2, settings, egg: {filled, earned}, prog: {lesson, cycle, done: [5 × bool]}, sessions: [запуски упражнений]}
   Урок = 5 упражнений; каждое сделанное упражнение сохраняется сразу (можно продолжить с того же места).
   Урок сделан целиком → часть яйца, открывается следующий урок. Каждое задание внутри упражнения тоже пишется сразу. */
(function(){
  const KEY = 'speech-academy', KEEP = 250;       /* KEEP — сколько последних занятий (станций) хранить целиком ≈ 50 уроков */
  const DEF = {v: 2, settings: {minutes: 15, eggTarget: 2, rewardName: 'Kinder Überraschung', rewardImg: null, breathSens: 1}, egg: {filled: 0, earned: 0},
    prog: {lesson: 1, cycle: 0, done: [false, false, false, false, false], k: 0, kind: 'general', snd: null},
    /* программа по звукам: list — трудные звуки (родитель), st[код] = {stage, log: [{stage, date}]}, next — чей черёд */
    snd: {list: [], st: {}, next: 0, done: []},          /* done — освоенные звуки (прошли все этапы), в уроки звуков больше не идут */
    /* альбом наклеек: got — имена картинок по порядку получения (повторы — «золотые»), seen — сколько уже показано в альбоме */
    album: {got: [], seen: 0}, sessions: []};
  const P = SA.P = {
    load(){
      let d = null; try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(e){}
      d = Object.assign({}, structuredClone(DEF), d || {});
      d.settings = Object.assign({}, DEF.settings, d.settings || {});
      d.egg = Object.assign({}, DEF.egg, d.egg || {});
      d.prog = Object.assign({}, structuredClone(DEF.prog), d.prog || {});
      d.snd = Object.assign({}, structuredClone(DEF.snd), d.snd || {});
      d.album = Object.assign({}, structuredClone(DEF.album), d.album || {}); if (!Array.isArray(d.album.got)) d.album.got = [];
      return d;
    },
    /* память сайта ≈ 5 МБ (и делится с Emily-game на том же адресе), а урок пишет ≈ 5–8 КБ: старые занятия сжимаются,
       иначе через год-полтора прогресс тихо перестанет сохраняться. Номера занятий не меняются (на них ссылаются записи голоса). */
    save(d){
      if (d.sessions.length - (d.packed || 0) > KEEP + 50) P.pack(d, KEEP);
      try { localStorage.setItem(KEY, JSON.stringify(d)); return true; }
      catch(e){ try { P.pack(d, 40); localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch(e2){ return false; } }
    },
    /* занятия старше последних keep: вместо заданий — итог для паспорта звука (sum) и слова, отмеченные родителем */
    pack(d, keep){
      const upto = Math.max(0, d.sessions.length - keep);
      for (let i = d.packed || 0; i < upto; i++){ const s = d.sessions[i]; if (!s || s.sum) continue;
        const sum = {taps: 0, tapOk: 0, ok: 0, hard: 0};
        for (const it of s.items || []){ if (s.snd && (it.snd !== s.snd || it.stage !== s.stage)) continue;
          if (it.kind === 'tap'){ sum.taps++; if (it.result === 'ok') sum.tapOk++; } else if (it.mark === 'ok') sum.ok++; else if (it.mark === 'hard') sum.hard++; }
        s.sum = sum;
        s.items = (s.items || []).filter(it => it.mark && it.id).map(it => ({id: it.id, kind: it.kind, mark: it.mark}));
      }
      d.packed = Math.max(d.packed || 0, upto);
    },
    settings(){ return P.load().settings; },
    setSetting(k, v){ const d = P.load(); d.settings[k] = v; return P.save(d); },
    reset(){ try { localStorage.removeItem(KEY); } catch(e){} },
    prog(){ return P.load().prog; },
    /* родитель выбирает урок (например, повторить); сделанное в нём обнуляется */
    setLesson(n){ const d = P.load(); d.prog = Object.assign(d.prog, {lesson: n, done: [false, false, false, false, false], kind: 'general', snd: null}); P.save(d); },
    /* ---------- программа по звукам ---------- */
    sndStage(code){ const d = P.load(), S = SA.SOUNDS[code], st = d.snd.st[code]; return st && S.stages.includes(st.stage) ? st.stage : S.stages[0]; },
    /* родитель выбрал трудные звуки. Если текущий урок ещё не начат — он сразу становится уроком нужного звука */
    setSounds(list){
      const d = P.load(); d.snd.list = list.filter(c => SA.SOUNDS[c]);
      d.snd.done = (d.snd.done || []).filter(c => !d.snd.list.includes(c));     /* родитель вернул освоенный звук в занятия */
      for (const c of d.snd.list) if (!d.snd.st[c]) d.snd.st[c] = {stage: SA.SOUNDS[c].stages[0], log: [{stage: SA.SOUNDS[c].stages[0], date: new Date().toISOString()}]};
      if (!d.prog.done.some(Boolean)){ P._plan(d, true); }
      else if (d.prog.kind === 'sound' && !d.snd.list.includes(d.prog.snd)) d.prog.done = [false, false, false, false, false], P._plan(d, true);
      P.save(d);
    },
    master(d, code){
      d.snd.list = d.snd.list.filter(c => c !== code); d.snd.done = [...new Set([...(d.snd.done || []), code])];
      const st = d.snd.st[code]; if (st){ st.mastered = new Date().toISOString(); st.log.push({stage: 'mastered', date: st.mastered}); }
      if (d.prog.kind === 'sound' && d.prog.snd === code && !d.prog.done.some(Boolean)) P._plan(d, true);   /* следующий урок уже был назначен на этот звук */
    },
    setStage(code, stage){ const d = P.load(); const st = d.snd.st[code] = d.snd.st[code] || {log: []}; st.stage = stage; st.log.push({stage, date: new Date().toISOString(), by: 'parent'}); P.save(d); },
    /* какой урок следующий: если есть трудные звуки — два урока звуков, потом один общий (для разнообразия) */
    _plan(d, now){
      const L = d.snd.list;
      if (L.length && (now || d.prog.k % 3 !== 2)){ d.prog.kind = 'sound'; d.prog.snd = L[d.snd.next % L.length]; d.snd.next++; }
      else { d.prog.kind = 'general'; d.prog.snd = null; }
    },
    /* итог звука по урокам: [{lid, stage, ok, hard, tapOk, taps, date}] — по отметкам родителя (в том числе поставленным потом) */
    sndLessons(code){
      const d = P.load(), by = {};
      d.sessions.forEach(s => { if (s.snd !== code) return; const r = by[s.lid] = by[s.lid] || {lid: s.lid, stage: s.stage, ok: 0, hard: 0, tapOk: 0, taps: 0, date: s.date};
        if (s.sum){ for (const k of ['ok', 'hard', 'tapOk', 'taps']) r[k] += s.sum[k] || 0; return; }      /* сжатое старое занятие */
        for (const it of s.items){ if (it.snd !== code || it.stage !== s.stage) continue;
          if (it.kind === 'tap'){ r.taps++; if (it.result === 'ok') r.tapOk++; }
          else if (it.mark === 'ok') r.ok++; else if (it.mark === 'hard') r.hard++; } });
      return Object.values(by).sort((a, b) => a.lid - b.lid);
    },
    /* переход на следующий этап: два урока подряд (с данными) ≥ 80 % (≥ 4 отметок / ≥ 5 ответов на слух) */
    _pass: r => r.stage === 'hoeren' ? r.taps >= 5 && r.tapOk/r.taps >= 0.8 : r.ok + r.hard >= 4 && r.ok/(r.ok + r.hard) >= 0.8,
    _has: r => r.stage === 'hoeren' ? r.taps >= 5 : r.ok + r.hard >= 4,
    /* уроки текущего этапа (с данными, после начала этапа) — для перехода и для паспорта */
    _stageLessons(d, code, cur){
      const since = (d.snd.st[code] && d.snd.st[code].log || []).filter(x => x.stage === cur).slice(-1)[0];
      return P.sndLessons(code).filter(r => r.stage === cur && (!since || r.date >= since.date));
    },
    /* для паспорта: этап i из n, доли ✓ по урокам этапа, сколько хороших уроков подряд ещё нужно */
    sndStatus(code){
      const d = P.load(), S = SA.SOUNDS[code], cur = P.sndStage(code), all = P._stageLessons(d, code, cur), rs = all.filter(P._has);
      const pct = r => r.stage === 'hoeren' ? (r.taps ? r.tapOk/r.taps : null) : (r.ok + r.hard ? r.ok/(r.ok + r.hard) : null);
      const last = rs.slice(-1)[0], need = last && P._pass(last) ? 1 : 2;
      return {cur, i: S.stages.indexOf(cur), n: S.stages.length, lessons: all.slice(-8).map(r => Object.assign({}, r, {pct: pct(r), enough: P._has(r)})), need,
        lastThin: all.length && !P._has(all[all.length - 1]) ? all[all.length - 1] : null, mastered: (d.snd.done || []).includes(code)};
    },
    sndEval(code){
      const d = P.load(), S = SA.SOUNDS[code], cur = P.sndStage(code);
      const rs = P._stageLessons(d, code, cur).filter(P._has), pass = P._pass;
      const last2 = rs.slice(-2);
      if (last2.length === 2 && last2.every(pass)){
        const i = S.stages.indexOf(cur);
        if (i < S.stages.length - 1){ const st = d.snd.st[code]; st.stage = S.stages[i + 1]; st.log.push({stage: st.stage, date: new Date().toISOString()}); P.save(d); return st.stage; }
        /* последний этап («во фразе») пройден — звук освоен: из уроков звуков уходит, в общих уроках повторяется сам */
        if (d.snd.list.includes(code)){ P.master(d, code); P.save(d); return 'mastered'; }
      }
      return null;
    },
    /* отметка родителя «потом» (по записи в родительском разделе) */
    markAt(si, ii, m){ const d = P.load(), it = d.sessions[si] && d.sessions[si].items[ii]; if (!it) return; it.mark = m; P.save(d); const s = d.sessions[si]; if (s.snd) P.sndEval(s.snd); },

    /* один запуск упражнения: {n: урок, ex, date, durSec, completed, items} */
    cur: null,
    begin(lesson, ex, plannedSec){
      const d = P.load();
      P.cur = {n: lesson, ex, idx: d.sessions.length, date: new Date().toISOString(), plannedSec, durSec: 0, completed: false, items: [], lid: d.prog.k};
      if (d.prog.kind === 'sound' && d.prog.snd){ P.cur.snd = d.prog.snd; P.cur.stage = P.sndStage(d.prog.snd); }
      d.sessions.push(P.cur); P.save(d);
      P._t0 = SA.now();
    },
    _flush(){
      if (!P.cur) return;
      P.cur.durSec = Math.round((SA.now() - P._t0)/1000);
      const d = P.load(); d.sessions[P.cur.idx] = P.cur; P.save(d);
    },
    item(rec){ if (!P.cur) return rec; rec.t = Math.round((SA.now() - P._t0)/1000); rec.at = [P.cur.idx, P.cur.items.length]; P.cur.items.push(rec); P._flush(); return rec; },
    mark(rec, m){ if (!rec) return; rec.mark = m; P._flush(); },
    /* упражнение закончено (completed) или прервано */
    end(completed, exIndex){
      if (!P.cur) return;
      P.cur.durSec = Math.round((SA.now() - P._t0)/1000); P.cur.completed = !!completed;
      const d = P.load(); d.sessions[P.cur.idx] = P.cur;
      if (completed) d.prog.done[exIndex] = true;
      P.save(d); P.cur = null;
    },
    /* все 5 упражнений урока сделаны → часть яйца и следующий урок (после последнего — снова 1-й, «сложнее») */
    lessonDone(total){
      const d = P.load();
      d.egg.filled += 1; let full = false;
      if (d.egg.filled >= d.settings.eggTarget){ full = true; d.egg.earned += 1; }
      const was = d.prog, up = was.kind === 'sound' && was.snd ? was.snd : null;
      let n = was.lesson, cycle = was.cycle;
      if (was.kind !== 'sound'){ n++; if (n > total){ n = 1; cycle++; } }
      d.prog = Object.assign(was, {lesson: n, cycle, done: [false, false, false, false, false], k: (was.k || 0) + 1});
      P._plan(d);
      P.save(d);
      const stageUp = up ? P.sndEval(up) : null;
      return {full, filled: d.egg.filled, target: d.settings.eggTarget, stageUp};
    },
    emptyEgg(){ const d = P.load(); d.egg.filled = 0; P.save(d); },
    /* наклейка за станцию: случайная ещё не полученная из набора pool; все собраны — случайный повтор («золотая») */
    albumAdd(pool){
      const d = P.load(), got = d.album.got, fresh = pool.filter(n => !got.includes(n));
      if (!pool.length) return null;
      const name = fresh.length ? SA.pick(fresh) : SA.pick(pool);
      got.push(name); P.save(d);
      return {name, gold: !fresh.length, count: got.length};
    },
    albumSeen(){ const d = P.load(); if (d.album.seen !== d.album.got.length){ d.album.seen = d.album.got.length; P.save(d); } }
  };
  /* Записи попыток Эмили — только на этом устройстве (IndexedDB), чтобы родитель мог послушать и отметить потом.
     Хранятся последние 120; ключ — «номер запуска:номер задания». */
  const DB = () => new Promise((res, rej) => { const r = indexedDB.open('sa-rec', 1); r.onupgradeneeded = () => r.result.createObjectStore('rec'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const tx = async (mode, fn) => { const db = await DB(); return new Promise((res, rej) => { const t = db.transaction('rec', mode), st = t.objectStore('rec'); const out = fn(st); t.oncomplete = () => res(out && out.result); t.onerror = () => rej(t.error); }); };
  SA.Rec = {
    async put(key, blob){ try { await tx('readwrite', st => st.put(blob, key)); const keys = await tx('readonly', st => st.getAllKeys());
      const sorted = keys.sort((a, b) => { const [a1, a2] = a.split(':').map(Number), [b1, b2] = b.split(':').map(Number); return a1 - b1 || a2 - b2; });
      if (sorted.length > 120) await tx('readwrite', st => { sorted.slice(0, sorted.length - 120).forEach(k => st.delete(k)); }); } catch(e){} },
    async get(key){ try { return await tx('readonly', st => st.get(key)); } catch(e){ return null; } },
    async keys(){ try { return await tx('readonly', st => st.getAllKeys()); } catch(e){ return []; } },
    async clear(){ try { await tx('readwrite', st => st.clear()); } catch(e){} }
  };
})();
