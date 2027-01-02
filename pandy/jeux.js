'use strict';
/* Mini-jeux : la notion sert à agir (viser, construire, traquer). Parties d'environ 5 minutes.
   A = outils prêtés par moteur.js. Rien ici n'écrit directement la maîtrise : tout passe par A.note(). */
const MINI = {
  tir: { nom: 'Tirs au but', mat: 'maths', verbe: 'Vise juste', txt: 'Place ton tir sur la ligne, puis arrête celui d’en face.' },
  pont: { nom: 'Le pont de glace', mat: 'maths', verbe: 'Construis', txt: 'Assemble les bonnes planches, puis traverse le ravin.' },
  pirate: { nom: 'Message piraté', mat: 'francais', verbe: 'Traque', txt: 'Un pirate a glissé des erreurs dans les messages. Trouve-les.' },
  frise: { nom: 'La machine à remonter le temps', mat: 'histoire', verbe: 'Range', txt: 'Glisse chaque événement au bon endroit dans le temps.' },
  rangs: { nom: 'Le grand classement', mat: 'geo', verbe: 'Classe', txt: 'Range les pays du moins peuplé au plus peuplé.' },
  labo: { nom: 'Le labo', mat: 'sciences', verbe: 'Teste', txt: 'Prédis le résultat, lance l’expérience, puis explique pourquoi.' },
  verbes: { nom: 'Le décodeur', mat: 'francais', verbe: 'Décode', txt: 'Assemble le bon début et la bonne fin du verbe.' },
  redac: { nom: 'The newsroom', mat: 'anglais', verbe: 'Corrige', txt: 'Corrige les articles en anglais avant l’impression du journal.' }
};
const RIVAUX = [['Zou', 'zou'], ['Bako', 'bako'], ['Maude', 'maude'], ['Sana', 'sana'], ['M. Bidault', 'bidault']];
const ROUTE = [1, 2, 4, 7, 10, 14]; // parties sérieuses qui ouvrent les épisodes de l'histoire

/* ---------- Énigmes, séparées de l'affichage pour pouvoir les contrôler ---------- */
function enigmeTir(d, fraction, h) { // v = place exacte, [a, b] = bords de la ligne, g = graduations par unité (0 : aucune)
  const F = (n, q, a, b, g, exp) => ({ s: 'maths.fractions', d, t: frac(n, q), v: n / q, num: n, den: q, a, b, g, exp });
  const N = (v, a, b, g, exp, t, s) => ({ s: 'maths.' + (s || 'decimaux'), d, t: t || fr(v), v: propre(v), a, b, g, exp });
  const pas = n => `${n} petit${n > 1 ? 's' : ''} pas`;
  if (fraction) {
    if (d === 1) { const q = h.n(3, 6), n = h.n(1, q - 1); return F(n, q, 0, 1, q, `L’unité est coupée en ${q}. On avance de ${pas(n)} depuis 0.`); }
    if (d === 2) { const q = h.n(2, 4), n = h.parmi([...Array(3 * q - 1).keys()].filter(x => x > q && x % q)); return F(n, q, 0, 3, q, `Une unité, c’est ${q} petits pas. ${frac(n, q)} = ${Math.floor(n / q)} + ${frac(n % q, q)}.`); }
    if (d === 3) { const [n, q] = h.parmi([[1, 4], [3, 4], [5, 4], [7, 4], [1, 3], [2, 3], [4, 3], [5, 3]]); return F(n, q, 0, 2, 2, n < q ? `${frac(n, q)} est plus petit que 1. ${q === 4 ? 'Un quart, c’est la moitié d’un demi.' : 'Un demi, c’est 0,5 ; un tiers, c’est un peu plus de 0,33.'}` : `${frac(n, q)} = 1 + ${frac(n - q, q)} : on passe 1, puis on avance encore.`); }
    const [n, q, x] = h.parmi([[12, 8, '1 et demi'], [7, 5, '1,4'], [9, 6, '1 et demi'], [5, 3, 'environ 1,67'], [13, 10, '1,3'], [6, 8, 'trois quarts'], [8, 5, '1,6'], [10, 6, 'environ 1,67']]);
    return F(n, q, 0, 2, 0, `${frac(n, q)} vaut ${x}.`);
  }
  if (d === 1) { const n = h.n(1, 9); return N(n / 10, 0, 1, 10, `L’unité est coupée en 10. ${fr(n / 10)}, c’est ${n} dixième${n > 1 ? 's' : ''}.`); }
  if (d === 2) { const e = h.n(1, 8), n = h.parmi([1, 2, 3, 4, 6, 7, 8, 9]), u = h.n(0, 1); return N(e + u + n / 10, e, e + 2, 10, `On part de ${e + u}, puis on avance de ${n} dixième${n > 1 ? 's' : ''}.`); }
  if (d === 3) { const e = h.n(0, 4), z = h.n(0, 2) === 0, c = z ? h.n(3, 8) : h.n(1, 9) * 10 + h.n(3, 7), x = e + c / 100; return N(x, e, e + 1, 10, z ? `${fr(x)}, c’est ${c} centièmes après ${e}, même pas un dixième. Ne confonds pas avec ${fr(e + c / 10)} !` : `${fr(x)} est entre ${fr(e + Math.floor(c / 10) / 10)} et ${fr(e + Math.floor(c / 10 + 1) / 10)}.`); }
  const k = h.n(0, 2);
  if (k === 0) { const a = h.n(3, 9) * 5, b = h.n(6, 9) * 10, v = (a + b) / 100; return N(v, 0, 2, 0, `${a} centièmes + ${b} centièmes = ${a + b} centièmes, donc ${fr(v)}.`, `${fr(a / 100)} + ${fr(b / 100)}`, 'calcul'); }
  if (k === 1) { const b = h.n(3, 9) * 5, v = 2 - b / 100; return N(v, 0, 2, 0, `On enlève ${b} centièmes à 200 centièmes : ${fr(v)}.`, `2 − ${fr(b / 100)}`, 'calcul'); }
  const a = h.parmi([3, 5, 7, 9, 11, 13, 15, 17]), v = a / 20; return N(v, 0, 1, 0, `${fr(a / 10)} = ${fr(a / 10)}0. La moitié de ${a * 10} centièmes, c’est ${a * 5} centièmes : ${fr(v)}.`, `la moitié de ${fr(a / 10)}`, 'calcul');
}
const tolerance = q => (q.b - q.a) * (q.g === 0 ? .05 : Math.abs(q.v * q.g - Math.round(q.v * q.g)) < 1e-6 ? Math.min(.055, .4 / q.g / (q.b - q.a)) : .035);

function enigmePont(d, h) { // longueurs en centièmes ; p = [[texte, valeur]], sol = indices d'une solution
  const k = [0, 2, h.n(2, 3), 3, 3][d], n = [0, 4, 5, 6, 6][d], val = () => d === 1 ? h.n(4, 24) * 10 : h.n(0, 1) ? h.n(3, 19) * 10 : h.n(6, 39) * 5;
  for (;;) {
    const v = []; while (v.length < k) { const x = val(); if (!v.includes(x)) v.push(x); }
    const L = v.reduce((a, b) => a + b, 0), W = v.slice();
    for (let i = 0; W.length < n && i < 200; i++) { const x = i < 60 ? h.parmi(v) + h.parmi(d === 1 ? [10, -10, 20, -20, 30] : [5, -5, 10, -10, 25, -25]) : val(); if (x >= 15 && x !== L && !W.includes(x)) W.push(x); }
    if (W.length < n || d > 1 && !v.some(x => x % 10)) continue;
    const ecrit = (x, i) => d >= 3 && x === 50 ? frac(1, 2) : d >= 3 && x === 25 ? frac(1, 4) : d >= 3 && x === 75 ? frac(3, 4) : d === 4 && x % 3 === 0 && i % 2 === 0 ? `3 × ${fr(x / 300)}` : d === 4 && x % 2 === 0 && i % 2 ? `2 × ${fr(x / 200)}` : fr(x / 100);
    const o = h.melange(W.map((x, i) => [ecrit(x, i) + ' m', x, i < k]));
    return { s: 'maths.calcul', d, L, t: d === 4 ? `${fr(L)} cm` : `${fr(L / 100)} m`, p: o, sol: o.map((x, i) => x[2] ? i : -1).filter(i => i >= 0) };
  }
}
function lireMessage(m, mat = 'francais') { // découpe en mots : { t, faute?, juste, s, exp, fin }
  return [...m.matchAll(/\[([^|\]]+)\|([^|]+)\|([^|]+)\|([^\]]+)\](\S*)|(\S+)/g)].map(x => x[6] ? { t: x[6], mot: /[\p{L}\d]/u.test(x[6]) } : { t: x[1], mot: true, faute: true, juste: x[2], s: mat + '.' + x[3], exp: x[4], fin: x[5] || '' });
}

