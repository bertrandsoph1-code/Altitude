/* Lire une feuille prise en photo, sur l'appareil. La photo n'est ni envoyée ni gardée. Le lecteur (5 Mo) est un fichier du jeu, chargé à la première photo. */
const PHOTO = (() => {
  let ouvrier = null, suivi = null, panne = null;
  const script = u => new Promise((ok, non) => { const s = document.createElement('script'); s.src = u; s.onload = ok; s.onerror = () => non(new Error('fichier absent : ' + u)); document.head.append(s); });
  /* Gris, puis on efface les ombres : chaque point est comparé à la clarté du papier autour de lui. */
  function nettoie(img) {
    const w0 = img.naturalWidth || img.width, h0 = img.naturalHeight || img.height, k = Math.min(1, 2200 / Math.max(w0, h0)), g = Math.max(w0, h0) < 1100 ? 1.8 : 1, w = Math.round(w0 * k * g), h = Math.round(h0 * k * g), c = Object.assign(document.createElement('canvas'), { width: w, height: h }), x = c.getContext('2d', { willReadFrequently: true });
    x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(img, 0, 0, w, h); const d = x.getImageData(0, 0, w, h), p = d.data, B = 24, bw = Math.ceil(w / B), bh = Math.ceil(h / B), M = new Float32Array(bw * bh), G = new Uint8ClampedArray(w * h);
    for (let i = 0; i < w * h; i++) G[i] = .3 * p[i * 4] + .59 * p[i * 4 + 1] + .11 * p[i * 4 + 2];
    for (let b = 0; b < bw * bh; b++) { const X = b % bw * B, Y = Math.floor(b / bw) * B, H = new Uint16Array(256); let n = 0; for (let yy = Y; yy < Math.min(h, Y + B); yy += 2) for (let xx = X; xx < Math.min(w, X + B); xx += 2) { H[G[yy * w + xx]]++; n++; } let s = 0, v = 255; for (; v > 0 && s < n * .2; v--) s += H[v]; M[b] = v + 1; }
    const P = M.map((_, b) => { let m = 0; const X = b % bw, Y = Math.floor(b / bw); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const a = X + i, q = Y + j; if (a >= 0 && q >= 0 && a < bw && q < bh) m = Math.max(m, M[q * bw + a]); } return m; }), at = (a, b) => P[Math.max(0, Math.min(bh - 1, b)) * bw + Math.max(0, Math.min(bw - 1, a))];
    for (let yy = 0; yy < h; yy++) { const fy = yy / B - .5, y0 = Math.floor(fy), ty = fy - y0; for (let xx = 0; xx < w; xx++) { const fx = xx / B - .5, x0 = Math.floor(fx), tx = fx - x0, f = (at(x0, y0) * (1 - tx) + at(x0 + 1, y0) * tx) * (1 - ty) + (at(x0, y0 + 1) * (1 - tx) + at(x0 + 1, y0 + 1) * tx) * ty, v = Math.max(0, Math.min(255, (G[yy * w + xx] / Math.max(f, 30) - .35) / .5 * 255)), i = (yy * w + xx) * 4; p[i] = p[i + 1] = p[i + 2] = v; } }
    x.putImageData(d, 0, 0); return c;
  }
  const lis = (f, a, b) => { let t; return Promise.race([lire(f, a, b), new Promise((_, non) => { panne = non; t = setTimeout(() => non(new Error('lecture trop longue')), 120000); })]).finally(() => { clearTimeout(t); panne = null; }).catch(e => { ouvrier?.terminate?.(); ouvrier = null; throw e; }); };
  async function lire(fichier, avance = () => {}, base = 'ocr/') {
    suivi = avance; avance(.02); const url = URL.createObjectURL(fichier), img = new Image(); try { img.src = url; await img.decode(); } catch (e) { URL.revokeObjectURL(url); throw new Error('image illisible'); }
    const c = nettoie(img); URL.revokeObjectURL(url); avance(.08);
    if (!ouvrier) { if (!window.Tesseract) await script(base + 'tesseract.min.js'); if (!window.OCR_FRA) await script(base + 'francais.js'); avance(.15); const abs = f => new URL(base + f, document.baseURI).href, d = Uint8Array.from(atob(window.OCR_FRA), x => x.charCodeAt(0));
      ouvrier = await Tesseract.createWorker([{ code: 'fra', data: d }], 1, { workerPath: abs('worker.min.js'), corePath: abs('noyau.js'), workerBlobURL: false, cacheMethod: 'none', logger: m => { if (m.status === 'recognizing text') suivi?.(.25 + m.progress * .75); }, errorHandler: e => { panne?.(new Error(String(e?.message || e))); } }); await ouvrier.setParameters({ preserve_interword_spaces: '0' }); }
    avance(.25); const r = (await ouvrier.recognize(c, {}, { text: true, blocks: true })).data, L = [], doute = [];
    const T = (r.blocks || []).flatMap(b => b.paragraphs.flatMap(p => p.lines)).map(l => { const W = l.words.slice(), b = x => /^[lI1i|!'’.]$/.test(x.text) && x.confidence < 92; if (W.length > 1 && b(W[W.length - 1])) W.pop(); if (W.length > 1 && b(W[0])) W.shift(); return { t: W.map(w => w.text).join(' ').trim(), W, y: (l.bbox.y0 + l.bbox.y1) / 2 }; }).filter(l => l.t), E = T.slice(1).map((l, i) => l.y - T[i].y).filter(e => e > 0).sort((x, y) => x - y), pas = E[Math.floor(E.length * .4)] || 0;
    T.forEach((l, i) => { if (i && l.y - T[i - 1].y > pas * 1.4) L.push(''); L.push(l.t); for (const w of l.W) if (w.confidence < 75 && /\p{L}/u.test(w.text)) doute.push(w.text); });
    c.width = c.height = 1; const t = range(L.join('\n')); if (!/\p{L}{2}/u.test(t)) throw new Error('aucun texte trouvé'); return { ...separe(t), doute: [...new Set(doute)].slice(0, 20) };
  }
  /* Titre en haut, auteur en bas : proposés à part, l'enfant vérifie. */
  function separe(t) { const L = t.split('\n'); let titre = '', auteur = ''; if (L.length > 3 && L[0].length < 50 && !/[.,;:…]$/.test(L[0]) && (!L[1] || /^[«"]?\s*\p{Lu}/u.test(L[1]))) { titre = L.shift(); } const d = L[L.length - 1]; if (L.length > 3 && d.length < 40 && !/[.,;:!?…»]$/.test(d) && /^\p{Lu}/u.test(d) && d.split(' ').filter(w => /^\p{Lu}/u.test(w)).length >= 2) auteur = L.pop(); return { texte: L.join('\n').trim(), titre, auteur }; }
  const range = t => t.replace(/[‘’`´]/g, '’').replace(/'/g, '’').replace(/<<|[“„]/g, '«').replace(/>>|”/g, '»').replace(/\|/g, 'l').replace(/[ \t]+/g, ' ').replace(/ +([,.])/g, '$1').replace(/\n{3,}/g, '\n\n').trim();
  return { lis, nettoie, ferme: () => { ouvrier?.terminate(); ouvrier = null; } };
})();
