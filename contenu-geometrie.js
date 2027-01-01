'use strict';
/* Suite du programme de maths de 6e : droites, cercle, symétrie, volumes, données. Mêmes règles que contenu-maths.js.
   Ne pas changer les id ni l'ordre des questions. */
const G = {
  T: (x, y, s, o = '') => `<text x="${x}" y="${y}" text-anchor="middle" ${o}>${s}</text>`,
  pt: (x, y, n, dx = 0, dy = -12) => `<path d="M${x - 6} ${y - 6}l12 12M${x - 6} ${y + 6}l12-12" class="trait"/>` + G.T(x + dx, y + dy, n, 'class="fort"'),
  deux(a, b, droit) { // deux droites : angle de chacune en degrés ; côte à côte si elles sont parallèles
    const L = (cx, cy, t) => { const r = t * Math.PI / 180, x = Math.cos(r) * 120, y = -Math.sin(r) * 120; return `M${cx - x} ${cy - y}L${cx + x} ${cy + y}`; }, p = a === b, r = a * Math.PI / 180, nx = Math.sin(r) * 32, ny = Math.cos(r) * 32;
    const c = droit ? `<path d="M0-18H18V0" transform="translate(165 120) rotate(${-a})" class="fin"/>` : '';
    return svg(330, 240, `<path d="${L(165 - (p ? nx : 0), 120 - (p ? ny : 0), a)}${L(165 + (p ? nx : 0), 120 + (p ? ny : 0), b)}" class="trait"/>` + c, 'deux droites');
  },
  rond(r, pts = [], dis) { // cercle de centre O ; points [nom, distance en unités de rayon, angle]
    const R = 78; return svg(330, 230, `<circle cx="165" cy="115" r="${R}" class="vide"${dis ? ' style="fill:#ffe27a"' : ''}/>` + G.pt(165, 115, 'O', -14) + pts.map(([n, d, t]) => { const a = t * Math.PI / 180; return G.pt(165 + R * d * Math.cos(a), 115 - R * d * Math.sin(a), n, 14); }).join('') + (r ? G.T(165, 222, r) : ''), 'un cercle et des points');
  },
  segment(t) { // rayon, diamètre ou corde
    return svg(330, 210, `<circle cx="165" cy="105" r="88" class="vide"/><path d="${{ 'un rayon': 'M165 105L236 53', 'un diamètre': 'M94 157L236 53', 'une corde': 'M88 62L248 75' }[t]}" class="trait"/>` + G.pt(165, 105, 'O', 0, 26), 'un segment dans un cercle');
  },
  mediatrice(m) {
    return svg(330, 220, `<path d="M55 130H275M165 15V205" class="trait"/><path d="M165 112H183V130M105 122v16M111 122v16M219 122v16M225 122v16" class="fin"/>` + G.pt(55, 130, 'A', -16) + G.pt(275, 130, 'B', 16) + (m ? `<path d="M55 130L165 45L275 130" class="fin" stroke-dasharray="6 5"/>` + G.pt(165, 45, 'M', 20) : ''), 'une médiatrice');
  },
  grille(pts, axe) { // quadrillage 10 × 7 ; axe : ['v', x], ['h', y] ou ['d'] ; points [nom, x, y]
    const k = 30, X = x => 20 + x * k, Y = y => 220 - y * k; let s = '';
    for (let x = 0; x <= 10; x++) s += `M${X(x)} ${Y(0)}V${Y(7)}`; for (let y = 0; y <= 7; y++) s += `M${X(0)} ${Y(y)}H${X(10)}`;
    const a = axe[0] === 'v' ? `M${X(axe[1])} ${Y(0) + 8}V${Y(7) - 8}` : axe[0] === 'h' ? `M${X(0) - 8} ${Y(axe[1])}H${X(10) + 8}` : `M${X(0)} ${Y(0)}L${X(7)} ${Y(7)}`;
    return svg(340, 234, `<path d="${s}" fill="none" stroke="#9aa3c7" stroke-width="1"/><path d="${a}" fill="none" stroke="#e0233f" stroke-width="4"/>` + pts.map(([n, x, y]) => `<circle cx="${X(x)}" cy="${Y(y)}" r="6" class="plein"/>` + G.T(X(x) + 13, Y(y) - 7, n, 'class="fort"')).join(''), 'points sur un quadrillage, axe en rouge');
  },
  bissectrice(d, t) {
    const P = a => [110 + 170 * Math.cos(a * Math.PI / 180), 180 - 170 * Math.sin(a * Math.PI / 180)], [x, y] = P(d), [u, v] = P(d / 2);
    return svg(330, 210, `<path d="M${x} ${y}L110 180H285" class="trait"/><path d="M110 180L${u} ${v}" class="fin" stroke-dasharray="8 5"/>` + (t ? G.T(u + 18, v + 4, t) : ''), 'un angle et sa bissectrice');
  },
  cubes(H) { // H[y][x] = nombre de cubes empilés ; l'arrière d'abord
    const a = 36, l = H[0].length, p = H.length, m = Math.max(...H.flat()); let s = '', ox = p * a * .6 + 16, oy = m * a + p * a * .5 + 16;
    for (let y = 0; y < p; y++) for (let x = 0; x < l; x++) for (let z = 0; z < H[y][x]; z++) {
      const X = ox + x * a - (y + 1) * a * .6, Y = oy - z * a + (y + 1) * a * .5 - p * a * .5, d = a * .6, e = a * .5;
      s += `<g stroke="#160d22" stroke-width="2" stroke-linejoin="round"><path d="M${X} ${Y - a}h${a}v${a}h${-a}z" fill="#ffc91f"/><path d="M${X} ${Y - a}l${d} ${-e}h${a}l${-d} ${e}z" fill="#fff0b0"/><path d="M${X + a} ${Y - a}l${d} ${-e}v${a}l${-d} ${e}z" fill="#d98e04"/></g>`;
    }
    const W = Math.max(240, ox + l * a + 30); return svg(W, oy + 14, s, 'assemblage de cubes');
  },
  pave(L, l, h, u = 'cm') {
    const k = 150 / Math.max(L, h, l), A = Math.max(50, L * k), C = Math.max(36, h * k), B = Math.max(30, l * k * .5), W = A + B + 130;
    return svg(W, C + B + 46, `<path d="M20 ${B + 10}h${A}v${C}h${-A}z" class="vide"/><path d="M20 ${B + 10}l${B} ${-B}h${A}l${-B} ${B}M${20 + A + B} 10v${C}l${-B} ${B}" class="trait"/>` + G.T(20 + A / 2, B + C + 34, `${fr(L)} ${u}`) + `<text x="${26 + A + B / 2}" y="${B / 2 + C + 26}">${fr(l)} ${u}</text><text x="${28 + A + B}" y="${C / 2 + 14}">${fr(h)} ${u}</text>`, `pavé droit de ${fr(L)} sur ${fr(l)} sur ${fr(h)} ${u}`);
  },
  barres(l, max, pas) { // [[nom, valeur]]
    const Y = v => 170 - v / max * 150; let s = ''; for (let v = 0; v <= max; v += pas) s += `<path d="M44 ${Y(v)}H330" stroke="#9aa3c7" stroke-width="1"/><text x="36" y="${Y(v) + 5}" text-anchor="end">${v}</text>`;
    l.forEach(([n, v], i) => { const x = 62 + i * 68; s += `<rect x="${x}" y="${Y(v)}" width="40" height="${170 - Y(v)}" class="plein"/>` + G.T(x + 20, 192, n); });
    return svg(340, 202, s, 'diagramme en barres');
  },
  motif(k) { // carrés d'allumettes en ligne, étapes 1 à k
    let s = '', x = 14; for (let n = 1; n <= k; n++) { for (let i = 0; i < n; i++) s += `M${x + i * 26} 20h26M${x + i * 26} 46h26M${x + i * 26} 20v26`; s += `M${x + n * 26} 20v26`; x += n * 26 + 34; }
    let t = '', y = 14; for (let n = 1; n <= k; n++) { t += G.T(y + n * 13, 76, 'étape ' + n); y += n * 26 + 34; }
    return svg(x, 86, `<path d="${s}" fill="none" stroke="#d98e04" stroke-width="5" stroke-linecap="round"/>` + t, 'motif d’allumettes');
  }
};

