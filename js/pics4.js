/* Картинки (часть 4): предметы, действия (v_…: одна и та же девочка с хвостиками) и значки ответа «да» / «ерунда».
   SVG 200×200, тот же стиль, что в pics.js и pics2.js. */
SA.addPics(null, ({S, eye, svg}) => {
  const SKIN = '#ffe0c8', HAIR = '#8a5a3b', DRESS = '#ff7aa8', INK = '#4a3550';
  /* голова девочки: хвостики с резинками, чёлка. face — что нарисовать на лице (глаза, рот) */
  const head = (x, y, face, r = 34) => `<circle cx="${x - r - 6}" cy="${y - 6}" r="${r*.42}" fill="${HAIR}" ${S}/><circle cx="${x + r + 6}" cy="${y - 6}" r="${r*.42}" fill="${HAIR}" ${S}/>
    <circle cx="${x - r + 2}" cy="${y - 10}" r="5" fill="#ffd84d" stroke="${INK}" stroke-width="3"/><circle cx="${x + r - 2}" cy="${y - 10}" r="5" fill="#ffd84d" stroke="${INK}" stroke-width="3"/>
    <circle cx="${x}" cy="${y}" r="${r}" fill="${SKIN}" ${S}/><path d="M${x - r} ${y - 4} q0 -${r + 4} ${r} -${r + 2} q${r} -2 ${r} ${r + 2} q-${r*.5} -${r*.55} -${r} -${r*.5} q-${r*.5} -.05 -${r} ${r*.5} z" fill="${HAIR}" ${S}/>${face}`;
  const cheeks = (x, y) => `<circle cx="${x - 20}" cy="${y + 12}" r="6" fill="#ffb3c7"/><circle cx="${x + 20}" cy="${y + 12}" r="6" fill="#ffb3c7"/>`;
  const eyes = (x, y) => eye(x - 13, y + 2, 5) + eye(x + 13, y + 2, 5);
  const shut = (x, y, up) => `<path d="M${x - 20} ${y + 2} q7 ${up ? -8 : 8} 14 0 M${x + 6} ${y + 2} q7 ${up ? -8 : 8} 14 0" fill="none" ${S} stroke-width="4"/>`;
  const smile = (x, y) => `<path d="M${x - 10} ${y + 16} q10 10 20 0" fill="none" ${S} stroke-width="4"/>`;
  const limb = (d, col = SKIN) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dress = (x, y, w = 30, h = 56) => `<path d="M${x - 14} ${y} h28 l${w - 14} ${h} h-${w*2} z" fill="${DRESS}" ${S}/>`;
  const shoe = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="7" fill="#5aa9ff" ${S} stroke-width="4"/>`;
  const note = (x, y, c = '#b06cff') => `<g fill="${c}" stroke="${INK}" stroke-width="3"><ellipse cx="${x}" cy="${y}" rx="8" ry="6"/><path d="M${x + 7} ${y} v-24 l12 4" fill="none" stroke-width="5" stroke-linecap="round"/></g>`;
  return {
    /* ---------- предметы ---------- */
    lolli: () => svg(`<rect x="94" y="100" width="12" height="86" rx="6" fill="#fff" ${S}/><circle cx="100" cy="72" r="56" fill="#ff7a9a" ${S}/><path d="M100 72 q0 -18 18 -18 q22 0 22 22 q0 30 -34 32 q-40 0 -40 -38 q0 -34 36 -38" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`),
    leiter: () => svg(`<path d="M62 14 L50 188 M138 14 L150 188" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M62 14 L50 188 M138 14 L150 188" fill="none" stroke="#c9843e" stroke-width="13" stroke-linecap="round"/>
      ${[42, 78, 114, 150].map(y => `<path d="M58 ${y} H142" stroke="${INK}" stroke-width="18" stroke-linecap="round"/><path d="M58 ${y} H142" stroke="#e8b02e" stroke-width="9" stroke-linecap="round"/>`).join('')}`),
    koch: () => svg(`<path d="M44 196 q4 -50 56 -52 q52 2 56 52 z" fill="#fff" ${S}/><circle cx="92" cy="170" r="4" fill="${INK}"/><circle cx="92" cy="186" r="4" fill="${INK}"/><circle cx="100" cy="106" r="40" fill="${SKIN}" ${S}/>
      <path d="M62 74 q-30 -6 -24 -32 q6 -22 30 -16 q10 -22 32 -22 q22 0 32 22 q24 -6 30 16 q6 26 -24 32 v14 h-76 z" fill="#fff" ${S}/><path d="M62 74 h76" ${S} stroke-width="4"/>
      ${eye(86, 102, 5)}${eye(114, 102, 5)}<path d="M82 122 q18 -12 36 0 q-18 4 -36 0 z" fill="#6b3a1e" ${S} stroke-width="3"/><path d="M90 130 q10 8 20 0" fill="none" ${S} stroke-width="4"/>`),
    becher: () => svg(`<path d="M144 70 q40 0 40 34 q0 34 -44 34" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M144 70 q40 0 40 34 q0 34 -44 34" fill="none" stroke="#5aa9ff" stroke-width="10" stroke-linecap="round"/>
      <path d="M34 40 h118 l-10 126 q-2 14 -16 14 h-66 q-14 0 -16 -14 z" fill="#5aa9ff" ${S}/><ellipse cx="93" cy="40" rx="59" ry="12" fill="#ffe7c2" ${S}/><path d="M44 92 h98 l-2 26 h-94 z" fill="#ffd84d" opacity=".9"/>`),
    kirsche: () => svg(`<path d="M68 126 Q76 50 122 26 Q136 60 136 118" fill="none" ${S} stroke="#4a8f3e" stroke-width="7"/><path d="M122 26 q30 -18 56 4 q-28 22 -56 -4 z" fill="#7bd36a" ${S}/>
      <circle cx="64" cy="146" r="38" fill="#e8303e" ${S}/><circle cx="138" cy="140" r="38" fill="#e8303e" ${S}/><ellipse cx="50" cy="132" rx="8" ry="12" fill="#fff" opacity=".6"/><ellipse cx="124" cy="126" rx="8" ry="12" fill="#fff" opacity=".6"/>`),
    koffer: () => svg(`<path d="M74 58 v-22 q0 -10 10 -10 h32 q10 0 10 10 v22" fill="none" ${S} stroke-width="11"/><rect x="18" y="58" width="164" height="120" rx="16" fill="#c9843e" ${S}/>
      <path d="M56 58 v120 M144 58 v120" stroke="#8a4a2b" stroke-width="14"/><path d="M56 58 v120 M144 58 v120" stroke="${INK}" stroke-width="3" transform="translate(-9 0)"/><path d="M56 58 v120 M144 58 v120" stroke="${INK}" stroke-width="3" transform="translate(9 0)"/>
      <rect x="86" y="100" width="28" height="22" rx="5" fill="#ffd84d" ${S} stroke-width="4"/><rect x="18" y="58" width="164" height="120" rx="16" fill="none" ${S}/>`),
    kamm: () => svg(`<path d="M22 60 q0 -18 18 -18 h120 q18 0 18 18 v24 h-156 z" fill="#ff7a9a" ${S}/>${[28, 46, 64, 82, 100, 118, 136, 154].map(x => `<path d="M${x} 84 h14 v66 q0 8 -7 8 q-7 0 -7 -8 z" fill="#ff7a9a" ${S} stroke-width="4"/>`).join('')}<path d="M22 84 h156" ${S}/>`),
    kerze: () => svg(`<path d="M100 14 q30 34 16 58 q-8 12 -16 12 q-8 0 -16 -12 q-14 -24 16 -58 z" fill="#ffb020" ${S}/><path d="M100 46 q12 16 6 28 q-3 6 -6 6 q-3 0 -6 -6 q-6 -12 6 -28 z" fill="#ffd84d"/>
      <path d="M100 84 v14" ${S}/><path d="M70 98 q14 -8 30 0 q16 8 30 0 v84 h-60 z" fill="#ff5a5a" ${S}/><path d="M86 102 q-4 22 4 34" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/><ellipse cx="100" cy="184" rx="52" ry="10" fill="#ffd84d" ${S}/>`),
    glas: () => svg(`<path d="M46 22 h108 l-14 150 q-1 10 -11 10 h-58 q-10 0 -11 -10 z" fill="#e8f6ff" ${S}/><path d="M52 84 h96 l-8 86 q-1 6 -7 6 h-66 q-6 0 -7 -6 z" fill="#8fd6ff"/><path d="M52 84 h96" stroke="#5aa9ff" stroke-width="5"/>
      <path d="M66 40 l6 100" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/><path d="M46 22 h108 l-14 150 q-1 10 -11 10 h-58 q-10 0 -11 -10 z" fill="none" ${S}/>`),
    geschenk: () => svg(`<path d="M100 62 q-46 -50 -58 -22 q-8 22 58 22 z M100 62 q46 -50 58 -22 q8 22 -58 22 z" fill="#ffd84d" ${S}/><rect x="30" y="92" width="140" height="92" rx="6" fill="#ff5a5a" ${S}/><rect x="20" y="62" width="160" height="34" rx="8" fill="#ff7a9a" ${S}/>
      <rect x="88" y="62" width="24" height="122" fill="#ffd84d" ${S} stroke-width="4"/>`),
    dino: () => svg(`<path d="M34 172 q-26 -10 -24 -40 q28 0 50 16" fill="#57c26a" ${S}/><path d="M52 176 q-12 -74 34 -80 l8 -34 q4 -42 46 -42 q46 0 46 36 q0 28 -40 28 h-10 l-2 30 q20 30 6 62 z" fill="#7bd36a" ${S}/>
      <path d="M76 176 v14 h24 v-14 M112 176 v14 h24 v-14" fill="#57c26a" ${S}/><path d="M92 68 l-16 -6 l8 18 l-18 0 l12 16 l-16 6" fill="none" ${S} stroke="#e8752e" stroke-width="7"/>
      ${eye(146, 44, 7)}<circle cx="174" cy="50" r="3" fill="${INK}"/><path d="M146 72 q18 6 36 -6" fill="none" ${S} stroke-width="4"/><path d="M110 122 q10 6 14 -2" fill="none" ${S}/><ellipse cx="96" cy="150" rx="20" ry="24" fill="#d8f5b8"/>`),
    tiger: () => svg(`<circle cx="52" cy="52" r="22" fill="#ff9a2e" ${S}/><circle cx="148" cy="52" r="22" fill="#ff9a2e" ${S}/><circle cx="52" cy="54" r="9" fill="#ffc6d4"/><circle cx="148" cy="54" r="9" fill="#ffc6d4"/><circle cx="100" cy="106" r="66" fill="#ff9a2e" ${S}/>
      <path d="M100 42 v26 M80 46 l6 22 M120 46 l-6 22 M36 96 l26 6 M38 120 l24 -2 M164 96 l-26 6 M162 120 l-24 -2" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
      <ellipse cx="100" cy="132" rx="34" ry="26" fill="#fff" ${S} stroke-width="4"/>${eye(78, 98, 8)}${eye(122, 98, 8)}<path d="M90 118 h20 l-10 12 z" fill="#ff7a9a" ${S} stroke-width="4"/><path d="M100 130 v8 q-10 12 -20 4 M100 138 q10 12 20 4" fill="none" ${S} stroke-width="4"/>`),
    telefon: () => svg(`<rect x="52" y="10" width="96" height="180" rx="18" fill="#3b2a4f" ${S}/><rect x="62" y="30" width="76" height="130" rx="4" fill="#8fd6ff"/><circle cx="100" cy="174" r="8" fill="#b9aec8"/>
      ${[[70, 40, '#ff5a5a'], [104, 40, '#ffd84d'], [70, 74, '#7bd36a'], [104, 74, '#b06cff'], [70, 108, '#ff9a4d'], [104, 108, '#fff']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="26" height="26" rx="7" fill="${c}" stroke="${INK}" stroke-width="3"/>`).join('')}`),
    nest: () => svg(`<ellipse cx="76" cy="96" rx="24" ry="30" fill="#bfe9ff" ${S}/><ellipse cx="124" cy="96" rx="24" ry="30" fill="#fff" ${S}/><ellipse cx="100" cy="88" rx="24" ry="30" fill="#d8f5ff" ${S}/>
      <path d="M16 106 q84 30 168 0 q-4 70 -84 70 q-80 0 -84 -70 z" fill="#a8774b" ${S}/><path d="M30 126 q30 14 60 6 M60 150 q40 12 84 -8 M100 128 q40 6 70 -10 M40 140 l30 22 M130 136 l-20 28 M150 124 l10 26" fill="none" stroke="#6b3a1e" stroke-width="5" stroke-linecap="round"/>`),
    muetze: () => svg(`<circle cx="100" cy="34" r="24" fill="#fff" ${S}/><path d="M34 140 q0 -90 66 -90 q66 0 66 90 z" fill="#5aa9ff" ${S}/><path d="M44 96 q56 -24 112 0 M52 68 q48 -22 96 0" fill="none" stroke="#ffd84d" stroke-width="9"/>
      <rect x="22" y="130" width="156" height="42" rx="18" fill="#ff5a5a" ${S}/><path d="M50 136 v30 M76 136 v30 M100 136 v30 M124 136 v30 M150 136 v30" stroke="${INK}" stroke-width="3" opacity=".5"/><path d="M34 140 q0 -90 66 -90 q66 0 66 90" fill="none" ${S}/>`),
    pinguin: () => svg(`<path d="M52 176 q-14 -4 -10 -14 l24 -6 M148 176 q14 -4 10 -14 l-24 -6" fill="#ffb020" ${S}/><path d="M44 88 q-28 30 -22 62 q20 -14 30 -34 z M156 88 q28 30 22 62 q-20 -14 -30 -34 z" fill="#3b2a4f" ${S}/>
      <path d="M100 14 q58 0 58 84 q0 80 -58 80 q-58 0 -58 -80 q0 -84 58 -84 z" fill="#3b2a4f" ${S}/><path d="M100 54 q-14 -16 -28 -4 q-14 14 -10 50 q2 66 38 66 q36 0 38 -66 q4 -36 -10 -50 q-14 -12 -28 4 z" fill="#fff"/>
      ${eye(80, 70, 7)}${eye(120, 70, 7)}<path d="M86 86 h28 l-14 18 z" fill="#ffb020" ${S} stroke-width="4"/>`),
    bagger: () => svg(`<path d="M96 96 L128 30 L172 62" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/><path d="M96 96 L128 30 L172 62" fill="none" stroke="#ffb020" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M158 60 h30 q4 40 -30 38 z" fill="#a6adb6" ${S}/><path d="M22 116 v-52 q0 -8 8 -8 h46 q8 0 10 8 l12 52 z" fill="#ffd84d" ${S}/><rect x="34" y="68" width="38" height="28" rx="4" fill="#bfe6ff" ${S} stroke-width="4"/>
      <rect x="14" y="110" width="110" height="26" rx="6" fill="#ffb020" ${S}/><rect x="8" y="140" width="130" height="42" rx="21" fill="#3b2a4f" ${S}/><circle cx="32" cy="161" r="10" fill="#b9aec8"/><circle cx="73" cy="161" r="10" fill="#b9aec8"/><circle cx="114" cy="161" r="10" fill="#b9aec8"/>`),
    brille: () => svg(`<path d="M24 92 L8 62 M176 92 L192 62" fill="none" ${S} stroke="#b06cff" stroke-width="9"/><circle cx="58" cy="104" r="40" fill="#d8f0ff" stroke="#b06cff" stroke-width="13"/><circle cx="142" cy="104" r="40" fill="#d8f0ff" stroke="#b06cff" stroke-width="13"/>
      <path d="M96 96 q4 -10 8 0" fill="none" stroke="#b06cff" stroke-width="11" stroke-linecap="round"/><path d="M40 92 q6 -14 20 -16 M124 92 q6 -14 20 -16" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
      <circle cx="58" cy="104" r="47" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="142" cy="104" r="47" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="58" cy="104" r="33" fill="none" stroke="${INK}" stroke-width="3"/><circle cx="142" cy="104" r="33" fill="none" stroke="${INK}" stroke-width="3"/>`),
    jacke: () => svg(`<path d="M62 30 L18 70 L30 150 L56 142 L52 96 z M138 30 L182 70 L170 150 L144 142 L148 96 z" fill="#ffb020" ${S}/><path d="M62 30 q38 22 76 0 l12 70 v82 h-100 v-82 z" fill="#ffd84d" ${S}/>
      <path d="M100 44 v138" ${S}/><path d="M62 30 q18 34 38 30 q20 4 38 -30 q-38 18 -76 0 z" fill="#ff9a4d" ${S}/><circle cx="110" cy="84" r="5" fill="${INK}"/><circle cx="110" cy="112" r="5" fill="${INK}"/><circle cx="110" cy="140" r="5" fill="${INK}"/>
      <path d="M62 140 h22 v18 h-22 z M116 140 h22 v18 h-22 z" fill="#ffb020" ${S} stroke-width="4"/>`),
    stern: () => svg(`<path d="M100 12 L126 70 L190 78 L142 122 L156 186 L100 152 L44 186 L58 122 L10 78 L74 70 Z" fill="#ffd84d" ${S}/>${eye(82, 98, 6)}${eye(118, 98, 6)}<path d="M84 118 q16 14 32 0" fill="none" ${S} stroke-width="4"/>`),
    wind: () => svg(`<path d="M40 118 q-32 0 -28 -32 q4 -26 34 -24 q6 -40 46 -40 q42 0 50 38 q30 -6 34 24 q2 34 -34 34 z" fill="#dfe6f5" ${S}/>
      <path d="M52 76 q8 -8 16 0 M94 72 q8 -8 16 0" fill="none" ${S} stroke-width="4"/><circle cx="52" cy="96" r="8" fill="#ffb3c7"/><circle cx="118" cy="94" r="8" fill="#ffb3c7"/><ellipse cx="84" cy="100" rx="9" ry="10" fill="${INK}"/>
      <path d="M72 128 q-6 26 -34 28 M88 132 q0 34 -24 50 M106 130 q14 30 0 56 M124 124 q30 18 26 54 M144 118 q34 8 42 34" fill="none" stroke="#8fd6ff" stroke-width="8" stroke-linecap="round"/>`),

    /* ---------- действия: одна и та же девочка ---------- */
    v_schlafen: () => svg(`<path d="M150 14 q-26 8 -22 34 q4 22 30 22 q-34 14 -48 -18 q-8 -34 40 -38 z" fill="#ffd84d" ${S} stroke-width="4"/><circle cx="174" cy="30" r="4" fill="#ffd84d"/><circle cx="186" cy="62" r="3" fill="#ffd84d"/>
      <rect x="8" y="150" width="184" height="26" rx="8" fill="#a8774b" ${S}/><rect x="6" y="84" width="16" height="92" rx="7" fill="#a8774b" ${S}/><rect x="180" y="124" width="14" height="52" rx="6" fill="#a8774b" ${S}/>
      <rect x="22" y="96" width="82" height="50" rx="22" fill="#fff" ${S}/>${head(66, 106, shut(66, 106) + cheeks(66, 106) + `<ellipse cx="66" cy="124" rx="5" ry="4" fill="${INK}"/>`, 30)}
      <path d="M78 150 v-10 q4 -30 34 -30 h50 q22 0 22 20 v20 z" fill="#5aa9ff" ${S}/><path d="M104 130 l10 10 l10 -10 l10 10 l10 -10 l10 10 l10 -10" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`),
    v_essen: () => svg(`${dress(100, 96, 40, 60)}${head(100, 60, eyes(100, 58) + cheeks(100, 58) + `<ellipse cx="104" cy="80" rx="9" ry="8" fill="#8a2b3e" ${S} stroke-width="3"/>`)}
      <rect x="4" y="150" width="192" height="46" rx="6" fill="#c9843e" ${S}/><ellipse cx="62" cy="152" rx="52" ry="15" fill="#fff" ${S}/><path d="M24 148 q8 -30 38 -30 q30 0 38 30 z" fill="#ffb020" ${S}/><circle cx="50" cy="134" r="5" fill="#7bd36a"/><circle cx="72" cy="138" r="5" fill="#ff5a5a"/>
      ${limb('M124 108 q34 14 24 -6 L128 88')}<path d="M130 92 L112 82" ${S} stroke="#a6adb6" stroke-width="7"/><ellipse cx="108" cy="80" rx="10" ry="7" fill="#ffb020" ${S} stroke-width="4"/>${limb('M78 108 q-4 14 14 38')}`),
    v_trinken: () => svg(`${dress(100, 112, 40, 80)}${limb('M76 122 q-22 20 -14 50')}${head(100, 76, shut(100, 72) + cheeks(100, 72))}
      <path d="M96 96 L132 46 L166 70 L128 118 q-18 6 -32 -22 z" fill="#e8f6ff" ${S}/><path d="M104 96 L122 70 L152 86 L126 114 q-12 2 -22 -18 z" fill="#ff9a4d"/><path d="M96 96 L132 46 L166 70 L128 118 q-18 6 -32 -22 z" fill="none" ${S}/>
      ${limb('M124 126 q40 6 28 -34')}`),
    v_lachen: () => svg(`${limb('M72 132 L34 96')}${limb('M128 132 L166 96')}${dress(100, 114, 40, 78)}${head(100, 70, shut(100, 62, true) + cheeks(100, 64) + `<path d="M76 78 q24 6 48 0 q-4 26 -24 26 q-20 0 -24 -26 z" fill="#8a2b3e" ${S} stroke-width="4"/><path d="M82 80 q18 5 36 0 l-2 8 q-16 4 -32 0 z" fill="#fff"/><path d="M90 98 q10 -8 20 0 q-10 8 -20 0 z" fill="#ff7a9a"/>`, 40)}
      <path d="M22 44 l10 10 M14 70 h14 M178 44 l-10 10 M186 70 h-14" stroke="#ffb020" stroke-width="7" stroke-linecap="round"/>`),
    v_weinen: () => svg(`${dress(100, 114, 40, 78)}${head(100, 70, `<path d="M72 60 l18 8 M128 60 l-18 8" ${S} stroke-width="4"/><path d="M74 74 q8 -8 16 0 M110 74 q8 -8 16 0" fill="none" ${S} stroke-width="4"/><path d="M80 104 q20 -26 40 0 q-20 8 -40 0 z" fill="#8a2b3e" ${S}/>`, 40)}
      <path d="M78 82 q-10 16 0 22 q10 -6 0 -22 z M122 82 q-10 16 0 22 q10 -6 0 -22 z" fill="#5aa9ff" stroke="${INK}" stroke-width="3"/><path d="M62 112 q-10 18 0 24 q10 -6 0 -24 z M138 112 q-10 18 0 24 q10 -6 0 -24 z M44 142 q-8 14 0 19 q8 -5 0 -19 z M156 142 q-8 14 0 19 q8 -5 0 -19 z" fill="#5aa9ff" stroke="${INK}" stroke-width="3"/>
      ${limb('M76 128 q-20 14 -8 34')}${limb('M124 128 q20 14 8 34')}<ellipse cx="100" cy="192" rx="60" ry="6" fill="#8fd6ff"/>`),
    v_springen: () => svg(`<ellipse cx="100" cy="188" rx="46" ry="7" fill="#d9cfe6"/><path d="M40 168 v-18 M160 168 v-18 M24 160 v-12 M176 160 v-12" stroke="#b9aec8" stroke-width="6" stroke-linecap="round"/>
      ${limb('M88 126 q-26 6 -22 28')}${limb('M112 126 q26 6 22 28')}${shoe(62, 156)}${shoe(138, 156)}${limb('M78 86 L40 46')}${limb('M122 86 L160 46')}${dress(100, 78, 34, 54)}
      ${head(100, 46, eyes(100, 44) + cheeks(100, 44) + `<path d="M88 58 q12 14 24 0 z" fill="#8a2b3e" ${S} stroke-width="3"/>`, 30)}`),
    v_laufen: () => svg(`<path d="M8 96 h30 M2 122 h34 M12 148 h26" stroke="#b9aec8" stroke-width="7" stroke-linecap="round"/><ellipse cx="106" cy="190" rx="60" ry="6" fill="#d9cfe6"/>
      ${limb('M100 140 L62 150 L44 176')}${limb('M112 140 L146 160 L168 150')}${shoe(40, 180)}${shoe(174, 146)}${limb('M96 96 L64 116 L56 92')}
      <g transform="rotate(12 110 100)">${dress(110, 84, 32, 60)}</g>${limb('M118 96 L150 104 L160 80')}${head(122, 50, eyes(126, 48) + cheeks(126, 48) + smile(126, 48), 30)}`),
    v_winken: () => svg(`${limb('M76 128 q-20 14 -10 40')}${dress(100, 114, 40, 78)}${limb('M124 126 L150 104 L156 50')}<circle cx="158" cy="38" r="15" fill="${SKIN}" ${S} stroke-width="4"/><path d="M150 28 v-12 M158 24 v-14 M166 28 v-12" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M150 28 v-12 M158 24 v-14 M166 28 v-12" stroke="${SKIN}" stroke-width="6" stroke-linecap="round"/>
      <path d="M128 22 q-10 14 0 30 M188 22 q10 14 0 30" fill="none" stroke="#ffb020" stroke-width="6" stroke-linecap="round"/>${head(92, 70, eyes(92, 68) + cheeks(92, 68) + smile(92, 68), 38)}`),
    v_malen: () => svg(`<path d="M120 190 L146 36 M196 190 L170 36" stroke="#a8774b" stroke-width="8" stroke-linecap="round"/><rect x="112" y="30" width="84" height="104" rx="4" fill="#fff" ${S}/>
      <circle cx="170" cy="62" r="14" fill="#ffd84d"/><path d="M118 128 q20 -40 40 -14 q16 -20 32 14 z" fill="#7bd36a"/><path d="M128 84 q10 -12 22 0" fill="none" stroke="#ff5a5a" stroke-width="7" stroke-linecap="round"/>
      ${limb('M48 136 q-22 16 -12 40')}${dress(62, 122, 36, 70)}${head(60, 82, eyes(64, 80) + cheeks(64, 80) + smile(64, 80), 32)}${limb('M84 132 L118 110')}
      <path d="M108 122 L140 92" ${S} stroke="#c9843e" stroke-width="8"/><path d="M138 94 l12 -12 q6 -2 4 4 l-10 14 z" fill="#ff5a5a" ${S} stroke-width="3"/>`),
    v_singen: () => svg(`${note(26, 60)}${note(160, 44, '#ff5a5a')}${note(170, 100, '#5aa9ff')}${note(18, 112, '#7bd36a')}${dress(100, 118, 40, 76)}${limb('M76 130 q-26 6 -30 -18')}
      ${head(100, 72, shut(100, 64, true) + cheeks(100, 68) + `<ellipse cx="100" cy="92" rx="13" ry="15" fill="#8a2b3e" ${S} stroke-width="4"/><path d="M91 100 q9 -8 18 0 q-9 8 -18 0 z" fill="#ff7a9a"/>`, 40)}
      ${limb('M124 132 q14 0 12 -14')}<rect x="128" y="96" width="14" height="30" rx="5" fill="#3b2a4f" ${S} stroke-width="3" transform="rotate(-20 135 111)"/><circle cx="128" cy="94" r="12" fill="#a6adb6" ${S} stroke-width="4"/>`),

    /* ---------- значки ответа ---------- */
    ja: () => svg(`<circle cx="100" cy="100" r="84" fill="#57c26a" ${S}/><circle cx="100" cy="100" r="68" fill="#7bd36a"/>${eye(72, 70, 9)}${eye(128, 70, 9)}<path d="M52 108 L88 146 L150 86" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/><path d="M52 108 L88 146 L150 86" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`),
    quatsch: () => svg(`<circle cx="30" cy="92" r="26" fill="#ff7a2e" ${S}/><circle cx="170" cy="92" r="26" fill="#ff7a2e" ${S}/><circle cx="44" cy="56" r="22" fill="#ff7a2e" ${S}/><circle cx="156" cy="56" r="22" fill="#ff7a2e" ${S}/>
      <circle cx="100" cy="108" r="66" fill="#fff5e0" ${S}/><path d="M72 46 L100 6 L128 46 z" fill="#5aa9ff" ${S}/><circle cx="100" cy="8" r="9" fill="#ffd84d" ${S} stroke-width="4"/>
      <path d="M70 74 v28 M56 88 h28" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>${eye(126, 88, 12)}<path d="M112 66 q14 -12 28 0" fill="none" ${S} stroke-width="4"/>
      <circle cx="100" cy="114" r="16" fill="#ff3b4e" ${S}/><path d="M62 134 q38 26 76 0" fill="none" ${S}/><path d="M86 144 h30 v22 q0 16 -15 16 q-15 0 -15 -16 z" fill="#ff7a9a" ${S} stroke-width="4"/><path d="M101 146 v20" stroke="${INK}" stroke-width="3"/>`)
  };
});
