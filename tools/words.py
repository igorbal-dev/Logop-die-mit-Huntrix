#!/usr/bin/env python3
"""Слова программы: config/words.json → js/words.js (SA.WORDS) и недостающие реплики в content/de/lines.json:
   t3_w_K «Hase!», t3_s_K «Das ist ein Hase.» (Zoey), t2_w_K, t2_n_K (Mira), t2_pl_K «Viele Hasen!» (Mira).
   Уже существующие реплики не трогает. Запуск: python3 tools/words.py"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(os.path.join(ROOT, 'config', 'words.json'), encoding='utf-8'))['words']
lp = os.path.join(ROOT, 'content', 'de', 'lines.json')
J = json.load(open(lp, encoding='utf-8')); L = J['lines']; n = 0
def vis(w):
    m = re.search(r'ei|au|eu|ie|[aeiouäöü]', w.lower()); v = m.group(0) if m else 'a'
    return {'a': 'talk_open', 'ei': 'talk_open', 'au': 'talk_open', 'o': 'talk_o', 'i': 'talk_i', 'ie': 'talk_i', 'u': 'talk_u'}.get(v, 'talk_half')
for k, x in W.items():
    x['vis'] = vis(x['w'])
    s = f"Das ist {x['a']} {x['w']}.".replace('  ', ' ')
    new = {f't3_w_{k}': (3, x['w'] + '!'), f't3_s_{k}': (3, s), f't2_w_{k}': (2, x['w'] + '!'), f't2_n_{k}': (2, s)}
    if x['pl']: new[f't2_pl_{k}'] = (2, f"Viele {x['pl']}!")
    for key, (t, text) in new.items():
        if key not in L: L[key] = {'t': t, 'lang': 'de', 'text': text}; n += 1
json.dump(J, open(lp, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
open(os.path.join(ROOT, 'js', 'words.js'), 'w', encoding='utf-8').write(
    '/* Слова программы (делается из config/words.json: python3 tools/words.py — руками не править). */\nSA.WORDS = '
    + json.dumps(W, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('новых реплик:', n, '· слов:', len(W))
