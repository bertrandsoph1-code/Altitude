'use strict';
/* Sciences, CM1. Programme de cycle 3 au BO n° 24 du 11/06/2026, appliqué en CM1 à la rentrée 2026. */
const SCIENCES_CM1 = [
{ id: 'melanges', titre: 'Mélanger et séparer', indice: 'Vois-tu encore plusieurs parties ? Oui : hétérogène. Non : homogène.',
  lecon: [
    ['Deux sortes de mélanges', '<b>Homogène</b> : on ne distingue plus les parties, comme l’eau sucrée. <b>Hétérogène</b> : on voit encore plusieurs parties, comme l’eau et le sable, ou l’eau et l’huile.', ''],
    ['Le sucre n’a pas disparu', 'Quand le sucre se <b>dissout</b>, on ne le voit plus, mais il est toujours là : l’eau est sucrée, et la masse totale n’a pas changé.', ''],
    ['Trois façons de séparer', '<b>Tamiser</b> : un tamis retient les gros morceaux. <b>Décanter</b> : on attend que le lourd tombe au fond. <b>Filtrer</b> : un filtre retient les petits grains.', D.tableau([['tamiser', 'gravier et sable'], ['décanter', 'eau boueuse'], ['filtrer', 'eau et sable fin']])]
  ],
  autre: ['Pense à la cuisine', 'La passoire garde les pâtes et laisse partir l’eau : tu filtres. La vinaigrette se sépare si tu attends : l’huile remonte. Le sel dans la soupe, lui, ne se voit plus.', ''],
  q: { 1: [
    Q('Que se passe-t-il quand on remue du sucre dans l’eau ?', 'Il se dissout.', ['Il fond au soleil.', 'Il devient de l’eau.', 'Il flotte pour toujours.'], 'On ne le voit plus, mais l’eau est sucrée.'),
    Q('Quel outil sépare les pâtes de leur eau de cuisson ?', 'une passoire', ['une cuillère', 'un thermomètre', 'une balance'], 'Ses trous laissent passer l’eau, pas les pâtes.')
  ], 2: [
    Q('Quel mélange est <b>hétérogène</b> ?', 'de l’eau et de l’huile', ['de l’eau et du sel dissous', 'de l’eau et du sirop', 'de l’eau et du sucre dissous'], 'On voit deux couches : elles ne se mélangent pas.'),
    Q('Comment séparer du gravier et du sable sec ?', 'avec un tamis', ['avec un aimant', 'en ajoutant du sucre', 'en les chauffant'], 'Le sable passe par les trous, le gravier reste.'),
    h => { const a = h.n(2, 9) * 100, b = h.n(2, 9) * 5; return num(`On dissout <b>${b} g</b> de sucre dans <b>${a} g</b> d’eau. Combien pèse le mélange, en grammes ?`, a + b, `Le sucre est toujours là : ${a} + ${b} = ${a + b} g.`); },
    Q('On laisse reposer de l’eau boueuse. La terre tombe au fond. Comment s’appelle cette méthode ?', 'la décantation', ['la filtration', 'le tamisage', 'la dissolution'], 'Décanter, c’est attendre que les morceaux plus lourds se déposent.'),
    Q('On ajoute du sel dans un verre d’eau, encore et encore. À la fin, le sel reste au fond. Que dit-on de l’eau ?', 'Elle est saturée.', ['Elle est filtrée.', 'Elle est décantée.', 'Elle est pure.'], 'L’eau ne peut plus dissoudre de sel : elle est saturée.')
  ], 3: [
    Q('On filtre de l’eau <b>salée</b>. Que trouve-t-on sous le filtre ?', 'de l’eau salée', ['de l’eau pure', 'du sel sec', 'rien du tout'], 'Le sel dissous passe à travers le filtre avec l’eau.'),
    Q('Dans un seau : gravier, sable et eau. Dans quel ordre séparer ?', 'tamiser le gravier, puis filtrer le sable', ['filtrer, puis ajouter du sel', 'attendre, puis tout mélanger', 'faire geler, puis tamiser l’eau'], 'D’abord les gros morceaux, ensuite les petits.')
  ] } },
{ id: 'mesures', titre: 'Masses, distances et mouvements', indice: 'Une balance penche du côté le plus lourd. Mets tout dans la même unité avant de comparer.',
  lecon: [
    ['La balance', 'Une balance à plateaux compare deux <b>masses</b>. Elle penche du côté le plus lourd. En équilibre, les masses sont égales. On les mesure en grammes et en kilogrammes.', D.balance('1 kg', '1\u202f000 g')],
    ['La taille ne dit pas tout', 'Un gros ballon de plage pèse moins qu’une petite boule de pétanque. Pour savoir, il faut mesurer.', ''],
    ['Décrire un mouvement', 'On mesure la <b>distance</b> parcourue et la <b>durée</b>. Deux voitures font 10 m : celle qui met le moins de temps est la plus rapide.', '']
  ],
  autre: ['Pense à une balançoire', 'Sur une balançoire à bascule, le plus lourd descend. La balance à plateaux, c’est la même idée.', ''],
  q: { 1: [
    Q('Que mesure-t-on avec une balance ?', 'une masse', ['une durée', 'une longueur', 'une température'], 'En grammes ou en kilogrammes.'),
    Q('Une balance penche à gauche. Où est l’objet le plus lourd ?', 'à gauche', ['à droite', 'au milieu', 'on ne peut pas savoir'], 'Le plateau le plus chargé descend.')
  ], 2: [
    h => { const a = h.n(2, 7) * 100, b = h.n(1, 9) * 50; return num(`La balance est en équilibre. À gauche : une poire et une masse marquée de ${b} g. À droite : une masse marquée de ${a + b} g. Combien pèse la poire, en grammes ?`, a, `${a + b} − ${b} = ${a} g.`); },
    Q('Un robot parcourt 10 m en 5 secondes, un autre en 8 secondes. Lequel est le plus rapide ?', 'celui de 5 secondes', ['celui de 8 secondes', 'ils vont à la même vitesse', 'on ne peut pas savoir'], 'Même distance, moins de temps : il va plus vite.'),
    Q('Une boule de pâte pèse 200 g. On l’aplatit en galette. Combien pèse-t-elle ?', '200 g', ['moins de 200 g', 'plus de 200 g', '0 g'], 'Changer la forme ne change pas la masse.')
  ], 3: [
    h => { const v = h.n(2, 6), t = h.n(4, 9); return num(`Une tortue robot avance de ${v} cm chaque seconde. Quelle distance parcourt-elle en ${t} secondes, en cm ?`, v * t, `${v} × ${t} = ${v * t} cm.`); },
    Q('Qu’est-ce qui est le plus lourd : 1 kg de plumes ou 1 kg de fer ?', 'Ils ont la même masse.', ['le fer', 'les plumes', 'cela dépend du vent'], 'Un kilo est un kilo. Le tas de plumes prend seulement plus de place.')
  ] } },
{ id: 'ombres', titre: 'Les ombres et la Lune', indice: 'Dessine trois choses en ligne : la lumière, l’objet, l’ombre.',
  lecon: [
    ['Trois choses alignées', 'Il faut une <b>source de lumière</b>, un <b>objet opaque</b> et un <b>écran</b>. L’ombre est toujours du côté opposé à la lumière.', ''],
    ['Deux ombres', '<b>Ombre propre</b> : la partie de l’objet qui n’est pas éclairée. <b>Ombre portée</b> : l’ombre dessinée sur le sol ou sur le mur.', ''],
    ['Agrandir une ombre', 'Approche la lampe de l’objet : il cache plus de lumière, et l’ombre portée <b>grandit</b>. Éloigne la lampe : elle rétrécit.', ''],
    ['Les phases de la Lune', 'La Lune ne fabrique pas de lumière : le Soleil l’éclaire. En <b>29 jours et demi</b> environ : nouvelle lune, premier quartier, pleine lune, dernier quartier.', D.temps([['nouvelle lune', 'invisible'], ['premier quartier', 'une moitié'], ['pleine lune', 'tout le disque', 1], ['dernier quartier', 'l’autre moitié']])]
  ],
  autre: ['Fais l’expérience', 'Le soir, allume une lampe et mets ta main devant le mur. Avance ta main vers la lampe : l’ombre devient géante !', ''],
  q: { 1: [
    Q('Le Soleil est derrière toi. Où est ton ombre ?', 'devant toi', ['derrière toi', 'au-dessus de toi', 'tu n’en as pas'], 'L’ombre est du côté opposé à la lumière.'),
    Q('Quel objet ne fabrique pas sa lumière ?', 'la Lune', ['le Soleil', 'une lampe allumée', 'une bougie allumée'], 'La Lune est éclairée par le Soleil.')
  ], 2: [
    Q('On approche la lampe de l’objet. Que fait l’ombre sur le mur ?', 'Elle grandit.', ['Elle rétrécit.', 'Elle disparaît toujours.', 'Elle devient colorée.'], 'De près, l’objet cache plus de lumière.'),
    Q('Comment s’appelle l’ombre que l’arbre dessine sur le sol ?', 'l’ombre portée', ['l’ombre propre', 'la phase', 'le reflet'], 'L’ombre propre est sur l’arbre lui-même, du côté non éclairé.'),
    Q('Quelle phase vient après le premier quartier ?', 'la pleine lune', ['la nouvelle lune', 'le dernier quartier', 'l’éclipse'], 'Nouvelle lune, premier quartier, pleine lune, dernier quartier.')
  ], 3: [
    Q('À quel moment de la journée ton ombre est-elle la plus courte ?', 'au milieu de la journée', ['tôt le matin', 'au coucher du Soleil', 'elle ne change jamais'], 'Le Soleil est alors au plus haut dans le ciel.'),
    Q('Ce soir, c’est la pleine lune. Dans combien de temps environ la prochaine ?', 'un mois', ['une semaine', 'un jour', 'un an'], 'Un tour complet des phases dure environ 29 jours et demi.')
  ] } },
{ id: 'vivant', titre: 'Les êtres vivants', indice: 'Regarde ce que l’animal possède : des poils, des plumes, des pattes, un squelette. Pas ce qu’il sait faire.',
  lecon: [
    ['Classer par ce qu’ils ont', 'On range les êtres vivants selon leurs <b>caractères communs</b>. Poils et mamelles : mammifères. Plumes : oiseaux. 6 pattes : insectes. Plus on partage de caractères, plus on est proche.', ''],
    ['Deux façons de naître', '<b>Ovipare</b> : la femelle pond des œufs, comme la poule. <b>Vivipare</b> : le petit grandit dans le ventre de sa mère, comme le chat.', ''],
    ['Qui mange qui ?', 'Dans un <b>écosystème</b>, tout est lié. L’herbe nourrit la sauterelle, qui nourrit la grenouille, qui nourrit le héron. La flèche veut dire « est mangé par ».', D.phrase([['herbe', '→', 2], ['sauterelle', '→', 1], ['grenouille', '→', 4], ['héron', 'fin', 3]])]
  ],
  autre: ['Pense à une famille', 'Tes cousins te ressemblent parce que vous avez des ancêtres communs. Entre espèces, c’est pareil : le chat et le tigre ont beaucoup de caractères en commun.', ''],
  q: { 1: [
    Q('Combien de pattes a un insecte ?', '6', ['4', '8', '10'], 'L’araignée, avec 8 pattes, n’est pas un insecte.'),
    Q('Quel animal pond des œufs ?', 'la tortue', ['le chat', 'la vache', 'le dauphin'], 'La tortue est ovipare.')
  ], 2: [
    Q('La chauve-souris a des poils et allaite ses petits. C’est :', 'un mammifère', ['un oiseau', 'un insecte', 'un reptile'], 'Elle vole, mais elle n’a pas de plumes.'),
    Q('Que veut dire « vivipare » ?', 'Le petit se développe dans le ventre de sa mère.', ['La femelle pond des œufs.', 'L’animal vit longtemps.', 'L’animal mange de la viande.'], 'Comme le chien, la baleine ou l’être humain.'),
    Q('Herbe, lapin, renard : si tous les lapins disparaissent, que se passe-t-il d’abord ?', 'Le renard a moins à manger.', ['L’herbe disparaît.', 'Le renard mange de l’herbe.', 'Rien ne change.'], 'Dans un écosystème, chaque espèce dépend des autres.')
  ], 3: [
    Q('Qui est le plus proche parent du dauphin ?', 'la vache', ['le requin', 'le thon', 'le pingouin'], 'Dauphin et vache sont des mammifères : ils ont des poumons et allaitent. Le requin est un poisson.'),
    Q('Range une chaîne alimentaire.', 'algue, petit poisson, gros poisson, phoque', ['phoque, algue, gros poisson, petit poisson', 'petit poisson, algue, phoque, gros poisson', 'gros poisson, phoque, algue, petit poisson'], 'Elle commence presque toujours par un végétal.'),
    Q('Pourquoi un veau grandit-il ?', 'Il transforme sa nourriture en matière pour son corps.', ['Il se remplit d’air.', 'Il boit la lumière du Soleil.', 'Il dort debout.'], 'Les animaux fabriquent leur matière avec ce qu’ils mangent.')
  ] } },
{ id: 'cerveau', titre: 'Le cerveau et l’attention', indice: 'Le cerveau reçoit des messages, décide, puis envoie des ordres aux muscles.',
  lecon: [
    ['Le poste de commande', 'Le <b>cerveau</b> reçoit les messages des yeux, des oreilles, de la peau. Il les comprend, puis commande les muscles. Il sert aussi à parler, se souvenir et ressentir des émotions.', D.temps([['l’œil', 'voit le ballon'], ['le cerveau', 'décide'], ['les muscles', 'attrapent', 1]])],
    ['L’attention est une lampe', 'Ton attention éclaire une chose à la fois. Si la télévision est allumée, la lampe saute sans arrêt. Pour bien travailler : une seule tâche, un endroit calme.', ''],
    ['Retenir pour longtemps', 'Cache ta leçon et essaie de la retrouver <b>de tête</b>. Recommence demain, puis quelques jours plus tard. Et dors bien : le sommeil aide le cerveau à ranger les souvenirs.', '']
  ],
  autre: ['Pense à un chemin', 'La première fois, tu traverses des herbes hautes. À chaque passage, le chemin se trace. Réviser plusieurs jours, c’est tracer un chemin dans ton cerveau.', ''],
  q: { 1: [
    Q('Quel organe commande tes mouvements ?', 'le cerveau', ['l’estomac', 'le cœur', 'les poumons'], 'Il envoie des messages aux muscles par les nerfs.'),
    Q('Qu’est-ce qui protège ton cerveau ?', 'le crâne', ['les cheveux', 'les côtes', 'la peau du dos'], 'À vélo, on ajoute un casque !')
  ], 2: [
    Q('Tu attrapes un ballon. Dans quel ordre ?', 'L’œil voit, le cerveau décide, les muscles bougent.', ['Les muscles bougent, l’œil voit, le cerveau décide.', 'Le cerveau décide, les muscles bougent, l’œil voit.', 'L’œil voit, les muscles bougent, le cerveau dort.'], 'Tout cela prend moins d’une seconde.'),
    Q('Quelle est la meilleure façon de retenir une leçon ?', 'la réciter de tête plusieurs jours différents', ['la relire dix fois le même soir', 'dormir avec le cahier sous l’oreiller', 'la lire devant la télévision'], 'Chercher dans sa mémoire la rend plus solide.'),
    Q('Que fait ton cerveau pendant que tu dors ?', 'Il travaille encore, et range des souvenirs.', ['Il s’arrête.', 'Il rétrécit.', 'Il se remplit d’eau.'], 'Le sommeil aide à retenir.')
  ], 3: [
    Q('Tu réponds très vite et tu te trompes souvent. Quelle stratégie t’aide ?', 'Relire la question avant de valider.', ['Répondre encore plus vite.', 'Changer de chaise.', 'Fermer les yeux.'], 'Une pause de quelques secondes laisse au cerveau le temps de vérifier.'),
    Q('Peut-on faire deux exercices difficiles exactement en même temps ?', 'Non, l’attention saute de l’un à l’autre.', ['Oui, sans aucune erreur.', 'Oui, mais seulement le lundi.', 'Non, car on a une seule main.'], 'On perd du temps et on se trompe plus à chaque changement.')
  ] } },
{ id: 'objets', titre: 'Objets techniques et programmes', indice: 'À quoi sert l’objet ? Quel morceau fait quoi ? Pour un robot, suis les ordres un par un avec ton doigt.',
  lecon: [
    ['Un besoin, un objet', 'Un objet technique répond à un <b>besoin</b>. Chaque morceau a un rôle : sur un vélo, les freins servent à ralentir, la chaîne entraîne la roue arrière.', ''],
    ['Les objets changent', 'Le train à vapeur, puis le train électrique, puis le train à grande vitesse : le besoin reste le même, la technique change.', D.temps([['vapeur', '19e siècle'], ['électrique', '20e siècle'], ['grande vitesse', 'aujourd’hui', 1]])],
    ['Un programme', 'Un <b>programme</b> est une suite d’ordres, lus dans l’ordre. « Répéter 4 fois : avancer, tourner d’un quart de tour à droite » fait dessiner un carré au robot.', CARREAUX(3, 3)]
  ],
  autre: ['Pense à une recette', 'Une recette, c’est un programme pour cuisinier. Si tu inverses deux étapes, le gâteau est raté. Un robot suit les ordres exactement, sans deviner ce que tu voulais.', ''],
  q: { 1: [
    Q('Sur un vélo, à quoi servent les freins ?', 'à ralentir et à s’arrêter', ['à avancer', 'à tourner', 'à éclairer'], 'Chaque morceau a sa fonction.'),
    Q('Qu’est-ce qu’un programme ?', 'une suite d’ordres pour une machine', ['un écran', 'un fil électrique', 'une pile'], 'La machine suit les ordres un par un.')
  ], 2: [
    h => { const a = h.n(2, 5), b = h.n(2, 6); return num(`Programme : « Répéter ${a} fois : avancer de ${b} cases ». De combien de cases le robot avance-t-il en tout ?`, a * b, `${a} fois ${b} cases : ${a * b}.`); },
    Q('Le robot regarde vers le haut. Il tourne d’un quart de tour à droite. Où regarde-t-il ?', 'vers la droite', ['vers la gauche', 'vers le bas', 'vers le haut'], 'Un quart de tour à droite : haut devient droite.'),
    Q('Quel morceau du vélo entraîne la roue arrière ?', 'la chaîne', ['la selle', 'le guidon', 'la sonnette'], 'Les pédales tirent la chaîne, qui fait tourner la roue.')
  ], 3: [
    Q('« Répéter 4 fois : avancer de 3, tourner d’un quart de tour à droite. » Quelle figure le robot dessine-t-il ?', 'un carré', ['un triangle', 'un trait droit', 'un cercle'], '4 côtés égaux et 4 angles droits.'),
    Q('Le robot regarde vers le haut. Il tourne d’un quart de tour à droite, puis encore d’un quart de tour à droite. Où regarde-t-il ?', 'vers le bas', ['vers la droite', 'vers la gauche', 'vers le haut'], 'Deux quarts de tour font un demi-tour.'),
    Q('Deux programmes amènent le robot au même endroit. Le premier a 9 ordres, le second 3. Que peut-on dire ?', 'Les deux marchent, le second est plus court.', ['Le premier est faux.', 'Le second est faux.', 'Le robot va à deux endroits.'], 'Il existe souvent plusieurs solutions. « Répéter » raccourcit un programme.')
  ] } }
];

