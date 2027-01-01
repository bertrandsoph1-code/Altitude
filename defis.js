'use strict';
/* Trophées (un par notion maîtrisée), boss du week-end et saison 2.
   st.troph = { notion: 1 maîtrisée, 2 confirmée } ; un trophée gagné ne se perd jamais.
   st.boss = { l : lundi de la semaine, pv, batt : nombre de boss battus, fini : lundi du dernier boss battu } ; st.choix, st.lu2 : saison 2. */
const REGLE_BOSS = { jours: [6, 0], pv: 12, assaut: 10, crocs: 150 }; // samedi et dimanche ; 12 bonnes réponses à donner, par assauts de 10 questions
Object.keys(TROPHEES).forEach((c, i) => EXCLUS['t.' + c] = [TROPHEES[c].nom, 0, TROPHEES[c].svg, [60 + (i * 83 % 200) + (i % 2) * 290, 300 + i * 29 % 66]]);
BOSS.forEach((b, i) => EXCLUS['b' + i] = [b.nom.split(',')[0], 0, `<g transform="translate(-57 -113) scale(.38)">${b.svg}</g>`, [420, 340]]);
function DEFIS(A) {
  const S = () => A.st(), { btn, pl, montre, dit, actions, vue, $ } = A;
  /* ---------- Trophées ---------- */
  let neufs = [], dores = [], retro = false;
  const mien = id => (S().exclu || []).includes(id), gagne = id => { if (!mien(id)) S().exclu = [...S().exclu || [], id]; };
  function releve() { // à appeler après chaque activité ; la première fois, les notions déjà maîtrisées comptent toutes
    const s = S(), debut = !s.troph, T = s.troph = s.troph || {}; let n = 0;
    A.toutes().forEach(({ cle: c }) => { if (!TROPHEES[c]) return; const v = A.lis(c).ok ? 2 : A.acquis(c) ? 1 : 0; if (v <= (T[c] || 0)) return; if (!T[c]) { gagne('t.' + c); neufs.push(c); n++; } else dores.push(c); T[c] = v; });
    if (debut && n > 1) retro = true; if (n || debut) A.garde();
  }
  const dessin = (c, x = '') => `<svg viewBox="-60 -130 120 136" class="${x}" aria-hidden="true"><g ${T5}>${TROPHEES[c].svg}</g></svg>`;
  const nbTroph = () => Object.keys(S().troph || {}).filter(c => TROPHEES[c]).length, maxTroph = () => A.toutes().filter(s => TROPHEES[s.cle]).length;
  function annonce() { // pour les écrans de fin ; vide la file
    releve(); if (!neufs.length && !dores.length) return ''; const N = neufs, D = dores; neufs = []; dores = []; retro = false;
    return `${N.length ? `<div class="gagnes"><p><b>${N.length > 1 ? 'Nouveaux trophées' : 'Nouveau trophée'} !</b></p>${N.slice(0, 4).map(c => `<figure>${dessin(c)}<figcaption>${TROPHEES[c].nom}<small>${A.titre(c)}</small></figcaption></figure>`).join('')}</div>` : ''}${D.length ? `<p><b>Trophée doré :</b> ${D.map(c => TROPHEES[c].nom).join(', ')}. Tu savais encore, plusieurs jours après.</p>` : ''}`;
  }
  function bulle() { // pour le camp : [texte, bouton] ou null
    releve(); if (!neufs.length) { dores = []; return null; } const N = neufs, r = retro; neufs = []; dores = []; retro = false;
    return [r ? `<b>Tu as déjà ${pl(N.length, 'trophée')} !</b> Un pour chaque notion que tu maîtrises. Impossible de les acheter.` : `<b>Nouveau trophée : ${N.map(c => TROPHEES[c].nom).join(', ')}.</b> Il ne s’achète pas, il se mérite.`, btn('Voir mes trophées', 'progres')];
  }
  const salle = () => `<section class="carte"><h2>Trophées, ${nbTroph()} sur ${maxTroph()}</h2><p>Un trophée par notion maîtrisée. Il ne s’achète pas et il reste à toi pour toujours. Il devient <b>doré</b> si tu réussis encore la notion quelques jours plus tard. Touche un trophée gagné pour le poser dans ta maison.</p>
    ${A.matieres().map(m => { const L = m.skills.map(s => m.id + '.' + s.id).filter(c => TROPHEES[c]), T = S().troph || {}; return `<h3>${m.nom} <small>${L.filter(c => T[c]).length} sur ${L.length}</small></h3><div class="vitrines">${L.map(c => T[c] ? `<button data-a="pose:t.${c}" class="${T[c] > 1 ? 'dore' : ''}">${dessin(c)}<b>${TROPHEES[c].nom}</b><small>${A.titre(c)}</small></button>` : `<div>${dessin(c, 'ombre')}<b>?</b><small>${A.titre(c)}</small></div>`).join('')}</div>`; }).join('')}
    <h3>Boss battus <small>${BOSS.filter((_, i) => mien('b' + i)).length} sur ${BOSS.length}</small></h3><div class="vitrines">${BOSS.map((b, i) => mien('b' + i) ? `<button data-a="pose:b${i}">${portrait(i)}<b>${b.nom.split(',')[0]}</b><small>Battu</small></button>` : `<div>${portrait(i, 'ombre')}<b>?</b><small>Un week-end prochain</small></div>`).join('')}</div></section>`;

  /* ---------- Boss du week-end : il recule à chaque bonne réponse, sur ce qui a été travaillé dans la semaine ---------- */
  const portrait = (i, x = '') => `<svg viewBox="-6 -6 312 312" class="${x}" aria-hidden="true"><g ${T5}>${BOSS[i].svg}</g></svg>`;
  const num = () => (S().boss?.batt || 0) % BOSS.length, weekend = () => REGLE_BOSS.jours.includes(new Date().getDay()), ouvert = () => weekend() && S().boss?.fini !== A.lundi();
  function etatBoss() { const s = S(), l = A.lundi(); s.boss = { batt: 0, ...s.boss }; if (s.boss.l !== l) { s.boss.l = l; s.boss.pv = REGLE_BOSS.pv; } return s.boss; }
  function notions() { // celles de la semaine d'abord ; s'il y en a peu, celles déjà rencontrées, puis l'objectif en cours
    const L = [...new Set(A.vues())].filter(A.existe); if (L.length < 4) for (const { cle } of A.toutes().filter(s => A.lis(s.cle).n > 0)) if (L.length < 6 && !L.includes(cle)) L.push(cle); if (L.length < 3) for (const m of A.matieres()) { const c = A.ouvertes(m.id)[0]; if (c && !L.includes(c)) L.push(c); } return L;
  }
  const barre = pv => `<div class="pv" role="img" aria-label="${pv} points de vie sur ${REGLE_BOSS.pv}">${Array.from({ length: REGLE_BOSS.pv }, (_, i) => `<i class="${i < pv ? 'ok' : ''}"></i>`).join('')}</div>`;
  const appel = () => { if (!ouvert()) return ''; const b = etatBoss(), i = num(); return `<button class="boss-pret" data-a="boss">${portrait(i)}<span><b>${BOSS[i].nom.split(',')[0]}</b><small>Boss du week-end, ${b.pv} PV</small></span></button>`; };
  actions.boss = () => {
    if (!ouvert()) return A.accueil(); const b = etatBoss(), x = BOSS[num()]; A.fond('boss');
    montre(`<div class="page"><section class="carte duel"><p class="sur">Boss du week-end</p><h1>${x.nom}</h1>${portrait(num())}<blockquote>« ${x.intro} »</blockquote>${barre(b.pv)}<ul><li>Les questions viennent de <b>ce que tu as travaillé cette semaine</b>.</li><li>Une bonne réponse le fait reculer d’un point. Une erreur ne t’enlève rien : lis l’explication, et reprends.</li><li>Une réponse donnée sans lire ne le touche pas.</li><li>Tu as jusqu’à dimanche soir, en plusieurs fois si tu veux. Il garde ses blessures.</li></ul><div class="rang">${btn(b.pv < REGLE_BOSS.pv ? 'Reprendre le combat' : 'Au combat', 'bossgo', 'gros')}${btn('Plus tard', 'accueil', 'lien')}</div></section></div>`);
    dit('Chaque chose que tu as apprise cette semaine est une arme. Respire, et lis bien.', '', 'pensif');
  };
  actions.bossgo = () => { if (!ouvert()) return A.accueil(); etatBoss(); A.fond('boss'); A.lance({ mode: 'boss', total: REGLE_BOSS.assaut, pool: A.melange(notions()), touches: 0 }); };
  const arene = (sess, coup) => { const b = etatBoss(), i = num(); return `<div class="arene ${coup ? 'coup' : ''}"><div class="heros">${A.avatar()}</div><div class="milieu"><b>${BOSS[i].nom.split(',')[0]}</b>${barre(b.pv)}<small>Question ${Math.min(sess.i + (coup === undefined ? 1 : 0), sess.total)} sur ${sess.total}</small></div><div class="vilain" style="--recul:${REGLE_BOSS.pv - b.pv}">${portrait(i)}</div></div>`; };
  function frappe(sess, juste, rapide) { // après une réponse ; rend ce que dit le boss
    const b = etatBoss(), x = BOSS[num()]; let t;
    if (juste && !rapide) { b.pv = Math.max(0, b.pv - 1); sess.touches++; t = b.pv ? x.touche[(REGLE_BOSS.pv - b.pv - 1) % x.touche.length] : 'Non… NON ! Pas ça !'; } else t = juste ? 'Trop rapide ! Tu n’as même pas lu. Ça ne me fait rien.' : ['Raté ! Mais tu vas lire l’explication, pas vrai ? Zut.', 'Ha ! Je tiens encore debout.', 'Manqué. Prends ton temps, ça m’arrange… moins.'][sess.i % 3];
    A.garde(); const a = $('.arene'); if (a) a.outerHTML = arene(sess, juste && !rapide ? 1 : 0); return `<b>${x.nom.split(',')[0]} :</b> « ${t} »`;
  }
  const fini = sess => etatBoss().pv <= 0 || sess.i >= sess.total;
  function fin(sess) {
    const b = etatBoss(), i = num(), x = BOSS[i], ko = b.pv <= 0; let cr = sess.pts, chap = '';
    if (ko) { const deja = mien('b' + i); cr += A.crocs(REGLE_BOSS.crocs * (deja ? 2 : 1)); gagne('b' + i); b.batt++; b.fini = A.lundi(); const n = chapitres() - 1; if (n >= 0 && !S().lu2?.[n]) chap = btn('Lire le nouveau chapitre', `chap:${n}`, 'gros'); }
    const T = annonce(); A.garde(); A.fond('boss');
    montre(`<div class="page"><section class="carte fin duel"><h1>${ko ? 'Boss battu !' : sess.touches ? 'Il recule !' : 'Il résiste encore'}</h1><div class="${ko ? 'ko' : ''}">${portrait(i)}</div>${ko ? `<blockquote>« ${x.fin} »</blockquote>` : barre(b.pv)}<p>${ko ? 'Sa statue est dans ta maison.' : `${pl(sess.touches, 'point')} de moins. Il lui en reste ${b.pv}. Il garde ses blessures jusqu’à dimanche soir.`}</p><p class="gain">${CROC}+${cr} Crocs</p>${T}${A.grade()}<div class="rang">${ko ? chap + btn('Mettre sa statue chez moi', `pose:b${i}`, chap ? 'doux' : 'gros') : btn('Encore un assaut', 'boss', 'gros')}${btn('Retour au camp', 'accueil', 'lien')}</div></section></div>`);
    if (ko) confettis(); dit(ko ? 'Toute ta semaine dans un seul combat. Magnifique.' : 'Tu peux souffler et revenir plus tard. Il ne récupère pas.', '', ko ? 'content' : 'malin');
  }

  /* ---------- Saison 2 : un chapitre par boss battu, après la saison 1 ---------- */
  const chapitres = () => A.saison1() ? Math.min(S().boss?.batt || 0, SAISON2.length) : 0, aLire = () => Array.from({ length: chapitres() }, (_, i) => i).filter(i => !S().lu2?.[i]).length;
  const liste = () => { const n = chapitres(); return `<section class="carte"><h2>Saison 2 : ${NOM_SAISON2}</h2><p>${A.saison1() ? 'Chaque boss battu ouvre un chapitre. À la fin, c’est toi qui décides de la suite.' : 'Elle commence quand la saison 1 est terminée. Chaque boss battu ouvrira un chapitre.'}</p><div class="eps">${SAISON2.map((e, i) => i < n ? `<button class="${S().lu2?.[i] ? 'doux' : 'neuf'}" data-a="chap:${i}"><b>${i + 1}. ${e.titre}</b>${S().lu2?.[i] ? 'Relire' : 'Nouveau'}</button>` : `<div><b>${i + 1}. ?</b>${i === n && A.saison1() ? 'Prochain boss' : 'À venir'}</div>`).join('')}</div></section>`; };
  actions.chap = i => {
    i = +i; const e = SAISON2[i]; if (!e || i >= chapitres()) return A.accueil(); A.fond(''); const k = S().choix?.[i], c = e.choix[k];
    montre(`<div class="page" style="max-width:960px"><section class="carte"><h1>Chapitre ${i + 1} : ${e.titre}</h1><div class="bd">${e.cases.map(caseBD).join('')}</div>
    ${c ? `<h2 class="decide">${c[0]}</h2><div class="bd">${c[1].map(caseBD).join('')}</div><p><b>${e.fin}</b></p><div class="rang">${btn('Retour au camp', 'accueil', 'gros')}${btn('Et si j’avais choisi l’autre ?', `choix:${i}:${1 - k}`, 'doux')}</div>` : `<h2 class="decide">Que fait l’équipe ?</h2><div class="rang">${e.choix.map(([t], j) => btn(t, `choix:${i}:${j}`, 'gros')).join('')}</div>`}</section></div>`);
    dit(c ? (i + 1 < SAISON2.length ? 'Le prochain boss garde la suite. Je compte sur toi.' : 'Quelle histoire ! Je relis tout depuis le début.') : 'À toi de décider. Il n’y a pas de mauvais choix.', '', c ? 'surpris' : 'pensif');
  };
  actions.choix = a => { const [i, j] = a.split(':').map(Number); if (!SAISON2[i]?.choix[j] || i >= chapitres()) return A.accueil(); S().choix = { ...S().choix, [i]: j }; S().lu2 = { ...S().lu2, [i]: 1 }; A.garde(); actions.chap(i); $('.decide')?.scrollIntoView({ block: 'start' }); };
  return { releve, annonce, bulle, salle, nbTroph, maxTroph, ouvert, weekend, appel, arene, frappe, fini, fin, liste, aLire, etatBoss, notions, battus: () => S().boss?.batt || 0 };
}
