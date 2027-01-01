'use strict';
{
/* ========== État enregistré sur l'appareil ========== */
const CLE = 'altitude.cm1.v1', VIDE = () => ({ v: 1, p: 'cm1', mat: 'maths', xp: 0, sk: {}, test: {}, rev: [], histo: [], jours: [], badges: {}, quest: [], temps: 0, corr: 0, plus: {}, serie: 0, record: 0, sem: {}, recSem: 0, muet: false, sess: null, debut: null });
let st = VIDE(), memoire = true;
try { const s = JSON.parse(localStorage.getItem(CLE)); if (s && s.v === 1) st = { ...st, ...s }; } catch (e) { memoire = false; }
const garde = () => { try { localStorage.setItem(CLE, JSON.stringify(st)); } catch (e) { memoire = false; } };

const P = () => PARCOURS.find(p => p.id === st.p) || PARCOURS[0];
const MAT = id => P().matieres.find(m => m.id === id);
const toutes = () => P().matieres.flatMap(m => m.skills.map(s => ({ ...s, cle: m.id + '.' + s.id, mat: m.id })));
const SK = {}; PARCOURS.forEach(p => p.matieres.forEach(m => m.skills.forEach(s => SK[m.id + '.' + s.id] = s)));
const etat = c => st.sk[c] || (st.sk[c] = { m: null, ok: false, pret: null, lecon: false, n: 0, r: 0, h: 0 });
const lis = c => st.sk[c] || { m: null, ok: false, pret: null, lecon: false, n: 0, r: 0, h: 0 };
const jour = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const dans = n => { const d = new Date(); d.setDate(d.getDate() + n); return jour(d); };
const lundi = () => { const d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return jour(d); };
const dateFr = s => { const [a, m, j] = s.split('-'); return `${+j}/${m}/${a}`; };
const graine = () => Math.floor(Math.random() * 2147483647);
const pl = (n, s, p = s + 's') => `${n} ${n > 1 ? p : s}`;

/* ========== Mise à niveau d'une ancienne progression : rien n'est effacé ==========
   Résultats venus du seul test = estimation (est), que le jeu corrige vite. Étapes déjà faites = Crocs de départ. */
let cadeau = 0;
function migre() {
  if (st.alt === undefined && st.sk) { const v = ['maths', 'francais'].map(m => indice(m) || 0); st.alt = Math.round((v[0] + v[1]) / 2 * 48); } // ajout de matières : on garde l'altitude acquise
  if (!st.v2) { st.v2 = 1; for (const c in st.sk) { const e = st.sk[c]; if (e.m !== null && !e.n && !e.ok) e.est = 4; } }
  if (typeof st.crocs !== 'number') { st.crocs = Object.values(st.sk).reduce((a, e) => a + (e.m !== null ? 10 : 0) + (e.lecon ? 15 : 0) + (e.ok ? 30 : 0), 0) + Object.values(st.test).flat().length * 10; cadeau = st.crocs; }
  st.sk && Object.keys(AVATARS).includes(st.av) || delete st.av;
}
const crocs = n => { st.crocs += n; return n; };

/* ========== Niveau ==========
   m (0 à 100) = maîtrise d'une notion. Elle ne dépasse 80 dans l'indice que si la notion est CONFIRMÉE,
   c'est-à-dire réussie à nouveau au moins 3 jours plus tard. */
const ACQUIS = 70, PLAFOND = 80, CONFIRME = 3;
const valeur = c => { const e = lis(c); return e.m === null ? 0 : Math.min(e.m, e.ok ? 100 : PLAFOND); };
const indice = mat => { const l = MAT(mat).skills.map(s => mat + '.' + s.id); return l.every(c => lis(c).m === null) ? null : Math.round(l.reduce((a, c) => a + valeur(c), 0) / l.length); };
const palier = i => i === null ? 'à évaluer' : i < 35 ? 'bases de CE2 à consolider' : i < 55 ? 'niveau CM1 en construction' : i < 75 ? 'bon niveau de CM1' : 'niveau CM1 solide';
const altitude = () => { const v = P().matieres.map(m => indice(m.id) || 0); st.alt = Math.max(st.alt || 0, Math.round(v.reduce((a, b) => a + b, 0) / v.length * 48)); return st.alt; }; // 4 800 m au sommet ; l'altitude atteinte ne redescend jamais
function regle(c) { const e = etat(c); if (e.m >= ACQUIS && !e.ok && !e.pret) e.pret = dans(CONFIRME); if (e.m < ACQUIS && !e.ok) e.pret = null; }
function monte(c, d, juste, aide) { // rend le gain de maîtrise
  const e = etat(c), a = e.m ?? 15, haut = [0, 45, 78, SK[c].q[4] ? 92 : 100, 100][d], bas = [0, 0, 20, 40, 75][d];
  e.m = juste ? (a < haut ? a + (haut - a) * (aide ? .1 : .22) : a) : (a > bas ? a - (a - bas) * .15 : a);
  e.n++; if (juste) e.r++; regle(c); return Math.max(0, e.m - a);
}
/* Réponse donnée dans un mini-jeu. Le jeu seul ne dépasse pas 80 : la leçon et la confirmation font le reste. */
function noteJeu(c, d, juste, o) {
  const e = etat(c); st.temps += Math.min(o.ms, 60000) / 1000; if (!st.debut) st.debut = jour(); if (o.alea) { e.h++; return 0; }
  if (e.est && !o.aide) { const but = (juste ? [0, 45, 75, 88, 90] : [0, 10, 30, 50, 70])[d]; if (juste ? but > e.m : but < e.m) e.m = Math.min(Math.max(e.m, PLAFOND), e.m + (but - e.m) * .35); e.est--; e.n++; if (juste) e.r++; regle(c); if (!e.est) delete e.est; }
  else { const a = e.m; monte(c, d, juste, o.aide); if (juste && e.m > PLAFOND) e.m = Math.max(a ?? 0, PLAFOND); }
  if (juste) semaine().corr += o.aide ? 1 : 0; return juste ? points(5 * d) : 0;
}
function depart(id) { // première partie : on part un peu en dessous de ce que l'on croit savoir
  const l = ({ coffre: ['maths.mental'], tir: ['maths.fractions', 'maths.decimaux'], pont: ['maths.calcul'], pirate: ['francais.homophones', 'francais.accords', 'francais.passecompose'], frise: ['histoire.origines', 'histoire.neolithique', 'histoire.ecriture'], rangs: ['geo.monde', 'geo.contraintes'], redac: ['anglais.be', 'anglais.present', 'anglais.spelling'], labo: ['sciences.matiere', 'sciences.densite', 'sciences.melanges'], verbes: ['francais.present', 'francais.imparfait', 'francais.recit', 'francais.passecompose'] }[id] || []).map(lis).filter(e => e.m !== null); if (!l.length) return 1.6;
  const m = l.reduce((a, e) => a + e.m, 0) / l.length; return Math.min(l.some(e => e.est) ? 2 : 3, m < 35 ? 1 : m < 65 ? 2 : 3);
}
function releve() {
  const j = jour(), l = { j }; P().matieres.forEach(m => l[m.id] = indice(m.id));
  st.histo = st.histo.filter(x => x.j !== j).concat(l); if (!st.jours.includes(j)) st.jours.push(j);
}
const semaine = () => { const l = lundi(); if (st.sem.l !== l) { st.recSem = Math.max(st.recSem, st.sem.pts || 0); st.sem = { l, pts: 0, corr: 0, lec: 0, rev: 0 }; } return st.sem; };
const points = n => { n = Math.round(n); st.xp += n; semaine().pts += n; return n; };

const BADGES = [
  ['depart', 'Premier bivouac', 'Terminer une première mission', () => st.parties > 0 || Object.values(st.test).some(t => t.length)],
  ['rebond', 'Rebond', 'Réussir 5 questions après s’être trompé', () => st.corr >= 5],
  ['rebond2', 'Grand rebond', 'Réussir 25 questions après s’être trompé', () => st.corr >= 25],
  ['solide', 'Prise solide', 'Confirmer une notion quelques jours après', () => toutes().some(s => lis(s.cle).ok)],
  ['cordee', 'Cordée', 'Confirmer 5 notions', () => toutes().filter(s => lis(s.cle).ok).length >= 5],
  ['curieux', 'Curieux', 'Lire 5 « pour aller plus loin »', () => Object.keys(st.plus).length >= 5],
  ['fidele', 'Sept bivouacs', 'Venir 7 jours, même pas à la suite', () => st.jours.length >= 7],
  ['seul', 'Sans corde', '10 bonnes réponses de suite sans indice', () => st.record >= 10],
  ['maths', 'Sommet des maths', 'Confirmer toutes les notions de maths', () => MAT('maths').skills.every(s => lis('maths.' + s.id).ok)],
  ['francais', 'Sommet du français', 'Confirmer toutes les notions de français', () => MAT('francais').skills.every(s => lis('francais.' + s.id).ok)]
];
const badges = () => BADGES.filter(([id, , , f]) => !st.badges[id] && f()).map(([id, n]) => { st.badges[id] = jour(); return n; });

migre();

/* ========== Dessins ========== */

/* ========== Écran ========== */
const $ = s => document.querySelector(s), vue = $('#vue');
const actions = {}; // data-a="nom:argument"
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const [n, ...r] = b.dataset.a.split(':'); actions[n]?.(r.join(':'), b); });
function montre(html, haut = true) { vue.innerHTML = typo(html); if (haut) { scrollTo(0, 0); vue.focus({ preventScroll: true }); } entete(); }
let JX = null, BQ = null, AR = null;
const occupe = () => !!(sess || JX?.partie || AR?.partie);
function entete() {
  $('#haut').innerHTML = `<b>Altitude</b><span>${fr(altitude())} m <small>d’altitude</small></span><button class="bourse" data-a="perso:tenues" ${occupe() ? 'disabled' : ''} aria-label="${st.crocs} Crocs, ouvrir mon perso">${CROC}${fr(st.crocs)}</button><button class="mode" data-a="guide" ${AR?.partie ? 'disabled' : ''} aria-label="Mode d’emploi">?</button><button data-a="parent">Espace parent</button>`;
}
function dit(html, boutons = '', mine = 'malin') { // le compagnon, toujours visible, réductible
  $('#pic').innerHTML = `<button data-a="muet" aria-label="${st.muet ? 'Ouvrir' : 'Réduire'} les messages de Pandy">${LEO(mine)}</button>` + (st.muet ? '' : `<div class="bulle"><div>${typo(html)}</div>${boutons ? `<div class="rang">${boutons}</div>` : ''}</div>`);
  dit.d = [html, boutons, mine];
}
actions.muet = () => { st.muet = !st.muet; garde(); dit(...dit.d); };
const btn = (t, a, c = '') => `<button class="${c}" data-a="${a}">${t}</button>`;
const typo = h => h.replace(/ ([!?:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); // espaces insécables
const visu = v => v ? `<div class="vis">${v}</div>` : '';

/* ---------- Accueil ---------- */
const DUREE = 4; // missions de test par matière, courtes (environ 5 minutes)
const DABORD = { maths: ['grands', 'mental', 'calcul', 'fractions'], francais: ['lecture', 'sujet', 'homophones'] }; // notions sondées en premier
const DOUBLE = ['francais.lecture']; // deux bonnes réponses par niveau : la lecture ne se juge pas sur une seule question
const mission = (mat, k) => { const L = MAT(mat).skills.map(s => s.id), o = [...DABORD[mat] || [], ...L.filter(x => !(DABORD[mat] || []).includes(x))].map(x => mat + '.' + x), b = i => Math.round(i * o.length / DUREE); return o.slice(b(k), b(k + 1)); };
const testFait = mat => (st.test[mat] || []).length >= DUREE;
const aRevoir = () => st.rev.filter(r => r.due <= jour() && SK[r.s]);
const aConfirmer = mat => MAT(mat).skills.map(s => mat + '.' + s.id).filter(c => { const e = lis(c); return e.pret && !e.ok && e.pret <= jour(); });
function prochaine(mat) {
  const l = MAT(mat).skills.map(s => mat + '.' + s.id);
  return l.find(c => lis(c).m === null || lis(c).m < 35) || l.find(c => lis(c).m < ACQUIS) || l.find(c => !lis(c).pret && !lis(c).ok) || l.slice().sort((a, b) => valeur(a) - valeur(b))[0];
}
/* ---------- Mode d'emploi, présenté par Pandy : une fois au début, puis avec le bouton « ? » ---------- */
function guide() {
  $('#guide')?.remove(); const n = AR.nb(), min = AR.minutes(), c = (x, t, d) => `<li><svg viewBox="0 0 200 110" aria-hidden="true">${x}</svg><div><b>${t}</b><p>${d}</p></div></li>`, e = `stroke="${ENCRE}" stroke-width="4" stroke-linejoin="round"`, tx = (x, y, t, s = 20, f = ENCRE) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="600" fill="${f}">${t}</text>`, fond = f => `<path d="M0 0H200V110H0z" fill="${f}"/>`;
  const D = document.createElement('dialog'); D.id = 'guide'; D.innerHTML = typo(`<div class="tete"><svg viewBox="0 0 200 204" aria-hidden="true">${LEO_DESSIN('content')}</svg><h1>Comment on joue ?</h1></div><ol>
  ${c(fond('#33406b') + `<rect x="22" y="14" width="156" height="30" rx="5" fill="#ffd21f" ${e}/>${tx(100, 36, 'Matière du jour', 17)}<rect x="22" y="56" width="72" height="42" rx="5" fill="#fff" ${e}/><rect x="106" y="56" width="72" height="42" rx="5" fill="#fff" ${e}/>${tx(58, 85, '1')}${tx(142, 85, '2')}`, 'Choisis ta mission', 'Le jeu choisit la matière. Toi, tu choisis une mission parmi les deux.')}
  ${min ? c(fond('#5a2a6b') + `${[...Array(Math.min(n, 6)).keys()].map(i => `<circle cx="${20 + i * 20}" cy="55" r="9" fill="#19c58a" ${e}/>`).join('')}<path d="M${24 + Math.min(n, 6) * 20} 55h14m-8-9l10 9-10 9" fill="none" stroke="#fff" stroke-width="5"/><rect x="156" y="26" width="36" height="58" rx="5" fill="#ffd21f" ${e}/><rect x="162" y="34" width="24" height="20" fill="#17204d"/><circle cx="174" cy="68" r="5" fill="#e0233f"/>`, 'Ouvre l’arcade', `${n} missions et ${AR.effort()} minutes de vrai travail : tu gagnes ${min} minutes d’arcade. Joue-les quand tu veux avec le bouton « Arcade ». Ta réserve va jusqu’à ${AR.reserve()} minutes.`) : ''}
  ${c(fond('#0b8f5a') + `<rect x="18" y="32" width="164" height="46" rx="8" fill="#fff" ${e}/>${tx(100, 62, 'Explique-moi', 20)}`, 'Bloqué ? Demande !', 'Le bouton « Explique-moi » montre comment faire. Appuie encore pour une autre explication. Dans les questions, touche « Explique autrement ».')}
  ${c(fond('#c2325a') + `<svg x="18" y="18" width="70" height="74" viewBox="${CROC.match(/viewBox="([^"]+)"/)[1]}">${CROC.replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg><path d="M104 88V54l34-28 34 28v34z" fill="#ffd21f" ${e}/><path d="M128 88V64h20v24" fill="#8a5a00" ${e}/>`, 'Gagne des Crocs', 'Réussis tes missions pour gagner des Crocs. Ils servent à habiller ton perso et à décorer ta maison. Répondre au hasard ne rapporte rien.')}
  ${c(fond('#2a5bd7') + `<path d="M0 110L70 30l34 40 30-26 66 66z" fill="#33406b" ${e}/><path d="M70 30l16 19-10 4-8-6-12 6z" fill="#fff"/><path d="M30 84l26-14 24 10 30-16" fill="none" stroke="#ffd21f" stroke-width="5" stroke-dasharray="8 7"/>`, 'Entraîne-toi librement', '« La montagne », plus bas, contient toutes les notions. Tu choisis ce que tu veux, mais cela ne rapporte pas de Crocs.')}
  </ol><p class="fin-guide">Pour revoir cette page, touche le bouton <b>?</b> en haut.</p><div class="rang"><button class="gros" data-a="guideok">C’est compris</button></div>`);
  document.body.append(D); D.addEventListener('close', () => { st.guide = 1; garde(); D.remove(); }); D.showModal(); D.scrollTop = 0;
}
actions.guide = () => guide(); actions.guideok = () => { st.guide = 1; garde(); $('#guide')?.close(); };
function accueil() {
  JX.stop(); AR.stop(); AR.oublie(); if (!st.av) { sess = null; return BQ.entree(); }
  sess = null; st.sess = null; semaine(); AR.credite(); garde();
  const mat = st.mat, M = MAT(mat), rev = aRevoir(), conf = aConfirmer(mat), T = (st.test[mat] || []).length, pro = prochaine(mat);
  let b;
  const S = st.sem, page = st.dossier || 0, q = (n, max, txt) => `<div class="${n >= max ? '' : 'non'}"><b>${Math.min(n, max)} / ${max}</b>${txt}</div>`;
  montre(`<div class="cap"><button class="moi" data-a="perso:tenues" aria-label="Mon perso">${BQ.svg()}</button><div><h1>${MAT(courante()).nom}</h1><p>Mission ${AR.exp().m + 1}${AR.exp().m < AR.nb() ? ` sur ${AR.nb()}` : ''} de ton expédition. Choisis une des deux.</p><p class="etapes">${AR.exp().plan.slice(0, Math.max(AR.nb(), AR.exp().m + 1)).map((m, i) => `<span class="${i < AR.exp().m ? 'fait' : i === AR.exp().m ? 'ici' : ''}">${MAT(m).nom}</span>`).join('')}</p><div class="rang">${btn('Mon perso', 'perso:tenues')}${btn('Ma maison', 'perso:maison')}${btn(st.son === false ? 'Son coupé' : 'Son activé', 'son')}${AR.bouton()}</div></div></div>
  ${JX.cartes(options())}
  ${AR.jauge()}
  ${rev.length || conf.length ? `<div class="vite"><b>Défi express, 2 minutes :</b>${conf.length ? btn(`Confirmer : ${SK[conf[0]].titre} (40 Crocs)`, `conf:${conf[0]}`) : ''}${rev.length ? btn(`Corriger mes erreurs (${rev.length})`, 'rev') : ''}</div>` : ''}
  <div class="page"><section class="carte"><h2>Le mystère de l’observatoire</h2><p>Chaque partie sérieuse ouvre un épisode, ou une page du dossier secret.</p><div class="eps">${HISTOIRE.map((e, i) => i < ouverts() ? `<button class="${st.lu?.[i] ? 'doux' : 'neuf'}" data-a="episode:${i}"><b>${i + 1}. ${e.titre}</b>${st.lu?.[i] ? 'Relire' : 'Nouveau'}</button>` : `<div><b>${i + 1}. ?</b>dans ${pl(ROUTE[i] - (st.parties || 0), 'partie')}</div>`).join('')}</div>
  ${page ? `<p style="margin:16px 0 8px"><b>Dossier secret, ${pl(page, 'page')} sur ${DOSSIER.length}</b></p><div class="pages">${DOSSIER.slice(0, page).map((x, i) => `<button data-a="page:${i}">${i + 1}. ${x[0]}</button>`).join('')}</div>` : ''}</section></div>
  <div class="cap bas"><div><h1>La montagne</h1><p>Toutes les notions, pour t’entraîner librement, sans Crocs. Conseil : <b>${SK[pro].titre}</b>.</p></div><div class="rang" style="margin:0">${btn('J’y vais', `skill:${pro}`)}</div></div>
  <div class="onglets">${P().matieres.map(m => `<button data-a="mat:${m.id}" aria-pressed="${m.id === mat}">${m.nom}</button>`).join('')}</div>
  <div id="carte"></div>
  <div class="cle"><span><i></i>à découvrir</span><span><i style="background:#ffd21f"></i>en cours</span><span><i style="background:#19c58a"></i>confirmée, balise allumée</span></div>
  <div class="page"><section class="carte"><h2>Quêtes de la semaine</h2><div class="badges">${q(S.corr, 5, 'erreurs comprises, puis réussies')}${q(S.lec, 2, 'leçons suivies en entier')}${q(S.rev, 2, 'révisions ou confirmations')}</div></section>
  <section class="carte"><h2>Badges</h2><div class="badges">${BADGES.map(([id, n, d]) => `<div class="${st.badges[id] ? '' : 'non'}"><b>${n}</b>${d}</div>`).join('')}</div></section></div>`);
  carte(mat, pro);
  if (!st.guide) guide();
  const rep = st.quest.find(k => k.rep && !k.vu);
  if (rep) dit(`<b>Un parent a répondu à ta question !</b><p>${esc(rep.t)}</p><p>${esc(rep.rep)}</p>`, btn('Compris', `vu:${st.quest.indexOf(rep)}`));
  else if (cadeau) { dit(`<b>Tes étapes déjà faites te rapportent ${cadeau} Crocs !</b><p>J’ai tout changé : plus besoin de finir le test. Joue, et équipe ton perso.</p>`, btn('Voir mon perso', 'perso:tenues'), 'content'); cadeau = 0; }
  else dit(st.parties ? rev.length ? 'Une mission, ou un défi express pour corriger tes erreurs ? Ça rapporte plus de Crocs.' : 'Nouvelle mission ! Chaque expédition mélange les matières.' : 'Salut, moi c’est Pandy Panda ! Une expédition, c’est plusieurs missions dans des matières différentes. Choisis la première.');
}
actions.vu = i => { st.quest[i].vu = true; garde(); accueil(); };
actions.mat = m => { const y = scrollY; st.mat = m; accueil(); scrollTo(0, y); };
actions.accueil = accueil;
function carte(mat, pro) {
  const el = $('#carte'), W = el.clientWidth, L = MAT(mat).skills, cols = W < 560 ? 2 : W < 900 ? 4 : 5, lig = Math.ceil(L.length / cols), H = lig * 156 + 110, large = Math.min(W - 24, 1000);
  const pos = L.map((s, i) => { const r = Math.floor(i / cols), c = i % cols, k = r % 2 ? cols - 1 - c : c; return [(W - large) / 2 + large * (k + .5) / cols, H - 122 - r * 156 - (k % 2) * 22]; });
  el.style.height = H + 'px';
  const X = f => f * W, Y = f => f * H, pic = (x, y, l, c1, c2) => `<path d="M${X(x - l)} ${H}L${X(x)} ${Y(y)}L${X(x + l)} ${H}z" fill="${c1}"/><path d="M${X(x)} ${Y(y)}L${X(x + l)} ${H}H${X(x + l * .1)}L${X(x + l * .12)} ${Y(y + .38)}L${X(x - l * .02)} ${Y(y + .2)}z" fill="${c2}"/><path d="M${X(x)} ${Y(y)}L${X(x - l * .2)} ${Y(y + (1 - y) * .2)}L${X(x - l * .07)} ${Y(y + (1 - y) * .16)}L${X(x)} ${Y(y + (1 - y) * .24)}L${X(x + l * .08)} ${Y(y + (1 - y) * .15)}L${X(x + l * .2)} ${Y(y + (1 - y) * .2)}z" fill="#fff"/>`;
  const sx = W * .5, sy = 84, k = f => f * W;
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">${TRAME}<path d="M0 0H${W}V${H}H0z" fill="#17204d"/><path d="M0 ${H * .2}Q${k(.5)} ${H * .1} ${W} ${H * .24}V${H}H0z" fill="#5a2a6b"/><path d="M0 ${H * .36}Q${k(.5)} ${H * .28} ${W} ${H * .4}V${H}H0z" fill="#c2325a"/><path d="M0 ${H * .52}Q${k(.5)} ${H * .46} ${W} ${H * .56}V${H}H0z" fill="#f26a1b"/><circle cx="${k(.86)}" cy="${H * .5}" r="${Math.min(70, W * .1)}" fill="#ffd21f"/><g fill="#fff">${[.06, .15, .27, .36, .66, .78, .9, .96].map((x, i) => `<circle cx="${k(x)}" cy="${16 + i * 37 % 90}" r="2"/>`).join('')}</g>
  <g transform="translate(0 ${H * .22}) scale(${W / 300} ${H * .78 / 200})">${MONT(28, 40, 110, '#7a3a78', '#5a2a6b')}${MONT(276, 60, 100, '#7a3a78', '#5a2a6b')}</g><g transform="translate(0 ${sy}) scale(${W / 300} ${(H - sy) / 200})">${MONT(150, 0, 210, '#33406b', '#253057', 1)}<path d="M0 200V180L40 172 84 184 140 174 196 186 250 174 300 182V200z" fill="#120d24"/></g>${COUPOLE(sx, sy + 8, W < 560 ? .8 : 1.15, toutes().filter(s => lis(s.cle).ok).length > 0 || ouverts() > 0)}<polyline points="${pos.map(p => p.join()).join(' ')}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 10"/></svg>` +
    L.map((s, i) => { const c = mat + '.' + s.id, e = lis(c), ici = testFait(mat) && c === pro; return `<button class="noeud ${e.ok ? 'ok' : ici ? 'ici' : e.m !== null ? 'mi' : ''}" style="left:${pos[i][0]}px;top:${pos[i][1]}px" data-a="skill:${c}" aria-label="${s.titre}, ${e.ok ? 'confirmée' : e.m === null ? 'à découvrir' : 'maîtrise ' + Math.round(valeur(c)) + ' sur 100'}"><i>${e.m === null ? i + 1 : Math.round(valeur(c))}</i><span>${s.titre}</span></button>`; }).join('');
}
let larg = innerWidth; addEventListener('resize', () => { if (innerWidth !== larg && $('#carte')) { larg = innerWidth; carte(st.mat, prochaine(st.mat)); } });

/* ---------- Histoire : un épisode se débloque quand des notions sont acquises (70 ou plus) ---------- */
const acquises = () => toutes().filter(s => { const e = lis(s.cle); return e.ok || (e.lecon && e.m >= ACQUIS); }).length; // leçon suivie et réussie : le test seul n'ouvre pas la suite
const ouverts = () => Object.values(st.test).some(t => t.length) || st.parties ? HISTOIRE.filter((e, i) => acquises() >= e.faut || (st.parties || 0) >= ROUTE[i]).length : 0;
actions.episode = n => {
  const e = HISTOIRE[+n]; if (+n >= ouverts()) return accueil(); st.lu = { ...st.lu, [n]: 1 }; garde();
  const suiv = HISTOIRE[+n + 1], reste = suiv && ouverts() <= +n + 1 ? ROUTE[+n + 1] - (st.parties || 0) : 0;
  montre(`<div class="page" style="max-width:960px"><section class="carte"><h1>Épisode ${+n + 1} : ${e.titre}</h1><div class="bd">${e.cases.map(caseBD).join('')}</div><p><b>${e.fin}</b></p><label for="txte"><b>À toi d’écrire :</b> ${e.ecris}</label><p class="note">Facultatif. Ton texte va dans l’espace parent, sans note.</p><textarea id="txte" maxlength="2000" spellcheck="false">${esc(st.textes?.[n] || '')}</textarea><div class="rang">${btn('Garder mon texte', `texte:${n}`, 'doux')}${suiv && reste <= 0 ? btn('Épisode suivant', `episode:${+n + 1}`, 'gros') + btn('Retour à la montagne', 'accueil', 'lien') : btn('Retour à la montagne', 'accueil', 'gros')}</div></section></div>`);
  dit(!suiv ? 'Fin de la saison 1… mais je flaire une suite.' : reste <= 0 ? 'Attends, la suite est déjà là !' : `L’épisode suivant s’ouvre dans ${pl(reste, 'partie')}. Je veux savoir, moi aussi !`, '', 'surpris');
};

actions.texte = (n, b) => { st.textes = { ...st.textes, [n]: $('#txte').value.trim() }; garde(); b.textContent = 'Texte gardé'; };

/* ---------- Leçon ---------- */
actions.skill = c => {
  const s = SK[c], e = lis(c);
  montre(`<div class="page"><section class="carte"><h1>${s.titre}</h1>${planche(BD[c])}<p>${PLUS[c][0]}</p>
  <div class="rang">${btn('Lire la leçon', `lecon:${c}:0`, 'gros')}${e.lecon || e.m >= 35 ? btn('M’entraîner', `pratique:${c}`, 'doux') : ''}${btn('Retour à la montagne', 'accueil', 'lien')}</div></section></div>`);
  dit(e.m === null ? 'Nouvelle notion ! Commence par la leçon, elle est courte.' : e.ok ? 'Notion confirmée. Tu peux toujours t’entraîner pour rester en forme.' : e.pret ? `Bien joué. Reviens à partir du ${dateFr(e.pret)} pour la confirmer.` : 'Zou s’est encore trompée. Tu vois où ?');
};
actions.lecon = a => {
  const k = a.lastIndexOf(':'), c = a.slice(0, k), i = +a.slice(k + 1), s = SK[c], L = s.lecon, fin = i === L.length - 1;
  montre(`<div class="page"><div class="jauge"><i style="width:${(i + 1) / L.length * 100}%"></i></div><section class="carte"><h2>${L[i][0]}</h2><p>${L[i][1]}</p>${visu(L[i][2])}
  <div class="rang">${fin ? btn('À moi de jouer', `finlecon:${c}`, 'gros') : btn('Suite', `lecon:${c}:${i + 1}`, 'gros')}${i ? btn('Revenir', `lecon:${c}:${i - 1}`, 'doux') : ''}</div></section></div>`);
  dit('Prends ton temps. Si ce n’est pas clair, je peux l’expliquer autrement.', btn('Explique-moi autrement', `autre:${c}`) + btn('Demander à un parent', `demande:${c}`));
};
actions.autre = c => { const [t, x, v] = SK[c].autre; if (sess && sess.mode !== 'test') sess.aide = true; dit(`<b>${t}</b><p>${x}</p>${visu(v)}`, btn('Demander à un parent', `demande:${c}`)); };
actions.finlecon = c => { etat(c).lecon = true; semaine(); st.sem.lecEnCours = c; actions.pratique(c); };

/* ---------- Choisir une question ---------- */
const fabrique = r => { const g = SK[r.s]?.q[r.d]?.[r.t]; return g ? { ...r, ...g(hasard(r.g)) } : null; };
function tire(s, d, deja = [], sansQcm = false) {
  const G = SK[s].q[d]; let best = null;
  for (let k = 0; k < 30; k++) {
    const r = { s, d, t: Math.floor(Math.random() * G.length), g: graine() }, q = fabrique(r), id = s + d + r.t, empreinte = q.q + (q.vis || '') + (q.mots || []).join();
    const note = (deja.includes(empreinte) ? 9 : 0) + deja.filter(x => x === id).length * 2 + (q.type === 'qcm' ? (sansQcm ? 6 : 1) : 0);
    if (!best || note < best.note) best = { ...r, note, id, empreinte };
    if (!note) break;
  }
  return best;
}
const niveauDe = c => { const m = lis(c).m ?? 15; return m < 35 ? 1 : m < 65 ? 2 : m < 84 || !SK[c].q[4] ? 3 : 4; };

/* ---------- Choix de la matière : le jeu décide, selon les besoins et le temps écoulé ---------- */
const vise = mat => (MI_ANNEE[mat] || MAT(mat).skills.map(s => s.id)).map(s => mat + '.' + s), acquis = c => { const e = lis(c); return e.ok || (e.m >= ACQUIS && !e.est); };
const besoin = mat => { const L = vise(mat); return L.filter(c => !acquis(c)).length / L.length; };
const difficile = mat => { const L = P().matieres.map(m => m.id).filter(m => indice(m) !== null).sort((a, b) => besoin(b) - besoin(a) || indice(a) - indice(b)); return L.length > 1 && L[0] === mat; };
function plan(k) { // matière de la mission k de l'expédition ; aucune répétition tant qu'il reste des matières
  const e = AR.exp(), M = P().matieres.map(m => m.id); e.plan = (e.plan || []).filter(m => M.includes(m));
  while (e.plan.length <= Math.max(k, AR.nb() - 1)) {
    const n = Math.floor(e.plan.length / M.length) * M.length, pris = e.plan.slice(n), der = e.plan[e.plan.length - 1], note = m => { const t = st.derMat?.[m]?.[0], j = t ? (Date.now() - t) / 864e5 : 4; return besoin(m) + Math.min(j, 4) * .5 + Math.random() * .3; };
    e.plan.push(M.filter(m => !pris.includes(m) && m !== der).map(m => [note(m), m]).sort((a, b) => b[0] - a[0])[0][1]); garde();
  }
  return e.plan[k];
}
const JEU_DE = { maths: ['coffre', 'tir', 'pont'], francais: ['verbes', 'pirate'], histoire: ['frise'], geo: ['rangs'], sciences: ['labo'], anglais: ['redac'] };
const courante = () => plan(AR.exp().m);
function ouvertes(mat) { // notions à travailler, dans l'ordre : l'objectif de mi-année d'abord
  const V = vise(mat), reste = MAT(mat).skills.map(s => mat + '.' + s.id).filter(c => !V.includes(c)), t = jour(), L = [...V, ...reste].filter(c => !acquis(c)), dispo = L.filter(c => lis(c).pause !== t);
  return dispo.length ? dispo : L.length ? L : [...V, ...reste].sort((a, b) => valeur(a) - valeur(b));
}
function options() { // deux missions de la même matière ; jamais deux mini-jeux de suite dans une matière
  const mat = courante(), N = ouvertes(mat), der = st.derMat?.[mat]?.[1], J = JEU_DE[mat] || [], parc = c => ['parc:' + c, 'parc', SK[c].titre, 'Sonde ce que tu sais, et grimpe plus haut que ton rival.', lis(c).m === null ? 'Nouvelle notion' : 'À consolider'];
  const L = [parc(N[0])]; if (J.length && !J.includes(der)) { const g = J[(st.parties || 0) % J.length], m = MINI[g]; L.push(['jeu:' + g, g, m.nom, m.txt, st.jeux?.[g]?.rec ? 'Record ' + st.jeux[g].rec : 'Mini-jeu']); } else if (N[1]) L.push(parc(N[1])); return L;
}
const permis = id => options().some(o => o[0] === 'jeu:' + id);

/* ---------- Mission « parcours » : 2 questions pour sonder ; acquis, on avance ; sinon on explique, autrement, puis on remonte au prérequis ---------- */
actions.parc = c => { if (!options().some(o => o[0] === 'parc:' + c)) return accueil(); etat(c); lance({ mode: 'parc', mat: c.split('.')[0], s: c, total: 9, ph: 'sonde', rep: [], faits: [], lui: 0, rival: JX.rival(), rates: {}, hz: 0, but: c, ...(v => v.length ? { s: v[0], ph: 'verif', verif: v.slice(1) } : {})(aConfirmer(c.split('.')[0]).slice(0, 2)) }); };
const D_PH = { verif: [2, 3, 2], sonde: [2, 2, 3, 2], appui: [1, 1, 2], defi: [2, 2, 3], base: [1, 1, 1] };
function finPh(S) { // rend 'ok', 'non' ou null si la phase continue
  const b = S.rep.filter(Boolean).length, f = S.rep.length - b; return b >= (S.ph === 'sonde' ? 3 : 2) ? 'ok' : f >= 2 ? 'non' : null;
}
function suiteParc() {
  const S = sess, r = finPh(S), e = etat(S.s);
  const phase = ph => { S.ph = ph; S.rep = []; }, notion = (c, ph) => { S.s = c; etat(c); phase(ph); }, prochain = () => { const n = ouvertes(S.mat).find(c => !S.faits.some(f => f[0] === c)); if (!n || S.i >= S.total - 2) return false; notion(n, 'sonde'); return true; };
  if (S.ph === 'verif' && r) { // notion réussie il y a au moins 3 jours : est-elle toujours là ?
    if (r === 'ok') { e.ok = true; e.m = Math.max(e.m, 90); e.pret = null; S.pts += crocs(15); semaine().rev++; S.faits.push([S.s, 'confirme']); const c = S.verif.shift(); if (c) notion(c, 'verif'); else if (!S.faits.some(f => f[0] === S.but)) notion(S.but, 'sonde'); else if (!prochain()) return finParc(); return entre(SK[S.s].titre, 'Toujours solide, plusieurs jours après. Notion confirmée !'); }
    e.m = Math.min(e.m, 60); e.pret = null; S.verif = []; phase('appui'); return carteParc(0);
  }
  if (r === 'ok' && S.ph === 'sonde') { delete e.est; e.m = Math.max(e.m ?? 0, 75); regle(S.s); S.faits.push([S.s, 'acquis']); if (!prochain()) return finParc(); return entre(`${SK[S.s].titre}`, 'Notion acquise : on passe à la suivante !'); }
  if (r === 'non' && S.ph === 'sonde') { phase('appui'); return carteParc(0); }
  if (r === 'ok' && S.ph === 'appui') { e.lecon = true; phase('defi'); }
  else if (r === 'non' && S.ph === 'appui') { const a = AVANT[S.s]; S.bloque = S.s; if (a && !S.remonte) { S.remonte = 1; return carteAutre(a); } e.pause = jour(); e.dur = (e.dur || 0) + 1; S.faits.push([S.s, 'dur']); return finParc(); }
  else if (S.ph === 'base' && r) { const c = S.bloque; if (r === 'ok') { S.faits.push([S.s, 'base']); notion(c, 'appui'); } else { const x = etat(c); x.pause = jour(); x.dur = (x.dur || 0) + 1; S.faits.push([c, 'dur']); return finParc(); } }
  else if (S.ph === 'defi' && r) { if (r === 'ok') { e.m = Math.max(e.m, 72); delete e.est; regle(S.s); S.faits.push([S.s, 'appris']); } else S.faits.push([S.s, 'encours']); if (!prochain()) return finParc(); return entre(SK[S.s].titre, r === 'ok' ? 'Tu viens de l’apprendre. Notion suivante !' : 'On y reviendra bientôt. On change d’air !'); }
  if (S.i >= 20) return finParc();
  const q = tire(S.s, Math.min(D_PH[S.ph][Math.min(S.rep.length, D_PH[S.ph].length - 1)], SK[S.s].q[3] ? 3 : 2), S.deja, S.hasards.slice(-4).some(Boolean)); S.deja.push(q.id, q.empreinte); S.cour = q; S.aide = false; question();
}
const course = S => { const n = S.total, x = v => 4 + Math.min(1, v / n) * 84; return `<div class="course" aria-label="Toi ${S.bon}, ${S.rival[0]} ${S.lui}"><svg viewBox="0 0 100 26" preserveAspectRatio="none"><path d="M0 26V22L100 4V26z" fill="#33406b"/></svg><i style="left:${x(S.lui)}%;bottom:${10 + 50 * S.lui / n}%" class="lui"><svg viewBox="-50 -52 100 150">${JX.tete(S.rival[1], 0, -50, 96)}</svg></i><i style="left:${x(S.bon)}%;bottom:${10 + 50 * S.bon / n}%"><svg viewBox="0 -10 200 330">${BQ.moi()}</svg></i></div>`; };
function entre(t, x) { montre(`<div class="page">${course(sess)}<section class="carte"><p><b>${x}</b></p><h1>${t}</h1>${planche(BD[sess.s])}<div class="rang">${btn('C’est parti', 'psuite', 'gros')}</div></section></div>`); dit('Quelques questions pour voir ce que tu sais déjà.'); }
function carteParc(i) { const L = SK[sess.s].lecon; montre(`<div class="page"><div class="jauge"><i style="width:${(i + 1) / L.length * 100}%"></i></div><section class="carte"><h2>${L[i][0]}</h2><p>${L[i][1]}</p>${visu(L[i][2])}<div class="rang">${btn(i < L.length - 1 ? 'Suite' : 'J’essaie', i < L.length - 1 ? `pcarte:${i + 1}` : 'psuite', 'gros')}</div></section></div>`); dit(i ? 'Encore un peu, c’est court.' : 'Pas de souci, on regarde ça ensemble. Ensuite, tu réessaies.', btn('Demander à un parent', `demande:${sess.s}`), 'pensif'); }
function carteAutre(a) { const S = sess, [t, x, v] = SK[S.s].autre; montre(`<div class="page"><section class="carte"><h2>${t}</h2><p>${x}</p>${visu(v)}<p>Avant d’y revenir, on vérifie une base : <b>${SK[a].titre}</b>.</p><div class="rang">${btn('D’accord', 'pbase:' + a, 'gros')}</div></section></div>`); dit('Je te l’explique autrement. Souvent, ce qui bloque vient d’un peu plus bas.', btn('Demander à un parent', `demande:${S.s}`), 'pensif'); }
actions.pcarte = i => sess?.mode === 'parc' && carteParc(+i);
actions.psuite = () => sess?.mode === 'parc' ? suiteParc() : accueil();
actions.pbase = a => { const S = sess; if (S?.mode !== 'parc') return accueil(); S.s = a; etat(a); S.ph = 'base'; S.rep = []; suiteParc(); };
function finParc() {
  const S = sess, T = { confirme: 'confirmé, balise allumée', acquis: 'déjà acquis', appris: 'appris aujourd’hui', base: 'base vérifiée', encours: 'en cours', dur: 'à revoir avec un parent' }; sess = null; st.sess = null;
  JX.finir({ id: 'parc', mat: S.mat, moi: S.bon, lui: S.lui, essais: S.i, hasard: S.hz, rates: S.rates, cr: S.pts, extra: S.faits.length ? `<ul class="faits">${S.faits.map(([c, r]) => `<li class="${r}"><b>${SK[c].titre}</b> : ${T[r]}</li>`).join('')}</ul>` : '' });
}

/* ---------- Session ---------- */
let sess = null, Q0 = null, debutQ = 0, verrou = false, essai = 0, pauseId = 0;
const lance = s => { sess = { i: 0, bon: 0, deja: [], hasards: [], pts: 0, gain: {}, aide: false, retour: [], ...s }; suivante(); };
actions.test = mat => { const r = st.testEn; if (r && r.mat === mat && r.file?.every(c => SK[c])) { st.testEn = null; sess = r; return suivante(); } lanceTest(mat); };
const lanceTest = mat => lance({ mode: 'test', mat, file: mission(mat, (st.test[mat] || []).length), d: 1, k: 0, flou: 0, vus: 0 });
actions.pratique = c => lance({ mode: 'pratique', s: c, total: 8 });
actions.conf = c => lance({ mode: 'conf', s: c, total: 5 });
actions.rev = () => { const f = aRevoir().slice(0, 10).map(r => ({ ...r })); f.length ? lance({ mode: 'rev', file: f, total: f.length }) : accueil(); };
function suivante() {
  const S = sess; let r;
  if (S.mode === 'parc') return suiteParc();
  if (S.mode === 'test') { if (S.k >= S.file.length) return finTest(); r = tire(S.file[S.k], S.d, S.deja); }
  else if (S.mode === 'rev') { if (S.i >= S.total) return fin(); const o = S.file[S.i]; r = { ...tire(o.s, o.d, [o.s + o.d + o.t]), due: o }; }
  else {
    const reprise = S.retour.length && (S.i >= S.total || S.retour[0].a <= S.i) ? S.retour.shift() : null;
    if (reprise) r = { ...tire(S.s, reprise.d, S.deja, true), reprise: true };
    else { if (S.i >= S.total) return fin(); const n = niveauDe(S.s), d = S.mode === 'conf' ? 2 + (S.i > 2 ? 1 : 0) : S.i % 4 === 3 && n > 1 ? n - 1 : n; r = tire(S.s, d, S.deja, S.hasards.slice(-4).some(Boolean)); }
  }
  S.deja.push(r.id, r.empreinte); S.cour = r; S.aide = false; question();
}
function question() {
  const S = sess, r = S.cour, q = Q0 = { ...r, ...fabrique(r) }; verrou = false; essai = 0;
  st.sess = S; garde();
  // En entraînement, un choix simple devient une réponse à écrire : on ne peut plus cliquer au hasard.
  if (q.type === 'qcm' && S.mode !== 'test' && /^Complète/.test(q.q) && /^[\p{L}’-]{2,14}$/u.test(q.rep)) { q.type = 'txt'; q.banque = q.choix; }
  const av = S.mode === 'test' ? S.k / S.file.length : Math.min(S.i / S.total, 1);
  let corps;
  if (q.type === 'qcm') corps = `<div class="choix">${q.choix.map((c, i) => `<button data-a="choisir:${i}">${c}</button>`).join('')}</div>`;
  else if (q.type === 'mot') corps = `<div class="puces">${q.mots.map((c, i) => `<button data-a="choisir:${i}">${c}</button>`).join('')}</div>`;
  else if (q.type === 'ordre') corps = `<div class="puces pose" id="pose" aria-label="Ta réponse"></div><div class="puces" id="stock">${q.choix.map((c, i) => `<button data-a="poser:${i}" data-i="${i}">${c}</button>`).join('')}</div>`;
  else if (q.type === 'num') corps = `<div class="champ"><input id="rep" inputmode="none" autocomplete="off" aria-label="Ta réponse" maxlength="16"></div><div class="pave">${[1, 2, 3, 4, 5, 6, 7, 8, 9, ',', 0, '⌫'].map(k => `<button data-a="touche:${k}" ${k === '⌫' ? 'aria-label="Effacer"' : ''}>${k}</button>`).join('')}</div>`;
  else corps = (q.banque ? `<p>Choisis la bonne forme, puis écris-la : <b>${q.banque.join(' · ')}</b></p>` : '') + `<div class="champ">${q.avant ? `<span>${q.avant}</span>` : ''}<input id="rep" type="text" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" aria-label="Ta réponse" maxlength="40"></div>`;
  montre(`<div class="page">${S.mode === 'parc' ? course(S) : `<div class="jauge"><i style="width:${av * 100}%"></i></div>`}<section class="carte">${S.mode === 'parc' ? `<p class="notion">${MAT(S.mat).nom}, ${SK[q.s].titre}</p>` : ''}<div class="enonce">${q.q}</div>${visu(q.vis)}${corps}<div id="retour"></div><div class="rang" id="bas">${btn('Valider', 'valider', 'gros')}${btn(S.mode === 'test' ? 'Je ne sais pas encore' : 'Je ne sais pas', 'sais', 'doux')}${btn('Arrêter', 'arreter', 'lien')}</div></section></div>`);
  valider(false); debutQ = Date.now();
  const inp = $('#rep'); if (inp) { inp.addEventListener('input', () => valider(inp.value.trim() !== '')); inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.repeat) { e.preventDefault(); if (verrou) $('#bas .gros')?.click(); else if (inp.value.trim()) actions.valider(); } }); if (q.type === 'num' || matchMedia('(hover:hover)').matches) inp.focus({ preventScroll: true }); }
  if (S.mode === 'test') dit(['Fais de ton mieux. Ici, je t’encourage, mais je ne souffle pas !', 'Une question difficile ? C’est normal, elles montent petit à petit.', 'Ne devine pas : « Je ne sais pas encore » est une bonne réponse.'][S.i % 3]);
  else dit(r.reprise ? 'Revoilà une question du même genre que ton erreur. Cette fois, tu l’as !' : 'Besoin d’un coup de patte ?', btn('Un indice', `indice:${q.s}`) + btn('Explique autrement', `autre:${q.s}`) + btn('Demander à un parent', `demande:${q.s}`));
}
const valider = ok => { const b = $('[data-a=valider]'); if (b) b.disabled = !ok; };
actions.indice = c => { if (sess) sess.aide = true; dit(SK[c].indice, btn('Explique autrement', `autre:${c}`) + btn('Demander à un parent', `demande:${c}`), 'pensif'); };
actions.choisir = (i, b) => { if (verrou) return; vue.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); Q0.val = +i; valider(true); };
actions.poser = (i, b) => { if (verrou) return; (b.parentNode.id === 'stock' ? $('#pose') : $('#stock')).append(b); valider(!$('#stock').children.length); };
actions.touche = k => { if (verrou) return; const r = $('#rep'); if (k === '⌫') r.value = r.value.slice(0, -1); else if (r.value.length < 16 && !(k === ',' && r.value.includes(','))) r.value += k; valider(r.value !== ''); };
const net = s => s.toLowerCase().trim().replace(/['’ʼ`]/g, '’').replace(/\s+/g, ' ').replace(/[.!?]+$/, '').trim(), nu = s => net(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
function juge(q) { // true, false ou 'accent'
  if (q.type === 'qcm') return q.choix[q.val] === q.rep;
  if (q.type === 'mot') return q.val === q.i;
  if (q.type === 'ordre') return [...$('#pose').children].map(b => q.choix[b.dataset.i]).join('|') === q.rep.join('|');
  const v = $('#rep').value;
  if (q.type === 'num') { const s = v.replace(/[\s\u202f\u00a0]/g, '').replace(',', '.'); return /^\d+(\.\d*)?$|^\.\d+$/.test(s) && Math.abs(+s - q.rep) < 1e-7; }
  let s = net(v); const a = q.avant && net(q.avant); if (a && s.startsWith(a)) s = s.slice(a.length).trim();
  return s === net(q.rep) ? true : nu(s) === nu(q.rep) ? 'accent' : false;
}
/* Réponse au hasard = fausse ET donnée plus vite que le temps de lire. Une réponse rapide et juste n'est jamais suspecte. */
const tempsMin = q => Math.min(6000, Math.max(1800, 900 + q.q.replace(/<[^>]+>/g, '').length * 32 + (q.mots || q.choix || []).join('').replace(/<[^>]+>/g, '').length * 12));
actions.valider = () => {
  if (verrou || !Q0) return; if (Date.now() - debutQ < tempsMin(Q0) * .7 && !Q0.relu && sess?.mode !== 'test') { Q0.relu = 1; return dit('Tu es rapide ! Relis la question une fois, vérifie ta réponse, puis valide.', '', 'calme'); } const j = juge(Q0);
  if (j === 'accent' && !essai) { essai = 1; $('#retour').innerHTML = '<div class="retour" role="status"><h3>Presque !</h3>Les lettres sont bonnes. Vérifie les accents, puis valide à nouveau.</div>'; return; }
  corrige(j === true, false);
};
actions.sais = () => { if (!verrou && Q0) corrige(false, true); };
function corrige(juste, avoue) {
  verrou = true; const S = sess, q = Q0, t = Date.now() - debutQ, alea = !juste && !avoue && !essai && t < tempsMin(q), e = etat(q.s);
  if (juste && q.d === 4) e.sup = true; st.temps += Math.min(t, 120000) / 1000; if (!st.debut) st.debut = jour(); S.i++; S.hasards.push(alea); if (alea) e.h++;
  if (S.mode === 'test') { noteTest(juste, alea); releve(); return suivante(); }
  if (S.mode === 'parc') { if (alea) S.hz++; else if (!(juste && t < tempsMin(q) * .6)) S.rep.push(juste && !S.aide); if (!juste) S.rates[q.s] = (S.rates[q.s] || 0) + 1; if (Math.random() < .55) S.lui++; }
  let p = 0;
  if (juste) {
    S.bon++; const g = S.mode === 'parc' && t < tempsMin(q) * .6 ? 0 : monte(q.s, q.d, true, S.aide); p = g * 2; S.gain[q.s] = (S.gain[q.s] || 0) + g;
    if (q.reprise || q.due) { st.corr++; semaine().corr++; p += 10; }
    if (!S.aide) { st.serie++; st.record = Math.max(st.record, st.serie); }
    if (q.due) { const k = st.rev.find(r => r.s === q.due.s && r.d === q.due.d && r.t === q.due.t); if (k) { k.b++; const n = [0, 3, 7, 21][k.b]; if (n) k.due = dans(n); else st.rev = st.rev.filter(x => x !== k); } }
  } else {
    st.serie = 0; if (!alea) monte(q.s, q.d, false);
    if (S.mode !== 'rev') S.retour.length < 4 && S.mode === 'pratique' && S.retour.push({ d: q.d, a: S.i + 1 });
    const o = q.due || q, k = st.rev.find(r => r.s === o.s && r.d === o.d && r.t === o.t); if (k) { k.b = 0; k.due = dans(1); } else st.rev.push({ s: o.s, d: o.d, t: o.t, g: o.g, b: 0, due: dans(1) });
  }
  if (q.reprise) S.i--; // une reprise ne compte pas comme une question de plus
  points(p); p = juste ? crocs((S.mode === 'parc' ? 3 : S.mode === 'pratique' ? 0 : 2) + (q.reprise || q.due ? 5 : 0)) : 0; S.pts += p; releve(); S.cour = null; st.sess = null; garde();
  vue.querySelectorAll('.choix button,.puces button,.pave button,#rep').forEach(b => b.disabled = true);
  if (q.type === 'qcm') vue.querySelectorAll('.choix button').forEach((b, i) => b.classList.add(q.choix[i] === q.rep ? 'bon' : i === q.val ? 'faux' : '_'));
  if (q.type === 'mot') vue.querySelectorAll('.puces button').forEach((b, i) => b.classList.add(i === q.i ? 'bon' : i === q.val ? 'faux' : '_'));
  const rep = q.type === 'num' ? fr(q.rep) : q.type === 'ordre' ? q.rep.join(' &nbsp;&lt;&nbsp; ') : q.type === 'mot' ? q.rep.replace(/[.,]$/, '') : q.rep;
  $('#retour').innerHTML = typo(`<div class="retour ${juste ? 'oui' : ''}" role="status"><h3>${juste ? ['Exact !', 'En plein dedans !', 'Bien vu !'][S.i % 3] : 'Pas encore'}${p ? ` <small>+${p} Crocs</small>` : ''}</h3>${juste ? '' : `<p>La bonne réponse : <b>${rep}</b></p>`}<div>${q.exp}</div></div>`);
  const pause = alea && S.hasards.slice(-4).filter(Boolean).length >= 2;
  $('#bas').innerHTML = btn('Continuer', 'suite', 'gros') + btn('Arrêter', 'arreter', 'lien'); entete();
  if (pause) {
    S.hasards = []; const b = $('#bas .gros'), [tt, x, v] = SK[q.s].autre; let n = 8; b.disabled = true; b.textContent = `On souffle… ${n}`;
    clearInterval(pauseId); pauseId = setInterval(() => { if (!b.isConnected) return clearInterval(pauseId); if (--n > 0) b.textContent = `On souffle… ${n}`; else { clearInterval(pauseId); b.disabled = false; b.textContent = 'Je reprends'; } }, 1000);
    S.hasards.push(true); st.muet = false; dit(`<b>On va un peu vite, non ?</b> Ces réponses ne comptent pas. Regarde plutôt :<p><b>${tt}.</b> ${x}</p>${visu(v)}`, '', 'calme');
  } else if (juste) { $('#bas .gros').focus({ preventScroll: true }); dit(q.reprise || q.due ? 'Tu t’étais trompé, et maintenant tu sais. C’est exactement comme ça qu’on monte !' : S.aide ? 'Bien joué, avec un petit coup de patte.' : 'Solide. On continue.', '', 'content'); }
  else { const b = $('#bas .gros'); b.disabled = true; setTimeout(() => { b.disabled = false; }, 2500); dit(avoue ? 'Merci d’être honnête. Lis l’explication : je te reposerai une question du même genre.' : 'Lis bien l’explication. Tu auras une nouvelle chance avec une autre question.', btn('Explique autrement', `autre:${q.s}`) + btn('Demander à un parent', `demande:${q.s}`), 'pensif'); }
  $('#retour').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
actions.suite = () => sess ? suivante() : accueil();
actions.arreter = () => { if (sess?.mode === 'test') st.testEn = { ...sess }; accueil(); };

/* ---------- Fin d'un test ---------- */
function noteTest(juste, alea) {
  const S = sess, c = S.file[S.k], e = etat(c), finit = m => { e.m = Math.max(e.m ?? 0, m); if (!e.n && !e.ok) e.est = 4; regle(c); S.k++; S.d = 1; S.flou = 0; };
  if (alea && S.flou < 1) { S.flou++; return; } // une autre question du même niveau remplace la réponse au hasard
  if (alea) { e.flou = true; return finit([0, 15, 40, 65, 80][S.d]); }
  if (juste && DOUBLE.includes(c) && !S.vus) { S.vus = 1; return; }
  S.vus = 0;
  if (juste && SK[c].q[S.d + 1]) S.d++; else { if (juste && S.d === 4) e.sup = true; finit(juste ? (S.d === 4 ? 90 : 80) : [0, 15, 40, 65, 80][S.d]); }
}
function finTest() {
  const S = sess, mat = S.mat; (st.test[mat] = st.test[mat] || []).push(jour()); points(30); releve(); const b = badges(); st.sess = null; sess = null; garde();
  crocs(15); AR.travail(S.hasards.filter(Boolean).length <= S.hasards.length * .3); garde();
  const fini = testFait(mat), L = MAT(mat).skills.map(s => mat + '.' + s.id).filter(c => lis(c).m !== null), fort = L.filter(c => lis(c).m >= 65), faible = L.filter(c => lis(c).m < 35);
  montre(`<div class="page"><section class="carte"><h1>${fini ? 'Ton chemin est tracé' : `Mission ${st.test[mat].length} sur ${DUREE} terminée`}</h1>
  ${fort.length ? `<p><b>Tes points forts :</b> ${fort.map(c => SK[c].titre).join(', ')}.</p>` : ''}${faible.length ? `<p><b>À travailler en premier :</b> ${faible.map(c => SK[c].titre).join(', ')}.</p>` : ''}
  ${b.length ? `<p><b>Nouveau badge :</b> ${b.join(', ')}</p>` : ''}<div class="rang">${fini ? btn('Voir la montagne', 'accueil', 'gros') : btn('Mission suivante', `test:${mat}`, 'gros') + btn('Plus tard', 'accueil', 'doux')}</div></section></div>`);
  dit(fini ? 'Merci ! J’ai préparé ton chemin. Chaque notion peut encore monter.' : 'Bravo, tu peux faire une pause. La suite t’attend.', '', 'content');
}

/* ---------- Fin d'un entraînement ---------- */
function fin() {
  const S = sess, s = S.s, W = semaine(); let titre = 'Étape terminée', txt = '';
  if (S.mode === 'conf') {
    const e = etat(s), ok = S.bon >= 4; W.rev++;
    if (ok) { e.ok = true; e.m = Math.max(e.m, 90); points(50); S.pts += crocs(40); titre = 'Notion confirmée !'; txt = '<p>Tu savais encore le faire plusieurs jours après. C’est ça, vraiment apprendre.</p>'; }
    else { e.m = Math.min(e.m, 69); e.pret = null; titre = 'Presque'; txt = '<p>Il en fallait 4 sur 5. Relis la leçon et entraîne-toi : tu pourras réessayer dans quelques jours.</p>'; }
  } else if (S.mode === 'rev') { W.rev++; titre = 'Révision terminée'; }
  else { if (W.lecEnCours === s) { W.lec++; delete W.lecEnCours; } const e = lis(s); if (e.pret && !e.ok) txt = `<p>Cette notion est bien partie. Reviens à partir du <b>${dateFr(e.pret)}</b> pour la confirmer.</p>`; }
  AR.travail(S.bon >= S.i / 2);
  const b = badges(); releve(); st.sess = null; sess = null; garde();
  montre(`<div class="page"><section class="carte"><h1>${titre}</h1><p><b>${pl(S.bon, 'bonne réponse', 'bonnes réponses')}</b>, ${fr(S.pts)} Crocs gagnés.</p>${txt}${b.length ? `<p><b>Nouveau badge :</b> ${b.join(', ')}</p>` : ''}
  ${s ? `<details><summary style="cursor:pointer;min-height:44px;font-weight:600">Pour aller plus loin (facultatif)</summary><p>${PLUS[s][1]}</p></details>` : ''}
  <div class="rang">${btn('Retour', 'accueil', 'gros')}${s && S.mode === 'pratique' ? btn('Encore une série', `pratique:${s}`, 'doux') : ''}</div></section></div>`);
  vue.querySelector('details')?.addEventListener('toggle', () => { st.plus[s] = 1; badges(); garde(); }, { once: true });
  dit(s ? 'Tu veux une histoire en plus sur cette notion ? Ouvre « Pour aller plus loin ».' : 'Revoir ses erreurs, c’est le meilleur entraînement.');
}

/* ---------- Demander à un parent ---------- */
actions.demande = c => {
  const q = Q0 && sess ? Q0.q.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() : '';
  st.muet = false; dit(`<label for="dem"><b>Qu’est-ce que tu n’as pas compris ?</b></label><textarea id="dem" maxlength="400"></textarea>`, btn('Garder ma question', `garder:${c}`) + btn('Annuler', 'annuler')); $('#dem').dataset.q = q; $('#dem').focus();
};
actions.annuler = () => dit('D’accord. Je reste là si tu as besoin.');
const message = k => `Question sur « ${SK[k.s]?.titre || ''} » : ${k.t}${k.q ? `\nExercice : ${k.q}` : ''}`;
actions.garder = c => {
  const z = $('#dem'), t = z.value.trim(); if (!t) return z.focus();
  st.quest.push({ j: jour(), s: c, t, q: z.dataset.q }); garde();
  dit('<b>Ta question est gardée</b> dans l’espace parent. Pour une réponse plus rapide, copie-la et envoie-la à ton parent par message.', btn('Copier ma question', `copq:${st.quest.length - 1}`));
};
const copie = async (t, b) => { let ok = false; const o = b.textContent; try { await navigator.clipboard.writeText(t); b.textContent = 'Copié'; ok = true; } catch (e) { b.textContent = 'Copie impossible ici'; } setTimeout(() => { if (b.isConnected) b.textContent = o; }, 2500); return ok; };
actions.copq = (i, b) => copie(message(st.quest[i]), b);

/* ---------- Espace parent ---------- */
function courbe() {
  const H = st.histo.slice(-60); if (H.length < 2) return '<p>La courbe de progression apparaîtra à partir du deuxième jour.</p>';
  const W = 640, x = i => 40 + i / (H.length - 1) * (W - 150), y = v => 170 - v * 1.5, col = ['#c3203a', '#0f7a5a', '#2274e5', '#8a5a00', '#7a3fc0', '#1b1433'];
  return visu(`<svg viewBox="0 0 ${W} 200" role="img" aria-label="Évolution du niveau">${[0, 50, 100].map(v => `<path d="M40 ${y(v)}H${W - 110}" stroke="#cbbfe6"/><text x="4" y="${y(v) + 5}">${v}</text>`).join('')}${P().matieres.map((m, k) => { const p = H.map((h, i) => [i, h[m.id]]).filter(a => a[1] != null); if (!p.length) return ''; const f = p[p.length - 1]; return `<polyline points="${p.map(a => x(a[0]) + ',' + y(a[1])).join(' ')}" fill="none" stroke="${col[k]}" stroke-width="4"/><text x="${x(f[0]) + 8}" y="${y(f[1]) + 5 + k * 18}" style="fill:${col[k]}">${m.nom} ${f[1]}</text>`; }).join('')}<text x="40" y="196">${dateFr(H[0].j)}</text></svg>`);
}
const encode = () => { const c = { ...st, sess: null }; return 'ALTCM1.' + btoa(unescape(encodeURIComponent(JSON.stringify(c)))); };
function bilan() {
  const l = P().matieres.map(m => { const i = indice(m.id), f = m.skills.filter(s => lis(m.id + '.' + s.id).m !== null && lis(m.id + '.' + s.id).m < 35).map(s => s.titre); return `${m.nom} : ${i === null ? 'à évaluer' : i + '/100, ' + palier(i)}${f.length ? `. À travailler : ${f.join(', ')}` : ''}`; });
  return `Bilan Altitude du ${dateFr(jour())}\n${l.join('\n')}\nTemps d’exercice : ${Math.round(st.temps / 60)} min sur ${pl(st.jours.length, 'jour')}\nNotions confirmées : ${toutes().filter(s => lis(s.cle).ok).length} sur ${toutes().length}`;
}
actions.parent = () => {
  JX.stop(); AR.stop(); if (sess?.mode === 'test') st.testEn = sess; sess = null; const T = toutes(), h = T.reduce((a, s) => a + lis(s.cle).h, 0), n = T.reduce((a, s) => a + lis(s.cle).n, 0);
  montre(`<div class="page"><section class="carte"><h1>Espace parent</h1><div class="envoi">${btn('Envoyer à mon parent', 'partage', 'gros')}<p>Ouvre le partage de l’appareil, avec le bilan et la sauvegarde. Rien ne part tout seul : vous choisissez à qui l’envoyer.</p></div><div class="chiffres">${P().matieres.map(m => { const i = indice(m.id); return `<div>${m.nom}<br><strong>${i === null ? '–' : i}</strong>${i === null ? '' : ' / 100'}<br>${palier(i)}</div>`; }).join('')}</div>
  <p class="note" style="margin-top:12px">Indice indicatif, calculé sur les notions de CM1. Ce n’est pas une évaluation officielle. Une notion ne dépasse 80 que si elle est réussie à nouveau au moins 3 jours plus tard.</p>${courbe()}
  <p>${Math.round(st.temps / 60)} min d’exercice sur ${pl(st.jours.length, 'jour')}. ${pl(n, 'réponse')} en entraînement. ${h ? `<b>${pl(h, 'réponse')} au hasard</b>, non ${h > 1 ? 'comptées' : 'comptée'} dans le niveau (fausse et plus rapide que le temps de lecture).` : 'Aucune réponse au hasard repérée.'}</p><p>${pl(st.parties || 0, 'partie sérieuse', 'parties sérieuses')} de mini-jeux. Les notions marquées « estimation » viennent du test seul : elles se corrigent pendant le jeu.</p>${memoire ? '' : '<p><b>Attention :</b> cet appareil bloque la mémoire du navigateur. La progression sera perdue à la fermeture. Copiez la sauvegarde ci-dessous.</p>'}
  <div class="rang">${btn('Retour au jeu', 'retour', 'gros')}${btn('Copier le bilan', 'copb', 'doux')}</div></section>
  <section class="carte"><h2>Questions en attente</h2>${st.quest.length ? st.quest.map((k, i) => `<div style="border-top:1px solid #ddd3f0;padding:12px 0"><p><b>${esc(SK[k.s]?.titre || '')}</b>, ${dateFr(k.j)}<br>${esc(k.t)}${k.q ? `<br><small>Exercice : ${esc(k.q)}</small>` : ''}</p><textarea id="rp${i}" aria-label="Votre réponse" placeholder="Votre réponse, affichée ensuite par Pandy">${esc(k.rep || '')}</textarea><div class="rang" style="margin-top:8px">${btn('Enregistrer la réponse', `rep:${i}`, 'doux')}${btn('Copier la question', `copq:${i}`, 'doux')}${btn('Supprimer', `supq:${i}`, 'lien')}</div></div>`).join('') : '<p>Aucune question pour le moment.</p>'}</section>
  ${Object.values(st.textes || {}).some(Boolean) ? `<section class="carte"><h2>Ses textes</h2>${Object.entries(st.textes).filter(x => x[1]).map(([i, t]) => `<p><b>Épisode ${+i + 1}.</b> <span style="white-space:pre-wrap">${esc(t)}</span></p>`).join('')}</section>` : ''}
  <section class="carte"><h2>Objectif de mi-année</h2><p>Notions visées pour un élève de CM1 à la fin du premier semestre. C’est une proposition : les programmes sont annuels et chaque professeur choisit son ordre.</p>${P().matieres.map(m => { const L = vise(m.id), n = L.filter(acquis).length, dur = m.skills.filter(s => lis(m.id + '.' + s.id).dur).map(s => s.titre); return `<div class="ligne"><span>${m.nom}</span><span class="barre" role="img" aria-label="${n} sur ${L.length}"><i style="width:${n / L.length * 100}%"></i></span><span>${n} sur ${L.length}${dur.length ? ` · a bloqué sur : ${dur.join(', ')}` : ''}</span></div>`; }).join('')}<div class="rang">${P().matieres.filter(m => !testFait(m.id)).map(m => btn(`Test complet de ${m.nom.toLowerCase()} (facultatif)`, `test:${m.id}`, 'doux')).join('')}</div></section>
  ${P().matieres.map(m => `<section class="carte"><h2>${m.nom}, notion par notion</h2>${m.skills.map(s => { const c = m.id + '.' + s.id, e = lis(c), v = Math.round(valeur(c)); return `<div class="ligne"><span>${s.titre}</span><span class="barre" role="img" aria-label="${v} sur 100"><i style="width:${v}%"></i></span><span>${e.m === null ? 'à évaluer' : `${v} · ${e.ok ? 'confirmée' : e.pret ? 'à confirmer dès le ' + dateFr(e.pret).slice(0, -5) : e.m < 35 ? 'à reprendre' : 'en cours'}`}${e.sup ? ' · au-delà du CM1' : ''}${e.est ? ' · estimation' : e.flou ? ' · test incertain' : ''}</span></div>`; }).join('')}</section>`).join('')}
  ${AR.reglages()}
  <section class="carte"><h2>Sauvegarde</h2><p>La progression reste sur cet appareil. Pour la voir ailleurs, copiez le code, puis collez-le dans l’espace parent de l’autre appareil.</p>${btn('Copier la sauvegarde', 'cops', 'doux')}<p style="margin-top:16px"><label for="code">Coller une sauvegarde, ou écrire EFFACER pour tout recommencer :</label></p><textarea id="code"></textarea><div class="rang">${btn('Charger', 'charge', 'doux')}<span id="mes" role="status"></span></div></section></div>`);
  dit('Ici, c’est pour les grands. Mais tu peux regarder, il n’y a pas de secret.');
};
actions.retour = accueil;
/* Partage : le menu de l'appareil ; s'il manque ou s'il est bloqué, on copie. Aucun envoi automatique. */
const envoi = () => { const q = st.quest.filter(k => !k.rep); return `${bilan()}${q.length ? `\n\nQuestions en attente :\n${q.map(k => `- ${k.t} (${SK[k.s]?.titre || 'question'})`).join('\n')}` : ''}\n\nSauvegarde, à coller dans l’espace parent pour retrouver la progression :\n${encode()}`; };
actions.partage = async (_, b) => { const text = envoi(); if (navigator.share) try { return await navigator.share({ title: 'Bilan Altitude', text }); } catch (e) { if (e?.name === 'AbortError') return; } const ok = await copie(text, b); dit(ok ? 'Le partage n’est pas disponible ici. Le message est copié : colle-le dans un e-mail ou un message.' : 'Cet appareil bloque le partage et la copie. Fais une capture d’écran de cette page pour ton parent.', '', 'malin'); };
actions.copb = (_, b) => copie(bilan(), b);
actions.cops = (_, b) => copie(encode(), b);
actions.rep = (i, b) => { const r = $('#rp' + i).value.trim(); st.quest[i].rep = r; st.quest[i].vu = false; garde(); b.textContent = r ? 'Enregistrée' : 'Réponse vide'; };
actions.supq = i => { st.quest.splice(+i, 1); garde(); actions.parent(); };
let sur = '';
actions.charge = (_, b) => {
  const brut = $('#code').value.trim(), v = (brut.match(/ALTCM1\.[A-Za-z0-9+/=]+/) || [brut])[0], m = $('#mes'); let n = null;
  if (v === 'EFFACER') n = VIDE();
  else try { const o = JSON.parse(decodeURIComponent(escape(atob(v.replace(/^ALTCM1\./, ''))))); if (o.v === 1 && o.sk && typeof o.sk === 'object' && Array.isArray(o.rev) && Array.isArray(o.quest)) n = { ...VIDE(), ...o, sess: null }; } catch (e) { /* code illisible */ }
  if (!n) { m.textContent = 'Ce code n’est pas lisible.'; return; }
  if (sur !== v) { sur = v; m.textContent = 'La progression de cet appareil sera remplacée.'; b.textContent = 'Confirmer'; return; }
  sur = ''; st = n; migre(); garde(); actions.parent();
};

/* ---------- Démarrage : on reprend la question en cours, si elle existe ---------- */
JX = JEUX({ $, vue, btn, montre, dit, actions, pl, st: () => st, garde, depart, graine, note: noteJeu, permis, difficile, alea: Math.random, badges, releve, crocs, mission: (...a) => AR.mission(...a), jauge: () => AR.jauge(), accueil: () => accueil(), indice: c => SK[c].indice, titre: c => SK[c].titre, moi: () => BQ.moi() });
BQ = BOUTIQUE({ $, vue, btn, montre, dit, actions, st: () => st, garde, occupe, calme: () => { JX.stop(); AR.stop(); }, accueil: () => accueil() });
AR = ARCADE({ $, vue, btn, montre, dit, actions, pl, st: () => st, garde, occupe, accueil: () => accueil(), matieres: () => P().matieres, travaille: () => !AR?.partie && (occupe() || !!$('[data-a^="lecon"],[data-a^="finlecon"]')) });
window.__jeu = { joue: id => JX.commence(id), get arcade() { return AR.partie; }, get partie() { return JX.partie; }, get st() { return st; }, get q() { return Q0; }, get sess() { return sess; } };
if (st.sess?.mode === 'test') { st.testEn = st.sess.cour ? st.sess : null; st.sess = null; accueil(); } // le test n'est plus un passage obligé : on le garde de côté
else if (st.sess?.cour && SK[st.sess.cour.s] && (st.sess.mode !== 'parc' || st.sess.rival)) { sess = st.sess; try { question(); } catch (e) { accueil(); } } else accueil();
}