/* ---------- AJOUTS v4. Programme : annexe 2 du BO n° 24 du 11/06/2026, CM1. ---------- */
const THERMO = v => svg(150, 230, `<rect x="52" y="10" width="26" height="180" rx="13" class="vide"/><circle cx="65" cy="200" r="22" fill="#e0233f"/><rect x="59" y="${180 - v * 4}" width="12" height="${v * 4 + 12}" fill="#e0233f"/>` + [...Array(41).keys()].map(i => `<path d="M78 ${180 - i * 4}h${i % 10 ? i % 5 ? 7 : 12 : 18}" class="fin" stroke-width="${i % 5 ? 1 : 2}"/>${i % 10 ? '' : T(116, 186 - i * 4, i)}`).join(''), 'un thermomètre gradué en degrés');
const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi'];
SCIENCES_CM1.push(
{ id: 'meteo', titre: 'Mesurer la météo', indice: 'Température : thermomètre. Pluie : pluviomètre. Vent : anémomètre. Regarde l’unité.',
  lecon: [
    ['Trois instruments', 'Le <b>thermomètre</b> mesure la température, en degrés Celsius. Le <b>pluviomètre</b> mesure la pluie tombée, en millimètres. L’<b>anémomètre</b> mesure la vitesse du vent, en kilomètres par heure.', D.tableau([['thermomètre', 'température', '°C'], ['pluviomètre', 'pluie', 'mm'], ['anémomètre', 'vent', 'km/h']])],
    ['Lire un thermomètre', 'Repère les grands nombres : 10, 20, 30. Puis compte les petits traits. Ici : 20, puis 3 petits traits, donc <b>23 °C</b>.', THERMO(23)],
    ['Mesurer pour comparer', 'On mesure toujours <b>au même endroit et à la même heure</b>, à l’ombre pour la température. Sinon, on ne peut pas comparer deux jours.', ''],
    ['Le temps change', 'La température change dans la journée, d’un jour à l’autre et d’une <b>saison</b> à l’autre. On le voit bien sur une courbe.', COURBE([['janv.', 6], ['avril', 13], ['juil.', 23], ['oct.', 15]], 'température moyenne dans une ville, selon la saison')]
  ],
  autre: ['Fabrique ta station', 'Un pot droit gradué dehors : voilà un pluviomètre. Chaque jour, à la même heure, note la hauteur d’eau et vide-le. Au bout d’une semaine, tu as un vrai relevé de scientifique.', ''],
  q: { 1: [
    h => { const [a, r] = h.parmi([['la température', 'le thermomètre'], ['la pluie tombée', 'le pluviomètre'], ['la vitesse du vent', 'l’anémomètre']]); return qcm(h, `Quel instrument mesure <b>${a}</b> ?`, r, ['le thermomètre', 'le pluviomètre', 'l’anémomètre', 'la balance'].filter(x => x !== r), `${r[0].toUpperCase() + r.slice(1)} mesure ${a}.`); },
    Q('Dans quelle unité mesure-t-on la température ?', 'en degrés Celsius', ['en millimètres', 'en kilogrammes', 'en kilomètres par heure'], 'On écrit °C.')
  ], 2: [
    h => { const v = h.n(3, 38); return num('Quelle température indique ce thermomètre, en degrés ?', v, `Chaque petit trait vaut 1 degré. Le rouge monte jusqu’à ${v} degrés.`, { vis: THERMO(v) }); },
    h => { const t = h.melange([11, 14, 17, 21]), p = h.melange([0, 3, 8, 15]), k = h.n(0, 1), i = (k ? t : p).indexOf(k ? 21 : 15); return qcm(h, k ? 'Quel jour a-t-il fait le plus <b>chaud</b> ?' : 'Quel jour a-t-il <b>plu</b> le plus ?', JOURS[i], JOURS.filter((x, j) => j !== i), k ? `On cherche la plus grande température : 21 °C, ${JOURS[i]}.` : `On cherche la plus grande hauteur de pluie : 15 mm, ${JOURS[i]}.`, { vis: D.tableau([['', ...JOURS], ['température', ...t.map(x => x + ' °C')], ['pluie', ...p.map(x => x + ' mm')]]) }); },
    Q('Pourquoi relever la température chaque jour à la même heure ?', 'pour pouvoir comparer les jours entre eux', ['pour que le thermomètre se repose', 'pour qu’il fasse plus chaud', 'parce que le vent l’oblige'], 'Il fait souvent plus frais le matin que l’après-midi. On change une seule chose : le jour.')
  ], 3: [
    h => { const m = h.n(4, 12), a = m + h.n(6, 14); return num(`Le matin, il fait ${m} °C. L’après-midi, il fait ${a} °C. De combien de degrés la température a-t-elle <b>augmenté</b> ?`, a - m, `${a} − ${m} = ${a - m} degrés.`); },
    h => { const p = JOURS.map(() => h.n(1, 12)), s = p.reduce((a, b) => a + b, 0); return num('Combien de millimètres de pluie sont tombés <b>en tout</b> ?', s, `${p.join(' + ')} = ${s} mm.`, { vis: D.tableau([['jour', ...JOURS], ['pluie', ...p.map(x => x + ' mm')]]) }); },
    Q('Lina pose son thermomètre en plein soleil, contre un mur. Quel est le problème ?', 'Il indique plus que la température de l’air.', ['Il mesure la pluie.', 'Il ne peut plus jamais servir.', 'Il indique la vitesse du vent.'], 'Le soleil et le mur chauffent l’instrument. On le place à l’ombre, à l’air libre.'),
    Q('Une girouette et un anémomètre : quelle différence ?', 'La girouette donne la direction du vent, l’anémomètre sa vitesse.', ['Aucune, c’est le même objet.', 'La girouette mesure la pluie.', 'L’anémomètre donne l’heure.'], 'D’où vient le vent, et à quelle vitesse : deux mesures différentes.')
  ] } },
{ id: 'ecosysteme', titre: 'Les écosystèmes', indice: 'Cherche qui vit là, dans quel milieu, et qui a besoin de qui.',
  lecon: [
    ['Un lieu et ses habitants', 'Un <b>écosystème</b>, c’est un milieu (l’eau, le sol, la lumière, la température) avec tous les êtres vivants qui y habitent et les liens entre eux. Une mare ou une forêt sont des écosystèmes.', ''],
    ['Manger ou s’entraider', '<b>Prédation</b> : le renard mange le lapin. <b>Coopération</b> : l’abeille se nourrit du nectar et transporte le pollen de la fleur, les deux y gagnent.', D.tableau([['prédation', 'un seul y gagne'], ['coopération', 'les deux y gagnent']])],
    ['De quoi vit une plante ?', 'Une plante verte a besoin d’<b>eau</b>, de <b>lumière</b>, d’<b>air</b> et de <b>sels minéraux</b>. Pour le prouver, on compare deux plantes identiques en changeant <b>une seule chose</b>.', ''],
    ['Un équilibre fragile', 'Si on pêche trop de poissons, ils n’ont plus le temps de se reproduire : c’est la <b>surpêche</b>. Une <b>espèce invasive</b>, arrivée d’ailleurs, peut aussi prendre la place des autres.', '']
  ],
  autre: ['Pense à une toile d’araignée', 'Chaque être vivant est relié à plusieurs autres. Si tu coupes un fil, toute la toile bouge. C’est pour cela qu’on parle de <b>réseau</b> alimentaire, et pas seulement de chaîne.', D.phrase([['algues', '→', 2], ['têtards', '→', 1], ['libellules', '→', 4], ['grenouilles', 'fin', 3]])],
  q: { 1: [
    Q('Qu’est-ce qu’un écosystème ?', 'un milieu et les êtres vivants qui y habitent', ['un seul animal', 'une machine', 'une planète sans vie'], 'Une mare, avec son eau, ses plantes et ses animaux, en est un.'),
    Q('Le héron mange la grenouille. Qui est le <b>prédateur</b> ?', 'le héron', ['la grenouille', 'l’herbe', 'les deux'], 'Le prédateur chasse, la proie est mangée.')
  ], 2: [
    h => { const [q, r, e] = h.parmi([['L’abeille boit le nectar d’une fleur et transporte son pollen.', 'de la coopération', 'Les deux y gagnent.'], ['Le poisson-clown protège l’anémone, et l’anémone le protège.', 'de la coopération', 'Les deux y gagnent.'], ['La chouette attrape une souris.', 'de la prédation', 'La chouette mange la souris.'], ['L’araignée mange une mouche prise dans sa toile.', 'de la prédation', 'L’araignée mange la mouche.']]); return qcm(h, `${q} C’est :`, r, ['de la coopération', 'de la prédation', 'de la pollution'].filter(x => x !== r), e); },
    Q('Deux plantes identiques reçoivent la même eau. L’une est à la lumière, l’autre dans un placard. Que teste-t-on ?', 'le besoin de lumière', ['le besoin d’eau', 'le besoin d’engrais', 'la taille du pot'], 'Une seule chose change : la lumière.'),
    Q('Herbe, sauterelle, lézard, buse : pourquoi la flèche va-t-elle de l’herbe vers la sauterelle ?', 'Elle veut dire « est mangée par ».', ['Elle montre qui court le plus vite.', 'Elle montre qui est le plus grand.', 'Elle montre le nord.'], 'La flèche suit la nourriture : de celui qui est mangé vers celui qui mange.'),
    Q('Que se passe-t-il si on pêche les poissons plus vite qu’ils ne se reproduisent ?', 'Il y en a de moins en moins.', ['Il y en a de plus en plus.', 'Ils deviennent géants.', 'Rien ne change.'], 'C’est la surpêche. On peut limiter les prises et protéger des zones.')
  ], 3: [
    Q('On veut prouver qu’une plante a besoin d’<b>eau</b>. Quelle expérience est la bonne ?', 'deux plantes pareilles, même lumière : une arrosée, l’autre non', ['une seule plante bien arrosée', 'une plante arrosée à la lumière, une autre sèche dans le noir', 'deux plantes différentes, toutes les deux arrosées'], 'On ne change qu’une seule chose, et on garde une plante pour comparer.'),
    Q('Le frelon asiatique, arrivé en France par accident, attaque les abeilles. Comment appelle-t-on une telle espèce ?', 'une espèce invasive', ['une espèce disparue', 'une espèce domestique', 'une espèce végétale'], 'Elle vient d’ailleurs, se multiplie vite et abîme l’équilibre du milieu.'),
    Q('Dans une mare, presque toutes les grenouilles disparaissent. Que peut-on prévoir pour les insectes qu’elles mangeaient ?', 'Ils risquent de devenir plus nombreux.', ['Ils disparaissent aussitôt.', 'Ils se mettent à manger les hérons.', 'Ils deviennent des grenouilles.'], 'Moins de prédateurs, donc plus d’insectes survivent. Dans la nature, d’autres animaux peuvent aussi les manger : on prévoit, puis on observe.')
  ] } }
);
AJOUTE(SCIENCES_CM1, 'melanges', 3,
  Q('On ajoute du sel dans un verre d’eau. Au bout d’un moment, il reste au fond même si on remue. Pourquoi ?', 'L’eau est saturée : elle ne peut plus en dissoudre.', ['Le sel est devenu du sable.', 'L’eau a disparu.', 'On n’a pas mis assez de sel.'], 'Une quantité d’eau ne peut dissoudre qu’une certaine quantité de sel.'),
  Q('Trois groupes font la même expérience et trouvent presque le même résultat. Que peut-on dire ?', 'Le résultat est plus sûr.', ['Ils ont copié, c’est obligatoire.', 'L’expérience est ratée.', 'Il ne faut jamais recommencer.'], 'Recommencer et retrouver la même chose : c’est ainsi que les scientifiques vérifient.'));
