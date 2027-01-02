'use strict';
/* Brouillon : une feuille quadrillée à côté de la réponse, pour poser un calcul au doigt ou au stylet. Rien n'est lu, noté ni enregistré.
   CALCULS : par notion, questions « niveau.numéro » à faire de tête (t) ou à poser (p). Les autres questions de ces notions : au choix. Une notion absente n'affiche pas de conseil. */
const CALCULS = {
  'maths.mental': { t: ['1.0', '1.1', '1.2', '1.3', '1.4', '2.0', '2.1', '2.2', '3.0', '3.1', '3.2', '3.3', '4.1'], p: [] },
  'maths.calcul': { t: [], p: ['1.0', '1.1', '2.0', '2.1', '2.2', '3.0', '3.1', '4.1', '4.2'] },
  'maths.multiples': { t: ['2.1', '3.1'], p: [] },
  'maths.fractions': { t: ['3.0'], p: [] },
  'maths.decimaux': { t: ['3.0', '3.1'], p: [] },
  'maths.division': { t: ['1.0', '1.1', '2.0'], p: ['2.1', '4.2'] },
  'maths.problemes': { t: ['1.1', '2.1', '3.2'], p: ['1.0', '4.1'] },
  'maths.durees': { t: ['1.1'], p: [] },
  'maths.mesures': { t: ['1.0', '2.0', '2.1', '2.3'], p: [] },
  'maths.aires': { t: ['1.0', '2.0', '2.2', '3.0'], p: [] },
  'maths.proportion': { t: ['1.0', '1.1', '2.0', '2.1'], p: [] },
  'maths.multiplication': { t: ['1.0', '4.2'], p: ['1.1', '2.0', '2.2', '3.0', '3.3', '4.1'] }
};
const CONSEILS = { t: 'De tête', p: 'Pose ton calcul, ici ou sur une feuille', l: 'De tête ou au brouillon, comme tu veux' };
function BROUILLON(A) {
  const { actions, $ } = A, CASE = 26; let N = null, cle = null, ouvert = false, refuse = false, choix = false, sorte = '', traits = [], gomme = false, cours = null, doigt = null, stylo = 0, veille = null;
  const conseil = q => { const c = CALCULS[q.s]; if (!c || q.type !== 'num') return ''; const k = q.d + '.' + q.t; return c.p.includes(k) ? 'p' : c.t.includes(k) ? 't' : 'l'; };
  const utile = q => q.s.startsWith('maths.') || q.type === 'num';
  const puce = c => c ? `<p class="conseil ${c}">${CONSEILS[c]}</p>` : '';
  /* Dessin. La gomme efface les traits, jamais le quadrillage, qui est le fond de la page. */
  const toile = () => N && N.querySelector('canvas');
  function trace(x, t) { x.globalCompositeOperation = t.g ? 'destination-out' : 'source-over'; x.lineWidth = t.g ? 30 : 3.4; x.lineCap = x.lineJoin = 'round'; x.strokeStyle = x.fillStyle = '#17204d'; const P = t.p; x.beginPath(); if (P.length === 1) { x.arc(P[0][0], P[0][1], x.lineWidth / 2, 0, 7); return x.fill(); } x.moveTo(...P[0]); for (let i = 1; i < P.length - 1; i++) x.quadraticCurveTo(P[i][0], P[i][1], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); x.lineTo(...P[P.length - 1]); x.stroke(); }
  function redessine() { const c = toile(); if (!c || !c.isConnected || !c.clientWidth) return; const r = Math.min(2, devicePixelRatio || 1), w = Math.round(c.clientWidth * r), h = Math.round(c.clientHeight * r); if (c.width !== w || c.height !== h) { c.width = w; c.height = h; } const x = c.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, c.clientWidth, c.clientHeight); const d = traits.map(t => t.vide).lastIndexOf(true); traits.slice(d + 1).forEach(t => trace(x, t)); boutons(); }
  function boutons() { if (!N) return; const plein = traits.length && !traits[traits.length - 1].vide; N.querySelector('[data-a=brgomme]').setAttribute('aria-pressed', gomme); N.querySelector('[data-a=brcrayon]').setAttribute('aria-pressed', !gomme); N.querySelector('[data-a=brannule]').disabled = !traits.length; N.querySelector('[data-a=brvide]').disabled = !plein; }
  const point = e => { const b = toile().getBoundingClientRect(); return [Math.round((e.clientX - b.left) * 10) / 10, Math.round((e.clientY - b.top) * 10) / 10]; };
  function cree() {
    N = document.createElement('div'); N.className = 'brouillon'; N.innerHTML = `<div class="br-outils"><button data-a="brcrayon">Crayon</button><button data-a="brgomme">Gomme</button><button data-a="brannule">Annuler</button><button data-a="brvide">Tout effacer</button></div><canvas aria-label="Brouillon quadrillé"></canvas>`;
    const c = N.querySelector('canvas'), non = e => e.preventDefault(); ['touchstart', 'touchmove', 'contextmenu', 'selectstart'].forEach(t => c.addEventListener(t, non, { passive: false }));
    c.addEventListener('pointerdown', e => { e.preventDefault(); if (e.pointerType === 'pen') stylo = Date.now(); else if (e.pointerType === 'touch' && Date.now() - stylo < 4000) return; if (doigt !== null && e.pointerType !== 'pen' || e.button > 0) return; doigt = e.pointerId; try { c.setPointerCapture(doigt); } catch (x) { /* ancien navigateur */ } traits.push(cours = { g: gomme, p: [point(e)] }); redessine(); });
    c.addEventListener('pointermove', e => { if (e.pointerId !== doigt || !cours) return; if (e.pointerType === 'pen') stylo = Date.now(); const L = e.getCoalescedEvents?.() || []; (L.length ? L : [e]).forEach(x => cours.p.push(point(x))); redessine(); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => c.addEventListener(t, e => { if (e.pointerId === doigt) { doigt = null; cours = null; } }));
    veille?.disconnect(); if (window.ResizeObserver) { veille = new ResizeObserver(() => redessine()); veille.observe(c); }
  }
  /* Place le brouillon dans la page. Même question (k) : la feuille est gardée, même si la page est redessinée. */
  function monte(k, c) {
    const h = $('#br'); if (!h) return; if (k !== cle) { cle = k; traits = []; gomme = false; cours = doigt = null; sorte = c; ouvert = c === 'p' ? !refuse : c === 't' ? false : choix; }
    if (!N) cree(); montre();
  }
  function montre() { const h = $('#br'), b = $('[data-a=brouillon]'); if (!h) return; h.hidden = !ouvert; h.closest('.duo')?.classList.toggle('ouvert', !!ouvert); if (b) { b.textContent = ouvert ? 'Fermer' : 'Brouillon'; b.setAttribute('aria-expanded', !!ouvert); } if (ouvert) { if (N.parentNode !== h) h.append(N); redessine(); } }
  actions.brouillon = () => { ouvert = !ouvert; if (sorte === 'p') refuse = !ouvert; else if (sorte !== 't') choix = ouvert; montre(); };
  actions.brcrayon = () => { gomme = false; boutons(); }; actions.brgomme = () => { gomme = true; boutons(); };
  actions.brannule = () => { traits.pop(); redessine(); };
  actions.brvide = () => { if (traits.length) traits.push({ vide: true, p: [] }); gomme = false; redessine(); };
  const bouton = () => `<button class="doux br-ouvre" data-a="brouillon" aria-expanded="false">Brouillon</button>`;
  return { conseil, utile, puce, bouton, monte, get traits() { return traits; } };
}
