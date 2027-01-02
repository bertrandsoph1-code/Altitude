'use strict';
/* Arcade : deux jeux pour le plaisir, sans Crocs à gagner. Elle s'ouvre après une expédition de travail sérieux.
   Ne pas changer les id : les achats enregistrés s'y réfèrent. Les apparences ne changent rien aux chances. */
const SERPENTS = { // [nom, prix, couleurs qui se répètent, couleur de tête]
  vert: ['Serpent vert', 0, ['#19c58a', '#0b8f5a'], '#19c58a'], corail: ['Serpent corail', 60, ['#ff4d67', '#fff', '#120d24'], '#ff4d67'], tigre: ['Serpent tigre', 90, ['#f26a1b', '#f26a1b', '#120d24'], '#f26a1b'],
  givre: ['Serpent de givre', 130, ['#c9f3ff', '#8fe3ff', '#5cc8ee'], '#fff'], comete: ['Serpent comète', 180, ['#ffd21f', '#f26a1b', '#e0233f', '#7b3fc4'], '#ffd21f'], arcenciel: ['Serpent arc-en-ciel', 260, ['#e0233f', '#f26a1b', '#ffd21f', '#19c58a', '#2274e5', '#7b3fc4'], '#fff']
};
const BLOCS = { // [nom, prix, couleurs, motif]
  pierre: ['Blocs de pierre', 0, ['#8d9bc4', '#5cc8ee', '#f2b705', '#e0233f', '#19c58a'], 'uni'], glace: ['Blocs de glace', 70, ['#8fe3ff', '#c9f3ff', '#5cc8ee', '#a9d4ff', '#7fe3e6'], 'eclat'],
  lave: ['Blocs de lave', 120, ['#e0233f', '#f26a1b', '#a3122c', '#ffd21f', '#c43d12'], 'fissure'], tresor: ['Blocs trésor', 220, ['#ffd21f', '#ffb52e', '#f2e08a', '#e88d12', '#fff3b8'], 'gemme']
};
function dessineBloc(c, x, y, t, skin, n) {
  const [, , cols, motif] = BLOCS[skin] || BLOCS.pierre; c.fillStyle = cols[n % cols.length]; c.fillRect(x + 1, y + 1, t - 2, t - 2); c.fillStyle = '#ffffff55'; c.fillRect(x + 3, y + 3, t - 6, t * .14); c.fillStyle = '#00000030'; c.fillRect(x + 3, y + t * .82, t - 6, t * .14);
  c.lineWidth = Math.max(1.5, t * .07); c.strokeStyle = motif === 'fissure' ? '#120d2499' : '#ffffffcc'; c.beginPath();
  if (motif === 'eclat') { c.moveTo(x + t * .25, y + t * .7); c.lineTo(x + t * .7, y + t * .28); } if (motif === 'fissure') { c.moveTo(x + t * .2, y + t * .3); c.lineTo(x + t * .5, y + t * .5); c.lineTo(x + t * .4, y + t * .8); } if (motif === 'gemme') { c.moveTo(x + t * .5, y + t * .28); c.lineTo(x + t * .72, y + t * .5); c.lineTo(x + t * .5, y + t * .74); c.lineTo(x + t * .28, y + t * .5); c.closePath(); }
  c.stroke(); c.lineWidth = Math.max(2, t * .07); c.strokeStyle = '#120d24'; c.strokeRect(x + 1, y + 1, t - 2, t - 2);
}
const APERCU = { s: id => `<svg viewBox="0 0 120 84">${[...Array(13).keys()].reverse().map(i => { const S = SERPENTS[id]; return `<circle cx="${98 - i * 7}" cy="${42 + Math.sin(i * .75) * 18}" r="${i ? 11 : 14}" fill="${i ? S[2][i % S[2].length] : S[3]}" stroke="#120d24" stroke-width="3"/>`; }).join('')}<circle cx="102" cy="37" r="4" fill="#fff" stroke="#120d24" stroke-width="2"/><circle cx="103" cy="47" r="4" fill="#fff" stroke="#120d24" stroke-width="2"/></svg>`,
  b: id => `<svg viewBox="0 0 120 84">${[[0, 1], [1, 1], [1, 0], [2, 1]].map(([x, y], i) => `<rect x="${24 + x * 25}" y="${16 + y * 25}" width="24" height="24" fill="${BLOCS[id][2][i % 5]}" stroke="#120d24" stroke-width="3"/>`).join('')}</svg>` };
const FORMES = ['1', '11', '1/1', '111', '1/1/1', '11/11', '1111', '1/1/1/1', '10/11', '01/11', '11/10', '11/01', '100/111', '001/111', '010/111', '110/011', '011/110', '111/111', '111/111/111', '100/100/111'].map(f => f.split('/').flatMap((l, y) => [...l].map((v, x) => v === '1' ? [x, y] : null).filter(Boolean)));

