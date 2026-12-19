// Автопрохождение уроков (быстрый режим): сначала python3 -m http.server 8765 в корне, потом
//   node tools/test/lessons_test.js [уроки через запятую] [quick: 1|0] [круг]   (нужен playwright)
const { chromium } = require('playwright');
const lessons = (process.argv[2] || '1,2,3,4,5,6,7,8,9,10').split(',').map(Number);
const quick = process.argv[3] !== '0', cycle = +(process.argv[4] || 0);
(async () => {
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 844, height: 390 } });
  const errs = [], said = [];
  pg.on('pageerror', e => errs.push('PAGEERR ' + e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/favicon|mp3|404|Failed to load resource/.test(m.text())) errs.push('CONSOLE ' + m.text()); });
  await pg.goto('http://localhost:' + (process.env.PORT || 8765) + '/index.html?auto=1&speed=6');
  await pg.waitForFunction(() => SA.A && SA.A.LINES && Object.keys(SA.A.LINES).length > 100, null, { timeout: 30000 });
  await pg.evaluate(({ quick }) => { SA.P.setSetting('quick', quick); const o = SA.A.say; window.__said = []; SA.A.say = (k, opt) => { window.__said.push(k); if (!SA.A.LINES[k]) window.__said.push('!MISSING ' + k); return o(k, opt); }; }, { quick });
  await pg.evaluate(() => SA.$("#go").click());
  for (const n of lessons) {
    await pg.evaluate(({ n, cycle }) => { SA.P.setLesson(n); const d = SA.P.load(); d.prog.cycle = cycle; SA.P.save(d); SA.openMap(); }, { n, cycle });
    const t0 = Date.now();
    for (let i = 0; i < 5; i++) {
      const before = await pg.evaluate(() => window.__exDone || 0);
      await pg.evaluate(i => SA.$('#stations').querySelectorAll('.st')[i].click(), i);
      try { await pg.waitForFunction(b => (window.__exDone || 0) > b, before, { timeout: 400000 }); }
      catch (e) { errs.push(`TIMEOUT lesson ${n} station ${i}`); await pg.screenshot({ path: `timeout_${n}_${i}.png` }); break; }
    }
    const pr = await pg.evaluate(() => SA.P.prog());
    console.log(`урок ${n}: ${Math.round((Date.now() - t0) / 1000)} с, следующий ${pr.lesson}`);
  }
  const s = await pg.evaluate(() => window.__said);
  console.log('MISSING:', [...new Set(s.filter(x => x.startsWith('!')))].join(' ') || 'нет');
  console.log(errs.length ? errs.join('\n') : 'ошибок нет');
  await br.close();
})();
