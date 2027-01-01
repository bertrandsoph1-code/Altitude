/* Situer les pays : moteur. Autonome : PAYS.monter(element, options).
   options : niveau '6e' ou 'cm1' ; etat (objet enregistré) ; sauver(etat) ; gain({type, lot, bons, total}) pour brancher les récompenses ;
   compagnon(humeur) → dessin ; retour() → bouton pour quitter ; essai : ouvre la révision sans attendre les 3 jours. */
const PAYS = (() => {
  const JOUR = 864e5, DELAI = 3, NS = 'http://www.w3.org/2000/svg';
  const ETAPES = { voir: 'Je découvre', toucher: 'Je touche', placer: 'Je place', confirmer: 'Je m’en souviens', capitales: 'Les capitales' };
  const CONTS = { europe: 'Europe', afrique: 'Afrique', amerique: 'Amérique', asie: 'Asie', oceanie: 'Océanie' };
  const LOT = Object.fromEntries(PAYS_LOTS.map(l => [l.id, l]));
  let opt, racine, S, carte, mission;
  const $ = s => racine.querySelector(s), esc = t => String(t).replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`);
  const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const maj = t => t[0].toUpperCase() + t.slice(1);
  const de = n => /^le /.test(n) ? 'du ' + n.slice(3) : /^les /.test(n) ? 'des ' + n.slice(4) : /^[AEIOUYÉ]/.test(n) ? 'd’' + n : 'de ' + n;
  const nu = n => maj(n.replace(/^(le |la |les |l’)/, ''));
  const L = id => S.lots[id] || (S.lots[id] = {}); // {v:1, t:1, p:1, pd:date, c:1, k:1}
  // Astuce : blague, dessin, et celle que l'enfant a écrite (gardée sur l'appareil, jamais envoyée)
  const astuce = id => { const a = typeof ASTUCES != 'undefined' && ASTUCES[id], m = (S.mots || {})[id]; return (a ? `<div class="py-blague">${ASTUCE_DESSIN(a[1])}<b>${a[0]}</b></div>` : '') + (m ? `<div class="py-mot"><small>Mon astuce</small>${esc(m)}</div>` : ''); };
  const poseAstuce = id => { const t = $('.py-txt'); t.querySelectorAll('.py-blague,.py-mot').forEach(n => n.remove()); t.querySelector('h2').insertAdjacentHTML('afterend', astuce(id)); };
  function ecrire(i, apres) { const id = i[0], d = document.createElement('div'); d.className = 'py-voile'; d.innerHTML = `<form class="py-fiche" role="dialog" aria-modal="true" aria-label="Mon astuce"><h2>Mon astuce pour ${esc(i[1])}</h2><label for="py-saisie">Une blague, un jeu de mots, une image dans ta tête : ce qui t’aide, toi.</label><textarea id="py-saisie" rows="3" maxlength="140">${esc((S.mots || {})[id] || '')}</textarea><button class="py-gros">Garder</button><button type="button" class="py-lien" data-x>Fermer</button></form>`;
    racine.append(d); d.querySelector('[data-x]').onclick = () => d.remove(); d.querySelector('form').onsubmit = e => { e.preventDefault(); const v = d.querySelector('textarea').value.trim(); S.mots = S.mots || {}; if (v) S.mots[id] = v; else delete S.mots[id]; sauver(); d.remove(); apres(); }; d.querySelector('textarea').focus(); }
  const sauver = () => { try { opt.sauver(S); } catch (e) { } };
  const attente = id => { const l = L(id); return l.p && !l.c ? Math.ceil((l.pd + DELAI * JOUR - Date.now()) / JOUR) : 0; };
  const etoiles = id => { const l = L(id); return (l.t ? 1 : 0) + (l.p ? 1 : 0) + (l.c ? 1 : 0) + (l.k && LOT[id].genre == 'pays' ? 1 : 0); };
  const max = id => LOT[id].genre == 'pays' ? 4 : 3;
  const suite = id => { const l = L(id); return !l.v ? 'voir' : !l.t ? 'toucher' : !l.p ? 'placer' : !l.c && attente(id) <= 0 ? 'confirmer' : LOT[id].genre == 'pays' && !l.k ? 'capitales' : null; };
  const ordre = () => PAYS_ORDRE[opt.niveau];
  // À faire : d'abord une révision prête, puis le premier lot non posé, puis les capitales des lots confirmés
  const conseil = () => { const o = ordre(); const r = o.find(id => suite(id) == 'confirmer'); if (r) return [r, 'confirmer'];
    const n = o.find(id => !L(id).p); if (n) return [n, suite(n)]; const k = o.find(id => suite(id)); return k ? [k, suite(k)] : null; };

  /* ---------- Carte ---------- */
  const groupes = { amerique: k => /^amerique/.test(CARTE_CONT[k]), rMaghreb: k => /^(MAR|DZA|TUN)$/.test(k),
    rSubsah: k => CARTE_CONT[k] == 'afrique' && !/^(MAR|DZA|TUN|LBY|EGY|SDN|SAH|XAB)$/.test(k), rAmN: k => CARTE_CONT[k] == 'ameriqueN', rAmS: k => CARTE_CONT[k] == 'ameriqueS',
    rAsieE: k => /^(CHN|JPN|KOR|PRK|MNG|TWN)$/.test(k), rAsieSE: k => /^(THA|VNM|KHM|LAO|MMR|MYS|IDN|PHL|SGP|BRN|TLS)$/.test(k) };
  const ctx = document.createElement('canvas').getContext('2d'), p2 = {};
  const P2 = d => p2[d.length + d.slice(0, 40)] || (p2[d.length + d.slice(0, 40)] = new Path2D(d));
  const dans = (f, x, y, m) => { const p = P2(f.d); if (ctx.isPointInPath(p, x, y)) return true; if (!m) return false; ctx.lineWidth = m * 2; return ctx.isPointInStroke(p, x, y); };

  class Carte {
    constructor(el, vue, { bords = true, fixe = false } = {}) {
      this.el = el; this.vue = vue; this.v = CARTE_VUES[vue]; this.cam = { x: 0, y: 0, k: 1 }; this.fixe = fixe; const v = this.v;
      const p = (k, f, c) => `<path data-k="${k}" class="${c}" d="${f.d}"/>`;
      const lignes = v.lignes ? Object.entries(v.lignes).map(([n, d]) => `<path class="py-ligne" d="${d}"/>`).join('') : '';
      el.innerHTML = `<svg class="py-svg${bords ? '' : ' py-sans'}" role="img" aria-label="Carte"><defs><pattern id="pyT" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="#1c5fa8"/></pattern><pattern id="pyH" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0h12v12H0z" fill="#d8d0ba"/><path d="M0 0v12" stroke="#a39a80" stroke-width="5"/></pattern></defs>
      <g class="py-g">${v.fond ? `<path class="py-mer" d="${v.fond}"/>` : `<path class="py-mer" d="M-3000-3000h9000v9000h-9000z"/>`}${Object.entries(v.oc || {}).map(([k, f]) => p(k, f, 'py-oc')).join('')}
      <g class="py-terres">${Object.entries(v.p).map(([k, f]) => p(k, f, 'py-p' + (/^(SAH|X)/.test(k) ? ' py-neutre' : '') + (v.fond || this.chez(k) ? '' : ' py-loin'))).join('')}</g>${Object.entries(v.rel || {}).map(([k, f]) => p(k, f, 'py-rel')).join('')}${lignes}<g class="py-plus"></g></g><g class="py-haut"></g></svg>
      <div class="py-zoom"><button type="button" data-z="1.6" aria-label="Agrandir">+</button><button type="button" data-z=".625" aria-label="Réduire">−</button><button type="button" data-z="0" aria-label="Revenir à la vue de départ">⟲</button></div>`;
      this.svg = el.querySelector('svg'); this.g = el.querySelector('.py-g'); this.haut = el.querySelector('.py-haut'); this.etiq = []; this.pts = [];
      el.querySelectorAll('[data-z]').forEach(b => b.onclick = () => +b.dataset.z ? this.zoom(+b.dataset.z) : this.cadre(this.dep, 1));
      this.gestes(); this.ro = new ResizeObserver(() => { this.taille(); this.dep && this.cadre(this.dep); }); this.ro.observe(el); this.taille();
    }
    chez(k) { return CARTE_CONT[k] == this.vue || (this.vue == 'ameriqueN' && CARTE_CONT[k] == 'ameriqueN') || (this.vue == 'asie' && k == 'RUS') || (this.vue == 'ameriqueS' && k == 'FRA'); }
    taille() { this.W = this.el.clientWidth || 300; this.H = this.el.clientHeight || 300; }
    pose() { const c = this.cam; this.g.setAttribute('transform', `translate(${c.x} ${c.y}) scale(${c.k})`);
      for (const e of this.etiq) e.n.setAttribute('transform', `translate(${Math.max(e.l / 2 + 6, Math.min(this.W - e.l / 2 - 6, e.x * c.k + c.x))} ${Math.max(20, Math.min(this.H - 12, e.y * c.k + c.y + e.dy))})`);
      for (const e of this.pts) e.n.setAttribute('transform', `translate(${e.x * c.k + c.x} ${e.y * c.k + c.y})`); }
    borne(c) { const v = this.v, m = v.fond ? 0 : 500, k0 = v.fond ? Math.min(this.W / v.w, this.H / v.h) : Math.max(Math.min(this.W / v.w, this.H / v.h) * .8, this.W / (v.w + 2 * m), this.H / (v.h + 2 * m)); c.k = Math.max(k0, Math.min(k0 * 14, c.k));
      const b = (t, w, W, k) => { const a = -(-m) * k, z = W - (w + m) * k; return z > a ? (a + z) / 2 : Math.max(z, Math.min(a, t)); }; c.x = b(c.x, v.w, this.W, c.k); c.y = b(c.y, v.h, this.H, c.k); return c; }
    cadre(b, anime) { this.dep = b; const k = Math.min(this.W / (b[2] - b[0]), this.H / (b[3] - b[1])); this.vers(this.borne({ k, x: this.W / 2 - (b[0] + b[2]) / 2 * k, y: this.H / 2 - (b[1] + b[3]) / 2 * k }), anime); }
    vers(c, anime) { cancelAnimationFrame(this.af); if (!anime || matchMedia('(prefers-reduced-motion:reduce)').matches) { this.cam = c; return this.pose(); }
      const a = { ...this.cam }, t0 = performance.now(); const pas = t => { let u = Math.min(1, Math.max(0, (t - t0) / 450)); u = 1 - (1 - u) ** 3; const k = a.k * (c.k / a.k) ** u;
        const s = c.k == a.k ? u : (k - a.k) / (c.k - a.k); this.cam = { k, x: a.x + (c.x - a.x) * s, y: a.y + (c.y - a.y) * s }; this.pose(); if (u < 1) this.af = requestAnimationFrame(pas); }; this.af = requestAnimationFrame(pas); }
    zoom(f, x = this.W / 2, y = this.H / 2, anime = 1) { const a = this.cam, c = this.borne({ k: a.k * f, x: 0, y: 0 }), r = c.k / a.k; this.vers(this.borne({ k: c.k, x: x - (x - a.x) * r, y: y - (y - a.y) * r }), anime); }
    gestes() { const pt = new Map(); let bouge, d0; const s = this.svg; const pos = e => { const r = s.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      s.onpointerdown = e => { cancelAnimationFrame(this.af); try { s.setPointerCapture(e.pointerId); } catch (x) { } pt.set(e.pointerId, pos(e)); if (pt.size == 1) { bouge = 0; d0 = pos(e); } else bouge = 99; };
      s.onpointermove = e => { if (!pt.has(e.pointerId)) return; const n = pos(e), v = pt.get(e.pointerId); if (pt.size == 1) { bouge = Math.max(bouge, Math.hypot(n[0] - d0[0], n[1] - d0[1])); if (bouge > 9 && !this.fixe) { this.cam = this.borne({ k: this.cam.k, x: this.cam.x + n[0] - v[0], y: this.cam.y + n[1] - v[1] }); this.pose(); } }
        else { const o = [...pt].find(q => q[0] != e.pointerId)[1]; const f = Math.hypot(n[0] - o[0], n[1] - o[1]) / (Math.hypot(v[0] - o[0], v[1] - o[1]) || 1); this.zoom(f, (n[0] + o[0]) / 2, (n[1] + o[1]) / 2, 0); } pt.set(e.pointerId, n); };
      const fin = e => { if (!pt.delete(e.pointerId)) return; if (!pt.size && bouge <= 9 && e.type == 'pointerup' && this.touche) { const [x, y] = pos(e); this.touche(...this.monde(x, y)); } }; s.onpointerup = fin; s.onpointercancel = fin;
      s.onwheel = e => { e.preventDefault(); this.zoom(e.deltaY < 0 ? 1.2 : 1 / 1.2, ...pos(e), 0); }; }
    monde(x, y) { return [(x - this.cam.x) / this.cam.k, (y - this.cam.y) / this.cam.k]; }
    // Formes d'un repère
    cles(id) { const v = this.v; if (v.points && v.points[id]) return []; if ((v.oc || {})[id] || (v.rel || {})[id] || v.p[id]) return [id]; const g = groupes[id] || (k => CARTE_CONT[k] == id || (id == 'europe' && k == 'RUE') || (id == 'asie' && k == 'RUA')); return Object.keys(v.p).filter(g); }
    formes(id) { const v = this.v; return this.cles(id).map(k => (v.oc || {})[k] || (v.rel || {})[k] || v.p[k]); }
    boite(id) { const q = this.v.points && this.v.points[id]; if (q) return [q[0] - 60, q[1] - 60, q[0] + 60, q[1] + 60]; const b = [1e9, 1e9, -1e9, -1e9]; for (const f of this.formes(id)) { b[0] = Math.min(b[0], f.b[0]); b[1] = Math.min(b[1], f.b[1]); b[2] = Math.max(b[2], f.b[2]); b[3] = Math.max(b[3], f.b[3]); } const v = this.v; return [Math.max(-60, b[0]), Math.max(-60, b[1]), Math.min(v.w + 60, b[2]), Math.min(v.h + 60, b[3])]; }
    centre(id) { const q = this.v.points && this.v.points[id]; if (q) return q; const r = this.v.fond && { afrique: 'TCD', europe: 'POL', asie: 'CHN', rSubsah: 'COD' }[id]; if (r) return this.v.p[r].c; const a = b => (b[2] - b[0]) * (b[3] - b[1]); const f = this.formes(id).sort((x, y) => a(y.b) - a(x.b))[0]; const v = this.v; const c = f.c; return [Math.max(20, Math.min(v.w - 20, c[0])), Math.max(20, Math.min(v.h - 20, c[1]))]; }
    marque(id, c, non) { if (this.v.points && this.v.points[id]) { const e = this.pts.find(e => e.id == id); if (e) e.n.classList.toggle(c, !non); return; } for (const k of this.cles(id)) for (const n of this.g.querySelectorAll(`[data-k="${k}"]`)) { n.classList.toggle(c, !non); } }
    propre(...cs) { for (const c of cs) this.svg.querySelectorAll('.' + c).forEach(n => n.classList.remove(c)); }
    // Étiquette posée sans cacher un petit pays ni une autre étiquette (calcul pour le cadrage de la mission)
    etiquette(id, t, c = '') { const [x, y] = this.centre(id), d = this.dep || [0, 0, this.v.w, this.v.h], k = Math.min(this.W / (d[2] - d[0]), this.H / (d[3] - d[1])), l = t.length * 9 + 18; let essais = [5, 36, -26];
      if (this.v.points && this.v.points[id]) essais = [-24, 36, -54]; else { const a = b => (b[2] - b[0]) * (b[3] - b[1]), f = this.formes(id).sort((x, y) => a(y.b) - a(x.b))[0], b = this.cles(id).length > 1 ? this.boite(id) : f.b, w = (b[2] - b[0]) * k, h = (b[3] - b[1]) * k; if (c == 'py-fort' ? w * h < l * 75 || h < 46 : h < 20 || w < 30) essais = [(b[1] - y) * k - 14, (b[3] - y) * k + 28, (b[1] - y) * k - 44, (b[3] - y) * k + 58]; }
      const libre = dy => this.etiq.every(e => Math.abs(e.x - x) * k > (e.l + l) / 2 || Math.abs(e.y * k + e.dy - y * k - dy) > 29); return this.texte(x, y, t, c, essais.find(libre) ?? essais[0]); }
    texte(x, y, t, c = '', dy = 5) { const n = document.createElementNS(NS, 'g'); n.setAttribute('class', 'py-et ' + c); this.haut.append(n); n.innerHTML = `<rect rx="7"/><text text-anchor="middle">${esc(t)}</text>`; const w = n.querySelector('text').getComputedTextLength() + 18; const r = n.firstChild; r.setAttribute('x', -w / 2); r.setAttribute('y', -20); r.setAttribute('width', w); r.setAttribute('height', 28); const e = { n, x, y, dy, l: w }; this.etiq.push(e); this.pose(); return e; }
    point(id, x, y, c = '', etoile) { const n = document.createElementNS(NS, 'g'); n.setAttribute('class', 'py-pt ' + c); n.innerHTML = etoile ? '<path d="M0-12l3.5 8 8.5.7-6.5 5.6 2 8.4L0 6.2-7.5 10.7l2-8.4L-12-3.3l8.5-.7z"/>' : '<circle r="8"/>'; this.haut.prepend(n); const e = { id, n, x, y }; this.pts.push(e); this.pose(); return e; }
    vide() { this.haut.textContent = ''; this.etiq = []; this.pts = []; }
    // Ce que l'on touche. cible : indulgence pour les petits pays et les îles
    bon(id, x, y) { if (!this.proche(id, x, y)) return false; return this.accepte(id, x, y); }
    // À côté de la cible : accepté seulement si aucun autre lieu n’est plus près
    proche(id, x, y) { if (this.v.points && this.v.points[id] || dans2(this, id, x, y)) return true; const d = i => { const q = this.centre(i); return Math.hypot(q[0] - x, q[1] - y); }, k = this.sous(x, y), a = mission ? mission.lot.items.map(i => i[0]).filter(i => i != id) : []; if (k && mission && mission.lot.genre == 'pays' && k != id) a.push(k); return a.every(i => d(i) > d(id)); }
    accepte(id, x, y) { const q = this.v.points && this.v.points[id], k = this.cam.k; if (q) { const d = p => Math.hypot(p[0] - x, p[1] - y); return d(q) < 34 / k && this.pts.every(e => e.id == id || d([e.x, e.y]) >= d(q)); }
      const fs = this.formes(id), b = this.boite(id), t = Math.min(b[2] - b[0], b[3] - b[1]) * k, m = (t < 44 ? 20 : t < 90 ? 12 : LOT_GROUPE(id) ? 14 : 5) / k; if (fs.some(f => dans(f, x, y))) return !(this.v.oc && this.v.oc[id] && this.sous(x, y)); const d = this.sous(x, y); return (!d || t < 44 || this.v.rel && this.v.rel[id]) && fs.some(f => dans(f, x, y, m)); }
    sous(x, y) { for (const k in this.v.p) if (dans(this.v.p[k], x, y)) return k; return null; }
    nomme(x, y, lot) { const v = this.v; if (lot.genre == 'point') { const e = this.pts.filter(e => Math.hypot(e.x - x, e.y - y) < 34 / this.cam.k).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y))[0]; return e ? nomVille(e.id) : null; }
      const autres = lot.items.find(i => dans2(this, i[0], x, y)); if (autres) return autres[1]; const k = this.sous(x, y); if (!k) { for (const o in v.oc || {}) if (dans(v.oc[o], x, y)) return LOT.oceans.items.find(i => i[0] == o)[1]; return v.oc ? 'une mer' : 'la mer'; }
      if (lot.genre == 'groupe') { const c = CARTE_CONT[k]; const i = LOT.continents.items.find(i => i[0] == c || (/^amerique/.test(c) && i[0] == 'amerique')); return k == 'RUE' ? 'l’Europe' : i ? i[1] : null; } return nomPays(k); }
    fin() { this.ro.disconnect(); cancelAnimationFrame(this.af); }
  }
  const LOT_GROUPE = id => !!groupes[id] || LOT.continents.items.some(i => i[0] == id);
  const dans2 = (c, id, x, y) => !(c.v.points && c.v.points[id]) && c.formes(id).some(f => dans(f, x, y));
  const NOMS = {}; PAYS_LOTS.forEach(l => l.items.forEach(i => NOMS[i[0]] = i[1])); NOMS.RUE = NOMS.RUA = NOMS.RUS;
  const nomPays = k => NOMS[k] || CARTE_NOMS[k], nomVille = k => NOMS[k] || maj(k);

  function cadreLot(lot, c) { if (lot.vue == 'monde') return [0, 0, c.v.w, c.v.h]; const b = [1e9, 1e9, -1e9, -1e9]; const v = c.v;
    for (const i of lot.items) { const q = c.boite(i[0]); if (i[0] == 'RUS') q[3] = q[3] * .8; b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[2]); b[3] = Math.max(b[3], q[3]); }
    const w = Math.max(b[2] - b[0], v.w * .36), h = Math.max(b[3] - b[1], v.w * .3), x = (b[0] + b[2]) / 2, y = (b[1] + b[3]) / 2; return [x - w * .58, y - h * .6, x + w * .58, y + h * .58]; }

  /* ---------- Accueil ---------- */
  function etatPays() { const r = {}; for (const l of PAYS_LOTS) if (l.genre == 'pays') for (const i of l.items) r[i[0]] = L(l.id).c ? 3 : L(l.id).p ? 2 : L(l.id).t ? 1 : 0; return r; }
  function accueil() { fin(); const o = ordre(), c = conseil(), e = etatPays(), tot = Object.keys(e).filter(k => o.some(id => LOT[id].items.some(i => i[0] == k) && LOT[id].genre == 'pays')), places = tot.filter(k => e[k] > 1).length;
    const ligne = id => { const l = LOT[id], n = etoiles(id), a = attente(id), s = suite(id); return `<button type="button" class="py-lot${c && c[0] == id ? ' py-ici' : ''}" data-lot="${id}"><b>${l.titre}</b><span class="py-et4" aria-label="${n} étoiles sur ${max(id)}">${'★'.repeat(n)}<i>${'★'.repeat(max(id) - n)}</i></span><small>${s == 'confirmer' ? 'Révision prête' : a > 0 ? `Révision dans ${a} jour${a > 1 ? 's' : ''}` : !L(id).v ? `${l.items.length} ${l.genre == 'pays' ? 'pays' : 'repères'}` : s ? ETAPES[s] : 'Terminé'}</small></button>`; };
    const bloc = (t, d, f) => { const q = o.filter(f); return q.length ? `<section><h3>${t}</h3>${d ? `<p>${d}</p>` : ''}<div class="py-lots">${q.map(ligne).join('')}</div></section>` : ''; };
    racine.innerHTML = `<div class="py-acc"><div class="py-hero"><div class="py-carte"></div><div class="py-legende"><span><i class="n1"></i>touché</span><span><i class="n2"></i>placé</span><span><i class="n3"></i>retenu</span></div></div>
    <div class="py-col">${opt.retour ? '<button type="button" class="py-lien" data-quit>← Retour</button>' : ''}<div class="py-salut"><div class="py-comp">${opt.compagnon ? opt.compagnon('malin') : ''}</div><div><h2>Le tour du monde</h2><p><b>${places}</b> pays placés sur ${tot.length}. ${places ? 'La carte se colore avec tes réussites.' : 'La carte est vide : à toi de la colorer !'}</p></div></div>
    ${c ? `<button type="button" class="py-gros" data-go>${L(c[0]).v ? 'Continuer' : 'Partir'} : ${LOT[c[0]].titre}</button>` : '<p class="py-bravo">Tu as tout terminé. Chapeau !</p>'}
    ${bloc('Les repères du monde', opt.niveau == '6e' ? 'À savoir en 6e.' : 'Les bases pour bien se repérer.', id => LOT[id].vue == 'monde')}
    ${Object.entries(CONTS).map(([k, t]) => bloc(t, '', id => LOT[id].vue.startsWith(k))).join('')}<p class="py-source">Cartes : Natural Earth, domaine public.</p></div></div>`;
    carte = new Carte($('.py-carte'), 'monde'); const v = carte.v; carte.cadre([0, 0, v.w, v.h]); for (const k in e) if (e[k]) { const ks = k == 'RUS' ? ['RUE', 'RUA'] : [k]; ks.forEach(k => carte.marque(k, 'n' + e[k])); }
    carte.touche = (x, y) => { const k = carte.sous(x, y); if (!k) return; const kk = /^RU/.test(k) ? 'RUS' : k; carte.vide(); if (e[kk]) carte.texte(x, y, nu(nomPays(kk)), '', -14); else carte.texte(x, y, '?', '', -14); };
    racine.querySelectorAll('[data-lot]').forEach(b => b.onclick = () => fiche(b.dataset.lot)); const g = $('[data-go]'); if (g) g.onclick = () => lancer(...c); const q = $('[data-quit]'); if (q) q.onclick = () => { fin(); opt.retour(); }; }
  function fiche(id) { const l = LOT[id], e = L(id), a = attente(id), s = suite(id); const d = document.createElement('div'); d.className = 'py-voile';
    const et = [['voir', 1, e.v], ['toucher', e.v, e.t], ['placer', e.t, e.p], ['confirmer', e.p && (a <= 0 || opt.essai), e.c], ...(l.genre == 'pays' ? [['capitales', e.p, e.k]] : [])];
    d.innerHTML = `<div class="py-fiche" role="dialog" aria-modal="true" aria-label="${esc(l.titre)}"><h2>${l.titre}</h2><p>${l.items.map(i => nu(i[1])).join(', ')}.</p>${et.map(([k, ok, f]) => `<button type="button" class="py-etape${s == k ? ' py-ici' : ''}" data-e="${k}" ${ok ? '' : 'disabled'}><b>${ETAPES[k]}</b><span>${f ? (k == 'voir' ? 'vu' : '★') : !ok ? (k == 'confirmer' && e.p ? `dans ${a} jour${a > 1 ? 's' : ''}` : 'après') : k == 'confirmer' && a > 0 ? 'ouvert pour l’essai' : ''}</span></button>`).join('')}<button type="button" class="py-lien" data-x>Fermer</button></div>`;
    racine.append(d); const x = () => d.remove(); d.onclick = ev => { if (ev.target == d) x(); }; d.querySelector('[data-x]').onclick = x; d.querySelectorAll('[data-e]').forEach(b => b.onclick = () => lancer(id, b.dataset.e)); (d.querySelector('.py-ici') || d.querySelector('button')).focus(); }

  /* ---------- Mission ---------- */
  function fin() { if (carte) carte.fin(); carte = null; if (mission) clearTimeout(mission.t); mission = null; document.querySelectorAll('.py-vol').forEach(n => n.remove()); }
  function lancer(id, etape) { fin(); const lot = LOT[id]; mission = { lot, etape, i: 0, bons: 0, faits: 0 };
    racine.innerHTML = `<div class="py-mis"><div class="py-barre"><button type="button" data-quit aria-label="Quitter la mission">✕</button><b>${lot.titre}</b><span class="py-nom">${ETAPES[etape]}</span><div class="py-prog" aria-hidden="true"></div></div><div class="py-carte"></div><div class="py-pan"><div class="py-comp"></div><div class="py-txt" aria-live="polite"></div><div class="py-act"></div></div></div>`;
    $('[data-quit]').onclick = accueil; const sans = etape == 'placer' && lot.genre == 'pays'; carte = new Carte($('.py-carte'), lot.vue, { bords: !sans }); if (lot.vue == 'monde' && lot.genre != 'pays') carte.svg.classList.add('py-monde', 'py-' + lot.genre); mission.cadre = cadreLot(lot, carte); carte.cadre(mission.cadre);
    if (lot.genre == 'point') points(); ({ voir, toucher: questions, confirmer: questions, placer: questions, capitales: capVoir })[etape](); }
  const points = () => { for (const k in carte.v.points) if (mission.lot.id == 'ports' ? !/^(londres|delhi|mexico)$/.test(k) : LOT.villes1.items.concat(LOT.villes2.items).some(i => i[0] == k)) carte.point(k, ...carte.v.points[k]); };
  function dire(h, titre, t) { $('.py-comp').innerHTML = opt.compagnon ? opt.compagnon(h) : ''; $('.py-txt').innerHTML = (titre ? `<h2>${titre}</h2>` : '') + (t ? `<p>${t}</p>` : ''); }
  function actions(...bs) { const a = $('.py-act'); a.innerHTML = ''; for (const [t, f, c = 'py-gros'] of bs) { const b = document.createElement('button'); b.type = 'button'; b.className = c; b.innerHTML = t; b.onclick = f; a.append(b); } return a; }
  const prog = (n, t) => { $('.py-prog').innerHTML = Array.from({ length: t }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join(''); };

  function voir() { const m = mission, l = m.lot, [id, nom, tip] = l.items[m.i]; prog(m.i + 1, l.items.length); carte.vide(); if (l.genre == 'point') points(); carte.propre('py-cible', 'py-vu');
    for (let j = 0; j < m.i; j++) { carte.marque(l.items[j][0], 'py-vu'); carte.etiquette(l.items[j][0], nu(l.items[j][1]), 'py-pale'); } carte.marque(id, 'py-cible'); carte.etiquette(id, nu(nom), 'py-fort'); carte.cadre(m.cadre, 1);
    dire('content', maj(nom), tip); poseAstuce(id); const der = m.i == l.items.length - 1;
    actions(...(m.i ? [['←', () => { m.i--; voir(); }, 'py-doux']] : []), [der ? 'À moi de jouer' : 'Suivant', () => { if (!der) { m.i++; return voir(); } L(l.id).v = 1; sauver(); lancer(l.id, 'toucher'); }], ['Mon astuce', () => ecrire(l.items[m.i], () => mission == m && poseAstuce(id)), 'py-doux']); }

  const lettre = (m, i) => m.etape == 'placer' ? `Place ${i[1]}` : `Touche ${i[1]}`;
  function questions() { const m = mission; m.file = melange(m.lot.items).map(i => ({ i, n: 0 })); m.total = m.file.length; m.bons = 0; m.poses = []; question(); }
  function question() { const m = mission; if (!m) return; prog(m.faits, m.total); if (!m.file.length) return bilan(); const q = m.q = m.file.shift(); m.t0 = Date.now(); m.fige = 0; carte.propre('py-cible', 'py-rate', 'py-ok'); carte.vide(); if (m.lot.genre == 'point') points();
    if (m.etape == 'placer') return placer(q); dire('malin', q.cap ? `Touche le pays dont la capitale est ${q.i2}` : lettre(m, q.i), ''); aide(q); carte.cadre(m.cadre, 1); carte.touche = (x, y) => repond(x, y); }
  const aide = q => actions(['Explique-moi', () => { q.aide = 1; $('.py-txt').querySelector('p')?.remove(); $('.py-txt').insertAdjacentHTML('beforeend', `<p>${q.cap ? `C’est la capitale ${de(q.i[1])}. ` : ''}${q.i[2]}</p>`); poseAstuce(q.i[0]); }, 'py-doux']);
  // Réponse plus rapide que la lecture et fausse : elle ne compte pas, et on fait une petite pause
  function tropVite() { const m = mission; if (Date.now() - m.t0 > 900) return false; m.fige = 1; dire('calme', 'Prends ton temps', `Regarde bien la carte. ${lettre(m, m.q.i)}.`); setTimeout(() => { if (mission == m) { m.fige = 0; m.t0 = Date.now() - 900; } }, 2500); return true; }
  function juste(q, t) { const m = mission; m.faits++; if (!q.n && !(q.cap && q.aide)) m.bons++; m.fige = 1; dire('content', q.n ? 'Cette fois, c’est bon !' : ['Bien vu !', 'Exact !', 'Dans le mille !', 'C’est ça !'][m.faits % 4], t); prog(m.faits, m.total); actions(); m.t = setTimeout(question, 1500); }
  function rate(q) { const m = mission; if (!q.n) q.n = 0; q.n++; m.file.splice(Math.min(2, m.file.length), 0, q); }
  function repond(x, y) { const m = mission, q = m.q; if (m.fige) return; const id = q.i[0]; if (carte.bon(id, x, y)) { carte.marque(id, 'py-ok'); carte.etiquette(id, nu(q.i[1]), 'py-fort'); return juste(q, q.cap ? `${q.i2} est la capitale ${de(q.i[1])}.` : ''); }
    if (tropVite()) return; const n = carte.nomme(x, y, m.lot); if (!n && m.lot.genre == 'point') return dire('pensif', lettre(m, q.i), 'Touche l’un des points de la carte.'); m.fige = 1; rate(q);
    const k = carte.sous(x, y); if (m.lot.genre == 'pays' && k) { carte.marque(k, 'py-rate'); } if (n) carte.texte(x, y, nu(n), 'py-non', -14); montre(q, n ? `Ici, c’est ${n}.` : 'Ce n’est pas ici.'); }
  function montre(q, t) { const id = q.i[0]; carte.marque(id, 'py-cible'); carte.etiquette(id, nu(q.i[1]), 'py-fort'); dire('pensif', t, `${maj(q.i[1])} est en rouge. ${q.i[2]}`); poseAstuce(id); actions(['J’ai compris', question]); }

  /* Placer : silhouette ou étiquette à faire glisser, ou simplement toucher l'endroit */
  function placer(q) { const m = mission, l = m.lot, id = q.i[0], pays = l.genre == 'pays'; for (const p of m.poses) { carte.marque(p, 'py-pose'); } if (l.genre == 'point') carte.vide();
    dire('malin', lettre(m, q.i), pays ? 'Fais glisser le pays au bon endroit.' : l.genre == 'point' ? 'Fais glisser l’épingle au bon endroit.' : 'Fais glisser l’étiquette au bon endroit.'); const a = aide(q); carte.cadre(m.cadre, 1);
    const t = document.createElement('div'); t.className = 'py-piece'; const b = carte.boite(id), w = b[2] - b[0], h = b[3] - b[1];
    const sil = (W, H) => `<svg width="${W}" height="${H}" viewBox="${b[0]} ${b[1]} ${w} ${h}">${carte.formes(id).map(f => `<path d="${f.d}"/>`).join('')}</svg>`; const r = Math.min(96 / w, 84 / h);
    const ep = '<svg width="34" height="46" viewBox="-17 -44 34 46"><path d="M0 0C-4-14-15-18-15-29a15 15 0 0 1 30 0C15-18 4-14 0 0z"/><circle cy="-29" r="5"/></svg>';
    t.innerHTML = pays ? sil(w * r, h * r) : l.genre == 'point' ? ep : `<b>${esc(nu(q.i[1]))}</b>`; a.prepend(t);
    const essai = (x, y) => { if (m.fige) return; const [X, Y] = carte.monde(x, y); verifie(q, X, Y, b); }; carte.touche = (X, Y) => { if (!m.fige) verifie(q, X, Y, b); };
    t.onpointerdown = e => { if (m.fige) return; e.preventDefault(); const v = document.createElement('div'); v.className = 'py-vol ' + (pays ? '' : l.genre == 'point' ? 'py-ep' : 'py-lab'); const k = carte.cam.k; const W = Math.max(10, w * k), H = Math.max(10, h * k); v.innerHTML = pays ? sil(W, H) : t.innerHTML; document.body.append(v); t.classList.add('py-parti');
      const dy = e.pointerType == 'mouse' ? 0 : pays ? (H < 150 ? -(H / 2 + 34) : 0) : -44; const va = ev => { v.style.transform = `translate(${ev.clientX}px,${ev.clientY + dy}px) translate(-50%,${l.genre == 'point' ? '-100%' : '-50%'})`; }; va(e);
      const lache = ev => { removeEventListener('pointermove', va); removeEventListener('pointerup', lache); removeEventListener('pointercancel', lache); v.remove(); t.classList.remove('py-parti'); if (ev.type == 'pointercancel' || mission != m) return; const R = carte.el.getBoundingClientRect(), x = ev.clientX - R.left, y = ev.clientY + dy - R.top; if (x < 0 || y < 0 || x > R.width || y > R.height) return; essai(x, y); };
      addEventListener('pointermove', va); addEventListener('pointerup', lache); addEventListener('pointercancel', lache); }; }
  function verifie(q, X, Y, b) { const m = mission, l = m.lot, id = q.i[0], k = carte.cam.k; let ok, c; if (l.genre == 'pays') { c = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2]; const tol = Math.max(30 / k, .22 * Math.min(b[2] - b[0], b[3] - b[1])); ok = Math.hypot(X - c[0], Y - c[1]) < tol; }
    else if (l.genre == 'point') { c = carte.v.points[id]; ok = Math.hypot(X - c[0], Y - c[1]) < Math.max(26 / k, 45); } else { c = carte.centre(id); ok = carte.bon(id, X, Y); }
    if (ok) { m.poses.push(id); if (l.genre == 'point') carte.point(id, ...c, 'py-ok'); carte.marque(id, 'py-ok'); carte.etiquette(id, nu(q.i[1]), 'py-fort'); return juste(q, ''); }
    if (tropVite()) return; m.fige = 1; rate(q); const dx = c[0] - X, dy = c[1] - Y, o = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)), dir = { 0: 'à l’est', 1: 'au sud-est', 2: 'au sud', 3: 'au sud-ouest', 4: 'à l’ouest', '-4': 'à l’ouest', '-3': 'au nord-ouest', '-2': 'au nord', '-1': 'au nord-est' }[o]; const km = carte.v.km ? Math.round(Math.hypot(dx, dy) * carte.v.km / 50) * 50 : 0;
    carte.point('x', X, Y, 'py-rate'); if (l.genre == 'point') carte.point(id, ...c, 'py-cible'); montre(q, l.genre == 'pays' ? `${km < 500 ? 'Presque' : 'Pas encore'} : c’est ${km.toLocaleString('fr-FR')} km plus ${dir}.` : `C’est plus ${dir}.`); }

  /* Capitales */
  function capVoir() { const m = mission, l = m.lot, [id, nom, , tip] = l.items[m.i], cap = CAPITALES[id]; prog(m.i + 1, l.items.length); carte.vide(); carte.propre('py-cible'); carte.marque(id, 'py-cible'); const q = carte.v.villes[id]; carte.point(id, ...q, 'py-cap', 1); carte.texte(...q, cap, 'py-fort', -22); carte.cadre(m.cadre, 1); const der = m.i == l.items.length - 1;
    dire('content', `${maj(nom)} : ${cap}`, tip); actions(...(m.i ? [['←', () => { m.i--; capVoir(); }, 'py-doux']] : []), [der ? 'À moi de jouer' : 'Suivant', () => { if (!der) { m.i++; return capVoir(); } carte.propre('py-cible');
      const a = melange(l.items).map(i => ({ i, n: 0, qcm: 1 })), b = melange(l.items).map(i => ({ i, n: 0, cap: 1, i2: CAPITALES[i[0]] })); m.file = [...a, ...b]; m.total = m.file.length; m.faits = 0; m.bons = 0; capQ(); }]); }
  function capQ() { const m = mission; if (!m) return; if (!m.file.length || !m.file[0].qcm) return question(); prog(m.faits, m.total); const q = m.q = m.file.shift(); m.fige = 0; m.t0 = Date.now(); carte.touche = null; carte.vide(); carte.propre('py-cible', 'py-ok', 'py-rate'); carte.marque(q.i[0], 'py-cible'); carte.etiquette(q.i[0], nu(q.i[1]), 'py-fort');
    const c = CAPITALES[q.i[0]], autres = melange(Object.keys(carte.v.villes).filter(k => k != q.i[0] && carte.chez(k) && PAYS_LOTS.some(l => l.genre == 'pays' && l.vue == m.lot.vue && l.items.some(i => i[0] == k))).map(k => CAPITALES[k])).slice(0, 3); dire('malin', `Quelle est la capitale ${de(q.i[1])} ?`, '');
    actions(...melange([c, ...autres]).map(t => [esc(t), () => { if (m.fige) return; const s = () => { carte.point('v', ...carte.v.villes[q.i[0]], 'py-cap', 1); }; if (t == c) { s(); m.faits++; if (!q.n) m.bons++; m.fige = 1; dire('content', 'Exact !', `${c} est la capitale ${de(q.i[1])}.`); actions(); m.t = setTimeout(capQ, 1500); } else { if (Date.now() - m.t0 < 900) { dire('calme', 'Prends ton temps', `Quelle est la capitale ${de(q.i[1])} ?`); m.fige = 1; setTimeout(() => m.fige = 0, 2500); return; } m.fige = 1; s(); q.n++; const j = m.file.findIndex(z => !z.qcm); m.file.splice(Math.min(2, j < 0 ? m.file.length : j), 0, q); dire('pensif', `C’est ${c}`, q.i[3]); actions(['J’ai compris', capQ]); } }, 'py-choix'])); }

  /* Bilan : étoile si au plus 1 erreur sur 5 du premier coup */
  function bilan() { const m = mission, l = m.lot, e = L(l.id), ok = m.bons >= Math.floor(m.total * .8), nouv = ok && !e[{ toucher: 't', placer: 'p', confirmer: 'c', capitales: 'k' }[m.etape]];
    if (ok) { if (m.etape == 'toucher') e.t = 1; if (m.etape == 'placer' && !e.p) { e.p = 1; e.pd = Date.now(); } if (m.etape == 'confirmer') e.c = 1; if (m.etape == 'capitales') e.k = 1; } else if (m.etape == 'confirmer') e.pd = Date.now() - (DELAI - 1) * JOUR;
    sauver(); if (nouv) opt.gain && opt.gain({ type: m.etape, lot: l.id, bons: m.bons, total: m.total }); carte.touche = null; carte.propre('py-cible', 'py-ok', 'py-rate', 'py-pose'); carte.vide(); l.items.forEach(i => { if (l.genre == 'point') carte.point(i[0], ...carte.v.points[i[0]], 'py-ok'); carte.marque(i[0], ok ? 'py-ok' : 'py-vu'); carte.etiquette(i[0], nu(i[1])); }); carte.cadre(m.cadre, 1); prog(m.total, m.total);
    const s = { toucher: 'placer', placer: l.genre == 'pays' ? 'capitales' : null }[m.etape]; dire(ok ? 'content' : 'calme', ok ? (nouv ? 'Une étoile de plus !' : 'Réussi !') : 'Tu y es presque', `${m.bons} sur ${m.total} du premier coup. ` + (ok ? (m.etape == 'placer' ? `On vérifie dans ${DELAI} jours que tu t’en souviens.` : m.etape == 'confirmer' ? 'C’est retenu pour de bon.' : '') : 'Encore un tour et l’étoile est à toi.'));
    actions(...(ok ? [s ? [s == 'placer' ? 'Je place' : 'Les capitales', () => lancer(l.id, s)] : ['La carte du monde', accueil], ...(s ? [['La carte du monde', accueil, 'py-doux']] : [])] : [['Un autre tour', () => lancer(l.id, m.etape)], ['Revoir', () => lancer(l.id, m.etape == 'capitales' ? 'capitales' : 'voir'), 'py-doux']])); }

  return { monter(el, o) { fin(); racine = el; el.classList.add('py'); opt = { niveau: '6e', sauver() { }, ...o }; S = opt.etat && opt.etat.lots ? opt.etat : { v: 1, lots: {} }; accueil(); }, accueil, fin, lancer, get _() { return { carte, mission, S }; }, points: () => PAYS_ORDRE[opt.niveau].reduce((a, id) => a + etoiles(id), 0) };
})();