function ARCADE(A) {
  const { $, vue, btn, montre, dit, actions, pl } = A, S = () => A.st();
  let G = null; // partie d'arcade en cours
  const reg = () => ({ ...RYTHME, ...S().reg }), exp = () => S().exp = S().exp || { m: 0, mat: {}, s: 0 };
  /* ---------- Expédition : missions sérieuses + les deux matières + vrai temps de travail (5 min par mission demandée) ---------- */
  let attente = 0, dernier = 0; // secondes de travail de la mission en cours, comptées seulement si elle est sérieuse
  const actif = () => { const t = Date.now(); if (dernier && A.travaille()) attente += Math.min(40, (t - dernier) / 1000); dernier = t; };
  ['pointerdown', 'keydown'].forEach(e => document.addEventListener(e, actif, true));
  const manque = () => { const r = reg(), e = exp(), L = []; const reste = r.n - e.m, mn = Math.ceil((r.n * 300 - e.s) / 60); if (reste > 0) L.push(pl(reste, 'mission')); if (mn > 0) L.push(`${mn} min de travail`); return L; };
  const pret = () => reg().min > 0 && !manque().length;
  /* Expédition terminée : le temps gagné va tout de suite en réserve (avec un maximum), et l'expédition suivante commence. */
  let nouveau = 0; const plafond = () => Math.max(reg().max, reg().min) * 60;
  function credite() { if (!pret()) return; const s = S(), a = s.arcade || 0; s.arcade = Math.max(a, Math.min(plafond(), a + reg().min * 60)); nouveau = s.arcade - a || -1; s.exp = { m: 0, mat: {}, s: 0 }; A.garde(); }
  const bouton = () => { const r = S().arcade || 0; return !reg().min ? '' : r > 0 ? `<button class="borne" data-a="arcade">Arcade : ${duree(r)}</button>` : `<button class="borne" data-a="arcade" disabled>Arcade : encore ${manque()[0] || 'un peu'}</button>`; };
  function mission(mat, serieux, nom) { // appelée à la fin de chaque mission, série ou révision
    actif(); const s = attente; attente = 0; if (!serieux) return; A.compte(s); const e = exp(); e.m++; e.mat[mat] = (e.mat[mat] || 0) + 1; e.s += s; S().derMat = { ...S().derMat, [mat]: [Date.now(), nom] }; S().durees = [...S().durees || [], [nom, Math.round(s)]].slice(-30); A.garde(); credite();
  }
  function travail(ok) { actif(); const s = attente; attente = 0; if (ok) { A.compte(s); exp().s += s; A.garde(); credite(); } } // entraînement et révisions : du temps, pas une mission
  function etape(mat) { const e = exp(); e.plan?.splice(e.m, 0, mat); e.m++; e.mat[mat] = (e.mat[mat] || 0) + 1; A.garde(); credite(); } // une étape de devoir vaut une mission, son temps est compté à part
  function temps2(s) { A.compte(s); exp().s += s; A.garde(); credite(); } // temps déjà mesuré ailleurs (devoirs)
  const jauge = () => { const r = reg(), e = exp(), L = manque(); if (!r.min) return ''; const p = Math.min(1, e.m / r.n), q = Math.min(1, e.s / (r.n * 300)), tot = Math.round(Math.min(p, q) * 100), rest = S().arcade || 0, neuf = nouveau; nouveau = 0;
    return `<div class="exped"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M10 6h40l4 22-4 30H10L6 28z" fill="#7b3fc4" stroke="${ENCRE}" stroke-width="4"/><path d="M16 14h28v18H16z" fill="#120d24"/><path d="M21 27h6v-6h6v-4h6" stroke="#19e0a0" stroke-width="4" fill="none"/><path d="M20 42h10M25 37v10" stroke="#fff" stroke-width="4"/><circle cx="41" cy="42" r="5" fill="#ffd21f"/></svg><div><b>${neuf > 0 ? `Expédition terminée : + ${duree(neuf)} d’arcade !` : neuf < 0 ? 'Expédition terminée ! Ta réserve est déjà pleine.' : 'Expédition vers l’arcade'}</b><div class="jauge"><i style="width:${neuf ? 100 : tot}%"></i></div><span>${neuf ? 'Une nouvelle expédition commence.' : `Encore : ${L.join(', ')}.`}${rest > 0 ? ` En réserve : ${duree(rest)}${rest >= plafond() ? ', c’est le maximum' : ''}. Joue quand tu veux.` : ''}</span></div>${rest > 0 ? btn('Entrer', 'arcade', 'gros') : ''}</div>`; };
  const duree = s => s >= 60 ? `${Math.floor(s / 60)} min ${String(Math.floor(s % 60)).padStart(2, '0')}` : `${Math.ceil(s)} s`;

  /* Partie en cours, gardée sur l'appareil tant que l'enfant n'a pas perdu. Une clé par jeu, hors de la sauvegarde (le code resterait trop long). Le jeton évite de rendre une partie d'avant à un jeu effacé ou remplacé. */
  const court = (k, v) => typeof v === 'number' && !Number.isInteger(v) ? Math.round(v * 1e3) / 1e3 : v, cleP = id => A.cle + '.partie.' + id, jeton = () => { const a = S().arc = S().arc || {}; return a.jeton = a.jeton || Math.random().toString(36).slice(2, 10); };
  const PARTIE = {
    lit: id => { try { const p = JSON.parse(localStorage.getItem(cleP(id))); return p && p.jeton === S().arc?.jeton ? p : null; } catch { return null; } },
    ecrit: (id, o) => { localStorage.setItem(cleP(id), JSON.stringify({ ...o, jeton: jeton() }, court)); },
    efface: id => { try { localStorage.removeItem(cleP(id)); } catch { /* pas de mémoire */ } }
  };
  const score = id => { const p = PARTIE.lit(id); return p ? `<small class="suite">Partie gardée : ${ARC.nb(Math.floor(ARC.JEUX[id] ? p.e.score : p.score))} points</small>` : ''; };
  const sauve = () => { if (G?.photo && !G.fin && !G.perdu) try { PARTIE.ecrit(G.id, { v: 1, score: G.score, g: G.photo() }); } catch { /* mémoire pleine : la partie continue sans être gardée */ } };
  const quitteApp = () => { if (G) { sauve(); A.garde(); } }; document.addEventListener('visibilitychange', () => { if (document.hidden) quitteApp(); }); addEventListener('pagehide', quitteApp);

  actions.arcade = () => {
    const s = S(); if (A.occupe()) return; stop(); credite(); if (!(s.arcade > 0) || !reg().min) { A.accueil(); return dit(`La salle d’arcade s’ouvre après ton expédition. Encore : ${manque().join(', ')}.`); }
    const rec = s.recArc || {};
    montre(`<div class="cap"><div><h1>Salle d’arcade</h1><p>Il te reste <b>${duree(s.arcade)}</b>. Le temps ne descend que pendant une partie.</p></div></div><div class="missions salle">${Object.entries(ARC.JEUX).map(([id, J]) => { const d = s.arc?.[id]; return `<button data-a="borne:${id}">${J.art(A.moi())}<b>${J.nom}</b><span>${J.court}</span><small>Niveau ${d?.niv || 1}${d?.rec ? `, record ${ARC.nb(d.rec)}` : ''}</small>${score(id)}</button>`; }).join('')}
    <button data-a="borne:serpent"><svg viewBox="0 0 300 150" aria-hidden="true"><path d="M0 0H300V150H0z" fill="#17204d"/>${[...Array(24).keys()].reverse().map(i => { const K = SERPENTS[s.serpent] || SERPENTS.vert; return `<circle cx="${226 - i * 8}" cy="${78 + Math.sin(i * .5) * 30}" r="${i ? 15 : 19}" fill="${i ? K[2][i % K[2].length] : K[3]}" stroke="${ENCRE}" stroke-width="4"/>`; }).join('')}<circle cx="232" cy="72" r="6" fill="#fff"/><circle cx="234" cy="86" r="6" fill="#fff"/><circle cx="270" cy="70" r="9" fill="#ffd21f"/><circle cx="60" cy="26" r="7" fill="#e0233f"/></svg><b>Serpents des neiges</b><span>Mange, grandis, et fais trébucher les autres serpents contre toi.</span><small>${rec.serpent ? `Record ${rec.serpent}` : 'Contre 6 serpents'}</small>${score('serpent')}</button>
    <button data-a="borne:blocs"><svg viewBox="0 0 300 150" aria-hidden="true"><path d="M0 0H300V150H0z" fill="#33406b"/>${[[2, 3], [3, 3], [4, 3], [5, 3], [6, 3], [2, 2], [3, 2], [6, 2], [6, 1], [4, 0], [4, 1]].map(([x, y], i) => `<rect x="${x * 34 + 2}" y="${y * 34 + 8}" width="33" height="33" fill="${(BLOCS[s.bloc] || BLOCS.pierre)[2][i % 5]}" stroke="${ENCRE}" stroke-width="4"/>`).join('')}</svg><b>Murs de glacier</b><span>Pose les blocs. Une ligne ou une colonne pleine disparaît.</span><small>${rec.blocs ? `Record ${rec.blocs}` : 'Réflexion et sang-froid'}</small>${score('blocs')}</button></div>
    <div class="cap">${btn('Changer d’apparence', 'perso:arcade')}${btn('Garder le reste pour plus tard', 'accueil')}</div>`);
    dit('Tu l’as bien mérité. Ici, rien à gagner, juste du plaisir.', '', 'content');
  };
  /* Jeux plein écran (arcade-commun.js). Même réserve de temps, même règle de fin ; progression à part dans st.arc. Aucun Croc. */
  function silhouette() { // le perso, recadré sur ses bords, prêt à être dessiné par le jeu
    const c = document.createElement('canvas'), h = A.moi().match(/href="([^"]+)"/)?.[1]; c.width = c.height = 0; if (!h) return c; const i = new Image();
    i.onload = () => { try { const t = document.createElement('canvas'), w = t.width = i.naturalWidth, H = t.height = i.naturalHeight, g = t.getContext('2d', { willReadFrequently: true }); g.drawImage(i, 0, 0); const d = g.getImageData(0, 0, w, H).data; let a = w, b = 0, e = H, f = 0; for (let y = 0; y < H; y++) for (let x = 0; x < w; x++) if (d[(y * w + x) * 4 + 3] > 60) { if (x < a) a = x; if (x > b) b = x; if (y < e) e = y; if (y > f) f = y; } if (b <= a) return; c.width = b - a + 1; c.height = f - e + 1; c.getContext('2d').drawImage(t, -a, -e); } catch { /* image illisible : le jeu continue sans elle */ } };
    i.src = h; return c;
  }
  function grand(id) {
    const s = S(); let depuis = 0; s.arc = s.arc || {};
    ARC.lance(id, { partie: PARTIE, prog: s.arc, garde: () => A.garde(), son: s.son !== false, image: silhouette(), chrono: () => duree(s.arcade),
      temps: ms => { s.arcade = Math.max(0, s.arcade - ms / 1000); depuis += ms; if (depuis > 3000) { depuis = 0; A.garde(); } return s.arcade > 0; },
      encore: () => { if (s.arcade > 15) return true; s.arcade = 0; A.garde(); return false; }, quitte: () => { A.garde(); A.accueil(); }, change: () => { A.garde(); if (s.arcade > 0) actions.arcade(); else A.accueil(); } });
  }
  actions.borne = id => { if (!(S().arcade > 0) || !reg().min) return A.accueil(); stop(); if (ARC.JEUX[id]) return grand(id); const p = PARTIE.lit(id); if (!p) return petit(id);
    montre(`<div class="page"><section class="carte fin"><h1>Ta partie t’attend !</h1><p class="final">${p.score}</p><p>Elle reprend là où tu l’as laissée.</p><div class="rang">${btn('Reprendre ma partie', `reprise:${id}`, 'gros') + btn('Recommencer à zéro', `neuve:${id}`, 'doux') + btn('Changer de jeu', 'arcade', 'doux')}</div></section></div>`); dit('', '', 'content'); $('#pic').innerHTML = ''; };
  function petit(id, p) { if (!(S().arcade > 0) || !reg().min) return A.accueil(); stop(); if (!p) PARTIE.efface(id); G = { id, score: p?.score || 0, t: performance.now(), sauve: 0, attend: p ? 2.4 : 0 }; try { (id === 'serpent' ? serpent : blocs)(p?.g); } catch (e) { if (!p) throw e; G.perdu = 1; petit(id); /* partie illisible : on repart à zéro */ } }
  actions.reprise = id => petit(id, PARTIE.lit(id)); actions.neuve = id => { const p = PARTIE.lit(id), r = S().recArc = S().recArc || {}; if (p?.score > (r[id] || 0)) { r[id] = p.score; A.garde(); } petit(id); };
  function trois(x, W, H, ms) { // 3, 2, 1 à la reprise : ni jeu ni temps
    G.attend -= Math.min(ms, 50) / 1000; $('#sc').textContent = G.score; const t = Math.max(1, Math.ceil(G.attend / .8)), s = Math.min(W, H) * .32; x.font = `${s}px Bangers, Impact, sans-serif`; x.textAlign = 'center'; x.lineJoin = 'round'; x.lineWidth = s * .14; x.strokeStyle = '#120d24'; x.strokeText(t, W / 2, H * .34); x.fillStyle = '#ffd21f'; x.fillText(t, W / 2, H * .34);
  }
  const cadre = (h, aide) => { montre(`<div class="jeu arcade"><div class="score"><span><b>Score</b><i id="sc">0</i></span><em id="chrono" role="timer"></em><span>${btn('Arrêter', 'finarcade', 'lien')}</span></div><div class="ecran">${h}</div><p class="note" style="color:#fff">${aide}</p></div>`); $('#pic').innerHTML = ''; };
  function temps(ms) { // faux quand le temps est écoulé
    const s = S(); if (document.hidden) return true; s.arcade = Math.max(0, s.arcade - Math.min(ms, 500) / 1000); G.sauve += ms; if (G.sauve > 2000) { G.sauve = 0; sauve(); A.garde(); }
    const c = $('#chrono'); if (c) { const t = duree(s.arcade) + (s.arcade <= 30 ? ', dernier effort !' : ''); if (c.textContent !== t) c.textContent = t; c.className = s.arcade <= 30 ? 'vite30' : ''; } return s.arcade > 0;
  }
  const pause = () => !!document.querySelector('#sortie[open]'); // question « Retour à l'accueil ? » affichée : le jeu et le temps s'arrêtent
  function stop() { if (ARC.partie) { ARC.partie.ferme(); A.garde(); } if (G) { sauve(); G.fin = true; G = null; A.garde(); } }
  function fini(pourquoi, garde) {
    if (!garde) { G.perdu = 1; PARTIE.efface(G.id); } const { id, score } = G, s = S(), r = s.recArc = s.recArc || {}, rec = score > (r[id] || 0); if (rec) r[id] = score; stop(); const encore = s.arcade > 15; if (!encore) s.arcade = 0; A.garde();
    montre(`<div class="page"><section class="carte fin"><h1>${encore ? pourquoi : 'Fin de l’arcade'}</h1><p class="final">${score}</p><p>${rec ? '<b>Nouveau record !</b>' : `Record à battre : ${r[id] || 0}.`}${encore ? ` Il te reste ${duree(s.arcade)}.` : ` La prochaine expédition rouvrira la salle.${garde ? ' <b>Ta partie est gardée : tu la reprendras là où tu l’as laissée.</b>' : ''}`}${garde && encore ? ' <b>Ta partie est gardée.</b>' : ''}</p><div class="rang">${encore ? btn(garde ? 'Reprendre ma partie' : 'Rejouer', garde ? `reprise:${id}` : `borne:${id}`, 'gros') + btn('Changer de jeu', 'arcade', 'doux') : ''}${btn('Retour', 'accueil', encore ? 'doux' : 'gros')}</div></section></div>`);
    dit(encore ? 'Encore une ?' : 'Terminé pour cette fois. C’était une belle partie.', '', encore ? 'malin' : 'content');
  }
  actions.finarcade = () => { if (G) fini('Partie gardée', true); };
  const toile = (w, h) => { const c = $('#toile'), k = Math.min(2, devicePixelRatio || 1); c.width = w * k; c.height = h * k; c.style.aspectRatio = `${w}/${h}`; const x = c.getContext('2d'); x.scale(k, k); return [c, x]; };

  /* ========== Serpents des neiges ========== */
  function serpent(garde) {
    cadre('<canvas id="toile" aria-label="Terrain des serpents"></canvas>', 'Glisse le doigt ou la souris pour guider ton serpent, ou utilise les flèches. Ta tête ne doit pas toucher un autre serpent.');
    const W = Math.min(820, $('.ecran').clientWidth), H = Math.max(300, Math.min(innerHeight * .62, W)), [c, x] = toile(W, H), M = 1250, g = G, al = Math.random, touches = {};
    const neuf = (moi, k) => { const sx = 150 + al() * (M - 300), sy = 150 + al() * (M - 300), a = al() * 6.28, n = moi ? 24 : 20 + Math.floor(al() * 40), K = Object.keys(SERPENTS); return { moi, x: sx, y: sy, a, but: a, n, p: Array.from({ length: n }, (_, i) => [sx - Math.cos(a) * i * 7, sy - Math.sin(a) * i * 7]), peau: SERPENTS[moi ? S().serpent : K[k % K.length]] || SERPENTS.vert, abri: 2, reste: 0, pense: 0 }; };
    const L = garde ? garde.L.map(({ sk, ...s }) => ({ ...s, peau: SERPENTS[s.moi ? S().serpent : sk] || SERPENTS.vert })) : [neuf(true)]; while (L.length < 7) L.push(neuf(false, L.length)); let moi = L[0]; if (garde) moi.abri = 2; else L.slice(1).forEach(s => { while (Math.hypot(s.x - moi.x, s.y - moi.y) < 420) Object.assign(s, neuf(false, 1 + Math.floor(al() * 6))); });
    const baies = []; const baie = (bx, by) => baies.push([bx ?? 20 + al() * (M - 40), by ?? 20 + al() * (M - 40), ['#ffd21f', '#ff4d67', '#8fe3ff', '#c9a4ff'][Math.floor(al() * 4)]]); if (garde) baies.push(...garde.baies); while (baies.length < 190) baie();
    g.moi = moi; g.L = L; const nomPeau = p => Object.keys(SERPENTS).find(k => SERPENTS[k] === p); g.photo = () => ({ L: L.map(({ peau, ...s }) => ({ ...s, sk: nomPeau(peau) })), baies });
    const vise = e => { const r = c.getBoundingClientRect(); moi.but = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2); };
    c.onpointerdown = e => { c.setPointerCapture?.(e.pointerId); vise(e); e.preventDefault(); }; c.onpointermove = vise;
    const clavier = e => { if (g.fin) return removeEventListener('keydown', clavier); const k = { ArrowUp: -1.571, ArrowDown: 1.571, ArrowLeft: 3.1416, ArrowRight: 0 }[e.key]; if (k !== undefined) { moi.but = k; e.preventDefault(); } }; addEventListener('keydown', clavier);
    const heurte = (px, py, sauf, r) => L.some(s => s !== sauf && Math.abs(s.x - px) < s.n * 7 + 40 && Math.abs(s.y - py) < s.n * 7 + 40 && s.p.some(q => (q[0] - px) ** 2 + (q[1] - py) ** 2 < r * r)), bord = (px, py) => px < 30 || py < 30 || px > M - 30 || py > M - 30;
    function pas(dt) {
      for (const s of L) {
        s.abri = Math.max(0, s.abri - dt);
        if (!s.moi && (s.pense -= dt) < 0) { s.pense = .12 + al() * .12; let m = 260, b = null; for (const f of baies) { const d = Math.hypot(f[0] - s.x, f[1] - s.y); if (d < m) { m = d; b = f; } } if (b) s.but = Math.atan2(b[1] - s.y, b[0] - s.x) + (al() - .5) * .4; else if (al() < .1) s.but += (al() - .5) * 2;
          for (const o of [0, .7, -.7, 1.4, -1.4, 2.4, 3.1]) { const a = s.but + o, u = s.x + Math.cos(a) * 62, v = s.y + Math.sin(a) * 62; if (!bord(u, v) && (al() < .05 || !heurte(u, v, s, 26))) { s.but = a; break; } } }
        let d = Math.atan2(Math.sin(s.but - s.a), Math.cos(s.but - s.a)); s.a += Math.max(-4.6 * dt, Math.min(4.6 * dt, d)); const v = s.moi ? 150 : 128; s.x = Math.max(14, Math.min(M - 14, s.x + Math.cos(s.a) * v * dt)); s.y = Math.max(14, Math.min(M - 14, s.y + Math.sin(s.a) * v * dt));
        const t = s.p[0]; if (Math.hypot(s.x - t[0], s.y - t[1]) >= 7) { s.p.unshift([s.x, s.y]); while (s.p.length > s.n) s.p.pop(); }
        for (let i = baies.length - 1; i >= 0; i--) if ((baies[i][0] - s.x) ** 2 + (baies[i][1] - s.y) ** 2 < 480) { baies.splice(i, 1); s.n += s.n < 260 ? 1.5 : 0; if (s.moi) g.score += 1; if (baies.length < 190) baie(); }
      }
      for (let i = L.length - 1; i >= 0; i--) { const s = L[i]; if (s.abri || !L.some(o => o !== s && !o.abri && o.p.some(q => (q[0] - s.x) ** 2 + (q[1] - s.y) ** 2 < 330))) continue;
        s.p.forEach((q, k) => k % 4 === 0 && baie(q[0] + al() * 16 - 8, q[1] + al() * 16 - 8)); if (s.moi) return false; if (moi.p.some(q => (q[0] - s.x) ** 2 + (q[1] - s.y) ** 2 < 420)) g.score += 10; L[i] = neuf(false, 1 + Math.floor(al() * 6)); }
      return true;
    }
    function peins() {
      const cx = moi.x - W / 2, cy = moi.y - H / 2; x.fillStyle = '#0d1436'; x.fillRect(0, 0, W, H); x.save(); x.translate(-cx, -cy); x.fillStyle = '#1b2660'; x.fillRect(0, 0, M, M); x.strokeStyle = '#2a387e'; x.lineWidth = 2; x.beginPath(); for (let i = 0; i <= M; i += 75) { x.moveTo(i, 0); x.lineTo(i, M); x.moveTo(0, i); x.lineTo(M, i); } x.stroke(); x.strokeStyle = '#ffd21f'; x.lineWidth = 8; x.strokeRect(0, 0, M, M);
      const vu = (u, v) => u > cx - 30 && u < cx + W + 30 && v > cy - 30 && v < cy + H + 30; for (const b of baies) if (vu(b[0], b[1])) { x.fillStyle = b[2]; x.beginPath(); x.arc(b[0], b[1], 6, 0, 7); x.fill(); }
      for (const s of L) { x.globalAlpha = s.abri ? .55 : 1; x.strokeStyle = '#120d24'; x.lineWidth = 4; const P = s.p; for (let i = P.length - 1; i > 0; i--) if (vu(P[i][0], P[i][1]) && i % 2 === 0) { x.fillStyle = s.peau[2][(i >> 2) % s.peau[2].length]; x.beginPath(); x.arc(P[i][0], P[i][1], 12 - 4 * i / P.length, 0, 7); x.stroke(); x.fill(); }
        x.fillStyle = s.peau[3]; x.beginPath(); x.arc(s.x, s.y, 14, 0, 7); x.stroke(); x.fill(); for (const k of [-.6, .6]) { const u = s.x + Math.cos(s.a + k) * 8, v = s.y + Math.sin(s.a + k) * 8; x.fillStyle = '#fff'; x.beginPath(); x.arc(u, v, 5, 0, 7); x.fill(); x.fillStyle = '#120d24'; x.beginPath(); x.arc(u + Math.cos(s.a) * 2, v + Math.sin(s.a) * 2, 2.6, 0, 7); x.fill(); } } x.globalAlpha = 1; x.restore();
    }
    const boucle = t => { if (g.fin) return; if (pause()) { g.t = t; return requestAnimationFrame(boucle); } const ms = Math.min(50, Math.max(0, t - g.t)), vrai = t - g.t; g.t = t; if (g.attend > 0) { peins(); trois(x, W, H, ms); return requestAnimationFrame(boucle); } const ok = pas(ms / 1000); peins(); $('#sc').textContent = g.score; if (!ok) return fini('Aïe, touché !'); if (!temps(vrai)) return fini('Temps écoulé', true); requestAnimationFrame(boucle); }; requestAnimationFrame(boucle);
  }

  /* ========== Murs de glacier ========== */
  function blocs(garde) {
    cadre('<canvas id="toile" aria-label="Grille de 8 sur 8"></canvas>', 'Glisse un bloc sur la grille. La partie s’arrête quand plus aucun bloc ne rentre.');
    const N = 8, W = Math.min(460, $('.ecran').clientWidth, Math.max(300, (innerHeight - 250) / 1.34)), T = W / N, H = W + T * 2.7, [c, x] = toile(W, H), g = G, al = Math.random; c.style.maxWidth = W + 'px';
    const Gr = garde ? garde.Gr : Array.from({ length: N }, () => Array(N).fill(null)); let main = [], prise = null, eclat = [];
    const va = (f, u, v) => f.every(([a, b]) => Gr[v + b]?.[u + a] === null), rentre = f => { for (let v = 0; v < N; v++) for (let u = 0; u < N; u++) if (va(f, u, v)) return true; return false; };
    const distribue = () => { const ok = FORMES.filter(rentre); main = [0, 1, 2].map(i => ({ f: i === 0 && ok.length ? ok[Math.floor(al() * ok.length)] : FORMES[Math.floor(al() * FORMES.length)], n: Math.floor(al() * 5) })); };
    if (garde) { main = garde.main; g.bloque = !main.some(q => q && rentre(q.f)); } else distribue(); Object.assign(g, { Gr, T, W, va, attend: 0, photo: () => ({ Gr, main }) }); Object.defineProperty(g, 'main', { get: () => main });
    const petit = T * .5, place = i => W / 3 * (i + .5), dims = f => [Math.max(...f.map(q => q[0])) + 1, Math.max(...f.map(q => q[1])) + 1];
    const pos = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; }, cible = () => { const [w, h] = dims(main[prise.i].f); return [Math.round((prise.x - w * T / 2) / T), Math.round((prise.y - T * 1.4 - h * T / 2) / T)]; };
    c.onpointerdown = e => { const [u, v] = pos(e), i = Math.floor(u / (W / 3)); if (v < W || !main[i]) return; c.setPointerCapture?.(e.pointerId); prise = { i, x: u, y: v }; e.preventDefault(); };
    c.onpointermove = e => { if (prise) [prise.x, prise.y] = pos(e); }; c.onpointercancel = () => { prise = null; };
    c.onpointerup = () => { if (!prise) return; const [u, v] = cible(), P = main[prise.i]; if (va(P.f, u, v)) { P.f.forEach(([a, b]) => { Gr[v + b][u + a] = P.n; }); g.score += P.f.length; main[prise.i] = null;
      const R = [...Array(N).keys()], l = R.filter(i => Gr[i].every(q => q !== null)), k = R.filter(i => R.every(j => Gr[j][i] !== null)); l.forEach(i => R.forEach(j => eclat.push([j, i, 1]))); k.forEach(i => R.forEach(j => eclat.push([i, j, 1]))); l.forEach(i => Gr[i].fill(null)); k.forEach(i => R.forEach(j => { Gr[j][i] = null; })); const z = l.length + k.length; g.score += 10 * z * z;
      if (main.every(q => !q)) distribue(); g.bloque = !main.some(q => q && rentre(q.f)); } prise = null; };
    const bloc = (f, n, ox, oy, t) => f.forEach(([a, b]) => dessineBloc(x, ox + a * t, oy + b * t, t, S().bloc, n));
    const boucle = t => { if (g.fin) return; if (pause()) { g.t = t; return requestAnimationFrame(boucle); } const ms = t - g.t; g.t = t; x.clearRect(0, 0, W, H); x.fillStyle = '#17204d'; x.fillRect(0, 0, W, W); x.strokeStyle = '#33406b'; x.lineWidth = 1.5; for (let i = 0; i <= N; i++) { x.beginPath(); x.moveTo(i * T, 0); x.lineTo(i * T, W); x.moveTo(0, i * T); x.lineTo(W, i * T); x.stroke(); }
      Gr.forEach((l, v) => l.forEach((q, u) => q !== null && dessineBloc(x, u * T, v * T, T, S().bloc, q)));
      main.forEach((P, i) => { if (!P || prise?.i === i) return; const [w, h] = dims(P.f); x.globalAlpha = rentre(P.f) ? 1 : .35; bloc(P.f, P.n, place(i) - w * petit / 2, W + T * 1.4 - h * petit / 2, petit); x.globalAlpha = 1; });
      if (prise) { const P = main[prise.i], [w, h] = dims(P.f), [u, v] = cible(); if (va(P.f, u, v)) { x.fillStyle = '#ffd21f88'; P.f.forEach(([a, b]) => x.fillRect((u + a) * T, (v + b) * T, T, T)); } bloc(P.f, P.n, prise.x - w * T / 2, prise.y - T * 1.4 - h * T / 2, T); }
      eclat = eclat.filter(q => (q[2] -= ms / 350) > 0); eclat.forEach(([u, v, k]) => { x.fillStyle = `rgba(255,255,255,${k})`; x.fillRect(u * T + T * (1 - k) / 2, v * T + T * (1 - k) / 2, T * k, T * k); });
      $('#sc').textContent = g.score; if (g.bloque && !eclat.length) return fini('Plus de place !'); if (!temps(ms)) return g.bloque ? fini('Plus de place !') : fini('Temps écoulé', true); requestAnimationFrame(boucle); }; requestAnimationFrame(boucle);
  }

  /* ---------- Réglages, protégés par un code choisi par le parent ---------- */
  const reglages = () => { const r = reg(), D = S().durees || [], moy = D.length ? D.reduce((a, d) => a + d[1], 0) / D.length / 60 : 0, ch = (nom, val, L, suf) => `<label>${nom} <select id="${val}">${L.map(v => `<option value="${v}" ${r[val] === v ? 'selected' : ''}>${v ? v + suf : 'arcade fermée'}</option>`).join('')}</select></label>`;
    return `<section class="carte"><h2>Arcade</h2><p>L’arcade s’ouvre après une expédition : des missions sérieuses dans des matières différentes, imposées par le jeu, et 5 minutes de vrai travail par mission demandée. Les pauses longues et les parties jouées au hasard ne comptent pas. Le temps gagné s’additionne dans une réserve, utilisable à tout moment, jusqu’au maximum choisi ici.</p><p>${D.length ? `Durée moyenne mesurée d’une mission : <b>${moy.toLocaleString('fr-FR', { maximumFractionDigits: 1 })} min</b>, sur les ${D.length} dernières.` : 'La durée réelle des missions s’affichera ici.'}</p>
    <div class="regl">${ch('Missions à faire', 'n', [2, 3, 4, 5, 6], ' missions')}${ch('Temps gagné par expédition', 'min', [0, 3, 4, 5, 7, 10], ' minutes')}${ch('Réserve maximale', 'max', [5, 10, 15, 30], ' minutes')}${ch('Un jour compte à partir de', 'jour', [5, 8, 10, 12, 15, 20, 30], ' minutes de travail')}<label>${S().pin ? 'Code parent' : 'Choisissez un code parent (4 chiffres)'} <input id="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off"></label></div><div class="rang">${btn('Enregistrer', 'regle', 'doux')}<span id="mesr" role="status"></span></div></section>`; };
  actions.regle = () => { const p = $('#pin').value, m = $('#mesr'), s = S(); if (!/^\d{4}$/.test(p)) { m.textContent = 'Il faut 4 chiffres.'; return; } if (s.pin && s.pin !== p) { m.textContent = 'Ce n’est pas le bon code.'; return; } s.pin = p; s.reg = { n: +$('#n').value, min: +$('#min').value, max: +$('#max').value, jour: +$('#jour').value }; A.garde(); $('#pin').value = ''; m.textContent = 'Réglages enregistrés.'; };
  return { manque, travail, temps: temps2, etape, credite, bouton, reserve: () => plafond() / 60, effort: () => reg().n * 5, minutes: () => reg().min, nb: () => reg().n, exp, stop, jauge, mission, reglages, oublie: () => { attente = 0; }, garde: ok => { actif(); if (ok && attente >= 5) travail(true); }, get partie() { return G || ARC.partie; } };
}
