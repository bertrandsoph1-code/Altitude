'use strict';
/* Une seule échelle : 10 prestiges, 4 étapes dans chacun. À chaque prestige, le personnage grandit.
   Les points sont recalculés à partir du travail enregistré : on ne peut ni les perdre, ni les gagner en répétant ce qu'on sait déjà. Pour chaque notion, seul le meilleur niveau atteint compte (e.pk).
   Un prestige demande des points ET des notions prouvées plusieurs jours après (première confirmation, puis rappels de plus en plus espacés : e.rn, e.rv).
   st.gr = { v : 2, p : prestige, max : points acquis, plus : points achetés en Crocs, en : { énigme: 1 }, enJ : jour de la dernière énigme, vus : étape déjà annoncée }. */
function GRADE(A) {
  const S = () => A.st(), R = REGLE_GRADES, N = R.seuils.length - 1, { btn, pl, montre, dit, actions, COCHE } = A, fr = n => n.toLocaleString('fr-FR');
  const G = () => { const s = S(); let g = s.gr = s.gr || { p: 0, max: 0 }; if (g.v !== 2) { g.annonce = !!(g.max || g.deb); Object.assign(g, { v: 2, anc: [g.p || 0, g.vu || 0], p: 0, vus: 0, plus: 0 }); } return g; }; // ancienne échelle : tout le travail compte, l'évolution physique part de zéro
  let preuves = 0;
  function total() { // points depuis le début, jamais en baisse
    const s = S(), g = G(), T = s.troph || {}; let n = 0, q = 0;
    for (const { cle: c } of A.toutes()) { const e = s.sk[c]; if (!e) continue; if (e.n > 0 && e.m > (e.pk || 0)) e.pk = Math.round(e.m); if (e.ok && !e.rv) e.rv = A.dans(R.revoir[0]); const sur = e.ok || T[c] > 1; q += (sur ? 1 : 0) + (e.rn || 0); n += (e.pk || 0) + (T[c] || A.acquis(c) ? R.maitrise : 0) + (sur ? R.confirme : 0) + (e.rn || 0) * R.revu; }
    n += (s.boss?.batt || 0) * R.boss + (s.jv || []).length * R.jour; preuves = q; g.maxq = Math.max(g.maxq || 0, q); return g.max = Math.max(g.max || 0, n);
  }
  function etat() {
    const t = total(), g = G(), pts = t + (g.plus || 0), bas = R.seuils[g.p], haut = R.seuils[g.p + 1]; if (!haut) return { p: g.p, pts, reste: 0, q: 0, part: 100, et: R.etapes };
    const part = Math.max(0, Math.min(1, (pts - bas) / (haut - bas))), reste = Math.max(0, haut - pts), q = Math.max(0, R.preuves[g.p + 1] - g.maxq); return { p: g.p, pts, haut, reste, q, part: part * 100, et: Math.min(R.etapes, Math.floor(part * R.etapes) + 1), pret: !reste && !q };
  }
  const pret = () => !!etat().pret, stade = () => Math.min(N, S().gr?.v === 2 ? S().gr.p : 0);
  const barre = e => `<span class="jauge crans" role="img" aria-label="${Math.round(e.part)} % vers le prestige suivant"><i style="width:${e.part}%"></i></span>`;
  const suite = e => e.p >= N ? 'Tout en haut !' : e.pret ? 'Ton perso peut grandir !' : [e.reste ? pl(e.reste, 'point') : '', e.q ? pl(e.q, 'notion à confirmer', 'notions à confirmer') : ''].filter(Boolean).map((x, i) => i ? x : 'Encore ' + x).join(' et ');
  const aVenir = () => A.toutes().map(({ cle: c }) => { const e = A.lis(c); return { c, j: e.ok ? e.rv : e.pret, ok: e.ok }; }).filter(x => x.j).sort((a, b) => a.j < b.j ? -1 : a.j > b.j ? 1 : 0), quand = j => j <= A.jour() ? 'dès aujourd’hui' : `à partir du ${new Date(j + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).replace(' 1 ', ' 1er ')}`;
  const court = e => { const x = aVenir()[0]; return e.reste || !e.q || e.p >= N ? suite(e) : `${pl(e.q, 'notion à confirmer', 'notions à confirmer')}${x ? x.j <= A.jour() ? ' : c’est possible aujourd’hui' : `, dès le ${+x.j.slice(8)}/${x.j.slice(5, 7)}` : ''}`; };
  const camp = () => { const e = etat(); return `<button class="grade ${e.pret ? 'pret' : ''}" data-a="${e.pret ? 'grandir' : 'grades'}" aria-label="Mon prestige">${INSIGNE(e.p)}<span class="g-nom"><b>Prestige ${e.p}</b><small>${GRADES[e.p][0]}</small></span>${barre(e)}<small class="g-reste">${court(e)}</small></button>`; };
  let avant = null; // points au dernier affichage, pour montrer le gain de chaque activité
  function ligne() {
    const t = total(), d = avant === null ? 0 : t - avant, e = etat(), g = G(), k = e.p * R.etapes + e.et, neuf = d > 0 && k > (g.vus || 0) && e.et > 1; avant = t; g.vus = Math.max(g.vus || 0, k); A.garde();
    return `<div class="gain-grade">${INSIGNE(e.p)}<span><b>${d > 0 ? `+${pl(d, 'point')} de prestige` : `Prestige ${e.p}`}</b>${barre(e)}<small>${neuf ? `Étape ${e.et} sur ${R.etapes} ! ` : ''}${d > 0 || e.pret ? suite(e) : 'Pas de point cette fois : tu savais déjà. Une notion nouvelle ou plus difficile en rapporte.'}</small></span></div>`;
  }
  function fete() { // rend vrai si une fenêtre s'ouvre
    const g = G(), e = etat(); if (avant === null) avant = g.max; g.deb = 1;
    if (g.annonce) { delete g.annonce; A.garde(); fenetre(`<p class="sur">Nouveau</p><div class="eclat">${INSIGNE(0)}</div><h1>Ton perso va grandir</h1><p>10 prestiges à gravir. À chacun, ton perso grandit et son armure arrive.</p><p><b>Tout ce que tu as réussi est gardé</b> : notions, étoiles, Crocs, objets, trophées et série. Tes ${fr(e.pts)} points comptent déjà pour la suite.</p><p>Encore mieux : les notions ont maintenant des étoiles.</p>`, 'C’est parti'); return true; }
    return arrive();
  }
  /* ---------- Personnages à débloquer : environ un par semaine de travail. st.col = { j : jours validés déjà utilisés, t : trophées au dernier déblocage } ---------- */
  const aLui = id => PERSOS[id][1] === 0 || (S().poss || []).includes('a:' + id), suivant = () => DEBLOQUE.ordre.find(i => !aLui(i)), nTroph = () => Object.values(S().troph || {}).reduce((a, b) => a + b, 0);
  const col = () => { const s = S(); return s.col = s.col || { j: 0, t: 0, n: 0 }; };
  function reste() { const c = col(), b = DEBLOQUE.jours[Math.min(c.n, DEBLOQUE.jours.length - 1)], j = Math.max(0, b - ((S().jv || []).length - c.j)); return { b, j, notion: nTroph() <= c.t }; }
  const etape = (id, court) => { const k = suivant(); if (id !== k) return court ? `Après ${PERSOS[DEBLOQUE.ordre.slice(0, DEBLOQUE.ordre.indexOf(id)).filter(i => !aLui(i)).pop()][0]}` : 'Il arrivera après les autres, une semaine de travail à la fois.'; const r = reste(); return court ? r.j ? `Encore ${pl(r.j, 'jour')}` : 'Une notion à maîtriser' : `Il te faut encore ${[r.j ? pl(r.j, 'jour validé', 'jours validés') : '', r.notion ? 'une notion maîtrisée ou confirmée' : ''].filter(Boolean).join(' et ')}. Si tu manques un jour, tu ne perds rien.`; };
  const attente = () => { const k = suivant(); return k ? `<p>Prochain personnage, <b>${PERSOS[k][0]}</b> : ${etape(k, 1).toLowerCase()}.</p>` : ''; };
  const silhouette = () => { const k = suivant(); if (!k) return ''; return `<button class="prochain" data-a="perso:persos" aria-label="Prochain personnage"><img src="${DOSSIER3D}3d/${k}${PERSOS[k][2] ? '-0' : ''}.webp" alt=""><span>${etape(k, 1)}</span></button>`; };
  function arrive() { const k = suivant(), r = k && reste(); if (!k || r.j || r.notion) return false; const s = S(), c = col(); c.j += r.b; c.t = nTroph(); c.n++; s.poss = [...s.poss || [], 'a:' + k]; A.garde();
    fenetre(`<p class="sur">Nouveau personnage</p><div class="eclat"><img src="${DOSSIER3D}3d/${k}${PERSOS[k][2] ? `-${s.ton || 0}` : ''}.webp" alt=""></div><h1>${PERSOS[k][0]}</h1><p>Tu l’as débloqué par ton travail. Il ne s’achète pas.</p>${suivant() ? `<p>Le prochain : <b>${PERSOS[suivant()][0]}</b>.</p>` : '<p><b>Tu les as tous !</b></p>'}<div class="rang">${btn(`Jouer avec ${PERSOS[k][0]}`, `prends:${k}`, 'doux')}</div>`, 'Continuer'); return true; }
  actions.prends = k => { if (!aLui(k)) return; S().av = k; A.garde(); document.querySelector('#fete')?.close(); actions.perso('persos'); };
  actions.carte = () => { const e = etat(), s = S(), n = Object.keys(PERSOS).filter(aLui).length; A.fond(''); montre(`<div class="page"><section class="carte-perso"><header><b>${PERSOS[s.av]?.[0] || ''}</b><span>Prestige ${e.p}</span></header><div class="cp-img">${A.avatar()}</div><div class="cp-bas">${INSIGNE(e.p)}<ul><li>${GRADES[e.p][0]}</li><li>${pl(Object.keys(s.troph || {}).length, 'trophée')}</li><li>${n} personnages sur ${Object.keys(PERSOS).length}</li><li>${pl(s.boss?.batt || 0, 'boss battu', 'boss battus')}</li><li>Record de série : ${pl(s.suite?.best || 0, 'jour')}</li></ul></div></section><div class="rang">${btn('Retour', 'perso:persos', 'gros')}</div></div>`); dit('Montre-la ! Tout ce qu’il y a dessus, tu l’as gagné en apprenant.', '', 'content'); };
  function fenetre(html, t, calme) { document.querySelector('#fete')?.remove(); const D = document.createElement('dialog'); D.id = 'fete'; D.innerHTML = `${html}<div class="rang"><button class="gros" data-a="feteok">${t}</button></div>`; document.body.append(D); D.addEventListener('close', () => D.remove()); D.showModal(); if (!calme) confettis(); }
  actions.feteok = () => { const c = document.querySelector('.camp'); document.querySelector('#fete')?.close(); if (c && !fete()) return; };
  const coche = (ok, t) => `<li class="${ok ? 'ok' : ''}">${ok ? COCHE : '<span class="vide-c"></span>'} ${t}</li>`;
  /* ---------- Finir un prestige avec des Crocs : seulement les points qui manquent dans la dernière étape, jamais les notions à prouver ---------- */
  const prix = e => e.p < N && e.reste && !e.q && e.et === R.etapes ? e.reste * R.prixPoint : 0;
  const finir = e => { const c = prix(e), cr = S().crocs; if (e.p >= N || e.pret) return ''; return `<section class="carte"><h2>Finir avec des Crocs</h2><p>${c ? `Il te manque ${pl(e.reste, 'point')}. Cela coûte <b>${fr(c)} Crocs</b>, et c’est cher exprès : en travaillant, c’est gratuit.` : `Possible seulement à la dernière étape, quand toutes les notions demandées sont confirmées. Chaque point manquant coûte ${R.prixPoint} Crocs.`}</p>${c ? cr >= c ? btn('Voir ce que ça change', 'finir', 'doux') : `<p>Tu as ${fr(cr)} Crocs. Il t’en manque ${fr(c - cr)}.</p>` : ''}</section>`; };
  actions.finir = ok => {
    const e = etat(), c = prix(e), s = S(); if (!c || s.crocs < c) return actions.grades(); const autre = Object.entries(LOOKS).filter(([, x]) => x[1] && x[1] <= c && (x[2] || 0) <= stade()).sort((a, b) => b[1][1] - a[1][1])[0];
    if (ok !== 'oui') return fenetre(`<h1>${ok ? 'Vraiment sûr ?' : 'Dépenser tes Crocs ?'}</h1><p class="gain">${CROC}−${fr(c)} Crocs</p><p>Il t’en restera <b>${fr(s.crocs - c)}</b>.</p>${ok ? '<p>Tu ne pourras pas revenir en arrière.</p>' : `<p>Une bonne journée de travail rapporte aussi des points, sans rien payer.</p>${autre ? `<p>Avec ces Crocs, tu pourrais avoir la tenue « ${autre[1][0]} ».</p>` : ''}`}<div class="rang">${btn(ok ? 'Oui, je paie' : 'Je veux quand même', ok ? 'finir:oui' : 'finir:sur', 'doux')}</div>`, 'Je garde mes Crocs', 1);
    document.querySelector('#fete')?.close(); s.crocs -= c; s.gr.plus = (s.gr.plus || 0) + e.reste; A.garde(); actions.grandir();
  };
  const CHANGE = ['', 'Il est plus grand et plus solide.', 'Les premières pièces de son armure arrivent.', 'Son armure se complète.', 'Ses épaules s’élargissent.', 'Il est à mi-chemin du sommet.', 'Son armure brille.', 'Il dépasse presque tout le monde.', 'Plus rien ne l’arrête.', 'Encore un pas.', 'Son masque est à ses couleurs. C’est un vrai super-héros.'];
  actions.grandir = async () => {
    if (!pret()) return actions.grades(); const g = G(), de = g.p, vers = de + 1, x = { ...A.pour3d(), stade: de }, t = Object.values(LOOKS).find(l => l[2] === vers); g.p = vers; A.garde(); // enregistré tout de suite : quitter pendant la transformation ne fait rien perdre
    document.querySelector('#fete')?.close(); if (!document.querySelector('.camp')) actions.grades();
    fenetre(`<p class="sur">Prestige ${vers}</p><div class="hote3d grandir"><img src="${A.image()}" alt=""></div><h1>${GRADES[vers][0]}</h1><p>${CHANGE[vers]} Tu as appris, puis tu as prouvé que tu n’oublies pas.</p>${t ? `<p>La tenue <b>${t[0]}</b> arrive dans la boutique.</p>` : ''}${vers === 1 ? '<p>Les <b>énigmes du sommet</b> sont ouvertes : une par jour, plus difficiles que tout le reste.</p>' : ''}`, 'Continuer');
    const h = document.querySelector('#fete .hote3d'); try { const P = await A.perso3d(); if (h.isConnected) { await P.vue(h, x); h.classList.add('pret'); await P.grandit(h, x, de, vers); confettis(); } } catch (z) { h.classList.add('fixe'); }
    await A.photo(); const moi = document.querySelector('.camp .moi'), barreCamp = document.querySelector('.camp .grade'); if (moi) moi.innerHTML = A.avatar(); if (barreCamp) barreCamp.outerHTML = camp(); if (h.classList.contains('fixe') && h.isConnected) h.querySelector('img').src = A.image();
  };
  /* Confirmer : ce que c'est, sur quelles notions et à partir de quand. */
  const confirmer = () => {
    const L = aVenir(), due = L.filter(x => x.j <= A.jour()).slice(0, 3), apres = L.filter(x => x.j > A.jour()).slice(0, 4), li = (x, b) => `<li><span><small>${A.matiere(x.c)}${x.ok ? ', encore une fois' : ''}</small><b>${A.titre(x.c)}</b>${b ? '' : `<small>${quand(x.j)}</small>`}</span>${b || ''}</li>`;
    return `<section class="carte"><h2>Confirmer une notion</h2><p><b>Ce n’est pas une mission.</b> Une mission, c’est ton travail du jour. Confirmer, c’est montrer que tu sais <b>encore</b> faire une notion réussie il y a au moins ${A.delai} jours. Tu réponds à 5 questions, et il en faut 4 justes.</p>${due.length ? `<h3>Aujourd’hui</h3><ul class="err-liste">${due.map(x => li(x, btn('Je la confirme', `conf:${x.c}`, 'doux'))).join('')}</ul>` : ''}${apres.length ? `<h3>Bientôt</h3><ul class="err-liste">${apres.map(x => li(x)).join('')}</ul><p>Impossible d’aller plus vite : il faut laisser passer les jours pour savoir si tu t’en souviens vraiment.</p>` : ''}${L.length ? '' : '<p><b>Aucune notion n’attend pour l’instant.</b> Fais tes missions : dès que tu réussis bien une notion, sa date s’affiche ici.</p>'}</section>`;
  };
  actions.grades = () => {
    const e = etat(), fin = e.p >= N, v = R.preuves[e.p + 1]; A.fond('');
    montre(`<div class="page"><section class="carte prestige"><h1>Prestige ${e.p}</h1><div class="g-grand">${INSIGNE(e.p)}<div><h2>${GRADES[e.p][0]}</h2>${barre(e)}<p>${fin ? 'Tu es tout en haut. Respect.' : `Étape ${e.et} sur ${R.etapes}. ${suite(e)}${e.pret ? '' : '.'}`}</p></div></div>
    ${fin ? '' : `<h2>Pour le prestige ${e.p + 1}</h2><ul class="g-regles">${coche(!e.reste, `${fr(Math.min(e.pts, e.haut))} points sur ${fr(e.haut)}`)}${coche(!e.q, `Notions confirmées : ${v - e.q} sur ${v}`)}</ul>${e.pret ? `<div class="rang">${btn('Faire grandir mon perso', 'grandir', 'gros')}</div>` : ''}`}</section>
    ${fin ? '' : confirmer()}
    <section class="carte"><h2>La route des 10 prestiges</h2><div class="g-route hauts">${GRADES.slice(1).map(([n], k) => { const i = k + 1; return `<div class="${i < e.p ? 'ok' : i === e.p ? 'ici' : 'futur'}"><img src="${DOSSIER3D}3d/stade-${i}.webp" alt="" loading="lazy"><b>${i}</b><small>${n}</small></div>`; }).join('')}</div><p>Ton perso grandit avec toi, sans rien acheter. Les Crocs servent aux tenues et aux accessoires.</p></section>
    <section class="carte"><h2>Comment monter</h2><ul class="g-regles"><li><b>Progresser sur une notion</b> : 1 point à chaque pas, jusqu’à 100.</li><li><b>Savoir la faire</b> : +${R.maitrise}.</li><li><b>La confirmer</b> plusieurs jours après : +${R.confirme}. Puis à chaque rappel, des semaines plus tard : +${R.revu}.</li><li><b>Battre le boss</b> du week-end : +${R.boss}.</li><li><b>Valider ta journée</b> : +${R.jour}.</li></ul><p>L’arcade, les clics au hasard et les exercices que tu sais déjà faire ne rapportent pas de points.</p></section>
    ${e.p ? `<section class="carte">${enigmes()}</section>` : ''}${finir(e)}
    <div class="rang">${btn('Retour au camp', 'accueil', 'gros')}</div></div>`);
    dit(e.pret ? 'Tu y es. Ton perso n’attend que toi.' : 'Chaque point vient de quelque chose que tu as appris. C’est pour ça qu’il vaut cher.', '', e.pret ? 'content' : 'malin');
  };
  /* ---------- Énigmes du sommet : une par jour, un seul essai ---------- */
  const faites = () => ENIGMES.filter((_, i) => S().gr.en?.[i]).length, prochaine = () => { const n = S().gr.enN || 0; for (let k = 0; k < ENIGMES.length; k++) { const i = (n + k) % ENIGMES.length; if (!S().gr.en?.[i]) return i; } return -1; };
  const enigmes = () => `<h2>Énigmes du sommet, ${faites()} sur ${ENIGMES.length}</h2><p>Elles vont plus loin que les exercices. Prends une feuille : tu as un seul essai par jour.</p>${prochaine() < 0 ? '<p><b>Toutes résolues. Respect.</b></p>' : S().gr.enJ === A.jour() ? '<p><b>La prochaine t’attend demain.</b></p>' : btn('Ouvrir l’énigme du jour', 'enigme', 'gros')}`;
  let ordre = [];
  actions.enigme = () => { const i = prochaine(); if (!S().gr.p || i < 0 || S().gr.enJ === A.jour()) return actions.grades(); const [m, q, b, f] = ENIGMES[i]; ordre = A.melange([b, ...f]); montre(`<div class="page"><section class="carte"><p class="sur">Énigme du sommet, ${m}</p><div class="enonce">${q}</div><div class="choix">${ordre.map((c, k) => `<button data-a="enigmerep:${k}">${c}</button>`).join('')}</div><div id="retour"></div><div class="rang" id="bas">${btn('Plus tard', 'grades', 'lien')}</div></section></div>`); dit('Pas de chrono. Lis deux fois, pose tes calculs, puis choisis.', '', 'pensif'); };
  actions.enigmerep = k => {
    const s = S(), i = prochaine(); if (i < 0 || s.gr.enJ === A.jour() || !ordre.length) return; const [, , b, , x] = ENIGMES[i], c = ordre[+k], ok = c === b; s.gr.enJ = A.jour(); if (ok) s.gr.en = { ...s.gr.en, [i]: 1 }; else s.gr.enN = i + 1; const cr = ok ? A.crocs(R.enigme) : 0; A.garde();
    document.querySelectorAll('.choix button').forEach((z, j) => { z.disabled = true; z.classList.add(ordre[j] === b ? 'bon' : j === +k ? 'faux' : '_'); });
    document.querySelector('#retour').innerHTML = `<div class="retour ${ok ? 'oui' : ''}" role="status"><h3>${ok ? `Résolue ! <small>+${cr} Crocs</small>` : 'Pas cette fois'}</h3><div>${x}</div></div>`; document.querySelector('#bas').innerHTML = btn('Continuer', 'grades', 'gros'); ordre = []; if (ok) confettis(); dit(ok ? 'Là, tu m’impressionnes.' : 'Lis bien l’explication : cette énigme reviendra.', '', ok ? 'content' : 'pensif');
  };
  return { attente, etape, silhouette, camp, ligne, fete, etat, pret, total, stade };
}