AJOUTE(SCIENCES_CM1, 'ombres', 2,
  h => { const [o, r, e] = h.parmi([['Une vitre propre', 'transparente', 'On voit nettement à travers.'], ['Une feuille de papier calque', 'translucide', 'La lumière passe, mais on voit flou.'], ['Une porte en bois', 'opaque', 'La lumière ne passe pas.'], ['Une plaque de métal', 'opaque', 'La lumière ne passe pas.']]); return qcm(h, `${o}, c’est une matière :`, r, ['transparente', 'translucide', 'opaque'].filter(x => x !== r), e); });
AJOUTE(SCIENCES_CM1, 'ombres', 3,
  Q('Pour un théâtre d’ombres, il faut des personnages bien noirs et un écran qui laisse passer la lumière. Que choisis-tu ?', 'des personnages opaques, un écran translucide', ['des personnages transparents, un écran opaque', 'des personnages translucides, un écran opaque', 'tout en verre'], 'L’opaque arrête la lumière et fait l’ombre. Le translucide laisse voir l’ombre de l’autre côté.'));
AJOUTE(SCIENCES_CM1, 'vivant', 2,
  h => { const L = [['la mésange', 'Plumes : oui. C’est un oiseau.', 'un oiseau'], ['la fourmi', 'Plumes : non. Pattes : 6. C’est un insecte.', 'un insecte'], ['l’araignée', 'Plumes : non. Pattes : 8. C’est un arachnide.', 'un arachnide']], [n, e, r] = h.parmi(L); return qcm(h, `Suis la clé de détermination. Dans quel groupe ranges-tu <b>${n}</b> ?`, r, L.map(x => x[2]).filter(x => x !== r), e, { vis: D.tableau([['1. A-t-il des plumes ?', 'oui : un oiseau', 'non : question 2'], ['2. Combien de pattes ?', '6 : un insecte', '8 : un arachnide']]) }); });
