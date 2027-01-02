'use strict';
/* Avatar, boutique et maison. Prix fixes, sans hasard, sans argent réel, sans compte à rebours.
   st.av, st.ton, st.tenue, st.poss (achats : a:, t:, o:, m:), st.maison, st.crocs : inclus dans la sauvegarde. */
function BOUTIQUE(A) {
  const { $, vue, btn, montre, dit, actions } = A, S = () => A.st();
  /* 3D : le module se charge à l'ouverture de « Mon perso ». Ailleurs, on montre une photo du perso, gardée sur l'appareil ; à défaut, l'image fixe du personnage. */
  const fixe = id => PERSOS[id][2] ? `${id}-${S().ton || 0}` : id, url = n => `${DOSSIER3D}3d/${n}.webp`, img = n => `<img src="${url(n)}" alt="" loading="lazy">`;
  const etat = (v = S()) => { const look = LOOKS[v.look] && v.look || 'base', av = PERSOS[v.av] ? v.av : 'loup'; return { av, look, stade: A.stade(), effet: EFFETS[v.effet] ? v.effet : undefined, ton: PERSOS[av][2] ? S().ton || 0 : 0, tenue: Object.fromEntries(Object.entries(v.tenue || {}).filter(([e, id]) => (ARTICLES3D.includes(id) || PROPRES3D[id]?.[5] === av) && (look === 'base' || !CORPS.includes(e))).sort()) }; };
  const CORPS = ['haut', 'bas', 'pieds'], cle = e => JSON.stringify(['c2', e.av, e.look, e.ton, e.tenue, e.effet, e.stade || undefined]), simple = e => !e.stade && !e.effet && e.look === 'base' && !Object.keys(e.tenue).length;
  let photo = {}, module3d = null, panne = false; try { photo = JSON.parse(localStorage.getItem(A.cle + '.photo')) || {}; } catch (e) { /* pas de mémoire : image fixe */ }
  const charge = () => module3d ||= new Promise((ok, non) => { const s = document.createElement('script'), v = document.querySelector('script[src*="boutique.js"]')?.src.split('?')[1]; s.src = `${DOSSIER3D}perso3d.js${v ? '?' + v : ''}`; s.onload = () => window.PERSO3D ? ok(window.PERSO3D) : non(); s.onerror = non; document.head.append(s); });
  const source = (e = etat()) => photo.k === cle(e) ? photo.d : url(fixe(e.av));
  const portrait = P => { const e = etat(), k = cle(e); return photo.k === k ? 0 : P.photo(e).then(d => { photo = { k, d, v: P.cadreVisage(e.av, e.stade) }; try { localStorage.setItem(A.cle + '.photo', JSON.stringify(photo)); } catch (x) { /* place pleine : la photo sera refaite */ } return 1; }); };
  const scene = async v => { const h = $('.hote3d'); if (!h) return; if (panne) return h.classList.add('fixe'); try { const P = await charge(); P.surPanne = () => { panne = true; $('.hote3d')?.classList.replace('pret', 'fixe'); }; if (!h.isConnected) return; await P.vue(h, etat(v)); if (!h.isConnected) return; h.classList.add('pret'); if (bravo) { bravo = false; P.fete(); } if (!vise) await portrait(P); } catch (e) { panne = true; h.classList.add('fixe'); } };
  let bravo = false;
  const corps = e => `<image href="${source(e)}" x="0" y="-10" width="200" height="330"/>`;
  const tons = () => `<div class="tons" role="group" aria-label="Couleur de peau">${TONS.map((c, i) => `<button data-a="ton:${i}" aria-label="Teinte ${i + 1}" aria-pressed="${i === (S().ton || 0)}" style="background:${c}"></button>`).join('')}`;
  const TRAIT = `stroke="${ENCRE}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
  const fiche = { a: id => [PERSOS[id][0], PERSOS[id][1], img(fixe(id))], l: id => [LOOKS[id][0], LOOKS[id][1], img(`look-${id}`)], t: id => [TENUES[id][0], TENUES[id][2], img(`article-${id}`)], e: id => [EFFETS[id], null, img(`effet-${id}`)], o: id => [OBJ(id)[0], OBJ(id)[1], OBJETS[id] ? img(`objet-${id}`) : `<svg viewBox="-125 -178 250 186"><g ${TRAIT}>${OBJ(id)[2]}</g></svg>`], m: id => [MURS[id][0], MURS[id][1], `<svg viewBox="0 0 100 70"><path d="M0 0H100V70H0z" fill="${MURS[id][2]}"/><path d="M0 24H100M0 48H100" stroke="${MURS[id][3]}" stroke-width="5"/></svg>`], s: id => [SERPENTS[id][0], SERPENTS[id][1], APERCU.s(id)], b: id => [BLOCS[id][0], BLOCS[id][1], APERCU.b(id)] };
  const ferme = c => { const [t, id] = c.split(':'); const n = t === 'l' ? LOOKS[id][2] : t === 't' ? PROPRES3D[id]?.[4] : 0; return !aMoi(c) && (n || 0) > A.stade() ? n : 0; }; // tenue qui attend un prestige
  const aMoi = c => { const [t, id] = c.split(':'); return fiche[t](id)[1] === 0 || (S().poss || []).includes(c); };
  const porte = c => { const [t, id] = c.split(':'), s = S(); return t === 'a' ? s.av === id : t === 't' ? etat().tenue[TENUES[id][1]] === id : t === 'l' ? etat().look === id : t === 'e' ? s.effet === id : t === 's' ? (s.serpent || 'vert') === id : t === 'b' ? (s.bloc || 'pierre') === id : t === 'o' ? !!s.maison?.pose?.[id] : (s.maison?.mur || 'bois') === id; };
  let onglet = 'tenues', vise = null, essai = null; // vise = article regardé mais pas encore acheté
  function mets(c) { // porter, choisir ou poser ; un deuxième appui enlève
    const [t, id] = c.split(':'), s = S();
    if (t === 'a') s.av = id; if (t === 'l') { s.look = id; if (/^prestige/.test(id) && s.tenue?.dos) { s.tenue = { ...s.tenue }; delete s.tenue.dos; } } if (t === 'e') s.effet = s.effet === id ? undefined : id; if (t === 's') s.serpent = id; if (t === 'b') s.bloc = id;
    if (t === 't') { const e = TENUES[id][1], p = porte(c); s.tenue = { ...s.tenue }; if (CORPS.includes(e)) s.look = 'base'; if (p) delete s.tenue[e]; else s.tenue[e] = id; }
    if (t === 'o') { const m = s.maison = { ...s.maison, pose: { ...s.maison?.pose } }; if (m.pose[id]) delete m.pose[id]; else m.pose[id] = OBJ(id)[3].slice(); }
    if (t === 'm') s.maison = { ...s.maison, mur: id };
    A.garde();
  }
  const vus = () => { const s = S(), [t, id] = (vise || ':').split(':'); return { av: t === 'a' ? id : s.av, effet: t === 'e' ? id : s.effet, look: t === 'l' ? id : t === 't' && CORPS.includes(TENUES[id][1]) ? 'base' : s.look, tenue: t === 't' ? { ...s.tenue, [TENUES[id][1]]: id } : s.tenue || {}, maison: t === 'o' ? { ...s.maison, pose: { ...s.maison?.pose, [id]: OBJ(id)[3] } } : t === 'm' ? { ...s.maison, mur: id } : s.maison || {} }; };
  const grille = (t, L) => `<div class="rayon">${Object.keys(L).map(id => { const c = t + ':' + id, [n, p, d] = fiche[t](id), m = aMoi(c); return `<button data-a="article:${c}" class="${porte(c) ? 'porte' : ''} ${vise === c ? 'vise' : ''} ${p === null && !m && t !== 'e' ? 'secret' : ''}" aria-pressed="${porte(c)}">${d}<b>${n}</b><small>${porte(c) ? (t === 'o' ? 'Posé' : t === 't' || t === 'l' || t === 'e' ? 'Porté' : 'Choisi') : m ? 'À toi' : p === null ? (t === 'e' ? 'Quête papier' : A.etape(id, 1)) : ferme(c) ? `Prestige ${ferme(c)}` : `${CROC}${p}`}</small></button>`; }).join('')}</div>`;
  const rares = () => { const tri = t => Object.fromEntries((S().exclu || []).filter(i => EXCLUS[i] && (/^t\./.test(i) ? 't' : 'o') === t).map(i => [i, 1])), L = tri('o'), T = tri('t'); return `<h2>Objets rares</h2>${Object.keys(L).length ? grille('o', L) : '<p>Ils ne s’achètent pas. On les gagne avec le calendrier, la série de jours et les boss.</p>'}${Object.keys(T).length ? `<h2>Mes trophées</h2>${grille('o', T)}` : ''}`; };
  const achat = () => { if (!vise) return ''; const [t, id] = vise.split(':'), [n, p] = fiche[t](id), r = p - S().crocs; if (p === null) return t === 'e' ? A.quete().dispo() ? `<p><b>${n}</b> : tu le gardes pour toujours.</p>${btn('Choisir cet effet', 'choisiseffet', 'gros')}` : `<p><b>${n}</b> ne s’achète pas. Il se gagne avec une quête papier.</p>` : `<p><b>${n}</b> ne s’achète pas, il se débloque. ${A.etape(id)}</p>`; if (ferme(vise)) return `<p><b>${n}</b> : ${p} Crocs, à partir du <b>prestige ${ferme(vise)}</b>. Le travail ouvre le droit, les Crocs paient ${t === 'l' ? 'la tenue' : 'l’accessoire'}.</p>`; return `<p><b>${n}</b> : ${p} Crocs. ${r > 0 ? `Il t’en manque ${r}.` : `Il t’en restera ${-r}.`}</p>${r > 0 ? '' : btn('Acheter', 'achete', 'gros')}`; };
  function perso() {
    const s = S(), v = vus(), maison = onglet === 'maison', y = scrollY;
    montre(`<div class="page large"><section class="carte"><div class="titre"><h1>${maison ? 'Ma maison' : 'Mon perso'}</h1><span class="bourse">${CROC}${s.crocs}</span></div>
    <div class="onglets dedans">${[['tenues', 'Tenues'], ['persos', 'Personnages'], ['effets', 'Effets'], ['maison', 'Maison'], ['arcade', 'Arcade']].map(([i, n]) => `<button data-a="rayon:${i}" aria-pressed="${i === onglet}">${n}</button>`).join('')}</div>
    <div class="vitrine ${maison ? 'piece' : ''}"><div class="modele">${maison ? `<div class="hote3d maison3d"><svg id="piece" viewBox="0 0 600 380" role="img" aria-label="Ta maison">${TRAME}${PIECE(v.maison, corps(etat()))}</svg></div><p class="note">Fais glisser les objets, et toi aussi, pour tout placer.</p>` : `<div class="hote3d"><img src="${source(etat(v))}" alt="${PERSOS[etat(v).av][0]}"></div><p class="note">Fais glisser ton perso pour le tourner.</p>` + (PERSOS[etat(v).av][2] ? tons() + '</div>' : '')}<div class="achat" role="status">${achat()}</div></div>
    <div>${maison ? rares() + '<h2>À acheter</h2>' + grille('o', OBJETS) + grille('m', MURS) : onglet === 'arcade' ? grille('s', SERPENTS) + grille('b', BLOCS) + '<p class="note">Ils changent l’apparence, pas les chances de gagner.</p>' : onglet === 'effets' ? A.quete().boutique() + grille('e', EFFETS) : onglet === 'persos' ? `<p>Chaque semaine de travail débloque un nouveau personnage. Touche une silhouette pour le voir en 3D.</p>${btn('Ma carte à montrer', 'carte', 'doux')}` + grille('a', Object.fromEntries([...Object.keys(PERSOS).filter(i => !DEBLOQUE.ordre.includes(i)), ...DEBLOQUE.ordre].map(i => [i, 1]))) : '<h2>Tenues complètes</h2>' + grille('l', LOOKS) + `<h2>Rien que pour ${PERSOS[etat().av][0]}</h2>` + grille('t', Object.fromEntries(Object.keys(PROPRES3D).filter(i => PROPRES3D[i][5] === etat().av).map(i => [i, 1]))) + (ARTICLES3D.length ? '<h2>Accessoires pour tous</h2>' + grille('t', Object.fromEntries(ARTICLES3D.map(i => [i, 1]))) : '')}</div></div>
    <div class="rang">${btn('Retour au jeu', 'accueil', 'gros')}</div></section></div>`, false);
    scrollTo(0, y); if (maison) { glisse(); piece3d(v.maison); } else if (onglet !== 'arcade') scene(v);
  }
  /* maison en 3D : mêmes positions que le dessin, gardées dans st.maison */
  async function piece3d(m) {
    const h = $('.maison3d'); if (!h) return; if (panne) return h.classList.add('fixe');
    try {
      const P = await charge(); P.surPanne = () => { panne = true; const q = $('.hote3d'); q?.classList.remove('pret'); q?.classList.add('fixe'); };
      if (!h.isConnected) return;
      P.bouge = (k, xy) => { const a = S().maison; if (k !== 'moi' && !a?.pose?.[k]) return; const n = S().maison = { pose: {}, ...a }; if (k === 'moi') n.moi = xy; else n.pose = { ...n.pose, [k]: xy }; };
      P.pose = () => A.garde();
      await P.maison(h, etat(), m, OBJ); if (!h.isConnected) return; h.classList.add('pret'); if (bravo) { bravo = false; P.salue(); }
    } catch (e) { panne = true; h.classList.add('fixe'); }
  }
  function glisse() {
    const svg = $('#piece'); let o = null, dx, dy; const p = e => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 600, (e.clientY - r.top) / r.height * 380]; };
    const ou = k => k === 'moi' ? S().maison?.moi || [290, 366] : S().maison?.pose?.[k];
    svg.onpointerdown = e => { const g = e.target.closest('.objet'); if (!g || !ou(g.dataset.o)) return; o = g; const [x, y] = p(e), q = ou(g.dataset.o); dx = q[0] - x; dy = q[1] - y; svg.setPointerCapture?.(e.pointerId); e.preventDefault(); };
    svg.onpointermove = e => { if (!o) return; const [x, y] = p(e), q = [Math.round(Math.max(20, Math.min(580, x + dx))), Math.round(Math.max(90, Math.min(376, y + dy)))], k = o.dataset.o, m = S().maison = { pose: {}, ...S().maison }; if (k === 'moi') m.moi = q; else m.pose[k] = q; o.setAttribute('transform', `translate(${q.join(' ')})`); };
    svg.onpointerup = svg.onpointercancel = () => { if (!o) return; o = null; A.garde(); svg.innerHTML = TRAME + PIECE(vus().maison, corps(etat())); };
  }
  actions.perso = t => { if (A.occupe()) return; if (!S().av) return entree(); if (t) onglet = t; vise = null; A.calme(); scrollTo(0, 0); perso(); dit(S().crocs < 30 ? 'Touche un article pour l’essayer. Les Crocs se gagnent en réussissant, et en corrigeant tes erreurs.' : 'Touche un article pour l’essayer. Tu décides, rien ne presse : les prix ne changent jamais.'); };
  actions.rayon = t => { onglet = t; vise = null; perso(); };
  actions.article = c => { if (aMoi(c)) { vise = null; mets(c); } else vise = vise === c ? null : c; perso(); };
  actions.choisiseffet = () => { const [t, id] = (vise || '').split(':'); if (t !== 'e' || !A.quete().choix(id)) return; vise = null; bravo = true; perso(); dit(`${EFFETS[id]} : personne ne peut l’acheter. Toi, tu l’as gagné.`, '', 'content'); };
  actions.achete = () => { const s = S(); if (!vise || aMoi(vise)) return; const [t, id] = vise.split(':'), [n, p] = fiche[t](id); if (p === null || s.crocs < p || ferme(vise)) return; s.crocs -= p; s.poss = [...s.poss || [], vise]; const c = vise; vise = null; mets(c); bravo = true; perso(); dit(`${n} : c’est à toi, pour toujours.`, '', 'content'); };
  actions.ton = i => { S().ton = +i; A.garde(); $('.entree') ? entree() : perso(); };
  function entree() { // premier lancement : avatars gratuits
    const R = S().neuf3d, rendu = R?.n ? `<p><b>${R.n} Crocs te sont rendus</b> pour les articles qui n’existent plus. Tout le reste est gardé.</p>` : '';
    montre(`<div class="page large entree"><section class="carte"><h1>${R ? 'Choisis ton nouveau perso' : 'Choisis ton perso'}</h1><p>${R ? `Les personnages passent en 3D ! ${R.ancien} n’existe pas en 3D, alors choisis-en un autre, c’est gratuit. Ta progression, tes trophées et ta maison n’ont pas bougé.` : 'Tu commences avec la tenue de base. Ensuite, tu l’équipes avec les Crocs que tu gagnes. Tu pourras en changer quand tu veux.'}</p>${rendu}
    <div class="rayon grand">${Object.keys(PERSOS).filter(i => aMoi('a:' + i)).map(i => `<button data-a="avatar:${i}">${img(fixe(i))}<b>${PERSOS[i][0]}</b></button>`).join('')}</div>${tons()}<span>Teinte pour les personnages humains</span></div>${R ? '' : A.transfert()}</section></div>`);
    dit('Moi, je reste ton guide. Mais dans les matchs, c’est toi qui joues. Tu prends qui ?', '', 'content');
  }
  actions.avatar = i => { if (!PERSOS[i] || !aMoi('a:' + i)) return; S().av = i; delete S().neuf3d; A.garde(); A.accueil(); };
  /* Retour d'une sauvegarde ou passage à la 3D : la photo manque, on la fait une fois, en arrière-plan. */
  const veille = () => { const e = etat(); if (!S().av || panne || simple(e) || photo.k === cle(e)) return; setTimeout(async () => { try { if (!$('.camp')) return; if (await portrait(await charge()) && $('.camp .moi')) $('.camp .moi').innerHTML = dessin(); } catch (x) { panne = true; } }, 1500); };
  const dessin = () => `<svg viewBox="0 -10 200 330" role="img" aria-label="${PERSOS[etat().av][0]}">${corps(etat())}</svg>`;
  const visage = () => { const e = etat(), [x, y, w, h] = photo.k === cle(e) && photo.v || PERSOS[e.av][3]; return [x * 2, y * 3.3 - 10, w * 2, h * 3.3].map(Math.round).join(' '); };
  return { image: () => source(), entree, module: charge, etat: () => etat(), refais: async () => { if (!panne) try { await portrait(await charge()); } catch (x) { panne = true; } }, veille, visage, moi: () => corps(etat()), svg: dessin };
}
