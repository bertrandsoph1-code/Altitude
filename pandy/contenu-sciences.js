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
    Q('On laisse reposer de l’eau boueuse. La terre tombe au fond. Comment s’appelle cette méthode ?', 'la décantation', ['la filtration', 'le tamisage', 'la dissolution'], 'Décanter, c’est attendre que les morceaux plus lourds se déposent.')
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
