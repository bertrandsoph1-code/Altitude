/* Histoire et géographie, 6e. Programme en vigueur en 2026-2027 (ancien programme de cycle 3, maintenu en 6e jusqu'à la rentrée 2027).
   Niveau 1 = bases de CM, 2 = attendu de 6e, 3 = 6e solide. Ne pas changer les id ni l'ordre des questions. */
const HISTOIRE_6E = [
{ id: 'origines', titre: 'Les débuts de l’humanité', indice: 'Range les étapes : premiers ancêtres, premiers outils, feu, Homo sapiens, grottes peintes.',
  lecon: [
    ['Une très longue histoire', 'Nos plus anciens ancêtres connus vivaient en <b>Afrique</b>, il y a environ 7 millions d’années. Les premiers humains, du genre <b>Homo</b>, apparaissent il y a près de 3 millions d’années. Notre espèce, <b>Homo sapiens</b>, a environ 300\u202f000 ans.', D.temps([['7 millions d’années', 'Toumaï'], ['près de 3 millions', 'premiers Homo'], ['300\u202f000 ans', 'Homo sapiens', 1]])],
    ['Le Paléolithique', 'C’est l’âge de la « pierre ancienne », la pierre taillée. Les humains sont des <b>chasseurs-cueilleurs nomades</b> : ils se déplacent pour trouver leur nourriture. Ils apprennent à maîtriser le feu et, plus tard, ils peignent dans des grottes.', ''],
    ['Des migrations', 'Depuis l’Afrique, les humains ont peuplé peu à peu toute la planète. L’Amérique est l’un des derniers continents atteints. Les <b>archéologues</b> le savent grâce aux <b>vestiges</b> : os, outils, traces de pas. In English : hunter-gatherer, settlement, archaeologist.', '']
  ],
  autre: ['Si tout tenait en une journée', 'Imagine que les 7 millions d’années durent 24 heures. Homo sapiens arrive vers 23 h. Les grottes peintes ? Dans les dernières minutes. L’écriture ? Dans la dernière minute et quelques secondes.', ''],
  q: { 1: [
    Q('Sur quel continent a-t-on trouvé les plus anciens ancêtres de l’humanité ?', 'en Afrique', ['en Europe', 'en Amérique', 'en Océanie'], 'Les fossiles les plus anciens, comme Toumaï et Lucy, viennent d’Afrique.'),
    Q('Comment les humains du Paléolithique trouvent-ils leur nourriture ?', 'par la chasse, la pêche et la cueillette', ['par l’agriculture', 'au marché', 'par l’élevage de vaches'], 'Ils sont chasseurs-cueilleurs. L’agriculture arrive bien plus tard.'),
    Q('Que veut dire « nomade » ?', 'qui se déplace, sans habitation fixe', ['qui vit dans une ville', 'qui cultive la terre', 'qui sait écrire'], 'Un nomade se déplace. Le contraire est sédentaire.'),
    Q('Qui fouille le sol pour étudier les vestiges du passé ?', 'l’archéologue', ['l’astronome', 'le géomètre', 'le botaniste'], 'L’archéologue étudie les traces laissées par les humains.')
  ], 2: [
    Q('Quel est le nom de notre espèce ?', 'Homo sapiens', ['Homo erectus', 'Homo habilis', 'Australopithèque'], 'Nous sommes tous des Homo sapiens.'),
    Q('Les plus anciens Homo sapiens connus ont environ :', '300\u202f000 ans', ['3\u202f000 ans', '7 millions d’années', '30 millions d’années'], 'On les a trouvés au Maroc, à Jebel Irhoud. Ils ont environ 300\u202f000 ans.'),
    Q('Que signifie « Paléolithique » ?', 'âge de la pierre ancienne', ['âge du métal', 'âge de la nouvelle pierre', 'âge des villes'], 'En grec, palaios veut dire ancien et lithos veut dire pierre.'),
    Q('Quel est l’effet de la maîtrise du feu ?', 'On peut se chauffer, s’éclairer et cuire les aliments.', ['On peut construire des villes.', 'On invente l’écriture.', 'On devient agriculteur.'], 'Le feu chauffe, éclaire, cuit et éloigne les animaux.'),
    Q('Comment dit-on « chasseur-cueilleur » en anglais ?', 'hunter-gatherer', ['farmer', 'settler', 'craftsman'], 'To hunt : chasser. To gather : cueillir, ramasser.')
  ], 3: [
    Q('Un archéologue trouve des foyers, des os de rennes et des tentes, mais ni champs ni greniers. Que peut-il penser ?', 'C’était un campement de chasseurs nomades.', ['C’était une ville.', 'C’était un village d’agriculteurs.', 'C’était un temple.'], 'Ni champs ni réserves de grains : rien ne montre l’agriculture. Les tentes vont avec des déplacements.'),
    Q('Pourquoi ne connaît-on la Préhistoire que par les vestiges ?', 'Parce que l’écriture n’existait pas encore.', ['Parce que les livres ont brûlé.', 'Parce que personne ne savait parler.', 'Parce que c’est trop loin de la France.'], 'Sans textes, il reste les objets, les os, les peintures et les traces.'),
    Q('Néandertal et Homo sapiens…', 'ont vécu en même temps et se sont parfois mélangés.', ['ne se sont jamais croisés.', 'sont la même espèce que Lucy.', 'ont vécu avec les dinosaures.'], 'L’étude de l’ADN a montré qu’ils ont eu des enfants ensemble.'),
    h => { const a = h.parmi([3, 7]); return num(`Combien d’années y a-t-il dans <b>${a} millions</b> d’années, écrit en chiffres ?`, a * 1e6, `1 million s’écrit 1\u202f000\u202f000. Donc ${a} millions = ${fr(a * 1e6)}.`); }
  ] } },

{ id: 'neolithique', titre: 'La révolution néolithique', indice: 'Au Néolithique, on produit sa nourriture au lieu de la chercher. Qu’est-ce que cela change ?',
  lecon: [
    ['Produire sa nourriture', 'Il y a environ 12\u202f000 ans, au Proche-Orient, dans le <b>Croissant fertile</b>, des humains commencent à cultiver des plantes et à élever des animaux. C’est le <b>Néolithique</b>, l’âge de la « nouvelle pierre », la pierre polie.', D.temps([['Paléolithique', 'chasser, cueillir, se déplacer'], ['Néolithique', 'cultiver, élever, s’installer', 1]])],
    ['Devenir sédentaire', 'Pour surveiller les champs et garder les récoltes, on reste au même endroit : les humains deviennent <b>sédentaires</b>. Les premiers <b>villages</b> apparaissent, avec des maisons et des réserves.', ''],
    ['Plusieurs foyers', 'L’agriculture est née à plusieurs endroits, à des moments différents : le blé au Proche-Orient, le riz en Chine, le maïs au Mexique. En France, elle arrive vers 6000 avant J.-C. In English : farming, village, to settle.', '']
  ],
  autre: ['Pense à tes affaires', 'Pour camper, tu emportes peu de choses. Si tu t’installes dans une maison, tu peux avoir un potager, un grenier et de la vaisselle. Le Néolithique, c’est le passage de la tente à la maison.', ''],
  q: { 1: [
    Q('Que font les humains au Néolithique qu’ils ne faisaient pas avant ?', 'cultiver des plantes et élever des animaux', ['chasser', 'faire du feu', 'peindre'], 'La chasse, le feu et la peinture existaient déjà. L’agriculture et l’élevage sont nouveaux.'),
    Q('Que veut dire « sédentaire » ?', 'qui habite toujours au même endroit', ['qui se déplace sans cesse', 'qui vit sous l’eau', 'qui chasse'], 'Sédentaire est le contraire de nomade.'),
    Q('Quel objet sert à garder les grains ?', 'un vase en céramique', ['une lance', 'un arc', 'une flûte'], 'La céramique permet de conserver et de cuire les aliments.')
  ], 2: [
    Q('Où l’agriculture est-elle apparue il y a environ 12\u202f000 ans ?', 'dans le Croissant fertile, au Proche-Orient', ['en Australie', 'au pôle Nord', 'en Bretagne'], 'Le Croissant fertile est l’un des tout premiers foyers d’agriculture.'),
    Q('Pourquoi les agriculteurs deviennent-ils sédentaires ?', 'Ils doivent s’occuper des champs et garder les récoltes.', ['Ils ont peur des volcans.', 'Ils ne savent plus marcher.', 'Un roi le leur ordonne.'], 'Un champ demande du travail toute l’année, et un grenier ne se déplace pas.'),
    Q('Quelle plante a été cultivée d’abord en Chine ?', 'le riz', ['le maïs', 'la pomme de terre', 'la tomate'], 'Riz en Chine, blé au Proche-Orient, maïs au Mexique.'),
    Q('Que signifie « Néolithique » ?', 'âge de la nouvelle pierre', ['âge de la pierre ancienne', 'âge du fer', 'âge de l’écriture'], 'Neos veut dire nouveau. On se met à polir la pierre.'),
    Q('Comment dit-on « agriculture » en anglais, dans la vie de tous les jours ?', 'farming', ['hunting', 'writing', 'trading'], 'A farmer : un agriculteur. Farming : l’agriculture.')
  ], 3: [
    Q('Pourquoi parle-t-on de « révolution » néolithique ?', 'Parce que le mode de vie change profondément, même si c’est lent.', ['Parce que le peuple chasse un roi.', 'Parce que tout change en un jour.', 'Parce que la Terre tourne.'], 'Le changement prend des milliers d’années, mais il transforme l’alimentation, l’habitat et la société.'),
    Q('Avec des réserves de nourriture, quel nouveau risque apparaît ?', 'les vols et les conflits entre villages', ['la disparition du feu', 'la fin de la chasse pour toujours', 'le retour des mammouths'], 'Quand on possède des réserves, d’autres peuvent vouloir les prendre. Des villages se protègent.'),
    Q('L’agriculture est apparue :', 'dans plusieurs régions du monde, à des moments différents.', ['d’abord en France, puis partout.', 'partout la même année.', 'seulement en Europe.'], 'Il y a plusieurs foyers indépendants : Proche-Orient, Chine, Amérique…'),
    Q('Un village a des maisons et des greniers, mais aussi beaucoup d’os d’animaux sauvages. Que peut-on dire ?', 'Ses habitants cultivaient et chassaient encore.', ['Ils étaient nomades.', 'Ils ne mangeaient que du blé.', 'C’est impossible.'], 'Les greniers montrent l’agriculture, et les os montrent que la chasse continue.')
  ] } },

{ id: 'ecriture', titre: 'Premiers États, premières écritures', indice: 'Pense aux grands fleuves, aux villes, au roi et au scribe.',
  lecon: [
    ['Au bord des fleuves', 'Vers 3300 avant J.-C., de grandes villes existent en <b>Mésopotamie</b>, entre le Tigre et l’Euphrate. En <b>Égypte</b>, tout s’organise le long du Nil. L’eau permet d’arroser les champs : c’est l’<b>irrigation</b>.', ''],
    ['Un roi et un État', 'Un <b>État</b>, c’est un territoire, une population et un pouvoir qui commande. En Égypte, le roi s’appelle le <b>pharaon</b>. Il fait les lois, dirige l’armée et sert d’intermédiaire avec les dieux.', D.modele([['Un État', [['territoire', 105], ['population', 105], ['pouvoir', 105, 1]]]])],
    ['Pourquoi écrire ?', 'L’écriture naît pour <b>compter et gérer</b> : combien de moutons, combien de sacs de grain. Les Mésopotamiens utilisent le <b>cunéiforme</b>, les Égyptiens les <b>hiéroglyphes</b>. Le <b>scribe</b> sait lire et écrire. Avec l’écriture, on passe de la Préhistoire à l’Histoire. In English : scribe, ruler, writing.', '']
  ],
  autre: ['Pense à une grande colonie', 'À 5 amis, pas besoin de liste : tout le monde se souvient. À 5\u202f000, il faut un chef, des règles et un registre. C’est ce qui arrive aux premières villes : elles deviennent trop grandes pour tout garder en mémoire.', ''],
  q: { 1: [
    Q('Comment s’appelle le roi d’Égypte ?', 'le pharaon', ['l’empereur', 'le président', 'le consul'], 'Le pharaon gouverne l’Égypte antique.'),
    Q('Quel fleuve traverse l’Égypte ?', 'le Nil', ['la Seine', 'l’Euphrate', 'le Tibre'], 'Le Nil apporte l’eau et une boue fertile.'),
    Q('Comment s’appelle l’écriture des anciens Égyptiens ?', 'les hiéroglyphes', ['l’alphabet latin', 'le morse', 'le braille'], 'Les hiéroglyphes sont des signes et des dessins.'),
    Q('Quel événement marque la fin de la Préhistoire ?', 'l’invention de l’écriture', ['la découverte du feu', 'la mort des dinosaures', 'la construction de Paris'], 'L’Histoire commence avec l’écriture.')
  ], 2: [
    Q('Entre quels fleuves se trouve la Mésopotamie ?', 'le Tigre et l’Euphrate', ['le Nil et le Congo', 'la Loire et le Rhône', 'le Rhin et le Danube'], 'Mésopotamie veut dire « entre les fleuves » en grec.'),
    Q('À quoi sert d’abord l’écriture en Mésopotamie ?', 'à compter et à gérer des biens', ['à écrire des romans', 'à envoyer des cartes postales', 'à signer des dessins'], 'Les plus anciennes tablettes sont surtout des comptes.'),
    Q('Quelle est la forme des signes cunéiformes ?', 'des coins ou des clous', ['des cercles', 'des animaux', 'des notes de musique'], 'Cunéiforme vient du latin cuneus, le coin. On les imprimait dans l’argile avec un roseau.'),
    Q('Qu’est-ce qu’un scribe ?', 'une personne dont le métier est d’écrire et de tenir les comptes', ['un soldat', 'un marin', 'un sculpteur'], 'Peu de gens savent écrire : le scribe est donc important.'),
    Q('Que faut-il pour parler d’un État ?', 'un territoire, une population et un pouvoir organisé', ['un fleuve et un désert', 'une pyramide', 'une langue et un drapeau'], 'Ces trois éléments forment un État.')
  ], 3: [
    Q('Pourquoi les premières grandes villes sont-elles souvent près d’un fleuve ?', 'L’eau permet l’irrigation, le transport et de nourrir beaucoup d’habitants.', ['Les fleuves éloignent la pluie.', 'On ne savait pas marcher loin.', 'Les rois aimaient nager.'], 'De bonnes récoltes nourrissent une population nombreuse.'),
    Q('Qui a compris comment lire les hiéroglyphes en 1822 ?', 'Jean-François Champollion', ['Jules César', 'Napoléon Bonaparte', 'Homère'], 'Il s’est aidé de la pierre de Rosette, qui porte le même texte en plusieurs écritures.'),
    Q('Le code de lois du roi Hammurabi est gravé sur une pierre exposée en ville. Pourquoi ?', 'Pour montrer que le roi fait les lois et la justice.', ['Pour décorer sa cuisine.', 'Pour apprendre à lire aux enfants.', 'Pour vendre la pierre.'], 'Afficher les lois montre le pouvoir du roi sur tout son royaume.'),
    Q('Une tablette porte : « 12 moutons, 5 sacs d’orge, reçus par le temple ». Que nous apprend-elle ?', 'Le temple recevait et notait des biens.', ['Le temple était une école de danse.', 'Les moutons étaient des dieux.', 'L’orge venait de Rome.'], 'C’est un document de gestion : il montre à quoi servait l’écriture.')
  ] } },

{ id: 'grecs', titre: 'Le monde des cités grecques', indice: 'Une cité = une ville + sa campagne, avec ses lois. À Athènes, qui a le droit de voter ?',
  lecon: [
    ['Des cités indépendantes', 'Au Ve siècle avant J.-C., les Grecs ne forment pas un seul pays. Ils vivent dans des centaines de <b>cités</b>, comme Athènes ou Sparte. Chaque cité a son territoire, ses lois et son armée.', ''],
    ['Ce qui les unit', 'Les Grecs partagent une langue, des dieux comme Zeus et Athéna, des récits comme l’<b>Iliade</b> et l’<b>Odyssée</b> d’Homère, et des fêtes comme les <b>jeux Olympiques</b>, organisés à Olympie en l’honneur de Zeus.', D.modele([['En commun', [['langue', 80], ['dieux', 80], ['récits', 80], ['jeux', 75, 1]]]])],
    ['La démocratie à Athènes', 'À Athènes, les <b>citoyens</b> votent les lois à l’assemblée, l’<b>Ecclésia</b>. Mais les femmes, les étrangers, appelés métèques, et les esclaves ne votent pas. Seule une minorité des habitants décide. In English : citizen, city-state, democracy.', '']
  ],
  autre: ['Pense à des équipes', 'Chaque équipe a ses règles et son capitaine, et elles s’affrontent parfois. Pourtant, toutes jouent au même sport et participent au même tournoi. Les cités grecques, c’est un peu ça.', ''],
  q: { 1: [
    Q('Qui est le roi des dieux grecs ?', 'Zeus', ['Jupiter', 'Râ', 'Arès'], 'Zeus est le roi des dieux grecs. Jupiter est son équivalent chez les Romains.'),
    Q('Où avaient lieu les jeux Olympiques de l’Antiquité ?', 'à Olympie', ['à Rome', 'à Paris', 'au Caire'], 'D’où leur nom ! Ils étaient organisés en l’honneur de Zeus.'),
    Q('Quel héros met dix ans à rentrer chez lui dans l’Odyssée ?', 'Ulysse', ['Achille', 'Hercule', 'Romulus'], 'Ulysse, roi d’Ithaque, affronte le Cyclope, les sirènes et bien d’autres dangers.')
  ], 2: [
    Q('Qu’est-ce qu’une cité grecque ?', 'une ville et sa campagne, avec ses propres lois', ['un quartier d’Athènes', 'un grand empire', 'un temple'], 'Chaque cité est indépendante, comme un petit État.'),
    Q('À qui attribue-t-on l’Iliade et l’Odyssée ?', 'à Homère', ['à Zeus', 'à Périclès', 'à Jules César'], 'La tradition attribue ces deux grands poèmes à Homère.'),
    Q('Quelle déesse protège Athènes ?', 'Athéna', ['Aphrodite', 'Héra', 'Isis'], 'Le Parthénon, sur l’Acropole, lui est consacré.'),
    Q('Que veut dire « démocratie » ?', 'le pouvoir du peuple', ['le pouvoir d’un roi', 'le pouvoir des dieux', 'le pouvoir des plus riches'], 'Dêmos : le peuple. Kratos : le pouvoir.'),
    Q('Comment s’appelle l’assemblée des citoyens à Athènes ?', 'l’Ecclésia', ['le Sénat', 'le Parthénon', 'l’Agora des rois'], 'Les citoyens y discutent et votent les lois.'),
    Q('Comment dit-on « citoyen » en anglais ?', 'citizen', ['city', 'soldier', 'neighbour'], 'A citizen : un citoyen. A city-state : une cité-État.')
  ], 3: [
    Q('Qui peut voter à Athènes au Ve siècle avant J.-C. ?', 'un homme libre, né de parents athéniens', ['une Athénienne libre', 'un marchand étranger installé à Athènes', 'un esclave né à Athènes'], 'Les femmes, les métèques et les esclaves sont exclus.'),
    Q('Pourquoi dit-on que la démocratie athénienne est limitée ?', 'Parce que la plupart des habitants ne peuvent pas voter.', ['Parce qu’il y a un roi.', 'Parce que le vote est secret.', 'Parce que la ville est petite.'], 'Les citoyens sont une minorité de la population.'),
    Q('Quel élément montre que les Grecs se sentent un même peuple ?', 'Ils participent ensemble aux jeux d’Olympie.', ['Ils ont un seul roi.', 'Ils ont une seule armée permanente.', 'Ils ne se font jamais la guerre.'], 'Les cités sont souvent en guerre, mais partagent langue, dieux et jeux.'),
    h => { const a = h.n(6, 9) * 50, b = h.n(2, 5) * 50; return num(`Combien d’années séparent l’an <b>${a} avant J.-C.</b> et l’an <b>${b} avant J.-C.</b> ?`, a - b, `Avant J.-C., on compte à rebours : ${a} − ${b} = ${a - b} ans.`); }
  ] } }
];