MATHS.push(
{ id: 'droites', titre: 'Droites parallèles et perpendiculaires', indice: 'Perpendiculaires : elles se coupent à angle droit. Parallèles : elles ne se coupent jamais, même si on les prolonge.',
  lecon: [
    ['Se croiser à angle droit', 'Deux droites <b>sécantes</b> se coupent en un point. Si elles forment un <b>angle droit</b>, elles sont <b>perpendiculaires</b>. On vérifie avec l’équerre et on code l’angle par un petit carré.', G.deux(20, 110, 1)],
    ['Ne jamais se croiser', 'Deux droites <b>parallèles</b> ne se coupent pas. L’écart entre elles reste le même partout. On écrit (d) // (e).', G.deux(15, 15)],
    ['La règle qui fait gagner du temps', 'Si deux droites sont perpendiculaires à <b>la même</b> droite, alors elles sont <b>parallèles</b> entre elles. C’est ainsi qu’on trace des parallèles avec une équerre.', svg(330, 200, '<path d="M20 150H310M100 20V190M220 20V190" class="trait"/><path d="M100 134h16v16M220 134h16v16" class="fin"/>', 'deux droites perpendiculaires à une même droite')]
  ],
  autre: ['Pense à une échelle', 'Les deux montants d’une échelle sont parallèles : le même écart tout le long. Chaque barreau est perpendiculaire aux montants. Et deux barreaux sont parallèles entre eux.', svg(200, 210, '<path d="M60 10V200M140 10V200M60 45H140M60 95H140M60 145H140" class="trait"/><path d="M60 57h12V45M60 107h12V95" class="fin"/>', 'une échelle')],
  q: { 1: [
    h => { const a = h.n(5, 60), t = h.n(0, 2), o = h.parmi([35, 50, 65]); return qcm(h, 'Comment sont ces deux droites ?', ['parallèles', 'perpendiculaires', 'sécantes, mais pas perpendiculaires'][t], ['parallèles', 'perpendiculaires', 'sécantes, mais pas perpendiculaires'], ['L’écart reste le même partout : elles sont parallèles.', 'Elles se coupent à angle droit : elles sont perpendiculaires.', 'Elles se coupent, mais l’angle n’est pas droit : elles sont seulement sécantes.'][t], { vis: G.deux(a, t === 0 ? a : t === 1 ? a + 90 : a + o) }); },
    Q('Quel instrument sert à vérifier un angle droit ?', 'l’équerre', ['le compas', 'la règle graduée', 'la calculatrice'], 'L’équerre possède un angle droit : on le pose dans l’angle à vérifier.'),
    Q('Deux rails de chemin de fer bien droits sont comme deux droites…', 'parallèles', ['perpendiculaires', 'sécantes', 'confondues'], 'L’écart entre les rails reste le même, sinon le train tomberait.')
  ], 2: [
    h => { const [d, e, a] = h.melange(['d', 'e', 'f', 'g']).slice(0, 3); return qcm(h, `(${d}) est perpendiculaire à (${a}). (${e}) est aussi perpendiculaire à (${a}). Que peut-on dire de (${d}) et (${e}) ?`, 'Elles sont parallèles.', ['Elles sont perpendiculaires.', 'Elles se coupent sans angle droit.', 'On ne peut pas savoir.'], `Deux droites perpendiculaires à la même droite (${a}) sont parallèles entre elles.`); },
    h => { const [d, e, a] = h.melange(['d', 'e', 'f', 'g']).slice(0, 3); return qcm(h, `(${d}) et (${e}) sont parallèles. (${a}) est perpendiculaire à (${d}). Que peut-on dire de (${a}) et (${e}) ?`, 'Elles sont perpendiculaires.', ['Elles sont parallèles.', 'Elles ne se coupent jamais.', 'On ne peut pas savoir.'], `(${a}) coupe (${d}) à angle droit. Comme (${e}) a la même direction que (${d}), (${a}) la coupe aussi à angle droit.`); },
    h => { const [q, r] = h.parmi([['la droite qui passe par A et B', '(AB)'], ['le segment d’extrémités A et B', '[AB]'], ['la demi-droite d’origine A qui passe par B', '[AB)'], ['la longueur du segment d’extrémités A et B', 'AB']]); return qcm(h, `Comment note-t-on ${q} ?`, r, ['(AB)', '[AB]', '[AB)', 'AB'], `Un crochet veut dire « ça s’arrête ici », une parenthèse veut dire « ça continue ». Sans rien, AB est une longueur. Ici : ${r}.`); },
    Q('Quel est le chemin le plus court pour aller d’un point A à une droite (d) ?', 'le segment perpendiculaire à (d)', ['n’importe quel segment', 'le segment parallèle à (d)', 'le segment le plus penché'], 'La distance d’un point à une droite se mesure toujours perpendiculairement à la droite.')
  ], 3: [
    h => { const [a, b, c, d] = h.melange(['d', 'e', 'f', 'g']); return qcm(h, `(${a}) // (${b}), (${b}) est perpendiculaire à (${c}), et (${c}) est perpendiculaire à (${d}). Que peut-on dire de (${a}) et (${d}) ?`, 'Elles sont parallèles.', ['Elles sont perpendiculaires.', 'Elles sont sécantes.', 'On ne peut pas savoir.'], `(${b}) et (${d}) sont perpendiculaires à (${c}) : elles sont parallèles. Et (${a}) est parallèle à (${b}), donc (${a}) // (${d}).`); },
    h => { const e = h.n(3, 9), f = h.n(2, 8); return num(`(d), (e) et (f) sont parallèles, dans cet ordre. L’écart entre (d) et (e) est de ${e} cm, entre (e) et (f) de ${f} cm. Quelle est, en centimètres, la distance entre (d) et (f) ?`, e + f, `(e) est entre les deux, et l’écart est le même partout : ${e} + ${f} = ${e + f} cm.`); },
    Q('Sur un dessin, deux droites ne se touchent pas. Sont-elles forcément parallèles ?', 'Non, elles pourraient se couper plus loin.', ['Oui, puisqu’elles ne se touchent pas.', 'Oui, si le dessin est grand.', 'Non, deux droites se coupent toujours.'], 'Une droite est illimitée. Il faut imaginer qu’on la prolonge, ou vérifier l’écart.'),
    h => { const a = h.n(25, 65); return num(`Deux droites perpendiculaires se coupent en O. Une demi-droite partage un des angles droits : le premier morceau mesure ${a}°. Combien de degrés mesure l’autre ?`, 90 - a, `Un angle droit mesure 90°. 90 − ${a} = ${90 - a}°.`); }
  ] } },

{ id: 'cercle', titre: 'Cercle, disque et médiatrice', indice: 'Un cercle, c’est tous les points à la même distance du centre. Cette distance est le rayon.',
  lecon: [
    ['Tous à la même distance', 'Le <b>cercle</b> de centre O et de rayon 3 cm, c’est l’ensemble de <b>tous</b> les points situés à exactement 3 cm de O. C’est pour cela que le compas marche.', G.rond('OA = OB = OC = rayon', [['A', 1, 20], ['B', 1, 140], ['C', 1, 260]])],
    ['Le disque, c’est l’intérieur aussi', 'Le <b>disque</b> contient les points à 3 cm <b>ou moins</b> de O : le bord et tout l’intérieur. Un point plus loin que le rayon est à l’extérieur.', G.rond('', [['A', 1, 20], ['B', .5, 130], ['C', 1.5, 330]], 1)],
    ['La médiatrice', 'La <b>médiatrice</b> de [AB] coupe le segment en son milieu, à angle droit. Tous ses points sont à <b>égale distance</b> de A et de B : MA = MB.', G.mediatrice(1)]
  ],
  autre: ['Pense à une chèvre', 'Une chèvre est attachée à un piquet par une corde de 5 m. Corde tendue, elle se déplace sur un <b>cercle</b> de rayon 5 m. L’herbe qu’elle peut manger forme un <b>disque</b>.', G.rond('5 m de corde', [['C', 1, 30]], 1)],
  q: { 1: [
    h => { const r = h.n(2, 15), v = h.n(0, 1); return v ? num(`Un cercle a un rayon de ${r} cm. Quel est son diamètre, en centimètres ?`, 2 * r, `Le diamètre vaut deux rayons : 2 × ${r} = ${2 * r} cm.`) : num(`Un cercle a un diamètre de ${2 * r} cm. Quel est son rayon, en centimètres ?`, r, `Le rayon est la moitié du diamètre : ${2 * r} ÷ 2 = ${r} cm.`); },
    h => { const t = h.parmi(['un rayon', 'un diamètre', 'une corde']); return qcm(h, 'O est le centre du cercle. Que représente le segment tracé ?', t, ['un rayon', 'un diamètre', 'une corde', 'un arc'], { 'un rayon': 'Il va du centre jusqu’au cercle : c’est un rayon.', 'un diamètre': 'Il relie deux points du cercle en passant par le centre : c’est un diamètre.', 'une corde': 'Il relie deux points du cercle sans passer par le centre : c’est une corde.' }[t], { vis: G.segment(t) }); },
    Q('A et B sont deux points du même cercle de centre O. Que sait-on ?', 'OA = OB', ['OA est plus grand que OB', 'AB = OA', 'A, O et B sont alignés'], 'Tous les points du cercle sont à la même distance du centre.')
  ], 2: [
    h => { const r = h.n(4, 9), k = h.n(0, 2), d = [r, r - h.n(1, 3), r + h.n(1, 3)][k], R = ['sur le cercle', 'à l’intérieur du cercle', 'à l’extérieur du cercle']; return qcm(h, `Un cercle a pour centre O et pour rayon ${r} cm. Le point M est à ${d} cm de O. Où est M ?`, R[k], R, `On compare ${d} cm au rayon ${r} cm : ${['c’est égal, M est sur le cercle.', 'c’est plus petit, M est à l’intérieur.', 'c’est plus grand, M est à l’extérieur.'][k]}`); },
    h => { const r = h.n(3, 9); return qcm(h, `Comment appelle-t-on l’ensemble des points situés à ${r} cm <b>ou moins</b> d’un point O ?`, `le disque de centre O et de rayon ${r} cm`, [`le cercle de centre O et de rayon ${r} cm`, `le disque de centre O et de diamètre ${r} cm`, `un carré de côté ${r} cm`], `« Exactement ${r} cm » donne le cercle. « ${r} cm ou moins » ajoute tout l’intérieur : c’est le disque.`); },
    h => { const m = h.n(4, 15); return num(`M est un point de la médiatrice de [AB] et MA = ${m} cm. Combien mesure MB, en centimètres ?`, m, `Tout point de la médiatrice est à égale distance de A et de B : MB = MA = ${m} cm.`, { vis: G.mediatrice(1) }); },
    Q('La médiatrice d’un segment [AB] est la droite…', 'perpendiculaire à [AB] et qui passe par son milieu', ['parallèle à [AB] et qui passe par son milieu', 'perpendiculaire à [AB] et qui passe par A', 'qui passe par A et par B'], 'Il faut les deux conditions : le milieu et l’angle droit.')
  ], 3: [
    h => { const r = h.n(3, 6), s = h.n(3, 6), k = h.n(0, 2), d = [r + s, r + s + h.n(1, 3), r + s - h.n(1, 2)][k]; return qcm(h, `A et B sont à ${d} cm l’un de l’autre. Combien y a-t-il de points à la fois à ${r} cm de A et à ${s} cm de B ?`, ['un seul', 'aucun', 'deux'][k], ['un seul', 'aucun', 'deux', 'une infinité'], `On trace un cercle autour de A et un autour de B. ${r} + ${s} = ${r + s} cm, et AB = ${d} cm : ${['les cercles se touchent en un point.', 'les cercles sont trop petits pour se rencontrer.', 'les cercles se croisent en deux points.'][k]}`); },
    Q('Deux villages A et B veulent une piscine à la même distance de chacun. Où peut-on la construire ?', 'sur la médiatrice de [AB]', ['seulement au milieu de [AB]', 'sur le cercle de centre A qui passe par B', 'sur la droite (AB), du côté de A'], 'Tous les points de la médiatrice conviennent, pas seulement le milieu.'),
    h => { const r = h.n(4, 9), x = h.n(r + 1, 2 * r - 1); return qcm(h, `A et B sont deux points d’un cercle de rayon ${r} cm. La longueur AB peut-elle mesurer ${2 * r + 1} cm ?`, `Non, elle ne dépasse jamais ${2 * r} cm.`, [`Non, elle ne dépasse jamais ${r} cm.`, 'Oui, si A et B sont bien placés.', `Oui, mais seulement si A, O et B sont alignés.`], `La plus longue corde est le diamètre : 2 × ${r} = ${2 * r} cm. Une corde de ${x} cm est possible, pas ${2 * r + 1} cm.`); },
    h => { const r = h.n(4, 9), p = h.n(3, 6); return num(`O est le centre d’un cercle. A et B sont sur ce cercle et AB = ${p} cm. Le périmètre du triangle OAB est ${2 * r + p} cm. Quel est le rayon, en centimètres ?`, r, `OA et OB sont deux rayons. ${2 * r + p} − ${p} = ${2 * r}, et ${2 * r} ÷ 2 = ${r} cm.`); }
  ] } },

{ id: 'symetrie', titre: 'Symétrie axiale et bissectrice', indice: 'Plie la feuille le long de l’axe : chaque point tombe sur son symétrique, à la même distance de l’axe.',
  lecon: [
    ['Plier la feuille', 'Deux figures sont <b>symétriques</b> par rapport à une droite si elles se superposent quand on plie le long de cette droite. Cette droite est l’<b>axe</b>.', G.grille([['M', 2, 4], ['M’', 8, 4]], ['v', 5])],
    ['Trouver le symétrique', 'Le symétrique de M est sur la <b>perpendiculaire</b> à l’axe qui passe par M, à la <b>même distance</b>, de l’autre côté. L’axe est donc la médiatrice de [MM’]. Un point sur l’axe ne bouge pas.', G.grille([['M', 2, 1], ['M’', 2, 5], ['P', 7, 3]], ['h', 3])],
    ['Ce qui ne change pas', 'La symétrie conserve les longueurs, les angles, les périmètres et les aires. Et l’axe de symétrie d’un angle s’appelle la <b>bissectrice</b> : elle le coupe en deux angles égaux.', G.bissectrice(70, '35° + 35°')]
  ],
  autre: ['Pense à un miroir', 'Si tu es à 1 m d’un miroir, ton reflet paraît à 1 m derrière. Si tu recules, il recule aussi. Et ton reflet a exactement ta taille.', G.grille([['toi', 3, 3], ['reflet', 7, 3]], ['v', 5])],
  q: { 1: [
    h => { const x = h.n(1, 4), y = h.n(2, 5), N = h.melange(['A', 'B', 'C', 'D']), P = [[10 - x, y], [10 - x, y + h.parmi([-1, 1])], [10 - x + (x > 2 ? 1 : -1), y], [x, y === 5 ? 2 : y + 2]]; return qcm(h, 'L’axe est en rouge. Quel point est le symétrique de M ?', N[0], N, `M est à ${pl1(5 - x, 'carreau')} de l’axe. Son symétrique est sur la même ligne, à ${pl1(5 - x, 'carreau')} de l’autre côté : c’est ${N[0]}.`, { vis: G.grille([['M', x, y], ...P.map((p, i) => [N[i], ...p])], ['v', 5]) }); },
    h => { const [f, k] = h.parmi([['carré', 4], ['rectangle (qui n’est pas un carré)', 2], ['triangle équilatéral', 3], ['triangle isocèle (qui n’est pas équilatéral)', 1], ['losange (qui n’est pas un carré)', 2]]); return num(`Combien d’axes de symétrie possède un ${f} ?`, k, { 4: 'Les deux médianes et les deux diagonales : 4 axes.', 3: 'Un axe par sommet : 3 axes.', 1: 'Un seul axe, qui passe par le sommet principal : 1.', 2: f[0] === 'r' ? 'Une droite verticale et une horizontale : 2 axes. Les diagonales ne marchent pas : essaie de plier une feuille !' : 'Ses deux diagonales : 2 axes.' }[k]); },
    h => { const l = h.parmi([['A', 'M', 'T'], ['B', 'C', 'E']]), i = l[0] === 'A'; return qcm(h, `Quelle lettre majuscule a un axe de symétrie <b>${i ? 'vertical' : 'horizontal'}</b> ?`, h.parmi(l), i ? ['F', 'N', 'S'] : ['F', 'N', 'P'], i ? 'Si on la plie de haut en bas, ses moitiés gauche et droite se superposent.' : 'Si on la plie en son milieu, sa moitié haute tombe sur sa moitié basse.'); }
  ], 2: [
    h => { const a = h.n(3, 12); return num(`[AB] mesure ${a} cm. Combien mesure son symétrique, en centimètres ?`, a, `La symétrie axiale conserve les longueurs : ${a} cm.`); },
    h => { const y = h.n(1, 2), x = h.n(3, 7), N = h.melange(['A', 'B', 'C', 'D']), P = [[x, 6 - y], [x, 7 - y], [x - 2, 6 - y], [10 - x === x ? x + 2 : 10 - x, y]]; return qcm(h, 'L’axe est en rouge. Quel point est le symétrique de M ?', N[0], N, `M est ${pl1(3 - y, 'carreau')} sous l’axe. On monte tout droit, ${pl1(3 - y, 'carreau')} au-dessus de l’axe : c’est ${N[0]}.`, { vis: G.grille([['M', x, y], ...P.map((p, i) => [N[i], ...p])], ['h', 3]) }); },
    h => { const a = h.n(12, 44) * 2; return num(`Un angle mesure ${a}°. On trace sa bissectrice. Combien de degrés mesure chacun des deux angles ?`, a / 2, `La bissectrice coupe l’angle en deux angles égaux : ${a} ÷ 2 = ${a / 2}°.`, { vis: G.bissectrice(a) }); },
    Q('Le point P est sur l’axe de symétrie. Où est son symétrique ?', 'C’est P lui-même.', ['De l’autre côté de la feuille.', 'Il n’existe pas.', 'À 1 cm de P.'], 'Quand on plie, un point de l’axe ne bouge pas.')
  ], 3: [
    h => { let x = h.n(1, 6), y = h.n(1, 6); if (x === y) y = y > 3 ? y - 2 : y + 2; const N = h.melange(['A', 'B', 'C', 'D']), P = [[y, x]], c = [[y + 1, x], [y, x === 6 ? 5 : x + 1], [10 - x, y], [x, 7 - y], [y + 2, x], [9, 1]].filter(p => !(p[0] === x && p[1] === y)); for (const p of c) if (P.length < 4 && !P.some(r => r[0] === p[0] && r[1] === p[1]) && p[0] !== p[1]) P.push(p); return qcm(h, 'L’axe rouge suit la diagonale des carreaux. Quel point est le symétrique de M ?', N[0], N.slice(0, P.length), `On traverse l’axe à angle droit, en suivant les diagonales des carreaux, et on va aussi loin de l’autre côté : c’est ${N[0]}.`, { vis: G.grille([['M', x, y], ...P.map((p, i) => [N[i], ...p])], ['d']) }); },
    h => { const a = h.n(11, 40); return num(`La bissectrice d’un angle forme deux angles de ${a}°. Combien de degrés mesure l’angle entier ?`, 2 * a, `L’angle entier vaut deux fois la moitié : 2 × ${a} = ${2 * a}°.`); },
    h => { const d = h.n(3, 9); return num(`M est à ${d} cm de l’axe. M’ est son symétrique. Quelle est la longueur MM’, en centimètres ?`, 2 * d, `M et M’ sont chacun à ${d} cm de l’axe, de chaque côté : ${d} + ${d} = ${2 * d} cm.`); },
    h => { const a = h.n(3, 8), b = h.n(3, 8), c = h.n(Math.abs(a - b) + 1, a + b - 1); return num(`Un triangle a des côtés de ${a} cm, ${b} cm et ${c} cm. Quel est le périmètre de son symétrique, en centimètres ?`, a + b + c, `Les longueurs sont conservées : ${a} + ${b} + ${c} = ${a + b + c} cm.`); }
  ] } },

{ id: 'volumes', titre: 'Cubes, pavés et volumes', indice: 'Un volume se mesure en cubes. Compte les cubes d’une couche, puis multiplie par le nombre de couches.',
  lecon: [
    ['Remplir avec des cubes', 'Le <b>volume</b> dit quelle place un solide occupe. On le mesure avec des cubes de 1 cm de côté : 1 <b>cm³</b>. Attention aux cubes cachés derrière !', G.cubes([[2, 2, 2], [1, 1, 2]])],
    ['Le pavé droit', 'Une couche contient longueur × largeur cubes. On multiplie par le nombre de couches : <b>V = longueur × largeur × hauteur</b>. Ici, 4 × 2 × 3 = 24 cm³.', G.cubes([[3, 3, 3, 3], [3, 3, 3, 3]])],
    ['Litres et dm³', 'Un cube de 10 cm de côté contient 10 × 10 × 10 = 1\u202f000 cm³. C’est <b>1 dm³</b>, et c’est exactement <b>1 litre</b>. Donc 1 cm³ = 1 mL.', D.tableau([['1 dm³', '1 L', '1\u202f000 cm³'], ['1 cm³', '1 mL', '0,001 L']])]
  ],
  autre: ['Pense à un carton de briques de lait', 'Au fond du carton, 4 briques en longueur et 3 en largeur : 12 briques. Avec 2 étages, 12 × 2 = 24 briques. On compte un étage, puis on multiplie.', G.cubes([[2, 2, 2, 2], [2, 2, 2, 2], [2, 2, 2, 2]])],
  q: { 1: [
    h => { const L = h.n(2, 5), l = h.n(1, 3), z = h.n(1, 3); return num('Combien de petits cubes dans ce pavé plein ?', L * l * z, `Une couche : ${L} × ${l} = ${L * l} cubes. ${z > 1 ? `Il y a ${z} couches : ${L * l} × ${z} = ${L * l * z}.` : `Il n’y a qu’une couche : ${L * l * z}.`}`, { vis: G.cubes(Array.from({ length: l }, () => Array(L).fill(z))) }); },
    h => { const H = h.parmi([[[2, 1, 1], [1, 1, 1]], [[3, 1], [1, 1]], [[2, 2, 1], [1, 1, 1]], [[3, 2, 1]], [[2, 2, 2], [1, 1, 1]], [[3, 2], [2, 1]]]), s = H.flat().reduce((a, b) => a + b); return num('Chaque petit cube a un volume de 1 cm³. Quel est le volume du solide, en cm³ ? Il n’y a pas de trou.', s, `On compte colonne par colonne, sans oublier les cubes du dessous : ${H.flat().join(' + ')} = ${s} cm³.`, { vis: G.cubes(H) }); },
    Q('Quelle unité mesure un volume ?', 'le cm³', ['le cm²', 'le cm', 'le gramme'], 'Le petit 3 rappelle les trois dimensions : longueur, largeur et hauteur.')
  ], 2: [
    h => { const L = h.n(4, 12), l = h.n(2, 9), z = h.n(2, 10); return num('Quel est le volume de ce pavé droit, en cm³ ?', L * l * z, `V = longueur × largeur × hauteur = ${L} × ${l} × ${z} = ${fr(L * l * z)} cm³.`, { vis: G.pave(L, l, z) }); },
    h => { const a = h.n(2, 10); return num(`Quel est le volume d’un cube de ${a} cm de côté, en cm³ ?`, a ** 3, `${a} × ${a} × ${a} = ${fr(a ** 3)} cm³. Attention, ce n’est pas ${a} × 3.`); },
    h => { const k = h.n(2, 9), v = h.n(0, 1); return v ? num(`Complète : ${k} L = ? cm³`, k * 1000, `1 L = 1 dm³ = 1\u202f000 cm³. Donc ${k} L = ${fr(k * 1000)} cm³.`) : num(`Complète : ${fr(k * 1000)} cm³ = ? L`, k, `1\u202f000 cm³ = 1 L. Donc ${fr(k * 1000)} cm³ = ${k} L.`); },
    Q('Quel objet a un volume d’environ 1 litre ?', 'une brique de lait', ['une piscine', 'un dé à jouer', 'une baignoire'], 'Une brique de lait contient 1 L, soit 1 dm³ : un cube de 10 cm de côté.')
  ], 3: [
    h => { const L = h.n(4, 9), l = h.n(3, 8), z = h.n(3, 12); return num(`Un pavé droit a un volume de ${fr(L * l * z)} cm³. Son fond mesure ${L} cm sur ${l} cm. Quelle est sa hauteur, en centimètres ?`, z, `Le fond fait ${L} × ${l} = ${L * l} cm². ${fr(L * l * z)} ÷ ${L * l} = ${z} cm.`); },
    h => { const L = h.parmi([30, 40, 50, 60]), l = h.parmi([20, 30]), z = h.parmi([20, 30, 40]), v = L * l * z / 1000; return num(`Un aquarium mesure ${L} cm sur ${l} cm sur ${z} cm. Combien de <b>litres</b> d’eau peut-il contenir au maximum ?`, v, `En dm : ${L / 10} × ${l / 10} × ${z / 10} = ${v} dm³, soit ${v} L.`, { vis: G.pave(L, l, z) }); },
    h => { const a = h.n(2, 5); return num(`On double tous les côtés d’un cube de ${a} cm. Par combien son volume est-il multiplié ?`, 8, `${a} × ${a} × ${a} = ${a ** 3} et ${2 * a} × ${2 * a} × ${2 * a} = ${fr(8 * a ** 3)}. Chaque dimension double : 2 × 2 × 2 = 8.`); },
    h => { const a = h.n(3, 5), k = h.n(4, a ** 3 - 8); return num(`Combien de petits cubes manque-t-il pour compléter un grand cube de ${a} cubes de côté, si on en a déjà ${k} ?`, a ** 3 - k, `Le grand cube contient ${a} × ${a} × ${a} = ${a ** 3} cubes. ${a ** 3} − ${k} = ${a ** 3 - k}.`); }
  ], 4: [
    h => { const a = h.n(3, 5); return num(`On peint l’extérieur d’un grand cube de ${a} petits cubes de côté. Combien de petits cubes n’ont <b>aucune</b> face peinte ?`, (a - 2) ** 3, `On enlève une épaisseur de chaque côté : il reste un cube de ${a} − 2 = ${a - 2} de côté, soit ${a - 2} × ${a - 2} × ${a - 2} = ${(a - 2) ** 3}.`); }
  ] } },

{ id: 'donnees', titre: 'Tableaux, graphiques et motifs', indice: 'Lis d’abord le titre et les unités. Pour un motif, cherche ce qu’on ajoute à chaque étape.',
  lecon: [
    ['Lire un diagramme', 'Chaque barre représente une quantité. On suit le haut de la barre jusqu’aux nombres, à gauche. Si la barre s’arrête entre deux lignes, on regarde ce que vaut l’écart.', G.barres([['lun.', 10], ['mar.', 25], ['mer.', 20], ['jeu.', 5]], 30, 10)],
    ['Lire un tableau', 'Une case se trouve au croisement d’une <b>ligne</b> et d’une <b>colonne</b>. Les totaux aident à retrouver une case manquante.', D.tableau([['', 'filles', 'garçons', 'total'], ['6e A', '14', '12', '26'], ['6e B', '11', '15', '26']])],
    ['Un motif qui grandit', 'Étape 1 : 4 allumettes. Ensuite, on en ajoute 3 à chaque étape : 4, 7, 10, 13… À l’étape 10, on a ajouté 9 fois 3 : 4 + 9 × 3 = 31.', G.motif(3)]
  ],
  autre: ['Pense à un abonnement', 'Tu paies 4 € le premier mois, puis 3 € par mois. Pour savoir combien tu as payé après 10 mois, tu ne comptes pas tout : 4 + 9 × 3 = 31 €. Un motif, c’est pareil.', ''],
  q: { 1: [
    h => { const J = ['lun.', 'mar.', 'mer.', 'jeu.'], v = h.melange([5, 10, 15, 20, 25, 30]).slice(0, 4), i = h.n(0, 3); return num(`Voici le nombre de livres empruntés au CDI. Combien de livres ont été empruntés le jour « ${J[i]} » ?`, v[i], `On suit le haut de la barre vers la gauche : ${v[i]} livres.`, { vis: G.barres(J.map((n, k) => [n, v[k]]), 30, 10) }); },
    h => { const J = ['lun.', 'mar.', 'mer.', 'jeu.'], v = h.melange([5, 10, 15, 20, 25, 30]).slice(0, 4), m = Math.max(...v), n = Math.min(...v); return num('Combien de livres y a-t-il <b>de plus</b> le jour le plus fort que le jour le plus faible ?', m - n, `Le plus fort : ${m}. Le plus faible : ${n}. ${m} − ${n} = ${m - n}.`, { vis: G.barres(J.map((x, k) => [x, v[k]]), 30, 10) }); },
    h => { const a = h.n(10, 16), b = h.n(10, 16); return num('Quel nombre manque dans le tableau ?', b, `Le total moins la case connue : ${a + b} − ${a} = ${b}.`, { vis: D.tableau([['', 'filles', 'garçons', 'total'], ['6e A', a, '?', a + b]]) }); }
  ], 2: [
    h => { const n = h.n(4, 7); return num(`On continue ce motif. Combien d’allumettes faut-il à l’étape ${n} ?`, 1 + 3 * n, `Étape 1 : 4, puis + 3 à chaque étape. 4 + ${n - 1} × 3 = ${1 + 3 * n}.`, { vis: G.motif(3) }); },
    h => { const d = h.n(3, 9), p = h.n(3, 8), n = h.n(5, 8); return num(`Une suite commence par ${d}, ${d + p}, ${d + 2 * p}, ${d + 3 * p}… Quel est le ${n}e nombre ?`, d + (n - 1) * p, `On ajoute ${p} à chaque fois. Du 1er au ${n}e, on ajoute ${n - 1} fois ${p} : ${d} + ${(n - 1) * p} = ${d + (n - 1) * p}.`); },
    h => { const v = [h.n(4, 9), h.n(4, 9), h.n(4, 9)], w = [h.n(4, 9), h.n(4, 9), h.n(4, 9)], i = h.n(0, 2), N = ['foot', 'basket', 'judo']; return num(`Combien d’élèves de 6e, filles et garçons ensemble, font du <b>${N[i]}</b> ?`, v[i] + w[i], `Dans la colonne « ${N[i]} » : ${v[i]} + ${w[i]} = ${v[i] + w[i]}.`, { vis: D.tableau([['', ...N], ['filles', ...v], ['garçons', ...w]]) }); },
    h => { const t = h.parmi([80, 120, 200, 240, 400]), [n, k] = h.parmi([['la moitié', 2], ['un quart', 4]]); return num(`Un diagramme circulaire représente ${t} élèves. Le secteur « cantine » occupe ${n} du disque. Combien d’élèves mangent à la cantine ?`, t / k, `${n === 'la moitié' ? 'La moitié' : 'Un quart'} de ${t} : ${t} ÷ ${k} = ${t / k}.`); }
  ], 3: [
    h => { const n = h.n(20, 60); return num(`Dans ce motif, combien d’allumettes faut-il à l’étape ${n} ?`, 1 + 3 * n, `4 à l’étape 1, puis ${n - 1} fois 3 : 4 + ${3 * (n - 1)} = ${1 + 3 * n}. Autre idée : 1 + 3 × ${n}.`, { vis: G.motif(3) }); },
    h => { const n = h.n(11, 40); return num(`Une étape de ce motif utilise ${1 + 3 * n} allumettes. Quelle est cette étape ?`, n, `On enlève la première allumette : ${3 * n}. Puis ${3 * n} ÷ 3 = ${n}. C’est l’étape ${n}.`, { vis: G.motif(3) }); },
    h => { const a = h.n(12, 18), b = h.n(8, 14), c = h.n(5, 11), t = h.n(50, 60); return num(`Il y a ${t} élèves en tout. Combien y a-t-il de garçons externes ?`, t - a - b - c, `On enlève tout ce qu’on connaît : ${t} − ${a} − ${b} − ${c} = ${t - a - b - c}.`, { vis: D.tableau([['', 'cantine', 'externes'], ['filles', a, b], ['garçons', c, '?']]) }); },
    h => { const a = h.n(3, 6) * 10, k = h.n(2, 4); return qcm(h, `Un graphique montre ${a} ventes en mai et ${a * k} en juin. Quelle phrase est juste ?`, `Les ventes ont été multipliées par ${k}.`, [`Les ventes ont augmenté de ${k}.`, `Il y a eu ${a * k} ventes de plus en juin.`, `Les ventes ont été divisées par ${k}.`], `${a} × ${k} = ${a * k}. L’augmentation est de ${a * k} − ${a} = ${a * k - a} ventes.`); }
  ] } }
);
function pl1(n, m) { return `${n} ${m}${n > 1 ? (m.endsWith('eau') ? 'x' : 's') : ''}`; }

