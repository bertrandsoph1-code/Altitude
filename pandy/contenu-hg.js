'use strict';
/* Histoire et géographie, CM1. Programme de cycle 3 au BO n° 22 du 28/05/2026, appliqué en CM1 à la rentrée 2026. */
const HISTOIRE_CM1 = [
{ id: 'reperes', titre: 'Se repérer dans le temps', indice: 'Pour trouver le siècle, prends le nombre de centaines et ajoute 1 : 1515, c’est 15 + 1, donc le 16e siècle.',
  lecon: [
    ['Les siècles', 'Un siècle dure <b>100 ans</b>. Le 1er siècle va de l’an 1 à l’an 100. 1515 est au <b>16e siècle</b>, et 1789 au <b>18e siècle</b>.', ''],
    ['Les grandes périodes', 'Le <b>Moyen Âge</b> va de 476 à 1492. Ensuite viennent les <b>Temps modernes</b>, jusqu’à la Révolution de 1789.', D.temps([['476', 'début du Moyen Âge'], ['1492', 'fin du Moyen Âge'], ['1789', 'la Révolution', 1]])],
    ['Chiffres romains', 'On écrit souvent les siècles avec des lettres : V = 5, X = 10, I = 1. XVI = 16 et XVIII = 18. IX, c’est 10 moins 1 : 9.', '']
  ],
  autre: ['Pense à ton âge', 'Un bébé de 6 mois est dans sa 1re année, alors qu’il a 0 an. De même, en l’an 50, on est dans le 1er siècle. Voilà pourquoi on ajoute 1.', ''],
  q: { 1: [
    Q('Combien d’années y a-t-il dans un siècle ?', '100 ans', ['10 ans', '1\u202f000 ans', '50 ans'], 'Un siècle : 100 ans. Un millénaire : 1\u202f000 ans.'),
    Q('Quel événement est le plus ancien ?', 'celui de 1214', ['celui de 1515', 'celui de 1789', 'celui de 1610'], 'Le plus petit nombre est le plus ancien.')
  ], 2: [
    h => { const a = h.n(11, 19) * 100 + h.n(2, 98), s = Math.floor(a / 100) + 1; return num(`Dans quel siècle se trouve l’année <b>${a}</b> ? Écris seulement le nombre.`, s, `${Math.floor(a / 100)} centaines, plus 1 : c’est le ${s}e siècle.`); },
    Q('Quelles dates marquent le début et la fin du Moyen Âge ?', '476 et 1492', ['476 et 1789', '1492 et 1789', '1214 et 1515'], 'De 476, fin de l’Empire romain d’Occident, à 1492, voyage de Christophe Colomb.'),
    h => { const [r, n] = h.parmi([['XII', 12], ['XIII', 13], ['XV', 15], ['XVI', 16], ['XVII', 17], ['XVIII', 18], ['XI', 11]]); return num(`Écris en chiffres : le <b>${r}</b>e siècle.`, n, `X = 10, V = 5, I = 1. ${r} = ${n}.`); }
  ], 3: [
    h => { const s = h.n(12, 20); return num(`Quelle est la <b>première année</b> du ${s}e siècle ?`, (s - 1) * 100 + 1, `${s - 1} siècles complets, c’est ${(s - 1) * 100} ans. Le suivant commence en ${(s - 1) * 100 + 1}.`); },
    Q('« Mon château est le plus beau du monde », écrit un seigneur. Pourquoi l’historien reste-t-il prudent ?', 'Le seigneur parle de lui, il peut exagérer.', ['Les seigneurs ne savaient jamais écrire.', 'Les châteaux étaient tous pareils.', 'Un texte ancien est toujours faux.'], 'On se demande qui écrit et pourquoi, puis on compare avec d’autres sources.')
  ] } },

{ id: 'moyenage', titre: 'Vivre au Moyen Âge', indice: 'Pense à trois groupes : ceux qui combattent, ceux qui prient, ceux qui travaillent la terre.',
  lecon: [
    ['La seigneurie', 'Le <b>seigneur</b> possède des terres et un <b>château</b>. Les paysans cultivent ces terres. Ils lui doivent une partie des récoltes et des jours de travail gratuit : la <b>corvée</b>.', ''],
    ['L’Église partout', 'La <b>paroisse</b> réunit les habitants autour d’une église. Ils versent la <b>dîme</b>, une part de la récolte. L’Église aide les pauvres, soigne et enseigne.', ''],
    ['Roman ou gothique ?', '<b>Art roman</b> : murs épais, petites fenêtres, arcs ronds. <b>Art gothique</b> : murs hauts, grands vitraux, arcs pointus, comme à Notre-Dame de Paris.', D.tableau([['', 'arcs', 'fenêtres'], ['roman', 'ronds', 'petites'], ['gothique', 'pointus', 'grandes']])],
    ['La ville', 'Les villes grandissent aux 12e et 13e siècles. Artisans et marchands s’y installent, avec des <b>marchés</b> et de grandes <b>foires</b>.', '']
  ],
  autre: ['Imagine ta journée', 'Tu es un enfant de paysans en 1200. Tu te lèves avec le soleil, tu gardes les cochons, tu entends la cloche de l’église. Ton père part réparer le chemin du seigneur, sans être payé : c’est la corvée.', ''],
  q: { 1: [
    Q('Qui habite le château ?', 'le seigneur', ['les paysans', 'les moines', 'les marchands'], 'Le seigneur y vit avec sa famille et ses soldats.'),
    Q('Que font la plupart des gens au Moyen Âge ?', 'Ils travaillent la terre.', ['Ils sont chevaliers.', 'Ils sont marchands.', 'Ils sont moines.'], 'La grande majorité des habitants sont des paysans.')
  ], 2: [
    Q('Qu’est-ce que la corvée ?', 'un travail gratuit fait pour le seigneur', ['un impôt versé à l’Église', 'une fête au château', 'un repas de chevaliers'], 'Réparer un pont, entretenir le château : le paysan n’est pas payé.'),
    Q('À qui verse-t-on la dîme ?', 'à l’Église', ['au marchand', 'au chevalier', 'aux paysans'], 'C’est une part des récoltes, pour l’Église.'),
    Q('De grands vitraux, des arcs pointus, des murs très hauts : quel art est-ce ?', 'l’art gothique', ['l’art roman', 'l’art grec', 'l’art de la Renaissance'], 'Notre-Dame de Paris est une cathédrale gothique.'),
    Q('Où vivent et prient les moines ?', 'dans une abbaye', ['dans un château', 'dans une foire', 'dans une mairie'], 'L’abbaye de Cluny était l’une des plus puissantes.')
  ], 3: [
    Q('Pourquoi les châteaux de pierre ont-ils des tours et des murs épais ?', 'pour se défendre et montrer la puissance du seigneur', ['pour garder la chaleur', 'pour ressembler aux églises', 'parce que le bois n’existait plus'], 'Le château protège et impressionne.'),
    Q('Une église a des murs épais, des arcs ronds et elle est sombre. Pourquoi est-elle sombre ?', 'Ses fenêtres sont petites : c’est l’art roman.', ['Elle n’est pas finie.', 'C’est l’art gothique.', 'On n’aimait pas la lumière.'], 'Les murs portent le toit : de grandes ouvertures les auraient fragilisés.'),
    Q('À quoi sert une foire au 13e siècle ?', 'à vendre et acheter des produits venus de loin', ['à faire des manèges', 'à choisir le seigneur', 'à rendre la justice'], 'Des marchands de toute l’Europe s’y retrouvaient.'),
    Q('Pourquoi beaucoup de villes du Moyen Âge sont-elles entourées de remparts ?', 'pour se protéger', ['pour arrêter le vent', 'pour faire de l’ombre', 'pour garder les animaux sauvages'], 'Ces murs protègent les habitants. On entre et on sort par des portes gardées.'),
    Q('Qui vit surtout dans la ville du Moyen Âge, plutôt qu’à la campagne ?', 'les artisans et les marchands', ['les laboureurs', 'les bergers', 'les bûcherons'], 'En ville, on fabrique et on vend. À la campagne, on cultive et on élève des animaux.')
  ] } },

{ id: 'rois', titre: 'François Ier, Henri IV, Louis XIV', indice: 'Trois rois, trois idées : les artistes, la paix, le pouvoir absolu.',
  lecon: [
    ['François Ier, l’ami des artistes', 'Roi de <b>1515 à 1547</b>, il est <b>mécène</b> : il aide les artistes. Il invite <b>Léonard de Vinci</b>, qui vit en France de 1516 à 1519. La <b>Renaissance</b> arrive d’Italie.', ''],
    ['Henri IV, le roi de la paix', 'Catholiques et <b>protestants</b> se font la guerre. En <b>1598</b>, Henri IV signe l’<b>édit de Nantes</b> : les protestants peuvent pratiquer leur religion dans certaines conditions.', ''],
    ['Louis XIV, le Roi-Soleil', 'Il règne de <b>1643 à 1715</b>. Il décide de tout : c’est la <b>monarchie absolue</b>. À <b>Versailles</b>, il montre sa puissance et surveille les nobles.', D.temps([['1515', 'François Ier'], ['1598', 'édit de Nantes'], ['1643', 'Louis XIV', 1]])],
    ['Trois ordres', 'La société est divisée en <b>clergé</b>, <b>noblesse</b> et <b>tiers état</b>. Le tiers état, surtout des paysans, est de loin le plus nombreux et paie presque tous les impôts.', '']
  ],
  autre: ['Pense à trois cartes', 'François Ier tient un pinceau. Henri IV tient un traité de paix. Louis XIV tient un soleil. Un objet par roi, et tu ne les mélanges plus.', ''],
  q: { 1: [
    Q('Quel roi a fait construire le grand château de Versailles ?', 'Louis XIV', ['François Ier', 'Henri IV', 'Charlemagne'], 'Il a transformé un petit château en immense palais.'),
    Q('Quel artiste italien François Ier a-t-il invité en France ?', 'Léonard de Vinci', ['Molière', 'Christophe Colomb', 'Magellan'], 'Il est arrivé avec la Joconde dans ses bagages.')
  ], 2: [
    Q('Que permet l’édit de Nantes, en 1598 ?', 'Les protestants peuvent pratiquer leur religion, sous conditions.', ['Tout le monde peut voter.', 'Les paysans ne paient plus d’impôts.', 'Le roi doit quitter Versailles.'], 'Henri IV veut ramener la paix après les guerres de religion.'),
    Q('Qu’est-ce qu’un mécène ?', 'une personne qui aide les artistes', ['un soldat du roi', 'un peintre italien', 'un prêtre'], 'François Ier paie des artistes et leur commande des œuvres.'),
    Q('Qui fait partie du tiers état ?', 'les paysans, les artisans et les marchands', ['les prêtres et les moines', 'les ducs et les comtes', 'le roi et sa famille'], 'Le tiers état réunit tous ceux qui ne sont ni nobles ni membres du clergé.'),
    Q('Que veut dire « monarchie absolue » ?', 'Le roi a tous les pouvoirs.', ['Le roi est élu.', 'Il y a deux rois.', 'Les nobles commandent le roi.'], 'Il fait les lois, il juge et il dirige l’armée.')
  ], 3: [
    Q('Pourquoi Louis XIV fait-il venir les nobles à Versailles ?', 'pour les surveiller et les rendre dépendants de lui', ['pour leur donner le pouvoir', 'parce qu’il s’ennuie', 'pour cultiver les jardins'], 'Un noble occupé à plaire au roi ne prépare pas de révolte.'),
    Q('Range ces rois du plus ancien au plus récent.', 'François Ier, Henri IV, Louis XIV', ['Henri IV, François Ier, Louis XIV', 'Louis XIV, Henri IV, François Ier', 'François Ier, Louis XIV, Henri IV'], '1515, puis 1589, puis 1643.'),
    h => { const [n, a, b] = h.parmi([['François Ier', 1515, 1547], ['Henri IV', 1589, 1610], ['Louis XIV', 1643, 1715]]); return num(`${n} est roi de ${a} à ${b}. Combien d’années dure son règne ?`, b - a, `${b} − ${a} = ${b - a} ans.`); }
  ] } },

{ id: 'explorations', titre: 'Explorations et colonies', indice: 'Les Européens cherchent des routes vers l’Asie et des richesses. Demande-toi qui en profite, et qui en souffre.',
  lecon: [
    ['Partir loin', 'Avec la <b>boussole</b>, de meilleures <b>cartes</b> et la <b>caravelle</b>, un navire rapide, les Européens osent le grand large. Ils cherchent des épices, de l’or et une nouvelle route vers l’Asie.', ''],
    ['Deux voyages', 'En <b>1492</b>, <b>Christophe Colomb</b> arrive en Amérique, mais croit être en Asie. De <b>1519 à 1522</b>, l’expédition de <b>Magellan</b> fait le premier tour du monde. Magellan meurt avant la fin.', D.temps([['1492', 'Colomb en Amérique'], ['1519', 'départ de Magellan'], ['1522', 'retour de l’expédition', 1]])],
    ['La conquête', 'Espagnols et Portugais créent des <b>empires coloniaux</b>. Beaucoup d’<b>Amérindiens</b> meurent, à cause des maladies venues d’Europe, des guerres et du travail forcé.', ''],
    ['L’esclavage', 'Des millions d’Africains sont capturés, vendus et emmenés de force en Amérique : c’est la <b>traite</b>. Ils travaillent dans des <b>plantations</b>, sans liberté et sous la violence. En 1685, le « <b>Code noir</b> » fixe les règles de cet esclavage dans les colonies françaises.', '']
  ],
  autre: ['Regarde ton assiette', 'Tomate, pomme de terre, maïs, chocolat : ces aliments viennent d’Amérique. Avant 1492, personne en Europe n’avait goûté de frites ! Mais derrière le sucre des colonies, il y avait le travail forcé des esclaves.', ''],
  q: { 1: [
    Q('En quelle année Christophe Colomb arrive-t-il en Amérique ?', '1492', ['1515', '1789', '476'], 'C’est aussi la date choisie pour la fin du Moyen Âge.'),
    Q('À quoi sert une boussole ?', 'à trouver le nord', ['à mesurer la vitesse', 'à lire l’heure', 'à prévoir la pluie'], 'Son aiguille aimantée indique le nord, même sans étoiles.')
  ], 2: [
    Q('Quel aliment vient d’Amérique ?', 'la pomme de terre', ['le blé', 'la pomme', 'la carotte'], 'Comme la tomate, le maïs et le cacao.'),
    Q('Pourquoi beaucoup d’Amérindiens sont-ils morts après l’arrivée des Européens ?', 'à cause des maladies, des guerres et du travail forcé', ['à cause du froid', 'à cause d’un volcan', 'parce qu’ils sont partis en Europe'], 'Leur corps ne connaissait pas des maladies comme la variole.'),
    Q('Qu’est-ce que la traite des esclaves ?', 'capturer et vendre des êtres humains', ['échanger des épices', 'élever des chevaux', 'dessiner des cartes'], 'Des millions d’Africains ont été déportés en Amérique.'),
    Q('Qui dirigeait l’expédition qui a fait le premier tour du monde ?', 'Magellan', ['Christophe Colomb', 'Louis XIV', 'François Ier'], 'Il est mort en route. Une partie de son équipage est rentrée en 1522.')
  ], 3: [
    Q('Que cultivaient les esclaves dans de nombreuses plantations ?', 'la canne à sucre', ['le blé', 'la vigne', 'le riz et les olives'], 'Le sucre était ensuite vendu très cher en Europe.'),
    Q('Dans le commerce triangulaire, quels continents sont reliés ?', 'l’Europe, l’Afrique et l’Amérique', ['l’Europe, l’Asie et l’Océanie', 'l’Afrique, l’Asie et l’Europe', 'l’Amérique, l’Asie et l’Afrique'], 'Des marchandises vers l’Afrique, des captifs vers l’Amérique, du sucre vers l’Europe.'),
    Q('Pourquoi Colomb appelle-t-il les habitants « Indiens » ?', 'Il croit être arrivé en Asie, près des Indes.', ['Ils viennent d’Inde.', 'C’est le nom qu’ils se donnent.', 'Il parle indien.'], 'Il cherchait une route vers l’Asie par l’ouest.')
  ] } },

{ id: 'revolution', titre: '1789, la Révolution', indice: 'Suis les mois : mai, juillet, août, octobre.',
  lecon: [
    ['Un pays en colère', 'Le pain est cher, le royaume est endetté et le tiers état paie presque tous les impôts. Des philosophes des <b>Lumières</b>, comme Voltaire ou Rousseau, défendent la liberté et la raison.', ''],
    ['Le printemps', 'Dans les <b>cahiers de doléances</b>, les Français écrivent leurs plaintes. En mai, le roi <b>Louis XVI</b> réunit les <b>États généraux</b>.', ''],
    ['L’été', '<b>14 juillet</b> : prise de la Bastille. <b>Nuit du 4 août</b> : fin des privilèges. <b>26 août</b> : Déclaration des droits de l’homme et du citoyen.', D.temps([['mai', 'États généraux'], ['14 juillet', 'la Bastille'], ['4 août', 'fin des privilèges'], ['26 août', 'Déclaration des droits', 1]])],
    ['Les femmes en marche', 'Les <b>5 et 6 octobre</b>, des milliers de Parisiennes marchent jusqu’à Versailles pour réclamer du pain. Elles ramènent le roi à Paris.', '']
  ],
  autre: ['Pense à des règles injustes', 'Dans un jeu, deux joueurs sur cent ne paient jamais, et les autres paient pour eux. Un jour, tout le monde réclame de nouvelles règles, les mêmes pour tous. C’est l’idée de 1789.', ''],
  q: { 1: [
    Q('Que se passe-t-il le 14 juillet 1789 ?', 'la prise de la Bastille', ['la mort de Louis XIV', 'l’arrivée de Colomb en Amérique', 'l’édit de Nantes'], 'Une prison de Paris, symbole du pouvoir du roi.'),
    Q('Qui est le roi de France en 1789 ?', 'Louis XVI', ['Louis XIV', 'Henri IV', 'François Ier'], 'Louis XIV est mort en 1715, bien avant.')
  ], 2: [
    Q('Que décide-t-on dans la nuit du 4 août 1789 ?', 'la fin des privilèges', ['la prise de la Bastille', 'la construction de Versailles', 'le retour des seigneurs'], 'La noblesse et le clergé perdent leurs avantages.'),
    Q('Qu’est-ce qu’un cahier de doléances ?', 'un cahier où les habitants écrivent leurs plaintes', ['le journal du roi', 'un livre de recettes', 'la liste des soldats'], 'On les a écrits au printemps 1789.'),
    Q('« Les hommes naissent et demeurent libres et égaux en droits. » D’où vient cette phrase ?', 'de la Déclaration des droits de 1789', ['de l’édit de Nantes', 'd’une lettre de Louis XIV', 'du Code noir'], 'C’est l’article premier, adopté en août 1789.'),
    Q('Pourquoi des femmes marchent-elles vers Versailles en octobre 1789 ?', 'pour réclamer du pain au roi', ['pour visiter le château', 'pour fêter le roi', 'pour voter'], 'Le pain manquait et coûtait très cher.')
  ], 3: [
    Q('Range ces événements de 1789 dans l’ordre.', 'États généraux, Bastille, fin des privilèges, marche des femmes', ['Bastille, États généraux, marche des femmes, fin des privilèges', 'fin des privilèges, Bastille, États généraux, marche des femmes', 'marche des femmes, États généraux, Bastille, fin des privilèges'], 'Mai, 14 juillet, 4 août, 5 et 6 octobre.'),
    Q('Qu’est-ce qui change avec la fin de la société d’ordres ?', 'La loi est la même pour tous, en principe.', ['Tout le monde devient riche.', 'Le clergé commande.', 'Les paysans deviennent nobles.'], 'On parle d’égalité devant la loi. En réalité, les femmes ne votent pas et l’esclavage continue.'),
    Q('Que défendent les philosophes des Lumières ?', 'la liberté et la raison', ['le pouvoir absolu du roi', 'les privilèges des nobles', 'les guerres de religion'], 'Diderot et d’Alembert ont aussi dirigé une grande Encyclopédie.')
  ] } }
];

