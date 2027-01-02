'use strict';
/* « Mes erreurs de la semaine » : le week-end, une courte série avec seulement ce qui a été raté depuis lundi.
   st.err = { l: lundi, L: [{ s, d, t, g, n: fois ratée, ok: corrigée }], f: bonus déjà reçu }. Une erreur corrigée ne revient plus ici ; les rappels espacés (st.rev) continuent à part. */
const REGLE_ERREURS = { serie: 8, parNotion: 2, max: 60, bonus: 30 };
const ERREURS_DESSIN = '<svg viewBox="0 0 60 60" aria-hidden="true"><g stroke="#120d24" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"><path d="M10 6h34l8 8v40H10z" fill="#fff"/><path d="M18 20h16M18 31h10" fill="none"/><path d="M24 42l8 9 20-24" fill="none" stroke="#19c58a" stroke-width="8"/></g></svg>';
const RATTRAPAGE = A => {
  const { btn, montre, dit, actions, pl } = A, S = A.st, R = REGLE_ERREURS;
  function sem() { // les erreurs de la semaine en cours ; la première fois, celles que le jeu gardait déjà
    const s = S(), l = A.lundi(); if (s.err?.l !== l) s.err = { l, L: s.err ? [] : (s.rev || []).filter(r => !r.b && A.existe(r.s)).slice(-R.max).map(r => ({ s: r.s, d: r.d, t: r.t, g: r.g, n: 1 })) }; return s.err;
  }
  const meme = (x, o) => x.s === o.s && x.d === o.d && x.t === o.t;
  function rate(o) { if (!A.existe(o.s)) return; const e = sem(), x = e.L.find(k => meme(k, o)); if (x) { x.n++; delete x.ok; } else { e.L.push({ s: o.s, d: o.d, t: o.t, g: o.g, n: 1 }); if (e.L.length > R.max) e.L.shift(); } }
  function corrige(o) { const x = sem().L.find(k => meme(k, o)); if (x) x.ok = 1; }
  const reste = () => sem().L.filter(x => !x.ok && A.existe(x.s));
  function choix() { // les plus ratées d'abord, matières mélangées
    const L = reste().slice().sort((a, b) => b.n - a.n), nb = {}, out = []; let der = '';
    while (out.length < R.serie) { const ok = x => !out.includes(x) && (nb[x.s] || 0) < R.parNotion, x = L.find(x => ok(x) && x.s.split('.')[0] !== der) || L.find(ok); if (!x) break; nb[x.s] = (nb[x.s] || 0) + 1; der = x.s.split('.')[0]; out.push(x); }
    return out;
  }
  const camp = () => { if (!A.weekend() || !sem().L.length) return ''; const n = reste().length; return `<button class="du-jour ${n ? 'pret' : ''}" data-a="erreurs">${ERREURS_DESSIN}<span><b>Mes erreurs</b><small>${n ? `${n} à corriger` : 'Toutes corrigées'}</small></span></button>`; };
  const liste = L => { const C = {}; L.forEach(x => C[x.s] = (C[x.s] || 0) + 1); return `<ul class="err-liste">${Object.keys(C).map(c => `<li><span><small>${A.matiere(c)}</small><b>${A.titre(c)}</b></span>${A.lecon(c) ? btn('Explique-moi', `lecon:${c}:0`, 'doux') : ''}</li>`).join('')}</ul>`; };
  actions.erreurs = () => {
    const L = choix(), n = reste().length; A.calme();
    montre(`<div class="page"><section class="carte"><h1>Mes erreurs de la semaine</h1>${n ? `<p>Seulement ce que tu as raté depuis lundi. Les questions changent, mais l’idée est la même. ${n > L.length ? `On commence par ${L.length}, tu feras le reste après.` : ''}</p>${liste(L)}<p>Une bonne réponse : l’erreur est effacée. ${sem().f ? '' : `Série terminée avec au moins la moitié de bonnes réponses : <b>+${R.bonus} Crocs</b>.`}</p><div class="rang">${btn(`Corriger ${pl(L.length, 'erreur')}`, 'erreursgo', 'gros')}${btn('Plus tard', 'accueil', 'lien')}</div>` : `<p><b>Tu as tout corrigé. Bravo !</b></p><div class="rang">${btn('Retour au camp', 'accueil', 'gros')}</div>`}</section></div>`);
    dit(n ? 'Tu as un doute ? Touche « Explique-moi » avant de commencer.' : 'Une erreur corrigée, c’est une chose que tu sais pour de bon.', '', n ? 'malin' : 'content');
  };
  actions.erreursgo = () => { const L = choix(); if (!L.length) return A.accueil(); A.lance({ mode: 'rev', sem: 1, file: L.map(x => ({ s: x.s, d: x.d, t: x.t, g: x.g })), total: L.length }); };
  function fin(s) { // rend le titre et le texte de la page de fin
    const e = sem(), n = reste().length; let x = `<p>${n ? `Il t’en reste ${n}. Tu peux continuer, ou revenir demain.` : '<b>Plus aucune erreur de la semaine.</b>'}</p>`;
    if (!e.f && s.bon >= s.total / 2) { e.f = 1; s.pts += A.crocs(R.bonus); x += `<p><b>Série terminée : +${R.bonus} Crocs.</b></p>`; }
    return { titre: n ? 'Bien rattrapé' : 'Tout est corrigé !', txt: x, bouton: n ? btn('Encore une série', 'erreurs', 'doux') : '' };
  }
  const parent = () => { const L = sem().L; if (!L.length) return ''; const n = L.filter(x => x.ok).length, C = {}; L.filter(x => !x.ok).forEach(x => C[x.s] = 1); return `<section class="carte"><h2>Erreurs de la semaine</h2><p>${pl(L.length, 'question ratée', 'questions ratées')} depuis lundi, ${n} ${n > 1 ? 'corrigées' : 'corrigée'}. La série de rattrapage est proposée le samedi et le dimanche.</p>${Object.keys(C).length ? `<p><b>Encore à corriger :</b> ${Object.keys(C).map(A.titre).join(', ')}.</p>` : ''}</section>`; };
  return { rate, corrige, camp, fin, parent, reste };
};
