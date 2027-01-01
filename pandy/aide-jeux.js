'use strict';
/* Explications des mini-jeux : avant le premier essai d'un nouveau type, sur demande (« Explique-moi »), et après une erreur. */
const FRS = (n, d, x, y, t = 24, c = ENCRE) => `<g text-anchor="middle" font-size="${t}" font-weight="600" fill="${c}"><text x="${x}" y="${y}">${n}</text><text x="${x}" y="${y + t * 1.12}">${d}</text><path d="M${x - t * .62} ${y + t * .2}H${x + t * .62}" stroke="${c}" stroke-width="3"/></g>`;
/* Une ligne graduée avec les sauts dessinés. sauts = [de, à, étiquette, grand ?] ; cible = [valeur, étiquette] ; toi = valeur visée */
function LIGNE({ a, b, g, sauts = [], den, but, toi }) {
  const X = v => 46 + (v - a) / (b - a) * 508, Y = 118, n = g ? Math.round((b - a) * g) : b - a, pas = g || 1, l = (v, t) => Array.isArray(t) ? FRS(t[0], t[1], v, 20, 18) : `<text x="${v}" y="40" text-anchor="middle" font-size="19" font-weight="600" fill="${ENCRE}">${t}</text>`;
  const G = [...Array(n + 1).keys()].map(i => a + i / pas);
  return `<svg class="aide" viewBox="0 0 600 196" role="img" aria-label="Ligne graduée de ${a} à ${b}, avec le chemin jusqu’à la cible"><path d="M46 ${Y}H554" stroke="${ENCRE}" stroke-width="5"/>${G.map(v => { const e = Math.abs(v - Math.round(v)) < 1e-6; return `<path d="M${X(v)} ${Y - (e ? 14 : 8)}V${Y + (e ? 14 : 8)}" stroke="${ENCRE}" stroke-width="${e ? 5 : 3}"/>${e ? `<text x="${X(v)}" y="${Y + 40}" text-anchor="middle" font-size="24" font-weight="600" fill="${ENCRE}">${fr(Math.round(v))}</text>` : ''}`; }).join('')}
  ${sauts.map(([u, v, t, gros], i) => { const x = X(u), y = X(v), h = gros ? 62 : 44, c = gros ? '#2a5bd7' : '#e0233f', s = y > x ? 1 : -1, L = Math.abs(y - x); return `<g class="saut" style="animation-delay:${i * .28}s"><path d="M${x} ${Y - 14}Q${(x + y) / 2} ${Y - 14 - h} ${y - s * 2} ${Y - 16}" fill="none" stroke="${c}" stroke-width="5"/><path d="M${y} ${Y - 12}l${-s * 12}-5 ${s * 5}-9z" fill="${c}"/>${t && L > 15 ? `<text x="${(x + y) / 2}" y="${Y - 24 - h / 2}" text-anchor="middle" font-size="${String(t).length > 3 ? 18 : 20}" font-weight="600" fill="${c}">${t}</text>` : ''}</g>`; }).join('')}
  ${toi === undefined ? '' : `<g><circle cx="${X(toi)}" cy="${Y}" r="9" fill="#fff" stroke="#e0233f" stroke-width="5"/><text x="${Math.max(60, Math.min(540, X(toi)))}" y="${Y + 66}" text-anchor="middle" font-size="18" font-weight="600" fill="#a3122c">ton tir</text></g>`}
  ${but === undefined ? '' : `<path d="M${X(but)} ${Y + 2}l-12 22h24z" fill="#ffd21f" stroke="${ENCRE}" stroke-width="3"/>`}</svg>`;
}
/* La fraction en barres : chaque barre est une unité coupée en parts égales */
function BARRES(n, d) {
  const U = Math.max(1, Math.ceil(n / d)), w = Math.min(330, (560 - (U - 1) * 24) / U), x0 = (600 - U * w - (U - 1) * 24) / 2;
  return `<svg class="aide" viewBox="0 0 600 132" role="img" aria-label="${n} parts, chaque unité est coupée en ${d}">${[...Array(U).keys()].map(u => { const x = x0 + u * (w + 24), k = Math.min(d, n - u * d); return [...Array(d).keys()].map(i => `<rect x="${x + i * w / d}" y="14" width="${w / d}" height="62" fill="${i < k ? (k === d ? '#2a5bd7' : '#e0233f') : '#fff'}" stroke="${ENCRE}" stroke-width="3"/>${i < k ? `<text x="${x + (i + .5) * w / d}" y="53" text-anchor="middle" font-size="22" font-weight="600" fill="#fff">${u * d + i + 1}</text>` : ''}`).join('') + `<text x="${x + w / 2}" y="106" text-anchor="middle" font-size="20" font-weight="600" fill="${k === d ? '#1d46ab' : '#a3122c'}">${k === d ? `1 entier (${d}/${d})` : `${k}/${d}`}</text>`; }).join('')}</svg>`;
}
/* Deux bandes, l'une sous l'autre : le ravin et le pont */
function BANDES(L, P) { // centièmes de mètre ; P = [[texte, valeur]]
  const tot = P.reduce((s, p) => s + p[1], 0), e = 540 / Math.max(L, tot); let x = 30;
  return `<svg class="aide" viewBox="0 0 600 150" role="img" aria-label="Le ravin et les planches, comparés"><rect x="30" y="34" width="${L * e}" height="30" fill="#8fd3ee" stroke="${ENCRE}" stroke-width="4"/><text x="30" y="24" font-size="19" font-weight="600" fill="${ENCRE}">Le ravin : ${fr(L / 100)} m</text>${P.map(([t, v, flou]) => { const w = v * e, r = `<rect x="${x}" y="76" width="${w}" height="34" fill="${flou ? '#fff' : '#e2ab6c'}" stroke="${ENCRE}" stroke-width="4" ${flou ? 'stroke-dasharray="8 6"' : ''}/><text x="${x + w / 2}" y="100" text-anchor="middle" font-size="${w < 70 ? 15 : 19}" font-weight="600" fill="${ENCRE}">${t}</text>`; x += w; return r; }).join('')}<path d="M${30 + L * e} 26V122" stroke="#e0233f" stroke-width="4" stroke-dasharray="7 5"/><text x="30" y="138" font-size="19" font-weight="600" fill="${ENCRE}">${P.some(p => p[2]) ? 'Le pont, à compléter' : `Ton pont : ${fr(tot / 100)} m`}</text></svg>`;
}
/* Barres à comparer */
function BAL(L, t) { const m = Math.max(...L.map(x => x[1])); return `<p><b>${t}</b></p><svg class="aide" viewBox="0 0 600 ${L.length * 46 + 6}" role="img" aria-label="${t}">${L.map(([n, v, c], i) => `<text x="0" y="${30 + i * 46}" font-size="19" font-weight="600" fill="${ENCRE}">${n}</text><rect x="190" y="${6 + i * 46}" width="${v / m * 400}" height="34" fill="${c}" stroke="${ENCRE}" stroke-width="3"/>`).join('')}</svg>`; }
const TRUC = {
  homophones: ['Les mots qui se prononcent pareil', 'Remplace le mot. Si « avait » marche, écris <b>a</b>. Si « étaient » marche, écris <b>sont</b>. Si « prendre » marche, écris <b>er</b>.', 'Il <s>à</s> <b>a</b> faim. On peut dire « il avait faim » : pas d’accent.'],
  accords: ['Les accords', 'Cherche qui commande : un seul ou plusieurs ? Garçon ou fille ? Les autres mots suivent.', 'Des chats <s>noir</s> <b>noirs</b>. « Des chats » est au pluriel : il faut un s.'],
  passecompose: ['Le passé composé', 'Après être, le mot s’accorde avec qui fait l’action. Pour choisir entre é et er, essaie « vendu » ou « vendre ».', 'Elle est <s>parti</s> <b>partie</b>. Avec être, on accorde avec « elle » : e.'],
  imparfait: ['L’imparfait', 'Pour une habitude dans le passé : je ais, tu ais, il <b>ait</b>, nous ions, vous iez, ils <b>aient</b>.', 'Avant, il <s>dessiner</s> <b>dessinait</b> beaucoup. « Il » : ait.'],
  present: ['Le présent', 'Trouve qui fait l’action, puis regarde la fin du verbe : tu, s ; ils ou elles, <b>ent</b>.', 'Les loups <s>marche</s> <b>marchent</b>. « Les loups » est au pluriel : ent.'],
  recit: ['Le passé simple', 'Dans un récit : il regard<b>a</b> (sans t), il fin<b>it</b> (avec t), ils regard<b>èrent</b>.', 'Soudain, il <s>regardat</s> <b>regarda</b>. Un verbe en er : jamais de t.'],
  conditionnel: ['Le conditionnel et les ordres', 'Après « si » à l’imparfait, l’autre verbe finit par <b>rais</b>, <b>rait</b>, <b>rions</b>. Un ordre à une personne, pour un verbe en er : pas de s.', 'Si j’avais le temps, je <s>viendrai</s> <b>viendrais</b>. On imagine : il faut un s.']
};
const AIDE = {
  /* ---- Tirs au but ---- */
  tir: {
    type(q) { const s = q.s.split('.')[1]; return s === 'fractions' ? (q.g === q.den ? (q.v < 1 ? 'frac' : 'fracplus') : q.g ? 'moins' : 'sans') : s === 'calcul' ? 'calcul' : ['', 'dixieme', 'entier', 'centieme'][q.d]; },
    /* chaque type demande d'avoir réussi le précédent : [type précédent, réussites] */
    avant: { fraction: [, , ['frac', 2], ['fracplus', 2], ['moins', 2]], decimal: [, , ['dixieme', 1], ['entier', 2], ['centieme', 2]] },
    sauts(q) {
      const { a, b, g, v, den } = q, e = Math.floor(v + 1e-9), L = [];
      if (den) {
        const n = q.num, r = n - e * den;
        if (e) L.push([0, e, e === 1 ? `1 = ${den}/${den}` : `${e} = ${e * den}/${den}`, true]);
        if (g === den) for (let i = 0; i < r; i++) L.push([e + i / den, e + (i + 1) / den, String(e * den + i + 1)]); else if (r) L.push([e, v, `${r}/${den}`]);
        return L;
      }
      if (q.s === 'maths.calcul') return e > a && v - e > .04 ? [[a, e, String(e), true], [e, v, fr(v - e)]] : [[a, v, fr(v)]];
      const c = Math.round((v - e) * 100), t = Math.floor(c / 10), r = c % 10;
      if (e > a) L.push([a, e, `+ ${e - a}`, true]);
      if (r) { if (t) L.push([e, e + t / 10, `${t} dixième${t > 1 ? 's' : ''}`, true]); L.push([e + t / 10, v, b - a > 1 ? '' : '']); } else for (let i = 0; i < t; i++) L.push([e + i / 10, e + (i + 1) / 10, String(i + 1)]);
      return L;
    },
    pas(q) { // le chemin, en phrases, pour n'importe quelle question
      const { num: n, den, v, a } = q, e = Math.floor(v + 1e-9);
      if (den) {
        const r = n - e * den;
        if (!e) return [`Le <b>${den}</b> en bas : entre 0 et 1, on coupe en ${den} morceaux égaux.`, `Le <b>${n}</b> en haut : on part de 0 et on avance de ${n} morceau${n > 1 ? 'x' : ''}.`, q.g === den ? 'On s’arrête là : c’est la cible.' : `Les petits traits ne sont pas tous dessinés : imagine-les. ${q.exp}`];
        return [`Le <b>${den}</b> en bas : un entier, c’est ${den} morceaux. Donc ${frac(den, den)} = 1.`, `Dans ${frac(n, den)}, il y a ${n} morceaux. ${e * den} morceaux font <b>${e}</b>, et il en reste <b>${r}</b>.`, `On va à ${e}, puis on avance encore de ${frac(r, den)}.`];
      }
      if (q.s === 'maths.calcul') return [`D’abord, le calcul : ${q.exp}`, `Ensuite, on cherche <b>${fr(v)}</b> sur la ligne, entre ${e} et ${e + 1}.`];
      const c = Math.round((v - e) * 100), t = Math.floor(c / 10), r = c % 10;
      return [`Avant la virgule, il y a <b>${e}</b> : on ${e > a ? `avance jusqu’à ${e}` : `part de ${e}`}.`, r ? (t ? `Le premier chiffre après la virgule est <b>${t}</b> : on avance de ${t} petit${t > 1 ? 's' : ''} trait${t > 1 ? 's' : ''}, des dixièmes.` : 'Le premier chiffre après la virgule est <b>0</b> : aucun dixième, on reste avant le premier petit trait.') : `Après la virgule, il y a <b>${t}</b> : on avance de ${t} petit${t > 1 ? 's' : ''} trait${t > 1 ? 's' : ''}. Chaque petit trait vaut 0,1.`].concat(r ? [`Le deuxième chiffre est <b>${r}</b> : on avance encore un tout petit peu, ${r} dixièmes de l’espace avant le trait suivant.`] : []);
    },
    titre: { frac: 'Placer une fraction', fracplus: 'Une fraction plus grande que 1', moins: 'Il manque des petits traits', sans: 'Sans aucun petit trait', dixieme: 'Placer un nombre à virgule', entier: 'La ligne ne part plus de 0', centieme: 'Deux chiffres après la virgule', calcul: 'Calculer, puis viser' },
    exemple(t, q) { // un exemple résolu, différent de la question posée
      const F = (n, d, b, g) => ({ s: 'maths.fractions', t: frac(n, d), num: n, den: d, v: n / d, a: 0, b, g, exp: '' }), D = (v, a, b, d) => ({ s: 'maths.decimaux', d, t: fr(v), v, a, b, g: 10, exp: '' });
      const L = { frac: [F(3, 4, 1, 4), F(2, 3, 1, 3)], fracplus: [F(5, 4, 2, 4), F(4, 3, 2, 3)], moins: [F(5, 4, 2, 2), F(7, 4, 2, 2)], sans: [F(3, 2, 2, 0), F(5, 4, 2, 0)], dixieme: [D(.3, 0, 1, 1), D(.6, 0, 1, 1)], entier: [D(4.3, 3, 5, 2), D(2.6, 2, 4, 2)], centieme: [D(2.34, 2, 3, 3), D(1.76, 1, 2, 3)], calcul: [{ s: 'maths.calcul', t: '0,35 + 0,9', v: 1.25, a: 0, b: 2, g: 0, exp: '0,9, c’est 90 centièmes. 35 + 90 = 125 centièmes, donc 1,25.' }, { s: 'maths.calcul', t: '0,45 + 0,7', v: 1.15, a: 0, b: 2, g: 0, exp: '0,7, c’est 70 centièmes. 45 + 70 = 115 centièmes, donc 1,15.' }] }[t];
      return L.find(x => x.t !== q.t);
    },
    dessin(q, toi) { return LIGNE({ ...q, sauts: this.sauts(q), but: q.v, toi }); },
    lecon(q, debut) { const t = this.type(q), x = this.exemple(t, q); return `<h2>${this.titre[t]}</h2><p>Exemple : où est <b>${x.t}</b> ?</p>${this.dessin(x)}<ol>${this.pas(x).map(p => `<li>${p}</li>`).join('')}</ol>${debut ? '<p>Dans le jeu, glisse la cible rouge à cet endroit de la ligne, puis touche <b>Tirer</b>.</p>' : ''}`; },
    /* 1 : une autre façon de voir la question posée. 2 : le chemin complet sur la ligne. */
    autre(q, k) {
      if (k % 2 === 0) return `<b>On la fait ensemble : ${q.t}.</b>${this.dessin(q)}<ol>${this.pas(q).map(p => `<li>${p}</li>`).join('')}</ol><p>Place ta cible au même endroit, au-dessus du triangle jaune.</p>`;
      if (q.den) return `<b>Imagine du chocolat.</b> ${frac(q.num, q.den)}, ce sont des tablettes coupées en ${q.den}, et tu prends ${q.num} carré${q.num > 1 ? 's' : ''}.${BARRES(q.num, q.den)}<p>${q.v > 1 ? `Tu as ${Math.floor(q.v + 1e-9)} tablette${q.v >= 2 ? 's' : ''} entière${q.v >= 2 ? 's' : ''}, et ${q.num % q.den} morceau${q.num % q.den > 1 ? 'x' : ''} de la suivante. Sur la ligne, tu dépasses donc ${Math.floor(q.v + 1e-9)}.` : `La tablette n’est pas finie : sur la ligne, tu restes entre 0 et 1.`}</p>`;
      if (q.s === 'maths.calcul') return `<b>Pense en centimes.</b> 1, c’est 100 centimes. ${q.exp}<p>Place ensuite ce nombre : ${q.v > 1 ? 'il dépasse 1' : 'il est avant 1'}.</p>`;
      const e = Math.floor(q.v + 1e-9), c = Math.round((q.v - e) * 100); return `<b>Pense à de l’argent.</b> ${fr(q.v)}, c’est ${e ? `${e} euro${e > 1 ? 's' : ''} et ` : ''}${c} centimes.<p>Entre ${e} et ${e + 1}, il y a 100 centimes, et chaque petit trait en vaut 10. ${c % 10 ? `${c} centimes, c’est ${c < 10 ? 'avant le premier trait' : `entre ${c - c % 10} et ${c - c % 10 + 10}`}.` : `${c} centimes, c’est ${c / 10} petit${c > 10 ? 's' : ''} trait${c > 10 ? 's' : ''}.`}</p>`;
    }
  },
  /* ---- Pont de glace ---- */
  pont: {
    type: q => ['', 'dixieme', 'centieme', 'fraction', 'cm'][q.d],
    titre: { dixieme: 'Construire un pont', centieme: 'Attention aux longueurs après la virgule', fraction: 'Des fractions dans les planches', cm: 'Des centimètres et des multiplications' },
    lecon(q) {
      const t = this.type(q), D = (L, P) => BANDES(L, P).replace('Ton pont :', 'Le pont :');
      return `<h2>${this.titre[t]}</h2>` + { dixieme: `<p>Choisis les planches qui, mises bout à bout, font <b>exactement</b> la largeur du ravin. Tu n’as pas besoin de toutes les planches.</p><p>Exemple : un ravin de <b>1,2 m</b>.</p>${D(120, [['0,7 m', 70], ['0,5 m', 50]])}<ol><li>Je prends une planche : 0,7 m.</li><li>Il manque 1,2 − 0,7 = 0,5 m.</li><li>Je cherche la planche de 0,5 m. Le pont est bon !</li></ol>`,
        centieme: `<p>Les planches n’ont pas toutes le même nombre de chiffres. Ajoute un 0 pour comparer : <b>0,4 m = 0,40 m</b>, c’est 40 cm.</p><p>Exemple : un ravin de <b>0,75 m</b>.</p>${D(75, [['0,4 m', 40], ['0,35 m', 35]])}<ol><li>0,4 m, c’est 40 cm.</li><li>Il manque 75 − 40 = 35 cm.</li><li>35 cm, c’est la planche de 0,35 m.</li></ol>`,
        fraction: `<p>Transforme les fractions en centimètres : ${frac(1, 2)} m = 50 cm, ${frac(1, 4)} m = 25 cm, ${frac(3, 4)} m = 75 cm.</p><p>Exemple : un ravin de <b>1,1 m</b>.</p>${D(110, [['1/2 m', 50], ['0,35 m', 35], ['1/4 m', 25]])}<ol><li>Le ravin fait 110 cm.</li><li>50 + 35 + 25 = 110.</li></ol>`,
        cm: `<p>Le ravin est en centimètres, les planches en mètres. <b>1 m = 100 cm.</b> Et 3 × 0,2 m, ce sont 3 morceaux de 0,2 m : 0,6 m.</p><p>Exemple : un ravin de <b>110 cm</b>.</p>${D(110, [['3 × 0,2 m', 60], ['0,5 m', 50]])}<ol><li>3 × 0,2 m = 0,6 m = 60 cm.</li><li>Il manque 50 cm : la planche de 0,5 m.</li></ol>` }[t];
    },
    autre(q, k) {
      if (k % 2) return `<b>Compte tout en centimètres.</b> Le ravin mesure <b>${fr(q.L)} cm</b>. Voici tes planches :<ul class="cm">${q.p.map(p => `<li>${p[0]} = <b>${fr(p[1])} cm</b></li>`).join('')}</ul><p>Prends une planche, puis calcule ce qui manque pour arriver à ${fr(q.L)}.</p>`;
      const g = q.sol.map(i => q.p[i]).sort((a, b) => b[1] - a[1])[0], r = q.L - g[1]; return `<b>On commence ensemble.</b> Prends la planche de <b>${g[0]}</b>, soit ${fr(g[1])} cm.${BANDES(q.L, [[g[0].replace(/<[^>]+>/g, ' ').trim().replace(/^(\d)\s+(\d)/, '$1/$2'), g[1]], ['?', r, true]])}<p>${fr(q.L)} − ${fr(g[1])} = ${fr(r)}. Il manque <b>${fr(r)} cm</b>, avec ${q.sol.length === 2 ? 'une planche' : `${q.sol.length - 1} planches`}.</p>`;
    }
  },
  /* ---- Frise et population ---- */
  frise: {
    lecon: () => `<h2>Ranger dans le temps</h2><p>À gauche, le plus ancien. À droite, le plus récent. Au milieu, la naissance de Jésus-Christ sert de départ pour compter : avant elle, on écrit « av. J.-C. ».</p><svg class="aide" viewBox="0 0 600 150" role="img" aria-label="Frise : 3000 avant J.-C., 500 avant J.-C., le point de départ, puis 500 et 2000"><path d="M20 70H570" stroke="${ENCRE}" stroke-width="5"/><path d="M588 70l-20-11v22z" fill="${ENCRE}"/>${[[50, '3000', 'av. J.-C.'], [280, '500', 'av. J.-C.'], [330, '', ''], [380, '500', ''], [530, '2000', '']].map(([x, t, u]) => `<path d="M${x} ${t ? 58 : 34}V${t ? 82 : 92}" stroke="${t ? ENCRE : '#e0233f'}" stroke-width="5"/><text x="${x}" y="106" text-anchor="middle" font-size="20" font-weight="600" fill="${ENCRE}">${t}</text><text x="${x}" y="128" text-anchor="middle" font-size="16" fill="${ENCRE}">${u}</text>`).join('')}<text x="330" y="24" text-anchor="middle" font-size="17" font-weight="600" fill="#a3122c">Jésus-Christ</text></svg><ol><li><b>Avant J.-C., on compte à l’envers</b> : 3000 av. J.-C. est plus ancien que 500 av. J.-C.</li><li>Après, c’est l’ordre habituel : 500 vient avant 2000.</li><li>Lis les cartes déjà posées, puis touche le <b>+</b> entre les deux bonnes.</li></ol>`,
    compare: (c, q) => c[1] > q[1] ? `plus récent que « ${q[0]} », donc à droite` : `plus ancien que « ${q[0]} », donc à gauche`
  },
  rangs: {
    lecon: () => `<h2>Comparer des populations</h2><p>On range du moins peuplé au plus peuplé.</p><svg class="aide" viewBox="0 0 600 150" role="img" aria-label="1 milliard est égal à 1 000 millions"><rect x="20" y="20" width="56" height="34" fill="#e0233f" stroke="${ENCRE}" stroke-width="3"/><text x="90" y="44" font-size="20" font-weight="600" fill="${ENCRE}">100 millions</text><rect x="20" y="76" width="560" height="34" fill="#2a5bd7" stroke="${ENCRE}" stroke-width="3"/><text x="300" y="100" text-anchor="middle" font-size="20" font-weight="600" fill="#fff">1 milliard = 1 000 millions</text></svg><ol><li><b>1 milliard, c’est 1 000 millions.</b></li><li>Un pays très grand peut être presque vide, s’il y fait très froid ou très sec.</li><li>Lis les cartes déjà posées, puis touche le <b>+</b> entre les deux bonnes.</li></ol>`,
    compare: (c, q) => c[1] > q[1] ? `plus peuplé que « ${q[0]} », donc à droite` : `moins peuplé que « ${q[0]} », donc à gauche`
  },
  /* ---- Labo ---- */
  labo: {
    fiche: {
      flotte: `<b>Flotte ou coule ?</b> Compare toujours <b>le même volume</b>. 100 cm³ d’eau pèsent 100 g. Si 100 cm³ de l’objet pèsent moins, il flotte. S’ils pèsent plus, il coule.`,
      couches: `<b>Deux liquides dans un verre.</b> Le moins dense va au-dessus, le plus dense va au fond. Pour savoir, compare la masse de 100 mL de chacun.`,
      circuit: `<b>La lampe s’allume-t-elle ?</b> Le courant doit faire toute la boucle. L’objet doit donc laisser passer le courant : les métaux le font, le plastique, le verre et le bois sec ne le font pas.`,
      aimant: `<b>Attiré ou pas ?</b> Un aimant attire le fer et l’acier, qui contient du fer. Attention : l’aluminium, le cuivre et l’or sont des métaux, mais il ne les attire pas.`,
      sel: `<b>Tout se dissout-il ?</b> 100 mL d’eau peuvent dissoudre 36 g de sel au maximum. Au-delà, le sel reste au fond : l’eau est saturée. Avec 200 mL, le maximum double : 72 g.`
    },
    dessin: {
      flotte: () => BAL([['bois : 50 g', 50, '#e2ab6c'], ['eau : 100 g', 100, '#49b6e6'], ['fer : 790 g', 300, '#8d96b5']], 'Le même volume, 100 cm³ : le bois flotte, le fer coule'), couches: () => BAL([['huile : 92 g', 92, '#ffd21f'], ['eau : 100 g', 100, '#49b6e6'], ['miel : 140 g', 140, '#d98a1c']], 'Pour 100 mL : l’huile va en haut, le miel au fond'),
      sel: () => BAL([['100 mL : 36 g', 90, '#fff'], ['200 mL : 72 g', 180, '#fff'], ['300 mL : 108 g', 270, '#fff']], 'Sel que l’eau peut dissoudre, au maximum'), circuit: () => BAL([['métaux, graphite', 260, '#ffd21f'], ['plastique, verre', 60, '#8d96b5']], 'Laisse passer le courant ?'), aimant: () => BAL([['fer, acier', 260, '#e0233f'], ['autres métaux', 20, '#8d96b5'], ['plastique, bois', 20, '#8d96b5']], 'Attiré par l’aimant ?')
    },
    lecon(t, debut) { return `<h2>${debut ? 'Bienvenue au labo' : 'Nouvelle expérience'}</h2>${debut ? '<ol><li><b>Prédis</b> ce qui va se passer.</li><li><b>Observe</b> l’expérience.</li><li><b>Explique</b> le résultat. Le point est à toi si les deux sont justes.</li></ol>' : ''}<p>${this.fiche[t]}</p>${this.dessin[t]()}`; },
    autre(q, k) { return k % 2 ? `${this.fiche[q.type]}${this.dessin[q.type]()}` : `<b>On la fait ensemble.</b><p>${q.exp}</p>`; }
  },
  /* ---- Décodeur ---- */
  verbes: {
    temps: { pr: 'Le <b>présent</b> : ça se passe maintenant. Verbes en er : e, es, e, ons, ez, ent.', im: 'L’<b>imparfait</b> : avant, ça durait ou ça se répétait. Les fins sont les mêmes pour tous les verbes : ais, ais, ait, ions, iez, aient.', fu: 'Le <b>futur</b> : ça va arriver. On garde souvent le verbe entier (chanter), puis ai, as, a, ons, ez, ont. À retenir : ser, aur, ir, fer, verr, viendr.', ps: 'Le <b>passé simple</b> : une action soudaine dans un récit. Il chant<b>a</b>, il fin<b>it</b>, il f<b>ut</b>, il v<b>int</b>. Au pluriel : chant<b>èrent</b>, fin<b>irent</b>, f<b>urent</b>, v<b>inrent</b>.', pc: 'Le <b>passé composé</b> : deux mots. D’abord être ou avoir au présent, puis le participe. Avec <b>être</b>, on accorde : elles sont all<b>ées</b>. Avec <b>avoir</b>, ici, on n’accorde pas : elles ont chant<b>é</b>.' },
    lecon(q, debut) { const x = { pr: ['Ils', 'chant', 'ent'], im: ['Nous', 'chant', 'ions'], fu: ['Tu', 'chanter', 'as'], ps: ['Ils', 'chant', 'èrent'], pc: ['Elles', 'sont ', 'parties'] }[q.t]; return `<h2>${debut ? 'Un verbe en deux morceaux' : 'Un autre temps'}</h2>${debut ? '<p>Un verbe conjugué a un <b>début</b>, qui dit de quel verbe on parle, et une <b>fin</b>, qui dit qui fait l’action et quand.</p>' : ''}<p class="zoom">${x[0]} <span class="fa">${x[1]}</span>${x[1].endsWith(' ') ? ' ' : ''}<span class="fz">${x[2]}</span></p><p>${this.temps[q.t]}</p>`; },
    table(q) { if (q.t === 'pc') { const e = V[q.v].e; return `<table class="fins"><tr>${(e ? [['il', 'est', ''], ['elle', 'est', 'e'], ['ils', 'sont', 's'], ['elles', 'sont', 'es']] : [['il, elle', 'a', ''], ['ils, elles', 'ont', '']]).map(([s, a, f]) => `<td class="${s.split(', ').includes(q.suj) ? 'ici' : ''}">${s}<br><b>${a} ${V[q.v].pp}${f}</b></td>`).join('')}</tr></table>`; } const [n, F] = FINS[q.regle]; return `<p>${n} :</p><table class="fins"><tr>${F.map((f, i) => `<td class="${i === q.p ? 'ici' : ''}">${S6[i]}<br><b>…${f}</b></td>`).join('')}</tr></table>`; },
    dit(q) { if (q.t === 'pc') return V[q.v].e ? `« ${q.v[0].toUpperCase() + q.v.slice(1)} » se conjugue avec être : on accorde avec « ${q.suj} ».` : `« ${q.v[0].toUpperCase() + q.v.slice(1)} » se conjugue avec avoir : le participe ne s’accorde pas avec « ${q.suj} ».`; return `Avec « ${q.suj} », la fin est « ${q.b} ». Le début est « ${q.a} ».`; },
    autre(q, k) { return k % 2 ? `<b>Regarde la bonne ligne.</b>${this.table({ ...q, p: q.p })}<p>${this.temps[q.t]}</p>` : `<b>On la fait ensemble.</b><p>${this.dit(q)}</p>`; }
  },
  /* ---- Message piraté ---- */
  pirate: {
    types: M => [...new Set(M.filter(w => w.faute).map(w => w.s.split('.')[1]))],
    truc: n => `<li><b>${TRUC[n][0]}.</b> ${TRUC[n][1]}<br><span class="ex">${TRUC[n][2]}</span></li>`,
    lecon(N, debut) { return `<h2>${debut ? 'Comment repérer une erreur' : 'De nouveaux pièges'}</h2>${debut ? '<p>Lis tout le message. Quand un mot est mal écrit, touche-le : il se répare. Ne touche pas un mot bien écrit, car 3 fausses alertes coupent la radio.</p>' : ''}<p>Dans ce message, le pirate utilise :</p><ul>${N.map(this.truc).join('')}</ul>`; },
    autre(M, trouve, k) {
      const R = M.map((w, i) => i).filter(i => M[i].faute && !trouve.includes(i)); if (!R.length) return '<b>Tu as tout trouvé.</b> Envoie le message !';
      const i = R[0], n = M[i].s.split('.')[1]; if (k % 2) return `<b>Cherche ce piège-là :</b><ul>${this.truc(n)}</ul>`;
      const a = Math.max(0, i - 2), b = Math.min(M.length, i + 3); return `<b>Regarde seulement ce morceau :</b><p class="zoom">« ${M.slice(a, b).map(w => w.t + (w.fin || '')).join(' ')} »</p><p>Un mot est mal écrit dedans. ${TRUC[n][1]}</p>`;
    }
  }
};
/* ---- The newsroom : mêmes aides, autres pièges, en anglais ---- */
AIDE.redac = { ...AIDE.pirate,
  truc: n => `<li><b>${TRUC_EN[n][0]}.</b> ${TRUC_EN[n][1]}<br><span class="ex">${TRUC_EN[n][2]}</span></li>`,
  lecon(N, debut) { return `<h2>${debut ? 'Welcome to the newsroom' : 'New traps'}</h2>${debut ? '<p>The paper is printed in five minutes, and the articles are full of mistakes. Read the whole article. When a word is wrong, tap it and it is corrected. Do not tap a correct word: after 3 false alarms, the printer stops.</p>' : ''}<p>In this article, look out for:</p><ul>${N.map(this.truc).join('')}</ul>`; },
  autre(M, trouve, k) {
    const R = M.map((w, i) => i).filter(i => M[i].faute && !trouve.includes(i)); if (!R.length) return '<b>You found them all.</b> Print it!';
    const i = R[0], n = M[i].s.split('.')[1]; if (k % 2) return `<b>Look for this trap:</b><ul>${this.truc(n)}</ul>`;
    const a = Math.max(0, i - 2), b = Math.min(M.length, i + 3); return `<b>Look at this part only:</b><p class="zoom">“${M.slice(a, b).map(w => w.t + (w.fin || '')).join(' ')}”</p><p>One word is wrong here. ${TRUC_EN[n][1]}</p>`;
  } };