const GEO_CM1 = [
{ id: 'nourrir', titre: 'Se nourrir dans le monde', indice: 'Demande-toi d’où vient l’aliment, qui le transforme, et qui peut l’acheter.',
  lecon: [
    ['On ne mange pas pareil partout', 'Riz en Asie, maïs au Mexique, mil ou manioc dans beaucoup de pays d’Afrique, pain en Europe. Le climat et les habitudes comptent.', ''],
    ['Du champ à l’assiette', 'Un <b>produit agricole</b> sort de la ferme : lait, blé, fraise. Un <b>produit transformé</b> passe par une usine ou un atelier : yaourt, biscuit, confiture.', D.temps([['la ferme', 'le lait'], ['l’usine', 'le yaourt'], ['le magasin', 'la vente', 1]])],
    ['Trop ou pas assez', 'La <b>sous-nutrition</b>, c’est ne pas manger assez. La <b>malnutrition</b>, c’est mal manger : il manque des vitamines, ou il y a trop de gras et de sucre.', '']
  ],
  autre: ['Suis une fraise', 'Cueillie dans un champ, elle part en camion. Elle est vendue telle quelle, ou devient confiture dans une usine. À chaque étape, des gens travaillent.', ''],
  q: { 1: [
    Q('Lequel est un produit agricole, non transformé ?', 'une pomme', ['un biscuit', 'un yaourt', 'une pizza'], 'La pomme vient directement du verger.'),
    Q('Quelle céréale est la plus mangée dans beaucoup de pays d’Asie ?', 'le riz', ['le seigle', 'l’avoine', 'l’orge'], 'Le riz pousse bien là où il fait chaud et humide.')
  ], 2: [
    Q('Range les étapes de la fabrication d’un yaourt.', 'ferme, laiterie, camion, magasin', ['magasin, ferme, laiterie, camion', 'laiterie, ferme, magasin, camion', 'camion, magasin, ferme, laiterie'], 'Le lait vient de la ferme, puis il est transformé, transporté et vendu.'),
    Q('Que veut dire « sous-nutrition » ?', 'ne pas avoir assez à manger', ['manger trop de sucre', 'manger sous la table', 'manger trop vite'], 'Des centaines de millions de personnes en souffrent dans le monde.'),
    Q('Avec quoi fait-on la farine de ton pain, le plus souvent ?', 'du blé', ['du riz', 'du lait', 'des pommes de terre'], 'Le blé est moulu au moulin, puis le boulanger fait la pâte.')
  ], 3: [
    Q('Le monde produit beaucoup de nourriture. Pourquoi des gens ont-ils encore faim ?', 'à cause de la pauvreté, des guerres et des sécheresses', ['parce qu’ils n’aiment pas manger', 'parce qu’il n’y a plus de champs', 'parce que les magasins sont fermés'], 'La nourriture existe, mais elle est mal répartie.'),
    Q('Une personne mange beaucoup, mais surtout des sodas et des gâteaux. Elle risque :', 'la malnutrition', ['la sous-nutrition seulement', 'rien du tout', 'une panne d’électricité'], 'Malnutrition veut dire « mal nourri », même avec de grosses quantités.')
  ] } },
{ id: 'inegalites', titre: 'Les inégalités dans le monde', indice: 'Compare deux pays : l’eau, l’école, les médecins. Tout le monde y a-t-il accès de la même façon ?',
  lecon: [
    ['Le tour du monde', 'On partage le monde en grandes régions : Afrique du Nord, dont le Maghreb, et Afrique <b>subsaharienne</b> ; Moyen-Orient ; Asie du Sud, de l’Est et du Sud-Est ; Amérique du Nord et du Sud ; Europe ; Océanie.', ''],
    ['L’eau', 'Dans certains pays, on ouvre le robinet. Ailleurs, il faut marcher longtemps jusqu’à un puits. Ce sont souvent les femmes et les enfants qui portent l’eau.', ''],
    ['L’école et la santé', 'Quand un enfant va chercher l’eau ou doit travailler, il manque l’école. Les <b>inégalités</b> s’additionnent. Il y en a aussi à l’intérieur d’un même pays.', '']
  ],
  autre: ['Imagine deux matins', 'Inès remplit son verre au robinet et part à l’école. Amina marche une heure pour remplir un bidon, et arrive en retard. Même âge, mêmes envies, pas les mêmes chances.', ''],
  q: { 1: [
    Q('Sur quel continent se trouve la France ?', 'l’Europe', ['l’Asie', 'l’Océanie', 'l’Amérique'], 'La France a aussi des territoires sur d’autres continents, comme la Guyane en Amérique.'),
    Q('Quel grand pays se trouve en Océanie ?', 'l’Australie', ['le Brésil', 'l’Égypte', 'le Japon'], 'Le Brésil est en Amérique du Sud, l’Égypte en Afrique, le Japon en Asie.')
  ], 2: [
    Q('Que veut dire « inégalités » ?', 'Tout le monde n’a pas les mêmes chances ni les mêmes richesses.', ['Tous les pays sont pareils.', 'Il fait plus chaud au sud.', 'Les pays ont des drapeaux différents.'], 'Par exemple pour l’eau, l’école ou la santé.'),
    Q('Le Maroc, l’Algérie et la Tunisie forment :', 'le Maghreb', ['l’Asie du Sud-Est', 'l’Afrique subsaharienne', 'l’Océanie'], 'Le Maghreb est en Afrique du Nord.'),
    Q('Où se trouve l’Afrique subsaharienne ?', 'au sud du désert du Sahara', ['au nord du Sahara', 'en Asie', 'en Amérique du Sud'], '« Sub » veut dire « sous » : sous le Sahara, sur la carte.')
  ], 3: [
    Q('Un puits est construit dans un village. Pourquoi plus d’enfants vont-ils à l’école ?', 'Ils passent moins de temps à chercher l’eau.', ['L’école est dans le puits.', 'L’eau remplace les repas.', 'Le maître habite près du puits.'], 'L’accès à l’eau change aussi la santé et l’école.'),
    Q('Quelle phrase est juste ?', 'Il y a des riches et des pauvres dans tous les pays.', ['Tous les habitants d’un pays riche sont riches.', 'Il n’y a pas de ville en Afrique.', 'Les inégalités n’existent qu’en Asie.'], 'Les inégalités existent entre les pays et à l’intérieur de chaque pays.'),
    Q('Le Japon et la Chine se trouvent :', 'en Asie de l’Est', ['en Asie du Sud-Est', 'en Océanie', 'en Amérique du Nord'], 'La Thaïlande et le Vietnam, eux, sont en Asie du Sud-Est.')
  ] } },
{ id: 'deplacer', titre: 'Se déplacer', indice: 'Regarde la distance, puis le temps. Un moyen de transport va avec une installation : train et gare, avion et aéroport.',
  lecon: [
    ['Deux façons de mesurer', 'Une distance se mesure en <b>kilomètres</b>, mais aussi en <b>temps</b> : « l’école est à 10 minutes ». Avec un transport plus rapide, c’est moins loin en temps !', ''],
    ['À chacun son installation', 'Le train a besoin de rails et d’une <b>gare</b>, le bateau d’un <b>port</b>, l’avion d’un <b>aéroport</b>, le métro de <b>stations</b>. On les appelle des <b>infrastructures</b>.', D.tableau([['train', 'gare'], ['bateau', 'port'], ['avion', 'aéroport']])],
    ['Choisir', 'Pour 500 m, la marche. Pour 3 km, le vélo ou le bus. Pour 400 km, le train. Pour traverser un océan, l’avion. Marcher et pédaler ne polluent presque pas.', '']
  ],
  autre: ['Pense à ton trajet', 'À pied, tu fais environ 4 ou 5 km en une heure. À vélo, environ 15 km. En voiture sur l’autoroute, plus de 100 km. Le même temps, mais pas la même distance.', ''],
  q: { 1: [
    Q('Où prend-on le train ?', 'à la gare', ['au port', 'à l’aéroport', 'à l’arrêt de bus'], 'Train et gare, bateau et port, avion et aéroport.'),
    Q('Quel moyen de transport choisis-tu pour aller à 400 mètres ?', 'la marche', ['l’avion', 'le train à grande vitesse', 'le bateau'], '400 m, c’est environ 5 minutes à pied.')
  ], 2: [
    h => { const v = h.parmi([4, 15, 90, 300]), t = h.n(2, 4), n = { 4: 'marcheuse', 15: 'cycliste', 90: 'voiture', 300: 'rame de train à grande vitesse' }[v]; return num(`Une ${n} fait ${v} km en 1 heure, toujours à la même vitesse. Combien de km fait-elle en ${t} heures ?`, v * t, `${v} × ${t} = ${fr(v * t)} km.`); },
    Q('Laquelle est une infrastructure de transport ?', 'un aéroport', ['un avion', 'un vélo', 'un conducteur'], 'L’infrastructure est une installation : route, gare, port, aéroport.'),
    Q('« La piscine est à 12 minutes. » Cette distance est donnée :', 'en temps', ['en kilomètres', 'en argent', 'en litres'], 'Elle dépend du moyen de transport.')
  ], 3: [
    Q('Deux villes sont à 400 km. Une ligne à grande vitesse ouvre entre elles. Qu’est-ce qui change ?', 'La distance en temps diminue.', ['La distance en kilomètres diminue.', 'Les villes se rapprochent vraiment.', 'Rien du tout.'], 'Toujours 400 km, mais on arrive plus vite.'),
    h => { const a = h.n(2, 5), v = h.parmi([60, 80, 100]); return num(`Une voiture roule à ${v} km par heure. Combien d’<b>heures</b> lui faut-il pour faire ${a * v} km ?`, a, `${a * v} ÷ ${v} = ${a} heures.`); }
  ] } },
{ id: 'internet', titre: 'Communiquer avec Internet', indice: 'Internet n’est pas dans un nuage : pense à des câbles, surtout au fond des mers.',
  lecon: [
    ['Un réseau de réseaux', 'Internet relie des ordinateurs et des téléphones du monde entier. Un <b>réseau</b>, c’est un ensemble de points reliés entre eux, comme un filet.', ''],
    ['Des câbles sous la mer', 'Presque tous les messages entre continents passent par des <b>câbles sous-marins</b>, longs de milliers de kilomètres. Les <b>satellites</b> servent surtout là où il n’y a pas de câble.', ''],
    ['Pas pour tout le monde', 'En Europe ou en Amérique du Nord, presque tout le monde est connecté. Dans plusieurs pays d’Afrique subsaharienne, beaucoup d’habitants n’ont pas Internet. Même en France, certains endroits captent mal.', '']
  ],
  autre: ['Suis un message', 'Ton message part du wifi, passe dans un câble sous la rue, plonge au fond de l’océan et ressort sur un autre continent. Tout cela en moins d’une seconde.', ''],
  q: { 1: [
    Q('À quoi peut servir Internet ?', 'à chercher une information et à envoyer un message', ['à transporter des personnes', 'à fabriquer de l’eau', 'à arrêter la pluie'], 'Il transporte des informations : textes, images, sons.'),
    Q('Où passent la plupart des câbles qui relient les continents ?', 'au fond des mers', ['dans les nuages', 'dans les avions', 'sur la Lune'], 'Ce sont des câbles sous-marins.')
  ], 2: [
    Q('Qu’est-ce qu’un réseau ?', 'un ensemble de points reliés entre eux', ['un seul ordinateur', 'un long câble coupé', 'un écran'], 'Comme un réseau de routes ou de métro.'),
    Q('Un village isolé en montagne n’a pas de câble. Quelle solution peut l’aider ?', 'une connexion par satellite', ['un câble coupé', 'une gare', 'un port'], 'Le satellite couvre les zones sans câble.'),
    Q('Entre l’Europe et l’Amérique du Nord, pourquoi y a-t-il beaucoup de câbles ?', 'On y échange énormément d’informations.', ['L’océan y est très petit.', 'Il n’y a pas de poissons.', 'C’est obligatoire.'], 'Ces deux régions sont très bien reliées.')
  ], 3: [
    Q('Un câble sous-marin est abîmé par une ancre de bateau. Que peut-il se passer ?', 'Internet ralentit ou s’arrête dans certains pays.', ['La mer se vide.', 'Tous les téléphones explosent.', 'Rien, car tout passe par les satellites.'], 'Les messages prennent alors un autre chemin, quand il y en a un.'),
    Q('Un inconnu t’écrit en ligne et demande ton adresse. Que fais-tu ?', 'Je ne réponds pas et j’en parle à un adulte.', ['Je la donne, c’est poli.', 'Je demande la sienne d’abord.', 'Je donne celle d’un ami.'], 'On ne donne jamais son adresse, son école ni ses photos à un inconnu.')
  ] } }
];