function JEUX(A) {
  const { $, vue, btn, montre, dit, actions, pl } = A;
  let J = null; // partie en cours
  const S = () => A.st(), R = id => { S().jeux = S().jeux || {}; return S().jeux[id] || (S().jeux[id] = { niv: A.depart(id), rec: 0, riv: 0, nb: 0, le: 0 }); };
  const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const gagneCrocs = n => { J.cr += A.crocs(n); };
  const attends = (ms, f) => { const p = J; setTimeout(() => { if (J === p && p) f(); }, calme ? Math.min(ms, 900) : ms); };
  const anime = (ms, f, fin) => { const p = J, t0 = performance.now(); ms = calme ? 1 : ms; const pas = t => { if (J !== p) return; const k = Math.min(1, Math.max(0, (t - t0) / ms)); f(k); k < 1 ? requestAnimationFrame(pas) : fin && fin(); }; requestAnimationFrame(pas); };
  /* sons courts, fabriqués sur place */
  let ac = null;
  const son = (...n) => { if (S().son === false) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); let t = ac.currentTime; n.forEach(([f, d, type]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type || 'square'; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(.06, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d); t += d * .7; }); } catch (e) { /* pas de son ici */ } };
  const SON = { bien: () => son([523, .12], [659, .12], [880, .25]), mal: () => son([220, .18, 'sawtooth'], [150, .3, 'sawtooth']), pose: () => son([330, .08, 'triangle']), tir: () => son([140, .12, 'triangle']), fin: () => son([523, .12], [659, .12], [784, .12], [1046, .4]) };
  const boum = (t, bien) => { const s = $('.scene'); if (!s) return; s.querySelector('.boum')?.remove(); s.insertAdjacentHTML('beforeend', `<div class="boum ${bien ? 'oui' : ''}"><span>${t}</span></div>`); const b = s.lastElementChild; setTimeout(() => b.remove(), 1300); };
  const tete = (qui, x, y, w) => qui === 'moi' ? `<svg x="${x - w * .42}" y="${y}" width="${w * .84}" height="${w * 1.34}" viewBox="0 0 200 320">${A.moi()}</svg>` : qui === 'leo' ? `<svg x="${x - w / 2}" y="${y}" width="${w}" height="${w}" viewBox="0 0 200 204">${LEO_DESSIN(J?.mine || 'malin')}</svg>` : qui === 'zou' ? `<svg x="${x - w / 2}" y="${y}" width="${w}" height="${w}" viewBox="0 0 200 204">${ZOU_DESSIN()}</svg>` : `<g transform="translate(${x} ${y + w * .42}) scale(${w / 130})" stroke="${ENCRE}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${PERSO[qui]}</g>`;

  function commence(id) {
    const r = R(id); r.le = Date.now();
    J = { id, r, tour: 0, moi: 0, lui: 0, essais: 0, hasard: 0, suite: [], rates: {}, pts: 0, rival: RIVAUX[r.riv % RIVAUX.length], vus: [], cr: 0 };
    S().sess = null; A.garde(); fond(id); ({ tir: tourTir, pont: tourPont, pirate: tourPirate, frise: tourFrise, rangs: tourFrise, labo: tourLabo, verbes: tourVerbe, redac: tourPirate, coffre: tourCoffre })[id]();
  }
  const d = () => Math.max(1, Math.min(4, Math.round(J.r.niv)));
  /* La difficulté bouge vite : deux réussites d'affilée font monter d'un cran, une erreur redescend d'un demi-cran. */
  function bilan(q, juste, o = {}) {
    const ms = Date.now() - J.t0, alea = !juste && !!o.alea; J.essais++; if (alea) J.hasard++;
    if (!alea && !o.aide) J.r.niv = Math.max(1, Math.min(4, J.r.niv + (juste ? (J.suite[J.suite.length - 1] === true ? .6 : .4) : -.5)));
    J.suite.push(alea ? null : juste); if (!juste) J.rates[q.s] = (J.rates[q.s] || 0) + 1;
    J.pts += A.note(q.s, q.d, juste, { alea, aide: o.aide, ms }); A.garde();
    return alea && J.suite.slice(-3).filter(x => x === null).length >= 2;
  }
  function souffle(b, f) { // pause de 8 secondes après deux réponses au hasard
    J.suite.push(undefined); let n = 8; b.disabled = true; b.textContent = `On souffle… ${n}`; const p = J; S().muet = false;
    dit('<b>Là, tu joues au hasard, et ça ne rapporte rien.</b> Prends une seconde pour viser : tu peux vraiment gagner.', '', 'calme');
    const k = setInterval(() => { if (J !== p || !b.isConnected) return clearInterval(k); if (--n > 0) b.textContent = `On souffle… ${n}`; else { clearInterval(k); b.disabled = false; b.textContent = 'Je reprends'; } }, 1000);
  }
  /* Explications : avant le premier essai d'un nouveau type, et à la demande. Une question expliquée ne compte pas comme réussie seul. */
  const vu = () => S().aideVue = S().aideVue || {};
  const expliqueAvant = (cle, html, f) => { const V = [].concat(cle).map(c => `${J.id}.${c}`); if (V.every(c => vu()[c])) return f(); J.pret = () => { V.forEach(c => vu()[c] = 1); A.garde(); f(); }; montre(`<div class="jeu"><div class="retour aideur"><div>${html}</div><div class="rang">${btn('J’ai compris, je joue', 'pret', 'gros')}${btn('Quitter', 'quitte', 'lien')}</div></div></div>`, true); dit('On regarde d’abord comment ça marche. Prends ton temps.', '', 'malin'); };
  actions.pret = () => { const f = J?.pret; if (f) { J.pret = null; f(); } };
  actions.explique = () => {
    if (!J) return; J.nbAide = (J.nbAide || 0) + 1; if (!J.fini) J.aide = true;
    const k = J.nbAide, h = J.id === 'tir' ? AIDE.tir.autre(J.q, k) : J.id === 'pont' ? AIDE.pont.autre(J.q, k) : AIDE[J.id].compare ? (k % 2 ? AIDE[J.id].lecon() : `<b>On élimine ensemble.</b><p>${J.c[0]} est ${AIDE[J.id].compare(J.c, J.pose.filter(q => q !== J.c)[Math.floor((J.pose.length - (J.fini ? 1 : 0)) / 2)])}.</p>`) : J.M ? AIDE[J.id].autre(J.M, J.trouve, k) : AIDE[J.id].autre(J.q, k);
    $('#verdict').innerHTML = `<div class="retour aideur">${h}</div>`; const b = $('[data-a=explique]'); if (b) b.textContent = 'Explique-moi encore'; dit(k > 2 ? 'Si ça coince encore, appelle ton parent : regardez le dessin ensemble.' : 'Lis ça tranquillement. Pas clair ? Redemande !', '', 'pensif'); $('#verdict').scrollIntoView({ block: 'nearest', behavior: calme ? 'auto' : 'smooth' });
  };
  const tableau = (total, unite) => `<div class="score"><span><svg class="tete" viewBox="${A.visage()}" aria-hidden="true">${A.moi()}</svg><b>Toi</b><i>${J.moi}</i></span><em>${unite} ${Math.min(J.tour + 1, total)} / ${total}</em><span><i>${J.lui}</i><b>${J.id === 'pirate' ? 'Le pirate' : J.id === 'redac' ? 'Les coquilles' : J.rival[0]}</b>${J.M ? '' : `<svg class="tete" viewBox="-52 -52 104 92" aria-hidden="true">${tete(J.rival[1], 0, -50, 96)}</svg>`}</span></div>`;
  const bas = (b, retour = '') => `<div id="verdict" role="status">${retour}</div><div class="rang" id="bas">${b}${btn('Explique-moi', 'explique', 'doux')}${btn('Quitter', 'quitte', 'lien')}</div>`;
  const ecran = h => montre(`<div class="jeu">${h}</div>`, J.tour === 0);
  function verdict(html, bien) { $('#verdict').innerHTML = `<div class="retour ${bien ? 'oui' : ''}">${html}</div>`; }
  function suite(f, pause) { $('#bas').innerHTML = btn('Continuer', 'jsuite', 'gros') + (J.M ? '' : btn('Explique-moi', 'explique', 'doux')) + btn('Quitter', 'quitte', 'lien'); J.apres = f; const b = $('#bas .gros'); if (pause) return souffle(b); b.disabled = true; attends(1500, () => { b.disabled = false; }); $('#bas').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  actions.jsuite = () => { const f = J?.apres; if (f) { J.apres = null; f(); } };
  actions.quitte = (_, b) => { if (b?.closest('#bas') && J) return actions.logo(); J = null; A.accueil(); }; // pendant la partie, on demande avant de sortir
  actions.son = () => { S().son = S().son === false; A.garde(); A.entete(); SON.pose(); };

  /* ===== 1. Tirs au but : placer un nombre sur la ligne, c'est viser ===== */
  const X0 = 70, LG = 460, GY = 236;
  function tourTir() {
    if (J.tour >= 8) return termine();
    const attaque = J.tour % 2 === 0, h = hasard(A.graine()); let q;
    const fra = (J.tour >> 1) % 2 === (attaque ? 0 : 1), su = J.r.su = J.r.su || {}, av = AIDE.tir.avant[fra ? 'fraction' : 'decimal']; let n = d(); // on ne monte que si le type précédent est réussi
    for (let i = 2; i <= n; i++) if ((su[av[i][0]] || 0) < av[i][1]) n = i - 1;
    for (let i = 0; i < 20; i++) { q = enigmeTir(n, fra, h); if (!J.vus.includes(q.t)) break; }
    J.vus.push(q.t); expliqueAvant(AIDE.tir.type(q), AIDE.tir.lecon(q, !Object.keys(vu()).some(k => k.startsWith('tir.'))), () => jouerTir(q, attaque));
  }
  function jouerTir(q, attaque) {
    Object.assign(J, { nbAide: 0, aide: false, q, attaque, x: .5, bouge: false, fini: false, t0: Date.now(), mine: 'malin' });
    const g = q.g ? [...Array(Math.round((q.b - q.a) * q.g) + 1).keys()].map(i => q.a + i / q.g) : [q.a, q.b], X = v => X0 + (v - q.a) / (q.b - q.a) * LG;
    const entiers = new Set([...g.filter(v => Math.abs(v - Math.round(v)) < 1e-6), q.a, q.b]);
    ecran(`${tableau(8, 'Tir')}<p class="ordre">${attaque ? 'À toi de tirer. Vise' : `${J.rival[0]} tire ! Plonge à`} <b>${q.t}</b></p>
    <div class="scene" id="terrain"><svg viewBox="0 0 600 350" role="img" aria-label="But avec une ligne graduée de ${q.a} à ${q.b}">${TRAME}<path d="M0 0H600V350H0z" fill="#17204d"/><path d="M0 120L90 40 170 100 280 20 400 96 500 36 600 110V210H0z" fill="#33406b"/><path d="M280 20l34 24-22 4-14 12-20-14z" fill="#fff"/><g fill="#ffd21f" opacity=".22"><path d="M20 0L180 230H-60zM580 0L420 230H660z"/></g><path d="M0 205H600V350H0z" fill="#0b8f5a"/><path d="M0 205H600V350H0z" fill="url(#trame)"/>
    <path d="M${X0 - 20} ${GY}V70H${X0 + LG + 20}V${GY}" fill="#ffffff14" stroke="#fff" stroke-width="10" stroke-linejoin="round"/><path d="${[...Array(15).keys()].map(i => `M${X0 - 12 + i * 33} 76V${GY}`).join('')}${[0, 1, 2, 3, 4].map(i => `M${X0 - 14} ${104 + i * 30}H${X0 + LG + 14}`).join('')}" stroke="#ffffff44" stroke-width="2"/>
    <g id="gardien">${attaque ? tete(J.rival[1], 0, 118, 120) : tete('moi', 0, 108, 104)}</g>
    <path d="M${X0} ${GY + 20}H${X0 + LG}" stroke="#fff" stroke-width="5"/>${g.map(v => `<path d="M${X(v)} ${GY + (entiers.has(v) ? 6 : 12)}V${GY + (entiers.has(v) ? 34 : 28)}" stroke="#fff" stroke-width="${entiers.has(v) ? 5 : 3}"/>`).join('')}${[...entiers].map(v => `<text x="${X(v)}" y="${GY + 64}" text-anchor="middle" font-size="26" font-weight="600" fill="#fff">${fr(v)}</text>`).join('')}
    <g id="vrai" opacity="0"><path d="M0 ${GY + 20}V84" stroke="#ffd21f" stroke-width="5" stroke-dasharray="9 7"/><path d="M0 ${GY + 20}l-10 18h20z" fill="#ffd21f"/></g>
    <g id="mire"><path d="M0 ${GY + 20}V176" stroke="#ff4d67" stroke-width="4"/><circle cy="${GY + 20}" r="11" fill="#ff4d67" stroke="#fff" stroke-width="3"/><circle cy="150" r="24" fill="none" stroke="#ff4d67" stroke-width="6"/><path d="M-36 150h20M16 150h20M0 114v20M0 166v10" stroke="#ff4d67" stroke-width="6"/></g>
    <g id="balle" transform="translate(300 322)"><circle r="20" fill="#fff" stroke="${ENCRE}" stroke-width="4"/><path d="M0-9l9 6-3 10H-6L-9-3z" fill="${ENCRE}"/><path d="M0-9V-19M9-3l9-4M6 7l6 9M-6 7l-6 9M-9-3l-9-4" stroke="${ENCRE}" stroke-width="3"/></g></svg></div>
    <div class="reglage">${btn('◀', 'vise:-1', 'doux')}<input type="range" id="curseur" min="0" max="1000" value="500" aria-label="Viser">${btn('▶', 'vise:1', 'doux')}</div>${bas(btn(attaque ? 'Tirer' : 'Plonger', 'tirer', 'gros'))}`);
    $('[data-a=tirer]').disabled = true; $('#gardien').setAttribute('transform', `translate(${attaque ? 300 : 300} 0)`); place();
    const t = $('#terrain'), depl = e => { const r = t.firstElementChild.getBoundingClientRect(); if (!J || J.fini) return; J.x = Math.max(0, Math.min(1, ((e.clientX - r.left) / r.width * 600 - X0) / LG)); touche(); };
    t.onpointerdown = e => { t.setPointerCapture?.(e.pointerId); depl(e); }; t.onpointermove = e => { if (e.buttons || e.pressure > 0) depl(e); };
    $('#curseur').oninput = e => { if (!J.fini) { J.x = e.target.value / 1000; touche(); } };
    if (attaque) balance();
    if (J.tour < 2) dit(attaque ? 'Glisse la cible au bon endroit de la ligne, puis tire. Le gardien ne couvre pas la bonne place !' : 'Cette fois, tu es dans les buts. Place-toi là où le ballon va arriver.');
    else dit(['Prends ton temps pour viser.', 'Compte les graduations.', 'Commence par repérer le nombre entier le plus proche.', 'Allez, on reste concentrés.'][J.tour % 4], btn('Un indice', `jindice:${q.s}`));
  }
  const balance = () => { const p = J, q = J.q; if (calme) return; const pas = t => { if (J !== p || J.q !== q || J.fini) return; $('#gardien')?.setAttribute('transform', `translate(${300 + Math.sin(t / 420) * 46} 0)`); requestAnimationFrame(pas); }; requestAnimationFrame(pas); };
  const place = () => { $('#mire').setAttribute('transform', `translate(${X0 + J.x * LG} 0)`); $('#curseur').value = Math.round(J.x * 1000); };
  const touche = () => { J.bouge = true; $('[data-a=tirer]').disabled = false; place(); };
  actions.vise = s => { if (!J || J.fini) return; J.x = Math.max(0, Math.min(1, J.x + s * .01)); touche(); };
  actions.jindice = c => { J.aide = true; dit(SK_INDICE(c), '', 'pensif'); };
  const SK_INDICE = c => A.indice(c);
  actions.tirer = () => {
    if (!J || J.fini || !J.bouge) return; J.fini = true; const { q, attaque } = J, v = q.a + J.x * (q.b - q.a), juste = Math.abs(v - q.v) <= tolerance(q) + 1e-9;
    const xj = X0 + J.x * LG, xv = X0 + (q.v - q.a) / (q.b - q.a) * LG, but = attaque ? xj : xv, g0 = +($('#gardien').getAttribute('transform').match(/-?[\d.]+/) || [300])[0], g1 = attaque ? (juste ? xj + (xj > 300 ? -190 : 190) : xj) : xj;
    const ty = AIDE.tir.type(q), su = J.r.su; if (juste && !J.aide) { su[ty] = (su[ty] || 0) + 1; su['x' + ty] = 0; } else if (!juste && (su['x' + ty] = (su['x' + ty] || 0) + 1) >= 2) { su['x' + ty] = 0; const p = Object.values(AIDE.tir.avant).flat().find((x, i, L) => x && ({ fracplus: 'frac', moins: 'fracplus', sans: 'moins', entier: 'dixieme', centieme: 'entier', calcul: 'centieme' })[ty] === x[0]); if (p) su[p[0]] = p[1] - 1; } // deux erreurs de suite : on repasse par le type plus simple
    const pause = bilan(q, juste, { alea: Date.now() - J.t0 < 1800, aide: J.aide }); J.aide = false; $('#bas .gros').disabled = true; $('#mire').setAttribute('opacity', '.35'); SON.tir();
    anime(520, k => { const e = 1 - (1 - k) ** 2; $('#balle').setAttribute('transform', `translate(${300 + (but - 300) * e} ${322 - 172 * e - Math.sin(k * Math.PI) * 30}) scale(${1 - .3 * k}) rotate(${k * 540})`); $('#gardien').setAttribute('transform', `translate(${g0 + (g1 - g0) * e} 0)`); }, () => {
      $('#vrai').setAttribute('transform', `translate(${xv} 0)`); $('#vrai').setAttribute('opacity', '1');
      if (juste) gagneCrocs(3); if (attaque && juste) J.moi++; if (!attaque && !juste) J.lui++;
      (juste ? SON.bien : SON.mal)(); boum(attaque ? (juste ? 'BUT !' : 'ARRÊT !') : juste ? 'ARRÊT !' : 'BUT…', juste); $('.score').outerHTML = tableau(8, 'Tir'); J.tour++;
      if (juste) { verdict(`<b>${attaque ? 'En pleine lucarne.' : 'Quel plongeon !'}</b> ${q.exp}`, true); dit('Bien visé !', '', 'content'); attends(1900, tourTir); }
      else { verdict(`<b>${q.t} était au triangle jaune.</b>${AIDE.tir.dessin(q, v)}<ol>${AIDE.tir.pas(q).map(p => `<li>${p}</li>`).join('')}</ol>`); if (!pause) dit(attaque ? 'Le gardien était dessus. Regarde le repère jaune, c’était là.' : 'Parti du mauvais côté. Regarde où est le repère jaune.', '', 'surpris'); suite(tourTir, pause); }
    });
  };

  /* ===== 2. Le pont de glace : assembler des longueurs, c'est construire ===== */
  function tourPont() {
    if (J.tour >= 4) return termine();
    const h = hasard(A.graine()), q = enigmePont(Object.keys(vu()).some(k => k.startsWith('pont.')) ? d() : 1, h); expliqueAvant(AIDE.pont.type(q), AIDE.pont.lecon(q), () => jouerPont(q, h));
  }
  function jouerPont(q, h) {
    Object.assign(J, { nbAide: 0, aide: false, q, pose: [], fini: false, coup: 1, t0: Date.now(), fin: h.n(370, 500), mine: 'malin' }); dessinePont();
    dit(J.tour ? ['La brume cache l’autre bord. Fais confiance à ton calcul.', 'Commence par la plus longue planche, pour voir.', 'Regarde d’abord les chiffres après la virgule.'][J.tour % 3] : 'Il faut traverser, mais la brume cache l’autre côté ! Au-dessus, tu as la longueur exacte. Trop court, tu tombes. Trop long, ça bascule.', btn('Un indice', 'pindice'));
  }
  actions.pindice = () => { J.aide = true; const x = J.q.p[J.q.sol[0]]; dit(`La planche de <b>${x[0]}</b> est dans le bon pont. Combien reste-t-il à construire ?`, '', 'pensif'); };
  function dessinePont() {
    const garde = J.nbAide && $('#verdict .aideur')?.outerHTML, q = J.q, e = (J.fin - 110) / q.L; let x = 110; // l'explication reste visible pendant la construction
    const pl2 = J.pose.map(i => { const w = q.p[i][1] * e, r = `<rect x="${x}" y="196" width="${w}" height="20" fill="#c98a4b" stroke="${ENCRE}" stroke-width="4"/>`; x += w; return r; }).join('');
    ecran(`${tableau(4, 'Pont')}<p class="ordre">Le ravin mesure exactement <b>${q.t}</b></p>
    <div class="scene ravin"><svg viewBox="0 0 600 320" role="img" aria-label="Un ravin dans la brume">${TRAME}<path d="M0 0H600V320H0z" fill="#5a2a6b"/><path d="M0 90Q300 30 600 100V320H0z" fill="#c2325a"/><path d="M0 200L120 90 210 170 330 60 460 170 540 110 600 160V320H0z" fill="#7a3a78"/><path d="M330 60l36 32-20 2-18 14-22-16z" fill="#fff"/><path d="M0 286Q300 262 600 290V320H0z" fill="#e6f4ff"/>
    <path d="M0 196H110L96 236 108 268 92 320H0z" fill="#8fd3ee" stroke="${ENCRE}" stroke-width="5"/><path d="M0 196H110L104 210H0z" fill="#fff"/><path d="M${J.fin} 196H640V320H${J.fin + 16}L${J.fin + 4} 268 ${J.fin + 14} 236z" fill="#8fd3ee" stroke="${ENCRE}" stroke-width="5"/><path d="M${J.fin} 196H640V210H${J.fin + 6}z" fill="#fff"/><path d="M${J.fin + 60} 196V120l34 12-34 12" fill="#e0233f" stroke="${ENCRE}" stroke-width="4"/>
    <g id="brume"><path d="M300 0H600V320H300q40-50 0-90 44-40 4-84 40-46-4-84 30-30 0-62z" fill="#dfe6fa"/><path d="M340 60q40-30 80 0t80 0M330 150q40-30 80 0t80 0 80 0M350 240q40-30 80 0t80 0" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/></g><g id="pont">${pl2}</g><g id="leo">${tete('moi', 58, 90, 82)}</g></svg></div>
    <div class="etabli" aria-label="Ton pont">${J.pose.length ? J.pose.map(i => `<button class="mise" data-a="ote:${i}">${q.p[i][0]}</button>`).join('<span>+</span>') : '<span>Touche des planches pour construire le pont.</span>'}</div>
    <div class="planches">${q.p.map((p, i) => `<button data-a="planche:${i}" ${J.pose.includes(i) ? 'disabled' : ''}>${p[0]}</button>`).join('')}</div><div class="br-rang">${A.brouillon.puce('l')}${A.brouillon.bouton()}</div><div id="br" hidden></div>${bas(btn('Traverser', 'traverse', 'gros'))}`); A.brouillon.monte('pont' + J.t0, 'l');
    $('[data-a=traverse]').disabled = !J.pose.length; J.x1 = x; if (garde) { $('#verdict').innerHTML = garde; $('[data-a=explique]').textContent = 'Explique-moi encore'; }
  }
  actions.planche = i => { if (!J || J.fini) return; J.pose.push(+i); SON.pose(); dessinePont(); };
  actions.ote = i => { if (!J || J.fini) return; J.pose = J.pose.filter(x => x !== +i); dessinePont(); };
  actions.traverse = () => {
    if (!J || J.fini || !J.pose.length) return; J.fini = true; const q = J.q, tot = J.pose.reduce((a, i) => a + q.p[i][1], 0), juste = tot === q.L, m = v => fr(v / 100) + ' m', somme = J.pose.map(i => q.p[i][0]).join(' + ') + ` = ${m(tot)}`;
    const premier = J.coup === 1, pause = bilan(q, juste, { alea: Date.now() - J.t0 < 3000, aide: J.aide || !premier }); J.aide = false; vue.querySelectorAll('.planches button,.etabli button,#bas .gros').forEach(b => b.disabled = true);
    const L = $('#leo'), fin = J.x1, court = tot < q.L;
    anime(700, k => $('#brume').setAttribute('opacity', 1 - k), () => {
      const but = juste ? J.fin + 20 - 58 : Math.min(fin, J.fin) - 70;
      anime(juste ? 1300 : 900, k => L.setAttribute('transform', `translate(${but * k} ${-Math.abs(Math.sin(k * 18)) * 10})`), () => {
        const AVEC = () => BANDES(q.L, J.pose.map(i => [q.p[i][0].replace(/<span[^>]*><span>(\d+)<\/span><span>(\d+)<\/span><\/span>/, '$1/$2'), q.p[i][1]]));
        const clos = () => {
          (juste ? SON.bien : SON.mal)(); boum(juste ? 'TRAVERSÉ !' : court ? 'PLOUF !' : 'CRAC !', juste);
          if (juste) gagneCrocs(premier ? 5 : 3); if (juste || !premier) { J.tour++; if (juste && premier) J.moi++; if (A.alea() < .45 + .09 * (J.r.riv % RIVAUX.length)) J.lui++; $('.score').outerHTML = tableau(4, 'Pont'); }
          if (juste) { verdict(`<b>${premier ? 'Du premier coup !' : 'Cette fois, ça tient.'}</b> ${somme}.`, true); dit('Solide, ce pont !', '', 'content'); attends(2200, tourPont); }
          else if (premier) { verdict(`<b>${court ? 'Trop court' : 'Trop long'} de ${m(Math.abs(q.L - tot))}.</b> Ton pont : ${somme}.${AVEC()}`); if (!pause) dit('Brrr, elle est froide ! Répare-le : tu sais maintenant de combien tu t’es trompé.', '', 'surpris'); suite(() => { J.coup = 2; J.fini = false; $('#verdict').innerHTML = ''; J.nbAide = 0; J.t0 = Date.now(); dessinePont(); }, pause); $('#bas .gros').textContent = pause ? $('#bas .gros').textContent : 'Réparer le pont'; }
          else { verdict(`<b>Il fallait :</b> ${q.sol.map(i => q.p[i][0]).join(' + ')} = ${q.t}.<br>Ton pont : ${somme}.${AVEC()}`); if (!pause) dit('On passe par le téléphérique. Le prochain sera le bon !', '', 'pensif'); suite(tourPont, pause); }
        };
        if (juste) return clos();
        if (court) anime(600, k => L.setAttribute('transform', `translate(${but + 40 * k} ${190 * k * k}) rotate(${k * 60} 58 150)`), clos);
        else anime(600, k => { $('#pont').setAttribute('transform', `rotate(${-9 * Math.sin(k * Math.PI)} 110 206)`); L.setAttribute('transform', `translate(${but * (1 - k)} ${-60 * Math.sin(k * Math.PI)})`); }, clos);
      });
    });
  };

  /* ===== 3. Message piraté : trouver les erreurs, sans fausse alerte ===== */
  const UN = () => J.id === 'redac' ? 'Article' : 'Message';
  function tourPirate() {
    if (J.tour >= 3) return termine();
    const EN = J.id === 'redac', BANQ = EN ? REDAC : PIRATE, n = d(), r = J.r; r.vus = r.vus || {}; let L = BANQ[n].map((_, i) => i).filter(i => !(r.vus[n] || []).includes(i) && !J.vus.includes(n + '.' + i));
    if (!L.length) { r.vus[n] = []; L = BANQ[n].map((_, i) => i).filter(i => !J.vus.includes(n + '.' + i)); }
    const i = L[Math.floor(A.alea() * L.length)]; (r.vus[n] = r.vus[n] || []).push(i); J.vus.push(n + '.' + i);
    const M = lireMessage(BANQ[n][i], EN ? 'anglais' : 'francais'), N = AIDE[J.id].types(M), neuf = N.filter(x => !vu()[J.id + '.' + x]);
    expliqueAvant(neuf, AIDE[J.id].lecon(neuf, !Object.keys(vu()).some(k => k.startsWith(J.id + '.'))), () => jouerPirate(n, M));
  }
  function jouerPirate(n, M) {
    Object.assign(J, { nbAide: 0, aide: false, n, M, trouve: [], alertes: 0, rapides: 0, fini: false, t0: Date.now(), tap: Date.now() });
    const tot = M.filter(w => w.faute).length, EN = J.id === 'redac';
    ecran(`${tableau(3, UN())}<p class="ordre">${EN ? (n < 3 ? `Il y a <b>${tot} erreurs</b>. Touche-les.` : 'Combien y a-t-il d’erreurs ? <b>À toi de voir.</b> Touche-les.') : n < 3 ? `Le pirate a changé <b>${tot} mots</b>. Touche-les.` : 'Combien de mots a-t-il changés ? <b>À toi de voir.</b> Touche-les.'}</p>
    <div class="scene message${EN ? ' presse" lang="en' : ''}"><div class="pile" id="pile"></div><p>${M.map((w, k) => w.mot ? `<button data-a="mot:${k}">${w.t}${w.fin || ''}</button>` : `<span>${w.t}</span>`).join(' ')}</p></div>${bas(btn(EN ? 'Print it!' : 'Envoyer le message', 'envoie', 'gros'))}`);
    pile(); dit(EN ? (J.tour ? 'Lis tout l’article une fois avant de toucher.' : 'Le journal part à l’impression ! Touche chaque mot faux : il se corrige. Mais 3 fausses alertes, et l’imprimante se bloque.') : J.tour ? 'Lis tout le message une fois avant de toucher.' : 'Un pirate modifie les messages de Céleste. Touche chaque mot mal écrit : il se répare. Mais attention, 3 fausses alertes et la radio coupe !', '', J.tour ? 'malin' : 'surpris');
  }
  const pile = () => { const n = J.M.filter(w => w.faute).length; $('#pile').innerHTML = `<span>${J.id === 'redac' ? 'Imprimante' : 'Radio'} ${[0, 1, 2].map(i => `<i class="${i < 3 - J.alertes ? '' : 'vide'}"></i>`).join('')}</span><span>${pl(J.trouve.length, ...(J.id === 'redac' ? ['mot corrigé', 'mots corrigés'] : ['mot réparé', 'mots réparés']))}${J.n < 3 ? ` sur ${n}` : ''}</span>`; };
  actions.mot = (k, b) => {
    if (!J || J.fini || b.classList.contains('repare') || b.classList.contains('sain')) return; const w = J.M[k], t = Date.now(), vite = t - J.tap < 1100; J.tap = t;
    if (w.faute) { J.trouve.push(+k); b.classList.add('repare'); b.textContent = w.juste + w.fin; SON.bien(); verdict(`<b><s>${w.t}</s> ${w.juste}</b> : ${w.exp}`, true); pile(); if (J.n < 3 && J.trouve.length === J.M.filter(x => x.faute).length) { J.fini = true; attends(1800, clore); } }
    else { J.alertes++; if (vite) J.rapides++; b.classList.add('sain'); SON.mal(); verdict(`<b>Fausse alerte.</b> « ${w.t.replace(/[.,!?:]+$/, '')} » était bien écrit.`); pile(); if (J.alertes >= 3) { J.fini = true; attends(1200, clore); } }
  };
  actions.envoie = () => { if (!J || J.fini) return; if (!J.trouve.length && Date.now() - J.t0 < 4000) return dit('Attends, tu n’as pas eu le temps de lire ! Il y a au moins 3 erreurs.', '', 'surpris'); J.fini = true; clore(); };
  function clore() {
    const M = J.M, rate = M.map((w, k) => k).filter(k => M[k].faute && !J.trouve.includes(k)), alea = J.rapides >= 2, gagne = !rate.length; let pause = false; const part = (Date.now() - J.t0) / Math.max(1, J.trouve.length + rate.length);
    const r0 = J.r.niv; J.trouve.forEach(k => { J.t0 = Date.now() - part; bilan({ s: M[k].s, d: J.n }, true, { aide: alea || J.aide }); }); rate.forEach(k => { J.t0 = Date.now() - part; pause = bilan({ s: M[k].s, d: J.n }, false, { alea }) || pause; });
    J.r.niv = alea ? r0 : Math.max(1, Math.min(4, r0 + (gagne ? (J.alertes ? .4 : .7) : rate.length > 1 ? -.6 : -.2))); // un message compte pour un tour
    if (!alea) gagneCrocs(J.trouve.length + (gagne ? 5 : 0)); if (gagne) J.moi++; else J.lui++; J.tour++; $('.score').outerHTML = tableau(3, UN());
    vue.querySelectorAll('.message button').forEach(b => { const k = +b.dataset.a.split(':')[1]; b.disabled = true; if (rate.includes(k)) { b.classList.add('manque'); b.textContent = M[k].juste + M[k].fin; } });
    const EN = J.id === 'redac'; boum(gagne ? (EN ? 'PRINTED!' : 'RÉPARÉ !') : EN ? 'OOPS!' : 'PIRATÉ !', gagne); (gagne ? SON.fin : SON.mal)();
    if (gagne) { verdict(`<b>${EN ? 'Article parfait' : 'Message sauvé'}.</b> Tu as trouvé toutes les erreurs.`, true); dit(EN ? (J.alertes ? 'Ready to print. Good job!' : 'Not a single false alarm. The editor is impressed.') : J.alertes ? 'Reçu cinq sur cinq !' : 'Aucune fausse alerte. Le pirate est vert de rage.', '', 'content'); }
    else { verdict(`<b>Il en restait ${rate.length} :</b><ul>${rate.map(k => `<li><s>${M[k].t}</s> <b>${M[k].juste}</b> : ${M[k].exp}</li>`).join('')}</ul>`); if (!pause) dit(EN ? 'Celles-là étaient bien cachées. Regarde lesquelles.' : 'Le pirate en a caché, le malin. Regarde lesquelles.', '', 'pensif'); }
    suite(tourPirate, pause);
  }

  /* ===== 4. Frises : insérer une carte au bon endroit ===== */
  function tourFrise() { expliqueAvant('regle', AIDE[J.id].lecon(), jouerFrise); }
  function jouerFrise() {
    J.nbAide = 0; J.aide = false;
    const T = J.id === 'frise'; if (!J.pioche) { const h = hasard(A.graine()), n = d(), F = (T ? FRISE : RANGS).filter(c => c[4] <= n + 1), L = h.melange(F.length > 10 ? F : T ? FRISE : RANGS); J.pose = [L.pop()]; J.pioche = L; }
    if (J.tour >= 8 || !J.pioche.length) return termine();
    const loin = c => Math.min(...J.pose.map(q => Math.abs(rang(q) - rang(c)))), rang = c => (T ? FRISE : RANGS).slice().sort((a, b) => a[1] - b[1]).indexOf(c), L = J.pioche.slice().sort((a, b) => loin(b) - loin(a)), c = d() < 2 ? L[0] : d() > 3 ? L[L.length - 1] : L[Math.floor(A.alea() * L.length)];
    J.pioche = J.pioche.filter(x => x !== c); Object.assign(J, { c, fini: false, t0: Date.now(), bon: J.pose.filter(q => q[1] < c[1]).length });
    const sait = T && (S().dates || {})[c[0]], date = T ? `<span class="date" id="date">${sait ? btn('Voir la date', 'date', 'doux') : `(${c[2]})`}</span>` : ''; J.dateVue = !sait;
    const mat = T ? 'histoire.' : 'geo.', trou = i => `<button class="trou2" data-a="glisse:${i}" aria-label="Placer ici">+</button>`;
    ecran(`${tableau(8, 'Carte')}<p class="ordre">${T ? 'Où places-tu' : 'Quelle vitesse ? Place'} <b>${c[0]}</b> ${date}${T ? " ?" : ""}</p><div class="frise2"><span class="bout">${T ? 'Le plus ancien' : 'Le plus lent'}</span>${trou(0)}${J.pose.map((q, i) => `<div class="cf"><b>${q[0]}</b><small>${q[2]}</small></div>${trou(i + 1)}`).join('')}<span class="bout">${T ? 'Le plus récent' : 'Le plus rapide'}</span></div>${bas('')}`);
    J.q = { s: mat + c[3], d: Math.min(T && !sait ? 1 : 3, Math.max(1, d())) }; // date affichée : on compare des nombres, c'est plus facile
    dit(J.tour ? ['Pense à ce que tu sais déjà, puis compare.', 'Cherche d’abord ce qui est forcément avant, et forcément après.', 'Tu peux éliminer des places.'][J.tour % 3] : T ? 'Touche le + à l’endroit où l’événement s’est passé. Avant ou après les autres ?' : 'Touche le + au bon endroit. Un très gros engin n’est pas toujours rapide !', btn('Un indice', `jindice:${J.q.s}`));
  }
  actions.date = () => { if (!J || J.fini || !J.c || J.dateVue) return; J.dateVue = true; J.aide = true; $('#date').textContent = `(${J.c[2]})`; dit('Voilà la date. Essaie de la retenir pour la prochaine fois.', '', 'pensif'); };
  actions.glisse = i => {
    if (!J || J.fini || !J.c) return; J.fini = true; const juste = +i === J.bon, c = J.c, pause = bilan(J.q, juste, { alea: Date.now() - J.t0 < 2200, aide: J.aide }); J.aide = false; J.pose.splice(J.bon, 0, c); J.tour++;
    if (J.id === 'frise') { const D = S().dates = S().dates || {}; if (juste) D[c[0]] = 1; else delete D[c[0]]; A.garde(); $('#date').textContent = `(${c[2]})`; } // bien placé une fois : la date sera cachée ; raté : elle revient
    if (juste) { J.moi++; gagneCrocs(3); } else J.lui++; (juste ? SON.bien : SON.mal)(); $('.score').outerHTML = tableau(8, 'Carte'); vue.querySelectorAll('.trou2').forEach((b, k) => { b.disabled = true; if (k === J.bon) b.outerHTML = `<div class="cf neuf ${juste ? 'oui' : 'non'}"><b>${c[0]}</b><small>${c[2]}</small></div>`; });
    verdict(`<b>${juste ? 'Bien placé !' : 'Pas tout à fait.'} ${c[0]} : ${c[2]}.</b> ${c[5]}`, juste); if (!pause) dit(juste ? 'Exactement.' : 'Regarde où la carte s’est rangée.', '', juste ? 'content' : 'pensif'); suite(tourFrise, pause);
  };

  /* ===== Le labo : prédire, observer, conclure ===== */
  function tourLabo() {
    if (J.tour >= 6) return termine();
    const h = hasard(A.graine()); J.types = J.types || h.melange(TYPES_L.slice(0, 3)).concat(h.melange(TYPES_L)); let q; for (let i = 0; i < 20; i++) { q = enigmeLabo(d(), J.types[J.tour], h); if (!J.vus.includes(q.t)) break; }
    J.vus.push(q.t); expliqueAvant(['regle', q.type], AIDE.labo.lecon(q.type, !vu()['labo.regle']), () => jouerLabo(q));
  }
  function sceneLabo(q, e) { return SCENE_L[q.type](q, e); // e : 0 avant, 1 après
    const F = `stroke="${ENCRE}" stroke-width="5" stroke-linejoin="round"`, ok = q.v === 0, go = e ? 'go' : '';
    if (q.type === 'circuit') return `<path d="M0 0H600V300H0z" fill="#17204d"/><path d="M90 220V70H260M340 70H510V220H400M310 220H90" fill="none" stroke="#c9d2f0" stroke-width="8"/><rect x="40" y="110" width="100" height="70" rx="8" fill="#ffd21f" ${F}/><text x="90" y="153" text-anchor="middle" font-size="24" font-weight="600" fill="${ENCRE}">pile</text>${e && ok ? '<circle cx="300" cy="70" r="92" fill="#ffd21f" opacity=".35"/>' : ''}<circle cx="300" cy="70" r="42" fill="${e && ok ? '#fff3b0' : '#5b668f'}" ${F}/><path d="M282 84l10-26 8 18 8-18 10 26" fill="none" stroke="${e && ok ? '#e0233f' : ENCRE}" stroke-width="5"/><rect x="250" y="190" width="210" height="60" rx="8" fill="#fff" ${F}/><text x="355" y="227" text-anchor="middle" font-size="18" font-weight="600" fill="${ENCRE}">${q.n.replace(/^une? /, '').split(' ').slice(0, 3).join(' ')}</text>`;
    if (q.type === 'aimant') return `<path d="M0 0H600V300H0z" fill="#17204d"/><path d="M0 246H600V300H0z" fill="#c98a4b"/><g transform="translate(0 ${e ? 40 : 0})"><path d="M240 20h34v70a26 26 0 0 0 52 0V20h34v70a60 60 0 0 1-120 0z" transform="rotate(180 300 85)" fill="#e0233f" ${F}/><path d="M240 126h34v26h-34zM326 126h34v26h-34z" fill="#fff" ${F}/></g><g class="labo-aimant ${e && ok ? 'go' : ''}"><rect x="190" y="200" width="220" height="46" rx="8" fill="#fff" ${F}/><text x="300" y="230" text-anchor="middle" font-size="18" font-weight="600" fill="${ENCRE}">${q.n.replace(/^une? /, '')}</text></g>`;
    const eau = `<path d="M170 110H430V270H170z" fill="#49b6e6"/>`, verre = `<path d="M170 30V270H430V30" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round"/>`, fond = '<path d="M0 0H600V300H0z" fill="#17204d"/><path d="M0 274H600V300H0z" fill="#c98a4b"/>';
    if (q.type === 'flotte') return fond + eau + `<g class="labo-obj ${go}" style="--y:${ok ? 96 : 214}px"><rect x="272" y="0" width="56" height="52" rx="6" fill="${(Object.entries({ sapin: "#e2ab6c", liège: "#c98a4b", glaçon: "#d8f3ff", cire: "#fff3b0", aluminium: "#c3cadd", granit: "#9a8f97", verre: "#a8e6d8", fer: "#6c7596", ébène: "#3a2a2a" }).find(([k]) => q.n.includes(k)) || [])[1]}" ${F}/></g>` + verre;
    if (q.type === 'couches') return fond + `<path d="M170 110H430V270H170z" fill="#49b6e6" ${e && !ok ? 'transform="translate(0 -44)"' : ''}/>` + (e ? `<path class="labo-fond" d="M170 ${ok ? 66 : 226}H430v44H170z" fill="${q.c}"/>` : `<path d="M260 6h80l-10 20h-60z" fill="${q.c}" ${F}/>`) + verre;
    return fond + eau + (e ? '' : '<path d="M250 20h100l-20 40h-60z" fill="#fff" ' + F + '/>') + `<g fill="#fff" class="labo-sel ${go} ${e && ok ? 'dissous' : ''}">${[...Array(40).keys()].map(i => `<circle cx="${200 + (i * 53) % 200}" cy="${e ? 262 - (i % 3) * 8 : 40}" r="5" opacity="${e ? 1 : 0}"/>`).join('')}</g>` + verre;
  }
  function jouerLabo(q) {
    Object.assign(J, { nbAide: 0, aide: false, q, etape: 1, fini: false, t0: Date.now() });
    ecran(`${tableau(6, 'Test')}<p class="ordre petit">${q.q}</p><div class="scene labo"><svg viewBox="0 0 600 300" role="img" aria-label="Expérience">${TRAME}<g id="labo">${sceneLabo(q, 0)}</g></svg></div><p class="note">${q.note}</p><p class="ordre petit" id="lq">1. À ton avis, que va-t-il se passer ?</p><div class="choix2" id="lc">${q.o.map((x, i) => `<button data-a="predit:${i}">${x}</button>`).join('')}</div>${bas('')}`);
    dit(J.tour ? ['Compare bien les deux nombres.', 'Un scientifique prédit, puis il vérifie.', 'Relis la question avant de répondre.'][J.tour % 3] : 'Donne ta prédiction. Ensuite, on fait vraiment l’expérience !');
  }
  actions.predit = i => {
    if (!J || J.etape !== 1) return; J.etape = 0; J.pred = +i; J.vite = Date.now() - J.t0 < 2000; const q = J.q, bien = +i === q.v; $('#lc').querySelectorAll('button').forEach(b => b.disabled = true); SON.tir(); $('#verdict').innerHTML = '';
    $('#labo').innerHTML = sceneLabo(q, 1); attends(1500, () => { J.etape = 2; J.t1 = Date.now(); (bien ? SON.pose : SON.mal)(); $('#lq').innerHTML = `<b>${q.o[q.v]}.</b> ${bien ? 'Bien prédit !' : 'Surprise !'} 2. Quelle explication est juste ?`; $('#lc').className = 'choix2 long'; $('#lc').innerHTML = q.pq.map((x, k) => `<button data-a="conclut:${k}">${x}</button>`).join(''); dit(bien ? 'Ta prédiction est bonne. Mais pourquoi ?' : 'Ce n’est pas grave : une surprise, c’est une découverte. Pourquoi ce résultat ?', '', bien ? 'content' : 'surpris'); $('#lc').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
  };
  actions.conclut = k => {
    if (!J || J.etape !== 2) return; J.etape = 0; J.fini = true; const q = J.q, a = J.pred === q.v, b = +k === q.pr, juste = a && b, vite = Date.now() - J.t1 < 1800, pause = bilan(q, juste, { alea: !juste && (J.vite || vite), aide: J.aide }); J.aide = false;
    $('#lc').querySelectorAll('button').forEach((x, i) => { x.disabled = true; if (i === q.pr) x.classList.add('bon'); else if (i === +k) x.classList.add('faux'); });
    if (b) gagneCrocs(juste ? 4 : vite || J.vite ? 0 : 2); if (juste) J.moi++; else if (!b) J.lui++; J.tour++; $('.score').outerHTML = tableau(6, 'Test'); (b ? SON.bien : SON.mal)();
    verdict(`<b>${juste ? 'Prédit et expliqué !' : b ? 'Bonne explication.' : 'Pas encore.'}</b> ${q.exp}`, b); if (!pause) dit(juste ? 'Un vrai scientifique.' : b ? 'Tu t’es trompé au début, puis tu as compris. C’est exactement ça, la science.' : 'Regarde la réponse en vert et relis les mesures.', '', b ? 'content' : 'pensif'); suite(tourLabo, pause);
  };

  /* ===== Le décodeur : un début, une fin ===== */
  function tourVerbe() {
    if (J.tour >= 8) return termine();
    const h = hasard(A.graine()), n = d(); J.temps = J.temps || h.melange(['pr', 'im', 'fu', 'ps', 'pc']).concat(h.melange(['ps', 'pc', 'im', 'fu', 'ps'])); let q; for (let i = 0; i < 20; i++) { q = enigmeVerbe(n, J.temps[J.tour], h); if (!J.vus.includes(q.suj + q.f)) break; }
    J.vus.push(q.suj + q.f); expliqueAvant(['regle', q.t], AIDE.verbes.lecon(q, !vu()['verbes.regle']), () => jouerVerbe(q));
  }
  function jouerVerbe(q) { Object.assign(J, { nbAide: 0, aide: false, q, a: -1, z: -1, fini: false, t0: Date.now() }); dessineVerbe(); dit(J.tour ? ['Qui fait l’action ? Regarde le sujet.', 'Le petit mot du début donne le temps.', 'Lis le verbe en entier avant de valider.'][J.tour % 3] : 'Choisis un début et une fin. Relis toute la phrase avant de valider.'); }
  function dessineVerbe() {
    const q = J.q, g = J.nbAide && $('#verdict .aideur')?.outerHTML, c = (L, k, x) => L.map((t, i) => `<button data-a="${k}:${i}" aria-pressed="${x === i}">${t}</button>`).join('');
    ecran(`${tableau(8, 'Verbe')}<p class="ordre"><b>${q.temps}</b> du verbe <b>${q.v}</b></p><div class="scene decode"><p>${q.quand}, ${q.suj}${q.suj.endsWith('’') ? '' : ' '}<span class="fente a">${J.a < 0 ? '…' : q.A[J.a]}</span>${q.sep}<span class="fente z">${J.z < 0 ? '…' : q.Z[J.z]}</span> ${q.fin}.</p></div><div class="tuiles"><div><em>${q.t === 'pc' ? 'Être ou avoir' : 'Le début'}</em>${c(q.A, 'tete', J.a)}</div><div class="z"><em>${q.t === 'pc' ? 'Le participe' : 'La fin'}</em>${c(q.Z, 'queue', J.z)}</div></div>${bas(btn('Valider', 'decode', 'gros'))}`);
    $('[data-a=decode]').disabled = J.a < 0 || J.z < 0; if (g) { $('#verdict').innerHTML = g; $('[data-a=explique]').textContent = 'Explique-moi encore'; }
  }
  actions.tete = i => { if (J && !J.fini) { J.a = +i; SON.pose(); dessineVerbe(); } }; actions.queue = i => { if (J && !J.fini) { J.z = +i; SON.pose(); dessineVerbe(); } };
  actions.decode = () => {
    if (!J || J.fini || J.a < 0 || J.z < 0) return; J.fini = true; const q = J.q, r = q.A[J.a] + q.sep + q.Z[J.z], juste = r === q.f, pause = bilan(q, juste, { alea: Date.now() - J.t0 < 2500, aide: J.aide }); J.aide = false;
    vue.querySelectorAll('.tuiles button').forEach(b => b.disabled = true); if (juste) { J.moi++; gagneCrocs(3); } else J.lui++; J.tour++; $('.score').outerHTML = tableau(8, 'Verbe'); (juste ? SON.bien : SON.mal)(); boum(juste ? 'DÉCODÉ !' : 'BROUILLÉ !', juste);
    const S2 = q.suj + (q.suj.endsWith('’') ? '' : ' '); verdict(juste ? `<b>${S2}${q.f}.</b> ${AIDE.verbes.dit(q)}` : `<b>Il fallait : ${S2}<span class="fa">${q.a}</span>${q.sep}<span class="fz">${q.b}</span>.</b> Tu as écrit « ${r} ».${AIDE.verbes.table(q)}<p>${AIDE.verbes.dit(q)}</p>`, juste);
    if (!pause) dit(juste ? 'Message décodé.' : 'Regarde la ligne en jaune dans le tableau.', '', juste ? 'content' : 'pensif'); suite(tourVerbe, pause);
  };

  /* ===== Le coffre : trois calculs de tête, on relit, on ouvre ===== */
  function tourCoffre() {
    if (J.tour >= 4) return termine();
    const h = hasard(A.graine()); let q; for (let i = 0; i < 20; i++) { q = enigmeCoffre(d(), h); if (!q.L.some(x => J.vus.includes(x.q))) break; }
    q.L.forEach(x => J.vus.push(x.q)); expliqueAvant('regle', AIDE.coffre.lecon(), () => jouerCoffre(q));
  }
  function jouerCoffre(q) {
    Object.assign(J, { nbAide: 0, aide: false, q, rep: ['', '', ''], cur: 0, coup: 1, fini: false, t0: Date.now() });
    ecran(`${tableau(4, 'Coffre')}<p class="ordre">Trois calculs de tête, puis <b>ouvre le coffre</b></p><div class="coffre"><div class="porte" id="porte"><svg viewBox="0 0 220 200" aria-hidden="true"><rect x="10" y="10" width="200" height="176" rx="12" fill="#7d8bb8" stroke="${ENCRE}" stroke-width="7"/><rect x="28" y="28" width="164" height="140" rx="6" fill="#5b668f" stroke="${ENCRE}" stroke-width="5"/><g id="roue" stroke="${ENCRE}" stroke-width="6"><circle cx="110" cy="98" r="40" fill="#ffd21f"/><path d="M110 50V146M62 98H158" stroke-width="12"/><circle cx="110" cy="98" r="14" fill="#e0233f"/></g><path d="M34 186v12M186 186v12" stroke="${ENCRE}" stroke-width="14"/></svg></div>
    <div class="cadrans">${q.L.map((x, i) => `<button data-a="cadran:${i}" aria-label="Cadran ${i + 1}"><span>${x.q.replace(/= \?/, '')}</span><b></b></button>`).join('')}</div><div class="pave">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, 'OK'].map(k => `<button data-a="chiffre:${k}" ${k === '⌫' ? 'aria-label="Effacer"' : k === 'OK' ? 'aria-label="Cadran suivant"' : ''}>${k}</button>`).join('')}</div></div>${bas(btn('Ouvrir le coffre', 'ouvre', 'gros'))}`);
    cadrans(); dit(J.tour ? ['Lequel des trois est le plus facile ? Commence par lui.', 'Relis tes trois nombres avant d’ouvrir.', 'Dernier coffre. On reste précis !'][(J.tour - 1) % 3] : 'Pas de chrono ici. Le meilleur, c’est celui qui ouvre du premier coup !');
  }
  const cadrans = () => { vue.querySelectorAll('.cadrans button').forEach((b, i) => { b.classList.toggle('ici', i === J.cur && !J.fini); b.lastElementChild.textContent = J.rep[i] ? fr(+J.rep[i]) : '?'; }); const o = $('[data-a=ouvre]'); if (o) o.disabled = J.fini || J.rep.some(x => x === ''); };
  actions.cadran = i => { if (!J || J.fini) return; J.cur = +i; cadrans(); };
  actions.chiffre = k => { if (!J || J.fini || !J.rep) return; if (k === 'OK') J.cur = (J.cur + 1) % 3; else if (k === '⌫') J.rep[J.cur] = J.rep[J.cur].slice(0, -1); else if (J.rep[J.cur].length < 6) J.rep[J.cur] = String(+(J.rep[J.cur] + k)); SON.pose(); cadrans(); };
  actions.ouvre = () => {
    if (!J || J.fini || J.rep.some(x => x === '')) return; const L = J.q.L, bon = L.map((x, i) => +J.rep[i] === x.rep), n = bon.filter(x => !x).length, vite = Date.now() - J.t0 < 6000;
    if (n && J.coup === 1) { J.coup = 2; J.avant = J.rep.slice(); J.vite = vite; J.t0 = Date.now(); SON.mal(); boum2('BLOQUÉ !'); verdict(`<b>Il y a ${n} erreur${n > 1 ? 's' : ''}.</b> Le coffre ne dit pas où. Relis tes calculs un par un, corrige, puis ouvre à nouveau.`); return dit('Un vrai perceur de coffres vérifie tout. Refais chaque calcul d’une autre façon.', '', 'pensif'); }
    J.fini = true; const r0 = J.r.niv, part = (Date.now() - J.t0) / 3, premier = J.coup === 1, alea = n > 0 && vite && !!J.vite; let pause = false;
    L.forEach((x, i) => { J.t0 = Date.now() - part; pause = bilan(J.q, bon[i], { alea: alea && !bon[i], aide: J.aide || (!premier && J.avant[i] !== J.rep[i]) }) || pause; });
    J.r.niv = alea ? r0 : Math.max(1, Math.min(4, r0 + (!n ? (premier && !J.aide ? .7 : .2) : n > 1 ? -.6 : -.3))); // un coffre compte pour un tour
    if (!alea) gagneCrocs(bon.filter(Boolean).length + (n ? 0 : premier ? 5 : 2)); if (!n && premier) J.moi++; if (n || A.alea() < .3 + .07 * (J.r.riv % RIVAUX.length)) J.lui++; J.tour++; $('.score').outerHTML = tableau(4, 'Coffre'); cadrans();
    vue.querySelectorAll('.cadrans button').forEach((b, i) => { b.disabled = true; b.classList.add(bon[i] ? 'bon' : 'faux'); }); vue.querySelectorAll('.coffre .pave button').forEach(b => { b.disabled = true; }); if (!n) $('#porte').classList.add('ouvert');
    (n ? SON.mal : SON.fin)(); boum2(n ? 'FERMÉ !' : 'OUVERT !', !n);
    verdict(n ? `<b>Voici comment faire :</b><ul>${L.filter((x, i) => !bon[i]).map(x => `<li>${x.q.replace(/ = \?.*/, '')} : ${x.exp}</li>`).join('')}</ul>` : `<b>${premier ? 'Du premier coup !' : 'Bien corrigé !'}</b> ${L[0].exp}`, !n); J.aide = false;
    if (!pause) dit(n ? 'Regarde l’astuce : elle resservira au prochain coffre.' : premier ? 'Précis et malin. J’adore.' : 'Tu as retrouvé ton erreur tout seul. C’est le plus difficile !', '', n ? 'pensif' : 'content'); suite(tourCoffre, pause);
  };
  const boum2 = (t, ok) => { const s = $('.coffre'); s.insertAdjacentHTML('beforeend', `<div class="boum ${ok ? 'oui' : ''}"><span>${t}</span></div>`); const b = s.lastElementChild; setTimeout(() => b.remove(), 1300); };

  /* ===== Fin de partie : toujours une vraie fin, et une surprise si la partie est sérieuse ===== */
  function termine() {
    const { id, moi, lui } = J, r = J.r || R(id), serieux = J.essais >= 4 && J.essais - J.hasard >= J.essais * .6, gagne = moi > lui, rec = moi > r.rec, st = S(); let surprise = '', s2 = '';
    if (serieux) {
      gagneCrocs(gagne ? 10 : 5);
      r.nb++; st.parties = (st.parties || 0) + 1; r.rec = Math.max(r.rec, moi); const e = ROUTE.indexOf(st.parties);
      if (e >= 0 && !st.lu?.[e]) { surprise = btn('Ouvrir le nouvel épisode', `episode:${e}`, 'gros'); s2 = '<p><b>Un nouvel épisode de l’histoire est ouvert.</b></p>'; }
      else if ((st.dossier || 0) < DOSSIER.length) { st.dossier = (st.dossier || 0) + 1; surprise = btn('Voir la page trouvée', `page:${st.dossier - 1}`, 'gros'); s2 = '<p><b>Pandy a trouvé une page du dossier secret.</b></p>'; }
      if (gagne && id !== 'pirate' && id !== 'redac' && !J.extra) r.riv++;
    }
    const pire = Object.entries(J.rates).sort((a, b) => b[1] - a[1])[0], nb = A.badges(), suivant = RIVAUX[r.riv % RIVAUX.length][0]; const mat = J.mat || MINI[id].mat, extra = J.extra || ''; if (serieux && gagne && A.difficile(mat)) { gagneCrocs(10); s2 += '<p><b>Bonus matière difficile : +10 Crocs.</b></p>'; } A.mission(mat, serieux, id); A.releve(); const cr = J.cr; J = null; A.garde(); SON.fin();
    const R1 = id === 'parc' ? 'bonnes réponses' : id === 'frise' || id === 'rangs' ? 'cartes bien placées' : id === 'tir' ? 'buts' : id === 'pont' ? 'ponts du premier coup' : id === 'coffre' ? 'coffres ouverts du premier coup' : id === 'labo' ? 'expériences réussies' : id === 'verbes' ? 'verbes décodés' : id === 'redac' ? 'articles imprimés' : 'messages sauvés';
    if (gagne && serieux) confettis();
    montre(`<div class="page"><section class="carte fin"><h1>${gagne ? 'Victoire !' : moi === lui ? 'Match nul' : 'Battu de peu'}</h1><p class="final">${moi} <small>à</small> ${lui}</p>
    ${serieux ? `<p>${rec && moi ? `<b>Nouveau record : ${moi} ${R1}.</b> ` : r.rec ? `Ton record : ${r.rec} ${R1}. ` : ''}</p><p class="gain">${CROC}+${cr} Crocs</p><p>${gagne && id !== 'pirate' && id !== 'redac' && !extra ? ` Prochain adversaire : <b>${suivant}</b>.` : ''}</p>${s2}` : '<p>Trop de coups au hasard : cette partie ne compte pas et n’ouvre pas de surprise. La prochaine, tu la joues pour de vrai ?</p>'}
    ${extra}${A.trophees()}${nb.length ? `<p><b>Nouveau badge :</b> ${nb.join(', ')}</p>` : ''}${pire && pire[1] > 1 ? `<p>Le piège de cette partie : <b>${A.titre(pire[0])}</b>. ${btn('Voir l’astuce', `skill:${pire[0]}`, 'lien')}</p>` : ''}
    <div class="rang">${surprise}${btn('Dépenser mes Crocs', 'perso:tenues', 'doux')}${btn('Mission suivante', 'jouer', surprise ? 'doux' : 'gros')}${btn('Camp', 'accueil', 'lien')}</div></section>${A.jauge()}</div>`);
    dit(gagne ? 'Quelle partie ! Tu peux t’arrêter là, ou continuer l’expédition.' : 'Bien tenté. Tu peux t’arrêter là, ou continuer l’expédition.', '', gagne ? 'content' : 'malin');
  }
  actions.page = n => { const [t, dec, q, x] = DOSSIER[+n]; if (+n >= (S().dossier || 0)) return A.accueil(); montre(`<div class="page"><section class="carte"><h1>Page ${+n + 1} : ${t}</h1><div class="bd" style="grid-template-columns:minmax(0,560px)">${caseBD([dec, [q], [['', x]]])}</div><div class="rang">${btn('Retour', 'accueil', 'gros')}</div></section></div>`); dit('Garde ça pour toi. Enfin, pour nous.', '', 'surpris'); };
  actions.jeu = id => MINI[id] && A.permis(id) ? commence(id) : A.accueil();

  const ART = {
    labo: () => `<path d="M0 0H300V150H0z" fill="#5a2a6b"/><path d="M0 0H300V150H0z" fill="url(#trame)"/><path d="M100 66H200V134H100z" fill="#49b6e6"/><path d="M134 46h32v32h-32z" fill="#ffd21f" stroke="${ENCRE}" stroke-width="4"/><path d="M100 26V134H200V26" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><circle cx="120" cy="116" r="5" fill="#fff"/><circle cx="178" cy="104" r="7" fill="#fff"/>${tete('moi', 48, 30, 78)}${tete('sana', 252, 46, 92)}`,
    verbes: () => `<path d="M0 0H300V150H0z" fill="#17204d"/><path d="M0 0H300V150H0z" fill="url(#trame)"/><path d="M52 50h96v50H52z" fill="#2a5bd7" stroke="${ENCRE}" stroke-width="5"/><path d="M148 50h100v50H148l14-12-14-13 14-12z" fill="#e0233f" stroke="${ENCRE}" stroke-width="5" stroke-linejoin="round"/><text x="100" y="86" text-anchor="middle" font-family="Lexend,sans-serif" font-size="28" font-weight="600" fill="#fff">fin</text><text x="206" y="86" text-anchor="middle" font-family="Lexend,sans-serif" font-size="28" font-weight="600" fill="#fff">irent</text>`,
    tir: () => `<path d="M0 0H300V150H0z" fill="#17204d"/><path d="M0 92H300V150H0z" fill="#0b8f5a"/><path d="M50 104V26H250V104" fill="#ffffff18" stroke="#fff" stroke-width="7"/>${tete(RIVAUX[R('tir').riv % RIVAUX.length][1], 116, 34, 74)}<path d="M222 58l-60 76" stroke="#ffd21f" stroke-width="5" stroke-dasharray="8 7"/><circle cx="222" cy="54" r="15" fill="#fff" stroke="${ENCRE}" stroke-width="4"/><path d="M222 47l7 5-3 8h-8l-3-8z" fill="${ENCRE}"/>`,
    pont: () => `<path d="M0 0H300V150H0z" fill="#c2325a"/><path d="M0 110L70 40 130 96 210 20 300 100V150H0z" fill="#7a3a78"/><path d="M210 20l24 24-20 2-16 10z" fill="#fff"/><path d="M0 92H84L76 150H0zM226 92H300V150H234z" fill="#8fd3ee" stroke="${ENCRE}" stroke-width="5"/><path d="M84 92h56v13H84zM140 92h44v13h-44z" fill="#c98a4b" stroke="${ENCRE}" stroke-width="4"/>${tete('moi', 120, 14, 60)}`,
    pirate: () => `<path d="M0 0H300V150H0z" fill="#076563"/><path d="M0 0H300V150H0z" fill="url(#trame)"/><path d="M96 22h180v100H96z" fill="#120d24" stroke="#19c58a" stroke-width="5"/><path d="M114 48h60M188 48h66M114 72h40M214 72h40M114 96h90" stroke="#19c58a" stroke-width="8"/><path d="M166 72h34" stroke="#ff4d67" stroke-width="12"/><circle cx="183" cy="72" r="25" fill="none" stroke="#ffd21f" stroke-width="6"/><path d="M200 91l18 22" stroke="#ffd21f" stroke-width="9"/>${tete('sana', 52, 46, 104)}`
  };
  ART.frise = () => `<path d="M0 0H300V150H0z" fill="#076563"/><path d="M0 0H300V150H0z" fill="url(#trame)"/><path d="M14 112H286" stroke="#fff" stroke-width="7"/><path d="M50 100v24M120 100v24M190 100v24M256 100v24" stroke="#fff" stroke-width="5"/><path d="M30 90l20-44 20 44z" fill="#ffd21f" stroke="${ENCRE}" stroke-width="5"/><path d="M98 90V56h44v34M94 56l26-18 26 18z" fill="#fff" stroke="${ENCRE}" stroke-width="5"/><path d="M110 62v28M120 62v28M130 62v28" stroke="${ENCRE}" stroke-width="4"/>${tete('moi', 190, 14, 62)}<circle cx="256" cy="66" r="24" fill="#8d9bc4" stroke="${ENCRE}" stroke-width="5"/><path d="M256 52v14l10 8" stroke="${ENCRE}" stroke-width="5" fill="none"/>`;
  ART.pays = () => `<path d="M0 0H300V150H0z" fill="#17204d"/><path d="M0 0H300V150H0z" fill="url(#trame)"/><circle cx="150" cy="80" r="60" fill="#5cc8ee" stroke="${ENCRE}" stroke-width="5"/><path d="M112 50q22-20 42-8l4 20-22 14-4 24-20-14zM156 84q24-14 40 2 0 24-22 40-14-10-18-42z" fill="#19c58a" stroke="${ENCRE}" stroke-width="4"/><path d="M196 62q0-26 24-26t24 26q0 18-24 42-24-24-24-42z" fill="#e0233f" stroke="${ENCRE}" stroke-width="5"/><circle cx="220" cy="60" r="9" fill="#fff"/><path d="M40 112q40-50 90-34t86 24" fill="none" stroke="#ffd21f" stroke-width="5" stroke-dasharray="9 8"/>${tete('moi', 44, 62, 62)}`;
  ART.rangs = () => `<path d="M0 0H300V150H0z" fill="#26306a"/><circle cx="92" cy="76" r="56" fill="#5cc8ee" stroke="${ENCRE}" stroke-width="5"/><path d="M58 44q20-16 36-8l6 18-20 14-6 22-16-12zM98 78q22-12 36 2 2 22-20 36-14-10-16-38zM108 36l24 10 6 16-18-4z" fill="#19c58a" stroke="${ENCRE}" stroke-width="4"/><path d="M176 128V96h30v32zM212 128V70h30v58zM248 128V34h30v94z" fill="#ffd21f" stroke="${ENCRE}" stroke-width="5"/>`;
  ART.redac = () => `<path d="M0 0H300V150H0z" fill="#c2325a"/><path d="M0 0H300V150H0z" fill="url(#trame)"/><path d="M92 16L214 8 224 138 100 146z" fill="#fff8e6" stroke="${ENCRE}" stroke-width="5" stroke-linejoin="round"/><text x="157" y="42" text-anchor="middle" transform="rotate(-4 157 42)" font-family="Bangers,sans-serif" font-size="27" fill="${ENCRE}">THE NEWS</text><path d="M108 56l98-7M110 72l38-3M110 86l38-3M112 100l38-3M113 114l90-7M114 128l60-5" stroke="#8a7fb0" stroke-width="6"/><path d="M160 66l44-3 2 30-44 3z" fill="#49b6e6" stroke="${ENCRE}" stroke-width="4"/><path d="M110 86l38-3" stroke="#e0233f" stroke-width="7"/>${tete('maude', 48, 46, 88)}${tete('moi', 258, 30, 78)}`;
  ART.coffre = () => `<path d="M0 0H300V150H0z" fill="#522a86"/><path d="M0 0H300V150H0z" fill="url(#trame)"/><rect x="122" y="16" width="140" height="118" rx="10" fill="#7d8bb8" stroke="${ENCRE}" stroke-width="6"/><circle cx="192" cy="75" r="32" fill="#ffd21f" stroke="${ENCRE}" stroke-width="6"/><path d="M192 32v86M149 75h86" stroke="${ENCRE}" stroke-width="8"/><circle cx="192" cy="75" r="10" fill="#e0233f" stroke="${ENCRE}" stroke-width="5"/>${tete('moi', 62, 24, 84)}`;
  ART.parc = () => `<path d="M0 0H300V150H0z" fill="#f26a1b"/><path d="M0 150L90 60 130 92 214 14 300 120V150z" fill="#33406b" stroke="${ENCRE}" stroke-width="5"/><path d="M214 14l34 42-20 2-14 12-26-12z" fill="#fff"/><path d="M214 14V-10l26 10-26 10" fill="#e0233f" stroke="${ENCRE}" stroke-width="4"/><path d="M40 128L96 92 140 104 196 54" stroke="#ffd21f" stroke-width="6" stroke-dasharray="12 8" fill="none"/>${tete('moi', 132, 26, 62)}`;
  return { stop: () => { J = null; }, commence, finir: o => { J = { rates: {}, cr: 0, pts: 0, ...o }; termine(); }, rival: () => RIVAUX[(S().parties || 0) % RIVAUX.length], tete: (q, x, y, w) => tete(q, x, y, w), get partie() { return J; },
    cartes(L) { // L = [[action, art, titre, texte, note]] : deux missions de la même matière
      return `<div class="missions deux">${L.map(([a, art, t, x, n]) => `<button data-a="${a}"><svg viewBox="0 0 300 150" aria-hidden="true">${TRAME}${ART[art]()}</svg><b>${t}</b><span>${x}</span><small>${n}</small></button>`).join('')}</div>`;
    } };
}
