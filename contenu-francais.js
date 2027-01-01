/* Français, parcours 6e. Même structure que les maths.
   Banques fixes : Q(question, bonne réponse, [mauvaises], explication) pour un choix,
   W(question, réponse à écrire, explication) pour une réponse écrite. Ajouter à la FIN des listes seulement. */
const Q = (q, r, a, e) => h => qcm(h, q, r, a, e);
const W = (q, r, e) => () => txt(q, r, e);
/* Toucher un mot : la phrase, puis l'indice du bon mot (0 = premier). */
const M = (q, phrase, i, e) => () => ({ type: 'mot', q, mots: phrase.split(' '), rep: phrase.split(' ')[i], i, exp: e });

/* ---------- Conjugaison : tableaux écrits à la main, terminaisons régulières ajoutées par le code ---------- */
const S6 = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
const V = {
  'être': { pr: 'suis es est sommes êtes sont', im: 'ét', fu: 'ser', ps: 'fus fus fut fûmes fûtes furent', pp: 'été', ip: 'sois soyons soyez' },
  'avoir': { pr: 'ai as a avons avez ont', im: 'av', fu: 'aur', ps: 'eus eus eut eûmes eûtes eurent', pp: 'eu', ip: 'aie ayons ayez' },
  'chanter': { pr: 'chante chantes chante chantons chantez chantent', im: 'chant', fu: 'chanter', ps: 'chantai chantas chanta chantâmes chantâtes chantèrent', pp: 'chanté', ip: 'chante chantons chantez' },
  'manger': { pr: 'mange manges mange mangeons mangez mangent', im: 'mange', im2: 'mang', fu: 'manger', ps: 'mangeai mangeas mangea mangeâmes mangeâtes mangèrent', pp: 'mangé', ip: 'mange mangeons mangez' },
  'lancer': { pr: 'lance lances lance lançons lancez lancent', im: 'lanç', im2: 'lanc', fu: 'lancer', ps: 'lançai lanças lança lançâmes lançâtes lancèrent', pp: 'lancé', ip: 'lance lançons lancez' },
  'finir': { pr: 'finis finis finit finissons finissez finissent', im: 'finiss', fu: 'finir', ps: 'finis finis finit finîmes finîtes finirent', pp: 'fini', ip: 'finis finissons finissez' },
  'faire': { pr: 'fais fais fait faisons faites font', im: 'fais', fu: 'fer', ps: 'fis fis fit fîmes fîtes firent', pp: 'fait', ip: 'fais faisons faites' },
  'aller': { pr: 'vais vas va allons allez vont', im: 'all', fu: 'ir', ps: 'allai allas alla allâmes allâtes allèrent', pp: 'allé', e: 1, ip: 'va allons allez' },
  'dire': { pr: 'dis dis dit disons dites disent', im: 'dis', fu: 'dir', ps: 'dis dis dit dîmes dîtes dirent', pp: 'dit', ip: 'dis disons dites' },
  'venir': { pr: 'viens viens vient venons venez viennent', im: 'ven', fu: 'viendr', ps: 'vins vins vint vînmes vîntes vinrent', pp: 'venu', e: 1, ip: 'viens venons venez' },
  'pouvoir': { pr: 'peux peux peut pouvons pouvez peuvent', im: 'pouv', fu: 'pourr', ps: 'pus pus put pûmes pûtes purent', pp: 'pu' },
  'voir': { pr: 'vois vois voit voyons voyez voient', im: 'voy', fu: 'verr', ps: 'vis vis vit vîmes vîtes virent', pp: 'vu', ip: 'vois voyons voyez' },
  'vouloir': { pr: 'veux veux veut voulons voulez veulent', im: 'voul', fu: 'voudr', ps: 'voulus voulus voulut voulûmes voulûtes voulurent', pp: 'voulu' },
  'prendre': { pr: 'prends prends prend prenons prenez prennent', im: 'pren', fu: 'prendr', ps: 'pris pris prit prîmes prîtes prirent', pp: 'pris', ip: 'prends prenons prenez' }
};
const FIN = { im: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'], fu: ['ai', 'as', 'a', 'ons', 'ez', 'ont'], co: ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'] };
function conj(v, t, p) { // forme simple
  const o = V[v];
  if (t === 'pr' || t === 'ps') return o[t].split(' ')[p];
  if (t === 'im') return ((p === 3 || p === 4) && o.im2 || o.im) + FIN.im[p];
  return o.fu + FIN[t][p];
}
function compose(v, t, p, fem) { // passé composé (pc) ou plus-que-parfait (pq)
  const o = V[v], aux = conj(o.e ? 'être' : 'avoir', t === 'pc' ? 'pr' : 'im', p);
  return aux + ' ' + o.pp + (o.e ? (fem ? 'e' : '') + (p > 2 ? 's' : '') : '');
}
const NOM = { pr: 'présent', im: 'imparfait', fu: 'futur', ps: 'passé simple', co: 'conditionnel présent', pc: 'passé composé', pq: 'plus-que-parfait' };
const ELI = f => /^[aeéêiou]/.test(f) ? 'j’' : 'je ';
function qConj(h, verbes, t, pers = [0, 1, 2, 3, 4, 5], aide = '') {
  const v = h.parmi(verbes), fem = h.n(0, 1); let p = h.parmi(pers);
  const comp = t === 'pc' || t === 'pq';
  if (comp && V[v].e) p = h.parmi([2, 5]); // avec être, seulement il, elle, ils, elles : l'accord est sans ambiguïté
  const f = comp ? compose(v, t, p, fem) : conj(v, t, p);
  const s = p === 2 ? (fem ? 'elle ' : 'il ') : p === 5 ? (fem ? 'elles ' : 'ils ') : p === 0 ? ELI(f) : S6[p] + ' ';
  return txt(`Conjugue ${t === 'im' ? "à l’" : "au "}<b>${NOM[t]}</b> : <span class="trou">${s}…</span> (${v})`, f, `On écrit « ${s}<b>${f}</b> ». ${aide}`, { avant: s });
}