/* Questions ajoutées à la fin de notions existantes : problèmes sans méthode donnée, points souvent fragiles en début de 6e */
{
  const ajoute = (id, n, ...g) => MATHS.find(s => s.id === id).q[n].push(...g);
  ajoute('calcul', 2,
    h => { const a = h.n(12, 95), k = h.parmi([.01, .001]), b = k === .01 ? a * 10 : a * 100; return num(`${fr(b)} × ${fr(k)} = ?`, b * k, `Multiplier par ${fr(k)}, c’est diviser par ${fr(1 / k)}. Chaque chiffre prend une valeur ${fr(1 / k)} fois plus petite : ${fr(b * k)}.`); },
    h => { const a = h.n(1, 9) + h.n(1, 9) / 10, b = h.n(3, 9); return num(`${fr(a)} × ${b} = ?`, a * b, `${fr(a)}, c’est ${Math.round(a * 10)} dixièmes. ${Math.round(a * 10)} × ${b} = ${Math.round(a * 10) * b} dixièmes, soit ${fr(a * b)}.`); });
  ajoute('decimaux', 2,
    h => { const c = h.n(2, 9); return num(`Combien y a-t-il de <b>millièmes</b> dans ${c} centièmes ?`, c * 10, `Un centième se coupe en 10 millièmes. ${c} centièmes = ${c} × 10 = ${c * 10} millièmes.`); });
  ajoute('decimaux', 3,
    h => { const c = h.n(12, 98), d = h.n(1, 9); return num(`Quel nombre décimal est égal à ${c} centièmes et ${d} millièmes ?`, c / 100 + d / 1000, `${c} centièmes = ${fr(c / 100)}. On ajoute ${fr(d / 1000)} : ${fr(c / 100 + d / 1000)}.`); });
  ajoute('aires', 2,
    h => { const l = h.n(3, 9), L = l + h.n(2, 9); return num(`Un rectangle a un périmètre de ${2 * (L + l)} cm et une longueur de ${L} cm. Quelle est sa largeur, en centimètres ?`, l, `La moitié du périmètre, c’est longueur + largeur : ${2 * (L + l)} ÷ 2 = ${L + l}. Puis ${L + l} − ${L} = ${l} cm.`); },
    h => { const a = h.n(2, 9), v = h.n(0, 1); return v ? num(`Complète : ${a} m² = ? cm²`, a * 1e4, `1 m = 100 cm, donc 1 m² = 100 × 100 = 10\u202f000 cm². ${a} m² = ${fr(a * 1e4)} cm².`) : num(`Complète : ${a * 100} dm² = ? m²`, a, `1 m² = 10 × 10 = 100 dm². ${a * 100} ÷ 100 = ${a} m².`); });
  ajoute('aires', 3,
    h => { const l = h.n(4, 9), L = l + h.n(1, 6), p = h.n(8, 15); return num(`Un terrain rectangulaire de ${L} m sur ${l} m est entouré d’une clôture à ${p} € le mètre, avec un portail de 2 m qui n’a pas besoin de clôture. Combien coûte la clôture, en euros ?`, (2 * (L + l) - 2) * p, `Le tour : 2 × (${L} + ${l}) = ${2 * (L + l)} m. Sans le portail : ${2 * (L + l) - 2} m. ${2 * (L + l) - 2} × ${p} = ${fr((2 * (L + l) - 2) * p)} €.`); });
}

