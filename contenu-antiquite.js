'use strict';
/* Suite du programme d'histoire-géographie de 6e : Rome, le monothéisme juif, l'empire romain, les chrétiens, la route de la soie, les littoraux.
   Ton neutre sur les religions : « selon la Bible », « les chrétiens croient ». Ne pas changer les id ni l'ordre des questions. */
HISTOIRE_6E.push(
{ id: 'rome', titre: 'Rome, du mythe à l’histoire', indice: 'Sépare deux choses : ce que raconte la légende, et ce que les archéologues ont trouvé.',
  lecon: [
    ['La légende', 'Selon la légende, les jumeaux <b>Romulus et Rémus</b>, fils du dieu Mars, sont abandonnés puis nourris par une louve. Romulus fonde Rome en <b>753 avant J.-C.</b> et tue son frère. Ce récit donne aux Romains une origine glorieuse.', ''],
    ['Ce que disent les fouilles', 'Les archéologues ont trouvé sur le mont <b>Palatin</b> des traces de cabanes et d’un mur du 8e siècle avant J.-C. Rome est née de petits villages de bergers et d’agriculteurs, puis les <b>Étrusques</b> en ont fait une vraie ville.', D.temps([['le mythe', 'une ville fondée en un jour par un héros'], ['l’histoire', 'des villages qui deviennent une ville', 1]])],
    ['La République', 'En <b>509 avant J.-C.</b>, d’après la tradition, les Romains chassent leur dernier roi. C’est la <b>République</b> : des magistrats sont élus chaque année et le Sénat les conseille. Mais les plus riches gardent le plus de pouvoir. In English : the Republic, the Senate, a citizen.', D.temps([['753', 'fondation légendaire'], ['509', 'début de la République'], ['27', 'Auguste, premier empereur', 1]])]
  ],
  autre: ['Pense à une légende de famille', 'Ton arrière-grand-père raconte qu’il a traversé la France à pied en une nuit. C’est un beau récit, qui dit qu’il était courageux. Pour savoir ce qui s’est passé, tu cherches des lettres et des photos. L’historien fait pareil avec Rome.', ''],
  q: { 1: [
    Q('Selon la légende, qui a fondé Rome ?', 'Romulus', ['Jules César', 'Ulysse', 'Périclès'], 'Romulus fonde la ville en 753 avant J.-C., selon la légende.'),
    Q('Quel animal nourrit Romulus et Rémus dans la légende ?', 'une louve', ['une ourse', 'une lionne', 'une chèvre'], 'La louve est devenue le symbole de Rome.'),
    Q('Dans quel pays actuel se trouve Rome ?', 'en Italie', ['en Grèce', 'en Espagne', 'en Turquie'], 'Rome est aujourd’hui la capitale de l’Italie.')
  ], 2: [
    Q('Quelle est la date légendaire de la fondation de Rome ?', '753 avant J.-C.', ['509 avant J.-C.', '27 avant J.-C.', '476 après J.-C.'], '753 avant J.-C. est la date donnée par les auteurs romains.'),
    Q('Qu’ont trouvé les archéologues sur le mont Palatin ?', 'des traces de cabanes et d’un mur très anciens', ['le squelette de la louve', 'le palais de Romulus', 'un livre écrit par Rémus'], 'Ces vestiges datent du 8e siècle avant J.-C. : des gens vivaient bien là, mais rien ne prouve que Romulus a existé.'),
    Q('Qu’est-ce qui commence à Rome en 509 avant J.-C. ?', 'la République', ['l’Empire', 'la démocratie pour tous', 'la construction des pyramides'], 'Les rois sont chassés. Des magistrats élus dirigent, avec le Sénat.'),
    Q('Quel peuple a aidé à transformer les villages de Rome en une vraie ville ?', 'les Étrusques', ['les Égyptiens', 'les Gaulois', 'les Chinois'], 'Les Étrusques vivaient au nord de Rome. Des rois étrusques ont gouverné la ville.')
  ], 3: [
    Q('Pourquoi les Romains aimaient-ils raconter que Romulus était le fils du dieu Mars ?', 'pour donner à leur ville une origine glorieuse', ['parce que les fouilles l’avaient prouvé', 'pour se moquer des Grecs', 'pour expliquer leur écriture'], 'Mars est le dieu de la guerre. Descendre de lui, c’est se dire destiné à vaincre.'),
    Q('La République romaine était-elle une démocratie comme aujourd’hui ?', 'Non, les plus riches avaient bien plus de pouvoir.', ['Oui, tout le monde votait à égalité.', 'Oui, les femmes étaient élues.', 'Non, il y avait encore un roi.'], 'Les femmes et les esclaves ne votaient pas, et le vote des riches comptait davantage.'),
    Q('Un texte sur Romulus est écrit par Tite-Live, 700 ans après la date supposée. Que doit en penser l’historien ?', 'Il faut le comparer avec les fouilles.', ['C’est une preuve, puisque c’est écrit.', 'Il ne sert à rien, on le jette.', 'C’est un témoin direct.'], 'Un récit tardif apprend surtout ce que les Romains croyaient. Il faut le croiser avec d’autres sources.')
  ] } },

{ id: 'monotheisme', titre: 'La naissance du monothéisme juif', indice: 'Poly = plusieurs, mono = un seul. Théos = dieu.',
  lecon: [
    ['Un seul Dieu', 'Dans l’Antiquité, presque tous les peuples sont <b>polythéistes</b> : ils honorent plusieurs dieux. Les Hébreux, appelés ensuite les Juifs, en viennent peu à peu à ne croire qu’en <b>un seul Dieu</b> : c’est le <b>monothéisme</b>.', D.temps([['polythéisme', 'plusieurs dieux : Égypte, Grèce, Rome'], ['monothéisme', 'un seul Dieu : les Juifs', 1]])],
    ['Un livre : la Bible', 'Les croyances et les récits du peuple juif sont rassemblés dans la <b>Bible hébraïque</b>. Ils ont été mis par écrit surtout entre le 8e et le 2e siècle avant J.-C. On y trouve Abraham, et Moïse qui reçoit les dix commandements.', ''],
    ['Jérusalem et l’exil', 'En <b>587 avant J.-C.</b>, les Babyloniens détruisent le temple de <b>Jérusalem</b> et déportent une partie de la population. Les croyances se renforcent pendant cet exil. En 70 après J.-C., les Romains détruisent le second temple. La dispersion des Juifs, la <b>diaspora</b>, déjà commencée, s’agrandit.', D.temps([['587 avant J.-C.', 'premier temple détruit'], ['70 après J.-C.', 'second temple détruit', 1]])]
  ],
  autre: ['Pense à une boîte de mots', 'mono-théisme : un seul dieu. poly-théisme : plusieurs dieux. Comme <b>mono</b>chrome, une seule couleur, et <b>poly</b>gone, plusieurs angles. Si tu connais les morceaux, tu n’as rien à apprendre par cœur.', ''],
  q: { 1: [
    Q('Que veut dire « monothéisme » ?', 'croire en un seul Dieu', ['croire en plusieurs dieux', 'ne croire en aucun dieu', 'croire aux héros'], 'Mono : un seul. Théos : dieu.'),
    Q('Comment appelle-t-on la croyance en plusieurs dieux ?', 'le polythéisme', ['le monothéisme', 'la démocratie', 'la diaspora'], 'Poly veut dire plusieurs, comme dans polygone.'),
    Q('Dans quelle ville se trouvait le temple des Juifs ?', 'à Jérusalem', ['à Athènes', 'à Babylone', 'à Rome'], 'Le temple de Jérusalem était le centre de la religion juive.')
  ], 2: [
    Q('Comment s’appelle le livre qui rassemble les croyances et les récits du peuple juif ?', 'la Bible hébraïque', ['l’Iliade', 'le code d’Hammurabi', 'l’Énéide'], 'Elle a été écrite en grande partie en hébreu, par de nombreux auteurs.'),
    Q('Dans la Bible, qui reçoit les dix commandements ?', 'Moïse', ['Abraham', 'Romulus', 'Zeus'], 'Selon le récit, Moïse les reçoit sur le mont Sinaï.'),
    Q('Que se passe-t-il en 587 avant J.-C. ?', 'Les Babyloniens détruisent le temple de Jérusalem.', ['Les Romains fondent Rome.', 'Alexandre meurt.', 'Les Grecs inventent les jeux Olympiques.'], 'Une partie de la population est déportée à Babylone : c’est l’exil.'),
    Q('Qu’est-ce que la diaspora ?', 'la dispersion des Juifs dans plusieurs régions', ['un temple de Babylone', 'une fête romaine', 'une langue ancienne'], 'Des communautés juives vivent alors tout autour de la Méditerranée et au-delà.')
  ], 3: [
    Q('La Bible raconte la vie d’Abraham. Pourquoi les historiens ne disent-ils pas qu’il a existé ?', 'On n’a trouvé aucune autre trace de lui.', ['Parce que la Bible est interdite.', 'Parce qu’il est né trop tard.', 'Parce qu’il était grec.'], 'La Bible est un texte religieux. Pour établir un fait, l’historien cherche d’autres sources et des vestiges.'),
    Q('Qu’est-ce qui distingue la religion juive de celle de ses voisins de Babylone ?', 'Elle n’honore qu’un seul Dieu.', ['Elle a des prêtres.', 'Elle a un temple.', 'Elle a des fêtes.'], 'Les autres peuples avaient aussi des temples, des prêtres et des fêtes. La différence, c’est le dieu unique.'),
    Q('Une stèle égyptienne d’environ 1207 avant J.-C. cite le nom « Israël ». Que prouve-t-elle ?', 'qu’un peuple de ce nom existait à cette époque', ['que Moïse a traversé la mer', 'que la Bible était déjà écrite', 'que Rome existait'], 'C’est une source extérieure à la Bible : elle confirme l’existence d’un peuple, pas les récits.')
  ] } },

{ id: 'empire', titre: 'L’empire romain et la paix romaine', indice: 'Pense à trois mots : conquérir, pacifier, romaniser.',
  lecon: [
    ['Un empire autour d’une mer', 'Par ses conquêtes, Rome contrôle peu à peu tout le tour de la Méditerranée. César conquiert la <b>Gaule</b> (victoire d’Alésia, 52 avant J.-C.). En <b>27 avant J.-C.</b>, Octave reçoit le nom d’<b>Auguste</b> : c’est le premier empereur.', D.temps([['52 avant J.-C.', 'Alésia'], ['27 avant J.-C.', 'Auguste empereur', 1], ['212 après J.-C.', 'citoyenneté pour les hommes libres']])],
    ['La paix romaine', 'Aux 1er et 2e siècles, l’empire connaît une longue période calme, la <b>paix romaine</b>, <i>pax romana</i>. L’armée protège les frontières, appelées <b>limes</b>. Le commerce circule sur les routes et sur la mer.', ''],
    ['Vivre comme un Romain', 'Dans les provinces, beaucoup adoptent le latin, les thermes, le théâtre, la toge : c’est la <b>romanisation</b>. Ils gardent aussi leurs habitudes et leurs dieux. En <b>212</b>, l’empereur <b>Caracalla</b> donne la citoyenneté romaine à presque tous les hommes libres. In English : empire, emperor, Roman roads.', '']
  ],
  autre: ['Promène-toi en France', 'À Nîmes, il y a des arènes. À Orange, un théâtre. Le pont du Gard portait de l’eau. Les Romains ont bâti les mêmes monuments partout : en voyageant de Nîmes à Carthage, un marchand se sentait un peu chez lui.', ''],
  q: { 1: [
    Q('Qui est le premier empereur romain ?', 'Auguste', ['Jules César', 'Romulus', 'Vercingétorix'], 'César n’a jamais été empereur. C’est son héritier, Octave, qui devient Auguste.'),
    Q('Autour de quelle mer s’étend l’empire romain ?', 'la mer Méditerranée', ['la mer du Nord', 'la mer Rouge', 'la mer de Chine'], 'Les Romains l’appelaient « mare nostrum » : notre mer.'),
    Q('Quel chef gaulois est battu par César à Alésia ?', 'Vercingétorix', ['Astérix', 'Clovis', 'Hannibal'], 'C’était en 52 avant J.-C. Astérix, lui, est un héros de bande dessinée.')
  ], 2: [
    Q('Qu’appelle-t-on la « paix romaine » ?', 'une longue période calme aux 1er et 2e siècles', ['un traité signé avec les Grecs', 'une fête à Rome', 'la fin de l’empire'], 'L’empire est protégé par son armée, et le commerce se développe.'),
    Q('Qu’est-ce que la romanisation ?', 'l’adoption du mode de vie romain dans les provinces', ['la construction de Rome', 'la fuite des Romains', 'l’élection d’un empereur'], 'On parle latin, on va aux thermes et au théâtre, tout en gardant une partie de ses traditions.'),
    Q('À quoi servaient les thermes ?', 'à se laver et à retrouver ses amis', ['à rendre la justice', 'à stocker le blé', 'à enterrer les morts'], 'Ce sont des bains publics : salles chaudes, tièdes et froides.'),
    Q('Que décide l’empereur Caracalla en 212 ?', 'Presque tous les hommes libres deviennent citoyens romains.', ['L’esclavage est interdit.', 'Le latin est supprimé.', 'Les femmes peuvent voter.'], 'Avant, beaucoup d’habitants des provinces n’étaient pas citoyens. Les esclaves restent exclus.'),
    Q('Qu’est-ce que le limes ?', 'la frontière fortifiée de l’empire', ['une monnaie', 'un marché', 'un citron romain'], 'Des forts et parfois un mur, comme le mur d’Hadrien en Grande-Bretagne.')
  ], 3: [
    Q('Une inscription trouvée en Gaule honore à la fois un dieu gaulois et un dieu romain. Que montre-t-elle ?', 'que les deux cultures se mélangent', ['que les Gaulois refusent Rome', 'que les Romains ont disparu', 'que l’inscription est fausse'], 'La romanisation n’efface pas tout : les habitants mêlent leurs dieux et ceux de Rome.'),
    Q('Pourquoi les routes romaines aident-elles l’empereur à gouverner ?', 'Les soldats, les ordres et les marchandises circulent vite.', ['Elles font le tour de son palais.', 'Elles arrêtent la pluie.', 'Elles sont réservées aux jeux.'], 'Un empire immense ne tient que si l’armée et les messages arrivent à temps.'),
    h => { const a = h.parmi([52, 27]), b = h.parmi([80, 212]); return num(`Combien d’années séparent ${a === 52 ? 'la bataille d’Alésia (52 avant J.-C.)' : 'le début du règne d’Auguste (27 avant J.-C.)'} et ${b === 80 ? 'l’inauguration du Colisée (80 après J.-C.)' : 'l’édit de Caracalla (212 après J.-C.)'} ? Ajoute simplement les deux nombres, puis enlève 1, car il n’y a pas d’année zéro.`, a + b - 1, `${a} + ${b} − 1 = ${a + b - 1} ans. On passe de l’an 1 avant J.-C. à l’an 1 après J.-C. directement.`); }
  ] } },

{ id: 'chretiens', titre: 'Des chrétiens dans l’empire', indice: 'D’abord une petite communauté, puis des persécutions, puis une religion autorisée, puis la religion de l’empire.',
  lecon: [
    ['Les débuts', 'Au 1er siècle, en Judée, une province romaine, un Juif nommé <b>Jésus</b> enseigne à des disciples. Il est crucifié vers l’an 30, sous Ponce Pilate. Ses disciples croient qu’il est ressuscité et qu’il est le <b>Messie</b>, <i>Christos</i> en grec. On les appellera les <b>chrétiens</b>.', ''],
    ['Une religion qui se diffuse', 'Les <b>apôtres</b>, comme Paul, voyagent sur les routes de l’empire et fondent des communautés. Les récits de la vie de Jésus sont les <b>Évangiles</b>. Les chrétiens refusent d’honorer l’empereur comme un dieu : ils sont parfois <b>persécutés</b>.', ''],
    ['De l’interdit au pouvoir', 'En <b>313</b>, l’empereur <b>Constantin</b> autorise le christianisme. À la fin du 4e siècle, sous <b>Théodose</b>, il devient la religion officielle et les cultes païens sont interdits.', D.temps([['vers 30', 'mort de Jésus'], ['313', 'religion autorisée'], ['392', 'cultes païens interdits', 1]])]
  ],
  autre: ['Pense à un escalier', 'Marche 1 : un petit groupe en Judée. Marche 2 : des communautés dans tout l’empire, parfois pourchassées. Marche 3 : Constantin dit « c’est permis ». Marche 4 : Théodose dit « c’est obligatoire ».', D.temps([['1', 'petit groupe'], ['2', 'persécutions'], ['3', 'autorisé, 313'], ['4', 'officiel', 1]])],
  q: { 1: [
    Q('Dans quelle région Jésus a-t-il vécu ?', 'en Judée et en Galilée, au Proche-Orient', ['en Gaule', 'en Égypte, à Alexandrie', 'en Grèce, à Athènes'], 'La Judée était sous le contrôle de Rome.'),
    Q('Comment appelle-t-on les récits de la vie de Jésus ?', 'les Évangiles', ['les Odyssées', 'les hiéroglyphes', 'les Annales'], 'Il y en a quatre dans la Bible chrétienne : Matthieu, Marc, Luc et Jean.'),
    Q('Le christianisme est une religion…', 'monothéiste', ['polythéiste', 'sans dieu', 'égyptienne'], 'Les chrétiens croient en un seul Dieu, comme les Juifs.')
  ], 2: [
    Q('Que fait l’empereur Constantin en 313 ?', 'Il autorise le christianisme.', ['Il fait arrêter Jésus.', 'Il interdit toutes les religions.', 'Il fonde Rome.'], 'C’est l’édit de Milan : chacun peut pratiquer sa religion.'),
    Q('Que veut dire « persécuter » ?', 'faire souffrir un groupe à cause de ses idées ou de sa religion', ['élire un chef', 'construire une église', 'voyager par bateau'], 'Certains empereurs ont fait arrêter et tuer des chrétiens.'),
    Q('Pourquoi les chrétiens étaient-ils mal vus par le pouvoir romain ?', 'Ils refusaient d’honorer l’empereur comme un dieu.', ['Ils refusaient de parler latin.', 'Ils étaient tous étrangers.', 'Ils voulaient un roi gaulois.'], 'Honorer l’empereur était un signe de fidélité à l’empire. Pour eux, seul Dieu pouvait être prié.'),
    Q('Quel rôle a joué Paul de Tarse ?', 'Il a voyagé pour faire connaître le christianisme.', ['Il a été le premier empereur chrétien.', 'Il a jugé Jésus.', 'Il a détruit le temple.'], 'Ses lettres aux communautés font partie de la Bible chrétienne.')
  ], 3: [
    Q('Range dans l’ordre : Théodose, mort de Jésus, Constantin.', 'mort de Jésus, Constantin, Théodose', ['Constantin, mort de Jésus, Théodose', 'Théodose, Constantin, mort de Jésus', 'mort de Jésus, Théodose, Constantin'], 'Vers 30, puis 313, puis la fin du 4e siècle.'),
    Q('Laquelle de ces phrases est une croyance, et pas un fait établi par les historiens ?', 'Jésus est ressuscité.', ['Il y avait des chrétiens à Rome au 1er siècle.', 'Constantin a autorisé le christianisme.', 'La Judée était sous le contrôle de Rome.'], 'Les chrétiens croient à la résurrection : c’est une question de foi. Les trois autres phrases s’appuient sur des sources.'),
    Q('Pourquoi la paix romaine a-t-elle aidé le christianisme à se répandre ?', 'On voyageait facilement sur les routes et sur la mer.', ['L’empereur payait les apôtres.', 'Tout le monde parlait hébreu.', 'Il n’y avait plus d’autres religions.'], 'Routes sûres, ports et langues communes : les idées circulent comme les marchandises.')
  ] } },

{ id: 'soie', titre: 'La route de la soie et la Chine des Han', indice: 'Deux grands empires au même moment, et des caravanes entre les deux.',
  lecon: [
    ['Un autre grand empire', 'Au moment de l’empire romain, la Chine est gouvernée par la dynastie des <b>Han</b>, de 206 avant J.-C. à 220 après J.-C. Elle compte près de 60 millions d’habitants, avec un empereur et des fonctionnaires, les <b>mandarins</b>.', D.temps([['Rome', 'autour de la Méditerranée'], ['Chine des Han', 'à l’autre bout de l’Asie', 1]])],
    ['La route de la soie', 'Ce n’est pas une seule route, mais un réseau de pistes, avec des <b>caravanes</b> de chameaux. La <b>soie</b> chinoise part vers l’ouest. L’or, le verre et le vin partent vers l’est. Les marchandises passent de main en main : peu de gens font tout le trajet.', ''],
    ['Des idées aussi', 'Avec les marchands voyagent des religions, comme le <b>bouddhisme</b> venu d’Inde, et des techniques. Les Chinois fabriquent du <b>papier</b> dès cette époque, et gardent longtemps le secret de la soie. In English : silk, trade, caravan.', '']
  ],
  autre: ['Pense à une course de relais', 'Aucun coureur ne fait tout le tour. Chacun passe le témoin au suivant. La soie voyage ainsi de Chang’an jusqu’à Rome, de marchand en marchand, et chacun ajoute son bénéfice : à l’arrivée, elle coûte une fortune.', ''],
  q: { 1: [
    Q('Quel tissu précieux vient de Chine dans l’Antiquité ?', 'la soie', ['le coton', 'la laine', 'le lin'], 'Il est fabriqué avec le fil du ver à soie.'),
    Q('Avec quel animal les caravanes traversent-elles les déserts d’Asie ?', 'le chameau', ['le renne', 'l’éléphant', 'le lama'], 'Le chameau d’Asie a deux bosses. Il supporte la soif, le chaud et le froid.'),
    Q('Sur quel continent se trouve la Chine ?', 'en Asie', ['en Afrique', 'en Europe', 'en Océanie'], 'La Chine est à l’est de l’Asie.')
  ], 2: [
    Q('Quelle dynastie gouverne la Chine au temps de l’empire romain ?', 'les Han', ['les Étrusques', 'les pharaons', 'les Babyloniens'], 'De 206 avant J.-C. à 220 après J.-C.'),
    Q('Qu’est-ce que la « route de la soie » ?', 'un réseau de pistes commerciales entre la Chine et la Méditerranée', ['une seule route pavée par les Romains', 'une rue de Rome', 'un fleuve chinois'], 'Plusieurs chemins, par les déserts et les montagnes, et aussi par la mer.'),
    Q('Que vendent surtout les Romains en échange de la soie ?', 'de l’or et du verre', ['du papier', 'du riz', 'du thé'], 'Le verre romain était très apprécié en Asie.'),
    Q('Quelle religion venue d’Inde arrive en Chine par ces routes ?', 'le bouddhisme', ['le christianisme', 'la religion des pharaons', 'la religion grecque'], 'Les idées voyagent avec les marchands et les moines.')
  ], 3: [
    Q('Pourquoi la soie coûte-t-elle si cher à Rome ?', 'Le trajet est long et chaque marchand prend un bénéfice.', ['Les Romains la fabriquent lentement.', 'Elle est faite en or.', 'L’empereur interdit d’en porter plus d’un mètre.'], 'Des milliers de kilomètres, de nombreux intermédiaires, et un secret de fabrication bien gardé.'),
    Q('Quel point commun y a-t-il entre Rome et la Chine des Han ?', 'Ce sont deux grands empires dirigés par un empereur.', ['On y parle latin.', 'Ils ont la même religion.', 'Ils sont voisins.'], 'Chacun a une armée, des routes et une administration. Mais ils se connaissent très mal.'),
    Q('On a trouvé du verre romain dans des tombes en Asie. Que peut-on en conclure ?', 'Des échanges reliaient ces régions.', ['Des légions romaines ont conquis la Chine.', 'Les Chinois ont fondé Rome.', 'Le verre vient de la Lune.'], 'L’objet a pu passer par de nombreuses mains : il prouve un échange, pas une conquête.')
  ] } }
);