AJOUTE(SCIENCES_CM1, 'vivant', 3,
  Q('Un labrador et un caniche peuvent avoir des petits, qui pourront eux aussi en avoir. Que peut-on dire ?', 'Ils sont de la même espèce.', ['Ce sont deux espèces différentes.', 'Ce sont deux frères.', 'L’un des deux est un loup.'], 'Même s’ils ne se ressemblent pas, ils appartiennent à la même espèce : le chien.'),
  Q('Chez beaucoup de poissons, la femelle pond dans l’eau, puis le mâle féconde les œufs. Où a lieu cette fécondation ?', 'dans l’eau, hors du corps de la femelle', ['dans le ventre de la femelle', 'dans un nid, sur un arbre', 'dans le ventre du mâle'], 'On dit qu’elle est externe. Chez la poule ou la vache, elle a lieu dans le corps de la femelle : elle est interne.'));
AJOUTE(SCIENCES_CM1, 'cerveau', 3,
  Q('Deux traits ont la même longueur, mais l’un te paraît plus long. Tu les mesures : ils sont égaux. Que s’est-il passé ?', 'Ton cerveau a interprété l’image : c’est une illusion.', ['Ta règle est fausse.', 'Le trait a grandi.', 'Tes yeux sont fermés.'], 'L’œil reçoit l’image, mais c’est le cerveau qui la comprend. Il peut se tromper : mesurer permet de vérifier.'));