const GEO_6E = [
{ id: 'monde', titre: 'Le monde habité', indice: 'Repère d’abord les grands foyers de population, puis les grands vides.',
  lecon: [
    ['Plus de 8 milliards', 'La Terre compte plus de <b>8 milliards</b> d’habitants. Ils sont très inégalement répartis : plus de la moitié vivent en <b>Asie</b>.', ''],
    ['Foyers et vides', 'Un <b>foyer de population</b> est une région où beaucoup de gens vivent : l’Asie de l’Est, l’Asie du Sud, l’Europe. Les déserts, les hautes montagnes et les régions polaires sont presque vides.', D.tableau([['Foyers', 'Asie de l’Est', 'Asie du Sud', 'Europe'], ['Presque vides', 'Sahara', 'Himalaya', 'Antarctique']])],
    ['La densité', 'La <b>densité</b>, c’est le nombre d’habitants par km². On divise la population par la surface. 600 habitants sur 3 km², cela fait 200 habitants par km². In English : population density, continent, coast.', '']
  ],
  autre: ['Pense à une cour de récré', '100 élèves dans une petite cour : on se bouscule. Les mêmes 100 dans un grand parc : on a de la place. Le nombre est le même, mais pas la densité.', ''],
  q: { 1: [
    Q('Sur quel continent vivent le plus d’habitants ?', 'l’Asie', ['l’Europe', 'l’Afrique', 'l’Amérique'], 'Plus de la moitié des humains vivent en Asie.'),
    Q('Quel océan sépare l’Europe de l’Amérique ?', 'l’océan Atlantique', ['l’océan Indien', 'l’océan Pacifique', 'l’océan Arctique'], 'L’Atlantique est entre l’Europe et l’Afrique d’un côté, l’Amérique de l’autre.'),
    Q('Quelle ligne imaginaire partage la Terre en hémisphère nord et hémisphère sud ?', 'l’équateur', ['le méridien de Greenwich', 'le tropique du Cancer', 'le cercle polaire'], 'L’équateur est à égale distance des deux pôles.'),
    Q('Quelle région est presque vide d’habitants ?', 'l’Antarctique', ['l’Europe', 'l’Inde', 'le Japon'], 'Il y fait trop froid : seuls des scientifiques y séjournent.')
  ], 2: [
    Q('Combien y a-t-il d’habitants sur Terre aujourd’hui ?', 'un peu plus de 8 milliards', ['environ 800 millions', 'environ 2 milliards', 'environ 80 milliards'], 'Le seuil de 8 milliards a été atteint fin 2022.'),
    Q('Qu’est-ce qu’un foyer de population ?', 'une région où vivent beaucoup d’habitants', ['une maison avec une cheminée', 'un pays sans habitants', 'un volcan'], 'Les plus grands foyers : Asie de l’Est, Asie du Sud, Europe.'),
    Q('Quels sont les deux pays les plus peuplés du monde ?', 'l’Inde et la Chine', ['les États-Unis et la Russie', 'la France et l’Allemagne', 'le Brésil et le Canada'], 'Chacun dépasse 1,4 milliard d’habitants.'),
    h => { const s = h.n(2, 9), d = h.n(3, 40) * 10; return num(`Une commune a <b>${fr(s * d)} habitants</b> sur <b>${s} km²</b>. Quelle est sa densité, en habitants par km² ?`, d, `On divise la population par la surface : ${fr(s * d)} ÷ ${s} = ${d} habitants par km².`); },
    Q('Comment dit-on « littoral », « côte » en anglais ?', 'coast', ['desert', 'mountain', 'border'], 'The coast : la côte. Beaucoup de gens vivent près des côtes.')
  ], 3: [
    Q('Le pays A a 10 millions d’habitants et 1\u202f000 km². Le pays B a 50 millions d’habitants et 100\u202f000 km². Lequel a la plus forte densité ?', 'le pays A', ['le pays B', 'Ils ont la même densité.', 'On ne peut pas savoir.'], 'A : 10\u202f000 habitants par km². B : 500 habitants par km². Plus peuplé ne veut pas dire plus dense.'),
    Q('Pourquoi beaucoup d’humains vivent-ils près des côtes et des fleuves ?', 'Il y a de l’eau, des transports et des échanges.', ['Il n’y fait jamais chaud.', 'C’est interdit ailleurs.', 'Le sol y est toujours plus haut.'], 'L’eau sert à cultiver, à circuler et à commercer.'),
    Q('L’Égypte est un grand pays, mais presque tous ses habitants vivent :', 'dans la vallée et le delta du Nil', ['au milieu du Sahara', 'au sommet des montagnes', 'sur des îles de la mer Rouge'], 'Le reste du pays est un désert. Une moyenne cache souvent de grandes différences.'),
    Q('Pourquoi la vallée du Gange, en Inde, est-elle très peuplée depuis longtemps ?', 'Ses terres fertiles nourrissent beaucoup de monde.', ['Il n’y a pas de ville.', 'C’est un désert.', 'Elle a été découverte en 1900.'], 'Les grands foyers anciens sont souvent des régions d’agriculture fertiles.')
  ] } },

{ id: 'contraintes', titre: 'Vivre là où c’est difficile', indice: 'Une contrainte, c’est une difficulté. Comment les habitants s’adaptent-ils, ou transforment-ils le lieu ?',
  lecon: [
    ['Des contraintes naturelles', 'Un grand froid, la sécheresse, l’altitude, une forêt très dense : ce sont des <b>contraintes</b>. Ces régions ont souvent une <b>faible densité</b>. Mais peu peuplé ne veut pas dire vide.', D.tableau([['Désert chaud', 'manque d’eau'], ['Région polaire', 'grand froid, longue nuit'], ['Haute montagne', 'pente, froid, air rare'], ['Forêt dense', 'accès difficile']])],
    ['S’adapter', 'Les habitants trouvent des solutions. Au Sahara, on cultive dans les <b>oasis</b>. En montagne, on construit des <b>terrasses</b>. En Mongolie, des éleveurs <b>nomades</b> déplacent leur tente, la yourte.', ''],
    ['Transformer, et protéger', 'Avec de l’argent et des techniques, on peut aussi transformer un lieu : dessaler l’eau de mer, percer des tunnels, climatiser. Certains milieux, comme l’Amazonie, sont riches en <b>biodiversité</b> et fragiles. In English : harsh environment, drought, to adapt.', '']
  ],
  autre: ['Pense à un jeu de survie', 'Tu arrives sur une carte difficile. Tu peux t’adapter avec ce que tu trouves, ou bien construire des équipements qui coûtent cher. Les sociétés humaines font les deux, selon leurs moyens.', ''],
  q: { 1: [
    Q('Quelle est la principale contrainte d’un désert chaud ?', 'le manque d’eau', ['la neige', 'le manque de soleil', 'les vagues'], 'Il y pleut très peu : trouver de l’eau est essentiel.'),
    Q('Comment s’appelle un lieu du désert où l’on trouve de l’eau et des cultures ?', 'une oasis', ['une banquise', 'un delta', 'une presqu’île'], 'L’eau d’une oasis permet de cultiver, par exemple, des palmiers dattiers.'),
    Q('Quelle forêt d’Amérique du Sud est la plus grande forêt tropicale du monde ?', 'l’Amazonie', ['la forêt des Landes', 'la taïga', 'la forêt de Brocéliande'], 'Elle couvre une grande partie du Brésil et plusieurs pays voisins.')
  ], 2: [
    Q('Qu’est-ce qu’une contrainte naturelle ?', 'une difficulté due au climat, au relief ou au milieu', ['une loi votée par un maire', 'une taxe', 'un animal dangereux'], 'Froid, sécheresse, altitude, pente : la nature rend l’installation difficile.'),
    Q('À quoi servent les cultures en terrasses ?', 'à cultiver sur une pente', ['à pêcher', 'à se protéger des lions', 'à faire de l’ombre aux villes'], 'On découpe la pente en marches plates, qui retiennent l’eau et la terre.'),
    Q('Où vivent traditionnellement les éleveurs nomades dans une yourte ?', 'en Mongolie', ['au Portugal', 'au Japon', 'en Islande'], 'La yourte se démonte : elle suit les troupeaux.'),
    Q('Que veut dire « biodiversité » ?', 'la variété des êtres vivants', ['la quantité de pluie', 'le nombre de villages', 'la hauteur des arbres'], 'Bio : la vie. La forêt tropicale abrite un nombre immense d’espèces.'),
    Q('Comment dit-on « sécheresse » en anglais ?', 'drought', ['flood', 'storm', 'snow'], 'Drought : sécheresse. Flood : inondation.')
  ], 3: [
    Q('Une ville du désert dessale l’eau de mer et climatise ses immeubles. Que montre cet exemple ?', 'Avec des moyens, une société peut transformer un milieu difficile.', ['Le désert n’a plus aucune contrainte.', 'Il pleut beaucoup dans cette ville.', 'Tout le monde peut faire pareil sans coût.'], 'C’est possible, mais cela demande beaucoup d’argent et d’énergie.'),
    Q('Quel est un risque quand on déboise une forêt tropicale ?', 'des espèces perdent leur milieu de vie', ['la mer devient douce', 'les montagnes grandissent', 'les nuits disparaissent'], 'Couper la forêt détruit la biodiversité et gêne aussi les peuples qui y vivent.'),
    Q('Deux régions ont le même climat très froid. L’une a des routes et des maisons chauffées, l’autre non. D’où vient la différence ?', 'surtout des moyens et des choix des sociétés', ['de la couleur du ciel', 'du nom des régions', 'de la taille des habitants'], 'La nature n’explique pas tout : la richesse et les techniques comptent beaucoup.'),
    h => { const s = h.parmi([100, 200, 500, 1000]), d = h.n(2, 9); return num(`Une région froide a <b>${fr(s * d)} habitants</b> sur <b>${fr(s)} km²</b>. Combien y a-t-il d’habitants par km² ?`, d, `${fr(s * d)} ÷ ${fr(s)} = ${d}. C’est une très faible densité.`); }
  ] } },

{ id: 'agricole', titre: 'Les espaces agricoles', indice: 'Compare la taille des fermes, les machines et à qui la récolte est destinée.',
  lecon: [
    ['Peu d’habitants, beaucoup de champs', 'Certains espaces sont peu peuplés mais très cultivés. On parle d’<b>espaces agricoles de faible densité</b>. Dans les Grandes Plaines des États-Unis, on trouve d’immenses champs de blé et de maïs.', ''],
    ['Deux agricultures', 'L’agriculture <b>commerciale</b> produit beaucoup pour vendre, avec des machines. L’agriculture <b>vivrière</b> produit surtout pour nourrir la famille, souvent à la main.', D.tableau([['', 'Commerciale', 'Vivrière'], ['But', 'vendre', 'nourrir la famille'], ['Outils', 'machines', 'souvent à la main'], ['Champs', 'très grands', 'petits']])],
    ['Des campagnes qui changent', 'Dans certaines campagnes, les habitants partent vers la ville : c’est l’<b>exode rural</b>. D’autres, proches des villes, gagnent des habitants. In English : crops, farmland, rural.', '']
  ],
  autre: ['Pense à une cuisine', 'Un restaurant cuisine de grandes quantités pour vendre. À la maison, tu cuisines pour ta famille. L’agriculture commerciale, c’est le restaurant. L’agriculture vivrière, c’est la maison.', ''],
  q: { 1: [
    Q('Que veut dire « rural » ?', 'qui concerne la campagne', ['qui concerne la ville', 'qui concerne la mer', 'qui concerne l’espace'], 'Rural : la campagne. Urbain : la ville.'),
    Q('Quelle machine récolte le blé ?', 'la moissonneuse-batteuse', ['la grue', 'le chalutier', 'la bétonnière'], 'Elle coupe les épis et sépare les grains.'),
    Q('Qu’est-ce que l’irrigation ?', 'apporter de l’eau aux cultures', ['enlever les mauvaises herbes', 'vendre la récolte', 'labourer la terre'], 'On irrigue quand la pluie ne suffit pas.')
  ], 2: [
    Q('À quoi sert surtout l’agriculture vivrière ?', 'à nourrir la famille ou le village', ['à vendre dans le monde entier', 'à décorer les jardins', 'à fabriquer du métal'], 'Vivrière vient de « vivres », la nourriture.'),
    Q('À quoi sert surtout l’agriculture commerciale ?', 'à produire pour vendre', ['à nourrir seulement la ferme', 'à protéger la forêt', 'à attirer les touristes'], 'Les récoltes sont vendues, parfois dans d’autres pays.'),
    Q('Où se trouvent les Grandes Plaines, connues pour leurs immenses champs ?', 'aux États-Unis', ['en Grèce', 'en Égypte', 'au Japon'], 'Elles s’étendent au centre du pays.'),
    Q('Qu’est-ce que l’exode rural ?', 'le départ d’habitants de la campagne vers la ville', ['l’arrivée de touristes à la mer', 'le départ des oiseaux en hiver', 'la construction de fermes'], 'Ils cherchent souvent un travail ou des services.'),
    Q('Comment dit-on « cultures », « récoltes » en anglais ?', 'crops', ['cattle', 'tools', 'roads'], 'Crops : les cultures. Cattle : le bétail.')
  ], 3: [
    Q('Une ferme de 1\u202f000 hectares n’emploie que 3 personnes. Comment est-ce possible ?', 'Le travail est fait par de grosses machines.', ['Les champs sont vides.', 'Le blé pousse en une nuit.', 'Les voisins travaillent sans le savoir.'], 'La mécanisation permet de cultiver beaucoup avec très peu de personnes.'),
    Q('Quel problème peut causer un arrosage très important ?', 'la réserve d’eau souterraine baisse', ['il neige en été', 'les villes se vident', 'la mer recule'], 'Si l’on pompe plus vite que la pluie ne remplit la réserve, elle s’épuise.'),
    Q('Un village à 20 minutes d’une grande ville gagne des habitants. Pourquoi ?', 'On peut y vivre et travailler en ville.', ['On n’y trouve aucune route.', 'La ville a disparu.', 'Il n’y a plus de maisons.'], 'Les campagnes proches des villes se repeuplent souvent.'),
    h => { const a = h.n(3, 9) * 100, r = h.n(6, 9); return num(`Un champ de <b>${a} hectares</b> donne <b>${r} tonnes</b> de blé par hectare. Combien de tonnes récolte-t-on ?`, a * r, `${a} × ${r} = ${fr(a * r)} tonnes.`); }
  ] } },

{ id: 'metropoles', titre: 'Habiter une métropole', indice: 'Une métropole attire : pense au travail, aux transports, au centre et aux quartiers autour.',
  lecon: [
    ['Une ville qui attire', 'Une <b>métropole</b> est une très grande ville qui concentre des habitants, des emplois, des universités, des sièges d’entreprises. Elle rayonne sur toute une région, ou sur le monde. Exemples : Paris, New York, Lagos, Mumbai.', ''],
    ['Des quartiers différents', 'Au centre, on trouve souvent un <b>quartier des affaires</b>, avec des tours. Autour, des banlieues. Dans certaines métropoles, des habitants pauvres vivent dans des <b>bidonvilles</b>, construits sans eau courante ni égouts.', D.modele([['Une métropole', [['affaires', 90, 1], ['logements', 110], ['banlieue', 115]]]])],
    ['Se déplacer', 'Chaque jour, des millions de personnes vont de leur logement à leur travail : ce sont les <b>migrations pendulaires</b>. Quand la ville s’étend de plus en plus loin, on parle d’<b>étalement urbain</b>. In English : skyline, suburb, commuter, slum.', '']
  ],
  autre: ['Pense à un aimant', 'Une métropole fonctionne comme un aimant : elle attire des étudiants, des travailleurs, des touristes et des entreprises. Plus elle attire, plus elle grandit, et plus il faut de logements et de métros.', ''],
  q: { 1: [
    Q('Que veut dire « urbain » ?', 'qui concerne la ville', ['qui concerne la campagne', 'qui concerne la montagne', 'qui concerne la mer'], 'Urbain : la ville. Rural : la campagne.'),
    Q('Comment appelle-t-on les communes et les quartiers autour d’une grande ville ?', 'la banlieue', ['l’oasis', 'le delta', 'le désert'], 'La banlieue entoure la ville-centre.'),
    Q('Quel transport circule souvent sous terre dans les grandes villes ?', 'le métro', ['le ferry', 'le tracteur', 'le téléski'], 'Le métro évite les embouteillages.')
  ], 2: [
    Q('Qu’est-ce qu’une métropole ?', 'une grande ville qui attire et influence une large région', ['un petit village touristique', 'un pays', 'une ligne de métro'], 'Elle concentre des habitants, des emplois et des pouvoirs.'),
    Q('Que trouve-t-on dans un quartier des affaires ?', 'des bureaux et des sièges d’entreprises', ['des champs de blé', 'des usines de pêche', 'des campements nomades'], 'On le repère souvent à ses tours.'),
    Q('Qu’est-ce que les migrations pendulaires ?', 'les trajets quotidiens entre le domicile et le travail', ['les voyages des oiseaux', 'les départs en vacances', 'les déménagements'], 'Comme un pendule, on part le matin et on revient le soir.'),
    Q('Comment appelle-t-on un quartier pauvre, construit sans eau courante ni égouts ?', 'un bidonville', ['un centre historique', 'un quartier des affaires', 'une zone commerciale'], 'Ses habitants ont souvent construit eux-mêmes leur logement.'),
    Q('Comment dit-on « banlieue » en anglais ?', 'suburb', ['subway', 'skyline', 'downtown'], 'Suburb : banlieue. Subway : métro. Downtown : centre-ville.')
  ], 3: [
    Q('Quelle est une conséquence de l’étalement urbain ?', 'Les trajets s’allongent et des terres agricoles disparaissent.', ['La ville rétrécit.', 'Il n’y a plus de voitures.', 'Les champs avancent vers le centre.'], 'La ville prend la place des champs, et les habitants vivent plus loin de leur travail.'),
    Q('Dans une même ville, des tours modernes côtoient un bidonville. Que montre cette photo ?', 'de fortes inégalités entre les habitants', ['que tout le monde a le même niveau de vie', 'qu’il n’y a pas de travail', 'que la ville est vide'], 'Richesse et pauvreté se trouvent parfois à quelques mètres.'),
    Q('Quel projet rend une ville plus durable ?', 'développer les transports en commun et les espaces verts', ['construire des autoroutes partout', 'remplacer les parcs par des parkings', 'éclairer toutes les rues en plein jour'], 'Une ville durable pollue moins et reste agréable pour tous.'),
    h => { const a = h.n(25, 55), n = 2, j = 5; return num(`Un habitant met <b>${a} minutes</b> pour aller au travail, et autant pour revenir. Combien de minutes par semaine de ${j} jours ?`, a * n * j, `${a} × 2 = ${a * 2} minutes par jour, puis ${a * 2} × 5 = ${a * 10} minutes par semaine.`); }
  ] } }
];

