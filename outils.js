/* Outils communs : hasard reproductible, nombres à la française, fabrique de questions, dessins SVG. */
function hasard(graine) { // mulberry32 : la même graine redonne toujours la même question
  let a = graine >>> 0;
  const r = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return {
    n: (min, max) => min + Math.floor(r() * (max - min + 1)),
    parmi: l => l[Math.floor(r() * l.length)],
    melange: l => { const c = l.slice(); for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c; }
  };
}
const propre = x => Math.round(x * 1e6) / 1e6;
function fr(x) { // 12345.6 -> "12 345,6"
  const [e, d] = String(propre(x)).split('.');
  return e.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (d ? ',' + d : '');
}
const pgcd = (a, b) => b ? pgcd(b, a % b) : a;
const frac = (a, b) => `<span class="frac"><span>${a}</span><span>${b}</span></span>`;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

/* Trois formes de question. rep = réponse attendue, exp = explication, vis = dessin facultatif. */
const num = (q, rep, exp, o = {}) => ({ type: 'num', q, rep: propre(rep), exp, ...o });
const txt = (q, rep, exp, o = {}) => ({ type: 'txt', q, rep, exp, ...o });
function qcm(h, q, rep, autres, exp, o = {}) {
  const vus = new Set([rep]), faux = [];
  for (const a of h.melange(autres)) if (!vus.has(a) && faux.length < 3) { vus.add(a); faux.push(a); }
  return { type: 'qcm', q, rep, choix: o.ordre ? o.ordre : h.melange([rep, ...faux]), exp, ...o };
}
/* QCM de fractions : on écarte toute fraction égale à la bonne réponse. */
function qcmFrac(h, q, [a, b], autres, exp, o) {
  const val = new Set([propre(a / b)]), ok = [];
  for (const [c, d] of h.melange(autres)) { const v = propre(c / d); if (c > 0 && d > 0 && !val.has(v)) { val.add(v); ok.push(frac(c, d)); } }
  return qcm(h, q, frac(a, b), ok, exp, o);
}

