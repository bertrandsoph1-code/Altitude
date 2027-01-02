'use strict';
/* Réglages CM1 des mini-jeux : chargé après jeux.js et aide-jeux.js, avant moteur.js. */
{
  const tir0 = enigmeTir, verbe0 = enigmeVerbe;
  enigmeTir = (d, f, h) => tir0(Math.min(d, 3), f, h); // dixièmes, puis centièmes ; pas de calcul de 6e
  enigmeVerbe = (d, t, h) => { const q = verbe0(d, t === 'ps' ? h.parmi(['pr', 'im', 'fu']) : t, h); if (q.t === 'fu') q.s = 'francais.futur'; return q; }; // pas de passé simple en CM1
  /* Pont : 1 et 2 = nombres entiers, 3 = dixièmes, 4 = centièmes. Longueurs en centièmes de mètre. */
  enigmePont = (d, h) => {
    const k = d < 3 ? 2 + (d === 2 ? 1 : 0) : h.n(2, 3), n = d === 1 ? 4 : 5, u = d < 3 ? 100 : d === 3 ? 10 : 5, val = () => (d === 1 ? h.n(12, 89) : d === 2 ? h.n(35, 480) : d === 3 ? h.n(3, 48) : h.n(5, 78)) * u;
    for (;;) {
      const v = []; while (v.length < k) { const x = val(); if (!v.includes(x)) v.push(x); }
      const L = v.reduce((a, b) => a + b, 0), W = v.slice(), e = d === 2 ? [10, -10, 100, -100, 1] : d === 1 ? [10, -10, 1, -1] : [1, -1, 10, -10, 2];
      for (let i = 0; W.length < n && i < 200; i++) { const x = h.parmi(v) + h.parmi(e) * u; if (x >= 3 * u && x !== L && !W.includes(x)) W.push(x); }
      if (W.length < n || (d === 4 && !v.some(x => x % 10))) continue;
      const o = h.melange(W.map((x, i) => [fr(x / 100) + ' m', x, i < k]));
      return { s: d < 3 ? 'maths.mental' : 'maths.calcul', d, L, t: `${fr(L / 100)} m`, p: o, sol: o.map((x, i) => x[2] ? i : -1).filter(i => i >= 0) };
    }
  };
  const P = AIDE.pont, lecon0 = P.lecon, autre0 = P.autre;
  P.type = q => q.d < 3 ? 'entier' : q.d === 3 ? 'dixieme' : 'centieme'; P.titre.entier = 'Construire un pont';
  P.lecon = function (q) { return this.type(q) !== 'entier' ? lecon0.call(this, q) : `<h2>Construire un pont</h2><p>Choisis les planches qui, mises bout à bout, font <b>exactement</b> la largeur du ravin. Tu n’as pas besoin de toutes les planches.</p><p>Exemple : un ravin de <b>73 m</b>.</p>${BANDES(7300, [['48 m', 4800], ['25 m', 2500]]).replace('Ton pont :', 'Le pont :')}<ol><li>Je prends une planche : 48 m.</li><li>Il manque 73 − 48 = 25 m.</li><li>Je cherche la planche de 25 m. Le pont est bon !</li></ol><p><b>Astuce :</b> regarde d’abord le chiffre des unités. 8 + 5 finit par 3, comme 73.</p>`; };
  P.autre = function (q, k) {
    if (this.type(q) !== 'entier') return autre0.call(this, q, k);
    if (k % 2) { const r = q.L / 100 % 10; return `<b>Regarde seulement les unités.</b><p>Le ravin mesure <b>${q.t}</b> : il finit par ${r}. Cherche des planches dont les unités, ajoutées, finissent aussi par <b>${r}</b>.</p><ul class="cm">${q.p.map(p => `<li>${p[0]} finit par <b>${p[1] / 100 % 10}</b></li>`).join('')}</ul>`; }
    const g = q.sol.map(i => q.p[i]).sort((a, b) => b[1] - a[1])[0], r = q.L - g[1]; return `<b>On commence ensemble.</b> Prends la planche de <b>${g[0]}</b>.${BANDES(q.L, [[g[0], g[1]], ['?', r, true]])}<p>${fr(q.L / 100)} − ${fr(g[1] / 100)} = ${fr(r / 100)}. Il manque <b>${fr(r / 100)} m</b>, avec ${q.sol.length === 2 ? 'une planche' : `${q.sol.length - 1} planches`}.</p>`;
  };
  TRUC.futur = ['Le futur', 'Ça va arriver : tu r<b>as</b>, il r<b>a</b>, nous r<b>ons</b>, ils r<b>ont</b>. Le verbe entier est souvent dedans.', 'Demain, ils <s>jourons</s> <b>joueront</b>. Jouer + ont.'];
  AIDE.frise.lecon = () => `<h2>Ranger dans le temps</h2><p>À gauche, le plus ancien. À droite, le plus récent.</p><svg class="aide" viewBox="0 0 600 130" role="img" aria-label="Frise : le Moyen Âge de 476 à 1492, puis les Temps modernes jusqu’à 1789"><path d="M20 40H330v34H20z" fill="#2a5bd7" stroke="${ENCRE}" stroke-width="4"/><path d="M330 40H470v34H330z" fill="#e0233f" stroke="${ENCRE}" stroke-width="4"/><path d="M470 40H580v34H470z" fill="#ffd21f" stroke="${ENCRE}" stroke-width="4"/><g font-size="18" font-weight="600" text-anchor="middle"><g fill="#fff"><text x="175" y="63">Moyen Âge</text><text x="400" y="63">rois</text></g><g fill="${ENCRE}"><text x="525" y="63">ensuite</text><text x="40" y="104">476</text><text x="330" y="104">1492</text><text x="470" y="104">1789</text></g></g></svg><ol><li>Le plus <b>petit</b> nombre est le plus <b>ancien</b> : 1492 vient avant 1789.</li><li>Pour la même année, regarde le mois et le jour.</li><li>Lis les cartes déjà posées, puis touche le <b>+</b> entre les deux bonnes.</li></ol>`;
  AIDE.rangs.lecon = () => `<h2>Comparer des vitesses</h2><p><b>5 km/h</b> veut dire : 5 kilomètres en une heure. On range du plus lent au plus rapide.</p>${BAL([['à pied : 5', 5, '#19c58a'], ['à vélo : 15', 15, '#2a5bd7'], ['en ville : 50', 50, '#e0233f']], 'Kilomètres parcourus en une heure')}<ol><li>Imagine une course : qui arrive en premier ?</li><li>Gros ne veut pas dire rapide : pense aux bateaux.</li><li>Lis les cartes déjà posées, puis touche le <b>+</b> entre les deux bonnes.</li></ol>`;
  AIDE.rangs.compare = (c, q) => c[1] > q[1] ? `plus rapide que « ${q[0]} », donc à droite` : `plus lent que « ${q[0]} », donc à gauche`;
  MINI.rangs.nom = 'La grande course'; MINI.rangs.txt = 'Range du plus lent au plus rapide.';
  MINI.coffre = { nom: 'Le coffre à 3 cadrans', mat: 'maths', verbe: 'Calcule', txt: 'Trois calculs de tête, trois nombres. Relis, puis ouvre !' };
  const L = AIDE.labo;
  L.fiche = {
    melange: '<b>Une ou plusieurs parties ?</b> Ce qui se <b>dissout</b>, comme le sel ou le sucre, ne se voit plus : mélange <b>homogène</b>. Ce qui ne se dissout pas reste visible : mélange <b>hétérogène</b>.',
    ombre: '<b>La taille de l’ombre.</b> La lumière part de la lampe et s’écarte, comme un cône. Plus l’objet est près de la lampe, ou loin du mur, plus son ombre est grande.',
    balance: '<b>Quel côté descend ?</b> Le plus lourd. Mets d’abord tout en grammes : 1 kg = 1\u202f000 g, donc 2 kg 50 g = 2\u202f050 g.',
    filtre: '<b>Que retient un filtre ?</b> Les grains trop gros pour ses trous, comme le sable. Le sel ou le sucre dissous passent avec l’eau.'
  };
  L.dessin = { melange: () => BAL([['se dissout : sel, sucre', 250, '#49b6e6'], ['reste visible : sable', 120, '#c98a4b']], 'Dans l’eau'), ombre: () => `<svg class="aide" viewBox="0 0 600 300" role="img" aria-label="Une lampe, un objet et son ombre">${SCENE_L.ombre({ mur: false, plus: 1 }, 0)}</svg>`, balance: () => BAL([['2 kg 50 g = 2\u202f050 g', 205, '#ffd21f'], ['2\u202f500 g', 250, '#e0233f']], 'En grammes, on compare facilement'), filtre: () => `<svg class="aide" viewBox="0 0 600 300" role="img" aria-label="Le sable reste dans le filtre">${SCENE_L.filtre({ n: 'sable' }, 1)}</svg>` };
  AIDE.redac.lecon = function (N, debut) { return `<h2>${debut ? 'La rédaction du journal' : 'Nouveaux pièges'}</h2>${debut ? '<p>Le journal part à l’impression, mais les articles sont pleins d’erreurs.</p><ol><li><b>Lis tout l’article</b> une fois, sans rien toucher.</li><li><b>Relis phrase par phrase.</b> Cherche le sujet, puis regarde son verbe.</li><li>Touche chaque mot faux : il se corrige. Après 3 fausses alertes, l’imprimante se bloque.</li></ol>' : ''}<p>Dans cet article, surveille :</p><ul>${N.map(this.truc).join('')}</ul>`; };
  AIDE.redac.autre = function (M, trouve, k) {
    const R = M.map((w, i) => i).filter(i => M[i].faute && !trouve.includes(i)); if (!R.length) return '<b>Tu as tout trouvé.</b> Imprime !';
    const i = R[0], n = M[i].s.split('.')[1]; if (k % 2) return `<b>Cherche ce piège :</b><ul>${this.truc(n)}</ul>`;
    const a = Math.max(0, i - 2), b = Math.min(M.length, i + 3); return `<b>Regarde seulement ce morceau :</b><p class="zoom" lang="en">“${M.slice(a, b).map(w => w.t + (w.fin || '')).join(' ')}”</p><p>Un mot est faux dedans. ${TRUC_EN[n][1]}</p>`;
  };
  AIDE.coffre = {
    lecon: () => `<h2>Le coffre à 3 cadrans</h2><ol><li>Fais les <b>trois calculs de tête</b>. Prends ton temps, il n’y a pas de chrono.</li><li><b>Relis</b> tes trois nombres.</li><li>Ouvre. S’il y a une erreur, le coffre te dit combien, mais pas laquelle ! Tu as un deuxième essai.</li></ol><p><b>Astuce :</b> + 39, c’est + 40 puis − 1. Et × 5, c’est × 10 puis la moitié.</p>`,
    autre(q, k) { const c = q.L[(k - 1) % 3]; return `<b>Pour ${c.q.replace(/ = \?.*/, '')} :</b><p>${c.aide}</p>`; }
  };
}
const COFFRE_AIDE = { 1: ['Récite la table, ou pars d’un résultat que tu connais.', 'Va d’abord jusqu’à la dizaine suivante, puis jusqu’à 100.', 'Récite la table du nombre que tu connais, jusqu’à tomber sur le résultat.', 'Une division se cherche dans une table : combien de fois ?', 'Va jusqu’à la dizaine suivante, puis ajoute ce qui reste.'], 2: ['Passe par le nombre rond d’à côté : 20, 30 ou 40. Puis corrige de 1.', '× 4 : double 2 fois. × 8 : double 3 fois. × 5 : fois 10, puis la moitié.', 'Découpe : d’abord les dizaines, puis les unités, et ajoute.'], 3: ['× 11 : fois 10, plus une fois. × 9 : fois 10, moins une fois. × 101 : fois 100, plus une fois.', 'Commence toujours par la parenthèse.', 'Change l’ordre : cherche les deux nombres qui font 100 ou 1\u202f000.', 'Remonte le calcul à l’envers : divise d’abord, puis enlève.'], 4: [null, 'Le même nombre revient 2 fois : compte d’abord combien de fois tu le prends en tout.', 'Remonte le calcul à l’envers : enlève d’abord, puis divise.'] };
function enigmeCoffre(d, h) {
  const G = MATHS.find(s => s.id === 'mental').q, S = (d === 4 ? [3, 4] : [d]).flatMap(n => G[n].map((g, i) => [g, COFFRE_AIDE[n][i]])).filter(x => x[1]), L = [], o = h.melange(S);
  for (let i = 0; L.length < 3 && i < 60; i++) { const [g, aide] = o[i % o.length], x = g(h); if (!L.some(y => y.q === x.q)) L.push({ q: x.q.replace('Défi CM2 : ', '').replace(' Quel est le nombre qui manque ?', ''), rep: x.rep, exp: x.exp, aide }); }
  return { s: 'maths.mental', d, L, t: L.map(x => x.q).join() };
}
/* L'histoire, avec des consignes d'écriture de CM1 */
['Raconte en 3 à 5 phrases qui a glissé ce papier, et pourquoi.', 'Décris la salle de l’observatoire à l’imparfait, en 3 à 5 phrases.', 'Imagine ce que C. V. a réussi. Écris 3 à 5 phrases au passé composé.', 'Écris le dialogue entre Pandy et le chat. Attention aux tirets et aux guillemets.', 'Raconte ce que fera l’équipe demain. Utilise le futur.', 'Écris la réponse de l’équipe à Céleste, avec une question et une phrase exclamative.'].forEach((t, i) => { HISTOIRE[i].ecris = t; });
HISTOIRE[2].cases[1] = ['papier', ['maude'], [['Maude', '« J’avais réussi » : elle parle de quelque chose de déjà fini. Elle avait donc trouvé son secret avant d’écrire.']]];
HISTOIRE[3].cases[2][2][1][1] = 'Un chat ? J’espère qu’il aime le bambou. Je demande à voir.';