/* Cartes à ranger : [texte, valeur pour le rang, étiquette révélée, notion, niveau, explication] */
const FRISE = [
  ['Toumaï, très vieil ancêtre de la lignée humaine', -7e6, 'il y a environ 7 millions d’années', 'origines', 1, 'Son crâne a été trouvé au Tchad.'], ['Lucy, l’australopithèque', -3.2e6, 'il y a environ 3,2 millions d’années', 'origines', 2, 'Son squelette a été trouvé en Éthiopie.'],
  ['Les plus anciens Homo sapiens connus', -3e5, 'il y a environ 300\u202f000 ans', 'origines', 1, 'On les a trouvés au Maroc.'], ['Les peintures de la grotte Chauvet', -36000, 'il y a environ 36\u202f000 ans', 'origines', 2, 'Lions et rhinocéros dessinés en Ardèche.'],
  ['Les peintures de Lascaux', -20000, 'il y a environ 20\u202f000 ans', 'origines', 2, 'Elles sont bien plus récentes que celles de Chauvet.'], ['Les premiers agriculteurs du Croissant fertile', -10000, 'il y a environ 12\u202f000 ans', 'neolithique', 1, 'Cultiver, élever, s’installer : c’est le Néolithique.'],
  ['L’agriculture arrive en France', -5900, 'vers 5900 avant J.-C.', 'neolithique', 3, 'Elle arrive plusieurs milliers d’années après le Proche-Orient.'], ['Les premières écritures', -3300, 'vers 3300 avant J.-C.', 'ecriture', 1, 'D’abord pour compter, en Mésopotamie.'],
  ['La grande pyramide de Khéops', -2560, 'vers 2560 avant J.-C.', 'ecriture', 1, 'C’est le tombeau d’un pharaon.'], ['Le code du roi Hammurabi', -1750, 'vers 1750 avant J.-C.', 'ecriture', 3, 'Des lois gravées à Babylone.'],
  ['Les premiers jeux Olympiques, selon la tradition', -776, 'en 776 avant J.-C.', 'grecs', 2, 'À Olympie, en l’honneur de Zeus.'], ['Les débuts de la démocratie à Athènes', -508, 'vers 508 avant J.-C.', 'grecs', 2, 'Les réformes de Clisthène donnent plus de pouvoir aux citoyens.'],
  ['La construction du Parthénon', -440, 'vers 440 avant J.-C.', 'grecs', 2, 'Le temple d’Athéna, sur l’Acropole.'], ['La mort de Jules César', -44, 'en 44 avant J.-C.', 'grecs', 1, 'César est romain : il vit bien après l’âge d’or d’Athènes.'],
  ['La prise de la Bastille', 1789, 'en 1789', 'ecriture', 1, 'Le début de la Révolution française.'], ['Champollion lit les hiéroglyphes', 1822, 'en 1822', 'ecriture', 3, 'Plus personne ne savait les lire depuis très longtemps.'],
  ['Le premier pas sur la Lune', 1969, 'en 1969', 'origines', 1, 'Neil Armstrong : un Homo sapiens très loin de chez lui.']
];
const RANGS = [
  ['Islande', .4, 'environ 0,4 million', 'contraintes', 1, 'Une île froide et volcanique.'], ['Mongolie', 3.6, 'environ 3,6 millions', 'contraintes', 1, 'Un pays immense et presque vide.'], ['Australie', 27, 'environ 27 millions', 'contraintes', 2, 'Un pays-continent dont le centre est désertique.'],
  ['Canada', 40, 'environ 40 millions', 'contraintes', 2, 'Le deuxième plus grand pays, mais le nord est très froid.'], ['France', 69, 'environ 69 millions', 'monde', 1, 'Un peuplement moyen à l’échelle du monde.'], ['Égypte', 120, 'environ 120 millions', 'monde', 2, 'Presque tous vivent le long du Nil.'],
  ['Brésil', 214, 'environ 214 millions', 'monde', 2, 'Surtout près de la côte atlantique.'], ['États-Unis', 349, 'environ 349 millions', 'agricole', 1, 'Le troisième pays le plus peuplé du monde.'], ['Inde', 1477, 'environ 1,48 milliard', 'monde', 1, 'Le pays le plus peuplé du monde.'],
  ['Nauru, petite île du Pacifique', .012, 'environ 12\u202f000', 'contraintes', 3, 'L’un des plus petits pays du monde.'], ['Espagne', 48, 'environ 48 millions', 'metropoles', 3, 'Un pays d’Europe du Sud, moins dense que l’Italie.'], ['Nigeria', 242, 'environ 242 millions', 'metropoles', 2, 'Le pays le plus peuplé d’Afrique. Lagos est sa plus grande ville.'], ['Madagascar', 33, 'environ 33 millions', 'agricole', 3, 'Une grande île où beaucoup vivent de l’agriculture vivrière.']
];

