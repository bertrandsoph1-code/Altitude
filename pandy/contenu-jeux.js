'use strict';
/* Assemblage du parcours CM1, petites planches, messages piratés, labo. Ne pas changer l'ordre des messages. */
const PARCOURS = [{ id: 'cm1', nom: 'Parcours CM1', matieres: [{ id: 'maths', nom: 'Maths', skills: MATHS }, { id: 'francais', nom: 'Français', skills: FRANCAIS }, { id: 'histoire', nom: 'Histoire', skills: HISTOIRE_CM1 }, { id: 'geo', nom: 'Géographie', skills: GEO_CM1 }, { id: 'sciences', nom: 'Sciences', skills: SCIENCES_CM1 }, { id: 'anglais', nom: 'Anglais', skills: ANGLAIS_CM1 }] }];
const MI_ANNEE = { maths: ['fractions', 'fractions2', 'multiplication', 'geometrie', 'mental', 'grands', 'calcul', 'problemes', 'mesures', 'division', 'decimaux', 'multiples', 'durees', 'aires', 'angles', 'symetrie', 'proportion', 'donnees', 'motifs'], francais: ['phrase', 'present', 'sujet', 'complements', 'accords', 'lecture', 'imparfait', 'homophones', 'futur', 'verbesy', 'passecompose', 'nature', 'mots'], histoire: ['renaissance', 'moyenage', 'rois', 'reperes', 'explorations', 'revolution'], geo: ['nourrir', 'deplacer', 'inegalites', 'internet'], sciences: ['mesures', 'volume', 'melanges', 'ombres', 'vivant', 'ecosysteme', 'meteo', 'cerveau', 'objets'], anglais: ['mainidea', 'sentences', 'wordplay', 'longvowels', 'reading', 'spelling', 'past', 'words', 'nouns', 'present', 'be', 'questions'] };
const SUITE_ANNEE = {}; // MI_ANNEE contient déjà toute l'année
/* L'échelle des classes garde sa première liste : une notion ajoutée ou déplacée ne fait jamais baisser un niveau déjà affiché. */
const NIVEAU_BASE = { maths: ['mental', 'grands', 'calcul', 'fractions', 'multiples', 'geometrie', 'problemes', 'mesures', 'division', 'durees', 'angles', 'symetrie', 'motifs', 'proportion'], francais: ['nature', 'sujet', 'present', 'accords', 'imparfait', 'homophones', 'futur', 'phrase', 'mots', 'lecture', 'verbesy'], histoire: ['rois', 'reperes', 'moyenage'], geo: ['nourrir', 'deplacer'], sciences: ['melanges', 'ombres', 'vivant', 'cerveau', 'meteo', 'ecosysteme'], anglais: ['be', 'present', 'words', 'nouns', 'reading', 'spelling'] };
/* Matières un peu plus souvent proposées jusqu'à cette date comprise. */
const PRIORITE = { maths: '2027-01-10', histoire: '2027-01-10', sciences: '2027-01-17' };
/* Petits rappels au début d'une mission, même quand la notion est acquise : niveaux des questions posées. Jamais avant d'avoir vu la notion, une fois par jour au plus. */
const REGULIER = { 'maths.mental': [1, 1, 2], 'francais.complements': [2, 2], 'francais.accords': [2, 2], 'francais.lecture': [2, 2] };
const AVANT = { 'anglais.mainidea': 'anglais.reading', 'anglais.sentences': 'anglais.present', 'anglais.wordplay': 'anglais.words', 'anglais.longvowels': 'anglais.spelling', 'maths.fractions2': 'maths.fractions', 'maths.multiplication': 'maths.mental', 'histoire.renaissance': 'histoire.reperes', 'sciences.volume': 'sciences.mesures', 'maths.proportion': 'maths.problemes', 'maths.angles': 'maths.geometrie', 'maths.symetrie': 'maths.geometrie', 'maths.motifs': 'maths.multiples', 'francais.verbesy': 'francais.present', 'sciences.ecosysteme': 'sciences.vivant', 'maths.calcul': 'maths.grands', 'maths.multiples': 'maths.mental', 'maths.decimaux': 'maths.fractions', 'maths.division': 'maths.mental', 'maths.problemes': 'maths.mental', 'maths.aires': 'maths.mesures', 'maths.mesures': 'maths.grands', 'maths.durees': 'maths.mental', 'francais.sujet': 'francais.nature', 'francais.complements': 'francais.sujet', 'francais.accords': 'francais.nature', 'francais.present': 'francais.sujet', 'francais.imparfait': 'francais.present', 'francais.futur': 'francais.present', 'francais.passecompose': 'francais.present', 'francais.homophones': 'francais.nature', 'histoire.moyenage': 'histoire.reperes', 'histoire.rois': 'histoire.reperes', 'histoire.explorations': 'histoire.reperes', 'histoire.revolution': 'histoire.rois', 'anglais.present': 'anglais.be', 'anglais.past': 'anglais.present', 'anglais.questions': 'anglais.present' };

