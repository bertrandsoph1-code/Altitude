'use strict';
/* Arcade, partie commune : plein écran, boucle, sons, objectifs, rivaux, écrans de début, de pause et de fin.
   Un seul nom global : ARC. Chaque jeu s'inscrit avec ARC.jeu(id, {...}). Aucun Croc à gagner ici.
   ARC.lance(id, h) avec h = { prog, garde(), temps(ms) -> faux si terminé, chrono() -> texte, son, image, peau, bloc, quitte(), change() } */
const ARC = (() => {
  const ENCRE = '#120d24', JEUX = {}, calme = matchMedia('(prefers-reduced-motion: reduce)').matches, al = Math.random;
  const borne = (v, a, b) => v < a ? a : v > b ? b : v, mel = (a, b, t) => a + (b - a) * t, ec = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), nb = n => Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, '\u202f');

  /* ---------- Sons fabriqués sur place, sans fichier ---------- */
  let ac = null, actifSon = true, fond = null;
  const audio = () => { if (!actifSon) return null; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch { ac = null; } return ac; };
  function note(f, d = .12, v = .1, type = 'triangle', vers = f, t0 = 0) { const a = audio(); if (!a) return; const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + t0; o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(Math.max(30, vers), t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + .02); }
  let tampon = null; const bruiteur = a => { if (!tampon) { tampon = a.createBuffer(1, a.sampleRate, a.sampleRate); const d = tampon.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = al() * 2 - 1; } const s = a.createBufferSource(); s.buffer = tampon; s.loop = true; return s; };
  function souffle(d, v, f0, f1) { const a = audio(); if (!a) return; const s = bruiteur(a), b = a.createBiquadFilter(), g = a.createGain(), t = a.currentTime; b.type = 'bandpass'; b.Q.value = .8; b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(b).connect(g).connect(a.destination); s.start(t); s.stop(t + d); }
  const GAMME = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
  const SON = {
    grain: n => note(523 * 2 ** (GAMME[Math.min(n, 10)] / 12), .11, .07), saut: () => note(260, .16, .08, 'sine', 560), pose: f => souffle(.16, .1 + .1 * f, 900, 260), choc: () => { souffle(.35, .3, 700, 90); note(150, .3, .16, 'square', 46); },
    super: n => [0, 4, 7, 12].forEach((k, i) => note(392 * 2 ** ((k + Math.min(n, 6)) / 12), .16, .09, 'triangle', undefined, i * .05)), turbo: () => { souffle(.7, .2, 300, 3000); note(200, .5, .07, 'sawtooth', 900); },
    tir: () => note(720, .07, .025, 'square', 300), touche: () => note(300, .05, .035, 'square', 180), eclate: n => { note(330 * 2 ** (GAMME[Math.min(n, 10)] / 12), .13, .07, 'triangle', 660 * 2 ** (GAMME[Math.min(n, 10)] / 12)); souffle(.12, .1, 1400, 400); }, boum: () => { souffle(.5, .35, 500, 60); note(110, .45, .2, 'sine', 35); }, alerte: () => [0, .22, .44].forEach(t => note(220, .17, .09, 'sawtooth', 160, t)), mal: () => { note(240, .25, .13, 'sawtooth', 70); souffle(.15, .15, 600, 200); }, file: () => souffle(.2, .16, 600, 2600), pret: () => [0, 7].forEach((k, i) => note(660 * 2 ** (k / 12), .14, .07, 'sine', undefined, i * .08)), prend: () => note(330, .06, .05, 'sine', 440), depose: () => { note(190, .09, .13, 'sine', 110); souffle(.05, .08, 1800, 900); }, non: () => note(200, .14, .06, 'square', 140), ligne: n => { for (let i = 0; i < 4 + n; i++) note(440 * 2 ** (GAMME[Math.min(10, i + n)] / 12), .16, .08, 'triangle', undefined, i * .045); souffle(.35, .12, 1200, 4200); },
    objectif: () => [0, 7, 12].forEach((k, i) => note(587 * 2 ** (k / 12), .2, .08, 'sine', undefined, i * .09)), niveau: () => [0, 4, 7, 12, 16, 19, 24].forEach((k, i) => note(392 * 2 ** (k / 12), .32, .09, 'triangle', undefined, i * .08))
  };
  function ambiance(v, f) { if (!fond) { if (v <= 0) return; const a = audio(); if (!a) return; const s = bruiteur(a), b = a.createBiquadFilter(), g = a.createGain(); b.type = 'bandpass'; b.Q.value = .5; g.gain.value = 0; s.connect(b).connect(g).connect(a.destination); s.start(); fond = { s, b, g }; } const t = ac.currentTime; fond.g.gain.setTargetAtTime(v, t, .12); if (f) fond.b.frequency.setTargetAtTime(f, t, .12); }
  const silence = () => { if (fond) { try { fond.s.stop(); } catch { /* déjà arrêté */ } fond = null; } };

  /* ---------- Objectifs : 3 par niveau. Après la liste, elle recommence en plus difficile. ---------- */
  function objectifs(id, niv) { const L = JEUX[id].niveaux, i = (niv - 1) % L.length, k = 1 + .6 * Math.floor((niv - 1) / L.length); return L[i].map(([txt, stat, n, total]) => { const m = JEUX[id].fixes?.includes(stat) ? n : k === 1 ? n : n < 10 ? Math.ceil(n * k) : Math.round(n * k / 5) * 5; return { txt: txt.replace('#', nb(m)), stat, n: m, total: !!total }; }); }
  const etat = (prog, id) => { const d = prog[id] = { rec: 0, niv: 1, fait: [0, 0, 0], cum: {}, n: 0, ...prog[id] }; return d; };
  const rival = (id, score) => JEUX[id].rivaux.find(r => r[1] > score);

  function ecussons(id, d, run) { return `<ul class="arc-obj">${objectifs(id, d.niv).map((o, i) => { const v = d.fait[i] ? o.n : Math.min(o.n, Math.floor(o.total ? (d.cum[i] || 0) : (run?.[o.stat] || 0))); return `<li class="${d.fait[i] ? 'ok' : ''}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l3.1 6.6 7.2.9-5.3 4.9 1.4 7.1L12 17.5 5.6 21l1.4-7.1L1.7 9l7.2-.9z"/></svg><span>${ec(o.txt)}${o.total ? ' <small>au total</small>' : ''}</span>${d.fait[i] ? '<b>Réussi</b>' : run || o.total ? `<b>${nb(v)} / ${nb(o.n)}</b>` : ''}</li>`; }).join('')}</ul>`; }

  function lance(id, h) {
    const J = JEUX[id]; actifSon = h.son !== false; document.querySelector('.arc')?.remove();
    const R = document.createElement('div'); R.className = 'arc'; R.tabIndex = -1;
    R.innerHTML = `<canvas aria-label="${J.nom}"></canvas><div class="arc-haut"><div class="arc-sc"><b>0</b><span class="arc-riv"><i></i><em></em></span></div><div class="arc-ch" role="timer"></div><div class="arc-dr"><span class="arc-et" aria-hidden="true">${'<i></i>'.repeat(3)}</span><button class="arc-p" aria-label="Pause"><svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button></div></div><div class="arc-note" role="status"></div><div class="arc-aide"></div><div class="arc-page"></div>`;
    document.body.append(R); document.body.classList.add('arc-ouvert'); const q = s => R.querySelector(s), C = q('canvas'), x = C.getContext('2d'), d = etat(h.prog, id);
    let phase = 'intro', G = null, fini = false, der = 0, acc = 0, dpr = Math.min(2, devicePixelRatio || 1), lent = 0, nl = 0, secousse = 0, gel = 0, lenteur = 1, affiche = -1, file = [], noteT = 0, raf = 0, mortT = 0, mortTxt = '', rivalVu = null, sautR = false;
    const E = { W: 0, H: 0, x, al, h, d, calme, SON, ambiance, ENCRE, borne, mel, parts: [], mots: [], run: {}, score: 0, t: 0, R };
    const taille = () => { E.W = R.clientWidth; E.H = R.clientHeight; C.width = E.W * dpr; C.height = E.H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); G?.taille?.(); };
    addEventListener('resize', taille);
    /* Outils offerts aux jeux */
    E.points = n => { E.score += n; };
    E.stat = (s, n = 1) => maj(s, (E.run[s] || 0) + n, n); E.max = (s, v) => { if (v > (E.run[s] || 0)) maj(s, v, v - (E.run[s] || 0)); };
    function maj(s, v, delta) { E.run[s] = v; objectifs(id, d.niv).forEach((o, i) => { if (d.fait[i] || o.stat !== s) return; if (o.total) d.cum[i] = (d.cum[i] || 0) + delta; if ((o.total ? d.cum[i] : v) >= o.n) { d.fait[i] = 1; q('.arc-et').children[i].className = 'ok'; file.push(`Objectif réussi : ${o.txt}`); SON.objectif(); h.garde(); } }); }
    E.secoue = n => { if (!calme) secousse = Math.max(secousse, n); }; E.gele = s => { if (!calme) gel = Math.max(gel, s); }; E.ralentit = v => { lenteur = v; };
    E.eclats = (px, py, n, cols, o = {}) => { if (E.parts.length > 320) n = Math.min(n, 4); for (let i = 0; i < n; i++) { const a = o.a !== undefined ? o.a + (al() - .5) * (o.ouv ?? 1) : al() * 6.283, v = (o.v ?? 180) * (.35 + al() * .75), m = (o.vie ?? .6) * (.6 + al() * .6); E.parts.push({ x: px, y: py, vx: Math.cos(a) * v + (o.vx || 0), vy: Math.sin(a) * v + (o.vy || 0), t: m, m, r: (o.r ?? 5) * (.5 + al() * .8), c: cols[Math.floor(al() * cols.length)], g: o.g ?? 400, k: o.k || 0 }); } };
    E.peinsEclats = () => { for (const p of E.parts) { const k = p.t / p.m; x.globalAlpha = Math.min(1, k * 2); x.fillStyle = p.c; if (p.k) { x.save(); x.translate(p.x, p.y); x.rotate(p.t * 9 + p.r); x.fillRect(-p.r, -p.r * .6, p.r * 2, p.r * 1.2); x.restore(); } else { x.beginPath(); x.arc(p.x, p.y, p.r * (.4 + .6 * k), 0, 7); x.fill(); } } x.globalAlpha = 1; };
    E.mot = (txt, o = {}) => { if (E.mots.length > 5) E.mots.shift(); E.mots.push({ txt, t: 0, m: o.m || 1.1, x: o.x ?? E.W / 2, y: o.y ?? E.H * .3, c: o.c || '#ffd21f', s: o.s || 34, a: (al() - .5) * .14 }); };
    const peinsMots = dt => { E.mots = E.mots.filter(m => (m.t += dt) < m.m); for (const m of E.mots) { const e = Math.min(1, m.t / .14), k = e < 1 ? .4 + e * .85 : 1 + .25 * Math.max(0, 1 - (m.t - .14) / .1), f = borne((m.m - m.t) / .3, 0, 1); x.save(); x.globalAlpha = f; x.translate(borne(m.x, 90, E.W - 90), Math.max(90, m.y - m.t * 34)); x.rotate(m.a); x.scale(k, k); x.font = `${m.s}px Bangers, Impact, sans-serif`; x.textAlign = 'center'; x.lineJoin = 'round'; x.lineWidth = m.s * .26; x.strokeStyle = ENCRE; x.strokeText(m.txt, 0, 0); x.fillStyle = m.c; x.fillText(m.txt, 0, 0); x.restore(); } };
    E.perdu = (txt, delai = 1.1) => { if (mortT || fini) return; mortTxt = txt; mortT = delai; lenteur = .35; ambiance(0); };
    E.vivant = () => !mortT && phase === 'joue'; E.aide = t => { const a = q('.arc-aide'); if (a.textContent !== t) { a.textContent = t; a.classList.toggle('vu', !!t); } };

    /* Entrées : le doigt, la souris ou le clavier, envoyés au jeu */
    const pt = e => { const r = C.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, id: e.pointerId, souris: e.pointerType === 'mouse' }; };
    C.addEventListener('pointerdown', e => { e.preventDefault(); if (phase !== 'joue' || mortT) return; audio(); try { C.setPointerCapture(e.pointerId); } catch { /* pointeur simulé */ } G.bas?.(pt(e)); }); C.addEventListener('pointermove', e => { if (phase === 'joue') G.bouge?.(pt(e)); });
    for (const n of ['pointerup', 'pointercancel']) C.addEventListener(n, e => { if (G) G.haut?.(pt(e), n === 'pointercancel'); }); for (const n of ['touchstart', 'touchmove', 'contextmenu', 'gesturestart']) R.addEventListener(n, e => { if (!e.target.closest('.arc-page, button')) e.preventDefault(); }, { passive: false });
    const clavier = e => { if (e.key === 'Escape' && !e.repeat) { if (phase === 'joue') pause(); else if (phase === 'pause') reprend(); return; } if (phase !== 'joue') return; if ([' ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'e', 'E'].includes(e.key)) { e.preventDefault(); if (!e.repeat) G.touche?.(e.key, e.type === 'keydown'); } }; addEventListener('keydown', clavier); addEventListener('keyup', clavier);
    const cache = () => { if (document.hidden && phase === 'joue') pause(); }; document.addEventListener('visibilitychange', cache);

    function page(html) { const p = q('.arc-page'); p.innerHTML = html ? `<div class="arc-carte">${html}</div>` : ''; p.classList.toggle('vu', !!html); R.classList.toggle('jeu-en-cours', !html); if (html) { p.scrollTop = 0; p.querySelector('button')?.focus({ preventScroll: true }); } }
    const B = (t, a, c = '') => `<button data-arc="${a}" class="${c}">${t}</button>`;
    R.addEventListener('click', e => { const a = e.target.closest('[data-arc]')?.dataset.arc; if (e.target.closest('.arc-p')) return pause(); if (!a) return; audio(); ({ jouer: demarre, reprendre: reprend, arreter: () => finit('Partie arrêtée'), quitter: () => { ferme(); h.quitte(); }, changer: () => { ferme(); h.change(); }, choix0: () => choisit(0), choix1: () => choisit(1), choix2: () => choisit(2) })[a]?.(); });
    const ligneRival = s => { const r = rival(id, s); return r ? `À battre : <b>${ec(r[0])}</b>, ${nb(r[1])} points` : 'Tu as battu tous les rivaux du jeu. Il reste ton propre record !'; };
    /* Choix pendant la partie : le temps d’arcade ne descend pas. */
    let suiteChoix = null; E.choix = (titre, L, f) => { if (phase !== 'joue' || mortT) return; phase = 'choix'; G.relache?.(); suiteChoix = f; page(`<h2>${titre}</h2><div class="arc-choix">${L.map((c, i) => `<button data-arc="choix${i}">${c.dessin}<b>${c.nom}</b><span>${c.texte}</span></button>`).join('')}</div>`); q('.arc-page').classList.add('bloque'); setTimeout(() => q('.arc-page').classList.remove('bloque'), 350); };
    const choisit = i => { if (phase !== 'choix') return; const f = suiteChoix; suiteChoix = null; f(i); reprend(); };
    function intro() { page(`<p class="arc-niv">Niveau ${d.niv}</p><h2>${J.nom}</h2><p>${J.regle}</p><h3>3 objectifs pour passer au niveau ${d.niv + 1}</h3>${ecussons(id, d)}<p class="arc-rl">${ligneRival(d.rec)}${d.rec ? `<br>Ton record : <b>${nb(d.rec)}</b>` : ''}</p><div class="arc-bt">${B('Jouer', 'jouer', 'gros')}${B('Changer de jeu', 'changer')}</div>`); }
    function pause() { if (phase !== 'joue' || mortT) return; phase = 'pause'; ambiance(0); G.relache?.(); page(`<h2>Pause</h2>${ecussons(id, d, E.run)}<div class="arc-bt">${B('Reprendre', 'reprendre', 'gros')}${B('Terminer la partie', 'arreter')}</div>`); }
    function reprend() { phase = 'joue'; lenteur = .05; der = performance.now(); page(''); }
    function demarre() { Object.assign(E, { parts: [], mots: [], run: {}, score: 0, t: 0 }); mortT = 0; fini = false; secousse = gel = 0; lenteur = 1; affiche = -1; acc = 0; file = []; noteT = 0; sautR = false; rivalVu = rival(id, d.rec); [...q('.arc-et').children].forEach((e, i) => { e.className = d.fait[i] ? 'ok' : ''; }); q('.arc-note').className = 'arc-note'; E.aide(''); page(''); G = J.cree(E); E.G = G; G.taille?.(); phase = 'joue'; der = performance.now(); }
    function finit(txt) {
      if (fini) return; fini = true; E.parts = []; phase = 'fin'; ambiance(0); E.aide(''); const s = Math.floor(E.score), rec = s > d.rec && s > 0, avant = d.rec, battus = J.rivaux.filter(r => r[1] <= s && r[1] > avant); if (rec) d.rec = s; d.n++; G.bilan?.(d);
      const nivA = d.niv, O = ecussons(id, d, E.run), monte = d.fait.every(Boolean); let neuf = ''; if (monte) { d.niv++; d.fait = [0, 0, 0]; d.cum = {}; neuf = J.decors?.find(k => k[0] === d.niv)?.[1] || ''; } h.garde(); h.resultat?.({ id, score: s, record: rec, niveau: d.niv, monte }); const r = rival(id, d.rec), reste = h.encore ? h.encore() : true;
      page(`${monte ? `<p class="arc-monte">Niveau ${d.niv} atteint !</p>` : `<p class="arc-niv">Niveau ${nivA}</p>`}<h2>${ec(txt)}</h2><p class="arc-fin">0</p><p>${rec ? '<b class="arc-rec">Nouveau record !</b>' : `Ton record : <b>${nb(d.rec)}</b>${d.rec - s > 0 && d.rec - s < d.rec * .15 ? `, à ${nb(d.rec - s)} points près !` : ''}`}</p>${battus.length ? `<p class="arc-rl">Tu dépasses <b>${battus.map(b => ec(b[0])).join(', ')}</b>.</p>` : ''}${O}${neuf ? `<p class="arc-rl"><b>Débloqué : ${ec(neuf)}</b></p>` : ''}<p class="arc-rl">${r ? `Prochain rival : <b>${ec(r[0])}</b>, ${nb(r[1])} points` : ligneRival(d.rec)}</p><div class="arc-bt">${reste ? B('Rejouer', 'jouer', 'gros') + B('Changer de jeu', 'changer') : '<p>Ton temps d’arcade est fini pour cette fois.</p>'}${B('Sortir', 'quitter')}</div>`);
      const f = q('.arc-fin'), t0 = performance.now(), monteS = t => { if (!f.isConnected) return; const k = calme ? 1 : Math.min(1, (t - t0) / 650); f.textContent = nb(s * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(monteS); }; requestAnimationFrame(monteS);
      if (monte) SON.niveau(); else if (rec) SON.super(4); if (monte || rec) for (let i = 0; i < 5; i++) E.eclats(E.W * (.1 + .2 * i), E.H * .1, 16, ['#ffd21f', '#e0233f', '#19c58a', '#5cc8ee', '#fff'], { v: 260, vie: 2, g: 300, r: 8, k: 1 });
    }
    function ferme() { phase = 'ferme'; cancelAnimationFrame(raf); silence(); removeEventListener('resize', taille); removeEventListener('keydown', clavier); removeEventListener('keyup', clavier); document.removeEventListener('visibilitychange', cache); R.remove(); document.body.classList.remove('arc-ouvert'); ARC.partie = null; }

    function hud(dt) {
      const s = Math.floor(E.score); if (s !== affiche) { affiche = s; q('.arc-sc b').textContent = nb(s); const r = rival(id, s), prec = [...J.rivaux].reverse().find(k => k[1] <= s)?.[1] || 0; q('.arc-riv i').style.transform = `scaleX(${r ? (s - prec) / (r[1] - prec) : 1})`; q('.arc-riv em').textContent = r ? `${r[0]} ${nb(r[1])}` : 'Tous battus !'; if (rivalVu && s >= rivalVu[1]) { file.push(`Tu dépasses ${rivalVu[0]} !`); SON.super(3); rivalVu = rival(id, s); } if (d.rec && s > d.rec && !sautR) { sautR = true; file.push('Nouveau record en cours !'); } }
      const c = h.chrono?.() || ''; if (q('.arc-ch').textContent !== c) q('.arc-ch').textContent = c; const n = q('.arc-note'); if (noteT > 0) { if ((noteT -= dt) <= 0) n.className = 'arc-note'; } else if (file.length) { n.textContent = file.shift(); n.className = 'arc-note vu'; noteT = 1.9; }
    }
    function boucle(t) {
      if (phase === 'ferme') return; raf = requestAnimationFrame(boucle); const vrai = Math.max(0, t - der), ms = Math.min(50, vrai); der = t; const dt = ms / 1000;
      if (phase === 'joue') {
        /* Image trop lente pendant un moment : on baisse la finesse, jamais la vitesse du jeu. */
        nl++; lent += vrai; if (nl >= 90) { if (lent / nl > 24 && dpr > 1) { dpr = Math.max(1, dpr - .5); taille(); } nl = lent = 0; }
        if (!mortT && !h.temps(Math.min(vrai, 500))) { finit('Temps écoulé'); } else {
          if (mortT) { mortT -= dt; if (mortT <= 0) { finit(mortTxt); } } else lenteur = Math.min(1, lenteur + dt * 1.6);
          if (gel > 0) gel -= dt; else { acc += dt * lenteur; let k = 0; while (acc >= 1 / 120 && k++ < 8 && phase === 'joue') { acc -= 1 / 120; E.t += 1 / 120; G.pas(1 / 120); } if (k >= 8) acc = 0; } hud(dt);
        }
      }
      if (phase !== 'pause' && phase !== 'choix') { for (const p of E.parts) { p.t -= dt; p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; } E.parts = E.parts.filter(p => p.t > 0); }
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (phase === 'fin' || phase === 'intro' || !G) { if (G) { x.save(); G.peins(0); x.restore(); } if (phase === 'fin') E.peinsEclats(); return; }
      x.save(); if (secousse > .3) { x.translate((al() - .5) * secousse, (al() - .5) * secousse); secousse *= Math.exp(-7 * dt); } G.peins(phase === 'joue' ? dt : 0); x.restore(); peinsMots(phase === 'joue' ? dt : 0);
    }
    taille(); if (J.cree) { G = J.cree(E); G.taille?.(); } intro(); raf = requestAnimationFrame(boucle); ARC.partie = { E, id, get phase() { return phase; }, get G() { return G; }, demarre, pause, reprend, finit, ferme, set dpr(v) { dpr = v; taille(); } }; return ARC.partie;
  }
  return { jeu: (id, j) => { JEUX[id] = j; }, JEUX, lance, objectifs, etat, rival, nb, ENCRE, partie: null };
})();
