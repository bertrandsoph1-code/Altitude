'use strict';
/* « Défi du mois » : une fois par mois, des questions mélangées sur le programme de l'année, sans aide, correction à la fin.
   Côté enfant, aucun nom de classe : ce qui tient, ce qui est à rafraîchir, ce qui arrive bientôt. Le détail est dans l'Espace parent.
   st.bl = { m: dernier mois fait, h: [[jour, { notion: bonnes réponses }]], nb: { notion: fois demandée }, en: défi commencé }. */
const REGLE_BILAN = { notions: { maths: 2, francais: 2, histoire: 1, geo: 1, sciences: 1, anglais: 1 }, niveaux: [2, 3], jours: 3, bonus: 60, hors: ['sciences.volume'], programme: 'Notions du jeu, choisies d’après le programme officiel de la classe. En anglais, le jeu va plus loin que ce programme.' };
const BILAN_DESSIN = '<svg viewBox="0 0 60 60" aria-hidden="true"><g stroke="#120d24" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M14 54V6" fill="none"/><path d="M14 8h34l-8 11 8 11H14z" fill="#ffd21f"/><path d="M6 54h18" fill="none"/></g></svg>';
const BILAN = A => {
  const { btn, montre, dit, actions, pl } = A, S = A.st, R = REGLE_BILAN, mois = () => A.jour().slice(0, 7);
  const bl = () => S().bl ||= { m: '', h: [], nb: {} };
  const vue = c => { const e = A.lis(c); return e.m !== null && e.n > 0; }, etat = c => !vue(c) && A.lis(c).m === null ? 'bientot' : A.acquis(c) ? 'acquis' : 'fragile';
  const du = () => bl().m !== mois() && (S().jv || []).length >= R.jours;
  const reprise = () => { const e = bl().en; return e && e.mo === mois() && e.file.every(o => A.existe(o.s)) ? e : null; };
  /* Les notions jamais demandées d'abord, dans l'ordre de l'année. Deux questions par notion, loin l'une de l'autre. */
  function tirage() {
    const b = bl(), C = A.matieres().flatMap(m => A.programme(m.id).filter(A.existe).map((c, i) => [c, b.nb[c] || 0, i]).sort((x, y) => x[1] - y[1] || x[2] - y[2]).slice(0, R.notions[m.id] || 0).map(x => x[0]));
    return R.niveaux.flatMap(d => A.melange(C).map(s => ({ s, d })));
  }
  const camp = () => !du() ? '' : `<button class="du-jour pret" data-a="bilan">${BILAN_DESSIN}<span><b>Défi du mois</b><small>${reprise() ? 'À continuer' : `+${R.bonus} Crocs`}</small></span></button>`;
  const total = () => A.matieres().reduce((a, m) => a + (R.notions[m.id] || 0), 0) * R.niveaux.length;
  actions.bilan = () => {
    if (!du()) return A.accueil(); A.calme(); const e = reprise();
    montre(`<div class="page"><section class="carte"><h1>Défi du mois</h1><p><b>${total()} questions mélangées</b>, dans toutes les matières. Le but : voir ce que tu sais vraiment, et ce que je dois t’apprendre ensuite.</p><ul><li>Pas d’indice pendant le défi. Toutes les corrections sont à la fin, avec les explications.</li><li>Certaines questions sont <b>nouvelles pour toi</b>. Tu ne sais pas encore ? Dis-le, c’est une bonne réponse.</li><li>Prends ton temps. Tu peux t’arrêter et reprendre plus tard.</li></ul><p>Défi terminé sans répondre au hasard : <b>+${R.bonus} Crocs</b>, quel que soit ton score.</p><div class="rang">${btn(e ? `Continuer à la question ${e.i + 1}` : 'Je me lance', 'bilango', 'gros')}${btn('Plus tard', 'accueil', 'lien')}</div></section></div>`);
    dit('Ce n’est pas une note. C’est une photo de ce que tu sais aujourd’hui.', '', 'malin');
  };
  actions.bilango = () => { if (!du()) return A.accueil(); const e = reprise(); if (e) return A.reprend({ ...e, verrou: false }); const file = tirage(); A.lance({ mode: 'bilan', mo: mois(), file, total: file.length, res: {}, faux: [], vues: [...new Set(file.map(o => o.s))].filter(vue) }); };
  const suivante = s => { bl().en = { ...s, cour: null }; const o = s.file[s.i]; return A.tire(o.s, o.d, s.deja); };
  function note(s, q, juste, alea) { s.res[q.s] = (s.res[q.s] || 0) + (juste ? 1 : 0); if (juste) s.bon++; else s.faux.push({ s: q.s, d: q.d, t: q.t, g: q.g, a: alea ? 1 : 0 }); bl().en = { ...s, cour: null }; }
  function fin(s) {
    const b = bl(), C = Object.keys(s.res), max = R.niveaux.length, honnete = s.hasards.filter(Boolean).length <= s.total * .3, connu = c => s.vues.includes(c);
    C.forEach(c => { const e = A.etat(c), k = s.res[c]; b.nb[c] = (b.nb[c] || 0) + 1; e.n += max; e.r += k; if (k === max) e.m = Math.max(e.m ?? 0, 72); else if (connu(c)) { if (!k) { e.m = Math.min(e.m ?? 50, 50); if (e.ok) e.rv = A.jour(); } else if (!e.ok) e.m = Math.min(e.m ?? 60, 66); } else if (k) e.m = Math.max(e.m ?? 0, 40); else { e.m = null; e.n -= max; } if (e.m !== null) A.regle(c); });
    s.faux.forEach(o => { if (connu(o.s)) A.rate(o); }); b.h = [...b.h, [A.jour(), { ...s.res }]].slice(-12); b.m = s.mo; delete b.en; const cr = honnete ? A.crocs(R.bonus) : 0; A.clot(honnete);
    const L = (t, l) => l.length ? `<h2>${t}</h2><ul>${l.map(c => `<li>${A.titre(c)}</li>`).join('')}</ul>` : '', sur = C.filter(c => s.res[c] === max), fr = C.filter(c => s.res[c] < max && (connu(c) || s.res[c])), nv = C.filter(c => !s.res[c] && !connu(c));
    montre(`<div class="page"><section class="carte"><h1>Défi du mois terminé</h1><p><b>${pl(s.bon, 'bonne réponse', 'bonnes réponses')}</b> sur ${s.total}.${cr ? ` +${cr} Crocs.` : ' Trop de réponses au hasard cette fois : pas de Crocs. Le prochain défi arrive le mois prochain.'}</p>${L('Ça, tu le sais', sur)}${L('À rafraîchir', fr)}${L('Bientôt dans tes missions', nv)}</section>
    ${s.faux.length ? `<section class="carte"><h2>Les corrections</h2>${s.faux.slice().sort((x, y) => connu(y.s) - connu(x.s)).map(o => { const q = A.fabrique(o); return `<div class="corr"><p class="notion">${A.titre(o.s)}</p><div>${q.q}</div>${A.visu(q.vis)}<p>La bonne réponse : <b>${A.reponse(q)}</b></p><div>${q.exp}</div>${btn('Explique-moi', `lecon:${o.s}:0`, 'doux')}</div>`; }).join('')}</section>` : ''}<div class="rang">${btn('Retour au camp', 'accueil', 'gros')}</div></div>`);
    dit(s.faux.length ? 'Lis les corrections, surtout celles des notions que tu connaissais. Je m’occupe de la suite.' : 'Tout juste ! Je vais te chercher des questions plus difficiles.', '', 'content');
  }
  /* Espace parent : tout le programme de l'année, en trois états, et l'historique des bilans. */
  const compte = m => { const r = { acquis: [], fragile: [], bientot: [] }; A.programme(m).filter(A.existe).forEach(c => r[etat(c)].push(c)); return r; };
  const parent = () => {
    const h = bl().h, ligne = ([j, r]) => { const C = Object.keys(r), n = C.filter(c => r[c] === R.niveaux.length).length; return `<li>${A.dateFr(j)} : ${n} ${n > 1 ? 'notions réussies' : 'notion réussie'} sur ${C.length}</li>`; }, noms = l => l.map(A.titre).join(', ');
    return `<section class="carte"><h2>Le programme de l’année</h2><p class="note">${R.programme || 'Notions du jeu, choisies d’après le programme officiel de la classe.'} Acquis : réussi sans aide. Fragile : commencé, pas encore sûr. Pas encore vu : jamais travaillé dans le jeu, même si c’est vu en classe.</p><table class="livret annee"><tr><th></th><th>Acquis</th><th>Fragile</th><th>Pas encore vu</th></tr>${A.matieres().map(m => { const r = compte(m.id); return `<tr><td>${m.nom}</td><td>${r.acquis.length}</td><td>${r.fragile.length}</td><td>${r.bientot.length}</td></tr>`; }).join('')}</table>
    ${A.matieres().map(m => { const r = compte(m.id); return `<details><summary>${m.nom} : le détail</summary>${r.acquis.length ? `<p><b>Acquis :</b> ${noms(r.acquis)}.</p>` : ''}${r.fragile.length ? `<p><b>Fragile :</b> ${noms(r.fragile)}.</p>` : ''}${r.bientot.length ? `<p><b>Pas encore vu :</b> ${noms(r.bientot)}.</p>` : ''}</details>`; }).join('')}
    <h3>Bilans du mois</h3>${h.length ? `<ul>${h.slice().reverse().map(ligne).join('')}</ul>` : `<p>Le premier est proposé après ${R.jours} journées validées : ${total()} questions sans aide, sur ${total() / R.niveaux.length} notions, appelé « Défi du mois » dans le jeu. Le score reste une indication, pas une note de l’école.</p>`}</section>`;
  };
  const texte = () => { const h = bl().h, T = A.matieres().map(m => { const r = compte(m.id); return `${m.nom} ${r.acquis.length} acquis, ${r.fragile.length} fragiles, ${r.bientot.length} pas encore vus`; }).join(' ; '); return `Programme de l’année : ${T}.${h.length ? ` Dernier bilan du mois : ${Object.values(h.at(-1)[1]).filter(x => x === R.niveaux.length).length} notions réussies sur ${Object.keys(h.at(-1)[1]).length}, le ${A.dateFr(h.at(-1)[0])}.` : ''}`; };
  return { camp, suivante, note, fin, parent, texte };
};