const BD = {
  'anglais.mainidea': ['J’ai lu tout le livre ! Il parle… d’un chapeau bleu à la page 12.', 'Ça, c’est un détail. Et les 80 autres pages ?'],
  'anglais.sentences': ['Because I am hungry.', 'Et alors ? J’attends la fin de ta phrase depuis dix minutes.'],
  'anglais.wordplay': ['On m’a dit : « a piece of cake » ! Où est le gâteau ?', 'Nulle part. Cela veut dire que c’était facile.'],
  'anglais.longvowels': ['Pourquoi tu as collé un e sur mon chapeau ?', 'Hat est devenu hate. Maintenant, il te déteste.'],
  'maths.fractions2': ['Je prends un sixième de la tarte plutôt qu’un tiers : 6, c’est plus que 3 !', 'Merci ! Je prends le tiers. Bonne dégustation de miettes.'],
  'maths.multiplication': ['34 fois 26 ? Je trouve 272. Terminé !', 'Dix fois 34, ça fait déjà 340. Il y a un zéro qui a pris la fuite.'],
  'histoire.renaissance': ['La Renaissance, c’est quand on naît deux fois ?', 'Presque : ce sont les idées de l’Antiquité qui ont droit à une deuxième vie.'],
  'sciences.volume': ['Mon ballon est énorme, donc il est lourd !', 'Alors pourquoi le vent vient-il de te le voler ?'],
  'maths.proportion': ['3 gâteaux pour 4 invités. On est 8, je prépare 4 gâteaux !', '8, c’est deux fois 4. Les derniers invités vont te regarder de travers.'],
  'maths.angles': ['Mon angle est plus grand : j’ai dessiné des traits d’un mètre !', 'Un petit crocodile peut ouvrir la gueule plus grand qu’un gros.'],
  'maths.symetrie': ['Dans le miroir, je lève la main droite et lui la gauche. Il se moque de moi !', 'Il est juste à la même distance, de l’autre côté.'],
  'maths.motifs': ['Pour trouver la 50e perle, je dessine les 50 perles.', 'Et pour la 5\u202f000e, tu achètes combien de crayons ?'],
  'francais.verbesy': ['« Nous jettons » : deux t, comme « je jette » !', 'Écoute la fin. On l’entend, alors un seul t suffit.'],
  'sciences.meteo': ['Mon thermomètre dit 48 degrés ! Je l’ai posé au soleil, sur le capot de la voiture.', 'Bravo, tu connais la température du capot.'],
  'sciences.ecosysteme': ['Les moustiques m’agacent. Et si on les faisait tous disparaître ?', 'Va l’expliquer aux hirondelles, aux chauves-souris et aux grenouilles.'],
  'maths.grands': ['Quarante mille cinquante, ça s’écrit 4050. Facile !', 'Il te manque quelqu’un. Après « mille », il faut trois chiffres.'],
  'maths.mental': ['256 + 39 ? Attends, je cherche un très, très grand papier.', 'Ajoute 40, rends 1. Même pas besoin de crayon.'],
  'maths.calcul': ['46 × 23 : je multiplie par 3, puis par 2, et voilà !', 'Par 2 ? Regarde mieux : c’est par 20.'],
  'maths.multiples': ['28 n’est dans aucune table, j’en suis sûre !', 'Range 28 biscuits par 7. Il t’en reste combien ?'],
  'maths.fractions': ['Ma pizza est coupée en 4. Je ne pourrai jamais en manger 7 quarts !', 'Avec une seule pizza, non. Avec deux, pourquoi pas ?'],
  'maths.decimaux': ['3,45 est plus grand que 3,7. Logique : 45, c’est plus que 7 !', 'Le piège numéro un de la montagne ! Viens voir de plus près.'],
  'maths.division': ['38 cartes pour 5 joueurs : 6 chacun, et il en reste 8.', '8 cartes pour 5 joueurs ? Tu peux encore distribuer !'],
  'maths.problemes': ['Trois albums à 12 €, un billet de 50 : on me rend 38 € !', 'Et les deux autres albums, tu les as cachés sous ton pull ?'],
  'maths.durees': ['1 h 50 plus 20 minutes, ça fait 1 h 70 !', 'Trouve-moi une montre avec 70 minutes, je l’achète.'],
  'maths.mesures': ['Ma trousse pèse 200 kg !', 'Alors qui la porte ? Un éléphant ?'],
  'maths.aires': ['Ce couloir a un grand tour, donc il y a beaucoup de place !', 'Essaie d’y jouer au foot. On en reparle.'],
  'maths.geometrie': ['Un carré, ce n’est pas un rectangle. Ça n’a pas le même nom !', 'Compte ses angles droits, puis regarde la fiche du rectangle.'],
  'maths.donnees': ['J’ai eu 4 fois pile. Maintenant, c’est forcément face !', 'Et la pièce, elle s’en souvient, tu crois ?'],
  'francais.nature': ['« Vite », c’est un verbe : ça parle de courir !', 'Conjugue-le : je vite, tu vites… Alors ?'],
  'francais.sujet': ['Le chien des voisins aboient. Il y a plusieurs voisins, non ?', 'Et ce sont les voisins qui aboient ?'],
  'francais.phrase': ['Je mange jamais d’épinards.', 'Ta négation a perdu un morceau. Et toi, des vitamines.'],
  'francais.complements': ['« Il mange une pomme », « il mange ce soir » : c’est pareil !', 'Essaie de manger un « ce soir ». Bon appétit !'],
  'francais.accords': ['Un cheval, des chevals. Un gâteau, des gâteaus !', 'Tes chevaux viennent de glisser sur tes gâteaux.'],
  'francais.present': ['Vous faisez du ski ? Vous disez oui ?', 'Aïe, mes oreilles ! Deux rebelles se sont échappés.'],
  'francais.imparfait': ['Quand j’étais petite, je mangais beaucoup.', 'Tu « mangais » ? Il manque un e pour garder le bon son.'],
  'francais.futur': ['Demain, je jourai toute la journée !', 'Le verbe « jouer » a perdu son e en chemin.'],
  'francais.passecompose': ['Elles ont chantées, elles sont parti… C’est au hasard, non ?', 'Pas du tout. Regarde le petit mot juste avant.'],
  'francais.homophones': ['« A » et « à », c’est la même chose avec un chapeau, non ?', 'Mets ta phrase à hier. Celui qui change, c’est le verbe.'],
  'francais.mots': ['« Bonjour madame la directrice, file-moi un stylo ! »', 'Les mots sont corrects… sauf pour la directrice.'],
  'francais.lecture': ['Il ouvre son parapluie. Le texte ne dit pas le temps qu’il fait !', 'Il ne le dit pas, mais il te le montre.'],
  'histoire.reperes': ['1789, c’est le 17e siècle, puisque ça commence par 17 !', 'Et un bébé de 6 mois, il est dans quelle année de sa vie ?'],
  'histoire.moyenage': ['Au Moyen Âge, tout le monde était chevalier.', 'Et qui cultivait le blé pour tous ces chevaliers ?'],
  'histoire.rois': ['Louis XIV, c’est le 14e frère de Louis.', 'Presque. C’est le 14e roi de France à s’appeler Louis.'],
  'histoire.explorations': ['Christophe Colomb cherchait l’Amérique, et il l’a trouvée !', 'Il cherchait l’Asie. Et des gens vivaient déjà là.'],
  'histoire.revolution': ['Le 14 juillet, on a inventé les feux d’artifice !', 'La fête rappelle autre chose. Suis-moi en 1789.'],
  'geo.nourrir': ['Les yaourts poussent dans le frigo.', 'Remonte un peu plus loin : tu vas tomber sur une vache.'],
  'geo.inegalites': ['L’eau ? On ouvre le robinet, et voilà.', 'Pas partout. Certains enfants marchent une heure pour en avoir.'],
  'geo.deplacer': ['Je prends l’avion pour aller à la boulangerie !', 'Le temps de trouver l’aéroport, le pain sera rassis.'],
  'geo.internet': ['Internet flotte dans un nuage, tout là-haut.', 'Cherche plutôt au fond de la mer.'],
  'sciences.melanges': ['Le sucre a disparu dans l’eau. De la magie !', 'Goûte, pour voir.'],
  'sciences.mesures': ['Un kilo de fer, c’est plus lourd qu’un kilo de plumes !', 'Relis ta phrase. Doucement.'],
  'sciences.ombres': ['La Lune s’allume et s’éteint comme une lampe.', 'Elle n’a pas d’ampoule. Quelqu’un l’éclaire.'],
  'sciences.vivant': ['La chauve-souris vole : c’est un oiseau.', 'Un oiseau avec des poils ? Regarde de plus près.'],
  'sciences.cerveau': ['Je révise en regardant la télé. Je suis super efficace !', 'Que dit ta leçon ? … Et que dit ton dessin animé ?'],
  'sciences.objets': ['Mon robot est bête : il a foncé dans le mur !', 'Il a fait exactement ce que tu lui as écrit.'],
  'anglais.reading': ['« The library is closed. » La librairie est fermée, zut !', 'Library, c’est la bibliothèque. Et si tu lisais la suite ?'],
  'anglais.words': ['Rainbow… un arc avec des gouttes dedans ?', 'Presque ! L’arc de la pluie : un arc-en-ciel.'],
  'anglais.be': ['I have 9 years!', 'Tu possèdes neuf années ? Dans un coffre ?'],
  'anglais.present': ['She like bamboo.', 'Il manque une lettre, et elle adore se cacher derrière she.'],
  'anglais.past': ['Yesterday, I goed to the forest.', 'Go est un rebelle. Il a changé de costume : went.'],
  'anglais.nouns': ['Look, two mouses!', 'Mice ! Les souris aussi ont leurs secrets.'],
  'anglais.spelling': ['I am to hungry.', 'Il manque un o. Trop de faim, trop de o !'],
  'anglais.questions': ['You like bamboo?', 'Commence par do, et je te réponds oui.']
};
const PLUS = {
  'anglais.mainidea': ['Les journalistes mettent souvent l’<b>idée principale</b> dès la première phrase : le lecteur pressé sait tout de suite de quoi on parle.', 'Lis un court article ou une page de livre, puis résume-la en une seule phrase de 10 mots.'],
  'anglais.sentences': ['En anglais, les petits mots <b>for, and, nor, but, or, yet, so</b> se retiennent avec un seul mot : FANBOYS, leurs premières lettres.', 'Écris deux phrases courtes sur ta journée, puis relie-les avec so ou but.'],
  'anglais.wordplay': ['Pour dire qu’il pleut des cordes, les Anglais disent <b>« it’s raining cats and dogs »</b>.', 'Dessine un idiome anglais comme s’il était vrai, et fais deviner son sens.'],
  'anglais.longvowels': ['Le <b>e</b> à la fin de cake ou de bike ne s’entend pas, mais enlève-le et tout change : bike devient bik, qui n’existe pas !', 'Trouve 5 mots anglais avec un a long. Écris-les en trois colonnes : ai, ay, a… e.'],
  'maths.fractions2': ['Sur une pièce de musique, une <b>noire</b> dure la moitié d’une <b>blanche</b>, et une <b>croche</b> la moitié d’une noire : les musiciens comptent en fractions.', 'Plie une bande de papier en 2, puis encore en 2, puis encore en 2. Combien de parts ? <i>8. Et un demi, c’est donc 4 huitièmes : compte-les.</i>'],
  'maths.multiplication': ['La preuve par le dernier chiffre : 34 × 26 doit finir comme 4 × 6 = 24, donc par <b>4</b>.', 'Compare 23 × 96 et 32 × 69. <i>Les deux font 2\u202f208. Cherche d’autres paires comme celle-là : 12 × 42 et 21 × 24.</i>'],
  'histoire.renaissance': ['<b>Un roi, des artistes et une loi.</b> Son emblème était une salamandre : on la voit partout à Chambord.', 'Demande à un parent son livret de famille ou son acte de naissance. C’est le lointain descendant des registres de 1539.'],
  'sciences.volume': ['<b>Lourd ou gros ?</b> Ce n’est pas la même question.', 'Avec un adulte, prends deux verres identiques, l’un plein d’eau, l’autre plein de pâtes sèches. Devine lequel pèse le plus, puis vérifie avec une balance de cuisine.'],
  'sciences.puberte': ['Une leçon calme, à ton rythme. Tu peux la lire seul, ou avec ton papa.', 'Une question n’est jamais bête. <b>Tu peux en parler avec ton papa pour en savoir plus.</b>'],
  'maths.proportion': ['On raconte que Thalès a mesuré une grande pyramide <b>sans y monter</b>, grâce à son ombre.', 'Quand l’ombre d’un bâton est aussi longue que le bâton, celle d’un arbre est aussi longue que l’arbre. À un même moment, les ombres sont <b>proportionnelles</b> aux hauteurs. Essaie dehors !'],
  'maths.angles': ['Un tour complet est partagé en <b>360 degrés</b>, une habitude héritée des savants de Babylone.', 'Un angle droit, c’est un quart de tour : 360 ÷ 4 = <b>90 degrés</b>. Et un demi-tour ? <i>Réponse : 180 degrés.</i>'],
  'maths.symetrie': ['Un flocon de neige a souvent <b>6 branches</b> presque pareilles, comme une étoile.', 'Combien d’axes de symétrie a un cercle ? Toutes les droites qui passent par son centre : une <b>infinité</b>.'],
  'maths.motifs': ['Regarde cette suite : 1, 1, 2, 3, 5, 8, 13… Chaque nombre est la somme des deux d’avant.', 'C’est la suite de <b>Fibonacci</b>, un savant du Moyen Âge. Quel nombre vient après 13 ? <i>Réponse : 8 + 13 = 21.</i> On la retrouve en comptant les spirales d’une pomme de pin.'],
  'francais.verbesy': ['Pour <b>payer</b>, on a le droit d’écrire « il paie » ou « il paye ». Les deux sont dans le dictionnaire !', 'Mais pas pour nettoyer ni essuyer : toujours <b>i</b> devant le e qu’on n’entend pas. Cherche un autre verbe en ayer. <i>Essayer, balayer, effrayer.</i>'],
  'sciences.meteo': ['Après un éclair, compte les secondes jusqu’au tonnerre. Divise par 3 : tu as à peu près la distance de l’orage en <b>kilomètres</b>.', 'La lumière arrive presque tout de suite, mais le son parcourt environ 1 km en 3 secondes. Tu comptes 12 secondes ? <i>L’orage est à environ 4 km.</i> Dès que tu entends le tonnerre, rentre à l’abri.'],
  'sciences.ecosysteme': ['En 1995, des loups sont revenus dans le parc de Yellowstone, en Amérique, après environ 70 ans d’absence.', 'Les cerfs wapitis y sont devenus moins nombreux, et des arbres ont repoussé à certains endroits. Les scientifiques <b>discutent encore</b> de la part exacte des loups : dans un écosystème, tout est relié.'],
  'maths.grands': ['Cent mille secondes, c’est un peu plus d’<b>une journée</b>. Et un million de secondes ? Presque 12 jours.', 'Le plus grand nombre à 6 chiffres est 999\u202f999. Ajoute 1 : tu passes à <b>un million</b>, et une nouvelle classe s’ouvre.'],
  'maths.mental': ['On raconte que Gauss, enfant, a additionné tous les nombres de 1 à 100 en quelques instants.', 'Son idée : 1 + 100 = 101, 2 + 99 = 101… Il y a 50 paires, donc 50 × 101 = <b>5\u202f050</b>. Essaie de 1 à 10. <i>Réponse : 5 × 11 = 55.</i>'],
  'maths.calcul': ['Avant les calculatrices, on posait tout à la main, même pour construire des ponts.', 'Une preuve rapide : 46 × 23 doit finir comme 6 × 3 = 18, donc par <b>8</b>. Si ton résultat finit par un autre chiffre, il est faux.'],
  'maths.multiples': ['Certaines cigales d’Amérique du Nord sortent de terre tous les <b>13 ou 17 ans</b>, toutes ensemble.', '13 et 17 n’ont que deux diviseurs : 1 et eux-mêmes. On les appelle des nombres <b>premiers</b>. Cherche ceux plus petits que 20. <i>2, 3, 5, 7, 11, 13, 17, 19.</i>'],
  'maths.fractions': ['Les Égyptiens de l’Antiquité écrivaient presque toutes leurs fractions avec des parts uniques : 1/2, 1/3, 1/4…', 'Pour 3/4, ils écrivaient 1/2 + 1/4. Dessine une barre pour vérifier.'],
  'maths.decimaux': ['En 1585, Simon Stevin écrit un petit livre pour montrer que les nombres à virgule simplifient la vie des marchands.', 'Entre 3,4 et 3,5, il y a 3,41, 3,42… Et entre 3,41 et 3,42 ? 3,411 ! On peut continuer <b>sans jamais s’arrêter</b>.'],
  'maths.division': ['Le reste sert aussi à lire le calendrier : il se répète tous les 7 jours.', 'Nous sommes lundi. Quel jour serons-nous dans 30 jours ? <i>30 = 7 × 4 + 2 : mercredi.</i>'],
  'maths.problemes': ['Les enquêteurs et les mathématiciens font le même métier : trouver la question cachée.', 'Un escargot monte de 3 m le jour et glisse de 2 m la nuit. Le mur fait 5 m. Quel jour arrive-t-il en haut ? <i>Le 3e jour : 1 m après une nuit, 2 m après deux, puis 2 + 3 = 5.</i>'],
  'maths.durees': ['Nos 60 minutes viennent de Mésopotamie : il y a environ 4\u202f000 ans, on y comptait déjà par 60.', 'Pourquoi 60 ? Il se partage sans reste par 2, 3, 4, 5, 6, 10, 12, 15, 20 et 30. Essaie avec 100 !'],
  'maths.mesures': ['Le mètre a été inventé pendant la Révolution française, pour que tout le monde mesure pareil.', 'Une feuille de papier a environ 0,1 mm d’épaisseur. Combien mesure une pile de 1\u202f000 feuilles ? <i>100 mm, donc 10 cm.</i>'],
  'maths.aires': ['Les abeilles construisent des cases à six côtés : beaucoup de place, peu de cire.', 'Avec 20 m de clôture, un enclos de 9 m sur 1 m fait 9 m². Peux-tu faire mieux ? <i>5 m sur 5 m : 25 m² !</i>'],
  'maths.geometrie': ['Regarde une grue ou la tour Eiffel : des triangles partout. Un triangle ne se déforme pas.', 'Compte les sommets, les faces et les arêtes d’un cube : 8 + 6 − 12 = <b>2</b>. Essaie avec une pyramide. <i>5 + 5 − 8 = 2 !</i>'],
  'maths.donnees': ['Dans un groupe de 23 personnes, il y a un peu plus d’une chance sur deux que deux aient le même anniversaire !', 'Lance deux dés et additionne, 30 fois. Quel total sort le plus souvent ? <i>Souvent 7 : c’est celui qu’on peut obtenir de plus de façons.</i>'],
  'francais.nature': ['Le mot « ferme » peut être un nom, un verbe ou un adjectif !', '« La petite brise la glace. » Cette phrase a deux sens. Cherche le verbe dans chaque cas : <i>« brise » ou « glace »</i>.'],
  'francais.sujet': ['En espagnol, on dit souvent <i>canto</i> pour « je chante » : la fin du verbe suffit.', 'En français, « chante, chantes, chantent » se prononcent pareil. Voilà pourquoi le sujet est si important.'],
  'francais.phrase': ['En espagnol, on met un point d’interrogation à l’envers au <b>début</b> de la question : ¿ !', 'Écris un ordre poli, un ordre drôle et un ordre impossible. Par exemple : « Attrape ton ombre. »'],
  'francais.complements': ['« Il regarde la dame avec des jumelles. » Qui a les jumelles ?', 'Écris deux phrases claires, une pour chaque sens.'],
  'francais.accords': ['Certains noms en al font leur pluriel en als : un bal, des bals.', 'Cherche les autres ! <i>Carnaval, chacal, festival, récital, régal.</i>'],
  'francais.present': ['Je vais, nous allons, j’irai : un seul verbe, trois visages.', 'Il mélange plusieurs verbes latins. Cherche un autre verbe qui change beaucoup. <i>Être : je suis, il est, nous sommes.</i>'],
  'francais.imparfait': ['« Il était une fois » : tous ces contes commencent à l’imparfait.', 'Écris trois phrases sur ce que tu faisais quand tu étais tout petit. Demande de l’aide à un parent, il s’en souvient mieux que toi !'],
  'francais.futur': ['Le futur vient d’un collage : en latin parlé, on disait « chanter j’ai » pour dire « j’ai à chanter ».', 'Vérifie : chanter + ai, chanter + as, chanter + a. Ça marche aussi avec finir.'],
  'francais.passecompose': ['Le mot « auxiliaire » veut dire « qui aide ». Avoir et être aident les autres verbes.', 'Compare : « elle <b>a</b> sorti le chien » et « elle <b>est</b> sortie ». Le même verbe peut changer d’auxiliaire !'],
  'francais.homophones': ['Ver, vers, vert, verre, vair : cinq mots, une seule prononciation !', 'Écris une phrase avec au moins trois de ces mots. Le vair est une fourrure d’écureuil.'],
  'francais.mots': ['Le mot « robot » vient du tchèque et apparaît dans une pièce de théâtre de 1920.', 'Invente un mot avec un préfixe et un suffixe, puis écris sa définition. Par exemple : « dépandage, action de faire partir un panda ».'],
  'francais.lecture': ['Un bon auteur ne dit pas tout : il te laisse des indices, comme dans une enquête.', 'Écris deux phrases qui montrent qu’un personnage est fatigué, sans utiliser le mot « fatigué ».'],
  'histoire.reperes': ['<b>Enquête ouverte.</b> Pas de vidéo, pas de témoin : juste des indices.', 'Le 21e siècle a commencé le 1er janvier 2001, pas en 2000.'],
  'histoire.moyenage': ['<b>Alerte au château !</b> Un escalier en colimaçon tourne dans chaque tour.', 'Les bâtisseurs de Notre-Dame n’ont presque jamais vu leur cathédrale finie : le chantier a duré près de deux siècles.'],
  'histoire.rois': ['<b>Trois rois, trois caractères.</b> Lequel aurais-tu suivi ?', 'À Versailles, des nobles se battaient presque pour assister au lever du roi. Tenir son bougeoir était un honneur.'],
  'histoire.explorations': ['<b>Cap à l’ouest !</b> Personne à bord ne sait ce qui attend derrière l’horizon.', 'L’expédition de Magellan est partie avec cinq navires et plus de 200 hommes. Un seul navire est revenu avec 18 hommes.'],
  'histoire.revolution': ['<b>Six mois qui changent tout.</b> Suis les événements de 1789.', 'Olympe de Gouges écrit en 1791 une Déclaration des droits de la femme. Il faudra attendre 1944 pour que les Françaises obtiennent le droit de vote.'],
  'geo.nourrir': ['<b>Le tour du monde dans ton assiette.</b> Combien de pays as-tu mangés aujourd’hui ?', 'Avec un adulte, regarde trois étiquettes dans la cuisine et cherche le pays d’origine.'],
  'geo.inegalites': ['<b>Même âge, pas les mêmes chances.</b>', 'Dans le monde, environ une personne sur quatre n’a pas d’eau potable sûre chez elle.'],
  'geo.deplacer': ['<b>Même route, quatre vitesses.</b> À pied, à vélo, en train, en avion.', 'Mesure ton trajet jusqu’à l’école en minutes, à l’aller et au retour. Est-ce toujours pareil ? Pourquoi ?'],
  'geo.internet': ['<b>Ton message plonge sous l’océan.</b> Vraiment.', 'Le premier câble télégraphique entre l’Europe et l’Amérique date de 1858. Il n’a marché que quelques semaines.'],
  'sciences.melanges': ['<b>Peut-on sortir le sel de la mer ?</b> Oui, avec du soleil et de la patience.', 'Dans un marais salant, l’eau s’évapore et le sel reste. Essaie dans une assiette au soleil.'],
  'sciences.mesures': ['<b>Ne crois pas tes yeux.</b> Gros ne veut pas dire lourd.', 'Une balle de tennis pèse environ 58 g. Trouve à la maison un objet plus petit et plus lourd.'],
  'sciences.ombres': ['<b>Ton ombre te suit partout.</b> Sauf quand elle te précède.', 'Plante un bâton au soleil et marque le bout de son ombre toutes les heures : tu viens de fabriquer une horloge.'],
  'sciences.vivant': ['<b>Cherche les cousins.</b> Certains vont te surprendre.', 'Le panda est un ours, mais il mange presque seulement du bambou, parfois plus de 10 heures par jour.'],
  'sciences.cerveau': ['<b>1,3 kilo environ,</b> et c’est lui qui lit cette phrase.', 'Le cerveau pèse peu, mais il utilise environ un cinquième de l’énergie du corps.'],
  'sciences.objets': ['<b>À toi de programmer.</b> Attention, le robot obéit vraiment.', 'Donne des ordres à un parent pour faire une tartine : « prends le couteau, ouvre le pot… » Il doit suivre exactement. Fou rire garanti.'],
  'anglais.reading': ['Les Britanniques adorent les histoires courtes et drôles : elles sont parfaites pour lire sans dictionnaire.', 'Lis une page à voix haute, puis raconte-la en <b>trois phrases</b>, en français ou en anglais.'],
  'anglais.words': ['<b>Butterfly</b>, papillon, contient « butter » et « fly » : beurre et mouche.', 'Invente deux mots collés en anglais et dessine-les. Un <b>catbus</b>, par exemple ?'],
  'anglais.be': ['<b>I</b> prend toujours une majuscule, même au milieu d’une phrase. Pas you, ni we.', 'Présente-toi en quatre phrases : deux avec <b>I am</b>, deux avec <b>I have</b>.'],
  'anglais.present': ['Le <b>s</b> de « he plays » est le dernier survivant : autrefois, l’anglais avait bien plus de terminaisons.', 'Raconte la journée de quelqu’un de ta famille : <b>he</b> ou <b>she</b>. Compte tes s.'],
  'anglais.past': ['Les verbes rebelles sont souvent parmi les plus utilisés : be, have, go, see, make…', 'Écris ta journée d’hier en cinq phrases. Puis relis seulement les verbes.'],
  'anglais.nouns': ['<b>Sheep</b> et <b>fish</b> ne changent pas au pluriel : one sheep, two sheep.', 'Cherche trois rebelles de plus. <i>Goose, geese. Tooth, teeth. Person, people.</i>'],
  'anglais.spelling': ['Il y a longtemps, on prononçait le <b>k</b> de knee et de knight. Le son est parti, la lettre est restée.', 'Invente une phrase avec <b>their</b>, <b>there</b> et <b>they’re</b>. Fais-la corriger par un adulte.'],
  'anglais.questions': ['<b>Who, what, where, when, why</b> : les journalistes les appellent les cinq W.', 'Interviewe quelqu’un en anglais avec ces cinq questions, et note ses réponses.']
};

