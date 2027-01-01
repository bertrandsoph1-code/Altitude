/* Devoirs : tout ce qui touche au texte, sans affichage. Découpage pour dicter, comparaison mot à mot, explications.
   Aucune intelligence artificielle : des règles fixes. Quand la règle n'est pas sûre, l'explication reste une question. */
const DVL = (() => {
  const NUL = /[\u0300-\u036f]/g, nu = s => s.toLowerCase().normalize('NFD').replace(NUL, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae');
  const uni = s => s.replace(/[’ʼ`´]/g, '\'').replace(/[“”«»„]/g, '"').replace(/\.{3}/g, '…').replace(/[—−]/g, '–').normalize('NFC');
  const bas = s => uni(s).toLowerCase(), MOT = /[\p{L}\p{N}]/u;
  const DET = ['le', 'la', 'les', 'l\'', 'un', 'une', 'des', 'du', 'de', 'd\'', 'mon', 'ma', 'mes', 'ton', 'ta', 'tes', 'son', 'sa', 'ses', 'ce', 'cet', 'cette', 'ces', 'nos', 'vos', 'notre', 'votre', 'leur', 'leurs', 'au', 'aux', 'à', 'en', 'dans', 'sur', 'sous', 'avec', 'pour', 'par', 'sans', 'chaque', 'quelques', 'plusieurs', 'très', 'trop', 'si', 'plus', 'je', 'tu', 'il', 'elle', 'on', 'nous', 'vous', 'ils', 'elles', 'qui', 'que', 'ne', 'se', 'me', 'te', 'et', 'ou', 'mais', 'a', 'ont', 'est', 'sont', 'deux', 'trois', 'quatre', 'cinq', 'six', 'dix', 'petit', 'petite', 'petits', 'grand', 'grande', 'grands', 'vieux', 'vieille', 'jeune'];
  const LIEN = ['et', 'ou', 'mais', 'qui', 'que', 'dans', 'sur', 'sous', 'avec', 'pour', 'par', 'quand', 'car', 'sans', 'derrière', 'devant', 'vers', 'chez', 'lorsque', 'puis', 'comme', 'pendant', 'après', 'avant', 'près', 'à', 'au', 'aux'];
  const PLUR = ['les', 'des', 'mes', 'tes', 'ses', 'ces', 'nos', 'vos', 'leurs', 'aux', 'quelques', 'plusieurs', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'vingt', 'cent', 'certains', 'certaines'];
  const INV = ['toujours', 'jamais', 'aujourd\'hui', 'demain', 'hier', 'longtemps', 'beaucoup', 'maintenant', 'pendant', 'quand', 'alors', 'ensuite', 'enfin', 'soudain', 'après', 'avant', 'puis', 'pourtant', 'cependant', 'très', 'trop', 'assez', 'dehors', 'dedans', 'derrière', 'devant', 'parmi', 'malgré', 'ailleurs', 'autrefois', 'parfois', 'souvent', 'bientôt', 'plusieurs', 'chez', 'vers', 'mieux', 'moins', 'autour', 'personne', 'mais', 'car', 'donc', 'ni', 'ainsi', 'encore', 'déjà', 'presque', 'lorsque', 'puisque', 'parce', 'voici', 'voilà', 'loin', 'près', 'dessus', 'dessous', 'ensemble'];
  const H = {
    a: 'On peut dire « avait » : c’est le verbe avoir, donc « a » sans accent.', 'à': 'On ne peut pas dire « avait » : c’est « à » avec un accent.', as: 'Avec « tu », le verbe avoir s’écrit « as ».',
    est: 'On peut dire « était » : c’est le verbe être, donc « est ».', et: 'On peut dire « et puis » : c’est « et ».', es: 'Avec « tu », le verbe être s’écrit « es ».', ai: 'Avec « j’ », le verbe avoir s’écrit « ai ».',
    son: 'On peut dire « mon » : c’est « son ».', sont: 'On peut dire « étaient » : c’est le verbe être, donc « sont ».', on: 'On peut dire « il » : c’est « on ».', ont: 'On peut dire « avaient » : c’est le verbe avoir, donc « ont ».',
    ou: 'On peut dire « ou bien » : c’est « ou » sans accent.', 'où': 'On parle d’un lieu ou d’un moment : c’est « où » avec un accent.', ce: 'On montre quelque chose, ou on peut dire « cela » : c’est « ce ».', se: 'Il est devant un verbe, et on peut dire « me » avec « je » : c’est « se ».',
    ces: 'On montre : « ces choses-là ». C’est « ces ».', ses: 'On peut dire « les siens » ou « les siennes » : c’est « ses ».', 'c\'': 'On peut dire « cela » : c’est « c’ ».', 's\'': 'On peut dire « me » ou « m’ » avec « je », ou c’est « si » devant « il » : c’est « s’ ».',
    la: 'Il est devant un nom ou un verbe, sans idée de lieu : « la » sans accent.', 'là': 'On parle d’un lieu ou d’un moment : « là » avec un accent.', peu: 'C’est le contraire de « beaucoup » : « peu ».', peut: 'On peut dire « pouvait » : c’est le verbe pouvoir, donc « peut ».', peux: 'Avec « je » ou « tu », le verbe pouvoir s’écrit « peux ».',
    leur: 'Devant un verbe, « leur » ne prend jamais de s. Devant un nom au singulier non plus.', leurs: 'Il est devant un nom au pluriel : « leurs » prend un s.', mais: 'On peut dire « pourtant » : c’est « mais ».', mes: 'Ce sont les miens ou les miennes : « mes ».', dans: 'On parle d’un endroit ou d’un moment : « dans ».', sans: 'C’est le contraire de « avec » : « sans ».', cent: 'C’est le nombre 100 : « cent ».',
    quand: 'On parle d’un moment : « quand », avec un d.', quant: 'Dans « quant à », il y a un t.', 'près': 'C’est le contraire de « loin » : « près ».', 'prêt': 'On peut dire « prête » au féminin : c’est « prêt ».', tout: 'Ici, « tout » est au singulier ou ne change pas.', tous: 'Ici, « tous » est au masculin pluriel.', toute: 'Ici, « toute » est au féminin singulier.', toutes: 'Ici, « toutes » est au féminin pluriel.', si: 'C’est une condition, ou « tellement » : « si ».', ni: 'C’est la négation « ni… ni » : « ni ».'
  };
  const FAM = [['a', 'à', 'as', 'ah'], ['est', 'et', 'es', 'ai'], ['son', 'sont'], ['on', 'ont'], ['ou', 'où'], ['ce', 'se'], ['ces', 'ses', 'c\'est', 's\'est', 'sait', 'sais'], ['c\'', 's\''], ['la', 'là', 'l\'a', 'l\'as'], ['peu', 'peut', 'peux'], ['leur', 'leurs'], ['mais', 'mes', 'met', 'mets', 'm\'est'], ['dans', 'd\'en'], ['sans', 'cent', 's\'en', 'sent'], ['quand', 'quant', 'qu\'en'], ['près', 'prêt'], ['tout', 'tous', 'toute', 'toutes'], ['si', 's\'y', 'ci'], ['ni', 'n\'y']];
  const jumeaux = (x, y) => FAM.some(f => f.includes(x) && f.includes(y));

  function tokens(s) { // mots (apostrophe avec le mot élidé, trait d'union dedans) et signes, avec leur place
    const L = [], R = /aujourd['’]hui|[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*['’]?|\.{3}|[^\s\p{L}\p{N}]/giu; let m;
    while (m = R.exec(s)) L.push({ t: m[0], n: uni(m[0]), b: bas(m[0]), s: m.index, f: m.index + m[0].length, mot: MOT.test(m[0]) });
    return L;
  }
  const mots = s => tokens(s).filter(x => x.mot).length;
  /* Retours à la ligne de la feuille : gardés seulement entre paragraphes et devant un tiret de dialogue. */
  const GARDE = ['au', 'par', 'là', 'ci', 'peut', 'quelque', 'quelques', 'celui', 'celle', 'ceux', 'celles', 'grand', 'après', 'avant', 'demi', 'arc', 'moi', 'toi', 'lui', 'elle', 'eux', 'nous', 'vous', 'dit', 'est', 'a', 't', 'rendez', 'quatre', 'vingt', 'vis', 'porte', 'chef', 'sous', 'belle', 'beau', 'petit', 'petite'];
  const coule = t => t.replace(/\r/g, '').replace(/[ \t]+/g, ' ').replace(/(\p{L}+)-\n(?=\p{Ll})/gu, (x, a) => GARDE.includes(a.toLowerCase()) ? a + '-' : a).replace(/ *\n */g, '\n').replace(/([^.!?…»:\n])\n\n+(?=\p{Ll})/gu, '$1 ').replace(/\n(?![\n–—-])(?<!\n\n)/g, (x, i, s) => s[i - 1] === '\n' ? x : ' ').replace(/\n{2,}/g, '\n').trim();

  /* ---------- Dicter : phrases, puis petits groupes de mots qui se tiennent ---------- */
  const DIT = { ',': 'virgule', ';': 'point-virgule', ':': 'deux points', '.': 'point', '!': 'point d’exclamation', '?': 'point d’interrogation', '…': 'points de suspension', '«': 'ouvrez les guillemets', '»': 'fermez les guillemets', '(': 'ouvrez la parenthèse', ')': 'fermez la parenthèse', '–': 'tiret', '—': 'tiret', '-': 'tiret', '"': 'guillemets', '“': 'ouvrez les guillemets', '”': 'fermez les guillemets' };
  const sansP = w => w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}'’]+$/gu, ''), tete = w => bas(sansP(w)).split(/(?<=')/)[0];
  function phrases(texte) {
    const P = [], t = coule(texte).replace(/\b(M|Mme|Mlle|MM|Dr|St|Ste)\./g, '$1\u0001').replace(/(\d)\.(\d)/g, '$1\u0002$2').replace(/\.{3}/g, '…');
    t.split('\n').forEach((par, k) => { (par.match(/[^.!?…]+(?:[.!?…]+(?:\s*[»”"])?|$)|[.!?…]+/g) || []).forEach((p, i) => { p = p.trim(); if (!MOT.test(p)) { if (P.length && p) P[P.length - 1].t += ' ' + p; return; } P.push({ t: p.replace(/\u0001/g, '.').replace(/\u0002/g, '.'), ligne: k > 0 && i === 0 }); }); });
    return P;
  }
  function coupe(L) { // liste de mots : au plus 7, en coupant devant un mot de liaison
    if (L.length <= 7) return [L]; let b = -1, v = -99;
    for (let i = 2; i <= L.length - 2; i++) { const lie = LIEN.includes(tete(L[i])), mal = DET.includes(bas(sansP(L[i - 1]))), s = (lie ? 3 : 0) - (mal ? 6 : 0) - Math.abs(i - L.length / 2) * .8; if (s > v) { v = s; b = i; } }
    return [...coupe(L.slice(0, b)), ...coupe(L.slice(b))];
  }
  function groupes(p) {
    const W = p.replace(/\s+([!?;:»])/g, '\u00a0$1').replace(/«\s*/g, '«\u00a0').replace(/^([–—-])\s+/, '$1\u00a0').split(' ').filter(Boolean); let c = [], L = [];
    for (const w of W) { c.push(w); if (/[,;:!?…»)]$/.test(w)) { L.push(c); c = []; } } if (c.length) L.push(c);
    const F = []; for (const g of L) { const d = F[F.length - 1]; if (d && (d.length < 3 || g.length < 2) && d.length + g.length <= 7) d.push(...g); else F.push(g); }
    return F.flatMap(coupe).map(g => g.join(' '));
  }
  const dire = (g, fin) => g.replace(/\.{3}/g, '…').replace(/(\p{L})-(?=\p{L})/gu, '$1\u0003').replace(/\b(M|Mme|Mlle|Dr)\./g, '$1').replace(/(\d)[.,](\d)/g, '$1 virgule $2').replace(/[,;:.!?…«»()“”"–—-]/g, (x, i, s) => x === '.' && fin && i === s.length - 1 ? ', point final.' : `, ${DIT[x]}, `).replace(/\u0003/g, '-').replace(/\bM\b/g, 'Monsieur').replace(/\bMme\b/g, 'Madame').replace(/(, )+/g, ', ').replace(/^[,\s]+/, '').replace(/[,\s]+$/, '').replace(/\s+/g, ' ');
  function partition(texte) { // la dictée prête à lire
    const P = phrases(texte), G = []; P.forEach((p, i) => { const g = groupes(p.t); g.forEach((x, k) => G.push({ x, p: i, lit: x.replace(/[«»"“”()]/g, ' ').replace(/\s+/g, ' ').trim(), dit: (p.ligne && !k ? 'À la ligne. ' : '') + dire(x, i === P.length - 1 && k === g.length - 1) })); });
    return { phrases: P.map(p => p.t), groupes: G };
  }

  /* ---------- Comparer : alignement mot à mot, mots collés ou coupés compris ---------- */
  function dist(a, b) { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; }
  const colle = l => l.map(x => nu(x.n)).join('').replace(/['-]/g, '');
  function cout(m, e) {
    if (m.n === e.n) return 0; if (m.mot !== e.mot) return 9; if (!m.mot) return .8; if (m.b === e.b) return .2; if (nu(m.b) === nu(e.b)) return .3; if (jumeaux(m.b, e.b)) return .5;
    const a = nu(m.b), b = nu(e.b), r = dist(a, b) / Math.max(a.length, b.length); return r > .67 ? 2.1 : .4 + 1.4 * r;
  }
  function compare(modele, essai) {
    const M = tokens(modele), E = tokens(essai), n = M.length, q = E.length, C = [], V = [], ind = x => x.mot ? 1 : .6;
    for (let i = 0; i <= n; i++) { C.push(new Float64Array(q + 1).fill(1e9)); V.push(new Uint8Array(q + 1)); }
    C[0][0] = 0; // 1 remplacer, 2 manque, 3 en trop, 4 deux mots du modèle collés, 5 un mot du modèle coupé en deux
    for (let i = 0; i <= n; i++) for (let j = 0; j <= q; j++) {
      const t = (v, k) => { if (v < C[i][j] - 1e-9) { C[i][j] = v; V[i][j] = k; } };
      if (i && j) t(C[i - 1][j - 1] + cout(M[i - 1], E[j - 1]), 1); if (i) t(C[i - 1][j] + ind(M[i - 1]), 2); if (j) t(C[i][j - 1] + ind(E[j - 1]), 3);
      if (i > 1 && j && M[i - 2].mot && M[i - 1].mot && colle(M.slice(i - 2, i)) === colle([E[j - 1]])) t(C[i - 2][j - 1] + .5, 4);
      for (const k of [2, 3]) if (i && j >= k && M[i - 1].mot && E[j - 1].mot && colle([M[i - 1]]) === colle(E.slice(j - k, j))) t(C[i - 1][j - k] + .5, 3 + k);
    }
    const O = []; let i = n, j = q; while (i || j) { const k = V[i][j], a = k === 3 ? 0 : k === 4 ? 2 : 1, b = k === 2 ? 0 : k > 4 ? k - 3 : 1; O.unshift({ m: M.slice(i - a, i), e: E.slice(j - b, j), i: i - a, j: j - b }); i -= a; j -= b; }
    O.forEach(o => { o.k = genre(o, M); });
    const faux = O.filter(o => o.k), nm = M.filter(x => x.mot).length, mm = new Set(faux.flatMap(o => o.m.filter(x => x.mot)));
    return { ops: O, M, E, faux, total: nm, justes: nm - mm.size, nb: faux.length };
  }
  const FIN = /(?:aient|ait|ais|ent|ées|ée|és|er|ez|é|ai|es|nt|s|x|t|e|d)$/;
  function genre({ m, e }) {
    if (m.length === 1 && e.length === 1 && m[0].n === e[0].n) return ''; if (!m.length) return e[0].mot ? 'trop' : 'ponct'; if (!e.length) return m[0].mot ? 'manque' : 'ponct';
    if (m.length === 2 || e.length > 1) return 'coupe'; const a = m[0], b = e[0]; if (!a.mot) return 'ponct'; if (a.b === b.b) return 'maj'; if (jumeaux(a.b, b.b)) return 'homo';
    if (finale(a.b, b.b)) return 'accord'; if (nu(a.b) === nu(b.b)) return 'accent'; return 'lettre';
  }
  const finale = (a, b) => { const ra = a.replace(FIN, ''), rb = b.replace(FIN, ''); return a.length > 2 && ra.length > 1 && [ra, a].some(x => x === rb || x === b); };
  const NOM = { maj: 'Majuscule', accent: 'Accent', homo: 'Mot qui a un jumeau', accord: 'Fin du mot', lettre: 'Lettres du mot', manque: 'Mot oublié', trop: 'Mot en trop', coupe: 'Mots collés ou séparés', ponct: 'Ponctuation' };
  const INDICE = { maj: 'Regarde la taille de la première lettre.', accent: 'Écoute bien le son : un accent à changer, à ajouter ou à enlever.', homo: 'Ce mot a un jumeau qui se prononce pareil. Essaie de le remplacer par un autre mot.', accord: 'Le son est bon, mais regarde la fin. Avec qui ce mot va-t-il ?', lettre: 'Une ou plusieurs lettres ne vont pas dans ce mot.', manque: 'Il manque un mot ici.', trop: 'Il y a un mot en trop ici.', coupe: 'Un seul mot ou plusieurs ? Pense aussi à l’apostrophe et au trait d’union.', ponct: 'Regarde la ponctuation ici.' };

  /* ---------- Expliquer ---------- */
  const avant = (M, i) => { const L = []; for (let k = i - 1; k >= 0 && L.length < 5; k--) { if (!M[k].mot) break; L.push(M[k]); } return L; };
  function explique(o, M, notes = {}) {
    const m = o.m[0], e = o.e[0], w = m && m.b, n = w && notes[w];
    if (o.k === 'ponct') return !m ? `Ce signe n’était pas dans le texte.` : `Il faut ${DIT[m.t] ? `« ${m.t} » (${DIT[m.t]})` : `« ${m.t} »`}${/[.!?…]/.test(m.t) ? ', à la fin de la phrase' : ''}.`;
    if (o.k === 'maj') return m.n[0] !== m.b[0] ? (!o.i || /[.!?…"–]/.test(M[o.i - 1].n) ? 'Une phrase commence toujours par une majuscule.' : 'C’est un nom propre : majuscule.') : 'Pas de majuscule ici : ce n’est ni un début de phrase, ni un nom propre.';
    if (o.k === 'manque') return `Tu as oublié « ${m.t} ». Réécoute le groupe et compte les mots.`; if (o.k === 'trop') return `« ${e.t} » n’était pas dans le texte.`;
    if (o.k === 'coupe') { if (o.m.length === 2) return /'$/.test(o.m[0].n) ? `Il faut l’apostrophe : « ${o.m[0].t}${o.m[1].t} ».` : `Ce sont deux mots : « ${o.m[0].t} ${o.m[1].t} ».`; return /-/.test(m.t) ? `Il faut le trait d’union : « ${m.t} ».` : `C’est un seul mot : « ${m.t} ».`; }
    if (n) return n; if (o.k === 'homo') return H[w] || 'Ces deux mots se prononcent pareil. Remplace-le par un autre mot pour choisir.';
    if (o.k === 'accord') {
      const P = avant(M, o.i), noms = P.map(x => x.b), pl = P.find(x => PLUR.includes(x.b)), p1 = noms.slice(0, 3);
      if (/er$/.test(w) && /(é|ez|ée|és|ées|ait)$/.test(e.b)) return 'On peut dire « vendre » à la place : c’est l’infinitif, donc -er.'; if (/(é|ée|és|ées)$/.test(w) && /(er|ez)$/.test(e.b)) return `On peut dire « vendu » à la place : c’est -é, pas -er.${/(ée|és|ées)$/.test(w) ? ' Puis il faut accorder.' : ''}`;
      if (/(é|ée|és|ées)$/.test(w) && /(é|ée|és|ées)$/.test(e.b)) return `Ce mot en -é s’accorde : cherche de qui ou de quoi on parle. Ici, ${/ées$/.test(w) ? 'féminin pluriel' : /ée$/.test(w) ? 'féminin singulier' : /és$/.test(w) ? 'masculin pluriel' : 'pas de marque en plus'}.`;
      if (/[a-zé]+s$/.test(w) && p1.includes('tu')) return 'Avec « tu », le verbe se termine par s.'; if (/ons$/.test(w) && p1.includes('nous')) return 'Avec « nous », le verbe se termine par -ons.'; if (/ez$/.test(w) && p1.includes('vous')) return 'Avec « vous », le verbe se termine par -ez.';
      if (/nt$/.test(w) && !/nt$/.test(e.b)) return 'Le verbe se termine par -nt : son sujet est au pluriel. Cherche « qui est-ce qui ? »'; if (!/nt$/.test(w) && /nt$/.test(e.b)) return 'Pas de -nt ici. Cherche « qui est-ce qui ? » : est-ce bien un pluriel ?';
      if (/ais$/.test(w) && /(ait|é|aient|er)$/.test(e.b)) return 'Cherche le sujet : avec « je » et « tu », l’imparfait se termine par -ais.'; if (/ait$/.test(w)) return 'Cherche le sujet : avec « il », « elle » ou « on », l’imparfait se termine par -ait.';
      if (/[sx]$/.test(w) && !/[sx]$/.test(e.b) && pl) return `« ${pl.t} » annonce un pluriel : il faut ${/x$/.test(w) ? 'un x' : 'un s'} à la fin.`; if (!/[sx]$/.test(w) && /[sx]$/.test(e.b)) return 'Pas de s ni de x ici. Demande-toi : combien y en a-t-il, et avec quoi ce mot va-t-il ?';
      if (/eux$/.test(w) && !pl) return `« ${m.t} » finit par un x, même au singulier.`;
      return `La fin ne s’entend pas toujours : « ${m.t} ». Cherche avec quel mot il va : masculin ou féminin, singulier ou pluriel ?`;
    }
    if (o.k === 'accent') return `Regarde bien les accents : « ${m.t} ».${/[éèê]/.test(w) ? ' « é » est un son fermé (été), « è » et « ê » sont ouverts (mère, fête).' : ''}`;
    if (INV.includes(w)) return `« ${m.t} » est un mot invariable : il s’écrit toujours pareil. Il faut le connaître par cœur.`; const d = w.match(/([a-z])\1/), f = e.b; if (d && !f.includes(d[0])) return `« ${m.t} » prend deux « ${d[1]} ».`; if (!d && /([a-z])\1/.test(f)) return `Pas de lettre double dans « ${m.t} ».`;
    return `« ${m.t} » : compare lettre par lettre avec ton mot.`;
  }
  /* Avant la dictée : les mots qui méritent un arrêt, avec une piste. */
  function pistes(texte, notes = {}, max = 10) {
    const M = tokens(texte), vus = new Set(), L = [];
    M.forEach((m, i) => {
      const w = m.b; if (!m.mot || vus.has(w)) return; let s = 0, t = ''; const a = avant(M, i), pl = a.slice(0, 2).find(x => PLUR.includes(x.b)), d = w.match(/([b-df-hj-np-tv-z])\1/);
      if (notes[w]) { s = 9; t = notes[w]; } else if (pl && /[sx]$/.test(w) && w.length > 3) { s = 5; t = `« ${pl.t} » annonce un pluriel : ${/x$/.test(w) ? 'x' : 's'} à la fin.`; } else if (INV.includes(w) && w.length > 3) { s = 5; t = 'Mot invariable : il s’écrit toujours pareil.'; } else if (['où', 'sont', 'ont', 'ces', 'ses', 'à', 'leurs', 'leur', 'peut', 'quand', 'là', 'se'].includes(w)) { s = 4; t = H[w]; }
      else if (/^(?:ils|elles)$/.test(a[0]?.b || '') && /nt$/.test(w)) { s = 6; t = `Avec « ${a[0].t} », le verbe se termine par -nt.`; } else if (d && w.length > 4) { s = 4; t = `Deux « ${d[1]} ».`; } else if (/ph|th|h[aeiouyéè]|gn|sc|ym|œ/.test(w) && w.length > 4) { s = 4; t = 'Des lettres qui surprennent : regarde-les bien.'; } else if (/[êâîôûëïç]/.test(w)) { s = 4; t = 'Attention à l’accent ou à la cédille.'; } else if (w.length > 8) { s = 3; t = 'Mot long : coupe-le en syllabes dans ta tête.'; } else if (/[tdspx]$/.test(w) && w.length > 4) { s = 2; t = 'La dernière lettre ne s’entend pas.'; }
      if (s) { vus.add(w); L.push({ i, t: m.t, d: t, s, p: m.s, f: m.f }); }
    });
    return L.sort((a, b) => b.s - a.s || a.i - b.i).slice(0, max).sort((a, b) => a.i - b.i);
  }
  /* Ce qu'il faut réécrire après une erreur : le mot seul, ou le petit groupe quand c'est une question d'accord. */
  function aRefaire(R, part) {
    const L = new Map(), G = []; let n = 0; part.groupes.forEach(g => { const T = tokens(g.x); G.push({ d: n, f: n + T.length, g, T }); n += T.length; });
    R.faux.forEach(o => { if (!o.m.length || !o.m[0].mot || o.k === 'maj') return; const g = G.find(x => o.i >= x.d && o.i < x.f); if (!g) return; let t = o.m.map(x => x.t).join(o.m.length > 1 && !/['’]$/.test(o.m[0].t) ? ' ' : '');
      if (['accord', 'homo', 'manque'].includes(o.k) || o.m[0].b.length < 4) { const k = o.i - g.d; let a = k, b = k + o.m.length - 1; while (a > 0 && k - a < 2 && g.T[a - 1].mot) a--; while (b < g.T.length - 1 && b - k < 2 && g.T[b + 1].mot && b - a < 3) b++; t = g.g.x.slice(g.T[a].s, g.T[b].f); }
      if (!L.has(bas(t))) L.set(bas(t), { t, w: o.m[0].t, k: o.k, d: o.k === 'manque' ? 'Un petit mot avait disparu. Écris le groupe en entier, sans rien oublier.' : explique(o, R.M, part.notes), x: part.phrases[g.g.p] }); });
    return [...L.values()];
  }
  /* Dictée ou poésie ? Simple indice de mise en page, toujours confirmé par l'enfant. */
  function devine(t) { const L = t.split('\n').map(x => x.trim()).filter(Boolean), v = L.slice(1).filter(x => x.length > 3); if (v.length < 4) return 'dictee'; const maj = v.filter(x => /^[«"–—-]?\s*\p{Lu}/u.test(x)).length / v.length, court = v.filter(x => x.length < 62).length / v.length, pt = v.filter(x => /[.!?…]$/.test(x)).length / v.length; return court > .85 && (maj > .7 || (maj > .4 && /\n\s*\n/.test(t.trim()))) && pt < .9 ? 'poesie' : 'dictee'; }
  return { tokens, mots, coule, partition, compare, explique, pistes, aRefaire, devine, nu, bas, uni, NOM, INDICE, H };
})();
if (typeof module !== 'undefined') module.exports = DVL;