/* Puberté : accord du parent le 01/01/2027. calme = jamais dans le boss, les courses, le test ni les conseils ; pas de BD ni de trophée ; seulement dans « La montagne ».
   Programme de CM1 : changements visibles et rythmes différents. Règles, fécondation et organes internes : CM2 et 6e, ne pas les ajouter. */
SCIENCES_CM1.push({ id: 'puberte', calme: true, intro: 'Une leçon calme, à ton rythme. Tu peux la lire seul, ou avec ton papa.', pied: 'Tu peux en parler avec ton papa pour en savoir plus.', titre: 'Le corps change : la puberté', indice: 'Chaque corps change à son rythme. Il n’y a pas de bon ou de mauvais moment.',
  lecon: [
    ['De l’enfance à l’âge adulte', 'La <b>puberté</b> est la période où le corps d’un enfant devient peu à peu un corps d’adulte. Elle arrive à tout le monde et elle dure plusieurs années.', D.temps([['enfance', 'le corps grandit régulièrement'], ['puberté', 'le corps grandit plus vite et change', 1], ['âge adulte', 'le corps a fini de grandir']])],
    ['On grandit plus vite', 'Pendant la puberté, la taille et la masse du corps augmentent <b>plus vite</b> qu’avant. Cette courbe montre les <b>centimètres gagnés chaque année</b> : cet enfant grandit surtout vers 13 ans. C’est un exemple : pour un autre, ce sera plus tôt ou plus tard.', COURBE([['9 ans', 5], ['10', 5], ['11', 6], ['12', 8], ['13', 10], ['14', 7], ['15', 3]], 'exemple inventé : centimètres gagnés chaque année, de 9 à 15 ans')],
    ['Ce qui change', 'Chez tous, des <b>poils</b> apparaissent sous les bras et sur le pubis, en bas du ventre. Chez les filles, les <b>seins</b> se développent, les <b>hanches</b> s’élargissent et la vulve se développe. Chez les garçons, le pénis et les testicules se développent. La vulve, le pénis et les testicules sont des <b>organes génitaux externes</b>.', D.tableau([['filles et garçons', 'taille, masse, poils'], ['filles', 'seins, hanches, vulve'], ['garçons', 'pénis, testicules']])],
    ['Chacun à son rythme', 'La puberté commence le plus souvent entre <b>8 et 14 ans</b> chez les filles, et entre <b>9 et 14 ans</b> chez les garçons. Deux amis du même âge peuvent donc être très différents. À l’intérieur de ces âges, commencer plus tôt ou plus tard que les autres est <b>normal</b>. En cas de doute, un médecin peut rassurer.', ''],
    ['Le respect', 'Le corps de chacun est différent, et il lui appartient. On ne se moque pas et on ne fait pas de remarques sur le corps des autres. Si quelque chose t’inquiète ou te gêne, parles-en à un adulte de confiance.<br><br><b>Tu peux en parler avec ton papa pour en savoir plus.</b>', '']
  ],
  autre: ['Pense à un jardin', 'Deux graines plantées le même jour ne sortent pas de terre au même moment. L’une n’est pas meilleure que l’autre : chacune pousse à son rythme. Pour le corps, c’est pareil.', ''],
  q: { 1: [
    Q('Qu’est-ce que la puberté ?', 'la période où le corps d’un enfant devient peu à peu un corps d’adulte', ['une maladie de l’enfance', 'un sport', 'le jour de ses 10 ans'], 'Elle arrive à tout le monde et dure plusieurs années.'),
    Q('À qui arrive la puberté ?', 'à tous, filles et garçons', ['seulement aux filles', 'seulement aux garçons', 'seulement aux grands sportifs'], 'Tous les corps changent pour devenir adultes.'),
    Q('La puberté est-elle une maladie ?', 'Non, c’est une étape normale de la vie.', ['Oui, il faut rester au lit.', 'Oui, elle est contagieuse.', 'Oui, mais seulement en hiver.'], 'C’est une étape de la croissance.')
  ], 2: [
    Q('Que se passe-t-il pour la taille pendant la puberté ?', 'Elle augmente plus vite qu’avant.', ['Elle diminue.', 'Elle ne change plus.', 'Elle change seulement la nuit.'], 'La puberté est une période de croissance rapide.'),
    Q('Quel changement concerne les filles <b>et</b> les garçons ?', 'Des poils apparaissent sous les bras et sur le pubis.', ['Les seins se développent.', 'Les cheveux changent de couleur.', 'Les pieds rétrécissent.'], 'La taille, la masse et les poils changent chez tous.'),
    Q('Quel changement se produit chez les filles à la puberté ?', 'Les seins se développent et les hanches s’élargissent.', ['Les testicules se développent.', 'Les yeux changent de couleur.', 'La taille diminue.'], 'Chacune a son propre rythme.'),
    Q('Quel changement se produit chez les garçons à la puberté ?', 'Le pénis et les testicules se développent.', ['Les hanches s’élargissent et les seins se développent.', 'La taille diminue.', 'Les poils disparaissent.'], 'Ce sont des organes génitaux externes.'),
    Q('Deux amis ont 11 ans. Le corps de l’un a commencé à changer, pas celui de l’autre. Que peut-on dire ?', 'C’est normal, chacun a son rythme.', ['Le second est malade.', 'Le premier ment sur son âge.', 'Ils doivent changer de classe.'], 'La puberté ne commence pas au même âge pour tout le monde.')
  ], 3: [
    h => { const k = h.n(1, 3), v = [5, 5, 6, 7, 4], A = [10, 11, 12, 13, 14]; v[k] = 10; return qcm(h, 'Cette courbe montre les centimètres gagnés chaque année par un enfant. À quel âge a-t-il grandi <b>le plus vite</b> ?', A[k] + ' ans', A.filter((x, i) => i !== k).map(x => x + ' ans'), `Le point le plus haut est à ${A[k]} ans : 10 cm en un an. Pour un autre enfant, la courbe serait différente.`, { vis: COURBE(A.map((a, i) => [a + ' ans', v[i]]), 'centimètres gagnés chaque année') }); },
    h => { const a = h.n(136, 142), g = h.n(7, 9); return num(`Un enfant mesure ${a} cm. Pendant la puberté, il grandit de ${g} cm en un an. Combien mesure-t-il <b>après</b>, en cm ?`, a + g, `${a} + ${g} = ${a + g} cm. Tous les enfants ne grandissent pas autant la même année.`); },
    Q('Un élève se moque du corps d’un camarade qui change. Quelle est la bonne réaction ?', 'Lui dire d’arrêter et en parler à un adulte.', ['Rire avec lui.', 'Prendre une photo.', 'Ne plus jamais parler au camarade.'], 'Le corps de chacun mérite le respect.'),
    Q('Tu te poses une question sur ton corps. Que peux-tu faire ?', 'en parler à un adulte de confiance', ['la garder toujours pour toi', 'croire tout ce qu’on dit dans la cour', 'demander à un inconnu sur Internet'], 'Tu peux en parler avec ton papa pour en savoir plus.')
  ] } });