Object.assign(BD, {
  'histoire.origines': ['Les hommes préhistoriques avaient peur des dinosaures, c’est connu !', 'Il y a juste un petit problème de 60 millions d’années…'], 'histoire.neolithique': ['Chasser, c’est fatigant. Moi, j’attends que le blé vienne tout seul.', 'Justement, des gens ont trouvé comment le faire pousser.'],
  'histoire.ecriture': ['Le premier texte écrit ? Sûrement un poème d’amour.', 'Presque. C’était plutôt une liste de moutons.'], 'histoire.grecs': ['À Athènes, tout le monde votait. C’était parfait !', 'Tout le monde ? Demande aux femmes et aux esclaves.'],
  'geo.monde': ['La Terre est pleine ! Il n’y a plus de place nulle part.', 'Va faire un tour en Antarctique, tu auras de la place.'], 'geo.contraintes': ['Personne ne peut vivre dans le désert, il n’y a rien.', 'Alors qui a planté ces palmiers ?'],
  'geo.agricole': ['Un grand champ, donc beaucoup d’agriculteurs. Logique.', 'Compte bien : je vois trois personnes et un énorme tracteur.'], 'geo.metropoles': ['Une métropole, c’est une station de métro géante.', 'Il y a du métro, oui. Mais pas seulement.']
});
Object.assign(PLUS, {
  'histoire.origines': ['<b>Mission archéologue.</b> Pas de livre, pas de photo : tout se lit dans le sol.', 'La grotte Chauvet et la grotte de Lascaux sont séparées par environ 16\u202f000 ans. C’est bien plus que le temps qui nous sépare de la pyramide de Khéops.'], 'histoire.neolithique': ['<b>Et si tu devais produire tout ce que tu manges ?</b> C’est le plus grand changement de l’histoire humaine.', 'Le chien a été apprivoisé avant les vaches et les moutons, par des chasseurs-cueilleurs. C’est le plus ancien compagnon des humains.'],
  'histoire.ecriture': ['<b>Un secret vieux de 5\u202f000 ans.</b> Les premiers mots écrits parlaient de grain et de moutons.', 'Nos 60 minutes et nos 60 secondes viennent des Mésopotamiens, qui comptaient par 60.'], 'histoire.grecs': ['<b>Des cités rivales, un même tournoi.</b> Voici les Grecs.', 'À Athènes, on pouvait voter pour exiler quelqu’un pendant dix ans : on écrivait son nom sur un morceau de poterie, un ostrakon. De là vient le mot « ostracisme ».'],
  'geo.monde': ['<b>8 milliards d’humains.</b> Où sont-ils tous ?', 'Si l’humanité était un village de 100 personnes, près de 60 vivraient en Asie et environ 9 en Europe.'], 'geo.contraintes': ['<b>Mode difficile activé.</b> Ici, le terrain ne fait pas de cadeau.', 'À La Rinconada, au Pérou, des gens vivent à plus de 5\u202f000 mètres d’altitude. C’est plus haut que le mont Blanc.'],
  'geo.agricole': ['<b>Trois personnes, mille hectares.</b> Comment font-elles ?', 'Vus du ciel, certains champs des Grandes Plaines sont des cercles parfaits : un long bras d’arrosage tourne autour d’un point central.'], 'geo.metropoles': ['<b>Des millions de voisins.</b> Bienvenue dans la ville géante.', 'Une ville de plus de 10 millions d’habitants s’appelle une mégapole. Il y en a plusieurs dizaines dans le monde, surtout en Asie.']
});
PARCOURS[0].matieres.push({ id: 'histoire', nom: 'Histoire', skills: HISTOIRE_6E }, { id: 'geo', nom: 'Géographie', skills: GEO_6E });
/* Proposition de découpage : notions visées à mi-année. Les professeurs choisissent leur ordre, à ajuster avec le cahier de textes. */
const MI_ANNEE = { maths: ['grands', 'decimaux', 'calcul', 'fractions', 'priorites', 'division', 'durees', 'aires'], francais: ['nature', 'sujet', 'present', 'imparfait', 'accords', 'homophones', 'complements', 'lecture'], histoire: ['origines', 'neolithique', 'ecriture', 'grecs'], geo: ['monde', 'contraintes', 'agricole'] };
/* Si une notion bloque, on remonte à celle-ci. */
const AVANT = { 'maths.calcul': 'maths.decimaux', 'maths.decimaux': 'maths.grands', 'maths.fracalc': 'maths.fractions', 'maths.pourcent': 'maths.fractions', 'maths.proportion': 'maths.division', 'maths.aires': 'maths.calcul', 'maths.division': 'maths.grands', 'maths.priorites': 'maths.division', 'maths.mystere': 'maths.priorites', 'maths.hasard': 'maths.fractions', 'francais.complements': 'francais.sujet', 'francais.sujet': 'francais.nature', 'francais.present': 'francais.sujet', 'francais.imparfait': 'francais.present', 'francais.passecompose': 'francais.accords', 'francais.recit': 'francais.imparfait', 'francais.conditionnel': 'francais.imparfait', 'francais.accords': 'francais.nature', 'francais.homophones': 'francais.nature', 'francais.phrase': 'francais.sujet', 'histoire.neolithique': 'histoire.origines', 'histoire.ecriture': 'histoire.neolithique', 'histoire.grecs': 'histoire.ecriture', 'geo.contraintes': 'geo.monde', 'geo.agricole': 'geo.monde', 'geo.metropoles': 'geo.monde' };