/* [mot faux|mot juste|notion|explication]. Le reste du message est correct. */
const PIRATE = { 1: [
  'Pandy [à|a|homophones|On peut dire « avait » : c’est le verbe avoir, sans accent.] caché son bambou sous le lit. Bako [et|est|homophones|On peut dire « était » : c’est le verbe être.] furieux : des feuilles [son|sont|homophones|On peut dire « étaient » : c’est le verbe être.] collées à ses chaussettes !',
  'Les professeurs [cherche|cherchent|present|« Les professeurs » est au pluriel : ent.] la clé de la cantine. Elle est accrochée [a|à|homophones|« Avait » ne marche pas : il faut à.] l’oreille d’un bonhomme de neige. Les [suspect|suspects|accords|« Les » annonce un pluriel : s.] rient tous.',
  'Ce matin, [ont|on|homophones|On peut dire « il » : c’est le pronom on.] joue dans la neige. Le ballon [et|est|homophones|On peut dire « était » : c’est le verbe être.] orange, sinon tu [passe|passes|present|Avec tu, un verbe en er prend es.] dix minutes à le chercher.',
  'Sana et Maude [observe|observent|present|Deux personnes font l’action : ent.] la lune. Elle est si [brillant|brillante|accords|La lune est un nom féminin : brillante.] que les chouettes [porte|portent|present|« Les chouettes » est au pluriel : ent.] des lunettes de soleil.',
  'Tu [veut|veux|present|Avec tu, vouloir prend un x.] savoir qui a mangé la galette ? Regarde Zou : ses moustaches [son|sont|homophones|On peut dire « étaient » : c’est le verbe être.] pleines de sucre et ses [poche|poches|accords|« Ses » annonce un pluriel : s.] sont pleines de miettes.',
  'Trois [marmotte|marmottes|accords|Il y en a trois : pluriel, s.] jouent aux cartes. La plus [petit|petite|accords|Une marmotte est un nom féminin : petite.] triche. Les autres [crie|crient|present|« Les autres » est au pluriel : ent.] très fort.'
], 2: [
  'Hier, Maude est [monter|montée|passecompose|Avec être, le participe s’accorde avec Maude : montée.] sur le toit. Elle a [trouver|trouvé|passecompose|On peut dire « vendu » : c’est un participe passé, é.] des empreintes [énorme|énormes|accords|Ce sont les empreintes qui sont énormes : pluriel.] dans la neige.',
  'Demain, nous [iront|irons|futur|Avec nous, le futur se termine par ons.] explorer la grotte. Tu [prendra|prendras|futur|Avec tu, le futur se termine par as.] une lampe, et Bako portera les cordes [solide|solides|accords|Ce sont les cordes qui sont solides : pluriel.] du garage.',
  'Quand il [étaient|était|imparfait|« Il » est au singulier : ait.] petit, monsieur Bidault [jouer|jouait|imparfait|Une habitude dans le passé : il jouait.] au foot avec une citrouille. Ses amis [on|ont|homophones|On peut dire « avaient » : c’est le verbe avoir.] encore la photo.',
  'Je sais [ou|où|homophones|C’est un lieu : où, avec un accent.] Bako range ses chaussettes : nulle part ! Hier, les élèves [avait|avaient|imparfait|« Les élèves » est au pluriel : aient.] tous le nez bouché. Même les plantes vertes [toussait|toussaient|imparfait|« Les plantes » est au pluriel : aient.].',
  'Les filles sont [parti|parties|passecompose|Avec être, on accorde avec « les filles » : parties.] très tôt. Elles [suivait|suivaient|imparfait|« Elles » est au pluriel : aient.] une piste [mystérieux|mystérieuse|accords|Une piste est un nom féminin : mystérieuse.] qui menait droit à la boulangerie.',
  'Samedi, Zou [participeras|participera|futur|Zou, c’est elle : a.] à une course. Elle a déjà [préparer|préparé|passecompose|On peut dire « vendu » : c’est un participe passé, é.] trois sandwichs. Ses amis [viendrons|viendront|futur|« Ses amis », c’est ils : ont.] l’encourager.'
], 3: [
  'Autrefois, nous [mangons|mangions|imparfait|Avec nous, l’imparfait se termine par ions.] dans le grand réfectoire. Un vieux cuisinier [lancait|lançait|imparfait|La cédille garde le son « s » devant a.] les crêpes très haut. Un jour, l’une d’elles est [resté|restée|passecompose|Avec être, on accorde avec « l’une d’elles » : restée.] collée au plafond.',
  'Les clés de la cabane [est|sont|present|Ce sont les clés qui sont perdues : pluriel.] perdues. Sana et Maude les ont [chercher|cherchées|passecompose|Il faut un participe passé, et « les » remplace les clés : cherchées.] partout. Demain, elles [demanderons|demanderont|futur|Avec elles, le futur se termine par ont.] à Zou de vider ses joues.',
  'Mes deux [chevals|chevaux|accords|Un cheval, des chevaux.] préfèrent les carottes [fraîche|fraîches|accords|Les carottes : féminin pluriel.]. Chaque matin, ils [attende|attendent|present|« Ils » est au pluriel : ent.] devant la barrière et ne [bouge|bougent|present|« Ils » est au pluriel : ent.] plus.',
  'L’année prochaine, je [jourai|jouerai|futur|Le verbe entier est dedans : jouer + ai.] du tambour. Mes voisins [serons|seront|futur|« Mes voisins », c’est ils : ont.] ravis, ou pas. La dame du dessous a déjà [acheter|acheté|passecompose|On peut dire « vendu » : participe passé, é.] des bouchons d’oreilles.',
  'Le chien des voisins [aboient|aboie|present|Le chef du sujet est « chien » : singulier.] à chaque éclair. Hier soir, il [à|a|homophones|On peut dire « avait » : verbe avoir.] sauté dans mon lit. Ses pattes [étais|étaient|imparfait|« Ses pattes » est au pluriel : aient.] [mouillés|mouillées|accords|Les pattes : féminin pluriel.].'
], 4: [
  'Les histoires que raconte Pandy [finit|finissent|present|Ce sont les histoires qui finissent : pluriel.] toujours par un goûter. Hier, il en a [inventer|inventé|passecompose|On peut dire « vendu » : participe passé, é.] une si [long|longue|accords|Une histoire : féminin, longue.] que tout le monde dormait avant la fin.',
  'Dans la cour [résonne|résonnent|present|Ce sont des rires qui résonnent : pluriel.] des rires. Les élèves sont sortis et la neige [commencait|commençait|imparfait|La cédille garde le son « s » devant a.] à tomber. Bientôt, les bonshommes [pousserons|pousseront|futur|« Les bonshommes », c’est ils : ont.] partout.',
  'Ma sœur et moi [sont|sommes|present|Ma sœur et moi, c’est nous : sommes.] allées au marché. Elle [voulaient|voulait|imparfait|« Elle » est au singulier : ait.] des cerises bien [rouge|rouges|accords|Ce sont les cerises : pluriel.]. Nous en avons [manger|mangé|passecompose|On peut dire « vendu » : participe passé, é.] la moitié en route.',
  'Quand tu arriveras au refuge, tu [verra|verras|futur|Avec tu, le futur se termine par as.] deux portes [bleus|bleues|accords|Une porte : féminin pluriel, bleues.]. La clé [et|est|homophones|On peut dire « était » : verbe être.] sous la pierre plate.'
] };