/* ---------- AJOUT v12 : masse et volume. BO n° 24 du 11/06/2026 : balances et tare en CM1 ; mesure d'un volume par déplacement d'eau en CM2, donnée ici au niveau 3. ---------- */
const PROUVETTE = (v, plus = 0) => svg(190, 230, `<path d="M50 10V205H110V10M36 212H124" class="trait"/><rect x="52" y="${204 - v * 1.8}" width="56" height="${v * 1.8}" fill="#49b6e6"/>${plus ? '<path d="M66 202l6-16 18-4 12 12-6 8z" fill="#8a93b8" stroke="#120d24" stroke-width="3"/>' : ''}` + [...Array(21).keys()].map(i => `<path d="M110 ${204 - i * 9}h${i % 2 ? 8 : 16}" class="fin"/>${i % 4 ? '' : T(148, 210 - i * 9, i * 5)}`).join(''), 'une éprouvette graduée en millilitres');
const PENCHE = (g, d, cote) => { const a = cote * 16; return svg(360, 190, `<path d="M180 50V160M130 165H230" class="trait"/><path d="M50 ${50 - a}L310 ${50 + a}" class="trait"/>${[[50, 50 - a], [310, 50 + a]].map(([x, y]) => `<path d="M${x} ${y}l-34 50h68z" class="fin"/><path d="M${x - 40} ${y + 50}h80a40 22 0 0 1 -80 0z" class="plein"/>`).join('')}<circle cx="180" cy="50" r="8" class="plein"/>` + T(50, 36 - a, g, 'class="fort"') + T(310, 36 + a, d, 'class="fort"'), 'une balance qui penche'); };
SCIENCES_CM1.push(
{ id: 'volume', titre: 'Masse et volume', indice: 'La masse se lit sur une balance, en grammes. Le volume, c’est la place occupée, en litres ou en millilitres.',
  lecon: [
    ['Deux mesures différentes', 'La <b>masse</b> dit combien de matière il y a : on la mesure en grammes ou en kilogrammes. Le <b>volume</b> dit quelle <b>place</b> elle prend : pour un liquide, on le mesure en litres ou en millilitres.', D.tableau([['masse', 'balance', 'g, kg'], ['volume', 'récipient gradué', 'L, mL']])],
    ['Toutes sortes de balances', 'La balance à <b>plateaux</b> compare deux objets, ou un objet et des masses marquées. La balance <b>romaine</b> a un poids qui glisse sur une barre graduée. La balance <b>électronique</b> affiche un nombre.', PENCHE('pomme', 'noix', -1)],
    ['Enlever le récipient', 'Un bol vide pèse 300 g. Avec la farine, l’ensemble pèse 800 g. La farine pèse 800 − 300 = <b>500 g</b>. Le bouton <b>tare</b> d’une balance électronique fait ce calcul pour toi : il remet à zéro avec le bol vide.', ''],
    ['Lire un volume', 'Pose l’éprouvette bien à plat et mets tes yeux <b>à la hauteur</b> du liquide. Cherche ce que vaut une petite graduation. Ici, chaque trait vaut 5 mL : on lit <b>65 mL</b>.', PROUVETTE(65)],
    ['Même volume, masses différentes', 'Deux boîtes identiques, l’une pleine de sable, l’autre pleine de coton. Elles prennent la même place, mais le sable pèse bien plus. La taille ne suffit donc jamais pour connaître la masse.', PENCHE('sable', 'coton', -1)]
  ],
  autre: ['Pense à ton cartable et à un oreiller', 'L’oreiller prend beaucoup de place, mais tu le portes d’une main : grand volume, petite masse. Un dictionnaire prend moins de place et pèse plus : petit volume, grande masse.', ''],
  q: { 1: [
    Q('Que mesure-t-on en <b>litres</b> ?', 'un volume', ['une masse', 'une durée', 'une température'], 'La masse se mesure en grammes ou en kilogrammes.'),
    Q('Quel instrument choisis-tu pour mesurer 200 mL d’eau ?', 'un verre gradué', ['un thermomètre', 'une règle', 'un chronomètre'], 'Ses graduations donnent le volume du liquide.'),
    h => { const [a, b] = h.parmi([['pomme', 'plume'], ['livre', 'gomme'], ['orange', 'raisin'], ['chaussure', 'crayon']]), k = h.parmi([-1, 1]), [g, d] = k < 0 ? [a, b] : [b, a]; return qcm(h, 'Regarde la balance. Que peut-on dire ?', `Côté ${a} : c’est le plus lourd.`, [`Côté ${b} : c’est le plus lourd.`, 'Les deux côtés ont la même masse.'], 'Le plateau le plus lourd descend.', { vis: PENCHE(g, d, k) }); }
  ], 2: [
    h => { const v = h.n(3, 19) * 5; return num('Quel volume d’eau y a-t-il dans cette éprouvette, en <b>mL</b> ?', v, `De 0 à 20, il y a 4 intervalles : chaque trait vaut 5 mL. Le niveau est à ${v} mL.`, { vis: PROUVETTE(v) }); },
    h => { const v = h.n(3, 9) * 50, m = h.n(4, 16) * 50; return num(`Un saladier vide pèse <b>${v} g</b>. Rempli de riz, il pèse <b>${v + m} g</b>. Combien pèse le riz, en grammes ?`, m, `On enlève la masse du saladier : ${v + m} − ${v} = ${m} g.`); },
    Q('Tu poses un bol vide sur la balance électronique et tu appuies sur <b>tare</b>. Que fait la balance ?', 'Elle revient à 0 et ne comptera que ce que tu ajoutes.', ['Elle s’éteint.', 'Elle mesure le volume du bol.', 'Elle double la masse.'], 'La tare évite de faire la soustraction soi-même.'),
    h => { const L = h.melange([500, 200, 100, 50, 20, 10]).slice(0, 3).sort((a, b) => b - a), s = L[0] + L[1] + L[2]; return num(`La balance à plateaux est en équilibre. D’un côté, une trousse. De l’autre, des masses marquées : ${L.map(x => x + ' g').join(', ')}. Combien pèse la trousse, en grammes ?`, s, `En équilibre, les deux côtés ont la même masse : ${L.join(' + ')} = ${s} g.`, { vis: D.balance('trousse', '? g') }); }
  ], 3: [
    h => { const v = h.n(6, 10) * 5, p = h.n(2, 7) * 5; return num(`L’eau arrivait à <b>${v} mL</b>. On plonge un caillou : elle monte jusqu’au niveau du dessin. Quel est le volume du caillou, en mL ?`, p, `Le caillou prend la place de l’eau, qui monte : ${v + p} − ${v} = ${p} mL.`, { vis: PROUVETTE(v + p, 1) }); },
    Q('Tu verses 1 L de jus d’une bouteille haute dans un saladier large. Que devient le volume du jus ?', 'Il reste 1 L.', ['Il augmente, car le saladier est plus large.', 'Il diminue, car le niveau est plus bas.', 'On ne peut pas savoir.'], 'Le niveau change, la forme aussi. Mais on n’a rien ajouté ni enlevé.'),
    Q('Deux boîtes de même taille sont pleines : l’une de clous, l’autre de mousse. Que peut-on dire ?', 'même volume, masses différentes', ['même masse, même volume', 'même masse, volumes différents', 'rien du tout'], 'Elles prennent la même place, mais les clous pèsent bien plus.'),
    Q('Le stylo est plus lourd que la gomme. La gomme est plus lourde que le trombone. Que peut-on dire <b>sans refaire de pesée</b> ?', 'Le stylo est plus lourd que le trombone.', ['Le trombone est le plus lourd.', 'La gomme est la plus légère.', 'Le stylo et le trombone ont la même masse.'], 'Du plus lourd au plus léger : stylo, gomme, trombone.')
  ] } }
);