GEO_6E.push(
{ id: 'littoraux', titre: 'Habiter les littoraux', indice: 'Littoral = bord de mer. Demande-toi à quoi il sert : port et usines, ou plages et vacances ?',
  lecon: [
    ['Le bord de mer attire', 'Un <b>littoral</b> est l’espace où la terre et la mer se rencontrent. Une grande partie de l’humanité vit à moins de 100 km des côtes. Certains littoraux sont très peuplés, d’autres sont presque vides.', ''],
    ['Le littoral industrialo-portuaire', 'De grands ports, des <b>conteneurs</b>, des usines et des raffineries : on décharge et on transforme sur place. Exemples : <b>Rotterdam</b> aux Pays-Bas, <b>Shanghai</b> en Chine. Ces espaces gagnent parfois du terrain sur la mer : ce sont des <b>polders</b> ou des <b>terre-pleins</b>.', D.temps([['navire', 'apporte des conteneurs'], ['port', 'décharge et trie'], ['usine', 'transforme', 1]])],
    ['Le littoral touristique', 'Plages, hôtels, ports de plaisance : on y vient pour les loisirs. Cela crée des emplois, mais aussi des <b>conflits</b> : trop de béton, manque d’eau, plages qui reculent. On peut protéger la côte, comme le fait le <b>Conservatoire du littoral</b> en France. In English : coast, harbour, seaside resort.', '']
  ],
  autre: ['Regarde deux photos', 'Photo 1 : des grues, des conteneurs, des cargos. C’est un littoral industrialo-portuaire. Photo 2 : des parasols, des hôtels, des voiliers. C’est un littoral touristique. Cherche toujours à quoi servent les bâtiments.', ''],
  q: { 1: [
    Q('Qu’est-ce qu’un littoral ?', 'l’espace au contact de la terre et de la mer', ['le sommet d’une montagne', 'le centre d’une ville', 'le bord d’un lac gelé'], 'On dit aussi la côte ou le bord de mer.'),
    Q('À quoi sert un conteneur ?', 'à transporter des marchandises', ['à loger des touristes', 'à pêcher', 'à protéger la plage'], 'C’est une grande boîte en métal qui passe du bateau au camion ou au train.'),
    Q('Sur une photo, tu vois des hôtels, des parasols et des voiliers. Quel littoral est-ce ?', 'un littoral touristique', ['un littoral industrialo-portuaire', 'un littoral agricole', 'un littoral polaire'], 'Tout est fait pour les loisirs et les vacances.')
  ], 2: [
    Q('Que veut dire « industrialo-portuaire » ?', 'avec des usines et un port', ['avec des plages et des hôtels', 'avec des champs et des fermes', 'avec des parcs naturels'], 'Industrialo vient d’industrie, portuaire vient de port.'),
    Q('Quel est le plus grand port d’Europe ?', 'Rotterdam, aux Pays-Bas', ['Paris, en France', 'Rome, en Italie', 'Madrid, en Espagne'], 'Il se trouve à l’embouchure du Rhin. Madrid est loin de la mer, et Paris n’est pas un port maritime.'),
    Q('Comment appelle-t-on un terrain gagné sur la mer ?', 'un polder', ['un atoll', 'un glacier', 'un delta'], 'On construit des digues, puis on retire l’eau. Les Pays-Bas en ont beaucoup.'),
    Q('Quel problème le tourisme peut-il créer sur une côte sèche ?', 'un manque d’eau', ['un manque de soleil', 'un manque de routes maritimes', 'un excès de neige'], 'Hôtels, piscines et golfs consomment beaucoup d’eau, surtout en été.'),
    Q('À quoi sert le Conservatoire du littoral, en France ?', 'à protéger des côtes de la construction', ['à construire des hôtels', 'à vendre du poisson', 'à diriger les ports'], 'Il achète des terrains au bord de la mer pour qu’ils restent naturels.')
  ], 3: [
    Q('Pourquoi installe-t-on des raffineries et des usines juste à côté d’un port ?', 'pour transformer les produits dès leur arrivée', ['pour avoir une belle vue', 'pour éviter la pluie', 'pour être loin des clients'], 'On évite un transport de plus : le pétrole ou le minerai est utilisé sur place.'),
    Q('Un village de pêcheurs devient une station balnéaire. Quel habitant peut être mécontent ?', 'celui qui ne peut plus payer son loyer', ['celui qui ouvre un hôtel', 'celui qui loue des voiliers', 'celui qui vend des glaces'], 'Quand beaucoup de touristes arrivent, les logements deviennent plus chers.'),
    Q('Le niveau de la mer monte peu à peu. Quel littoral est le plus menacé ?', 'une côte basse et sableuse', ['une haute falaise', 'une montagne au bord de l’eau', 'un plateau à 300 m d’altitude'], 'Une côte basse est vite inondée, et le sable est emporté par les vagues.'),
    Q('Quel point commun y a-t-il entre Shanghai et Rotterdam ?', 'Ce sont deux très grands ports reliés au monde entier.', ['Ce sont deux stations de ski.', 'Ce sont deux capitales.', 'Ce sont deux îles désertes.'], 'Les mêmes conteneurs y passent. Les capitales sont Pékin et Amsterdam.')
  ] } }
);

