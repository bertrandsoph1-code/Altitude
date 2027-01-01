/* Outils de contenu repris du moteur commun */
const Q = (q, r, a, e) => h => qcm(h, q, r, a, e);
const W = (q, r, e) => () => txt(q, r, e);
/* Toucher un mot : la phrase, puis l'indice du bon mot (0 = premier). */
const M = (q, phrase, i, e) => () => ({ type: 'mot', q, mots: phrase.split(' '), rep: phrase.split(' ')[i], i, exp: e });

/* ---------- Conjugaison : tableaux écrits à la main, terminaisons régulières ajoutées par le code ---------- */
const S6 = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
const V = {
  'être': { pr: 'suis es est sommes êtes sont', im: 'ét', fu: 'ser', ps: 'fus fus fut fûmes fûtes furent', pp: 'été', ip: 'sois soyons soyez' },
  'avoir': { pr: 'ai as a avons avez ont', im: 'av', fu: 'aur', ps: 'eus eus eut eûmes eûtes eurent', pp: 'eu', ip: 'aie ayons ayez' },
  'chanter': { pr: 'chante chantes chante chantons chantez chantent', im: 'chant', fu: 'chanter', ps: 'chantai chantas chanta chantâmes chantâtes chantèrent', pp: 'chanté', ip: 'chante chantons chantez' },
  'manger': { pr: 'mange manges mange mangeons mangez mangent', im: 'mange', im2: 'mang', fu: 'manger', ps: 'mangeai mangeas mangea mangeâmes mangeâtes mangèrent', pp: 'mangé', ip: 'mange mangeons mangez' },
  'lancer': { pr: 'lance lances lance lançons lancez lancent', im: 'lanç', im2: 'lanc', fu: 'lancer', ps: 'lançai lanças lança lançâmes lançâtes lancèrent', pp: 'lancé', ip: 'lance lançons lancez' },
  'finir': { pr: 'finis finis finit finissons finissez finissent', im: 'finiss', fu: 'finir', ps: 'finis finis finit finîmes finîtes finirent', pp: 'fini', ip: 'finis finissons finissez' },
  'faire': { pr: 'fais fais fait faisons faites font', im: 'fais', fu: 'fer', ps: 'fis fis fit fîmes fîtes firent', pp: 'fait', ip: 'fais faisons faites' },
  'aller': { pr: 'vais vas va allons allez vont', im: 'all', fu: 'ir', ps: 'allai allas alla allâmes allâtes allèrent', pp: 'allé', e: 1, ip: 'va allons allez' },
  'dire': { pr: 'dis dis dit disons dites disent', im: 'dis', fu: 'dir', ps: 'dis dis dit dîmes dîtes dirent', pp: 'dit', ip: 'dis disons dites' },
  'venir': { pr: 'viens viens vient venons venez viennent', im: 'ven', fu: 'viendr', ps: 'vins vins vint vînmes vîntes vinrent', pp: 'venu', e: 1, ip: 'viens venons venez' },
  'pouvoir': { pr: 'peux peux peut pouvons pouvez peuvent', im: 'pouv', fu: 'pourr', ps: 'pus pus put pûmes pûtes purent', pp: 'pu' },
  'voir': { pr: 'vois vois voit voyons voyez voient', im: 'voy', fu: 'verr', ps: 'vis vis vit vîmes vîtes virent', pp: 'vu', ip: 'vois voyons voyez' },
  'vouloir': { pr: 'veux veux veut voulons voulez veulent', im: 'voul', fu: 'voudr', ps: 'voulus voulus voulut voulûmes voulûtes voulurent', pp: 'voulu' },
  'prendre': { pr: 'prends prends prend prenons prenez prennent', im: 'pren', fu: 'prendr', ps: 'pris pris prit prîmes prîtes prirent', pp: 'pris', ip: 'prends prenons prenez' }
};
const FIN = { im: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'], fu: ['ai', 'as', 'a', 'ons', 'ez', 'ont'], co: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'] };
function conj(v, t, p) { // forme simple
  const o = V[v];
  if (t === 'pr' || t === 'ps') return o[t].split(' ')[p];
  if (t === 'im') return ((p === 3 || p === 4) && o.im2 || o.im) + FIN.im[p];
  return o.fu + FIN[t][p];
}
function compose(v, t, p, fem) { // passé composé (pc) ou plus-que-parfait (pq)
  const o = V[v], aux = conj(o.e ? 'être' : 'avoir', t === 'pc' ? 'pr' : 'im', p);
  return aux + ' ' + o.pp + (o.e ? (fem ? 'e' : '') + (p > 2 ? 's' : '') : '');
}
const NOM = { pr: 'présent', im: 'imparfait', fu: 'futur', ps: 'passé simple', co: 'conditionnel présent', pc: 'passé composé', pq: 'plus-que-parfait' };
const ELI = f => /^[aeéêiou]/.test(f) ? 'j’' : 'je ';
function qConj(h, verbes, t, pers = [0, 1, 2, 3, 4, 5], aide = '') {
  const v = h.parmi(verbes), fem = h.n(0, 1); let p = h.parmi(pers);
  const comp = t === 'pc' || t === 'pq';
  if (comp && V[v].e) p = h.parmi([2, 5]); // avec être, seulement il, elle, ils, elles : l'accord est sans ambiguïté
  const f = comp ? compose(v, t, p, fem) : conj(v, t, p);
  const s = p === 2 ? (fem ? 'elle ' : 'il ') : p === 5 ? (fem ? 'elles ' : 'ils ') : p === 0 ? ELI(f) : S6[p] + ' ';
  return txt(`Conjugue ${t === 'im' ? 'à l’' : 'au '}<b>${NOM[t]}</b> : <span class="trou">${s}…</span> (${v})`, f, `On écrit « ${s}<b>${f}</b> ». ${aide}`, { avant: s });
}