/* Cartes à ranger : [texte, rang, étiquette révélée, notion, niveau, explication] */
const FRISE = [
  ['Le début du Moyen Âge', 476, 'en 476', 'reperes', 1, 'La fin de l’Empire romain d’Occident.'],
  ['La fondation de l’abbaye de Cluny', 910, 'vers 910', 'moyenage', 3, 'Elle deviendra l’une des plus puissantes d’Europe.'],
  ['Le début du chantier de Notre-Dame de Paris', 1163, 'en 1163', 'moyenage', 2, 'Une cathédrale gothique, construite pendant environ deux siècles.'],
  ['Christophe Colomb arrive en Amérique', 1492, 'en 1492', 'explorations', 1, 'Il croit être arrivé près des Indes.'],
  ['François Ier devient roi', 1515, 'en 1515', 'rois', 1, 'La même année, il gagne la bataille de Marignan.'],
  ['La mort de Léonard de Vinci, en France', 1519, 'en 1519', 'rois', 2, 'Il vivait à Amboise, invité par François Ier.'],
  ['L’expédition de Magellan termine le tour du monde', 1522, 'en 1522', 'explorations', 2, 'Partie en 1519, elle a duré environ trois ans.'],
  ['Henri IV signe l’édit de Nantes', 1598, 'en 1598', 'rois', 1, 'Pour ramener la paix entre catholiques et protestants.'],
  ['Louis XIV devient roi, à 4 ans', 1643, 'en 1643', 'rois', 1, 'Sa mère, Anne d’Autriche, gouverne d’abord pour lui.'],
  ['L’édit royal appelé « Code noir »', 1685, 'en 1685', 'explorations', 3, 'Il fixe les règles de l’esclavage dans les colonies françaises.'],
  ['La mort de Louis XIV', 1715, 'en 1715', 'rois', 2, 'Après 72 ans de règne.'],
  ['La prise de la Bastille', 1789.53, 'le 14 juillet 1789', 'revolution', 1, 'Le début de la Révolution dans les rues de Paris.'],
  ['La fin des privilèges', 1789.59, 'la nuit du 4 août 1789', 'revolution', 2, 'Trois semaines après la prise de la Bastille.'],
  ['La Déclaration des droits de l’homme et du citoyen', 1789.65, 'le 26 août 1789', 'revolution', 3, 'Trois semaines après la fin des privilèges.'],
  ['La marche des femmes sur Versailles', 1789.76, 'les 5 et 6 octobre 1789', 'revolution', 2, 'Elles ramènent le roi à Paris.'],
  ['Le premier pas sur la Lune', 1969, 'en 1969', 'reperes', 1, 'Au 20e siècle.']
];
const RANGS = [
  ['Un escargot', .005, 'environ 5 m par heure', 'deplacer', 1, 'Il lui faut des heures pour traverser ta rue.'],
  ['Une personne qui marche', 5, 'environ 5 km/h', 'deplacer', 1, 'En une heure, elle fait à peu près 5 km.'],
  ['Un nageur champion, en sprint', 8, 'environ 8 km/h', 'deplacer', 3, 'Plus vite qu’un marcheur, mais moins vite qu’un vélo.'],
  ['Un vélo en ville', 15, 'environ 15 km/h', 'deplacer', 1, 'Trois fois plus vite qu’à pied.'],
  ['Un grand porte-conteneurs', 35, 'environ 35 km/h', 'deplacer', 3, 'Il est lent, mais il porte des milliers de conteneurs.'],
  ['Une voiture en ville, en France', 50, '50 km/h au maximum', 'deplacer', 2, 'C’est la limite habituelle. Elle est de 30 dans beaucoup de rues.'],
  ['Un guépard en plein sprint', 100, 'environ 100 km/h', 'deplacer', 2, 'Mais seulement pendant quelques secondes.'],
  ['Une voiture sur l’autoroute, en France', 130, '130 km/h au maximum', 'deplacer', 2, 'C’est la limite par temps sec.'],
  ['Un train à grande vitesse', 320, 'jusqu’à 320 km/h', 'deplacer', 1, 'Il roule sur une ligne construite exprès pour lui.'],
  ['Un avion de ligne', 850, 'environ 850 km/h', 'deplacer', 1, 'Il vole à environ 10 km d’altitude.'],
  ['Le son dans l’air', 1230, 'environ 1\u202f230 km/h', 'deplacer', 3, 'Voilà pourquoi on entend le tonnerre après l’éclair.'],
  ['La Station spatiale internationale', 28000, 'environ 28\u202f000 km/h', 'deplacer', 2, 'Elle fait le tour de la Terre en une heure et demie environ.'],
  ['Un message dans un câble sous-marin', 7e8, 'environ 200\u202f000 km par seconde', 'internet', 1, 'La lumière traverse l’océan dans le câble en une fraction de seconde.']
];