FRISE.push(
  ['La fondation légendaire de Rome', -753, 'en 753 avant J.-C., selon la légende', 'rome', 1, 'Romulus, la louve et un beau récit.'], ['Le début de la République romaine', -509, 'en 509 avant J.-C., selon la tradition', 'rome', 2, 'Les Romains chassent leur dernier roi.'],
  ['Le premier temple de Jérusalem est détruit', -587, 'en 587 avant J.-C.', 'monotheisme', 2, 'Par les Babyloniens.'], ['La bataille d’Alésia', -52, 'en 52 avant J.-C.', 'empire', 1, 'César bat Vercingétorix.'],
  ['Auguste devient le premier empereur', -27, 'en 27 avant J.-C.', 'empire', 2, 'La République laisse la place à l’Empire.'], ['L’inauguration du Colisée', 80, 'en 80 après J.-C.', 'empire', 2, 'Environ 50\u202f000 places.'],
  ['Presque tous les hommes libres deviennent citoyens romains', 212, 'en 212 après J.-C.', 'empire', 3, 'C’est l’édit de Caracalla.'], ['Constantin autorise le christianisme', 313, 'en 313 après J.-C.', 'chretiens', 2, 'Fin des persécutions.'],
  ['La dynastie des Han arrive au pouvoir en Chine', -206, 'en 206 avant J.-C.', 'soie', 2, 'Elle gouverne environ 400 ans.']
);

