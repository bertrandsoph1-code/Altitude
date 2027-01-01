'use strict';
/* Maths, CM1. Programme de cycle 3 du 10/04/2025 (BO n° 16 du 17/04/2025).
   Niveau 1 = acquis de CE2, 2 = attendu de CM1, 3 = CM1 solide, 4 = défi de CM2. Ne pas changer les id ni l'ordre des questions. */
const ordre = (h, q, l, exp) => { const t = l.slice().sort((a, b) => a[1] - b[1]).map(x => x[0]); let m; do { m = h.melange(t); } while (m.join() === t.join()); return { type: 'ordre', q, rep: t, choix: m, exp }; };
const CROIS = 'Range du plus <b>petit</b> au plus <b>grand</b>.';
const HORLOGE = (H, m) => { const a = (m * 6 - 90) * Math.PI / 180, b = ((H % 12) * 30 + m / 2 - 90) * Math.PI / 180, p = (r, t) => `${(100 + r * Math.cos(t)).toFixed(1)} ${(100 + r * Math.sin(t)).toFixed(1)}`; return svg(200, 200, `<circle cx="100" cy="100" r="92" class="vide"/>${[...Array(12).keys()].map(i => { const t = (i * 30 - 60) * Math.PI / 180; return T(100 + 74 * Math.cos(t), 106 + 74 * Math.sin(t), i + 1); }).join('')}<path d="M100 100L${p(42, b)}" stroke="#e0233f" stroke-width="9" stroke-linecap="round"/><path d="M100 100L${p(62, a)}" stroke="#2a5bd7" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="6" class="plein"/>`, 'une horloge à aiguilles'); };
const CARREAUX = (L, l, trou = 0) => svg(L * 30 + 8, l * 30 + 8, [...Array(L * l).keys()].filter(i => !(trou && i % L >= L - trou && i < L)).map(i => `<rect x="${4 + (i % L) * 30}" y="${4 + Math.floor(i / L) * 30}" width="30" height="30" class="plein"/>`).join(''), 'figure sur un quadrillage');
const DIAG = (L, u) => { const m = Math.max(...L.map(x => x[1])); return svg(360, 210, `<path d="M40 10V170H350" class="trait"/>` + L.map(([n, v], i) => `<rect x="${58 + i * 74}" y="${170 - v / m * 140}" width="44" height="${v / m * 140}" class="plein"/>${T(80 + i * 74, 162 - v / m * 140, v)}${T(80 + i * 74, 196, n)}`).join(''), 'diagramme en barres : ' + u); };
const FIG = { carré: '<path d="M90 30H210V150H90z" class="vide"/>', rectangle: '<path d="M50 50H250V140H50z" class="vide"/>', losange: '<path d="M150 15L240 90 150 165 60 90z" class="vide"/>', 'triangle rectangle': '<path d="M70 150V30L240 150z" class="vide"/><path d="M70 132h18v18" class="fin"/>', 'triangle isocèle': '<path d="M150 20L210 160H90z" class="vide"/><path d="M114 84l12 6M174 90l12-6" class="trait"/>', 'triangle équilatéral': '<path d="M150 25L230 163H70z" class="vide"/><path d="M104 88l12 8M184 96l12-8M150 155v16" class="trait"/>' };

