/* Le clavier du jeu et sa zone d'écriture. Le clavier de l'iPad ne s'ouvre jamais : la zone n'est pas un vrai champ de saisie.
   Donc ni correcteur, ni suggestions, ni écriture au stylet qui corrige toute seule. Un clavier branché marche aussi. */
const CLAV = (() => {
  const ECH = s => s.replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
  const ACC = [...'éèêëàâçùûôîïœ'], CHI = [...'1234567890()'], R1 = [...'azertyuiop'], R2 = [...'qsdfghjklm'], R3 = [...'wxcvbn'], PON = [',', '.', '!', '?', ':', ';', '«', '»', '…', '–'];
  const MORT = { '^': { a: 'â', e: 'ê', i: 'î', o: 'ô', u: 'û' }, '¨': { e: 'ë', i: 'ï', u: 'ü' }, '`': { a: 'à', e: 'è', u: 'ù' }, '´': { e: 'é' } };
  let actif = null;
  function cree(zone, boite, o = {}) { // zone : où l'on voit le texte ; boite : où l'on pose les touches
    const C = { v: o.v || '', c: (o.v || '').length, marques: o.marques || [], maj: false, bloc: false, chi: false, mort: '' }; C.c = o.c ?? C.c;
    const dessine = () => {
      let h = '', i = 0; const ms = k => C.marques.find(m => m.a < m.b && k >= m.a && k < m.b), vide = k => C.marques.find(m => m.a === m.b && m.a === k), cur = '<i class="cv-cur"></i>';
      for (const mot of C.v.split(/(\s)/)) { if (!mot) continue; if (mot === '\n') { h += (vide(i) ? `<b class="cv-trou" data-m="${C.marques.indexOf(vide(i))}">▲</b>` : '') + (C.c === i ? cur : '') + `<u data-i="${i}" class="cv-nl"> </u><br>`; i++; continue; } h += /\s/.test(mot) ? '' : '<span class="cv-mot">'; for (const l of mot) { if (vide(i)) h += `<b class="cv-trou" data-m="${C.marques.indexOf(vide(i))}">▲</b>`; if (C.c === i) h += cur; const m = ms(i); h += `<u data-i="${i}"${m ? ` class="cv-faux"` : ''}>${l === ' ' ? ' ' : ECH(l)}</u>`; i++; } h += /\s/.test(mot) ? '' : '</span>'; }
      if (vide(i)) h += `<b class="cv-trou" data-m="${C.marques.indexOf(vide(i))}">▲</b>`; if (C.c >= i) h += cur; zone.innerHTML = (C.v ? '' : `<span class="cv-aide">${o.aide || ''}</span>`) + h; zone.setAttribute('aria-label', 'Ton texte : ' + (C.v || 'vide')); const k = zone.querySelector('.cv-cur'); k?.scrollIntoView?.({ block: 'nearest' });
    };
    const decale = (p, n) => { C.marques = C.marques.map(m => { let { a, b } = m; if (n > 0) { if (p < a || (p === a && a < b)) { a += n; b += n; } else if (p < b) b += n; else if (a === b && p === a) return null; } else { if (p < a) { a--; b--; } else if (p < b) b--; if (m.a < m.b && a >= b) return null; } return { ...m, a, b }; }).filter(Boolean); };
    const ecris = t => { if (C.v.length + t.length > (o.max || 4000)) return; decale(C.c, t.length); C.v = C.v.slice(0, C.c) + t + C.v.slice(C.c); C.c += t.length; if (C.maj && !C.bloc) { C.maj = false; touches(); } dessine(); o.change?.(C); };
    const efface = (av = 0) => { const p = C.c - 1 + av; if (p < 0 || p >= C.v.length) return; decale(p, -1); C.v = C.v.slice(0, p) + C.v.slice(p + 1); C.c = p; dessine(); o.change?.(C); };
    const va = p => { C.c = Math.max(0, Math.min(C.v.length, p)); dessine(); o.curseur?.(C, C.marques.find(m => C.c >= m.a && C.c <= m.b)); };
    const tape = l => { if (C.mort) { const m = MORT[C.mort], b = l.toLowerCase(), x = m[b]; C.mort = ''; if (x) l = l === b ? x : x.toUpperCase(); } ecris(l); };
    const saute = s => { const E = zone.querySelector('.cv-cur')?.getBoundingClientRect(); if (!E) return; proche(E.left, s < 0 ? E.top - 12 : E.bottom + 12); };
    const proche = (x, y) => { let d = 1e9, p = C.v.length; zone.querySelectorAll('u').forEach(u => { const r = u.getBoundingClientRect(), dy = y < r.top ? r.top - y : y > r.bottom ? y - r.bottom : 0, dx = x < r.left ? r.left - x : x > r.right ? x - r.right : 0, k = dy * 40 + dx; if (k < d) { d = k; p = +u.dataset.i + (x > (r.left + r.right) / 2 ? 1 : 0); } }); va(p); };
    const K = (l, c = '') => `<button type="button" class="${c}" data-t="${ECH(l)}">${ECH(C.maj && l.length === 1 ? l.toUpperCase() : l)}</button>`, F = (a, t, n, c = '') => `<button type="button" class="cv-f ${c}" data-f="${a}" aria-label="${n}">${t}</button>`;
    function touches() {
      boite.innerHTML = `<div class="cv-r cv-acc">${(C.chi ? CHI : ACC).map(l => K(l)).join('')}</div><div class="cv-r">${R1.map(l => K(l)).join('')}</div><div class="cv-r">${R2.map(l => K(l)).join('')}</div><div class="cv-r">${F('maj', '⇧', 'Majuscule', 'cv-l' + (C.bloc ? ' cv-bloc' : C.maj ? ' cv-on' : ''))}${R3.map(l => K(l)).join('')}${K('’')}${K('-')}${F('eff', '⌫', 'Effacer', 'cv-l')}</div>
      <div class="cv-r cv-pon">${PON.map(l => K(l)).join('')}</div><div class="cv-r">${F('chi', C.chi ? 'é è ç' : '123', C.chi ? 'Lettres accentuées' : 'Chiffres', 'cv-l')}${F('g', '◀', 'Reculer le curseur')}<button type="button" class="cv-esp" data-t=" ">espace</button>${F('d', '▶', 'Avancer le curseur')}${F('nl', '↵', 'Aller à la ligne', 'cv-l')}</div>`;
    }
    let rep = 0, derMaj = 0; const stop = () => { clearTimeout(rep); clearInterval(rep); rep = 0; };
    const fais = b => { const t = b.dataset.t, f = b.dataset.f; if (t) return tape(C.maj && t.length === 1 ? t.toUpperCase() : t); if (f === 'eff') efface(); if (f === 'nl') ecris('\n'); if (f === 'g') va(C.c - 1); if (f === 'd') va(C.c + 1); if (f === 'chi') { C.chi = !C.chi; touches(); } if (f === 'maj') { const n = Date.now(); if (n - derMaj < 380) { C.bloc = true; C.maj = true; } else if (C.bloc) C.bloc = C.maj = false; else C.maj = !C.maj; derMaj = n; touches(); } };
    boite.onpointerdown = e => { const b = e.target.closest('button'); if (!b) return; e.preventDefault(); stop(); b.classList.add('cv-app'); setTimeout(() => b.classList.remove('cv-app'), 120); fais(b); if (['eff', 'g', 'd'].includes(b.dataset.f)) rep = setTimeout(() => { rep = setInterval(() => fais(b), 75); }, 420); };
    boite.onclick = e => { const b = e.target.closest('button'); if (b && e.detail === 0) fais(b); }; // lecteur d'écran ou touche Entrée
    boite.onpointerup = boite.onpointerleave = boite.onpointercancel = stop; boite.oncontextmenu = zone.oncontextmenu = e => e.preventDefault();
    zone.onclick = e => { const b = e.target.closest('.cv-trou'); if (b) { const m = C.marques[+b.dataset.m]; return m && va(m.a); } proche(e.clientX, e.clientY); };
    C.touche = e => {
      if (e.ctrlKey && !e.altKey || e.metaKey) return; const k = e.key; let pris = true; if (/^(BUTTON|TEXTAREA|INPUT|SELECT)$/.test(document.activeElement?.tagName) && (k === 'Enter' || k === ' ' || document.activeElement.tagName !== 'BUTTON')) return;
      if (k === 'Dead' || (k.length === 1 && '^¨'.includes(k))) C.mort = k !== 'Dead' ? k : e.code === 'BracketLeft' ? (e.shiftKey ? '¨' : '^') : e.code === 'Digit7' ? '`' : e.code === 'KeyE' ? '´' : e.shiftKey ? '¨' : '^';
      else if (k.length === 1) tape({ '\'': '’', '"': '«' }[k] || k); else if (k === 'Backspace') efface(); else if (k === 'Delete') efface(1); else if (k === 'ArrowLeft') va(C.c - 1); else if (k === 'ArrowRight') va(C.c + 1); else if (k === 'ArrowUp') saute(-1); else if (k === 'ArrowDown') saute(1); else if (k === 'Home') va(0); else if (k === 'End') va(C.v.length); else if (k === 'Enter') ecris('\n'); else pris = false; if (pris) e.preventDefault();
    };
    Object.assign(C, { dessine, va, ecris, efface }); actif = C; touches(); dessine(); return C;
  }
  if (typeof document !== 'undefined') document.addEventListener('keydown', e => { if (actif) actif.touche(e); });
  return { cree, ferme: () => { actif = null; } };
})();