/* ---------- AJOUTS v4. Chiffres : UIT, Facts and Figures 2026 (76 % dans le monde, 42 % en Afrique). ---------- */
AJOUTE(GEO_CM1, 'internet', 2,
  h => qcm(h, 'Voici combien d’habitants sur 100 utilisaient Internet en 2026. Que peut-on dire ?', 'L’Afrique est moins connectée que le reste du monde.', ['Tout le monde est connecté.', 'L’Afrique est la région la plus connectée.', 'Personne n’utilise Internet en Asie.'], 'On compare les nombres : 42 est plus petit que 76.', { vis: D.tableau([['région', 'sur 100 habitants'], ['Afrique', '42'], ['Asie et Pacifique', '80'], ['monde entier', '76']]) }),
  Q('À quoi servent les antennes 4G et 5G ?', 'à relier les téléphones au réseau sans fil', ['à produire de l’électricité', 'à prévoir la pluie', 'à guider les bateaux sous la mer'], 'Le téléphone parle à l’antenne par ondes, puis l’antenne est reliée au réseau.'));
AJOUTE(GEO_CM1, 'internet', 3,
  Q('Pourquoi un opérateur installe-t-il d’abord beaucoup d’antennes dans une grande ville ?', 'Beaucoup d’habitants s’en servent au même endroit.', ['Les antennes ne marchent pas à la campagne.', 'Il n’y a pas de câbles en ville.', 'C’est plus joli.'], 'À la campagne et en montagne, il faut couvrir de grands espaces pour peu d’habitants : la couverture y est plus inégale.'));