const FRANCAIS = [
{ id: 'nature', titre: 'La nature des mots', indice: 'Demande-toi ce qu’on peut mettre à la place. Un nom accepte « un » ou « une » devant, un verbe se conjugue.',
  lecon: [
    ['La carte d’identité du mot', 'La <b>nature</b> d’un mot, c’est sa famille : nom, verbe, adjectif, déterminant, pronom, adverbe, préposition, conjonction. Tu la trouves dans le dictionnaire.', D.phrase([['Le', 'déterminant', 3], ['petit', 'adjectif', 2], ['renard', 'nom', 1], ['court', 'verbe', 4], ['vite', 'adverbe', 5]])],
    ['Ceux qui ne changent jamais', 'Adverbes (<i>vite, hier, très</i>), prépositions (<i>à, dans, par, pour, sur</i>…) et conjonctions de coordination (<i>mais, ou, et, donc, or, ni, car</i>) sont <b>invariables</b>.', ''],
    ['Attention aux jumeaux', 'Dans « <b>Le</b> chat », <i>le</i> accompagne un nom : c’est un déterminant. Dans « Je <b>le</b> vois », <i>le</i> remplace un nom : c’est un pronom.', D.phrase([['Je', 'pronom', 1], ['le', 'pronom', 1], ['vois', 'verbe', 4]])]
  ],
  autre: ['Pense à une équipe', 'Un joueur a une identité, qui ne change pas : c’est sa nature. Sur le terrain, il a un poste, qui peut changer : c’est sa fonction. « Renard » est toujours un nom, mais il peut être sujet, complément…', ''],
  q: { 1: [
    M('Touche le <b>verbe</b> conjugué.', 'Les enfants traversent la rivière.', 2, '« Traversent » change avec le temps : demain, ils traverseront.'),
    M('Touche l’<b>adjectif</b>.', 'Un énorme nuage cache le soleil.', 1, '« Énorme » précise le nom « nuage ».'),
    Q('Dans « Mon frère dort », quelle est la nature de « mon » ?', 'déterminant', ['pronom', 'adjectif', 'adverbe'], '« Mon » accompagne le nom « frère » : c’est un déterminant possessif.'),
    Q('Quel mot est un <b>nom</b> ?', 'courage', ['courageux', 'encourager', 'courageusement'], 'On peut dire « le courage », « un grand courage » : c’est un nom.')
  ], 2: [
    Q('Dans « Je <b>la</b> regarde », quelle est la nature de « la » ?', 'pronom personnel', ['déterminant', 'nom', 'adverbe'], '« La » remplace quelqu’un ou quelque chose, et se trouve devant un verbe : c’est un pronom.'),
    M('Touche l’<b>adverbe</b>.', 'Le guide marche lentement dans la neige.', 3, '« Lentement » précise comment il marche. Il est invariable.'),
    Q('Quelle liste contient seulement des <b>prépositions</b> ?', 'à, dans, sur, pour', ['et, ou, mais, car', 'je, tu, il, nous', 'très, hier, vite, bien'], '« À, dans, sur, pour » introduisent un complément : dans la maison, pour toi…'),
    Q('Dans « Il est tard, <b>mais</b> je lis », quelle est la nature de « mais » ?', 'conjonction de coordination', ['préposition', 'adverbe', 'pronom'], 'Mais, ou, et, donc, or, ni, car relient deux éléments.')
  ], 3: [
    Q('Dans quelle phrase « ferme » est-il un <b>adjectif</b> ?', 'Cette poire est encore ferme.', ['Je ferme la porte.', 'La ferme est au bout du chemin.', 'Il ferme les yeux.'], 'On peut remplacer par « dure » : c’est bien un adjectif.'),
    Q('Dans « Ce livre est <b>le mien</b> », quelle est la nature de « le mien » ?', 'pronom possessif', ['déterminant possessif', 'adjectif', 'nom'], '« Le mien » remplace « mon livre » : c’est un pronom.'),
    Q('Dans « Elle chante <b>fort</b> », quelle est la nature de « fort » ?', 'adverbe', ['adjectif', 'nom', 'préposition'], '« Fort » précise le verbe « chante » et reste invariable : elles chantent fort.'),
    M('Touche le <b>pronom</b> qui remplace un nom déjà cité.', 'Paul prend son sac et le pose.', 5, '« Le » remplace « son sac » : il pose le sac.')
  ] } },

{ id: 'sujet', titre: 'Le sujet et son verbe', indice: 'Pose la question « Qui est-ce qui… ? » ou « Qu’est-ce qui… ? » avant le verbe.',
  lecon: [
    ['Trouver le sujet', 'Le sujet répond à « <b>Qui est-ce qui</b> + verbe ? ». Tu peux aussi l’encadrer avec « C’est … qui ».', D.phrase([['Les oiseaux', 'sujet', 1], ['chantent', 'verbe', 4], ['ce matin', '', 0]])],
    ['Le chef du groupe', 'Dans « Le chien des voisins aboie », ce sont les voisins ou le chien qui aboie ? Le chien ! Le verbe s’accorde avec le <b>nom principal</b>, pas avec le nom le plus proche.', D.phrase([['Le chien', 'chef du groupe', 1], ['des voisins', 'complément', 3], ['aboie', 'verbe au singulier', 4]])],
    ['Le sujet caché derrière', 'Parfois le sujet est <b>après</b> le verbe : « Dans le ciel passent <b>des nuages</b> ». Le verbe s’accorde quand même avec lui.', D.phrase([['Dans le ciel', '', 0], ['passent', 'verbe', 4], ['des nuages', 'sujet', 1]])]
  ],
  autre: ['Pense à un remplacement', 'Remplace le sujet par « il » ou « ils ». Le chien des voisins → <b>il</b> aboie. Mon frère et moi → <b>nous</b> jouons. Si tu peux remplacer, tu sais conjuguer.', ''],
  q: { 1: [
    Q('Quel est le sujet dans « Chaque matin, ma sœur promène le chien » ?', 'ma sœur', ['chaque matin', 'le chien', 'promène'], 'Qui est-ce qui promène ? C’est « ma sœur » qui promène.'),
    Q('Complète : « Les élèves … la leçon. »', 'écoutent', ['écoute', 'écoutes', 'écoutons'], '« Les élèves » = ils. Le verbe prend -ent.'),
    Q('Complète : « Mon père et moi … la tente. »', 'montons', ['montent', 'monte', 'montez'], '« Mon père et moi » = nous, donc -ons.'),
    Q('Complète : « Tu … très bien. »', 'nages', ['nage', 'nagent', 'nagez'], 'Avec « tu », le verbe finit par -s (ou -x dans tu peux, tu veux).')
  ], 2: [
    Q('Complète : « Le chien des voisins … la nuit. »', 'aboie', ['aboient', 'aboies', 'aboyons'], 'C’est « le chien » qui aboie : singulier.'),
    Q('Quel est le sujet dans « Au fond du jardin poussent des fraises » ?', 'des fraises', ['au fond du jardin', 'du jardin', 'poussent'], 'Qu’est-ce qui pousse ? Des fraises. Le sujet est après le verbe.'),
    Q('Complète : « Sur la branche … deux mésanges. »', 'chantent', ['chante', 'chantes', 'chanter'], 'Ce sont « deux mésanges » qui chantent : pluriel.'),
    Q('Complète : « Toi et ton cousin … en avance. »', 'êtes', ['sont', 'sommes', 'es'], '« Toi et ton cousin » = vous.')
  ], 3: [
    Q('Complète : « Je les … tous les jours. »', 'vois', ['voient', 'voit', 'voyons'], 'Le sujet est « je ». « Les » est un complément placé devant le verbe : c’est un piège.'),
    Q('Complète : « Il nous … une histoire. »', 'raconte', ['racontons', 'racontent', 'racontes'], 'Le sujet est « il », pas « nous ».'),
    Q('Complète : « C’est moi qui … raison. »', 'ai', ['a', 'as', 'ont'], '« Qui » remplace « moi », donc 1re personne : j’ai raison, c’est moi qui ai raison.'),
    Q('Complète : « La boîte de crayons que tu cherches … sur l’étagère. »', 'est', ['sont', 'es', 'êtes'], 'C’est « la boîte » qui est sur l’étagère.')
  ] } },

{ id: 'complements', titre: 'Compléments et attribut', indice: 'Essaie de supprimer ou de déplacer le groupe. Si c’est possible, c’est un complément circonstanciel.',
  lecon: [
    ['COD et COI', 'Le <b>COD</b> complète le verbe sans préposition : elle mange <i>une pomme</i>. Le <b>COI</b> le complète avec à ou de : elle parle <i>à son ami</i>.', D.phrase([['Elle', 'sujet', 1], ['mange', 'verbe', 4], ['une pomme', 'COD', 2]])],
    ['Le complément circonstanciel', 'Il dit <b>où, quand, comment, pourquoi</b>. On peut souvent le déplacer ou le supprimer : « <i>Ce soir</i>, elle mange une pomme. »', D.phrase([['Ce soir', 'CC de temps', 5], ['elle', 'sujet', 1], ['mange', 'verbe', 4], ['dans la cuisine', 'CC de lieu', 5]])],
    ['L’attribut du sujet', 'Après <b>être, paraître, sembler, devenir, rester</b>, le mot donne une qualité au sujet. Il s’accorde avec lui : « Les filles sont <i>contentes</i>. »', D.phrase([['Les filles', 'sujet', 1], ['sont', 'verbe d’état', 4], ['contentes', 'attribut', 3]])]
  ],
  autre: ['Le signe égal', 'Attribut : « Hugo est médecin » veut dire Hugo = médecin. COD : « Hugo appelle un médecin » veut dire Hugo ≠ médecin. Si tu peux mettre =, c’est un attribut.', ''],
  q: { 1: [
    Q('Dans « Le jardinier arrose <b>les fleurs</b> », quelle est la fonction du groupe en gras ?', 'COD', ['sujet', 'complément circonstanciel', 'attribut du sujet'], 'Il arrose quoi ? Les fleurs. Pas de préposition : c’est un COD.'),
    Q('Dans « <b>Hier</b>, il a plu », que précise le mot en gras ?', 'le temps (quand)', ['le lieu (où)', 'la cause (pourquoi)', 'la manière (comment)'], '« Hier » répond à « quand ? ».'),
    Q('Dans « Le chat dort <b>sur le canapé</b> », que précise le groupe en gras ?', 'le lieu (où)', ['le temps (quand)', 'la cause (pourquoi)', 'la manière (comment)'], '« Sur le canapé » répond à « où ? ».'),
    Q('Quel groupe peut-on <b>déplacer</b> dans « Mes cousins arrivent demain matin » ?', 'demain matin', ['Mes cousins', 'arrivent', 'cousins'], '« Demain matin, mes cousins arrivent » : c’est un complément circonstanciel de temps.')
  ], 2: [
    Q('Dans « Elle téléphone <b>à sa grand-mère</b> », quelle est la fonction du groupe en gras ?', 'COI', ['COD', 'CC de lieu', 'attribut du sujet'], 'Elle téléphone à qui ? Le groupe est introduit par « à » : COI.'),
    Q('Dans « Ce gâteau semble <b>délicieux</b> », quelle est la fonction du mot en gras ?', 'attribut du sujet', ['COD', 'épithète', 'COI'], '« Sembler » est un verbe d’état : délicieux décrit le gâteau.'),
    Q('Dans « Il tremble <b>de froid</b> », que précise le groupe en gras ?', 'la cause', ['le lieu', 'le temps', 'le COD'], 'Pourquoi tremble-t-il ? À cause du froid.'),
    Q('Dans « Nous avons besoin <b>de ton aide</b> », quel mot introduit le complément ?', 'de', ['avons', 'ton', 'besoin'], 'Le complément est construit avec la préposition « de ».')
  ], 3: [
    Q('Dans « Je <b>lui</b> écris une lettre », quelle est la fonction de « lui » ?', 'COI', ['COD', 'sujet', 'attribut du sujet'], 'J’écris à qui ? À lui. Le COD est « une lettre ».'),
    Q('Dans « Mon oncle est devenu <b>pilote</b> », quelle est la fonction de « pilote » ?', 'attribut du sujet', ['COD', 'COI', 'CC de manière'], 'Mon oncle = pilote, et « devenir » est un verbe d’état.'),
    Q('Dans quelle phrase le groupe « la nuit » est-il <b>COD</b> ?', 'J’aime la nuit.', ['La nuit, je dors.', 'Il travaille la nuit.', 'La nuit tombe.'], 'J’aime quoi ? La nuit. Ailleurs, il indique quand, ou il est sujet.'),
    Q('Dans « Le vélo <b>de mon frère</b> est rouge », quelle est la fonction du groupe en gras ?', 'complément du nom', ['COI', 'CC de lieu', 'épithète'], 'Il complète le nom « vélo », et non un verbe.')
  ] } },

{ id: 'present', titre: 'Le présent', indice: 'Trouve d’abord le groupe du verbe. 1er groupe : e, es, e, ons, ez, ent.',
  lecon: [
    ['Le 1er groupe', 'Verbes en -er (sauf aller) : je chant<b>e</b>, tu chant<b>es</b>, il chant<b>e</b>, nous chant<b>ons</b>, vous chant<b>ez</b>, ils chant<b>ent</b>.', ''],
    ['Le 2e groupe', 'Comme finir : je fin<b>is</b>, tu fin<b>is</b>, il fin<b>it</b>, nous fin<b>issons</b>, vous fin<b>issez</b>, ils fin<b>issent</b>.', ''],
    ['Les rebelles', 'À savoir par cœur : vous <b>faites</b>, vous <b>dites</b>, vous <b>êtes</b>. Et aussi : je peu<b>x</b>, tu peu<b>x</b>, je veu<b>x</b>, tu veu<b>x</b>. Il pren<b>d</b>, sans t.', ''],
    ['Garder le son', 'Nous man<b>ge</b>ons, avec un e pour garder le son « j ». Nous lan<b>ç</b>ons, avec une cédille pour garder le son « s ».', '']
  ],
  autre: ['Le s de « tu »', 'Tu hésites entre « je chante » et « je chantes » ? Au 1er groupe, au singulier, seul « tu » prend un s. Retiens : <b>« tu » aime le s</b> (ou le x).', ''],
  q: { 1: [
    h => qConj(h, ['chanter', 'finir', 'être', 'avoir'], 'pr', undefined, 'Ces verbes servent de modèles.'),
    h => qConj(h, ['aller', 'faire', 'dire', 'venir'], 'pr', [0, 1, 2, 3, 5], 'Ce verbe irrégulier est à savoir par cœur.')
  ], 2: [
    h => qConj(h, ['pouvoir', 'vouloir', 'prendre', 'voir'], 'pr', undefined, 'Regarde le radical : il change entre « je » et « nous ».'),
    h => qConj(h, ['manger', 'lancer'], 'pr', undefined, 'Avec « nous », on garde le son : mangeons, lançons.')
  ], 3: [
    h => qConj(h, ['faire', 'dire', 'être'], 'pr', [4], 'Les trois rebelles : vous êtes, vous faites, vous dites.'),
    Q('Quelle phrase est bien écrite ?', 'Il prend son temps.', ['Il prends son temps.', 'Il prent son temps.', 'Il prendt son temps.'], 'Les verbes en -dre comme prendre gardent le d à la 3e personne, sans ajouter de t.'),
    Q('Quelle phrase est bien écrite ?', 'Tu peux venir.', ['Tu peut venir.', 'Tu peus venir.', 'Tu peu venir.'], 'Je peux, tu peux, il peut.')
  ] } },

{ id: 'imparfait', titre: 'Imparfait et futur', indice: 'Imparfait : ais, ais, ait, ions, iez, aient. Futur : ai, as, a, ons, ez, ont, après un r.',
  lecon: [
    ['L’imparfait', 'Prends « nous » au présent, enlève -ons, et ajoute ais, ais, ait, ions, iez, aient. Nous finiss-ons → je finiss<b>ais</b>. Une seule exception : être → j’<b>ét</b>ais.', D.temps([['Avant', 'je jouais', 1], ['Maintenant', 'je joue'], ['Plus tard', 'je jouerai']])],
    ['Le futur', 'On entend toujours un <b>r</b> avant la terminaison : je jouer<b>ai</b>, tu finir<b>as</b>, il prendr<b>a</b>.', D.temps([['Avant', 'je jouais'], ['Maintenant', 'je joue'], ['Plus tard', 'je jouerai', 1]])],
    ['Les futurs à retenir', 'être → je <b>ser</b>ai, avoir → j’<b>aur</b>ai, aller → j’<b>ir</b>ai, faire → je <b>fer</b>ai, voir → je <b>verr</b>ai, pouvoir → je <b>pourr</b>ai, venir → je <b>viendr</b>ai, vouloir → je <b>voudr</b>ai.', '']
  ],
  autre: ['Le futur, c’est avoir', 'Regarde les terminaisons du futur : ai, as, a, (av)ons, (av)ez, ont. C’est presque le verbe avoir au présent, collé à la fin !', ''],
  q: { 1: [
    h => qConj(h, ['chanter', 'finir', 'avoir', 'être'], 'im', undefined, 'Terminaisons de l’imparfait : ais, ais, ait, ions, iez, aient.'),
    h => qConj(h, ['chanter', 'finir', 'dire', 'prendre'], 'fu', undefined, 'Au futur, on entend un r puis ai, as, a, ons, ez, ont.')
  ], 2: [
    h => qConj(h, ['faire', 'aller', 'être', 'avoir', 'venir'], 'fu', undefined, 'Le radical du futur de ce verbe est à retenir.'),
    h => qConj(h, ['faire', 'dire', 'prendre', 'venir', 'aller'], 'im', undefined, 'Pars de « nous » au présent et enlève -ons.')
  ], 3: [
    h => qConj(h, ['voir', 'pouvoir', 'vouloir'], 'fu', undefined, 'Attention au radical : verr-, pourr-, voudr-.'),
    h => qConj(h, ['manger', 'lancer', 'voir'], 'im', undefined, 'Devant a, on écrit ge et ç. Avec voir : nous voyions, vous voyiez.')
  ] } },

{ id: 'passecompose', titre: 'Les temps composés', indice: 'Deux mots : être ou avoir, puis le participe passé. Avec être, accorde avec le sujet.',
  lecon: [
    ['Deux morceaux', 'Passé composé = <b>être ou avoir au présent + participe passé</b>. J’ai chanté. Elle est venue.', D.phrase([['Elle', 'sujet', 1], ['est', 'auxiliaire', 4], ['venue', 'participe passé', 2]])],
    ['L’accord', 'Avec <b>être</b>, le participe s’accorde avec le sujet : elles sont all<b>ées</b>. Avec <b>avoir</b>, il ne s’accorde jamais avec le sujet : elles ont chant<b>é</b>.', ''],
    ['Le plus-que-parfait', 'Même recette, mais l’auxiliaire est à l’<b>imparfait</b> : j’avais chanté, elle était venue. Il raconte ce qui s’est passé <b>encore avant</b>.', D.temps([['Encore avant', 'il avait plu', 1], ['Avant', 'la route glissait'], ['Maintenant', 'je raconte']])],
    ['Défi : le COD placé avant', 'Avec avoir, le participe s’accorde avec le COD seulement s’il est placé <b>avant</b> : j’ai cueilli des fleurs, mais les fleurs que j’ai cueilli<b>es</b>.', '']
  ],
  autre: ['L’histoire du facteur', 'Quand tu écris « j’ai cueilli… », tu ne sais pas encore quoi : tu n’accordes pas. Quand tu écris « les fleurs que j’ai cueillies », tu sais déjà que ce sont des fleurs : tu accordes.', ''],
  q: { 1: [
    h => qConj(h, ['chanter', 'finir', 'manger', 'faire'], 'pc', undefined, 'Auxiliaire avoir au présent + participe passé, sans accord avec le sujet.'),
    h => qConj(h, ['aller', 'venir'], 'pc', undefined, 'Avec être, le participe s’accorde avec le sujet.')
  ], 2: [
    h => qConj(h, ['être', 'avoir', 'prendre', 'voir', 'dire', 'pouvoir'], 'pc', undefined, 'Participes à retenir : été, eu, pris, vu, dit, pu, voulu.'),
    h => qConj(h, ['chanter', 'finir', 'aller', 'venir', 'voir', 'prendre'], 'pq', undefined, 'Au plus-que-parfait, l’auxiliaire est à l’imparfait.')
  ], 3: [
    Q('Complète : « Les photos que j’ai … sont belles. »', 'prises', ['pris', 'prise', 'prisent'], 'Le COD « que » remplace « les photos », placé avant : féminin pluriel.'),
    Q('Complète : « Elles ont … leurs affaires. »', 'rangé', ['rangées', 'rangés', 'ranger'], 'Auxiliaire avoir, et le COD est après : pas d’accord.'),
    Q('Complète : « Ma tante est … hier soir. »', 'arrivée', ['arrivé', 'arrivés', 'arriver'], 'Auxiliaire être : accord avec « ma tante », féminin singulier.'),
    Q('Quelle négation est bien écrite ?', 'Je n’ai pas mangé.', ['Je n’ai mangé pas.', 'J’ai ne pas mangé.', 'Je ne pas ai mangé.'], 'La négation encadre l’auxiliaire : n’ai pas.')
  ] } },

{ id: 'recit', titre: 'Passé simple et temps du récit', indice: 'Imparfait : le décor qui dure. Passé simple : l’action qui arrive tout à coup.',
  lecon: [
    ['Le temps des contes', 'Le passé simple s’utilise dans les récits : il entr<b>a</b>, ils entr<b>èrent</b>, il fin<b>it</b>, ils fin<b>irent</b>, il v<b>int</b>, ils v<b>inrent</b>.', ''],
    ['Le décor et l’action', '« La forêt <b>dormait</b>. Soudain, un cri <b>retentit</b>. » L’imparfait pose le décor. Le passé simple fait avancer l’histoire.', D.temps([['Décor', 'il dormait'], ['Soudain', 'un cri retentit', 1], ['Ensuite', 'il se leva', 1]])],
    ['Quatre familles', 'En a : il chanta. En i : il finit, il prit, il vit. En u : il fut, il eut, il put, il voulut. En in : il vint.', '']
  ],
  autre: ['Pense à un film', 'L’imparfait, c’est la caméra qui filme le paysage. Le passé simple, c’est le moment où quelqu’un entre dans l’image et fait quelque chose.', ''],
  q: { 1: [
    Q('Quelle phrase est au <b>passé simple</b> ?', 'Le roi entra dans la salle.', ['Le roi entrait dans la salle.', 'Le roi est entré dans la salle.', 'Le roi entrera dans la salle.'], '« Entra » : terminaison -a du passé simple.'),
    h => qConj(h, ['chanter', 'finir'], 'ps', [2, 5], '1er groupe : -a, -èrent. 2e groupe : -it, -irent.'),
    Q('Dans « Il neigeait depuis deux jours », à quel temps est le verbe ?', 'imparfait', ['passé simple', 'passé composé', 'futur'], 'La terminaison -ait et l’action qui dure : imparfait.')
  ], 2: [
    h => qConj(h, ['être', 'avoir', 'faire', 'voir', 'prendre', 'dire'], 'ps', [2, 5], 'Familles à retenir : fut, eut, fit, vit, prit, dit.'),
    Q('Complète : « Elle lisait tranquillement quand, soudain, la lumière … »', 's’éteignit', ['s’éteignait', 's’éteindra', 's’éteint'], '« Soudain » annonce une action brusque dans le récit : passé simple.'),
    Q('Complète : « Autrefois, les gens … à cheval. » (une habitude)', 'voyageaient', ['voyagèrent', 'voyageront', 'voyagent'], 'Une habitude du passé se raconte à l’imparfait.')
  ], 3: [
    h => qConj(h, ['venir', 'pouvoir', 'vouloir', 'aller'], 'ps', [2, 5], 'Il vint, ils vinrent. Il put, ils purent. Il alla, ils allèrent.'),
    h => qConj(h, ['manger', 'lancer'], 'ps', [2, 5], 'Devant a, on écrit ge et ç. Devant è, ce n’est plus nécessaire : ils mangèrent, ils lancèrent.'),
    Q('Quelle est la différence entre « il finit » au présent et au passé simple ?', 'Aucune : seul le reste du texte permet de savoir', ['Au passé simple, il y a un accent', 'Au présent, il n’y a pas de t', 'Au passé simple, on ajoute un s'], 'Les deux formes sont identiques. On regarde les autres verbes et les indices de temps.')
  ] } },

{ id: 'conditionnel', titre: 'Impératif et conditionnel', indice: 'Conditionnel = radical du futur + terminaisons de l’imparfait.',
  lecon: [
    ['L’impératif', 'Il donne un ordre ou un conseil. Pas de sujet, et trois personnes seulement : chante ! chantons ! chantez !', ''],
    ['Sans s', 'À l’impératif, les verbes en -er n’ont <b>pas de s</b> avec « tu » : mange ta soupe, va te coucher. Mais : finis, prends, fais.', ''],
    ['Le conditionnel', 'Ce qui arriverait à une condition, ou un souhait poli. Radical du futur + terminaisons de l’imparfait : je chanter<b>ais</b>, nous ser<b>ions</b>.', D.phrase([['Si j’avais des ailes,', 'imparfait', 3], ['je volerais', 'conditionnel', 2]])]
  ],
  autre: ['Les scies n’aiment pas les raies', 'Une astuce connue : <b>les « si » n’aiment pas les « -rais »</b>. On dit « si j’avais », jamais « si j’aurais ». Le -rais va dans l’autre partie de la phrase.', ''],
  q: { 1: [
    Q('Quelle phrase est à l’<b>impératif</b> ?', 'Ferme la porte.', ['Tu fermes la porte.', 'Il ferme la porte.', 'Fermer la porte.'], 'Un ordre, sans sujet : c’est l’impératif.'),
    Q('Complète cet ordre : « … tes dents ! »', 'Brosse', ['Brosses', 'Brosser', 'Brossé'], 'Impératif d’un verbe en -er avec « tu » : pas de s.'),
    Q('Complète cet ordre : « … attention, les enfants ! »', 'Faites', ['Faisez', 'Fais', 'Fait'], 'On s’adresse à plusieurs personnes. Vous faites → faites !')
  ], 2: [
    h => qConj(h, ['chanter', 'finir', 'être', 'avoir', 'aller'], 'co', undefined, 'Radical du futur + ais, ais, ait, ions, iez, aient.'),
    h => { const v = h.parmi(Object.keys(V).filter(x => V[x].ip)), p = h.n(0, 2); return txt(`Conjugue à l’<b>impératif</b> présent, avec « ${['tu', 'nous', 'vous'][p]} » (sans écrire le sujet) : (${v})`, V[v].ip.split(' ')[p], `À l’impératif : ${V[v].ip.split(' ').join(', ')}. Le sujet n’est pas écrit.`); }
  ], 3: [
    Q('Complète : « Si j’… le temps, je viendrais. »', 'avais', ['aurais', 'aurai', 'ai'], 'Après « si », imparfait, jamais le conditionnel.'),
    h => qConj(h, ['pouvoir', 'vouloir', 'voir', 'faire', 'venir'], 'co', undefined, 'Radicaux : pourr-, voudr-, verr-, fer-, viendr-.'),
    Q('« Demain, je <b>prendrai</b> le train. » Pourquoi écrit-on -ai et non -ais ?', 'C’est le futur : nous prendrons', ['C’est le conditionnel : nous prendrions', 'C’est l’imparfait : nous prenions', 'C’est le passé simple : nous prîmes'], 'Remplace « je » par « nous ». Si tu entends « prendrons », c’est le futur, donc -ai.')
  ] } },

{ id: 'accords', titre: 'Accords et pluriels', indice: 'Trouve le nom chef du groupe. Tout le groupe prend son genre et son nombre.',
  lecon: [
    ['La chaîne', 'Dans le groupe nominal, le déterminant et l’adjectif copient le nom : <b>les</b> petit<b>es</b> maison<b>s</b> bleu<b>es</b>.', D.phrase([['les', '', 0], ['petites', 'fém. plur.', 2], ['maisons', 'nom chef', 1], ['bleues', 'fém. plur.', 2]])],
    ['Pluriels en x', 'Un bateau → des bateau<b>x</b>, un jeu → des jeu<b>x</b>, un cheval → des chev<b>aux</b>. Sept noms en -ou prennent x : bijou, caillou, chou, genou, hibou, joujou, pou.', ''],
    ['Les exceptions', 'Des bal<b>s</b>, des carnaval<b>s</b>, des festival<b>s</b>. Des pneu<b>s</b>, des bleu<b>s</b>. Des trav<b>aux</b>, des vitr<b>aux</b>.', '']
  ],
  autre: ['Pense à des aimants', 'Le nom est un aimant. Il transmet son féminin et son pluriel à tous les mots qui l’accompagnent, même s’ils sont de l’autre côté.', ''],
  q: { 1: [
    Q('Quel groupe est bien écrit ?', 'des fleurs blanches', ['des fleurs blanche', 'des fleur blanches', 'des fleurs blancs'], '« Fleurs » est féminin pluriel : blanches.'),
    W('Écris au pluriel : un cheval → des …', 'chevaux', 'Les noms en -al font leur pluriel en -aux.'),
    W('Écris au pluriel : un bateau → des …', 'bateaux', 'Les noms en -eau prennent un x.'),
    Q('Complète : « une histoire … »', 'merveilleuse', ['merveilleux', 'merveilleuses', 'merveilleus'], 'Féminin singulier : merveilleux devient merveilleuse.')
  ], 2: [
    W('Écris au pluriel : un caillou → des …', 'cailloux', 'Bijou, caillou, chou, genou, hibou, joujou, pou prennent un x.'),
    W('Écris au pluriel : un festival → des …', 'festivals', 'Bal, carnaval, chacal, festival, récital, régal prennent un s.'),
    W('Écris au pluriel : un travail → des …', 'travaux', 'Travail, vitrail, corail, émail, bail, soupirail font leur pluriel en -aux.'),
    Q('Complète : « Un pull et une écharpe … »', 'verts', ['vertes', 'vert', 'verte'], 'Un masculin et un féminin ensemble : masculin pluriel.')
  ], 3: [
    Q('Quel groupe est bien écrit ?', 'des résultats nationaux', ['des résultats nationals', 'des résultats nationales', 'des résultats national'], 'National fait nationaux au masculin pluriel.'),
    W('Écris au pluriel : un pneu → des …', 'pneus', 'Pneu et bleu sont des exceptions : ils prennent un s.'),
    Q('Complète : « Les tasses de porcelaine … sont rangées. » (ce sont les tasses qui sont blanches)', 'blanches', ['blanche', 'blancs', 'blanc'], 'L’adjectif s’accorde avec « les tasses » : féminin pluriel.'),
    Q('Quel groupe est bien écrit ?', 'des chaussures orange', ['des chaussures oranges', 'des chaussures orangent', 'des chaussures orangées vif'], 'Un nom utilisé comme couleur (orange, marron) reste invariable.')
  ] } },

{ id: 'homophones', titre: 'Les homophones', indice: 'Remplace par l’autre forme : a → avait, est → était, son → mon, on → il, ces → ceux-là.',
  lecon: [
    ['Le test du remplacement', '<b>a</b> se remplace par « avait ». <b>à</b> ne se remplace pas. <i>Il a (avait) faim. Il va à Paris.</i>', ''],
    ['et, est / son, sont', '<b>est</b> → était. <b>et</b> → et puis. <b>sont</b> → étaient. <b>son</b> → mon.', ''],
    ['ces, ses, c’est, s’est', '<b>ses</b> = les siens. <b>ces</b> = ceux-là. <b>c’est</b> = cela est. <b>s’est</b> se trouve devant un participe : il s’est levé (je me suis levé).', ''],
    ['é ou er ?', 'Remplace par « vendre » ou « vendu ». Il va jou<b>er</b> (vendre). Il a jou<b>é</b> (vendu).', '']
  ],
  autre: ['Ton détecteur', 'N’essaie pas de te rappeler une règle : teste ! Change la phrase de temps. « Il a mangé à midi » → hier, « il <b>avait</b> mangé à midi ». Le premier a changé, c’est le verbe. Le second n’a pas bougé, c’est « à ».', ''],
  q: { 1: [
    Q('Complète : « Il … oublié son sac … l’école. »', 'a … à', ['à … a', 'a … a', 'à … à'], 'Il avait oublié : « a ». À l’école ne se remplace pas : « à ».'),
    Q('Complète : « Le ciel … bleu … clair. »', 'est … et', ['et … est', 'est … est', 'et … et'], 'Le ciel était bleu, et puis clair.'),
    Q('Complète : « Ils … partis avec … père. »', 'sont … son', ['son … sont', 'sont … sont', 'son … son'], 'Ils étaient partis : « sont ». Avec mon père : « son ».'),
    Q('Complète : « … m’… donné un livre. »', 'On … a', ['Ont … a', 'On … à', 'Ont … à'], 'Il m’avait donné un livre : « on » et « a ».')
  ], 2: [
    Q('Complète : « Regarde … nuages, là-bas ! »', 'ces', ['ses', 'c’est', 's’est'], 'Ces nuages-là : on les montre.'),
    Q('Complète : « Elle … trompée de route. »', 's’est', ['c’est', 'ses', 'ces'], 'Je me suis trompée → elle s’est trompée.'),
    Q('Complète : « Il faut … avant de … »', 'réfléchir … parler', ['réfléchi … parler', 'réfléchir … parlé', 'réfléchi … parlé'], 'Après « il faut » et après « de », le verbe est à l’infinitif (vendre).'),
    Q('Complète : « Je ne sais pas … tu vas. »', 'où', ['ou', 'où bien', 'houx'], '« Où » indique un lieu. « Ou » se remplace par « ou bien ».')
  ], 3: [
    Q('Complète : « … amis … arrivés. »', 'Leurs … sont', ['Leur … sont', 'Leurs … son', 'Leur … son'], 'Plusieurs amis : leurs. Ils étaient arrivés : sont.'),
    Q('Complète : « Je … ai dit la vérité. » (à eux)', 'leur', ['leurs', 'l’heure', 'leurres'], 'Devant un verbe, « leur » est un pronom (je lui ai dit) : jamais de s.'),
    Q('Complète : « … parle trop vite, … on ne comprend rien. »', 'Quand on … alors', ['Quant on … alors', 'Qu’en on … alors', 'Camp on … alors'], '« Quand » se remplace par « lorsque » : lorsqu’on parle.'),
    Q('Complète : « Cette idée, je … bien trouvée. »', 'l’ai', ['les', 'l’est', 'lait'], 'Je l’avais bien trouvée : « l’ai ».')
  ] } },

{ id: 'phrase', titre: 'Phrase simple, phrase complexe', indice: 'Compte les verbes conjugués : un verbe, c’est une proposition.',
  lecon: [
    ['Compter les verbes', 'Un seul verbe conjugué : phrase <b>simple</b>. Deux ou plus : phrase <b>complexe</b>. Chaque verbe conjugué est le cœur d’une <b>proposition</b>.', D.phrase([['Le vent souffle', 'proposition 1', 1], ['et', '', 0], ['la mer monte', 'proposition 2', 2]])],
    ['Trois façons de relier', '<b>Juxtaposition</b> : une virgule ou un point-virgule. <b>Coordination</b> : mais, ou, et, donc, or, ni, car. <b>Subordination</b> : que, parce que, quand, si, qui…', ''],
    ['Types et formes', 'Trois types : déclarative, interrogative, impérative. Chaque phrase peut aussi être négative ou exclamative.', '']
  ],
  autre: ['Pense à un train', 'Phrase simple : un seul wagon. Juxtaposition : deux wagons côte à côte. Coordination : deux wagons avec une attache. Subordination : un wagon qui ne peut pas rouler sans la locomotive (« parce qu’il pleut » tout seul ne veut rien dire).', ''],
  q: { 1: [
    Q('Combien y a-t-il de <b>verbes conjugués</b> dans « Il pleut et je reste à la maison » ?', '2', ['1', '3', '0'], '« Pleut » et « reste ».'),
    Q('Quel est le type de la phrase « As-tu fini ton livre ? »', 'interrogative', ['déclarative', 'impérative', 'négative'], 'Elle pose une question.'),
    Q('Mets à la forme négative : « Il mange encore. »', 'Il ne mange plus.', ['Il ne mange encore.', 'Il mange plus.', 'Il ne mange jamais encore.'], 'Le contraire de « encore » est « ne … plus ».'),
    Q('Quelle phrase est <b>simple</b> ?', 'Le train de 8 h arrive en gare.', ['Je pense que tu as raison.', 'Il court, il saute.', 'Elle rit car elle est contente.'], 'Un seul verbe conjugué : arrive.')
  ], 2: [
    Q('« Le chat dort, le chien veille. » Comment sont reliées les propositions ?', 'par juxtaposition', ['par coordination', 'par subordination', 'C’est une phrase simple'], 'Une simple virgule les sépare.'),
    Q('« Je reste, <b>car</b> il pleut. » Comment sont reliées les propositions ?', 'par coordination', ['par juxtaposition', 'par subordination', 'C’est une phrase simple'], '« Car » est une conjonction de coordination.'),
    Q('« Je reste <b>parce qu’</b>il pleut. » Comment sont reliées les propositions ?', 'par subordination', ['par juxtaposition', 'par coordination', 'C’est une phrase simple'], '« Parce que » est une conjonction de subordination.'),
    Q('Quelle phrase est <b>complexe</b> ?', 'Quand la cloche sonne, nous sortons.', ['Après le repas, nous sortons.', 'Nous sortons tous ensemble.', 'Nous allons sortir ce soir.'], 'Deux verbes conjugués : sonne et sortons. « Allons sortir » compte pour un seul.')
  ], 3: [
    Q('Combien y a-t-il de <b>propositions</b> dans « Il espère que tu viendras et que tu resteras » ?', '3', ['2', '1', '4'], 'Trois verbes conjugués : espère, viendras, resteras.'),
    Q('Dans « Le livre <b>que tu lis</b> est long », quelle est la proposition principale ?', 'Le livre est long', ['que tu lis', 'tu lis', 'Le livre que tu lis'], 'On enlève la subordonnée « que tu lis » : il reste « Le livre est long ».'),
    Q('Transforme « Il est malade. Il reste au lit. » en <b>une</b> phrase avec une subordonnée.', 'Il reste au lit parce qu’il est malade.', ['Il est malade, il reste au lit.', 'Il est malade donc il reste au lit.', 'Il est malade et reste au lit.'], '« Parce que » introduit une subordonnée. « Donc » et « et » sont des coordinations.'),
    Q('Quelle phrase est à la fois <b>interrogative et négative</b> ?', 'N’as-tu pas faim ?', ['As-tu faim ?', 'Tu n’as pas faim.', 'N’aie pas faim !'], 'Une question, avec « ne … pas ».')
  ] } },

{ id: 'mots', titre: 'Le sens et la famille des mots', indice: 'Découpe le mot : préfixe, radical, suffixe. Le radical donne l’idée principale.',
  lecon: [
    ['Un mot en morceaux', 'Im-batt-able : <b>préfixe</b> im- (contraire), <b>radical</b> batt- (battre), <b>suffixe</b> -able (qu’on peut). Donc : qu’on ne peut pas battre.', D.phrase([['im', 'préfixe', 5], ['batt', 'radical', 1], ['able', 'suffixe', 3]])],
    ['Synonymes et antonymes', '<b>Synonyme</b> : sens proche (content, joyeux). <b>Antonyme</b> : sens contraire (content, triste). Ils doivent avoir la même nature.', ''],
    ['Propre ou figuré', 'Sens <b>propre</b> : le sens concret (dévorer un os). Sens <b>figuré</b> : une image (dévorer un livre).', ''],
    ['Les racines', 'Beaucoup de mots viennent du grec ou du latin. <i>Géo</i> = terre, <i>graphie</i> = écriture, <i>hydro</i> = eau, <i>bio</i> = vie, <i>télé</i> = au loin.', '']
  ],
  autre: ['Pense à des briques', 'Avec la brique « port » (porter), tu construis : transporter, apporter, portable, exporter, porteur. Connaître 1 brique, c’est comprendre 10 mots.', ''],
  q: { 1: [
    Q('Quel mot est de la même famille que « terre » ?', 'enterrer', ['terrible', 'terminer', 'teinter'], 'Enterrer = mettre en terre. « Terrible » vient d’un autre mot, qui parle de peur.'),
    Q('Quel est le contraire de « prudent » ?', 'imprudent', ['prudemment', 'sage', 'prudence'], 'Le préfixe im- donne le contraire.'),
    Q('Quel est un synonyme de « réparer » ?', 'arranger', ['casser', 'réparation', 'acheter'], '« Arranger » a un sens proche, et c’est aussi un verbe.'),
    Q('Que veut dire le préfixe « re- » dans « relire » ?', 'de nouveau', ['le contraire', 'avant', 'trop'], 'Relire = lire de nouveau.')
  ], 2: [
    Q('Dans quelle phrase l’expression est-elle au sens <b>figuré</b> ?', 'Il a dévoré ce roman.', ['Le lion a dévoré sa proie.', 'Le chien a dévoré un os.', 'Il a mangé une pomme.'], 'On ne mange pas un roman : c’est une image.'),
    Q('Que veut dire « avoir le cœur sur la main » ?', 'être généreux', ['être malade', 'être amoureux', 'avoir peur'], 'C’est une expression figurée.'),
    Q('Quel mot <b>n’est pas</b> de la même famille que « lait » ?', 'laiton', ['laitier', 'laiterie', 'allaiter'], 'Le laiton est un métal jaune, sans rapport avec le lait. C’est un piège : les deux mots commencent pareil, mais le sens n’a rien à voir.'),
    Q('Quel mot appartient au registre <b>soutenu</b> ?', 'une demeure', ['une maison', 'une baraque', 'un logement'], 'Courant : maison, logement. Familier : baraque. Soutenu : demeure.')
  ], 3: [
    Q('« Hydro » veut dire eau. Qu’est-ce qu’un hydravion ?', 'un avion qui se pose sur l’eau', ['un avion sans pilote', 'un avion très rapide', 'un avion qui transporte des lettres'], 'Hydr- (eau) + avion.'),
    Q('« Bio » veut dire vie et « graphie » écriture. Qu’est-ce qu’une biographie ?', 'le récit de la vie de quelqu’un', ['l’étude des plantes', 'une belle écriture', 'une carte du monde'], 'Bio + graphie = écrire une vie.'),
    Q('Que signifie « invraisemblable » ?', 'difficile à croire', ['très ressemblant', 'invisible', 'certain'], 'In- (contraire) + vraisemblable (qui semble vrai).'),
    Q('Dans quelle phrase « lumière » est-il au sens <b>figuré</b> ?', 'L’enquête a fait la lumière sur cette affaire.', ['La lumière de la lampe m’éblouit.', 'Éteins la lumière.', 'La lumière traverse la vitre.'], 'Faire la lumière = expliquer, faire connaître la vérité.')
  ] } },

{ id: 'lecture', titre: 'Lire entre les lignes', indice: 'Cherche dans le texte les petits détails qui prouvent ta réponse.',
  lecon: [
    ['Ce que le texte ne dit pas', 'Un auteur ne dit pas tout. « Il claqua la porte sans dire au revoir. » Le mot « colère » n’est pas écrit, mais deux <b>indices</b> le montrent.', ''],
    ['La méthode du détective', '1. Je lis la question. 2. Je cherche les indices dans le texte. 3. Je les assemble. 4. Je vérifie que rien ne contredit ma réponse.', D.temps([['Indice 1', 'il claque la porte'], ['Indice 2', 'aucun au revoir'], ['Conclusion', 'il est en colère', 1]])],
    ['Qui est « il » ?', 'Pour comprendre, demande-toi toujours <b>qui</b> se cache derrière il, elle, le, la, lui, celui-ci. Remplace par le nom et relis.', '']
  ],
  autre: ['Comme au cinéma', 'Si un personnage regarde sa montre toutes les dix secondes, personne n’a besoin de te dire qu’il s’impatiente. Lire, c’est pareil : regarde ce que les personnages font.', ''],
  q: { 1: [
    Q('<q>Nadia referma son parapluie et secoua ses bottes sur le paillasson.</q> Quel temps fait-il dehors ?', 'Il pleut.', ['Il fait chaud et sec.', 'Il y a du brouillard.', 'On ne peut pas le deviner.'], 'Indices : le parapluie et les bottes à secouer.'),
    Q('<q>Le renard aperçut le lapin. Il s’aplatit dans l’herbe et n’osa plus respirer : il espérait que le chasseur ne le verrait pas.</q> Pour qui le chasseur est-il un danger, d’après le renard ?', 'pour le renard lui-même', ['pour le lapin', 'pour l’herbe', 'pour personne'], '« Il » espère que le chasseur ne « le » verra pas : il s’agit du renard.'),
    Q('<q>Samir souffla ses onze bougies, puis regarda le gros paquet posé sur la table.</q> Que fête-t-on ?', 'son anniversaire', ['le Nouvel An', 'la fin de l’école', 'un mariage'], 'Indices : les bougies et le paquet.'),
    Q('<q>La salle se tut. Le rideau rouge se leva lentement.</q> Où se passe la scène ?', 'dans un théâtre', ['dans une gare', 'dans une cuisine', 'dans une forêt'], 'Indices : la salle et le rideau rouge.')
  ], 2: [
    Q('<q>Quand la maîtresse prononça son nom, Karim sentit ses joues brûler. Il fixa ses chaussures et marmonna une réponse que personne n’entendit.</q> Que ressent Karim ?', 'Il est intimidé.', ['Il est en colère contre la maîtresse.', 'Il a de la fièvre.', 'Il est fier de lui.'], 'Indices : joues qui brûlent, regard baissé, voix inaudible.'),
    Q('<q>« Quel temps magnifique pour un pique-nique ! » soupira Jeanne en regardant la pluie tambouriner sur les vitres.</q> Que pense vraiment Jeanne ?', 'Que le temps est mauvais.', ['Que le temps est magnifique.', 'Qu’elle adore la pluie.', 'Qu’il faut partir tout de suite.'], 'Elle dit le contraire de ce qu’elle pense : c’est de l’ironie. « Soupira » est un indice.'),
    Q('<q>Le vieux phare n’éclairait plus depuis longtemps. Pourtant, ce soir-là, les pêcheurs virent une lueur trembler à son sommet.</q> Quel mot montre que c’est surprenant ?', 'Pourtant', ['longtemps', 'sommet', 'pêcheurs'], '« Pourtant » oppose ce qu’on attend (pas de lumière) à ce qui arrive.'),
    Q('<q>Elle relut la lettre trois fois, puis la serra contre elle et se mit à danser dans le couloir.</q> La lettre contenait probablement :', 'une bonne nouvelle', ['une facture', 'une punition', 'une page blanche'], 'Elle la serre contre elle et danse : elle est heureuse.')
  ], 3: [
    Q('<q>Le marchand jura que le tapis était neuf. Ulysse passa un doigt sur la trame usée, sourit, et reposa le tapis sans un mot.</q> Que peut-on en conclure ?', 'Ulysse a compris que le marchand mentait.', ['Ulysse va acheter le tapis.', 'Ulysse trouve le tapis trop cher.', 'Le marchand offre le tapis.'], 'La trame usée contredit « neuf », et Ulysse repose le tapis.'),
    Q('<q>Paul donna son goûter à Marc, parce qu’il n’avait rien mangé depuis le matin.</q> D’après le sens, qui n’avait rien mangé ?', 'Marc', ['Paul', 'Paul et Marc', 'un autre élève'], 'Paul avait un goûter à donner. La raison de ce don est que Marc avait faim.'),
    Q('<q>La montagne avalait les randonneurs un à un dans sa brume.</q> Quel procédé l’auteur utilise-t-il ?', 'Il fait agir la montagne comme un être vivant.', ['Il compare la montagne avec le mot « comme ».', 'Il donne une information scientifique.', 'Il raconte un accident.'], '« Avalait » est une action d’être vivant : c’est une personnification.'),
    Q('<q>Le chevalier, qui n’avait peur de rien, disait-il, monta prudemment sur une chaise en voyant la souris.</q> Quel est l’effet recherché ?', 'se moquer du chevalier', ['faire peur au lecteur', 'montrer son courage', 'décrire la souris'], 'Ses paroles et ses actes se contredisent. « Disait-il » montre que le narrateur n’y croit pas.')
  ] } }
];

/* Pour ajouter une matière ou un parcours (par exemple CM2), il suffit d'ajouter une entrée ici. */
const PARCOURS = [{ id: '6e', nom: 'Parcours 6e', matieres: [{ id: 'maths', nom: 'Maths', skills: MATHS }, { id: 'francais', nom: 'Français', skills: FRANCAIS }] }];
