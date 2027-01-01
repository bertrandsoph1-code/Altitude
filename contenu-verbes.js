'use strict';
/* Décodeur de verbes : un verbe conjugué, c'est un début (radical) et une fin (terminaison), ou un auxiliaire et un participe. */
const FINS = {
  pr1: ['Présent, verbes en er', ['e', 'es', 'e', 'ons', 'ez', 'ent']], pr2: ['Présent, verbes comme finir', ['is', 'is', 'it', 'issons', 'issez', 'issent']],
  im: ['Imparfait, tous les verbes', FIN.im], fu: ['Futur, tous les verbes', FIN.fu],
  psa: ['Passé simple en a (verbes en er)', ['ai', 'as', 'a', 'âmes', 'âtes', 'èrent']], psi: ['Passé simple en i', ['is', 'is', 'it', 'îmes', 'îtes', 'irent']], psu: ['Passé simple en u', ['us', 'us', 'ut', 'ûmes', 'ûtes', 'urent']], psin: ['Passé simple en in (venir)', ['ins', 'ins', 'int', 'înmes', 'întes', 'inrent']]
};
const PHRASE_V = { chanter: 'sous la pluie', finir: 'le travail', 'être': 'en retard', avoir: 'très froid', faire: 'un détour', aller: 'au refuge', dire: 'la vérité', venir: 'de loin', voir: 'une lumière', prendre: 'la corde', manger: 'une soupe', lancer: 'la balle' };
const QUAND = { pr: 'En ce moment', im: 'Avant, tous les jours', fu: 'Demain', ps: 'Soudain', pc: 'Hier' };
function decoupe(v, t, p) { // [début, fin, tableau]
  const f = conj(v, t, p); if (t !== 'ps') { const c = t === 'pr' ? (v === 'finir' ? 'pr2' : 'pr1') : t, e = FINS[c][1][p]; return [f.slice(0, f.length - e.length), e, c]; }
  const il = conj(v, 'ps', 2), c = /a$/.test(il) ? 'psa' : /int$/.test(il) ? 'psin' : /it$/.test(il) ? 'psi' : 'psu', e = FINS[c][1][p]; return [f.slice(0, f.length - e.length), e, c];
}
function enigmeVerbe(d, t, h) {
  const B = { pr: [['chanter', 'finir'], ['chanter', 'finir', 'lancer']], im: [['chanter', 'finir'], ['être', 'avoir', 'aller', 'faire', 'finir'], ['voir', 'prendre', 'venir', 'dire', 'faire', 'manger']], fu: [['chanter', 'finir'], ['être', 'avoir', 'aller', 'faire'], ['venir', 'voir', 'prendre', 'être', 'avoir']], ps: [['chanter', 'finir'], ['chanter', 'finir', 'être', 'avoir', 'faire'], ['voir', 'prendre', 'venir', 'dire', 'être', 'avoir', 'aller', 'manger']], pc: [['chanter', 'finir', 'aller'], ['aller', 'venir', 'faire', 'voir', 'manger'], ['aller', 'venir', 'prendre', 'dire', 'avoir', 'être']] }[t];
  const v = h.parmi(B[Math.min(B.length, Math.min(d, 3)) - 1]), s = { pr: 'present', im: 'imparfait', fu: 'imparfait', ps: 'recit', pc: 'passecompose' }[t], p = t === 'ps' || t === 'pc' ? h.parmi([2, 5]) : h.n(0, 5), fem = h.n(0, 1);
  const suj = p === 2 ? (fem ? 'elle' : 'il') : p === 5 ? (fem ? 'elles' : 'ils') : S6[p], base = { s: 'francais.' + s, d, v, t, p, fem, temps: NOM[t], quand: QUAND[t], fin: PHRASE_V[v] };
  const garni = (bon, L, n) => h.melange([bon, ...[...new Set(L)].filter(x => x && x !== bon).slice(0, n)]);
  if (t === 'pc') {
    const o = V[v], f = compose(v, 'pc', p, fem), i = f.indexOf(' '), a = f.slice(0, i), b = f.slice(i + 1), autres = h.melange([o.pp, o.pp + 'e', o.pp + 's', o.pp + 'es'].filter(x => !/ss$|ses$/.test(x) || o.e));
    return { ...base, suj, f, mot: f, sep: ' ', A: garni(a, h.melange(['a', 'ont', 'est', 'sont']), 3), Z: garni(b, [v, ...autres], 3), a, b, regle: 'pc' };
  }
  const [a, b, c] = decoupe(v, t, p), f = a + b, o = V[v], tiges = [o.im, o.im2, o.fu, decoupe(v, 'ps', 2)[0], decoupe(v, 'ps', 5)[0], v, v.slice(0, -2), v.slice(0, -1)].filter(x => x && x.length > 0);
  const F = FINS[c][1], fins = h.melange([F[(p + 3) % 6], F[p < 3 ? (p + 1) % 3 : 3 + (p - 2) % 3]]), autre = ['im', 'fu', 'psa', 'psi', 'pr1'].filter(x => x !== c).map(x => FINS[x][1][p]);
  const el = p === 0 && /^[aeéêiou]/.test(f) ? 'j’' : suj;
  return { ...base, suj: el, f, sep: '', A: garni(a, h.melange(tiges), 3), Z: garni(b, [...fins, ...h.melange(autre)], 4), a, b, regle: c };
}