/* ---------- AJOUT v12 : François Ier et la Renaissance. Dates vérifiées (Larousse, Hérodote). ---------- */
HISTOIRE_CM1.push(
{ id: 'renaissance', titre: 'François Ier et la Renaissance', indice: 'Deux dates à garder : 1515, il devient roi et gagne à Marignan. 1539, l’ordonnance de Villers-Cotterêts.',
  lecon: [
    ['Un jeune roi', 'François Ier devient roi en janvier <b>1515</b>, à 20 ans. En septembre, il gagne la bataille de <b>Marignan</b>, en Italie. Il règne jusqu’à sa mort, en <b>1547</b>.', D.temps([['1515', 'roi, puis Marignan'], ['1519', 'début de Chambord'], ['1539', 'Villers-Cotterêts', 1], ['1547', 'mort du roi']])],
    ['La Renaissance', 'En Italie, puis dans toute l’Europe, artistes et savants s’inspirent de l’<b>Antiquité</b> et observent le monde autrement. Grâce à l’<b>imprimerie</b>, leurs idées voyagent bien plus vite que les livres copiés à la main.', ''],
    ['Des châteaux pour briller', 'Le roi fait construire <b>Chambord</b> et transforme <b>Fontainebleau</b>. Ce ne sont plus des forteresses : grandes fenêtres, escaliers, décors. Ils montrent sa richesse et sa puissance.', D.tableau([['', 'château fort', 'château de la Renaissance'], ['but', 'se défendre', 'habiter et impressionner'], ['ouvertures', 'petites', 'grandes fenêtres']])],
    ['L’ordonnance de Villers-Cotterêts', 'Une <b>ordonnance</b> est une loi décidée par le roi. En août <b>1539</b>, celle-ci demande que les textes de la justice et de l’administration soient écrits en <b>français</b>, et non plus en <b>latin</b>.', ''],
    ['Un roi qui organise', 'La même loi demande aux curés de noter les <b>baptêmes</b> dans un registre : on sait mieux qui est né, et quand. Le roi est mieux obéi et mieux informé. Mais beaucoup d’habitants parlent encore breton, occitan ou une autre langue.', '']
  ],
  autre: ['Imagine que tu es au tribunal', 'On te juge, et tout est écrit en latin. Tu ne comprends rien ! Avec l’ordonnance de 1539, les actes doivent être en français, pour que leur sens soit clair. Voilà l’idée à retenir.', ''],
  q: { 1: [
    Q('En quelle année François Ier devient-il roi ?', '1515', ['1492', '1598', '1789'], 'La même année, il gagne la bataille de Marignan.'),
    Q('Dans quel pays la Renaissance commence-t-elle ?', 'en Italie', ['en Angleterre', 'en Amérique', 'en Égypte'], 'François Ier la découvre pendant ses guerres en Italie, et l’encourage en France.'),
    Q('Quel château François Ier a-t-il fait construire ?', 'Chambord', ['Versailles', 'la tour Eiffel', 'le Colisée'], 'Le chantier commence en 1519. Versailles, c’est Louis XIV.')
  ], 2: [
    Q('Que demande l’ordonnance de Villers-Cotterêts, en 1539 ?', 'd’écrire les actes de justice en français', ['de construire des écoles partout', 'd’arrêter toutes les guerres', 'd’apprendre le latin à tous'], 'Avant, beaucoup de ces textes étaient en latin, que presque personne ne comprenait.'),
    Q('Quelle langue le français remplace-t-il dans ces textes officiels ?', 'le latin', ['l’anglais', 'l’italien', 'le grec'], 'Le latin était la langue des savants, de l’Église et de beaucoup d’actes de justice.'),
    Q('Qu’est-ce qu’une ordonnance, au temps des rois ?', 'une loi décidée par le roi', ['une fête au château', 'un tableau italien', 'une armée'], 'Aujourd’hui, on connaît surtout l’ordonnance du médecin. Le mot parle aussi d’un ordre écrit.'),
    Q('Quelle invention aide les idées de la Renaissance à voyager ?', 'l’imprimerie', ['le téléphone', 'le train', 'la radio'], 'Un livre imprimé se reproduit bien plus vite qu’un livre copié à la main.'),
    Q('Que doivent noter les curés dans un registre, à partir de 1539 ?', 'les baptêmes', ['les repas du roi', 'le prix du pain', 'les batailles'], 'Ces registres sont les ancêtres de notre état civil.')
  ], 3: [
    Q('À quoi reconnaît-on un château de la Renaissance ?', 'à ses grandes fenêtres et à ses décors', ['à ses murs presque sans ouvertures', 'à son ascenseur', 'à ses tentes'], 'Il sert à habiter et à impressionner. Un château fort sert d’abord à se défendre.'),
    Q('Après 1539, tous les habitants du royaume parlent-ils français ?', 'Non, beaucoup parlent encore une autre langue.', ['Oui, dès le lendemain.', 'Non, tous parlent latin.', 'Oui, parce que le roi l’a dit.'], 'La loi change les textes officiels. À la maison, on parle longtemps breton, occitan, basque et bien d’autres langues.'),
    Q('Pourquoi écrire les actes en français rend-il aussi le roi plus fort ?', 'Ses lois sont mieux comprises et mieux appliquées.', ['Il n’a plus besoin de soldats.', 'Il gagne des tableaux.', 'Il peut quitter la France.'], 'Une même langue écrite aide à gouverner tout le royaume.'),
    Q('Range ces événements du plus ancien au plus récent.', 'Marignan, début de Chambord, Villers-Cotterêts', ['Chambord, Villers-Cotterêts, Marignan', 'Villers-Cotterêts, Marignan, Chambord', 'Marignan, Villers-Cotterêts, Chambord'], '1515, puis 1519, puis 1539.'),
    h => { const [q, a, b] = h.parmi([['François Ier devient roi en 1515. Combien d’années plus tard signe-t-il l’ordonnance de Villers-Cotterêts, en 1539 ?', 1539, 1515], ['Chambord commence en 1519. Combien d’années plus tard l’ordonnance de Villers-Cotterêts est-elle signée, en 1539 ?', 1539, 1519], ['L’ordonnance date de 1539. Combien d’années plus tard le roi meurt-il, en 1547 ?', 1547, 1539]]); return num(q, a - b, `${a} − ${b} = ${a - b} ans.`); }
  ] } }
);