Object.assign(BD, {
  'histoire.rome': ['Rome a été fondée par un bébé élevé par une louve. C’est dans tous les livres !', 'Dans tous les livres de légendes, oui. Et dans le sol, on trouve quoi ?'],
  'histoire.monotheisme': ['Mono, poly… Je m’y perds. Il y a combien de dieux, à la fin ?', 'Ça dépend du peuple. Et le début du mot te donne la réponse.'],
  'histoire.empire': ['Jules César, le plus grand des empereurs !', 'Petit problème : il n’a jamais été empereur.'],
  'histoire.chretiens': ['Les Romains ont toujours été chrétiens, non ?', 'Demande à ceux qu’on a jetés en prison pour ça.'],
  'histoire.soie': ['Je vais à Rome livrer un foulard. Je reviens pour le dîner !', 'Vu la distance, compte plutôt une année. Prends un chameau.'],
  'geo.littoraux': ['Le bord de mer, c’est pour les vacances. Point.', 'Dis ça à la grue qui décharge 10\u202f000 conteneurs.']
});
Object.assign(PLUS, {
  'histoire.rome': ['<b>Deux frères, une louve, un mur.</b> La légende commence par un crime.', 'Selon la légende, Rémus saute par-dessus le mur de Romulus pour se moquer de lui. Romulus le tue. Les Romains n’ont pas caché ce meurtre : ils en ont fait le début de leur histoire.'],
  'histoire.monotheisme': ['<b>Et si tous tes voisins avaient vingt dieux, et toi un seul ?</b>', 'Les manuscrits de la mer Morte, trouvés à partir de 1947 par un jeune berger, sont parmi les plus anciens textes de la Bible connus. Certains ont plus de 2\u202f000 ans.'],
  'histoire.empire': ['<b>Un empire grand comme un continent,</b> tenu par des routes et des légions.', 'Le mot « salaire » vient du latin <i>salarium</i>, lié au sel. Et le mois d’août porte le nom d’Auguste.'],
  'histoire.chretiens': ['<b>De religion interdite à religion officielle,</b> en moins de 400 ans.', 'À Rome, des chrétiens enterraient leurs morts dans des galeries souterraines, les catacombes. On y voit encore des poissons dessinés, un de leurs signes.'],
  'histoire.soie': ['<b>Un secret bien gardé :</b> un fil fabriqué par une chenille.', 'D’après un récit ancien, des moines auraient rapporté des œufs de vers à soie cachés dans leurs bâtons, vers 550. L’Europe a alors pu fabriquer sa propre soie.'],
  'geo.littoraux': ['<b>Port géant ou plage de rêve ?</b> Parfois, les deux se battent pour la même côte.', 'Un très grand porte-conteneurs mesure environ 400 m : plus que la hauteur de la tour Eiffel, qui fait 330 m.']
});
Object.assign(AVANT, { 'histoire.rome': 'histoire.grecs', 'histoire.monotheisme': 'histoire.ecriture', 'histoire.empire': 'histoire.rome', 'histoire.chretiens': 'histoire.empire', 'histoire.soie': 'histoire.empire', 'geo.littoraux': 'geo.metropoles' });