/* ---------- Dessins ---------- */
const svg = (w, h, c, t) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${t}" style="max-width:${w}px">${c}</svg>`;
const T = (x, y, s, o = '') => `<text x="${x}" y="${y}" text-anchor="middle" ${o}>${s}</text>`;
const D = {
  barre(a, b) { // a parts colorées, chaque unité coupée en b
    const u = Math.ceil(a / b) || 1, H = 44; let s = '';
    for (let k = 0; k < u; k++) for (let i = 0; i < b; i++)
      s += `<rect x="${4 + i * 300 / b}" y="${4 + k * (H + 10)}" width="${300 / b}" height="${H}" class="${k * b + i < a ? 'plein' : 'vide'}"/>`;
    return svg(308, 8 + u * (H + 10), s, `${a} parts colorées, chaque barre est partagée en ${b}`);
  },
  ligne(min, max, pas, pt, nom = '?') { // droite graduée, pas = divisions par unité
    const W = 560, x = v => 30 + (v - min) / (max - min) * (W - 60); let s = `<line x1="20" x2="${W - 14}" y1="58" y2="58" class="trait"/>`;
    for (let i = 0; i <= (max - min) * pas + 1e-6; i++) { const v = min + i / pas, e = Math.abs(v - Math.round(v)) < 1e-6; s += `<line x1="${x(v)}" x2="${x(v)}" y1="${e ? 46 : 52}" y2="${e ? 70 : 64}" class="trait"/>` + (e ? T(x(v), 92, Math.round(v)) : ''); }
    return svg(W, 102, s + `<path d="M${x(pt)} 52l-9 -16h18z" class="plein"/>` + T(x(pt), 28, nom, 'class="fort"'), 'droite graduée');
  },
  rect(L, l, u = 'cm') {
    const w = 240, h = Math.max(60, Math.min(170, 240 * l / L));
    return svg(330, h + 50, `<rect x="20" y="10" width="${w}" height="${h}" class="vide"/>` + T(140, h + 36, `${fr(L)} ${u}`) + `<text x="270" y="${h / 2 + 16}">${fr(l)} ${u}</text>`, `rectangle de ${fr(L)} sur ${fr(l)} ${u}`);
  },
  triangle(base, haut, u = 'cm') {
    return svg(330, 210, `<path d="M20 160L260 160L90 20z" class="vide"/><path d="M90 20V160" class="trait" stroke-dasharray="6 5"/><path d="M90 146h14v14" class="fin"/>` + T(140, 188, `base ${fr(base)} ${u}`) + `<text x="98" y="110">hauteur ${fr(haut)} ${u}</text>`, 'triangle avec sa hauteur');
  },
  cercle(txt, diam) {
    return svg(220, 210, `<circle cx="110" cy="100" r="88" class="vide"/><line x1="${diam ? 22 : 110}" x2="198" y1="100" y2="100" class="trait"/><circle cx="110" cy="100" r="4" class="plein"/>` + T(diam ? 110 : 154, 90, txt), 'cercle');
  },
  angle(d) {
    const r = d * Math.PI / 180, x = 130 + 120 * Math.cos(r), y = 150 - 120 * Math.sin(r), ax = 130 + 40 * Math.cos(r), ay = 150 - 40 * Math.sin(r);
    return svg(270, 170, `<path d="M130 150L170 150A40 40 0 0 0 ${ax} ${ay}z" class="plein"/><path d="M${x} ${y}L130 150L256 150" class="trait"/>`, 'un angle');
  },
  anglesTri(a, b, c) { // étiquettes des trois angles
    return svg(330, 200, `<path d="M25 165L300 165L115 25z" class="vide"/>` + T(66, 155, a) + T(252, 155, b) + T(122, 72, c, 'class="fort"'), 'triangle et ses angles');
  },
  anglesPlat(a, b) {
    return svg(330, 150, `<path d="M15 120H315M165 120L235 20" class="trait"/>` + T(118, 104, a) + T(236, 104, b, 'class="fort"'), 'deux angles côte à côte sur une droite');
  },
  anglesX(a, b) {
    return svg(330, 170, `<path d="M40 130L290 40M40 40L290 130" class="trait"/>` + T(78, 90, a) + T(252, 90, b, 'class="fort"'), 'deux droites qui se coupent');
  },
  modele(l) { // schéma en barres : [[étiquette, [[texte, largeur, plein]]]]
    let s = ''; l.forEach(([n, p], i) => { let x = 90; s += `<text x="0" y="${34 + i * 56}">${n}</text>`; p.forEach(([t, w, f]) => { s += `<rect x="${x}" y="${8 + i * 56}" width="${w}" height="42" class="${f ? 'plein' : 'vide'}"/>` + T(x + w / 2, 35 + i * 56, t, f ? 'class="surplein"' : ''); x += w; }); });
    return svg(420, l.length * 56 + 6, s, 'schéma en barres');
  },
  balance(g, d) {
    return svg(360, 170, `<path d="M180 50V140M130 145H230M50 50H310" class="trait"/><path d="M50 50l-34 50h68zM310 50l-34 50h68z" class="fin"/><path d="M10 100h80a40 22 0 0 1 -80 0zM270 100h80a40 22 0 0 1 -80 0z" class="plein"/><circle cx="180" cy="48" r="8" class="plein"/>` + T(50, 36, g, 'class="fort"') + T(310, 36, d, 'class="fort"'), 'balance en équilibre');
  },
  tableau(l) { return `<table class="tab">${l.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table>`; },
  sac(c) { // billes : [[couleur, nombre]]
    const col = { rouge: '#e5383b', bleue: '#2274e5', verte: '#1f9d55', jaune: '#ffc91f' }; let s = '', k = 0;
    c.forEach(([n, q]) => { for (let i = 0; i < q; i++, k++) s += `<circle cx="${30 + k % 8 * 36}" cy="${30 + Math.floor(k / 8) * 36}" r="14" fill="${col[n]}" stroke="#0004"/>`; });
    return svg(316, 60 + Math.floor((k - 1) / 8) * 36, s, c.map(([n, q]) => `${q} ${n}`).join(', '));
  },
  phrase(p) { return `<p class="phrase">${p.map(([m, r, c]) => `<span class="${r ? 'bloc c' + (c || 1) : ''}">${m}${r ? `<small>${r}</small>` : ''}</span>`).join(' ')}</p>`; },
  temps(l) { return `<ol class="frise">${l.map(([t, x, f]) => `<li class="${f ? 'ici' : ''}"><b>${t}</b><span>${x}</span></li>`).join('')}</ol>`; }
};
