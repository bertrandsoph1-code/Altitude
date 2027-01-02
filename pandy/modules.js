'use strict';
/* Branche deux parties autonomes sur le jeu : « Mes devoirs » (devoirs.js, progression st.dv) et « Le tour du monde » (pays.js, progression st.py).
   Crocs des devoirs plafonnés par jour ; le tour du monde en donne une seule fois par étoile. Le temps passé compte comme du travail. */
const REGLE_MODULES = { dvCrocs: 60, dvEcran: 240, dvJour: 1200, pays: { toucher: 10, placer: 15, capitales: 15, confirmer: 30 }, mission: 10 };
function MODULES(A) {
  const { $, montre, dit, actions, btn, tetiere } = A, S = () => A.st(); let ici = null; // null, 'dv' ou { m, n, g, cr } pour le tour du monde
  const jourDv = () => { const s = S(); if (s.dvj?.j !== A.jour()) s.dvj = { j: A.jour(), c: 0, s: 0 }; return s.dvj; };
  const ecran = h => { A.calme(); montre(h); $('#pic').innerHTML = ''; };
  function ferme() { // à appeler avant tout autre écran ; rend le bilan du tour du monde
    const i = ici; ici = null; if (!i) return null; if (i === 'dv') { DEVOIRS.ferme(); document.body.classList.remove('dv-plein'); return null; }
    PAYS.fin(); if (i.m && i.g) { const s = S(); s.parties = (s.parties || 0) + 1; i.cr += A.crocs(REGLE_MODULES.mission); A.mission('geo', true, 'pays'); } else A.travail(i.n > 0); A.garde(); return i;
  }
  actions.devoirjour = () => actions.devoirs(DEVOIRS.premier(S().dv || {})?.id);
  actions.devoirs = aller => {
    ecran('<div id="dv"></div>'); ici = 'dv'; const s = S(); s.dv = s.dv || {};
    DEVOIRS.ouvre($('#dv'), { niveau: A.niveau, prog: s.dv, garde: () => A.garde(), dessin: m => LEO(m), base: A.ocr, quitte: () => A.accueil(), aller,
      prime: n => { A.crocs(n); A.entete(); return n; }, // hors du plafond du jour : une fois par devoir
      etape: () => { const d = jourDv(); if (!d.m) { d.m = 1; A.etape('francais'); } }, // la première étape du jour compte comme une mission
      gagne: n => { const d = jourDv(), g = Math.max(0, Math.min(n, REGLE_MODULES.dvCrocs - d.c)); d.c += g; A.crocs(g); A.garde(); A.entete(); return g; },
      temps: t => { const d = jourDv(), k = Math.max(0, Math.min(t, REGLE_MODULES.dvEcran, REGLE_MODULES.dvJour - d.s)); d.s += k; A.temps(k); } });
  };
  actions.pays = m => {
    if (m && !A.permis('pays:m')) return A.accueil();
    ecran('<div id="monde"></div>'); ici = { m: !!m, n: 0, g: 0, cr: 0 }; const s = S(), moi = ici; s.py = s.py?.lots ? s.py : { v: 1, lots: {}, mots: {} };
    PAYS.monter($('#monde'), { niveau: A.niveau, etat: s.py, compagnon: LEO, sauver: () => { moi.n++; A.garde(); },
      gain: ({ type }) => { const g = REGLE_MODULES.pays[type] || 10; moi.g++; moi.cr += A.crocs(g); A.garde(); A.entete(); },
      retour: () => { const r = ferme(); if (!r?.g) return m ? actions.jouer() : A.accueil(); montre(`<div class="page"><section class="carte fin"><h1>${r.m ? 'Mission accomplie !' : 'Bien voyagé !'}</h1><p>${r.g > 1 ? `${r.g} nouvelles étoiles` : 'Une nouvelle étoile'} sur ta carte du monde.</p><p class="gain">${CROC}+${r.cr} Crocs</p><div class="rang">${btn('Mission suivante', 'jouer', 'gros')}${btn('Camp', 'accueil', 'doux')}</div></section>${A.jauge()}</div>`); confettis(); dit('Demain, retrouve ces pays sur un vrai globe ou un atlas.', '', 'content'); } });
  };
  const faire = () => DEVOIRS.aFaire(S().dv || {});
  return { ferme, faire, premier: () => DEVOIRS.premier(S().dv || {}), get ici() { return ici; } };
}
