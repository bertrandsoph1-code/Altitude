'use strict';
/* Calendrier et série de jours. st.cal = secondes de travail par jour, st.jv = jours validés, st.suite = { n, der, best, pris }, st.jok = jours protégés, st.coffre = coffres à ouvrir, st.exclu = objets exclusifs gagnés. */
const EXCLUS = {}; // objets de maison qui ne s'achètent pas : id -> [nom, 0, dessin, place de départ]
COFFRES.forEach(([n, d], i) => EXCLUS['c' + i] = [n, 0, d, [110 + (i * 97 + 290) % 390, 318 + i * 23 % 40]]);
CADEAU_MOIS.forEach(([n, d], i) => EXCLUS['m' + i] = [n, 0, d, [110 + i * 83 % 390, 306 + i * 17 % 54]]);
function CALENDRIERS(A) {
  const S = () => A.st(), J = A.jour, date = j => new Date(j + 'T12:00:00'), plus = (j, n) => { const d = date(j); d.setDate(d.getDate() + n); return J(d); }, ecart = (a, b) => Math.round((date(b) - date(a)) / 864e5);
  const but = () => (S().reg?.jour || A.parDefaut) * 60, fait = j => (S().jv || []).includes(j), jokers = m => SERIE.jokers - (S().jok || []).filter(j => j.startsWith(m)).length;
  const manques = (a, b) => [...Array(Math.max(0, ecart(a, b) - 1)).keys()].map(i => plus(a, i + 1)); // jours vides entre a et b
  const protege = L => { const c = {}; return L.every(j => { const m = j.slice(0, 7); c[m] = (c[m] || 0) + 1; return c[m] <= jokers(m); }); };
  const suite = () => { const s = S().suite, j = J(); return !s?.der || (s.der < j && !protege(manques(s.der, j))) ? 0 : s.n; };
  const prochain = n => [3, 7, 14, 30].find(x => x > n) || (Math.floor(n / 30) + 1) * 30;
  const semaine = (j = J()) => { const l = plus(j, -((date(j).getDay() + 6) % 7)); return [...Array(7).keys()].map(i => plus(l, i)); };
  const duMois = m => (S().jv || []).filter(j => j.startsWith(m)).length;
  let neuf = null; // ce qui vient d'être gagné, à fêter au prochain écran
  function ajoute(sec) {
    const s = S(), j = J(); s.cal = s.cal || {}; if (sec > 0) s.cal[j] = Math.round((s.cal[j] || 0) + sec); if (fait(j) || (s.cal[j] || 0) < but()) return A.garde();
    s.jv = [...s.jv || [], j]; const v = s.suite || { n: 0, best: 0, pris: [] }, L = v.der ? manques(v.der, j) : [];
    if (v.der && L.length) { if (protege(L)) s.jok = [...s.jok || [], ...L]; else { v.n = 0; v.pris = []; } }
    v.n++; v.der = j; v.best = Math.max(v.best || 0, v.n); s.suite = v; neuf = { crocs: A.crocs(CALENDRIER.jour), n: v.n };
    if ((v.n in SERIE.coffres || v.n % 30 === 0) && !v.pris.includes(v.n)) { v.pris.push(v.n); s.coffre = [...s.coffre || [], v.n]; neuf.coffre = 1; } A.valide?.(neuf.coffre);
    if (semaine(j).filter(fait).length === CALENDRIER.semaine[0]) neuf.semaine = A.crocs(CALENDRIER.semaine[1]);
    const m = j.slice(0, 7), id = 'm' + (+m.slice(5) - 1); if (duMois(m) === CALENDRIER.mois) { if ((s.exclu || []).includes(id)) neuf.double = A.crocs(300); else { s.exclu = [...s.exclu || [], id]; neuf.mois = id; } }
    A.garde();
  }
  /* Un jour travaillé mais non compté est ajouté après coup. Série et jokers sont recalculés comme si le jour avait compté ; rien ne peut baisser. */
  function rends(j) {
    const s = S(), v = s.suite || { n: 0, best: 0, pris: [] }, anc = { n: suite(), jok: s.jok || [] }; if (fait(j) || j > J()) return 0;
    s.jv = [...s.jv || [], j].sort(); s.jok = []; let n = 0, der = '', casse = false;
    for (const x of s.jv) { const L = der ? manques(der, x) : []; if (L.length) { if (protege(L)) s.jok = [...s.jok, ...L]; else { n = 0; casse = true; } } n++; der = x; }
    v.der = der; v.n = n; s.suite = v; if (suite() < anc.n) { s.jok = anc.jok; n = v.n = Math.max(n, anc.n); } v.best = Math.max(v.best || 0, n); if (casse && n < 3) v.pris = []; s.suite = v;
    Object.keys(SERIE.coffres).map(Number).filter(k => k <= n && !v.pris.includes(k)).forEach(k => { v.pris.push(k); s.coffre = [...s.coffre || [], k]; });
    let c = A.crocs(CALENDRIER.jour); if (semaine(j).filter(fait).length === CALENDRIER.semaine[0]) c += A.crocs(CALENDRIER.semaine[1]);
    const m = j.slice(0, 7), id = 'm' + (+m.slice(5) - 1); if (duMois(m) === CALENDRIER.mois) { if ((s.exclu || []).includes(id)) c += A.crocs(300); else s.exclu = [...s.exclu || [], id]; }
    A.boite?.(); s.rendu = [...s.rendu || [], j]; A.garde(); return c;
  }
  /* Minutes connues pour un jour. Le jour d'arrivée du calendrier, le travail déjà fait n'était pas rangé par jour : on le retrouve dans le temps total. */
  const minutes = j => { const s = S(), c = s.cal || {}, k = c[j] || 0; return Math.floor((j === CALENDRIER.debut && (s.jours || []).includes(j) ? Math.max(k, (s.temps || 0) - Object.entries(c).reduce((a, [x, t]) => a + (x === j ? 0 : t), 0)) : k) / 60); };
  function rattrape() { const s = S(), j = CALENDRIER.debut; if (s.rat || J() <= j) return; s.rat = 1; if (!fait(j) && minutes(j) >= CALENDRIER.debutMin) rends(j); }
  const recents = () => [...Array(CALENDRIER.rendre).keys()].map(i => plus(J(), -i - 1)).filter(j => j >= CALENDRIER.debut);
  function ouvre() { // rend { jours, crocs, id } ; id absent quand tous les objets sont déjà gagnés
    const s = S(), n = s.coffre?.[0]; if (!n) return null; s.coffre = s.coffre.slice(1); const L = COFFRES.map((_, i) => 'c' + i).filter(i => !(s.exclu || []).includes(i)), id = L[Math.floor(Math.random() * L.length)], c = (SERIE.coffres[n] || 250) * (id ? 1 : 2); if (id) s.exclu = [...s.exclu || [], id]; A.crocs(c); A.garde(); return { jours: n, crocs: c, id };
  }
  return { rends, minutes, rattrape, recents, ajoute, ouvre, suite, prochain, semaine, fait, duMois, jokers, but, fete: () => { const n = neuf; neuf = null; return n; }, sec: (j = J()) => S().cal?.[j] || 0, protege: j => (S().jok || []).includes(j), plus, date };
}