const MATHS = [
{ id: 'grands', titre: 'Les nombres jusqu’à 999\u202f999', indice: 'Sépare les chiffres par paquets de 3 en partant de la droite : la classe des unités, puis la classe des mille.',
  lecon: [
    ['Deux classes', 'On lit un grand nombre par <b>paquets de trois chiffres</b>. 345\u202f208 se lit : 345 mille 208. À gauche, la classe des mille. À droite, la classe des unités.', D.tableau([['', 'mille', 'unités'], ['345\u202f208', '345', '208']])],
    ['Le zéro garde la place', 'Quarante mille cinquante s’écrit 40\u202f050. Après « mille », il faut toujours trois chiffres : 050.', D.tableau([['', 'mille', 'unités'], ['40\u202f050', '40', '050']])],
    ['Chiffre ou nombre ?', 'Dans 7\u202f485, le <b>chiffre</b> des centaines est 4. Mais il y a <b>74 centaines</b> en tout, car 7\u202f485 = 74 × 100 + 85.', D.modele([['7\u202f485', [['74 centaines', 220, 1], ['85', 70]]]])]
  ],
  autre: ['Pense à des billets', 'Avec 7\u202f485 €, combien de billets de 100 € peux-tu avoir ? 74 billets, et il reste 85 €. C’est le nombre de centaines.', D.modele([['7\u202f485 €', [['74 billets de 100', 220, 1], ['85 €', 70]]]])],
  q: { 1: [
    h => { const x = h.melange([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4).join(''), i = h.n(0, 3), n = ['unités', 'dizaines', 'centaines', 'unités de mille'][i]; return num(`Dans ${fr(+x)}, quel est le <b>chiffre</b> des ${n} ?`, +x[3 - i], `Depuis la droite : unités, dizaines, centaines, mille. Le chiffre des ${n} est ${x[3 - i]}.`); },
    h => { const a = h.n(2, 9), c = h.n(1, 9), u = h.n(1, 9); return num(`Combien font ${fr(a * 1000)} + ${c * 100} + ${u} ?`, a * 1000 + c * 100 + u, `${a} mille, ${c} centaines, 0 dizaine et ${u} unité${u > 1 ? 's' : ''} : ${fr(a * 1000 + c * 100 + u)}.`); }
  ], 2: [
    h => { const a = h.parmi([[20, 'vingt'], [45, 'quarante-cinq'], [70, 'soixante-dix'], [92, 'quatre-vingt-douze'], [108, 'cent-huit'], [230, 'deux-cent-trente'], [316, 'trois-cent-seize']]), b = h.parmi([[7, 'sept'], [18, 'dix-huit'], [40, 'quarante'], [85, 'quatre-vingt-cinq'], [600, 'six-cents'], [304, 'trois-cent-quatre']]); return num(`Écris en chiffres : <b>${a[1]} mille ${b[1]}</b>`, a[0] * 1000 + b[0], `${a[0]} dans la classe des mille, puis trois chiffres : ${String(b[0]).padStart(3, '0')}. Cela donne ${fr(a[0] * 1000 + b[0])}.`); },
    h => { const c = h.n(112, 989), r = h.n(10, 99), x = c * 100 + r; return num(`Combien y a-t-il de centaines <b>en tout</b> dans ${fr(x)} ?`, c, `${fr(x)} = ${c} × 100 + ${r}. Il y a donc ${c} centaines en tout.`); },
    h => { const a = h.n(2, 8), b = h.n(1, 8); return ordre(h, CROIS, [a * 1e5 + b * 1e4, a * 1e5 + b * 1e3, a * 1e4 + 9999, a * 1e5 + b * 1e4 + 100].map(v => [fr(v), v]), 'D’abord le nombre de chiffres. S’il est égal, on compare chiffre par chiffre depuis la gauche.'); },
    h => { const [n, r, x] = h.parmi([[92, 'quatre-vingt-douze', ['quatre-vingts-douze', 'quatre vingt douze', 'quatre-vingt-deux']], [71, 'soixante-et-onze', ['soixante-dix-un', 'soixante et onze', 'soixante-onze']], [235, 'deux-cent-trente-cinq', ['deux-cents-trente-cinq', 'deux cent trente cinq', 'deux-cent-cinquante-trois']], [400, 'quatre-cents', ['quatre-cent', 'quatre cent', 'quatorze-cents']]]); return qcm(h, `Comment écrit-on ${n} en lettres, avec les traits d’union ?`, r, x, `${n} : ${r}. Aujourd’hui, on met des traits d’union entre tous les mots du nombre. Cent et vingt prennent un s seulement s’ils sont multipliés et à la fin.`); }
  ], 3: [
    h => { const x = h.n(2, 9) * 1e5 + h.parmi([0, 1e4 * h.n(1, 8)]); return num(`Quel nombre vient <b>juste avant</b> ${fr(x)} ?`, x - 1, `${fr(x)} − 1 = ${fr(x - 1)}. Les zéros de la fin deviennent des 9.`); },
    h => { const m = h.n(112, 987), x = m * 1000 + h.n(101, 899); return qcm(h, `Entre quels <b>milliers</b> se trouve ${fr(x)} ?`, `${fr(m * 1000)} et ${fr(m * 1000 + 1000)}`, [`${fr(m * 1000 - 1000)} et ${fr(m * 1000)}`, `${fr(Math.floor(m / 10) * 1e4)} et ${fr(Math.floor(m / 10) * 1e4 + 1e4)}`, `${fr(m * 1000 + 1000)} et ${fr(m * 1000 + 2000)}`], `Il y a ${m} milliers dans ce nombre. Il est donc entre ${fr(m * 1000)} et ${fr(m * 1000 + 1000)}.`); }
  ], 4: [
    h => { const a = h.n(2, 9), b = h.n(12, 98); return num(`Défi CM2. Écris en chiffres : <b>${a} millions ${b} mille</b>`, a * 1e6 + b * 1e3, `Trois classes : ${a} | 0${b} | 000. Cela donne ${fr(a * 1e6 + b * 1e3)}.`); }
  ] } },

{ id: 'mental', titre: 'Le calcul mental malin', indice: 'Cherche un nombre rond tout près, ou découpe le calcul en deux calculs faciles.',
  lecon: [
    ['Passer par un nombre rond', 'Pour ajouter 39, ajoute 40, puis enlève 1. 256 + 39 = 256 + 40 − 1 = <b>295</b>.', D.modele([['+ 40', [['256', 170], ['40', 110, 1]]], ['+ 39', [['256', 170], ['39', 104, 1]]]])],
    ['Doubler, encore doubler', 'Multiplier par 4, c’est doubler 2 fois. 35 × 4 : 70, puis <b>140</b>. Multiplier par 8, c’est doubler 3 fois.', ''],
    ['Fois 5, c’est la moitié de fois 10', '48 × 5 : 48 × 10 = 480, et la moitié de 480, c’est <b>240</b>.', ''],
    ['Découper', '7 × 23, c’est 7 × 20 et 7 × 3 : 140 + 21 = <b>161</b>.', D.modele([['7 × 23', [['7 × 20 = 140', 190, 1], ['21', 60]]]])]
  ],
  autre: ['Pense à la monnaie', 'Un jeu coûte 39 €. Tu donnes 40 €, on te rend 1 €. Ajouter 39, c’est donc ajouter 40 et reprendre 1.', ''],
  q: { 1: [
    h => { const a = h.n(3, 9), b = h.n(4, 9); return num(`${a} × ${b} = ?`, a * b, `${a} × ${b} = ${a * b}. Si tu hésites : ${a} × ${b - 1} = ${a * (b - 1)}, puis + ${a}.`); },
    h => { const a = h.n(11, 89); return num(`${a} + ? = 100. Quel est le nombre qui manque ?`, 100 - a, `De ${a} à 100, il manque ${100 - a}.`); },
    h => { const a = h.n(3, 9), b = h.n(4, 9); return num(`${a} × ? = ${a * b}. Quel est le nombre qui manque ?`, b, `Dans la table de ${a} : ${a} × ${b} = ${a * b}.`); },
    h => { const a = h.n(3, 9), b = h.n(4, 9); return num(`${a * b} ÷ ${a} = ?`, b, `${a} × ${b} = ${a * b}, donc ${a * b} ÷ ${a} = ${b}.`); },
    h => { const b = h.n(5, 9), u = h.n(11 - b, 9), a = h.n(2, 7) * 10 + u, r = 10 - u; return num(`${a} + ${b} = ?`, a + b, `De ${a} à ${a + r}, il faut ${r}. Il reste ${b - r} : ${a + r} + ${b - r} = ${a + b}.`); }
  ], 2: [
    h => { const a = h.n(124, 560), b = h.parmi([19, 29, 39]), p = h.n(0, 1); return p ? num(`${a} + ${b} = ?`, a + b, `On ajoute ${b + 1}, puis on enlève 1 : ${a + b + 1} − 1 = ${a + b}.`) : num(`${a} − ${b} = ?`, a - b, `On enlève ${b + 1}, puis on rajoute 1 : ${a - b - 1} + 1 = ${a - b}.`); },
    h => { const k = h.parmi([4, 5, 8]), a = k === 5 ? h.n(12, 48) * 2 : h.n(12, 45); return num(`${a} × ${k} = ?`, a * k, k === 5 ? `${a} × 10 = ${a * 10}, et la moitié, c’est ${a * 5}.` : k === 4 ? `On double 2 fois : ${a * 2}, puis ${a * 4}.` : `On double 3 fois : ${a * 2}, ${a * 4}, ${a * 8}.`); },
    h => { const a = h.n(3, 9), b = h.n(12, 48); return num(`${a} × ${b} = ?`, a * b, `${a} × ${b - b % 10} = ${a * (b - b % 10)} et ${a} × ${b % 10} = ${a * (b % 10)}. En tout : ${a * b}.`); }
  ], 3: [
    h => { const a = h.n(13, 79), k = h.parmi([11, 9, 101]); return num(`${a} × ${k} = ?`, a * k, k === 9 ? `${a} × 10 − ${a} = ${a * 9}.` : `${a} × ${k - 1} + ${a} = ${fr(a * k)}.`); },
    h => { const a = h.n(3, 9), b = h.n(3, 9), c = h.n(11, 29); return num(`(${a} + ${b}) × ${c} = ?`, (a + b) * c, `D’abord la parenthèse : ${a + b}. Puis ${a + b} × ${c} = ${(a + b) * c}.`); },
    h => { const a = h.parmi([25, 50, 250]), b = h.n(3, 9), k = a === 25 ? 4 : a === 50 ? 2 : 4; return num(`${a} × ${b} × ${k} = ?`, a * b * k, `On change l’ordre : ${a} × ${k} = ${fr(a * k)}. Puis ${fr(a * k)} × ${b} = ${fr(a * b * k)}.`); },
    h => { const a = h.n(3, 9), b = h.n(2, 8), c = h.n(3, 9); return num(`(? + ${b}) × ${c} = ${(a + b) * c}. Quel est le nombre caché ?`, a, `On remonte : ${(a + b) * c} ÷ ${c} = ${a + b}. Puis ${a + b} − ${b} = ${a}.`); }
  ], 4: [
    h => { const a = h.n(12, 48) * 2; return num(`Défi CM2 : ${a} × 50 = ?`, a * 50, `${a} × 100 = ${fr(a * 100)}, et la moitié, c’est ${fr(a * 50)}.`); }
  ] } },

{ id: 'calcul', titre: 'Poser les opérations', indice: 'Aligne les unités sous les unités. Avec une virgule, aligne les virgules. Puis vérifie avec un calcul rapide.',
  lecon: [
    ['Estimer d’abord', 'Avant de poser 4\u202f897 + 2\u202f105, arrondis : 4\u202f900 + 2\u202f100 = 7\u202f000. Ton résultat doit être proche de 7\u202f000. Sinon, cherche l’erreur !', ''],
    ['Le zéro de la deuxième ligne', 'Pour 46 × 23, on calcule 46 × 3 = 138, puis 46 × 20 = 920. C’est 20, pas 2 : voilà pourquoi il y a un zéro. 138 + 920 = <b>1\u202f058</b>.', D.modele([['46 × 23', [['46 × 20 = 920', 220, 1], ['138', 70]]]])],
    ['Les virgules l’une sous l’autre', 'Pour 12,5 + 3,75, on écrit 12,50 et on aligne les virgules. 12,50 + 3,75 = <b>16,25</b>.', D.tableau([['', 'unités', 'dixièmes', 'centièmes'], ['12,50', '12', '5', '0'], ['3,75', '3', '7', '5']])]
  ],
  autre: ['Pense à la monnaie', '12,50 € et 3,75 €. 12 € et 3 €, c’est 15 €. 50 centimes et 75 centimes, c’est 1 € 25. En tout : 16,25 €.', ''],
  q: { 1: [
    h => { const a = h.n(1201, 6999), b = h.n(1201, 2999); return num('Pose et calcule cette addition.', a + b, `On commence par les unités, avec les retenues : ${fr(a)} + ${fr(b)} = ${fr(a + b)}.`, { vis: POSE(a, b, '+') }); },
    h => { const a = h.n(23, 98), b = h.n(3, 9); return num(`Pose et calcule : <b>${a} × ${b}</b>`, a * b, `${a - a % 10} × ${b} = ${(a - a % 10) * b} et ${a % 10} × ${b} = ${(a % 10) * b}. En tout : ${a * b}.`); }
  ], 2: [
    h => { const a = h.n(5001, 9400), b = h.n(1208, 4899); return num('Pose et calcule cette soustraction.', a - b, `${fr(a)} − ${fr(b)} = ${fr(a - b)}. Vérifie : ${fr(a - b)} + ${fr(b)} = ${fr(a)}.`, { vis: POSE(a, b, '−') }); },
    h => { const a = h.n(34, 289), b = h.n(12, 59), u = b % 10, d = b - u; return num(`Pose et calcule : <b>${a} × ${b}</b>`, a * b, `${u ? `${a} × ${u} = ${fr(a * u)}, puis ` : ''}${a} × ${d} = ${fr(a * d)}. En tout : ${fr(a * b)}.`); },
    h => { const a = h.n(112, 689) / 10, b = h.n(215, 1999) / 100, r = propre(a + b); return num('Pose et calcule cette addition.', r, `On aligne les virgules, et on ajoute un zéro : ${fr(a)} = ${a.toFixed(2).replace('.', ',')}. Résultat : ${fr(r)}.`, { vis: POSE(a, b, '+') }); }
  ], 3: [
    h => { const a = h.n(301, 989) / 10, b = h.n(1101, 2899) / 100, r = propre(a - b); return num('Pose et calcule cette soustraction.', r, `On écrit ${a.toFixed(2).replace('.', ',')} pour avoir deux chiffres après la virgule. Résultat : ${fr(r)}.`, { vis: POSE(a, b, '−') }); },
    h => { const a = h.n(112, 985) / 100, b = h.n(3, 9), r = propre(a * b); return num(`Pose et calcule : <b>${fr(a)} × ${b}</b>`, r, `${Math.round(a * 100)} centièmes × ${b} = ${fr(Math.round(a * 100) * b)} centièmes, donc ${fr(r)}.`); },
    h => { const a = h.n(203, 689), b = h.n(21, 59), e = Math.round(a / 100) * 100 * Math.round(b / 10) * 10; return qcm(h, `Sans poser : quel nombre est le plus proche de ${a} × ${b} ?`, fr(e), [fr(e / 10), fr(e * 10), fr(e * 3)], `On arrondit : ${Math.round(a / 100) * 100} × ${Math.round(b / 10) * 10} = ${fr(e)}.`); }
  ], 4: [
    h => { const a = h.n(21, 89) / 10, b = h.n(12, 29), r = propre(a * b); return num(`Défi CM2 : <b>${fr(a)} × ${b}</b>`, r, `${Math.round(a * 10)} dixièmes × ${b} = ${fr(Math.round(a * 10) * b)} dixièmes, donc ${fr(r)}.`); }
  ] } },

{ id: 'multiples', titre: 'Multiples et diviseurs', indice: 'Un multiple de 7 est un résultat de la table de 7. Regarde le dernier chiffre pour 2, 5 et 10.',
  lecon: [
    ['Dans la table', '28 est un <b>multiple</b> de 7, car 7 × 4 = 28. On dit aussi que 7 est un <b>diviseur</b> de 28.', CARREAUX(7, 4)],
    ['Le dernier chiffre suffit', 'Multiple de <b>2</b> : il finit par 0, 2, 4, 6 ou 8. Multiple de <b>5</b> : il finit par 0 ou 5. Multiple de <b>10</b> : il finit par 0.', ''],
    ['Trouver tous les diviseurs', 'Pour 12, on cherche les paires : 1 × 12, 2 × 6, 3 × 4. Les diviseurs de 12 sont 1, 2, 3, 4, 6 et 12.', '']
  ],
  autre: ['Pense à des rangées', '28 élèves peuvent se ranger par 7 sans laisser personne : 4 rangées complètes. Donc 28 est un multiple de 7. Par 5, il en resterait 3.', CARREAUX(7, 4)],
  q: { 1: [
    h => { const n = h.n(3, 9), k = h.n(3, 9), r = n * k; return qcm(h, `Quel nombre est dans la table de ${n} ?`, String(r), [r + 1, r - 1, r + n + 1].map(String), `${n} × ${k} = ${r}.`); },
    h => { const k = h.n(12, 98) * 2; return qcm(h, 'Quel nombre est <b>pair</b> ?', String(k), [k + 1, k + 3, k - 1].map(String), `Un nombre pair finit par 0, 2, 4, 6 ou 8. ${k} finit par ${k % 10}.`); }
  ], 2: [
    h => { const k = h.n(31, 197) * 5 + 0, b = k % 10 === 0 ? k + 5 : k; return qcm(h, 'Quel nombre est un multiple de 5, mais <b>pas</b> de 10 ?', String(b), [b + 5, b + 1, b + 3].map(String), `Il doit finir par 5 : c’est ${b}.`); },
    h => { const n = h.n(6, 9), k = h.n(3, 9), r = h.n(1, n - 1), x = n * k + r; return num(`Quel est le plus grand multiple de ${n} plus petit que ${x} ?`, n * k, `${n} × ${k} = ${n * k} et ${n} × ${k + 1} = ${n * (k + 1)}, qui dépasse ${x}. La réponse est ${n * k}.`); },
    h => { const [n, d, f] = h.parmi([[12, 4, [5, 7, 8]], [18, 6, [4, 5, 8]], [20, 5, [3, 6, 8]], [30, 6, [4, 7, 8]], [42, 7, [4, 5, 9]], [36, 9, [5, 7, 8]]]); return qcm(h, `Lequel est un diviseur de ${n} ?`, String(d), f.map(String), `${n} = ${d} × ${n / d}, sans reste. Donc ${d} est un diviseur de ${n}.`); }
  ], 3: [
    h => { const [n, c, L] = h.parmi([[12, 6, '1, 2, 3, 4, 6, 12'], [10, 4, '1, 2, 5, 10'], [18, 6, '1, 2, 3, 6, 9, 18'], [20, 6, '1, 2, 4, 5, 10, 20'], [16, 5, '1, 2, 4, 8, 16'], [7, 2, '1, 7']]); return num(`Combien de diviseurs a le nombre ${n} ?`, c, `Ses diviseurs sont ${L}. Il y en a ${c}.`); },
    h => { const [a, b, m] = h.parmi([[4, 6, 12], [3, 5, 15], [6, 8, 24], [4, 10, 20], [6, 9, 18], [2, 7, 14]]); return num(`Quel est le plus petit nombre, plus grand que 0, qui est dans la table de ${a} <b>et</b> dans celle de ${b} ?`, m, `${m} = ${a} × ${m / a} et ${m} = ${b} × ${m / b}. Aucun nombre plus petit ne va dans les deux tables.`); }
  ] } },

{ id: 'fractions', titre: 'Les fractions, même plus grandes que 1', indice: 'Le nombre du bas dit en combien de parts égales on coupe UNE unité. Celui du haut dit combien de parts on prend.',
  lecon: [
    ['Couper puis prendre', `Dans ${frac(3, 4)}, le 4 dit qu’on coupe l’unité en 4 parts égales : c’est le <b>dénominateur</b>. Le 3 dit qu’on en prend 3 : c’est le <b>numérateur</b>.`, D.barre(3, 4)],
    ['Dépasser 1', `${frac(7, 4)}, ce sont 7 quarts. 4 quarts font une unité entière, et il reste 3 quarts : ${frac(7, 4)} = 1 + ${frac(3, 4)}.`, D.barre(7, 4)],
    ['Sur la droite', `${frac(7, 4)} est entre 1 et 2. Chaque unité est coupée en 4, et on avance de 7 petits pas depuis 0.`, D.ligne(0, 3, 4, 1.75, '7/4')],
    ['Ajouter des parts', `2 cinquièmes + 1 cinquième = 3 cinquièmes. On ajoute les parts, leur taille ne change pas : ${frac(2, 5)} + ${frac(1, 5)} = ${frac(3, 5)}.`, D.barre(3, 5)]
  ],
  autre: ['Pense à des pizzas', `Chaque pizza est coupée en 4. Tu as 7 parts : c’est 1 pizza entière et 3 parts. ${frac(7, 4)}, c’est donc plus d’une pizza !`, D.barre(7, 4)],
  q: { 1: [
    h => { const b = h.n(3, 8), a = h.n(1, b - 1); return qcmFrac(h, 'Quelle fraction de la barre est colorée ?', [a, b], [[b - a, b], [a, b + 1], [a + 1, b], [a, b - a], [b, a]], `La barre est coupée en ${b} parts égales. ${a} ${a > 1 ? 'sont colorées' : 'est colorée'}.`, { vis: D.barre(a, b) }); },
    h => { const b = h.n(4, 9), a = h.n(1, b - 2), c = h.n(1, b - a); return num(`Complète : ${frac(a, b)} + ${frac(c, b)} = ${frac('?', b)}`, a + c, `On ajoute les parts : ${a} + ${c} = ${a + c}. Ce sont toujours des parts de taille ${frac(1, b)}.`); }
  ], 2: [
    h => { const b = h.n(3, 8), e = h.n(1, 3), r = h.n(1, b - 1); return num(`Complète : ${frac(e * b + r, b)} = ${e} + ${frac('?', b)}`, r, `${e} ${e > 1 ? 'unités' : 'unité'} = ${frac(e * b, b)}. Il reste ${e * b + r} − ${e * b} = ${r}.`, { vis: D.barre(e * b + r, b) }); },
    h => { const b = h.n(3, 6), a = h.n(b + 1, 3 * b - 1); return qcmFrac(h, 'Quelle fraction repère la flèche ?', [a, b], [[a - 1, b], [a + 1, b], [b, a], [a, b + 1]], `Chaque unité est coupée en ${b}. De 0 à la flèche, on compte ${a} petits pas : ${frac(a, b)}.`, { vis: D.ligne(0, 3, b, a / b) }); },
    h => { const b = h.n(3, 9), e = h.n(1, 5), a = e * b + h.n(1, b - 1); return qcm(h, `Entre quels nombres entiers se trouve ${frac(a, b)} ?`, `entre ${e} et ${e + 1}`, [`entre ${e - 1} et ${e}`, `entre ${e + 1} et ${e + 2}`, `entre ${b} et ${a}`], `${e} = ${frac(e * b, b)} et ${e + 1} = ${frac((e + 1) * b, b)}. ${a} est entre ${e * b} et ${(e + 1) * b}.`); }
  ], 3: [
    h => { const b = h.parmi([3, 4, 5, 6, 8]), k = h.n(3, 12); return num(`Combien font ${frac(1, b)} de ${b * k} billes ?`, k, `On partage ${b * k} billes en ${b} parts égales : ${b * k} ÷ ${b} = ${k}.`); },
    h => { const [b, k] = h.parmi([[2, 2], [2, 4], [3, 2], [5, 2], [4, 2], [2, 3]]), a = h.n(1, b - 1), c = h.n(1, k); return num(`Complète : ${frac(a, b)} + ${frac(c, b * k)} = ${frac('?', b * k)}`, a * k + c, `On coupe chaque part en ${k} : ${frac(a, b)} = ${frac(a * k, b * k)}. Puis ${a * k} + ${c} = ${a * k + c}.`); },
    h => { const [b, k] = h.parmi([[3, 4], [4, 3], [5, 2], [5, 3]]), a = h.n(1, b - 1); return ordre(h, CROIS, [[a, b], [a * k - 1, b * k], [a * k + 1, b * k], [b * k + 1, b * k]].map(([x, y]) => [frac(x, y), x / y]), `On met tout en parts de taille ${frac(1, b * k)} : ${frac(a, b)} = ${frac(a * k, b * k)}.`); }
  ], 4: [
    h => { const b = h.parmi([3, 4, 5, 8]), a = h.n(2, b - 1), k = h.n(3, 9); return num(`Défi CM2 : combien font ${frac(a, b)} de ${b * k} € ?`, a * k, `${frac(1, b)} de ${b * k} €, c’est ${k} €. Et ${a} fois ${k}, c’est ${a * k}.`); }
  ] } },

{ id: 'decimaux', titre: 'Les nombres à virgule', indice: 'Écris les nombres avec autant de chiffres après la virgule : 3,7 = 3,70.',
  lecon: [
    ['Couper en 10, puis en 100', `Une unité coupée en 10 donne des <b>dixièmes</b> : ${frac(3, 10)} = 0,3. Un dixième coupé en 10 donne des <b>centièmes</b> : ${frac(37, 100)} = 0,37.`, D.ligne(0, 1, 10, .3, '0,3')],
    ['Chaque chiffre a sa place', 'Dans 3,75, il y a 3 unités, 7 dixièmes et 5 centièmes. La virgule marque la place des unités.', D.tableau([['', 'unités', 'dixièmes', 'centièmes'], ['3,75', '3', '7', '5']])],
    ['Le piège', 'Qui est le plus grand, 3,7 ou 3,45 ? On ne compare pas 7 et 45 ! 3,7 = 3,70. Et 70 centièmes, c’est plus que 45 centièmes. Donc <b>3,7 est plus grand</b>.', D.ligne(3, 4, 10, 3.7, '3,7')]
  ],
  autre: ['Pense à de la monnaie', '3,7 €, c’est 3 € et 70 centimes. 3,45 €, c’est 3 € et 45 centimes. Tu préfères avoir lequel ?', D.modele([['3,70 €', [['3 €', 180], ['70 c', 105, 1]]], ['3,45 €', [['3 €', 180], ['45 c', 68, 1]]]])],
  q: { 1: [
    h => { const a = h.n(1, 9); return num(`Écris avec une virgule : ${frac(a, 10)}`, a / 10, `${a} dixième${a > 1 ? 's' : ''}, c’est ${fr(a / 10)}.`, { vis: D.ligne(0, 1, 10, a / 10) }); },
    h => { const e = h.n(1, 9), c = h.n(11, 99); return num(`J’ai ${e} euro${e > 1 ? 's' : ''} et ${c} centimes. Écris cette somme en euros, avec une virgule.`, e + c / 100, `${e},${c} € : avant la virgule, les euros. Après, les centimes.`); }
  ], 2: [
    h => { const e = h.n(1, 9), d = h.n(3, 9), c = (d - h.n(1, 2)) * 10 + h.n(1, 9), A = e + d / 10, B = e + c / 100; return qcm(h, 'Quel est le plus grand nombre ?', fr(A), [fr(B), 'Ils sont égaux', fr(e + d / 100)], `${fr(A)} = ${fr(A)}0. ${d * 10} centièmes, c’est plus que ${c} centièmes.`); },
    h => { const c = h.melange([1, 2, 3, 4, 5, 6, 7, 8, 9]), i = h.n(0, 1), x = +(`${c[0]}${c[1]}.${c[2]}${c[3]}`); return num(`Quel est le chiffre des <b>${['dixièmes', 'centièmes'][i]}</b> dans ${fr(x)} ?`, c[2 + i], `Juste après la virgule : les dixièmes (${c[2]}), puis les centièmes (${c[3]}).`); },
    h => { const e = h.n(1, 6), c = h.parmi([3, 7, 8, 24, 35, 61]); return num(`Écris avec une virgule : ${e} + ${frac(c, 100)}`, e + c / 100, `${c} centièmes s’écrivent ${c < 10 ? '0' + c : c} après la virgule : ${fr(e + c / 100)}.`); },
    h => { const e = h.n(2, 9), d = h.n(3, 8); return ordre(h, CROIS, [e + d / 10, e + (d * 10 - 5) / 100, e + d / 100, e + (d * 10 + 5) / 100].map(v => [fr(v), v]), 'Ajoute un zéro pour avoir deux chiffres après la virgule partout, puis compare.'); }
  ], 3: [
    h => { const x = h.n(1, 30), d = h.n(0, 9), c = h.parmi([1, 2, 3, 6, 7, 8, 9]), v = x + d / 10 + c / 100; return num(`Arrondis ${fr(v)} à l’<b>entier</b> le plus proche.`, x + (d > 4 ? 1 : 0), `Le chiffre des dixièmes est ${d}. ${d > 4 ? `Il vaut 5 ou plus : on monte à ${x + 1}.` : `Il est plus petit que 5 : on reste à ${x}.`}`); },
    h => { const a = h.n(112, 987) / 100, k = h.parmi([10, 100]); return num(`${fr(a)} × ${k} = ?`, a * k, `Chaque chiffre prend une valeur ${k} fois plus grande. 1 centième devient ${k === 10 ? '1 dixième' : '1 unité'} : ${fr(a * k)}.`); },
    h => { const e = h.n(1, 8), d = h.n(1, 8); return qcm(h, `Quel nombre est <b>entre</b> ${fr(e + d / 10)} et ${fr(e + (d + 1) / 10)} ?`, fr(e + d / 10 + .05), [fr(e + d / 100), fr(e + (d + 1) / 10 + .05), fr(e + 1 + d / 10)], `${fr(e + d / 10)} = ${(e + d / 10).toFixed(2).replace('.', ',')}. Entre les deux, il y a encore 9 nombres avec deux chiffres après la virgule.`); }
  ], 4: [
    h => { const e = h.n(2, 9), d = h.n(2, 8); return ordre(h, 'Défi CM2. ' + CROIS, [e + d / 10, e + d / 100, e + (d * 100 + 5) / 1000, e + (d * 100 - 5) / 1000].map(v => [fr(v), v]), 'Avec trois chiffres après la virgule partout, la comparaison devient facile.'); }
  ] } },

{ id: 'division', titre: 'La division avec reste', indice: 'Cherche dans la table du diviseur le plus grand résultat qui ne dépasse pas le nombre.',
  lecon: [
    ['Partager', '38 cartes pour 5 joueurs. 5 × 7 = 35, et 5 × 8 = 40, c’est trop. Chacun reçoit <b>7</b> cartes, il en reste <b>3</b>.', D.modele([['38', [['5 × 7 = 35', 240, 1], ['3', 40]]]])],
    ['Le reste est petit', 'Le reste est toujours plus petit que le diviseur. S’il reste 6 cartes pour 5 joueurs, on peut encore en donner une à chacun !', ''],
    ['Vérifier', '38 = 5 × 7 + 3. Cette égalité prouve que le calcul est juste. Fais-la à chaque fois, elle prend dix secondes.', '']
  ],
  autre: ['Pense à des sauts', 'Une grenouille saute de 5 en 5 : 5, 10, 15, 20, 25, 30, 35. Après 7 sauts, il lui manque 3 pour arriver à 38.', ''],
  q: { 1: [
    h => { const a = h.n(3, 9), b = h.n(3, 9); return num(`${a * b} ÷ ${a} = ?`, b, `${a} × ${b} = ${a * b}, donc ${a * b} ÷ ${a} = ${b}.`); },
    h => { const a = h.n(3, 6), b = h.n(4, 9); return num(`${a * b} bonbons partagés entre ${a} enfants, à parts égales. Combien chacun en a-t-il ?`, b, `${a} × ${b} = ${a * b}. Chacun en a ${b}.`); }
  ], 2: [
    h => { const b = h.n(3, 9), q = h.n(4, 12), r = h.n(1, b - 1), x = b * q + r, k = h.n(0, 1); return num(`On divise ${x} par ${b}. Quel est le <b>${k ? 'reste' : 'quotient'}</b> ?`, k ? r : q, `${x} = ${b} × ${q} + ${r}. Le quotient est ${q}, le reste est ${r}.`); },
    h => { const b = h.n(3, 8), q = h.n(21, 89), r = h.n(0, b - 1), x = b * q + r; return num(`Pose la division de ${x} par ${b}. Quel est le <b>quotient</b> entier ?`, q, `${b} × ${q} = ${b * q}${r ? `, et il reste ${r}` : ''}. Le quotient est ${q}.`); }
  ], 3: [
    h => { const b = h.n(4, 9), q = h.n(5, 12), r = h.n(1, b - 1); return num(`${b * q + r} élèves partent en canoë. Un canoë a ${b} places. Combien faut-il de canoës <b>au minimum</b> ?`, q + 1, `${b * q + r} = ${b} × ${q} + ${r}. Avec ${q} canoës, ${r} élève${r > 1 ? 's restent' : ' reste'} sur la rive. Il en faut ${q + 1}.`); },
    h => { const b = h.n(4, 9), q = h.n(5, 12), r = h.n(1, b - 1); return num(`On range ${b * q + r} œufs dans des boîtes de ${b}. Combien de boîtes sont <b>pleines</b> ?`, q, `${b * q + r} = ${b} × ${q} + ${r}. Il y a ${q} boîtes pleines. La dernière n’est pas complète.`); },
    h => { const b = h.n(4, 9), q = h.n(6, 19), r = h.n(1, b - 1); return num(`Je pense à un nombre. Si je le divise par ${b}, le quotient est ${q} et le reste est ${r}. Quel est ce nombre ?`, b * q + r, `${b} × ${q} + ${r} = ${b * q + r}.`); }
  ], 4: [
    h => { const b = h.parmi([2, 4, 5]), q = h.n(21, 99) / (b === 5 ? 5 : b === 4 ? 4 : 2), x = propre(b * Math.round(q * 4) / 4); return num(`Défi CM2 : on partage ${fr(x)} € entre ${b} personnes. Combien reçoit chacune, en euros ?`, x / b, `${fr(x)} ÷ ${b} = ${fr(x / b)}. Vérifie : ${fr(x / b)} × ${b} = ${fr(x)}.`); }
  ] } },

{ id: 'problemes', titre: 'Les problèmes à étapes', indice: 'Cherche la question cachée : que faut-il savoir avant de répondre ?',
  lecon: [
    ['La question cachée', 'Tom achète 3 albums à 12 € et paie avec 50 €. Combien lui rend-on ? Avant de répondre, il faut le prix total : 3 × 12 = 36 €. Ensuite, 50 − 36 = <b>14 €</b>.', D.modele([['50 €', [['3 × 12 = 36', 210, 1], ['?', 82]]]])],
    ['Le schéma', 'Dessine une barre pour le tout, et coupe-la en parties. Le dessin dit souvent quelle opération choisir.', ''],
    ['« Fois plus » n’est pas « de plus »', 'Léa a 6 billes. Max en a <b>4 fois plus</b> : 6 × 4 = 24. Noé en a <b>4 de plus</b> : 6 + 4 = 10.', D.modele([['Léa', [['6', 60, 1]]], ['Max', [['6', 60, 1], ['6', 60, 1], ['6', 60, 1], ['6', 60, 1]]]])]
  ],
  autre: ['Raconte l’histoire', 'Ferme les yeux et joue la scène : qu’est-ce qui se passe d’abord ? Ensuite ? Écris un calcul pour chaque moment de l’histoire.', ''],
  q: { 1: [
    h => { const a = h.n(112, 480), b = h.n(35, 99); return num(`Un livre a ${a} pages. J’en ai lu ${b}. Combien de pages me reste-t-il ?`, a - b, `${a} − ${b} = ${a - b}.`); },
    h => { const a = h.n(4, 9), b = h.n(6, 12); return num(`${a} paquets de ${b} cartes. Combien de cartes en tout ?`, a * b, `${a} × ${b} = ${a * b}.`); }
  ], 2: [
    h => { const n = h.n(3, 5), p = h.n(6, 14), b = n * p < 50 ? 50 : 100; return num(`J’achète ${n} bandes dessinées à ${p} € chacune. Je paie avec un billet de ${b} €. Combien d’euros me rend-on ?`, b - n * p, `Le prix total : ${n} × ${p} = ${n * p} €. On me rend ${b} − ${n * p} = ${b - n * p} €.`); },
    h => { const a = h.n(4, 12), k = h.n(3, 6), f = h.n(0, 1); return num(`Inès a ${a} cartes. Sam en a <b>${k} ${f ? 'fois plus' : 'de plus'}</b>. Combien Sam en a-t-il ?`, f ? a * k : a + k, f ? `« Fois plus » : on multiplie. ${a} × ${k} = ${a * k}.` : `« De plus » : on ajoute. ${a} + ${k} = ${a + k}.`); },
    h => { const a = h.n(3, 9), x = h.n(4, 15), b = h.n(2, 20); return num(`${a} × ■ + ${b} = ${a * x + b}. Combien vaut ■ ?`, x, `On enlève ${b} : ${a * x}. Puis ${a * x} ÷ ${a} = ${x}.`); }
  ], 3: [
    h => { const t = h.n(4, 9), b = h.n(4, 8), v = h.n(3, 9), T0 = t * b + v; return num(`Un club a ${T0} ballons. Il remplit ${t} sacs avec le même nombre de ballons, et il en reste ${v}. Combien y a-t-il de ballons dans chaque sac ?`, b, `Dans les sacs : ${T0} − ${v} = ${t * b}. Puis ${t * b} ÷ ${t} = ${b}.`); },
    h => { const p = h.n(3, 9), d = h.n(2, 8), s = 2 * p + d; return num(`Un ballon et un sifflet coûtent ensemble ${s} €. Le ballon coûte ${d} € de plus que le sifflet. Combien coûte le <b>sifflet</b>, en euros ?`, p, `Sans les ${d} € de plus, il reste ${s - d} € pour deux prix égaux : ${s - d} ÷ 2 = ${p}.`); },
    h => { const a = h.n(2, 4), b = h.n(2, 4), c = h.n(2, 3); return num(`${a} t-shirts, ${b} shorts et ${c} casquettes. Combien de tenues différentes peux-tu faire, avec un de chaque ?`, a * b * c, `Pour chaque t-shirt, ${b} shorts, et pour chaque duo, ${c} casquettes : ${a} × ${b} × ${c} = ${a * b * c}.`); }
  ], 4: [
    h => { const e = h.n(5, 9), a = h.n(4, 7), t = h.n(20, 30), n = h.n(3, t - 4); return num(`Défi CM2 : ${t} personnes vont au musée. Un adulte paie ${a + e} €, un enfant paie ${a} €. En tout, elles paient ${fr(t * a + n * e)} €. Combien y a-t-il d’adultes ?`, n, `Si tous étaient des enfants : ${t} × ${a} = ${t * a} €. Il y a ${n * e} € de plus. Chaque adulte ajoute ${e} € : ${n * e} ÷ ${e} = ${n}.`); }
  ] } },

{ id: 'durees', titre: 'Lire l’heure et calculer une durée', indice: 'Va d’abord jusqu’à l’heure pile suivante, puis continue. Une heure, c’est 60 minutes, pas 100.',
  lecon: [
    ['Deux aiguilles', 'La petite aiguille montre les heures. La grande montre les minutes : chaque nombre vaut 5 minutes. Ici, il est <b>4 h 35</b>.', HORLOGE(4, 35)],
    ['Par l’heure pile', 'De 14 h 40 à 16 h 15 : 20 minutes jusqu’à 15 h, 1 heure jusqu’à 16 h, puis 15 minutes. En tout : <b>1 h 35</b>.', D.temps([['14 h 40', 'départ'], ['15 h', '+ 20 min'], ['16 h', '+ 1 h'], ['16 h 15', '+ 15 min', 1]])],
    ['60, pas 100', '1 h 50 + 20 min, ce n’est pas 1 h 70 ! 70 minutes, c’est 1 heure et 10 minutes. On obtient <b>2 h 10</b>.', '']
  ],
  autre: ['Pense à un match', 'Un match commence à 14 h 40. À 15 h, 20 minutes sont passées. Tu comptes par étapes, comme des arrêts de bus sur la ligne du temps.', ''],
  q: { 1: [
    h => { const H = h.n(1, 11), m = h.n(1, 11) * 5, x = a => `${a[0]} h ${String(a[1]).padStart(2, '0')}`; return qcm(h, 'Quelle heure est-il ?', x([H, m]), [x([H % 12 + 1, m]), x([m / 5, H * 5]), x([H, 60 - m === m ? 5 : 60 - m])].filter(s => s !== x([H, m])).concat(x([H, (m + 10) % 60])), `La petite aiguille a passé le ${H}. La grande est sur le ${m / 5} : ${m / 5} × 5 = ${m} minutes.`, { vis: HORLOGE(H, m) }); },
    h => { const a = h.n(1, 3), m = h.n(1, 11) * 5; return num(`Combien de minutes y a-t-il dans ${a} h ${m} min ?`, a * 60 + m, `${a} × 60 = ${a * 60}, puis + ${m} : ${a * 60 + m} minutes.`); }
  ], 2: [
    h => { const H = h.n(8, 18), m = h.n(5, 11) * 5, d = h.n(3, 9) * 5 + 60 - m; return num(`Un film commence à ${H} h ${m} et finit à ${H + 1} h ${String(d + m - 60).padStart(2, '0')}. Combien de <b>minutes</b> dure-t-il ?`, d, `${60 - m} minutes jusqu’à ${H + 1} h, puis ${d + m - 60} minutes : ${d} minutes.`); },
    h => { const H = h.n(8, 18), m = h.n(7, 11) * 5, d = h.n(5, 11) * 5, f = m + d, x = (a, b) => `${a} h ${String(b).padStart(2, '0')}`; return qcm(h, `L’entraînement commence à ${x(H, m)} et dure ${d} minutes. À quelle heure finit-il ?`, x(H + 1, f - 60), [x(H, f - 60), x(H + 2, f - 60), x(H + 1, (f - 60 + 10) % 60)], `Jusqu’à ${H + 1} h, il y a ${60 - m} minutes. Il en reste ${f - 60} : ${x(H + 1, f - 60)}.`); }
  ], 3: [
    h => { const H = h.n(9, 15), m = h.n(2, 11) * 5, a = h.n(1, 3), b = h.n(1, 11) * 5, t = H * 60 + m + a * 60 + b; return num(`Départ à ${H} h ${m}, arrivée à ${Math.floor(t / 60)} h ${String(t % 60).padStart(2, '0')}. Combien de <b>minutes</b> dure le trajet ?`, a * 60 + b, `Le trajet dure ${a} h ${b} min. ${a} × 60 + ${b} = ${a * 60 + b} minutes.`); },
    h => { const H = h.n(10, 17), d = h.n(13, 17) * 5, t = H * 60 - d; return qcm(h, `Il faut arriver à ${H} h. Le trajet dure ${d} minutes. À quelle heure faut-il partir ?`, `${Math.floor(t / 60)} h ${t % 60}`, [`${Math.floor(t / 60) + 1} h ${t % 60}`, `${H - 1} h ${100 - (d % 60) > 59 ? 15 : 100 - (d % 60)}`, `${H - 1} h ${d % 60 < 10 ? '0' : ''}${d % 60}`].filter(x => x !== `${Math.floor(t / 60)} h ${t % 60}`).concat(`${Math.floor(t / 60) - 1} h ${t % 60}`), `${d} minutes, c’est 1 h et ${d - 60} min. On recule d’une heure : ${H - 1} h. Puis de ${d - 60} minutes : ${Math.floor(t / 60)} h ${t % 60}.`); }
  ] } },

{ id: 'mesures', titre: 'Longueurs, masses et contenances', indice: 'Mets tout dans la même unité avant de comparer ou de calculer.',
  lecon: [
    ['Les mêmes préfixes partout', '<b>Kilo</b> veut dire 1\u202f000 : 1 km = 1\u202f000 m et 1 kg = 1\u202f000 g. <b>Centi</b> veut dire centième : 100 cm = 1 m. <b>Milli</b> veut dire millième : 1\u202f000 mm = 1 m.', D.tableau([['', 'km', 'm', 'cm'], ['1 km', '1', '1\u202f000', '100\u202f000'], ['1 m', '', '1', '100']])],
    ['Les liquides', '1 L = 10 dL = 100 cL = 1\u202f000 mL. Une petite bouteille d’eau de 50 cL, c’est un demi-litre.', ''],
    ['Le bon ordre de grandeur', 'Une trousse pèse environ 200 <b>g</b>, un éléphant environ 5 <b>t</b>. 1 tonne = 1\u202f000 kg. Demande-toi toujours : est-ce possible ?', '']
  ],
  autre: ['Pense à ton corps', 'Un grand pas fait environ 1 m. Un doigt a une largeur d’environ 1 cm. Une bouteille d’eau de 1 L pèse environ 1 kg. Ces repères t’évitent les réponses impossibles.', ''],
  q: { 1: [
    h => { const a = h.n(2, 9), [u, v, k] = h.parmi([['m', 'cm', 100], ['km', 'm', 1000], ['kg', 'g', 1000], ['L', 'cL', 100], ['cm', 'mm', 10]]); return num(`${a} ${u} = ? ${v}`, a * k, `1 ${u} = ${fr(k)} ${v}, donc ${a} ${u} = ${fr(a * k)} ${v}.`); },
    h => { const [o, r, f] = h.parmi([['un crayon', '17 cm', ['17 m', '17 mm', '17 km']], ['une pomme', '150 g', ['150 kg', '15 kg', '1 g']], ['une voiture', '1\u202f300 kg', ['1\u202f300 g', '13 kg', '130 t']], ['une baignoire pleine', '150 L', ['150 cL', '2 L', '15 mL']], ['la hauteur d’une porte', '2 m', ['20 m', '20 cm', '2 km']]]); return qcm(h, `Quelle mesure est possible pour ${o} ?`, r, f, `${r} : compare avec un objet que tu connais bien.`); }
  ], 2: [
    h => { const a = h.n(1, 8), b = h.n(5, 95) * 10, [u, v] = h.parmi([['km', 'm'], ['kg', 'g']]); return num(`${a} ${u} ${b} ${v} = ? ${v}`, a * 1000 + b, `${a} ${u} = ${fr(a * 1000)} ${v}, puis + ${b} : ${fr(a * 1000 + b)} ${v}.`); },
    h => { const k = h.parmi([10, 20, 25, 50]), n = h.n(1, 3); return num(`Combien de verres de ${k} cL peut-on remplir avec ${n} L d’eau ?`, n * 100 / k, `${n} L = ${n * 100} cL. Puis ${n * 100} ÷ ${k} = ${n * 100 / k}.`); },
    h => { const a = h.n(1, 4); return ordre(h, 'Range de la plus <b>courte</b> à la plus <b>longue</b>.', [[`${a} m`, a * 1000], [`${a * 10 + 5} cm`, a * 100 + 50], [`${a * 1000 + 30} mm`, a * 1000 + 30], [`${a} km`, a * 1e6]], `En millimètres : ${a} m = ${fr(a * 1000)} mm et ${a * 10 + 5} cm = ${a * 100 + 50} mm.`); }
  ], 3: [
    h => { const n = h.n(3, 9), g = h.n(12, 45) * 10, r = 5000 - n * g; return num(`Une caisse vide pèse 1 kg. On y met ${n} livres de ${g} g. Combien pèse la caisse pleine, en <b>grammes</b> ?`, 1000 + n * g, `${n} × ${g} = ${fr(n * g)} g. Avec la caisse : ${fr(1000 + n * g)} g.`); },
    h => { const a = h.n(1, 9), b = h.n(11, 95); return num(`${a} m ${b} cm = ? m. Écris avec une virgule.`, a + b / 100, `${b} cm, c’est ${b} centièmes de mètre : ${fr(a + b / 100)} m.`); }
  ] } },

{ id: 'aires', titre: 'Périmètre et aire', indice: 'Le périmètre, c’est le tour. L’aire, c’est la place à l’intérieur : compte les carreaux.',
  lecon: [
    ['Faire le tour', 'Le <b>périmètre</b> est la longueur du tour. Pour un rectangle de 6 cm sur 3 cm : 6 + 3 + 6 + 3 = <b>18 cm</b>.', D.rect(6, 3)],
    ['Compter la place', 'L’<b>aire</b> est la place à l’intérieur. On la mesure avec des carreaux. Un carreau de 1 cm de côté a une aire de <b>1 cm²</b>.', CARREAUX(6, 3)],
    ['Attention', 'Deux figures peuvent avoir le même tour et pas la même place. Un long couloir étroit a un grand tour, mais peu de place.', '']
  ],
  autre: ['Pense à un jardin', 'Le périmètre, c’est la clôture autour. L’aire, c’est la pelouse à tondre.', CARREAUX(5, 3)],
  q: { 1: [
    h => { const c = h.n(3, 12); return num(`Un carré a des côtés de <b>${c} cm</b>. Quel est son périmètre, en cm ?`, 4 * c, `4 côtés égaux : 4 × ${c} = ${4 * c} cm.`, { vis: D.rect(c, c) }); },
    h => { const a = h.n(3, 9), b = h.n(2, 5); return num('Combien de carreaux y a-t-il dans cette figure ?', a * b, `${b} rangées de ${a} carreaux : ${b} × ${a} = ${a * b}.`, { vis: CARREAUX(a, b) }); }
  ], 2: [
    h => { const L = h.n(7, 15), l = h.n(2, 6); return num('Quel est le <b>périmètre</b> de ce rectangle, en cm ?', 2 * (L + l), `${L} + ${l} + ${L} + ${l} = ${2 * (L + l)} cm.`, { vis: D.rect(L, l) }); },
    h => { const a = h.n(5, 9), b = h.n(3, 5), t = h.n(1, 3); return num('Chaque carreau a une aire de 1 cm². Quelle est l’<b>aire</b> de la figure, en cm² ?', a * b - t, `Le rectangle complet ferait ${a * b} carreaux. Il en manque ${t} : ${a * b - t} cm².`, { vis: CARREAUX(a, b, t) }); },
    h => { const a = h.n(4, 8), b = h.n(2, 3); return num('Chaque carreau a des côtés de 1 cm. Quel est le <b>périmètre</b> de ce rectangle, en cm ?', 2 * (a + b), `On fait le tour : ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} cm. Attention, ce n’est pas le nombre de carreaux.`, { vis: CARREAUX(a, b) }); }
  ], 3: [
    h => { const L = h.n(6, 14), l = h.n(2, 5); return num(`Un rectangle a un périmètre de ${2 * (L + l)} cm. Sa longueur mesure ${L} cm. Combien mesure sa <b>largeur</b>, en cm ?`, l, `Une longueur et une largeur font la moitié du tour : ${L + l} cm. Donc ${L + l} − ${L} = ${l} cm.`); },
    h => { const a = h.n(5, 9), b = h.n(3, 5), t = h.n(1, 3); return num('Carreaux de 1 cm de côté. On a enlevé un coin. Quel est le <b>périmètre</b> de la figure, en cm ?', 2 * (a + b), `Le tour garde la même longueur : on descend et on avance autant que pour le rectangle complet. 2 × (${a} + ${b}) = ${2 * (a + b)} cm.`, { vis: CARREAUX(a, b, t) }); }
  ], 4: [
    h => { const L = h.n(12, 25), l = h.n(4, 9); return num(`Défi CM2 : quelle est l’aire d’un rectangle de ${L} m sur ${l} m, en m² ?`, L * l, `${l} rangées de ${L} carrés de 1 m² : ${L} × ${l} = ${L * l} m².`); }
  ] } },

{ id: 'geometrie', titre: 'Figures, droites et solides', indice: 'Vérifie une propriété à la fois : les côtés sont-ils égaux ? Y a-t-il des angles droits ?',
  lecon: [
    ['Les quadrilatères', 'Le <b>rectangle</b> a 4 angles droits. Le <b>losange</b> a 4 côtés égaux. Le <b>carré</b> a les deux : il est à la fois rectangle et losange.', svg(300, 180, FIG.losange, 'un losange')],
    ['Les triangles', '<b>Rectangle</b> : un angle droit. <b>Isocèle</b> : 2 côtés égaux. <b>Équilatéral</b> : 3 côtés égaux. Les petits traits montrent les côtés égaux.', svg(300, 180, FIG['triangle isocèle'], 'un triangle isocèle')],
    ['Deux droites', '<b>Perpendiculaires</b> : elles se coupent en formant un angle droit. <b>Parallèles</b> : elles ne se coupent jamais, comme des rails.', '']
  ],
  autre: ['Pense à des cartes d’identité', 'Chaque figure a une fiche : nombre de côtés, côtés égaux, angles droits. Si tout correspond, c’est elle. Le dessin peut être penché, la fiche ne change pas.', ''],
  q: { 1: [
    h => { const k = h.parmi(Object.keys(FIG)); return qcm(h, 'Quel est le nom le plus précis de cette figure ?', k, Object.keys(FIG).filter(x => x !== k && !(k === 'triangle équilatéral' && x === 'triangle isocèle') && !(k === 'carré' && /^(rectangle|losange)$/.test(x))), 'Regarde les angles droits et les côtés égaux.', { vis: svg(300, 180, FIG[k], 'une figure') }); },
    h => { const [s, f] = h.parmi([['cube', 6], ['pavé droit', 6]]); return num(`Combien de faces a un ${s} ?`, f, `Dessus, dessous, devant, derrière, gauche, droite : ${f} faces.`); }
  ], 2: [
    h => qcm(h, 'J’ai 4 côtés égaux, mais aucun angle droit. Qui suis-je ?', 'un losange', ['un carré', 'un rectangle', 'un triangle équilatéral'], 'Quatre côtés égaux : losange ou carré. Sans angle droit, c’est un losange.'),
    h => { const r = h.n(3, 19); return h.n(0, 1) ? num(`Un cercle a un rayon de ${r} cm. Quel est son <b>diamètre</b>, en cm ?`, 2 * r, `Le diamètre est le double du rayon : ${2 * r} cm.`, { vis: D.cercle(`${r} cm`, 0) }) : num(`Un cercle a un diamètre de ${2 * r} cm. Quel est son <b>rayon</b>, en cm ?`, r, `Le rayon est la moitié du diamètre : ${r} cm.`, { vis: D.cercle(`${2 * r} cm`, 1) }); },
    h => qcm(h, 'Deux droites qui ne se coupent jamais, même si on les prolonge, sont :', 'parallèles', ['perpendiculaires', 'isocèles', 'symétriques'], 'Comme des rails de train. Perpendiculaires : elles forment un angle droit.'),
    h => { const [s, r, a] = h.parmi([['un dé à jouer', 'un cube', ['un pavé droit qui n’est pas un cube', 'une pyramide', 'un cylindre']], ['une boîte de conserve', 'un cylindre', ['un cône', 'une boule', 'un prisme droit']], ['une boîte de céréales', 'un pavé droit', ['un cube', 'une pyramide', 'un cylindre']], ['un cornet de glace', 'un cône', ['un cylindre', 'une pyramide', 'une boule']]]); return qcm(h, `Quel solide ressemble à ${s} ?`, r, a, `${s[0].toUpperCase() + s.slice(1)} a la forme d’${r}.`); }
  ], 3: [
    h => { const [f, n, e] = h.parmi([['carré', 4, 'deux droites qui passent par les milieux des côtés, et les deux diagonales'], ['rectangle qui n’est pas un carré', 2, 'les droites qui passent par les milieux des côtés. Les diagonales ne marchent pas : plie une feuille pour vérifier'], ['triangle équilatéral', 3, 'une par sommet'], ['losange qui n’est pas un carré', 2, 'ses deux diagonales']]); return num(`Combien d’<b>axes de symétrie</b> a un ${f} ?`, n, `Il y en a ${n} : ${e}.`); },
    h => qcm(h, 'Quelle phrase est vraie ?', 'Tous les carrés sont des rectangles.', ['Tous les rectangles sont des carrés.', 'Tous les losanges sont des carrés.', 'Un triangle peut avoir deux angles droits.'], 'Un rectangle, c’est 4 angles droits. Le carré les a : il est donc aussi un rectangle.'),
    h => { const [s, v, a] = h.parmi([['cube', 8, 12], ['pyramide à base carrée', 5, 8]]), k = h.n(0, 1); return num(`Combien ${k ? 'd’arêtes' : 'de sommets'} a ${s === 'cube' ? 'un' : 'une'} ${s} ?`, k ? a : v, `${v} sommets, les coins, et ${a} arêtes, les bords.`); }
  ] } },

{ id: 'donnees', titre: 'Graphiques et hasard', indice: 'Lis le titre et les deux axes avant de chercher la réponse.',
  lecon: [
    ['Lire un diagramme', 'Chaque barre est un nombre. Pour comparer deux barres, on fait une <b>soustraction</b>. Pour tout compter, on <b>additionne</b>.', DIAG([['lundi', 6], ['mardi', 9], ['jeudi', 4], ['vend.', 11]], 'livres')],
    ['Certain, possible, impossible', 'Avec un dé : obtenir 7 est <b>impossible</b>. Obtenir moins de 7 est <b>certain</b>. Obtenir 6 est <b>possible, mais peu probable</b>.', ''],
    ['Comparer les chances', 'Dans ce sac, il y a plus de billes rouges. Tirer une rouge est plus probable, mais ce n’est pas sûr.', D.sac([['rouge', 5], ['bleue', 2]])]
  ],
  autre: ['Pense à une loterie', 'Plus tu as de tickets, plus tu as de chances. Avec 5 tickets sur 7, tu gagnes souvent, mais pas toujours.', ''],
  q: { 1: [
    h => { const L = ['lundi', 'mardi', 'jeudi', 'vend.'].map((j, i) => [j, h.n(2, 7) + i * 3]), k = h.n(0, 3); return num(`Voici les livres prêtés par la bibliothèque. Combien de livres ${L[k][0] === 'vend.' ? 'vendredi' : L[k][0]} ?`, L[k][1], `On lit la hauteur de la barre : ${L[k][1]}.`, { vis: DIAG(L, 'livres prêtés') }); }
  ], 2: [
    h => { const L = h.melange(['foot', 'judo', 'danse', 'tennis']).map((j, i) => [j, h.n(3, 9) + i * 4]), T0 = L.reduce((a, x) => a + x[1], 0), k = h.n(0, 1); return k ? num('Combien d’élèves ont répondu <b>en tout</b> ?', T0, `${L.map(x => x[1]).join(' + ')} = ${T0}.`, { vis: DIAG(L, 'sports préférés') }) : num(`Combien d’élèves de <b>plus</b> ont choisi ${L[3][0]} plutôt que ${L[0][0]} ?`, L[3][1] - L[0][1], `${L[3][1]} − ${L[0][1]} = ${L[3][1] - L[0][1]}.`, { vis: DIAG(L, 'sports préférés') }); },
    h => { const [e, r] = h.parmi([['obtenir un nombre plus petit que 7', 'certain'], ['obtenir 8', 'impossible'], ['obtenir un 6', 'possible, mais pas certain'], ['obtenir un nombre pair', 'possible, mais pas certain']]); return qcm(h, `On lance un dé à 6 faces. « ${e[0].toUpperCase() + e.slice(1)} », c’est :`, r, ['certain', 'impossible', 'possible, mais pas certain'], 'Les résultats possibles sont 1, 2, 3, 4, 5 et 6.'); }
  ], 3: [
    h => { const r = h.n(2, 6), b = r + h.n(1, 4); return num(`On tire une bille sans regarder. Combien de billes <b>rouges</b> faut-il ajouter pour avoir autant de chances de tirer rouge que bleue ?`, b - r, `Il faut autant de rouges que de bleues : ${b} − ${r} = ${b - r}.`, { vis: D.sac([['rouge', r], ['bleue', b]]) }); },
    h => qcm(h, 'Une pièce est tombée 4 fois de suite sur pile. Au prochain lancer :', 'pile et face ont autant de chances', ['face est presque sûr', 'pile est presque sûr', 'face est impossible'], 'La pièce n’a pas de mémoire. Chaque lancer repart à égalité.'),
    h => { const a = h.n(12, 25), b = h.n(5, 11), c = h.n(6, 15), t = a + b + c; return num(`Dans une classe de ${t} élèves, ${a} viennent à pied, ${b} à vélo et les autres en voiture. Combien viennent en <b>voiture</b> ?`, c, `${a} + ${b} = ${a + b}. Puis ${t} − ${a + b} = ${c}.`); }
  ] } }
];

/* ---------- AJOUTS v4 : compléments du programme de CM1, toujours en fin de liste ---------- */
const AJOUTE = (L, id, n, ...q) => { const s = L.find(x => x.id === id).q; s[n] = (s[n] || []).concat(q); };
const ANG2 = (l, x0 = 260) => svg(x0 * l.length, 190, l.map(([d, r, L, n], i) => { const P = (a, k) => `${(x0 * (i + .5) + k * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(125 - k * Math.sin(a * Math.PI / 180)).toFixed(1)}`; return `<path d="M${P(0, 0)}L${P(r, 34)}A34 34 0 0 0 ${P(r + d, 34)}z" class="plein"/><path d="M${P(r, L)}L${P(0, 0)}L${P(r + d, L)}" class="trait"/>${n ? T(x0 * (i + .5), 180, n, 'class="fort"') : ''}`; }).join(''), l.length > 1 ? 'deux angles' : 'un angle');
const GRILLE = (W, H, l, o = {}) => svg(W * 36 + 8, H * 36 + 8, [...Array(W * H).keys()].map(i => `<rect x="${4 + i % W * 36}" y="${4 + Math.floor(i / W) * 36}" width="36" height="36" class="vide"/>`).join('') + l.map(([x, y, t]) => t ? T(22 + x * 36, 29 + y * 36, t, 'class="fort"') : `<rect x="${4 + x * 36}" y="${4 + y * 36}" width="36" height="36" class="plein"/>`).join('') + (o.axe ? `<path d="M${4 + o.axe * 36} 0V${H * 36 + 8}" stroke="#e0233f" stroke-width="5" stroke-dasharray="10 6"/>` : '') + (o.robot ? `<path d="M${22 + o.robot[0] * 36} ${10 + o.robot[1] * 36}l11 24h-22z" fill="#e0233f"/>` : ''), o.alt || 'un quadrillage');
const FORMES_M = { rond: x => `<circle cx="${x + 20}" cy="26" r="15" fill="#e0233f"/>`, carré: x => `<rect x="${x + 6}" y="12" width="28" height="28" fill="#2274e5"/>`, triangle: x => `<path d="M${x + 20} 9l17 32h-34z" fill="#f2b705"/>` };
const MOTIF = l => svg(l.length * 42 + 6, 52, l.map((f, i) => FORMES_M[f](4 + i * 42)).join(''), 'une suite de formes : ' + l.join(', '));
const ETAPES = l => svg(l.length * 118, 110, l.map((n, e) => [...Array(n).keys()].map(i => `<circle cx="${18 + e * 118 + i % 5 * 20}" cy="${16 + Math.floor(i / 5) * 20}" r="7" class="plein"/>`).join('') + T(56 + e * 118, 104, 'étape ' + (e + 1))).join(''), 'étapes de ' + l.join(', ') + ' points');
const COURBE = (L, u) => { const m = Math.ceil(Math.max(...L.map(x => x[1])) / 5) * 5, X = i => 62 + i * (270 / (L.length - 1)), Y = v => 168 - v / m * 145; return svg(360, 206, [...Array(m / 5 + 1).keys()].map(i => `<path d="M46 ${Y(i * 5)}H345" class="fin" opacity=".35"/>${T(24, Y(i * 5) + 6, i * 5)}`).join('') + `<path d="M46 10V168H345" class="trait"/><path d="M${L.map(([, v], i) => `${X(i)} ${Y(v)}`).join('L')}" fill="none" stroke="#2274e5" stroke-width="4"/>` + L.map(([n, v], i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="6" fill="#e0233f"/>${T(X(i), 196, n)}`).join(''), u); };
const LETTRES = ['A', 'B', 'C', 'D'];
const CASES = (h, q, bon, faux, exp, W, H, l, o) => { const t = h.melange([bon, ...faux]), k = t.indexOf(bon), c = LETTRES.map(x => 'la case ' + x); return qcm(h, q, c[k], c.filter((x, i) => i !== k), exp.replace('§', c[k]), { vis: GRILLE(W, H, [...l, ...t.map(([x, y], i) => [x, y, LETTRES[i]])], o), ordre: c }); };

MATHS.push(
{ id: 'proportion', titre: 'La proportionnalité', indice: 'Cherche d’abord ce que vaut 1 seul objet. Ou demande-toi : c’est combien de fois plus ?',
  lecon: [
    ['Deux fois plus, donc deux fois plus', '3 cahiers coûtent 6 €. Avec 2 fois plus de cahiers, on paie 2 fois plus : 6 cahiers coûtent <b>12 €</b>. Le prix est <b>proportionnel</b> au nombre de cahiers.', D.tableau([['cahiers', '3', '6'], ['prix', '6 €', '12 €']])],
    ['Passer par 1', '4 billes pèsent 20 g. 1 bille pèse 20 ÷ 4 = 5 g. Alors 7 billes pèsent 7 × 5 = <b>35 g</b>.', D.tableau([['billes', '4', '1', '7'], ['masse', '20 g', '5 g', '35 g']])],
    ['Assembler', 'Tu connais le prix de 2 et de 3 gâteaux ? Ajoute-les : tu as le prix de <b>5</b> gâteaux.', D.tableau([['gâteaux', '2', '3', '5'], ['prix', '8 €', '12 €', '20 €']])],
    ['Attention au piège', 'Tout n’est pas proportionnel. À 9 ans tu mesures 1,35 m. À 18 ans, tu ne mesureras pas 2,70 m !', '']
  ],
  autre: ['Pense à une recette', 'Pour 2 fois plus d’invités, on met 2 fois plus de farine, d’œufs et de lait. Tout grandit en même temps, sinon la pâte est ratée.', D.tableau([['personnes', '4', '8'], ['œufs', '2', '4'], ['farine', '200 g', '400 g']])],
  q: { 1: [
    h => { const p = h.n(2, 9), n = h.n(3, 9); return num(`Un cahier coûte <b>${p} €</b>. Combien coûtent ${n} cahiers, en euros ?`, n * p, `${n} × ${p} = ${n * p} €.`); },
    h => { const n = h.n(2, 6), p = h.n(4, 12), o = h.parmi(['croissants', 'stylos', 'tickets', 'carnets']); return num(`${n} ${o} coûtent ${p} €. Combien coûtent <b>${2 * n}</b> ${o}, en euros ?`, 2 * p, `C’est 2 fois plus : 2 × ${p} = ${2 * p} €.`, { vis: D.tableau([[o, n, 2 * n], ['prix', p + ' €', '?']]) }); }
  ], 2: [
    h => { const n = h.n(2, 5), u = h.n(3, 9), k = h.n(3, 5); return num(`${n} billes pèsent ${n * u} g. Combien pèsent <b>${n * k}</b> billes identiques, en grammes ?`, n * u * k, `${n * k} billes, c’est ${k} fois ${n} billes. Donc ${k} × ${n * u} = ${n * u * k} g.`, { vis: D.tableau([['billes', n, n * k], ['masse', n * u + ' g', '?']]) }); },
    h => { const n = h.n(3, 6), u = h.n(3, 9); return num(`${n} places de cinéma coûtent ${n * u} €. Combien coûte <b>une</b> place, en euros ?`, u, `${n * u} ÷ ${n} = ${u} €.`); },
    h => { const a = h.parmi([2, 3]), b = h.parmi([4, 5]), u = h.n(3, 8); return num(`${a} gâteaux coûtent ${a * u} € et ${b} gâteaux coûtent ${b * u} €. Combien coûtent <b>${a + b}</b> gâteaux, en euros ?`, (a + b) * u, `${a} + ${b} = ${a + b} gâteaux. On ajoute les prix : ${a * u} + ${b * u} = ${(a + b) * u} €.`, { vis: D.tableau([['gâteaux', a, b, a + b], ['prix', a * u + ' €', b * u + ' €', '?']]) }); },
    Q('Dans quelle situation le résultat <b>n’est pas</b> proportionnel ?', 'la taille d’un enfant et son âge', ['le prix et le nombre de baguettes identiques', 'la masse et le nombre de billes identiques', 'le nombre de roues et le nombre de vélos'], 'À 18 ans, on n’est pas deux fois plus grand qu’à 9 ans.')
  ], 3: [
    h => { const n = h.n(3, 6), u = h.n(4, 9); let k; do k = h.n(5, 11); while (k % n === 0); return num(`${n} pots de peinture coûtent ${n * u} €. Combien coûtent <b>${k}</b> pots, en euros ?`, k * u, `1 pot coûte ${n * u} ÷ ${n} = ${u} €. Puis ${k} × ${u} = ${k * u} €.`, { vis: D.tableau([['pots', n, 1, k], ['prix', n * u + ' €', '', '?']]) }); },
    h => { const k = h.parmi([2, 3]), f = h.parmi([120, 150, 200, 250]), o = h.n(2, 3); return num(`Pour 4 personnes, il faut ${f} g de farine et ${o} œufs. Combien de <b>farine</b> faut-il pour ${4 * k} personnes, en grammes ?`, f * k, `${4 * k} personnes, c’est ${k} fois 4 personnes : ${k} × ${f} = ${f * k} g. Les œufs ne servent pas ici.`); },
    h => { const u = h.n(4, 9), n = h.n(3, 5), k = h.n(6, 9); return num(`${n} tickets coûtent ${n * u} €. Combien de tickets peut-on acheter avec <b>${k * u} €</b> ?`, k, `1 ticket coûte ${n * u} ÷ ${n} = ${u} €. Puis ${k * u} ÷ ${u} = ${k} tickets.`); }
  ], 4: [
    h => { const m = h.parmi([60, 80, 100, 120, 140]); return num(`Défi CM2 : pour 6 personnes, il faut ${2 * m} g de chocolat. Combien en faut-il pour <b>9</b> personnes, en grammes ?`, 3 * m, `3 personnes, c’est la moitié de 6 : ${m} g. Puis 6 + 3 = 9 personnes, donc ${2 * m} + ${m} = ${3 * m} g.`); },
    h => { const v = h.parmi([40, 50, 60, 80, 90]), k = h.n(3, 5); return num(`Défi CM2 : un train roule toujours à la même vitesse. Il parcourt ${v} km en une demi-heure. Quelle distance parcourt-il en <b>${k} heures</b>, en km ?`, 2 * v * k, `En 1 heure : 2 × ${v} = ${2 * v} km. En ${k} heures : ${k} × ${2 * v} = ${fr(2 * v * k)} km.`); }
  ] } },

{ id: 'angles', titre: 'Les angles', indice: 'Compare avec le coin d’une feuille de papier : c’est un angle droit.',
  lecon: [
    ['Une ouverture', 'Un <b>angle</b>, c’est l’ouverture entre deux côtés qui partent du même point, le <b>sommet</b>.', ANG2([[50, 0, 105]])],
    ['Droit, aigu, obtus', 'L’angle <b>droit</b> est celui du coin d’une feuille. Plus fermé, il est <b>aigu</b>. Plus ouvert, il est <b>obtus</b>.', ANG2([[45, 0, 90, 'aigu'], [90, 0, 90, 'droit'], [130, 0, 90, 'obtus']], 210)],
    ['La longueur ne compte pas', 'On peut prolonger les côtés aussi loin qu’on veut : l’ouverture ne change pas, donc l’angle est le même.', ANG2([[45, 0, 55, 'petits côtés'], [45, 0, 120, 'grands côtés']])],
    ['Pour vérifier', 'Plie une feuille deux fois pour fabriquer un <b>gabarit</b> d’angle droit. Pose son coin sur le sommet, un bord le long d’un côté, et regarde où passe l’autre côté.', '']
  ],
  autre: ['Pense à un crocodile', 'Gueule presque fermée : angle aigu. Gueule en coin de feuille : angle droit. Gueule grande ouverte : angle obtus. Un bébé crocodile peut ouvrir la gueule plus grand que son père !', ''],
  q: { 1: [
    Q('Quel objet a un <b>angle droit</b> ?', 'le coin d’une feuille de papier', ['une assiette ronde', 'la pointe d’un cône de glace', 'une balle'], 'Le coin d’une feuille sert de modèle.'),
    Q('Quel instrument sert à vérifier un angle droit ?', 'l’équerre', ['le compas', 'la balance', 'le thermomètre'], 'L’équerre a un angle droit.')
  ], 2: [
    h => { const [n, d] = h.parmi([['aigu', h.n(25, 65)], ['droit', 90], ['obtus', h.n(115, 155)]]); return qcm(h, 'Comment est cet angle ? Attention, il peut être penché.', n, ['aigu', 'droit', 'obtus'].filter(x => x !== n), { aigu: 'Il est plus fermé que le coin d’une feuille : aigu.', droit: 'Il est ouvert exactement comme le coin d’une feuille : droit.', obtus: 'Il est plus ouvert que le coin d’une feuille : obtus.' }[n], { vis: ANG2([[d, h.parmi([0, 0, 10, 20]), 105]]) }); },
    h => { const a = h.n(30, 60), b = a + h.n(30, 60), s = h.n(0, 1), A = [a, 0, 120, 'angle 1'], B = [b, 0, 60, 'angle 2'], L = s ? [A, B] : [[b, 0, 60, 'angle 1'], [a, 0, 120, 'angle 2']], r = s ? 'l’angle 2' : 'l’angle 1'; return qcm(h, 'Quel angle est le plus <b>grand</b> ?', r, ['l’angle 1', 'l’angle 2', 'ils sont égaux'].filter(x => x !== r), 'On regarde l’ouverture, pas la longueur des côtés.', { vis: ANG2(L) }); },
    Q('On prolonge les deux côtés d’un angle. Que devient l’angle ?', 'Il ne change pas.', ['Il devient plus grand.', 'Il devient plus petit.', 'Il devient droit.'], 'L’ouverture reste la même.')
  ], 3: [
    h => { const [H, n, e] = h.parmi([[3, 'droit', 'À 3 heures, les aiguilles forment le coin d’une feuille.'], [9, 'droit', 'À 9 heures, les aiguilles forment le coin d’une feuille.'], [1, 'aigu', 'À 1 heure, les aiguilles sont presque fermées.'], [2, 'aigu', 'À 2 heures, c’est plus fermé qu’à 3 heures.'], [10, 'aigu', 'À 10 heures, c’est plus fermé qu’à 9 heures.'], [4, 'obtus', 'À 4 heures, c’est plus ouvert qu’à 3 heures.'], [5, 'obtus', 'À 5 heures, c’est plus ouvert qu’à 3 heures.'], [8, 'obtus', 'À 8 heures, c’est plus ouvert qu’à 9 heures.']]); return qcm(h, 'Les deux aiguilles forment un angle. Comment est le plus petit des deux angles ?', n, ['aigu', 'droit', 'obtus'].filter(x => x !== n), e, { vis: HORLOGE(H, 0) }); },
    Q('Combien d’angles <b>obtus</b> un triangle peut-il avoir, au maximum ?', '1', ['2', '3', '0'], 'Essaie d’en dessiner deux : les côtés s’écartent et le triangle ne se ferme jamais.'),
    Q('On coupe un angle droit en deux angles égaux. Comment est chaque petit angle ?', 'aigu', ['droit', 'obtus', 'plat'], 'Chaque moitié est plus fermée qu’un angle droit.')
  ], 4: [
    h => { const a = h.n(3, 17) * 5; return num(`Défi CM2 : un angle droit mesure 90 degrés. On le partage en deux. Le premier morceau mesure ${a} degrés. Combien mesure l’autre ?`, 90 - a, `Les deux morceaux font 90 degrés ensemble : 90 − ${a} = ${90 - a}.`); }
  ] } },

{ id: 'symetrie', titre: 'La symétrie', indice: 'Plie dans ta tête le long de l’axe rouge. Chaque case arrive à la même distance, de l’autre côté.',
  lecon: [
    ['Le miroir', 'Une figure a un <b>axe de symétrie</b> si, en la pliant sur cet axe, les deux moitiés se recouvrent exactement.', GRILLE(6, 4, [[1, 0], [2, 1], [1, 2], [2, 2], [4, 0], [3, 1], [4, 2], [3, 2]], { axe: 3, alt: 'une figure symétrique' })],
    ['Compter les carreaux', 'La case colorée est à 2 carreaux de l’axe : il y a 1 case entre elle et l’axe. Sa symétrique est <b>de l’autre côté, sur la même ligne</b>, avec aussi 1 case entre elle et l’axe.', GRILLE(6, 3, [[1, 1], [4, 1, 'ici']], { axe: 3 })],
    ['Ce n’est pas un décalage', 'Le symétrique est <b>retourné</b>, comme dans un miroir. Ta main droite dans le miroir ressemble à une main gauche.', '']
  ],
  autre: ['Plie une vraie feuille', 'Fais une tache de peinture, plie la feuille, appuie, ouvre : le pli est l’axe et la deuxième tache est la symétrique.', GRILLE(6, 3, [[2, 0], [1, 1], [2, 2], [3, 0], [4, 1], [3, 2]], { axe: 3 })],
  q: { 1: [
    h => { const r = h.parmi(['A', 'M', 'T', 'U', 'V']); return qcm(h, 'Quelle lettre a un axe de symétrie <b>vertical</b> ?', r, h.melange(['F', 'G', 'J', 'L', 'P', 'R']).slice(0, 3), `Plie le ${r} au milieu, de haut en bas : les deux moitiés se recouvrent.`); },
    Q('Quand on plie une figure sur son axe de symétrie, que se passe-t-il ?', 'Les deux moitiés se recouvrent.', ['La figure disparaît.', 'Une moitié dépasse.', 'La figure devient un cercle.'], 'C’est la définition de l’axe de symétrie.')
  ], 2: [
    h => { const c = h.n(0, 3), r = h.n(0, 3), s = r + (r < 2 ? 1 : -1); return CASES(h, 'Quelle case est la <b>symétrique</b> de la case colorée ? L’axe est en rouge.', [7 - c, r], [[4 + c, r], [7 - c, s], [4 + c, s]], 'Même ligne, même nombre de carreaux jusqu’à l’axe : §.', 8, 4, [[c, r]], { axe: 4 }); },
    h => { const t = h.melange([...Array(12).keys()]).slice(0, h.n(4, 6)); const n = t.length, d = h.n(1, n - 1); return num('La figure doit être symétrique. Combien de cases faut-il <b>encore</b> colorier à droite de l’axe ?', n - d, `Il y a ${n} cases à gauche, donc il en faut ${n} à droite. Il y en a déjà ${d} : ${n} − ${d} = ${n - d}.`, { vis: GRILLE(8, 3, [...t.map(i => [i % 4, Math.floor(i / 4)]), ...t.slice(0, d).map(i => [7 - i % 4, Math.floor(i / 4)])], { axe: 4 }) }); }
  ], 3: [
    h => { const d = h.n(2, 15); return num(`Un point est à ${d} cm de l’axe. Quelle distance y a-t-il entre ce point et son <b>symétrique</b>, en cm ?`, 2 * d, `Le symétrique est aussi à ${d} cm de l’axe, de l’autre côté : ${d} + ${d} = ${2 * d} cm.`); },
    h => { const a = h.n(4, 9), b = h.n(3, 9), c = h.n(3, 9); return num(`Un axe de symétrie coupe un cerf-volant en deux. D’un côté de l’axe, le bord mesure ${a} cm puis ${b + c} cm. Quel est le <b>tour complet</b> du cerf-volant, en cm ?`, 2 * (a + b + c), `Un côté : ${a} + ${b + c} = ${a + b + c} cm. L’autre est pareil : 2 × ${a + b + c} = ${2 * (a + b + c)} cm.`); },
    Q('Quelle phrase est vraie ?', 'Le symétrique d’une figure a la même taille que la figure.', ['Le symétrique est toujours plus petit.', 'Le symétrique est toujours plus loin de l’axe.', 'Toutes les figures ont un axe de symétrie.'], 'La symétrie retourne la figure sans la déformer.')
  ] } },

{ id: 'motifs', titre: 'Les suites de motifs', indice: 'Qu’est-ce qui se répète ? Ou combien ajoute-t-on à chaque étape ?',
  lecon: [
    ['Un motif qui se répète', 'Trouve le morceau qui revient : rond, carré, triangle. Il a 3 formes. La forme numéro 3, 6, 9 ou 12 est donc toujours un <b>triangle</b>.', MOTIF(['rond', 'carré', 'triangle', 'rond', 'carré', 'triangle'])],
    ['Aller loin sans tout dessiner', 'Quelle est la 20e forme ? 20 = 6 × 3 + 2. Après 6 motifs complets, on avance encore de 2 formes : c’est un <b>carré</b>.', MOTIF(['rond', 'carré', 'triangle'])],
    ['Un motif qui grandit', 'Étape 1 : 3 points. Étape 2 : 5 points. Étape 3 : 7 points. On ajoute <b>2</b> à chaque étape.', ETAPES([3, 5, 7])],
    ['Trouver l’étape 10', 'De l’étape 1 à l’étape 10, il y a <b>9</b> pas, pas 10. Donc 3 + 9 × 2 = <b>21</b> points.', '']
  ],
  autre: ['Pense à un collier', 'Un collier de perles répète les mêmes couleurs. Pour connaître la 20e perle, compte combien de motifs entiers tu peux enfiler, puis regarde ce qu’il reste.', MOTIF(['rond', 'rond', 'carré', 'rond', 'rond', 'carré'])],
  q: { 1: [
    h => { const m = h.parmi([['rond', 'carré', 'triangle'], ['rond', 'rond', 'carré'], ['triangle', 'carré', 'carré'], ['carré', 'rond', 'triangle']]), n = h.n(5, 7), l = [...Array(n).keys()].map(i => m[i % 3]), r = m[n % 3]; return qcm(h, 'Quelle forme vient <b>ensuite</b> ?', r, Object.keys(FORMES_M).filter(x => x !== r), `Le motif est : ${m.join(', ')}. Ensuite vient : ${r}.`, { vis: MOTIF(l) }); },
    h => { const a = h.n(2, 9), k = h.n(3, 9); return num(`Continue la suite : ${a}, ${a + k}, ${a + 2 * k}, ${a + 3 * k}, …`, a + 4 * k, `On ajoute ${k} à chaque fois : ${a + 3 * k} + ${k} = ${a + 4 * k}.`); }
  ], 2: [
    h => { const a = h.n(1, 4), k = h.n(2, 4); return num('Combien de points y aura-t-il à l’<b>étape 5</b> ?', a + 4 * k, `On ajoute ${k} points à chaque étape. Étape 4 : ${a + 3 * k}. Étape 5 : ${a + 4 * k}.`, { vis: ETAPES([a, a + k, a + 2 * k]) }); },
    h => { const m = h.parmi([['rond', 'carré', 'triangle'], ['rond', 'rond', 'carré'], ['carré', 'triangle', 'triangle'], ['triangle', 'rond', 'carré']]), n = h.n(11, 16), r = m[(n - 1) % 3], q = Math.floor((n - 1) / 3); return qcm(h, `Le motif continue toujours pareil. Quelle est la <b>${n}e</b> forme ?`, r, Object.keys(FORMES_M).filter(x => x !== r), `Le motif a 3 formes. Après ${q} motifs, on a déjà ${q * 3} formes. On avance encore de ${n - q * 3} : ${r}.`, { vis: MOTIF([...m, ...m]) }); }
  ], 3: [
    h => { const a = h.n(1, 4), k = h.n(2, 4), e = h.parmi([10, 11, 21]); return num(`Le motif continue de grandir de la même façon. Combien de points y aura-t-il à l’<b>étape ${e}</b> ?`, a + (e - 1) * k, `On ajoute ${k} à chaque pas, et il y a ${e - 1} pas entre l’étape 1 et l’étape ${e}. ${e - 1} × ${k} = ${(e - 1) * k}, puis ${(e - 1) * k} + ${a} = ${a + (e - 1) * k}.`, { vis: ETAPES([a, a + k, a + 2 * k]) }); },
    h => { const m = h.parmi([['rond', 'carré', 'triangle'], ['triangle', 'rond', 'carré']]), n = h.n(6, 16) * 3 + h.n(1, 3), r = m[(n - 1) % 3], q = Math.floor((n - 1) / 3); return qcm(h, `Sans tout dessiner : quelle est la <b>${n}e</b> forme ?`, r, Object.keys(FORMES_M).filter(x => x !== r), `${q} motifs font ${q * 3} formes. On avance encore de ${n - q * 3} : ${r}.`, { vis: MOTIF([...m, ...m]) }); }
  ], 4: [
    h => { const a = h.n(1, 4), k = h.n(2, 4), e = h.n(9, 15), N = a + (e - 1) * k; return num(`Défi CM2 : à quelle <b>étape</b> y aura-t-il exactement ${N} points ?`, e, `On a ajouté ${N} − ${a} = ${N - a} points, par paquets de ${k} : ${N - a} ÷ ${k} = ${e - 1} pas. On part de l’étape 1, donc c’est l’étape ${e}.`, { vis: ETAPES([a, a + k, a + 2 * k]) }); }
  ] } }
);

AJOUTE(MATHS, 'mesures', 2,
  h => { const a = h.n(2, 9), [u, v, k, e] = h.parmi([['t', 'kg', 1000, 'Une tonne, c’est 1\u202f000 kg'], ['g', 'mg', 1000, 'Milli veut dire millième'], ['hL', 'L', 100, 'Hecto veut dire 100']]); return num(`${a} ${u} = ? ${v}`, a * k, `${e} : ${a} ${u} = ${fr(a * k)} ${v}.`); },
  h => { const [o, r, f] = h.parmi([['un camion chargé', '20 t', ['20 kg', '20 g', '200 mg']], ['un grain de riz', '25 mg', ['25 g', '25 kg', '2 t']], ['une citerne de ferme', '30 hL', ['30 cL', '30 mL', '3 dL']]]); return qcm(h, `Quelle mesure est possible pour ${o} ?`, r, f, `${r} : t pour tonne, mg pour milligramme, hL pour hectolitre, 100 litres.`); });
AJOUTE(MATHS, 'mesures', 3,
  h => { const t = h.n(2, 6), m = h.n(5, 9) * 100, k = h.n(2, Math.floor(t * 1000 / m)); return num(`Un camion peut porter ${t} t. On charge ${k} caisses de ${m} kg. Combien de <b>kilogrammes</b> peut-on encore ajouter ?`, t * 1000 - k * m, `${t} t = ${fr(t * 1000)} kg. Les caisses : ${k} × ${m} = ${fr(k * m)} kg. Il reste ${fr(t * 1000 - k * m)} kg.`); });
AJOUTE(MATHS, 'geometrie', 2,
  Q('Combien de carrés faut-il dessiner pour faire le <b>patron</b> d’un cube ?', '6', ['4', '8', '12'], 'Le patron est le cube déplié, à plat. Un carré par face : 6.'));
const PATRON = (n, j) => GRILLE(4, 3, [[0, 1], [1, 1], [2, 1], [3, 1], [j, 0], [j, 2], ...n.map((x, i) => [...[[0, 1], [1, 1], [2, 1], [3, 1], [j, 0], [j, 2]][i], x])], { alt: 'le patron d’un cube' });
AJOUTE(MATHS, 'geometrie', 3,
  h => { const n = h.melange([1, 2, 3, 4, 5, 6]), j = h.n(0, 3), k = h.n(0, 5), o = [2, 3, 0, 1, 5, 4][k]; return qcm(h, `On plie ce patron pour faire un cube. Quelle face sera <b>en face</b> de la face ${n[k]} ?`, 'la face ' + n[o], n.filter((x, i) => i !== o && i !== k).map(x => 'la face ' + x), k > 3 ? 'Celle du haut et celle du bas deviennent le couvercle et le fond : elles se font face.' : 'Dans la bande de 4, on saute une face : la 1re fait face à la 3e, la 2e fait face à la 4e.', { vis: PATRON(n, j) }); },
  h => { let a, b; do { a = h.n(1, 3); b = h.n(1, 3); } while (a === b); return CASES(h, `Le robot rouge regarde vers le haut. Programme : avancer de ${a}, tourner d’un quart de tour à <b>droite</b>, avancer de ${b}. Où arrive-t-il ?`, [3 + b, 3 - a], [[3 - b, 3 - a], [3 + a, 3 - b], [3, 3 - a]], `${a} vers le haut, puis ${b} vers la droite : §.`, 7, 4, [], { robot: [3, 3], alt: 'un robot sur un quadrillage' }); });
AJOUTE(MATHS, 'donnees', 2,
  h => { const t = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.'], J = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi'], v = h.melange([5, 10, 15, 20, 25]), k = h.n(0, 4), m = v.indexOf(25); return h.n(0, 1) ? num(`Voici la température à midi. Combien de degrés faisait-il <b>${J[k]}</b> ?`, v[k], `Au-dessus de ${J[k]}, on va jusqu’au point, puis on lit à gauche : ${v[k]} degrés.`, { vis: COURBE(t.map((x, i) => [x, v[i]]), 'température à midi') }) : qcm(h, 'Voici la température à midi. Quel jour a-t-il fait le plus <b>chaud</b> ?', J[m], J.filter((x, i) => i !== m), `Le point le plus haut de la courbe est celui de ${J[m]}.`, { vis: COURBE(t.map((x, i) => [x, v[i]]), 'température à midi') }); },
  h => { const a = h.n(5, 14), b = h.n(5, 14), c = h.n(5, 14), d = h.n(5, 14), k = h.n(0, 1); return num(`Combien d’élèves mangent à la cantine <b>${k ? 'le mardi' : 'le lundi'}</b>, dans les deux classes ?`, k ? b + d : a + c, k ? `On additionne la colonne du mardi : ${b} + ${d} = ${b + d}.` : `On additionne la colonne du lundi : ${a} + ${c} = ${a + c}.`, { vis: D.tableau([['', 'lundi', 'mardi'], ['CM1', a, b], ['CM2', c, d]]) }); });
AJOUTE(MATHS, 'donnees', 3,
  h => { const r = h.n(1, 2), b = h.n(5, 7); return qcm(h, 'On tire une bille sans regarder. Quelle phrase est vraie ?', 'Bleu est plus probable que rouge.', ['Il y a 2 couleurs, donc une chance sur deux pour chacune.', 'Rouge est impossible.', 'Bleu est certain.'], `Deux résultats possibles ne veulent pas dire deux chances égales : il y a ${b} bleues et seulement ${r} ${r > 1 ? 'rouges' : 'rouge'}.`, { vis: D.sac([['rouge', r], ['bleue', b]]) }); },
  h => { const n = h.parmi([4, 5, 6, 8]); return qcm(h, `Une roue a ${n} parts égales, dont une seule est dorée. Quelle est la chance de tomber sur la part dorée ?`, `1 chance sur ${n}`, ['1 chance sur 2', `${n} chances sur 1`, `1 chance sur ${n + 3}`], `${n} parts égales, 1 seule dorée : 1 chance sur ${n}. Gagner ou perdre, ce n’est pas une chance sur deux.`); });

/* ---------- AJOUTS v12 : comparer des fractions, multiplication posée à deux chiffres. Exercices originaux. ---------- */
const FOIS2 = (a, b) => { const u = a * (b % 10), d = a * (b - b % 10), t = [a, b, u, d, a * b].map(String), w = t[4].length; return `<pre class="pose" aria-label="${a} fois ${b}, posé en colonnes">  ${t[0].padStart(w)}\n× ${t[1].padStart(w)}\n${'─'.repeat(w + 2)}\n  ${t[2].padStart(w)}\n+ ${t[3].padStart(w)}\n${'─'.repeat(w + 2)}\n  ${t[4]}</pre>`; };
const MOTS_F = { 2: ['demi', 'demis'], 3: ['tiers', 'tiers'], 4: ['quart', 'quarts'], 5: ['cinquième', 'cinquièmes'], 6: ['sixième', 'sixièmes'], 8: ['huitième', 'huitièmes'], 10: ['dixième', 'dixièmes'] }, NB_F = ['', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'];
MATHS.push(
{ id: 'fractions2', titre: 'Comparer et calculer avec des fractions', indice: 'Même nombre en bas : compare le nombre de parts. Même nombre en haut : compare la taille des parts.',
  lecon: [
    ['Les mêmes parts', `Dans ${frac(5, 8)} et ${frac(3, 8)}, les parts ont la même taille : des huitièmes. 5 parts, c’est plus que 3 parts : ${frac(5, 8)} est plus grand que ${frac(3, 8)}.`, D.barre(5, 8) + D.barre(3, 8)],
    ['Des parts de taille différente', `${frac(1, 3)} ou ${frac(1, 6)} ? Plus on coupe, plus les parts sont <b>petites</b>. Une part sur 3 est donc plus grande qu’une part sur 6.`, D.barre(1, 3) + D.barre(1, 6)],
    ['Comparer à 1', `Si le haut est plus petit que le bas, la fraction est <b>plus petite que 1</b>. S’ils sont égaux, elle vaut <b>1</b>. Si le haut est plus grand, elle <b>dépasse 1</b>.`, D.tableau([['plus petit que 1', frac(3, 4)], ['égal à 1', frac(4, 4)], ['plus grand que 1', frac(5, 4)]])],
    ['Deux écritures, un nombre', `${frac(1, 2)} et ${frac(4, 8)} colorent la même longueur. En coupant chaque part en 4, on multiplie le haut <b>et</b> le bas par 4. Ce sont deux fractions égales.`, D.barre(1, 2) + D.barre(4, 8)],
    ['Enlever des parts', `${frac(7, 8)} − ${frac(2, 8)} = ${frac(5, 8)} : on enlève 2 huitièmes à 7 huitièmes. On ne touche jamais au nombre du bas, car la taille des parts ne change pas.`, D.barre(5, 8)]
  ],
  autre: ['Pense à un gâteau', `Un gâteau pour 3 ou le même gâteau pour 6 : dans quel cas ta part est-elle la plus grosse ? Pour 3, bien sûr. Donc ${frac(1, 3)} est plus grand que ${frac(1, 6)}, même si 6 est plus grand que 3.`, D.barre(1, 3) + D.barre(1, 6)],
  q: { 1: [
    h => { const b = h.parmi([2, 3, 4, 5, 6, 8, 10]), k = h.n(0, 2), a = k === 1 ? b : k ? b + h.n(1, 4) : h.n(1, b - 1), C = ['plus petite que 1', 'égale à 1', 'plus grande que 1']; return qcm(h, `La fraction ${frac(a, b)} est :`, C[k], C.filter((x, i) => i !== k), `Il faut ${b} parts pour faire 1. Ici, on en a ${a}.`, { vis: D.barre(a, b) }); },
    h => { const b = h.parmi([3, 4, 5, 6, 8, 10]), a = h.n(2, Math.min(9, b + 2)); return qcmFrac(h, `Comment écrit-on « <b>${NB_F[a]} ${MOTS_F[b][1]}</b> » ?`, [a, b], [[b, a], [a, b + 1], [a + 1, b], [a + b, b], [a, b + 2]], `${NB_F[a][0].toUpperCase() + NB_F[a].slice(1)} parts, et chaque part est un ${MOTS_F[b][0]} : ${frac(a, b)}.`); },
    h => { const b = h.parmi([6, 7, 8, 9, 10]), L = h.melange([...Array(b - 1).keys()].map(i => i + 1)).slice(0, 4), m = Math.max(...L); return qcm(h, 'Quelle est la <b>plus grande</b> fraction ?', frac(m, b), L.filter(x => x !== m).map(x => frac(x, b)), `Les parts ont la même taille. On compare seulement le nombre de parts : ${m} est le plus grand.`); }
  ], 2: [
    h => { const a = h.n(1, 5), L = h.melange([2, 3, 4, 5, 6, 8, 9, 10]).slice(0, 4), m = Math.min(...L); return qcm(h, 'Quelle est la <b>plus grande</b> fraction ?', frac(a, m), L.filter(x => x !== m).map(x => frac(a, x)), `On a ${a} ${a > 1 ? 'parts' : 'part'} à chaque fois. Les parts les plus grandes sont celles qu’on obtient en coupant le moins : en ${m}.`); },
    h => { const b = h.parmi([5, 6, 7, 8, 9, 10]), a = h.n(3, b + 2), c = h.n(1, a - 1); return num(`Complète : ${frac(a, b)} − ${frac(c, b)} = ${frac('?', b)}`, a - c, `On enlève des parts de même taille : ${a} − ${c} = ${a - c}. Le bas ne change pas.`); },
    h => { const [b, k] = h.parmi([[2, 2], [2, 3], [2, 4], [2, 5], [3, 2], [3, 3], [4, 2], [5, 2]]), a = h.n(1, b - 1); return num(`Complète pour que les deux fractions soient égales : ${frac(a, b)} = ${frac('?', b * k)}`, a * k, `On coupe chaque part en ${k}. Le bas est multiplié par ${k}, le haut aussi : ${a} × ${k} = ${a * k}.`, { vis: D.barre(a, b) }); },
    h => { const b = h.parmi([2, 3, 4, 5, 6, 8]), e = h.n(2, 5); return num(`Complète : ${e} = ${frac('?', b)}`, e * b, `Pour faire 1, il faut ${b} parts. Pour faire ${e}, il en faut ${e} × ${b} = ${e * b}.`); }
  ], 3: [
    h => { const b = h.parmi([6, 8, 10, 12]), a = h.n(1, 3), c = h.n(1, b - a - 1), r = b - a - c; return num(`Une tarte est coupée en ${b} parts égales. Inès mange ${frac(a, b)} de la tarte, Tom en mange ${frac(c, b)}. Il reste ${frac('?', b)} de la tarte.`, r, `La tarte entière, c’est ${frac(b, b)}. Mangé : ${a} + ${c} = ${a + c} parts. Reste : ${b} − ${a + c} = ${r}.`); },
    h => { const b = h.parmi([3, 4, 5, 6, 8]), e = h.n(1, 4), r = h.n(1, b - 1); return num(`Complète : ${e} + ${frac(r, b)} = ${frac('?', b)}`, e * b + r, `${e} = ${frac(e * b, b)}. On ajoute ${r} ${r > 1 ? 'parts' : 'part'} : ${e * b} + ${r} = ${e * b + r}.`); },
    h => { const [a, b, c, d] = h.parmi([[1, 2, 3, 8], [3, 4, 5, 8], [1, 2, 7, 12], [2, 3, 5, 6], [1, 3, 5, 12], [3, 5, 7, 10], [1, 4, 3, 8], [2, 5, 3, 10]]), k = d / b, g = a * k > c, [x, y] = g ? [frac(a, b), frac(c, d)] : [frac(c, d), frac(a, b)]; return qcm(h, `Compare ${frac(a, b)} et ${frac(c, d)}.`, `${x} est la plus grande.`, [`${y} est la plus grande.`, 'Elles sont égales.'], `On met tout en parts de même taille : ${frac(a, b)} = ${frac(a * k, d)}. Puis on compare ${a * k} et ${c}.`, { vis: D.barre(a, b) + D.barre(c, d) }); },
    h => { const a = h.n(1, 3), L = h.melange([[a, 8], [a, 5], [a, 4], [a + 4, 4]]); return ordre(h, CROIS, L.map(([x, y]) => [frac(x, y), x / y]), `Même nombre en haut : plus on coupe, plus c’est petit. Et ${frac(a + 4, 4)} dépasse 1, c’est la plus grande.`); }
  ], 4: [
    h => { const L = h.melange([3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 4), m = Math.max(...L); return qcm(h, 'Défi CM2 : quelle fraction est la <b>plus proche de 1</b> ?', frac(m - 1, m), L.filter(x => x !== m).map(x => frac(x - 1, x)), `À chaque fois, il manque une seule part pour faire 1. La plus petite part manquante, c’est ${frac(1, m)}.`); }
  ] } },

{ id: 'multiplication', titre: 'La multiplication à deux chiffres', indice: 'Deux lignes : d’abord les unités, puis les dizaines. La deuxième ligne finit par un zéro, car on multiplie par des dizaines.',
  lecon: [
    ['Couper le calcul en deux', '34 × 26, c’est 34 × 20 et encore 34 × 6. On fait les deux calculs, puis on les ajoute.', D.modele([['34 × 26', [['34 × 20 = 680', 210, 1], ['204', 80]]]])],
    ['La première ligne : les unités', '34 × 6 : 6 × 4 = 24, j’écris 4 et je retiens 2. Puis 6 × 3 = 18, et 18 + 2 = 20. J’obtiens <b>204</b>.', ''],
    ['La deuxième ligne : les dizaines', 'On multiplie par 20, pas par 2. J’écris d’abord un <b>zéro</b>, puis 34 × 2 = 68. J’obtiens <b>680</b>.', ''],
    ['On ajoute les deux lignes', '204 + 680 = <b>884</b>. Pense à barrer les retenues de la première ligne avant de commencer la deuxième : elles ne servent plus.', FOIS2(34, 26)],
    ['Vérifier en dix secondes', '34 × 26, c’est proche de 30 × 30 = 900. 884 est possible. Si tu trouves 272, le zéro de la deuxième ligne a disparu !', '']
  ],
  autre: ['Pense à une salle de cinéma', '34 rangées de 26 places. Compte d’abord 20 places par rangée : 680 places. Il reste 6 places par rangée : 204 places. En tout : 884. Personne n’est oublié.', FOIS2(34, 26)],
  q: { 1: [
    h => { const a = h.n(12, 48), d = h.n(2, 6); return num(`Calcule : <b>${a} × ${d * 10}</b>`, a * d * 10, `${a} × ${d} = ${a * d}, puis on multiplie par 10 : ${fr(a * d * 10)}.`); },
    h => { const a = h.n(123, 489), b = h.n(3, 8); return num(`Pose et calcule : <b>${a} × ${b}</b>`, a * b, `${a - a % 100} × ${b} = ${fr((a - a % 100) * b)}, puis ${a % 100} × ${b} = ${a % 100 * b}. En tout : ${fr(a * b)}.`); }
  ], 2: [
    h => { const a = h.n(23, 89), u = h.n(2, 9), d = h.n(2, 6), b = d * 10 + u; return num(`Pose et calcule : <b>${a} × ${b}</b>`, a * b, `Première ligne : ${a} × ${u} = ${a * u}. Deuxième ligne : ${a} × ${d * 10} = ${fr(a * d * 10)}. En tout : ${fr(a * b)}.`); },
    h => { const a = h.n(23, 78), u = h.n(2, 9), d = h.n(2, 6); return num(`On pose ${a} × ${d * 10 + u}. La première ligne est ${a * u}. Quel nombre écrit-on sur la <b>deuxième ligne</b> ?`, a * d * 10, `On multiplie par ${d} dizaines : ${a} × ${d * 10} = ${fr(a * d * 10)}. Il finit par un zéro.`); },
    h => { const [x, y, z] = h.parmi([['caisses', 'oranges', 'Un marchand reçoit'], ['cartons', 'livres', 'Une bibliothèque reçoit'], ['boîtes', 'perles', 'Un atelier commande'], ['paquets', 'images', 'Un club achète']]), a = h.n(13, 38), b = h.n(12, 48); return num(`${z} <b>${a} ${x}</b> de <b>${b} ${y}</b>. Combien cela fait-il de ${y} ?`, a * b, `${a} × ${b} = ${fr(a * b)} ${y}.`); }
  ], 3: [
    h => { const a = h.n(124, 489), u = h.n(2, 9), d = h.n(2, 5), b = d * 10 + u; return num(`Pose et calcule : <b>${a} × ${b}</b>`, a * b, `${a} × ${u} = ${fr(a * u)}, puis ${a} × ${d * 10} = ${fr(a * d * 10)}. En tout : ${fr(a * b)}.`); },
    h => { const a = h.n(23, 68), u = h.n(3, 8), d = h.n(2, 5), b = d * 10 + u; return qcm(h, `Zou calcule ${a} × ${b}. Ses deux lignes sont ${a * u} et ${a * d}. Quelle est son erreur ?`, 'Il manque le zéro de la deuxième ligne.', ['La première ligne est fausse.', 'Il fallait soustraire les deux lignes.', 'Il n’y a pas d’erreur.'], `La deuxième ligne doit être ${a} × ${d * 10} = ${fr(a * d * 10)}, et non ${a * d}.`); },
    h => { const n = h.n(14, 28), p = h.n(12, 25), t = Math.ceil(n * p / 100) * 100 + h.n(0, 2) * 100; return num(`Une classe de ${n} élèves part au musée. L’entrée coûte ${p} € par élève. L’école a ${t} €. Combien lui reste-t-il, en euros ?`, t - n * p, `Entrées : ${n} × ${p} = ${n * p} €. Reste : ${t} − ${n * p} = ${t - n * p} €.`); },
    h => { const a = h.n(12, 26), b = h.n(15, 32), c = h.n(18, 95); return num(`Un théâtre a ${a} rangées de ${b} fauteuils, et ${c} places au balcon. Combien y a-t-il de places en tout ?`, a * b + c, `Rangées : ${a} × ${b} = ${a * b}. Avec le balcon : ${a * b} + ${c} = ${a * b + c}.`); }
  ], 4: [
    h => { const a = h.n(1024, 2980), u = h.n(2, 9), d = h.n(2, 4), b = d * 10 + u; return num(`Défi CM2 : <b>${fr(a)} × ${b}</b>`, a * b, `${fr(a)} × ${u} = ${fr(a * u)}, puis ${fr(a)} × ${d * 10} = ${fr(a * d * 10)}. En tout : ${fr(a * b)}.`); }
  ] } }
);
