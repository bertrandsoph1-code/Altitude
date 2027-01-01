'use strict';
/* Avatar, boutique et maison. Prix fixes, sans hasard, sans argent réel, sans compte à rebours.
   st.av, st.ton, st.tenue, st.poss (achats : a:, t:, o:, m:), st.maison, st.crocs : inclus dans la sauvegarde. */
function BOUTIQUE(A) {
  const { $, vue, btn, montre, dit, actions } = A, S = () => A.st();
  const VB = { tete: '40 0 140 84', yeux: '42 52 116 66', haut: '24 112 152 100', bas: '50 184 100 112', pieds: '44 250 112 62', dos: '-4 76 208 232', main: '122 156 76 92' };
  const TRAIT = `stroke="${ENCRE}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const fiche = { a: id => [AVATARS[id][0], AVATARS[id][1], `<svg viewBox="0 -10 200 330">${AVATAR(id, {}, S().ton)}</svg>`], t: id => [TENUES[id][0], TENUES[id][2], `<svg viewBox="${VB[TENUES[id][1]]}"><g ${TRAIT}>${TENUES[id][3]}</g></svg>`], o: id => [OBJ(id)[0], OBJ(id)[1], `<svg viewBox="-125 -178 250 186"><g ${TRAIT}>${OBJ(id)[2]}</g></svg>`], m: id => [MURS[id][0], MURS[id][1], `<svg viewBox="0 0 100 70"><path d="M0 0H100V70H0z" fill="${MURS[id][2]}"/><path d="M0 24H100M0 48H100" stroke="${MURS[id][3]}" stroke-width="5"/></svg>`], s: id => [SERPENTS[id][0], SERPENTS[id][1], APERCU.s(id)], b: id => [BLOCS[id][0], BLOCS[id][1], APERCU.b(id)] };
  const aMoi = c => { const [t, id] = c.split(':'); return fiche[t](id)[1] === 0 || (S().poss || []).includes(c); };
  const porte = c => { const [t, id] = c.split(':'), s = S(); return t === 'a' ? s.av === id : t === 't' ? s.tenue?.[TENUES[id][1]] === id : t === 's' ? (s.serpent || 'vert') === id : t === 'b' ? (s.bloc || 'pierre') === id : t === 'o' ? !!s.maison?.pose?.[id] : (s.maison?.mur || 'bois') === id; };
  let onglet = 'tenues', vise = null, essai = null; // vise = article regardé mais pas encore acheté
  function mets(c) { // porter, choisir ou poser ; un deuxième appui enlève
    const [t, id] = c.split(':'), s = S();
    if (t === 'a') s.av = id; if (t === 's') s.serpent = id; if (t === 'b') s.bloc = id;
    if (t === 't') { const e = TENUES[id][1]; s.tenue = { ...s.tenue }; if (s.tenue[e] === id) delete s.tenue[e]; else s.tenue[e] = id; }
    if (t === 'o') { const m = s.maison = { ...s.maison, pose: { ...s.maison?.pose } }; if (m.pose[id]) delete m.pose[id]; else m.pose[id] = OBJ(id)[3].slice(); }
    if (t === 'm') s.maison = { ...s.maison, mur: id };
    A.garde();
  }
  const vus = () => { const s = S(), [t, id] = (vise || ':').split(':'); return { av: t === 'a' ? id : s.av, tenue: t === 't' ? { ...s.tenue, [TENUES[id][1]]: id } : s.tenue || {}, maison: t === 'o' ? { ...s.maison, pose: { ...s.maison?.pose, [id]: OBJ(id)[3] } } : t === 'm' ? { ...s.maison, mur: id } : s.maison || {} }; };
  const grille = (t, L) => `<div class="rayon">${Object.keys(L).map(id => { const c = t + ':' + id, [n, p, d] = fiche[t](id), m = aMoi(c); return `<button data-a="article:${c}" class="${porte(c) ? 'porte' : ''} ${vise === c ? 'vise' : ''}" aria-pressed="${porte(c)}">${d}<b>${n}</b><small>${porte(c) ? (t === 'o' ? 'Posé' : t === 't' ? 'Porté' : 'Choisi') : m ? 'À toi' : `${CROC}${p}`}</small></button>`; }).join('')}</div>`;
  const rares = () => { const tri = t => Object.fromEntries((S().exclu || []).filter(i => EXCLUS[i] && (/^t\./.test(i) ? 't' : 'o') === t).map(i => [i, 1])), L = tri('o'), T = tri('t'); return `<h2>Objets rares</h2>${Object.keys(L).length ? grille('o', L) : '<p>Ils ne s’achètent pas. On les gagne avec le calendrier, la série de jours et les boss.</p>'}${Object.keys(T).length ? `<h2>Mes trophées</h2>${grille('o', T)}` : ''}`; };
  const achat = () => { if (!vise) return ''; const [t, id] = vise.split(':'), [n, p] = fiche[t](id), r = p - S().crocs; return `<p><b>${n}</b> : ${p} Crocs. ${r > 0 ? `Il t’en manque ${r}.` : `Il t’en restera ${-r}.`}</p>${r > 0 ? '' : btn('Acheter', 'achete', 'gros')}`; };
  function perso() {
    const s = S(), v = vus(), maison = onglet === 'maison', y = scrollY;
    montre(`<div class="page large"><section class="carte"><div class="titre"><h1>${maison ? 'Ma maison' : 'Mon perso'}</h1><span class="bourse">${CROC}${s.crocs}</span></div>
    <div class="onglets dedans">${[['tenues', 'Tenues'], ['persos', 'Personnages'], ['maison', 'Maison'], ['arcade', 'Arcade']].map(([i, n]) => `<button data-a="rayon:${i}" aria-pressed="${i === onglet}">${n}</button>`).join('')}</div>
    <div class="vitrine ${maison ? 'piece' : ''}"><div class="modele">${maison ? `<svg id="piece" viewBox="0 0 600 380" role="img" aria-label="Ta maison">${TRAME}${PIECE(v.maison, AVATAR(v.av, v.tenue, s.ton))}</svg><p class="note">Fais glisser les objets, et toi aussi, pour tout placer.</p>` : AVATAR_SVG(v.av, v.tenue, s.ton) + (typeof AVATARS[v.av][2] === 'number' ? `<div class="tons" role="group" aria-label="Couleur de peau">${TONS.map((c, i) => `<button data-a="ton:${i}" aria-label="Teinte ${i + 1}" aria-pressed="${i === (s.ton || 0)}" style="background:${c}"></button>`).join('')}</div>` : '')}<div class="achat" role="status">${achat()}</div></div>
    <div>${maison ? rares() + '<h2>À acheter</h2>' + grille('o', OBJETS) + grille('m', MURS) : onglet === 'arcade' ? grille('s', SERPENTS) + grille('b', BLOCS) + '<p class="note">Ils changent l’apparence, pas les chances de gagner.</p>' : onglet === 'persos' ? grille('a', AVATARS) : grille('t', TENUES)}</div></div>
    <div class="rang">${btn('Retour au jeu', 'accueil', 'gros')}</div></section></div>`, false);
    scrollTo(0, y); if (maison) glisse();
  }
  function glisse() {
    const svg = $('#piece'); let o = null, dx, dy; const p = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 600, (e.clientY - r.top) / r.height * 380]; };
    const ou = k => k === 'moi' ? S().maison?.moi || [290, 366] : S().maison?.pose?.[k];
    svg.onpointerdown = e => { const g = e.target.closest('.objet'); if (!g || !ou(g.dataset.o)) return; o = g; const [x, y] = p(e), q = ou(g.dataset.o); dx = q[0] - x; dy = q[1] - y; svg.setPointerCapture?.(e.pointerId); e.preventDefault(); };
    svg.onpointermove = e => { if (!o) return; const [x, y] = p(e), q = [Math.round(Math.max(20, Math.min(580, x + dx))), Math.round(Math.max(90, Math.min(376, y + dy)))], k = o.dataset.o, m = S().maison = { pose: {}, ...S().maison }; if (k === 'moi') m.moi = q; else m.pose[k] = q; o.setAttribute('transform', `translate(${q.join(' ')})`); };
    svg.onpointerup = svg.onpointercancel = () => { if (!o) return; o = null; A.garde(); svg.innerHTML = TRAME + PIECE(vus().maison, AVATAR(vus().av, vus().tenue, S().ton)); };
  }
  actions.perso = t => { if (A.occupe()) return; if (!S().av) return entree(); if (t) onglet = t; vise = null; A.calme(); scrollTo(0, 0); perso(); dit(S().crocs < 30 ? 'Touche un article pour l’essayer. Les Crocs se gagnent en réussissant, et en corrigeant tes erreurs.' : 'Touche un article pour l’essayer. Tu décides, rien ne presse : les prix ne changent jamais.'); };
  actions.rayon = t => { onglet = t; vise = null; perso(); };
  actions.article = c => { if (aMoi(c)) { vise = null; mets(c); } else vise = vise === c ? null : c; perso(); };
  actions.achete = () => { const s = S(); if (!vise || aMoi(vise)) return; const [t, id] = vise.split(':'), [n, p] = fiche[t](id); if (s.crocs < p) return; s.crocs -= p; s.poss = [...s.poss || [], vise]; const c = vise; vise = null; mets(c); perso(); dit(`${n} : c’est à toi, pour toujours.`, '', 'content'); };
  actions.ton = i => { S().ton = +i; A.garde(); $('.entree') ? entree() : perso(); };
  function entree() { // premier lancement : avatars gratuits
    montre(`<div class="page large entree"><section class="carte"><h1>Choisis ton perso</h1><p>Short et t-shirt pour commencer. Ensuite, tu l’équipes avec les Crocs que tu gagnes. Tu pourras en changer quand tu veux.</p>
    <div class="rayon grand">${Object.keys(AVATARS).filter(i => !AVATARS[i][1]).map(i => `<button data-a="avatar:${i}">${AVATAR_SVG(i, {}, S().ton)}<b>${AVATARS[i][0]}</b></button>`).join('')}</div><div class="tons" role="group" aria-label="Couleur de peau">${TONS.map((c, i) => `<button data-a="ton:${i}" aria-label="Teinte ${i + 1}" aria-pressed="${i === (S().ton || 0)}" style="background:${c}"></button>`).join('')}<span>Teinte pour les personnages humains</span></div></section></div>`);
    dit('Moi, je reste ton guide. Mais dans les matchs, c’est toi qui joues. Tu prends qui ?', '', 'content');
  }
  actions.avatar = i => { S().av = i; A.garde(); A.accueil(); };
  return { entree, moi: () => AVATAR(S().av || 'loup', S().tenue || {}, S().ton), svg: () => AVATAR_SVG(S().av || 'loup', S().tenue || {}, S().ton) };
}