/* ---------- Labo : prédire, observer, conclure ---------- */
const LABO = { melange: [['du sel fin', 1], ['du sucre en poudre', 1], ['du sirop', 1], ['du sable', 0], ['de l’huile', 0], ['des graviers', 0], ['de la sciure de bois', 0]] };
const TYPES_L = ['melange', 'ombre', 'balance', 'filtre'];
function enigmeLabo(d, type, h) {
  const P = (bon, ...faux) => { const c = h.melange([bon, ...faux]); return { pq: c, pr: c.indexOf(bon) }; };
  if (type === 'melange') {
    const [n, ok] = h.parmi(LABO.melange), hu = /huile/.test(n);
    return { type, s: 'sciences.melanges', d, n, ok, t: n, q: `On verse <b>${n}</b> dans un verre d’eau, puis on remue longtemps.`, note: 'On laisse ensuite reposer une minute.', o: ['On ne voit plus qu’un liquide', 'On voit encore plusieurs parties'], v: ok ? 0 : 1,
      ...P(ok ? 'Le mélange est homogène : on ne distingue plus les parties.' : 'Le mélange est hétérogène : les parties restent visibles.', ok ? 'L’eau a détruit ce qu’on a versé.' : 'On n’a pas versé assez d’eau.', ok ? 'Le mélange est hétérogène.' : 'Le mélange est homogène.'), exp: ok ? `Après avoir versé ${n}, le mélange est homogène. Rien n’a disparu : goûter ou peser le prouverait.` : hu ? 'L’huile ne se mélange pas à l’eau : elle remonte en une couche.' : 'Les morceaux ne se dissolvent pas : on les voit encore dans le verre.' };
  }
  if (type === 'ombre') {
    const [q, plus, ex] = h.parmi([['On <b>approche la lampe</b> de l’objet.', 1, 'Plus la lampe est près, plus l’objet cache de lumière.'], ['On <b>éloigne la lampe</b> de l’objet.', 0, 'De loin, l’objet cache moins de lumière.'], ['On <b>éloigne le mur</b> de l’objet. La lampe ne bouge pas.', 1, 'L’ombre s’élargit quand elle va plus loin.'], ['On <b>approche le mur</b> de l’objet. La lampe ne bouge pas.', 0, 'L’ombre n’a pas la place de s’élargir.']]);
    return { type, s: 'sciences.ombres', d, n: q, plus, mur: /mur/.test(q), t: q, q: `Une petite lampe éclaire un objet devant un mur. ${q}`, note: 'L’objet ne change pas.', o: ['L’ombre grandit', 'L’ombre rétrécit'], v: plus ? 0 : 1, ...P(ex, 'L’objet change de taille.', 'L’ombre garde toujours la taille de l’objet.'), exp: `${ex} L’ombre ${plus ? 'grandit' : 'rétrécit'}.` };
  }
  if (type === 'balance') {
    let a, b, g, r, ex; const nom = ['un ballon de baudruche', 'un petit caillou'];
    if (d === 1) { a = h.n(2, 9) * 100; do { b = h.n(2, 9) * 100; } while (a === b); g = `${a} g`; r = `${b} g`; }
    else { const k = h.n(1, 4), x = h.n(1, 9) * 50, y = h.n(1, 9) * 50; a = k * 1000 + x; b = k * 1000 + (x === y ? y + 50 : y); if (d > 2 && h.n(0, 1)) b = k * 1000 + x / 10; g = `${k} kg ${x} g`; r = `${fr(b)} g`; }
    ex = `${g} = ${fr(a)} g, et de l’autre côté ${fr(b)} g.`;
    return { type, s: 'sciences.mesures', d, n: g, a, b, g, r, t: g + r, q: `À gauche : <b>${g}</b>. À droite : <b>${r}</b>.`, note: '1 kg = 1\u202f000 g.', o: ['La balance penche à gauche', 'La balance penche à droite'], v: a > b ? 0 : 1, ...P(`Le côté ${a > b ? 'gauche' : 'droit'} a la plus grande masse.`, `Le côté ${a > b ? 'droit' : 'gauche'} a la plus grande masse.`, 'La balance penche toujours du côté du plus grand objet.'), exp: `${ex} Elle penche du côté le plus lourd, à ${a > b ? 'gauche' : 'droite'}.` };
  }
  const [n, tout, ex] = h.parmi([['de l’eau et du sable', 0, 'Les grains de sable sont trop gros pour les trous du filtre.'], ['de l’eau salée, bien remuée', 1, 'Le sel dissous est si fin qu’il traverse le filtre avec l’eau.'], ['de l’eau et de la terre', 0, 'Les grains de terre sont trop gros pour les trous du filtre.'], ['de l’eau sucrée, bien remuée', 1, 'Le sucre dissous est si fin qu’il traverse le filtre avec l’eau.']]);
  return { type: 'filtre', s: 'sciences.melanges', d, n, tout, t: n, q: `On verse <b>${n}</b> dans un filtre à café.`, note: 'Le filtre a de tout petits trous.', o: ['Tout traverse le filtre', 'Une partie reste dans le filtre'], v: tout ? 0 : 1, ...P(ex, tout ? 'Le filtre est troué.' : 'L’eau est trop lourde.', tout ? 'Le sel et le sucre disparaissent dans l’eau.' : 'Un filtre arrête toujours tout.'), exp: `${ex} ${tout ? 'Pour le récupérer, il faut faire évaporer l’eau.' : 'L’eau qui passe est plus claire, mais pas forcément bonne à boire.'}` };
}
const SCENE_L = {
  melange(q, e) { const F = `stroke="${ENCRE}" stroke-width="5"`, hu = /huile/.test(q.n), si = /sciure/.test(q.n), c = /sirop/.test(q.n) ? '#f0788c' : '#49b6e6'; return `<path d="M0 0H600V300H0z" fill="#17204d"/><path d="M0 274H600V300H0z" fill="#c98a4b"/><path d="M170 110H430V270H170z" fill="${e ? c : '#49b6e6'}"/>` + (e ? q.ok ? '' : hu ? '<path d="M170 86H430v30H170z" fill="#ffd21f"/>' : `<g fill="${si ? '#e2ab6c' : '#8a5a00'}">${[...Array(44).keys()].map(i => `<circle cx="${184 + i * 53 % 234}" cy="${si ? 104 + i % 3 * 7 : 264 - i % 4 * 8}" r="${/gravier/.test(q.n) ? 8 : 5}"/>`).join('')}</g>` : `<path d="M250 20h100l-20 40h-60z" fill="#fff" ${F}/>`) + '<path d="M170 30V270H430V30" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round"/>'; },
  ombre(q, e) { const L = e && !q.mur ? (q.plus ? 190 : 50) : 110, M = e && q.mur ? (q.plus ? 560 : 400) : 480, k = (M - L) / (300 - L) * 45; return `<path d="M0 0H600V300H0z" fill="#26306a"/><path d="M${M} 0H600V300H${M}z" fill="#fff3b8"/><path d="M${L} 150L${M} ${150 - k}V${150 + k}z" fill="#120d24" opacity=".55"/><path d="M${L} 150L${M} 4V${150 - k}zM${L} 150L${M} 296V${150 + k}z" fill="#ffd21f" opacity=".35"/><path d="M${M} ${150 - k}h16v${2 * k}h-16z" fill="#120d24"/><circle cx="${L}" cy="150" r="20" fill="#ffd21f" stroke="${ENCRE}" stroke-width="5"/><path d="M292 105h16v90h-16z" fill="#e0233f" stroke="${ENCRE}" stroke-width="5"/>`; },
  balance(q, e) { const y = e ? (q.a > q.b ? 34 : -34) : 0, F = `stroke="${ENCRE}" stroke-width="5" stroke-linejoin="round"`, P = (x, dy, t) => `<path d="M${x} ${90 + dy}l-60 90h120z" fill="none" stroke="#fff" stroke-width="5"/><path d="M${x - 78} ${180 + dy}h156q-10 34-78 34t-78-34z" fill="#ffd21f" ${F}/><rect x="${x - 62}" y="${136 + dy}" width="124" height="44" rx="6" fill="#fff" ${F}/><text x="${x}" y="${166 + dy}" text-anchor="middle" font-size="22" font-weight="600" fill="${ENCRE}">${t}</text>`; return `<path d="M0 0H600V300H0z" fill="#17204d"/><path d="M0 274H600V300H0z" fill="#c98a4b"/><path d="M300 76V274M240 274H360" stroke="#c9d2f0" stroke-width="14"/><path d="M150 ${90 + y}L450 ${90 - y}" stroke="#c9d2f0" stroke-width="12"/><circle cx="300" cy="88" r="14" fill="#e0233f" ${F}/>${P(150, y, q.g)}${P(450, -y, q.r)}`; },
  filtre(q, e) { const b = /terre|sable/.test(q.n); return `<path d="M0 0H600V300H0z" fill="#17204d"/><path d="M0 274H600V300H0z" fill="#c98a4b"/><path d="M210 40H390L320 160H280z" fill="#fff" stroke="${ENCRE}" stroke-width="5"/>${e ? (b ? `<g fill="#8a5a00">${[...Array(20).keys()].map(i => `<circle cx="${276 + i * 13 % 50}" cy="${148 - i % 4 * 9}" r="5"/>`).join('')}</g>` : '') : `<path d="M232 62H368L318 150H282z" fill="${b ? '#9a7a4a' : '#49b6e6'}"/>`}<path d="M240 ${e ? 210 : 264}H360V270H240z" fill="#49b6e6"/>${e ? '<path d="M300 162V208" stroke="#49b6e6" stroke-width="6" stroke-dasharray="10 7"/>' : ''}<path d="M240 180V270H360V180" fill="none" stroke="#fff" stroke-width="8"/>`; }
};