const POSE = (a, b, o) => { const k = Math.max(...[a, b].map(x => (String(x).split('.')[1] || '').length)), t = [a, b].map(x => x.toFixed(k).replace('.', ',')), w = Math.max(...t.map(x => x.length)); return `<pre class="pose" aria-label="${fr(a)} ${o} ${fr(b)}, posé en colonnes">  ${t[0].padStart(w)}\n${o} ${t[1].padStart(w)}\n${'─'.repeat(w + 2)}</pre>`; };
const DOSSIER = [
  ['Le code de la porte', 'porte', 'maude', 'Maude a trouvé ce mot gravé : <b>EUDYR</b>. Elle dit que chaque lettre a avancé de 3 places dans l’alphabet. Recule de 3 et lis. Jules César utilisait déjà ce genre de code.'],
  ['Le signal', 'signal', 'bako', 'Trois courts, trois longs, trois courts. Les lettres SOS ne veulent rien dire : on les a choisies parce qu’elles sont très faciles à reconnaître en morse.'],
  ['La casserole de Pandy', 'nuit', 'leo', 'À 4\u202f800 m, l’eau bout vers 84 °C, pas à 100. L’air appuie moins fort là-haut. Conséquence grave : les pâtes cuisent mal.'],
  ['L’heure à l’envers', 'horloge', 'sana', 'Les aiguilles tournent comme l’ombre d’un cadran solaire dans l’hémisphère nord. Dans l’hémisphère sud, l’ombre tourne dans l’autre sens. Et si l’horloge venait de là-bas ?'],
  ['Le nombre magique', 'papier', 'maude', 'Choisis 4 chiffres, pas tous pareils. Range-les du plus grand au plus petit, puis l’inverse, et soustrais. Recommence avec le résultat. En 7 tours au maximum, tu tombes toujours sur <b>6174</b>.'],
  ['La lumière en retard', 'nuit', 'sana', 'La lumière du Soleil met environ 8 minutes à arriver. Tu le vois donc toujours comme il était il y a 8 minutes. Céleste avait écrit : « Je vous parle du passé. »'],
  ['Le mot miroir', 'couloir', 'bako', 'Sur le miroir du couloir, un seul mot : <b>RESSASSER</b>. Lis-le à l’envers. M. Bidault jure qu’il n’y est pour rien.'],
  ['Onze mètres', 'nuit', 'bako', 'Un but de foot mesure 7,32 m sur 2,44 m, et le point de penalty est à 11 m. Quelqu’un a tracé exactement ces distances dans la neige, derrière l’observatoire.'],
  ['La neige menteuse', 'porte', 'leo', 'Un cristal de glace est transparent. La neige paraît blanche parce que ses milliers de cristaux renvoient la lumière dans tous les sens. Les traces, elles, ne mentent pas : pointure 38.'],
  ['Le sommet qui bouge', 'signal', 'sana', 'Le mont Blanc n’a pas toujours la même hauteur, car son sommet est couvert de glace. Sur le plan de Céleste, un chiffre a été corrigé trois fois.'],
  ['La grande dormeuse', 'dortoir', 'leo', 'Quand une marmotte hiberne, son cœur ne bat plus que quelques fois par minute. Zou affirme qu’elle s’entraîne. Surtout pendant les cours.'],
  ['La dernière page', 'papier', 'leo', 'Il ne reste qu’une phrase : « Celui qui cherche la lampe trouvera d’abord ses amis. » Pandy a fait semblant d’avoir une poussière dans l’œil.']
];
