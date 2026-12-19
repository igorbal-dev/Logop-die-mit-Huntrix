/* Картинки новых слов (уроки 6–10, языковые игры). SVG 200×200, тот же стиль, что в pics.js / pics2.js. */
SA.addPics(null, ({S, eye, svg}) => ({
  hase: () => svg(`<ellipse cx="76" cy="50" rx="15" ry="44" fill="#d9d2dc" ${S} transform="rotate(-8 76 50)"/><ellipse cx="124" cy="50" rx="15" ry="44" fill="#d9d2dc" ${S} transform="rotate(8 124 50)"/>
    <ellipse cx="76" cy="52" rx="6" ry="30" fill="#ffb3c7" transform="rotate(-8 76 52)"/><ellipse cx="124" cy="52" rx="6" ry="30" fill="#ffb3c7" transform="rotate(8 124 52)"/>
    <ellipse cx="100" cy="128" rx="56" ry="50" fill="#d9d2dc" ${S}/>${eye(80, 114, 8)}${eye(120, 114, 8)}<ellipse cx="100" cy="134" rx="8" ry="6" fill="#ff7a9a" stroke-width="3" ${S}/>
    <path d="M100 140 v8 q-8 8 -14 2 M100 148 q8 8 14 2" fill="none" stroke-width="4" ${S}/><rect x="92" y="152" width="16" height="16" rx="3" fill="#fff" stroke-width="3" ${S}/><path d="M100 152 v16" stroke-width="3" ${S}/>
    <path d="M72 138 h-30 M72 146 l-28 8 M128 138 h30 M128 146 l28 8" stroke-width="3" ${S}/>`),
  hahn: () => svg(`<path d="M52 150 q-44 -20 -34 -80 q20 16 30 40 q-6 -40 10 -60 q16 30 14 70 z" fill="#3fae6a" ${S}/><path d="M34 96 q10 20 20 30" fill="none" stroke="#ffd84d" stroke-width="6" stroke-linecap="round"/>
    <path d="M60 150 q-10 -50 40 -56 q20 -4 22 -40 q4 -30 30 -28 q24 4 22 32 q-2 60 -20 84 q-16 22 -50 22 q-34 0 -44 -14 z" fill="#f2a03a" ${S}/>
    <path d="M124 30 q-6 -22 10 -22 q8 0 10 10 q8 -12 18 -4 q8 8 0 16 q14 0 12 14 z" fill="#ff3b3b" stroke-width="4" ${S}/>
    <path d="M172 62 l24 8 l-24 10 z" fill="#ffd84d" stroke-width="4" ${S}/><path d="M160 82 q6 22 -8 26 q-10 -8 -4 -26 z" fill="#ff3b3b" stroke-width="4" ${S}/>${eye(154, 56, 6)}
    <path d="M84 120 q30 -14 44 14 q-30 14 -44 -14 z" fill="#d9772b" stroke-width="4" ${S}/><path d="M96 164 v24 l-12 6 M96 188 l12 6 M124 164 v24 l-12 6 M124 188 l12 6" fill="none" stroke="#e8752e" stroke-width="6" ${S}/>`),
  tonne: () => svg(`<path d="M46 34 h108 q20 66 0 132 h-108 q-20 -66 0 -132 z" fill="#c98a4b" ${S}/><path d="M76 34 q-10 66 0 132 M124 34 q10 66 0 132 M100 34 v132" fill="none" stroke="#8a5a2b" stroke-width="4"/>
    <path d="M40 62 h120 M36 138 h128" stroke="#7a8794" stroke-width="12" stroke-linecap="round"/><path d="M40 62 h120 M36 138 h128" fill="none" stroke-width="3" ${S} opacity=".0"/>
    <ellipse cx="100" cy="34" rx="54" ry="12" fill="#e0aa6a" ${S}/>`),
  hose: () => svg(`<path d="M50 24 h100 l14 156 h-50 l-14 -96 l-14 96 h-50 z" fill="#4a7fd6" ${S}/><path d="M50 24 h100 l2 22 h-104 z" fill="#3a66b3" ${S}/><circle cx="100" cy="35" r="6" fill="#ffd84d" stroke-width="3" ${S}/>
    <path d="M62 56 q4 18 22 20 M138 56 q-4 18 -22 20 M100 46 v38" fill="none" stroke="#ffd84d" stroke-width="4" stroke-linecap="round" stroke-dasharray="6 6"/>
    <path d="M38 162 h48 M114 162 h48" stroke="#ffd84d" stroke-width="4" stroke-dasharray="6 6"/>`),
  nuss: () => svg(`<path d="M100 18 q-70 0 -72 86 q2 82 72 82 q70 0 72 -82 q-2 -86 -72 -86 z" fill="#d9a05b" ${S}/>
    <path d="M100 20 q-8 82 0 164" fill="none" stroke-width="6" ${S}/><path d="M100 10 v12" stroke-width="7" ${S}/>
    <path d="M78 40 q-14 10 -4 22 q10 12 -4 24 q-14 12 -2 26 q12 14 -2 28 q-12 12 0 26 M52 64 q-10 14 2 28 q10 14 -2 30 M128 40 q14 10 4 22 q-10 12 4 24 q14 12 2 26 q-12 14 2 28 q12 12 0 26 M148 64 q10 14 -2 28 q-10 14 2 30" fill="none" stroke="#a8743a" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 52 q8 -14 22 -20" fill="none" stroke="#f2c88c" stroke-width="7" stroke-linecap="round"/>`),
  bett: () => svg(`<rect x="14" y="50" width="22" height="120" rx="8" fill="#a8774b" ${S}/><rect x="166" y="86" width="22" height="84" rx="8" fill="#a8774b" ${S}/><rect x="30" y="112" width="142" height="40" fill="#c98a4b" ${S}/>
    <path d="M34 112 v-10 q0 -12 12 -12 h112 q12 0 12 12 v10 z" fill="#fff" ${S}/><rect x="40" y="72" width="50" height="30" rx="12" fill="#fff" ${S}/>
    <path d="M86 112 v-14 q0 -10 10 -10 h64 q10 0 10 10 v14 z" fill="#ff7a9a" ${S}/><circle cx="110" cy="100" r="4" fill="#fff"/><circle cx="134" cy="100" r="4" fill="#fff"/><circle cx="156" cy="100" r="4" fill="#fff"/>`),
  buch: () => svg(`<path d="M100 56 q-36 -20 -80 -10 v112 q44 -10 80 10 q36 -20 80 -10 v-112 q-44 -10 -80 10 z" fill="#fff" ${S}/><path d="M100 56 v112" ${S}/>
    <path d="M20 158 v12 q44 -10 80 10 q36 -20 80 -10 v-12" fill="#ff5a5a" ${S}/>
    <path d="M36 70 q26 -4 48 6 M36 90 q26 -4 48 6 M36 110 q26 -4 48 6 M36 130 q26 -4 48 6" fill="none" stroke="#b9aec8" stroke-width="4" stroke-linecap="round"/>
    <circle cx="140" cy="92" r="20" fill="#ffd84d" stroke-width="4" ${S}/><path d="M118 138 q22 -6 44 0" fill="none" stroke="#b9aec8" stroke-width="4" stroke-linecap="round"/>`),
  fenster: () => svg(`<rect x="30" y="22" width="140" height="150" rx="6" fill="#8fd6ff" ${S}/><circle cx="136" cy="56" r="16" fill="#ffd84d"/><path d="M36 150 q20 -30 40 -8 q20 -40 50 -4 q16 -12 38 12 v16 h-128 z" fill="#7bd36a"/>
    <path d="M100 22 v150 M30 96 h140" stroke="#fff" stroke-width="12"/><path d="M100 22 v150 M30 96 h140" fill="none" stroke-width="0" ${S}/>
    <rect x="30" y="22" width="140" height="150" rx="6" fill="none" stroke="#a8774b" stroke-width="12"/><rect x="24" y="16" width="152" height="162" rx="8" fill="none" ${S}/>
    <rect x="16" y="172" width="168" height="14" rx="5" fill="#c98a4b" ${S}/>`),
  stuhl: () => svg(`<path d="M56 18 h20 v96 h-20 z M124 18 h20 v96 h-20 z" fill="#c98a4b" ${S}/><rect x="56" y="30" width="88" height="20" rx="6" fill="#e0aa6a" ${S}/><rect x="56" y="66" width="88" height="20" rx="6" fill="#e0aa6a" ${S}/>
    <path d="M50 124 v64 M150 124 v64" stroke="#4a3550" stroke-width="5" ${S}/><rect x="42" y="124" width="16" height="62" rx="5" fill="#c98a4b" ${S}/><rect x="142" y="124" width="16" height="62" rx="5" fill="#c98a4b" ${S}/>
    <rect x="34" y="106" width="132" height="24" rx="8" fill="#ff7a59" ${S}/>`),
  blume: () => svg(`<path d="M100 110 v80" stroke="#3f9e4d" stroke-width="9" ${S}/><path d="M100 160 q-36 -6 -44 -34 q36 0 44 34 z M100 172 q34 -4 42 -30 q-34 0 -42 30 z" fill="#7bd36a" stroke-width="4" ${S}/>
    <g fill="#ff7a9a" ${S}>${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="100" cy="42" rx="20" ry="26" transform="rotate(${a} 100 78)"/>`).join('')}</g>
    <circle cx="100" cy="78" r="22" fill="#ffd84d" ${S}/>`),
  ballon: () => svg(`<path d="M100 150 q-16 20 6 44" fill="none" stroke-width="4" ${S}/><ellipse cx="100" cy="82" rx="58" ry="68" fill="#ff5a5a" ${S}/><path d="M90 148 h20 l-10 14 z" fill="#ff5a5a" stroke-width="4" ${S}/>
    <ellipse cx="78" cy="54" rx="10" ry="20" fill="#fff" opacity=".55" transform="rotate(20 78 54)"/>`),
  kaese: () => svg(`<path d="M16 120 L150 44 q34 20 34 76 z" fill="#ffd84d" ${S}/><path d="M16 120 h168 v48 h-168 z" fill="#ffc22e" ${S}/>
    <circle cx="60" cy="146" r="11" fill="#e89a10" stroke-width="3" ${S}/><circle cx="112" cy="140" r="8" fill="#e89a10" stroke-width="3" ${S}/><circle cx="152" cy="150" r="10" fill="#e89a10" stroke-width="3" ${S}/>
    <circle cx="124" cy="94" r="10" fill="#f2b21e" stroke-width="3" ${S}/><circle cx="86" cy="100" r="6" fill="#f2b21e" stroke-width="3" ${S}/><circle cx="152" cy="74" r="6" fill="#f2b21e" stroke-width="3" ${S}/>`),
  wurst: () => svg(`<path d="M30 70 q-16 30 14 62 q50 46 112 20 q30 -14 18 -40 q-10 -18 -34 -6 q-40 18 -70 -14 q-22 -30 -40 -22 z" fill="#d9603b" ${S}/>
    <path d="M30 70 l-12 -16 M174 112 l14 -14" stroke="#a8774b" stroke-width="7" ${S}/><path d="M52 96 q30 40 80 34" fill="none" stroke="#f2946e" stroke-width="7" stroke-linecap="round"/>`),
  affe: () => svg(`<circle cx="38" cy="98" r="24" fill="#8a5a3b" ${S}/><circle cx="162" cy="98" r="24" fill="#8a5a3b" ${S}/><circle cx="38" cy="98" r="12" fill="#f3c9a0"/><circle cx="162" cy="98" r="12" fill="#f3c9a0"/>
    <circle cx="100" cy="98" r="62" fill="#8a5a3b" ${S}/><path d="M100 60 q-20 -22 -38 0 q-14 18 0 36 q-12 14 -4 34 q12 26 42 26 q30 0 42 -26 q8 -20 -4 -34 q14 -18 0 -36 q-18 -22 -38 0 z" fill="#f3c9a0" stroke-width="4" ${S}/>
    ${eye(80, 84, 8)}${eye(120, 84, 8)}<circle cx="94" cy="108" r="3" fill="#4a3550"/><circle cx="106" cy="108" r="3" fill="#4a3550"/><path d="M74 124 q26 24 52 0" fill="none" stroke-width="4" ${S}/>
    <path d="M92 40 q8 -16 16 0" fill="none" stroke-width="4" ${S}/>`),
  igel: () => svg(`<path d="M40 150 L22 118 L44 112 L30 82 L56 84 L52 52 L78 66 L84 34 L104 58 L122 30 L130 60 L156 44 L152 76 L178 76 L164 104 L184 122 L160 132 L170 150 z" fill="#8a5a3b" ${S}/>
    <path d="M30 150 q-6 -40 30 -44 q30 0 60 44 z" fill="#f3d2a6" ${S}/><circle cx="22" cy="140" r="9" fill="#2a1f33"/>${eye(56, 126, 6)}
    <path d="M40 150 h134" ${S}/><path d="M74 150 v12 M100 150 v12 M140 150 v12" stroke-width="8" stroke="#6b4420" ${S}/>
    <path d="M96 100 l6 -16 M122 92 l8 -14 M146 108 l12 -8 M120 124 l10 -6 M92 124 l2 -8" stroke="#6b4420" stroke-width="4" stroke-linecap="round"/>`),
  ente: () => svg(`<path d="M30 110 q-18 -6 -20 -26 q30 2 40 20 z" fill="#ffd84d" ${S}/><path d="M32 112 q0 60 70 60 q74 0 74 -50 q0 -14 -12 -22 q-30 20 -70 6 q-30 -10 -62 6 z" fill="#ffd84d" ${S}/>
    <circle cx="140" cy="68" r="36" fill="#ffd84d" ${S}/><path d="M170 62 q24 0 26 12 q-4 12 -28 8 z" fill="#ff9a2e" stroke-width="4" ${S}/>${eye(146, 58, 6)}
    <path d="M74 122 q30 -4 44 20 q-34 10 -44 -20 z" fill="#f2b21e" stroke-width="4" ${S}/><path d="M10 176 q16 -10 32 0 q16 10 32 0 q16 -10 32 0 q16 10 32 0 q16 -10 32 0 q10 6 20 2" fill="none" stroke="#5aa9ff" stroke-width="7" stroke-linecap="round"/>`),
  biene: () => svg(`<ellipse cx="74" cy="56" rx="24" ry="36" fill="#dff3ff" stroke-width="4" ${S} transform="rotate(-24 74 56)"/><ellipse cx="124" cy="52" rx="24" ry="36" fill="#dff3ff" stroke-width="4" ${S} transform="rotate(20 124 52)"/>
    <path d="M176 122 l18 -6 l-16 12" fill="#4a3550" stroke-width="4" ${S}/><ellipse cx="110" cy="120" rx="68" ry="46" fill="#ffd84d" ${S}/>
    <path d="M104 76 q-12 44 0 90 M136 80 q-10 40 0 78" fill="none" stroke="#4a3550" stroke-width="14"/><ellipse cx="110" cy="120" rx="68" ry="46" fill="none" ${S}/>
    ${eye(62, 110, 7)}<path d="M52 132 q10 8 20 2" fill="none" stroke-width="4" ${S}/><path d="M60 82 q-10 -24 -24 -24 M72 78 q0 -24 -10 -32" fill="none" stroke-width="4" ${S}/><circle cx="34" cy="58" r="5" fill="#4a3550"/><circle cx="62" cy="44" r="5" fill="#4a3550"/>`),
  pferd: () => svg(`<path d="M34 104 q-22 10 -20 50 q14 -6 18 -30 z" fill="#6b3a1e" ${S}/>
    <path d="M52 132 v52 M76 136 v48 M118 136 v48 M140 130 v54" stroke="#c9843e" stroke-width="15" stroke-linecap="round"/><path d="M52 180 v6 M76 180 v6 M118 180 v6 M140 180 v6" stroke="#4a3550" stroke-width="17" stroke-linecap="round"/>
    <path d="M30 112 q0 -26 30 -26 h56 l16 -50 q4 -12 16 -12 l6 -14 l8 16 q22 8 30 36 q4 12 -8 16 q-10 2 -18 -8 l-10 -4 l-6 50 q0 30 -30 30 h-62 q-28 0 -28 -34 z" fill="#c9843e" ${S}/>
    <path d="M116 86 l16 -50 q4 -12 14 -12 q-22 -6 -32 22 q-6 20 -12 40 z" fill="#6b3a1e" ${S} /> 
    ${eye(160, 48, 6)}<circle cx="184" cy="62" r="3" fill="#4a3550"/>`),
  elefant: () => svg(`<path d="M52 64 q-44 -10 -44 40 q0 40 40 44 z M148 64 q44 -10 44 40 q0 40 -40 44 z" fill="#9fb2c8" ${S}/><path d="M48 80 q-22 0 -22 26 q0 20 20 24 z M152 80 q22 0 22 26 q0 20 -20 24 z" fill="#ffb3c7" opacity=".8"/>
    <path d="M48 90 q0 -62 52 -62 q52 0 52 62 q0 40 -30 52 q0 30 -4 36 q-6 14 -20 8 q-10 -6 -4 -18 q4 -8 -6 -14 q-10 18 -30 6 q-10 -30 -10 -70 z" fill="#b9c8da" ${S}/>
    <path d="M84 132 q16 10 32 0 M86 148 q14 8 28 0" fill="none" stroke="#8fa2b8" stroke-width="4" stroke-linecap="round"/>
    ${eye(76, 86, 8)}${eye(124, 86, 8)}<path d="M70 134 q-8 16 -22 16 M130 134 q8 16 22 16" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`),
  feder: () => svg(`<path d="M40 176 L92 116" stroke-width="6" ${S}/><path d="M70 142 q-40 -50 20 -100 q30 -24 76 -24 q6 46 -18 78 q-44 56 -78 46 z" fill="#5aa9ff" ${S}/>
    <path d="M70 142 L158 30" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M96 108 l-22 -14 M112 88 l-20 -18 M130 66 l-14 -20 M96 108 l30 8 M112 88 l34 4 M130 66 l26 -2" fill="none" stroke="#2f7fd6" stroke-width="4" stroke-linecap="round"/>`),
  fahne: () => svg(`<rect x="34" y="14" width="12" height="176" rx="5" fill="#a8774b" ${S}/><circle cx="40" cy="14" r="9" fill="#ffd84d" stroke-width="4" ${S}/>
    <path d="M46 28 q34 -16 66 0 q34 16 66 0 v84 q-32 16 -66 0 q-32 -16 -66 0 z" fill="#ff5a5a" ${S}/><path d="M112 70 m-20 0 l14 -4 l6 -14 l6 14 l14 4 l-11 9 l3 15 l-12 -8 l-12 8 l3 -15 z" fill="#ffd84d" stroke-width="3" ${S}/>`),
  vase: () => svg(`<path d="M100 96 v-40 M82 96 q-10 -24 -20 -34 M118 96 q10 -24 20 -34" fill="none" stroke="#3f9e4d" stroke-width="6" ${S}/>
    <circle cx="100" cy="40" r="20" fill="#ff7a9a" stroke-width="4" ${S}/><circle cx="100" cy="40" r="7" fill="#ffd84d"/><circle cx="56" cy="52" r="17" fill="#ffd84d" stroke-width="4" ${S}/><circle cx="56" cy="52" r="6" fill="#ff9a2e"/><circle cx="144" cy="52" r="17" fill="#b06cff" stroke-width="4" ${S}/><circle cx="144" cy="52" r="6" fill="#ffd84d"/>
    <path d="M72 92 h56 q-6 18 14 40 q18 26 -6 54 h-72 q-24 -28 -6 -54 q20 -22 14 -40 z" fill="#5aa9ff" ${S}/><path d="M56 144 q44 16 88 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><rect x="66" y="84" width="68" height="14" rx="6" fill="#2f7fd6" ${S}/>`),
  fee: () => svg(`<path d="M72 108 q-64 -50 -58 6 q4 30 54 26 z M128 108 q64 -50 58 6 q-4 30 -54 26 z" fill="#dff3ff" stroke-width="4" ${S}/>
    <path d="M100 96 l44 90 h-88 z" fill="#ff7ac8" ${S}/><path d="M68 186 q8 -10 16 0 q8 -10 16 0 q8 -10 16 0 q8 -10 16 0" fill="none" stroke="#fff" stroke-width="4"/>
    <path d="M62 62 q-10 40 -2 56 M138 62 q10 40 2 56" stroke="#ffd84d" stroke-width="12" ${S}/><circle cx="100" cy="64" r="38" fill="#ffd9c2" ${S}/><path d="M62 60 q6 -40 38 -38 q32 -2 38 38 q-36 -8 -50 -24 q-6 16 -26 24 z" fill="#ffd84d" stroke-width="4" ${S}/>
    ${eye(86, 70, 6)}${eye(114, 70, 6)}<path d="M90 84 q10 8 20 0" fill="none" stroke-width="4" ${S}/>
    <path d="M140 130 L176 60" stroke-width="5" ${S}/><path d="M178 34 l6 16 l16 2 l-12 11 l4 16 l-14 -9 l-14 9 l4 -16 l-12 -11 l16 -2 z" fill="#ffd84d" stroke-width="3" ${S}/>`),
  sofa: () => svg(`<rect x="34" y="48" width="132" height="76" rx="18" fill="#b06cff" ${S}/><path d="M100 54 v66" stroke="#8a4fd6" stroke-width="4"/>
    <rect x="34" y="106" width="132" height="42" rx="10" fill="#c693ff" ${S}/><path d="M100 108 v38" stroke="#8a4fd6" stroke-width="4"/>
    <rect x="12" y="84" width="34" height="72" rx="16" fill="#b06cff" ${S}/><rect x="154" y="84" width="34" height="72" rx="16" fill="#b06cff" ${S}/>
    <path d="M34 156 v16 M166 156 v16" stroke="#6b4420" stroke-width="10" ${S}/><rect x="58" y="82" width="36" height="28" rx="8" fill="#ffd84d" stroke-width="4" ${S} transform="rotate(-10 76 96)"/>`),
  salat: () => svg(`<g fill="#7bd36a" ${S}><path d="M34 104 q-14 -40 24 -44 q4 -30 42 -24 q38 -6 42 24 q38 4 24 44 z"/></g>
    <path d="M62 100 q-4 -22 14 -28 M100 100 v-44 M138 100 q4 -22 -14 -28" fill="none" stroke="#3f9e4d" stroke-width="5" stroke-linecap="round"/>
    <circle cx="70" cy="84" r="13" fill="#ff5a5a" stroke-width="4" ${S}/><circle cx="132" cy="86" r="13" fill="#ff5a5a" stroke-width="4" ${S}/><path d="M92 74 q10 -10 20 0 q-10 10 -20 0 z" fill="#ffd84d" stroke-width="3" ${S}/>
    <path d="M18 100 h164 q0 76 -82 76 q-82 0 -82 -76 z" fill="#5aa9ff" ${S}/><path d="M40 124 q60 24 120 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`),
  schal: () => svg(`<path d="M28 44 q72 -40 144 0 q10 8 4 22 q-76 40 -152 0 q-6 -14 4 -22 z" fill="#ff5a5a" ${S}/>
    <path d="M52 62 l-10 -26 M80 72 l-6 -30 M110 74 l0 -32 M138 68 l8 -28" stroke="#fff" stroke-width="8" stroke-linecap="round"/>
    <path d="M56 78 l-22 86 h40 l20 -78 z" fill="#ff5a5a" ${S}/><path d="M50 104 l40 2 M42 134 l40 2" stroke="#fff" stroke-width="9"/>
    <path d="M38 164 v20 M50 164 v20 M62 164 v20 M72 164 v20" stroke="#d93b3b" stroke-width="5" ${S}/>
    <path d="M112 84 l14 96 h40 l-16 -100 z" fill="#ff5a5a" ${S}/><path d="M116 112 l40 -2 M120 144 l42 -2" stroke="#fff" stroke-width="9"/>
    <path d="M130 180 v14 M142 180 v14 M154 180 v14 M164 180 v14" stroke="#d93b3b" stroke-width="5" ${S}/>`),
  schaukel: () => svg(`<path d="M14 190 L50 16 h100 L186 190" fill="none" stroke="#a8774b" stroke-width="11" ${S}/><path d="M40 16 h120" stroke="#8a5a2b" stroke-width="12" ${S}/>
    <path d="M76 20 v112 M124 20 v112" stroke="#4a3550" stroke-width="4"/><rect x="62" y="130" width="76" height="16" rx="6" fill="#ff5a5a" ${S}/>
    <path d="M30 190 h20 M150 190 h20" stroke="#7bd36a" stroke-width="6" ${S}/>`),
  schneemann: () => svg(`<circle cx="100" cy="146" r="46" fill="#fff" ${S}/><circle cx="100" cy="74" r="34" fill="#fff" ${S}/><rect x="74" y="16" width="52" height="30" rx="4" fill="#4a3550" ${S}/><path d="M60 46 h80" stroke-width="9" ${S}/>
    <circle cx="88" cy="66" r="5" fill="#2a1f33"/><circle cx="112" cy="66" r="5" fill="#2a1f33"/><path d="M100 74 l30 8 l-30 6 z" fill="#ff9a2e" stroke-width="3" ${S}/>
    <path d="M84 92 q16 10 32 0" fill="none" stroke="#2a1f33" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 8"/>
    <circle cx="100" cy="128" r="5" fill="#2a1f33"/><circle cx="100" cy="148" r="5" fill="#2a1f33"/><circle cx="100" cy="168" r="5" fill="#2a1f33"/>
    <path d="M58 130 L22 100 M142 130 L178 100" stroke="#8a5a2b" stroke-width="6" ${S}/><path d="M70 102 h60" stroke="#ff5a5a" stroke-width="11" ${S}/>`),
  schirm: () => svg(`<path d="M100 96 v70 q0 22 -20 22 q-18 0 -18 -18" fill="none" stroke-width="7" ${S}/><path d="M100 14 v14" stroke-width="7" ${S}/>
    <path d="M12 104 q0 -78 88 -78 q88 0 88 78 q-14 -18 -30 0 q-14 -18 -29 0 q-15 -18 -29 0 q-15 -18 -29 0 q-15 -18 -29 0 q-16 -18 -30 0 z" fill="#ff5a5a" ${S}/>
    <path d="M100 26 q-34 20 -29 78 M100 26 q34 20 29 78" fill="none" stroke="#4a3550" stroke-width="4"/><path d="M71 104 q-6 -56 29 -78 q35 22 29 78 q-15 -18 -29 0 q-15 -18 -29 0 z" fill="#ffd84d" stroke-width="4" ${S}/>`),
  roller: () => svg(`<path d="M150 150 L128 34" stroke="#7a8794" stroke-width="9" ${S}/><path d="M100 26 h54" stroke="#4a3550" stroke-width="11" ${S}/><path d="M96 26 h20 M140 26 h18" stroke="#ff5a5a" stroke-width="13" stroke-linecap="round"/>
    <path d="M40 146 h104" stroke="#ff5a5a" stroke-width="14" ${S}/><path d="M40 146 h104" stroke="#ff8f8f" stroke-width="4" stroke-linecap="round"/>
    <circle cx="36" cy="162" r="22" fill="#4a3550"/><circle cx="36" cy="162" r="9" fill="#ffd84d"/><circle cx="156" cy="162" r="22" fill="#4a3550"/><circle cx="156" cy="162" r="9" fill="#ffd84d"/>`)
}));