Object.assign(BD, {
  'maths.droites': ['Ces deux droites ne se touchent pas sur ma feuille. Donc elles sont parallèles !', 'Et si ta feuille était un peu plus grande ?'],
  'maths.cercle': ['Pour tracer un cercle, je fais le tour à la main. C’est presque rond.', 'Presque. Ta patate a un problème de rayon.'],
  'maths.symetrie': ['Un rectangle a 4 axes de symétrie, comme le carré !', 'Plie une feuille en suivant la diagonale, pour voir.'],
  'maths.volumes': ['Je compte les cubes que je vois : 9. Facile !', 'Et ceux qui se cachent derrière, ils comptent pour du beurre ?'],
  'maths.donnees': ['Pour l’étape 50, je dessine les 50 étapes. Il me faut juste du temps.', 'Ou une minute de réflexion. Au choix.']
});
Object.assign(PLUS, {
  'maths.droites': ['<b>Mission architecte.</b> Sans angles droits et sans parallèles, aucune maison ne tient debout.', 'Sur un globe, deux méridiens sont perpendiculaires à l’équateur. Pourtant, ils se rejoignent au pôle ! La règle des parallèles marche sur une surface plate, pas sur une boule.'],
  'maths.cercle': ['<b>Pourquoi les roues sont-elles rondes ?</b> Parce que le centre reste toujours à la même hauteur.', 'Pour trouver le centre d’un cercle, trace deux cordes, puis leurs médiatrices. Elles se coupent au centre. Essaie avec le contour d’un verre.'],
  'maths.symetrie': ['<b>Regarde un papillon.</b> Une seule aile suffit pour dessiner l’autre.', 'Le mot RESSASSER se lit dans les deux sens. Écrit en majuscules, le mot BOIDE a un axe horizontal. Cherche le tien. <i>Par exemple : DÉCODE sans accent, ou OXO.</i>'],
  'maths.volumes': ['<b>Combien de litres dans ta chambre ?</b> Bien plus que tu ne crois.', 'Une chambre de 4 m sur 3 m, haute de 2,5 m, a un volume de 30 m³. Chaque mètre cube contient 1\u202f000 litres : cela fait 30\u202f000 litres d’air.'],
  'maths.donnees': ['<b>Un bon graphique vaut mille mots.</b> Un mauvais aussi, mais il ment.', 'Certains graphiques ne commencent pas à zéro : une petite différence a alors l’air énorme. Regarde toujours le début de l’axe.']
});
Object.assign(AVANT, { 'maths.cercle': 'maths.droites', 'maths.symetrie': 'maths.droites', 'maths.volumes': 'maths.aires', 'maths.donnees': 'maths.priorites' });
MI_ANNEE.maths.splice(3, 0, 'droites');
