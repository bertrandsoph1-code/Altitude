'use strict';
/* Français, CM1. Programme de cycle 3 du 10/04/2025. Niveau 1 = acquis de CE2, 2 = attendu de CM1, 3 = CM1 solide. Ne pas changer les id ni l'ordre des questions. */
const FRANCAIS = [
{ id: 'nature', titre: 'Les classes de mots', indice: 'Un nom accepte « un » ou « une » devant. Un verbe se conjugue. Un adjectif décrit le nom.',
  lecon: [
    ['La famille du mot', 'Chaque mot a une <b>classe</b> : déterminant, nom, adjectif, verbe, pronom, adverbe, conjonction.', D.phrase([['Le', 'déterminant', 3], ['petit', 'adjectif', 2], ['renard', 'nom', 1], ['court', 'verbe', 4], ['vite', 'adverbe', 5]])],
    ['Des déterminants à reconnaître', '<b>Articles</b> : le, la, les, un, une, des. <b>Possessifs</b> : mon, ta, ses, leur… <b>Démonstratifs</b> : ce, cet, cette, ces.', ''],
    ['Ceux qui ne changent jamais', 'Les <b>adverbes</b> (vite, hier, très, souvent) et les <b>conjonctions de coordination</b> (mais, ou, et, donc, or, ni, car) sont invariables.', '']
  ],
  autre: ['Pense à une équipe', 'Le nom est le capitaine. Le déterminant marche devant lui, l’adjectif le décrit. Le pronom est son remplaçant : « Le renard court » devient « Il court ».', ''],
  q: { 1: [
    M('Touche le <b>verbe</b> conjugué.', 'Les enfants traversent la rivière.', 2, 'Ils traversent, ils traversaient : ce mot se conjugue.'),
    M('Touche l’<b>adjectif</b>.', 'Une énorme vague approche.', 1, '« Énorme » décrit la vague.'),
    Q('Dans « Le chat dort », quelle est la classe du mot « chat » ?', 'nom commun', ['verbe', 'adjectif', 'déterminant'], 'On peut dire « un chat » : c’est un nom.')
  ], 2: [
    M('Touche l’<b>adverbe</b>.', 'Lucas mange lentement sa soupe.', 2, '« Lentement » dit comment il mange. Il est invariable.'),
    M('Touche le déterminant <b>possessif</b>.', 'Nina prête son vélo à un ami.', 2, '« Son vélo » : il dit à qui est le vélo.'),
    M('Touche le déterminant <b>démonstratif</b>.', 'Demain, nous visiterons cette grotte.', 3, '« Cette » montre de quelle grotte on parle.'),
    Q('Quel mot est une conjonction de coordination ?', 'mais', ['vite', 'dans', 'cette'], 'Mais, ou, et, donc, or, ni, car.'),
    Q('Dans « Nous partons », quelle est la classe de « nous » ?', 'pronom personnel', ['déterminant', 'nom commun', 'adverbe'], 'Il désigne des personnes et fait l’action : pronom personnel sujet.')
  ], 3: [
    Q('« Je <b>les</b> vois. » Quelle est la classe de « les » ?', 'pronom', ['déterminant', 'nom', 'adverbe'], 'Il remplace un nom : je vois les oiseaux, je les vois.'),
    Q('Dans quelle phrase « ferme » est-il un <b>verbe</b> ?', 'Elle ferme la porte.', ['La ferme est au bout du chemin.', 'Ce matelas est ferme.', 'Les vaches rentrent à la ferme.'], 'On peut dire « elle fermait » : il se conjugue.'),
    M('Touche l’<b>adverbe</b>.', 'Ce très vieux pont grince.', 1, '« Très » renforce « vieux ». Il ne change jamais.')
  ] } },

{ id: 'sujet', titre: 'Le verbe et son sujet', indice: 'Encadre le sujet avec « C’est… qui » ou « Ce sont… qui ».',
  lecon: [
    ['Trouver le verbe, puis le sujet', 'Change le temps de la phrase : le mot qui change est le <b>verbe</b>. Puis encadre avec <b>« C’est… qui »</b> : tu as le sujet.', D.phrase([['Les loups', 'sujet', 1], ['hurlent', 'verbe', 4], ['la nuit', '', 2]])],
    ['Le chef du sujet', 'Dans « Le chien des voisins aboie », le chef est <b>chien</b> : il est seul. Le verbe reste au singulier, même si « voisins » est tout près.', D.phrase([['Le chien', 'chef', 1], ['des voisins', '', 2], ['aboie', 'verbe', 4]])],
    ['Plusieurs sujets', '« Léna et Tom jouent » : deux personnes, donc pluriel. On peut remplacer par « ils ».', '']
  ],
  autre: ['Pense à un remplaçant', 'Remplace le sujet par il, elle, ils ou elles. « Le chien des voisins », c’est <b>il</b>. Il aboie : pas de « nt ».', ''],
  q: { 1: [
    Q('« Le matin, ma sœur boit du lait. » Quel est le sujet ?', 'ma sœur', ['le matin', 'du lait', 'boit'], 'C’est ma sœur qui boit.'),
    W('Écris « chanter » au présent : « Les oiseaux … »', 'chantent', 'Les oiseaux, ils : on écrit chantent, avec ent.'),
    M('Touche le mot principal du <b>sujet</b>.', 'Sous la pluie, les escargots avancent.', 4, 'Ce sont les escargots qui avancent.')
  ], 2: [
    Q('Complète : « Le chien des voisins … toute la nuit. »', 'aboie', ['aboient', 'aboies', 'aboyer'], 'Le chef du sujet est « chien » : singulier.'),
    W('Écris « jouer » au présent : « Léna et son frère … aux cartes. »', 'jouent', 'Léna et son frère, ils : jouent.'),
    M('Touche le <b>chef</b> du sujet, le nom qui commande le verbe.', 'Les feuilles du vieux chêne tombent.', 1, 'Ce sont les feuilles qui tombent, pas le chêne.'),
    W('Écris « regarder » au présent : « Tu … les étoiles. »', 'regardes', 'Avec tu, il faut un s : tu regardes.')
  ], 3: [
    Q('Complète : « Les clés de la maison … sur la table. »', 'sont', ['est', 'son', 'sommes'], 'Ce sont les clés qui sont sur la table.'),
    M('Touche le mot principal du <b>sujet</b>.', 'Dans la cour résonnent des rires.', 5, 'Ce sont des rires qui résonnent. Le sujet est après le verbe !'),
    W('Écris « porter » au présent : « La maîtresse des grands … un chapeau. »', 'porte', 'La maîtresse, elle : porte.')
  ] } },

{ id: 'phrase', titre: 'Types et formes de phrases', indice: 'Que fait la phrase ? Elle raconte, elle demande, ou elle donne un ordre ?',
  lecon: [
    ['Trois types', '<b>Déclarative</b> : elle raconte. <b>Interrogative</b> : elle pose une question. <b>Impérative</b> : elle donne un ordre ou un conseil, sans sujet écrit : « Ferme la porte. »', ''],
    ['Deux formes en plus', '<b>Négative</b> : ne… pas, ne… jamais, ne… plus, ne… rien. <b>Exclamative</b> : elle montre une émotion, avec un « ! ».', D.phrase([['Il', '', 1], ['ne', 'négation', 4], ['vient', '', 2], ['jamais', 'négation', 4]])],
    ['Trois façons de demander', '« Tu viens ? », « Est-ce que tu viens ? », « Viens-tu ? » Dans la dernière, le sujet passe <b>après</b> le verbe, avec un trait d’union.', '']
  ],
  autre: ['Pense à ta voix', 'Lis la phrase à voix haute. Ta voix monte ? C’est une question. Tu parles comme un capitaine ? C’est un ordre.', ''],
  q: { 1: [
    Q('« Range tes affaires. » Quel est le type de cette phrase ?', 'impérative', ['interrogative', 'déclarative', 'négative'], 'Elle donne un ordre, et le sujet n’est pas écrit.'),
    Q('Quelle phrase est à la forme négative ?', 'Il ne pleut plus.', ['Il pleut encore.', 'Pleut-il ?', 'Quelle pluie !'], '« Ne… plus » est une négation.')
  ], 2: [
    Q('Quelle question est écrite avec le sujet <b>après</b> le verbe ?', 'Aimes-tu la neige ?', ['Tu aimes la neige ?', 'Est-ce que tu aimes la neige ?', 'Tu aimes quoi ?'], '« Tu » est après « aimes », avec un trait d’union.'),
    Q('Quel est le contraire de « Il mange toujours à la cantine » ?', 'Il ne mange jamais à la cantine.', ['Il ne mange plus à la cantine.', 'Il mange jamais à la cantine.', 'Il ne mange pas toujours à la cantine.'], 'Le contraire de toujours est jamais. Et il faut les deux mots : ne et jamais.'),
    Q('« Quel beau but tu as marqué ! » Cette phrase sert à :', 'montrer une émotion', ['poser une question', 'donner un ordre', 'dire non'], 'C’est une phrase exclamative.'),
    W('Écris le mot qui manque : « Je … vois rien. »', 'ne', 'La négation a deux morceaux : ne… rien.')
  ], 3: [
    Q('« Tu fermes la fenêtre. » Quelle est la phrase impérative qui dit la même chose ?', 'Ferme la fenêtre.', ['Fermes la fenêtre.', 'Fermes-tu la fenêtre ?', 'Tu fermes la fenêtre !'], 'À l’impératif, un verbe en er ne prend pas de s avec une seule personne.'),
    Q('Quelle question est bien écrite ?', 'A-t-il fini ?', ['A-il fini ?', 'A t’il fini ?', 'At-il fini ?'], 'Entre deux voyelles, on ajoute un t entre deux traits d’union.'),
    Q('Quelle phrase veut dire qu’il reste <b>un peu</b> de pain ?', 'Il n’y a plus beaucoup de pain.', ['Il n’y a plus de pain.', 'Il n’y a jamais de pain.', 'Il n’y a aucun pain.'], '« Plus beaucoup » : il en reste, mais peu.')
  ] } },

{ id: 'complements', titre: 'Les compléments', indice: 'Peux-tu déplacer ou supprimer le groupe ? Oui : complément circonstanciel. Non : complément d’objet.',
  lecon: [
    ['Le complément d’objet', 'Il complète le verbe et on ne peut pas le déplacer. « Zoé mange <b>une pomme</b>. » Zoé mange quoi ? Une pomme.', D.phrase([['Zoé', 'sujet', 1], ['mange', 'verbe', 4], ['une pomme', 'COD', 2]])],
    ['COD ou COI ?', '<b>COD</b> : directement après le verbe. « Il regarde la mer. » <b>COI</b> : avec un petit mot, à ou de. « Il parle <b>à</b> son frère. »', D.phrase([['Il', 'sujet', 1], ['parle', 'verbe', 4], ['à son frère', 'COI', 3]])],
    ['Le complément circonstanciel', 'Il dit où, quand ou comment. On peut le déplacer : « <b>Ce soir</b>, Zoé lit. » « Zoé lit <b>ce soir</b>. »', D.phrase([['Ce soir', 'complément circonstanciel', 5], ['Zoé', 'sujet', 1], ['lit', 'verbe', 4]])]
  ],
  autre: ['Pense à un train', 'Le sujet, le verbe et le complément d’objet sont les wagons du milieu : ils restent attachés. Le complément circonstanciel est un wagon qu’on accroche devant ou derrière, ou qu’on enlève.', ''],
  q: { 1: [
    Q('« Le facteur apporte une lettre. » Quel est le complément d’objet ?', 'une lettre', ['le facteur', 'apporte', 'une'], 'Il apporte quoi ? Une lettre.'),
    Q('« Demain, nous irons à la plage. » Quel groupe dit <b>quand</b> ?', 'demain', ['nous', 'irons', 'à la plage'], 'Demain répond à la question « quand ? ».')
  ], 2: [
    Q('« Samir téléphone à sa grand-mère. » Quelle est la fonction de « à sa grand-mère » ?', 'COI', ['COD', 'sujet', 'complément circonstanciel'], 'Il téléphone à qui ? Avec « à », c’est un complément d’objet indirect.'),
    Q('« La nuit, les hiboux chassent les souris. » Quel groupe peut-on déplacer ?', 'la nuit', ['les hiboux', 'les souris', 'chassent'], '« Les hiboux chassent les souris la nuit » : complément circonstanciel.'),
    Q('Par quel mot peut-on remplacer le COD : « Je lis <b>ces livres</b> » ?', 'les', ['leur', 'ils', 'lui'], 'Je les lis. « Les » est un pronom complément.'),
    M('Touche le mot principal du <b>COD</b>.', 'Chaque soir, Lina nourrit ses poissons.', 5, 'Elle nourrit quoi ? Ses poissons.')
  ], 3: [
    Q('Dans quelle phrase « le matin » est-il un <b>COD</b> ?', 'Je préfère le matin.', ['Je cours le matin.', 'Le matin, je cours.', 'Il dort le matin.'], 'Je préfère quoi ? Le matin. On ne peut pas le déplacer.'),
    Q('« Il pense à ses vacances. » Quelle est la fonction de « à ses vacances » ?', 'COI', ['COD', 'complément circonstanciel', 'sujet'], 'Penser à quelque chose : complément d’objet indirect.'),
    Q('Quelle phrase garde son sens principal si on enlève le groupe en gras ?', 'Elle dessine un chat <b>dans la cuisine</b>.', ['Elle rencontre <b>sa cousine</b>.', 'Il ressemble <b>à son père</b>.', '<b>Mon voisin</b> chante.'], 'Le complément circonstanciel se supprime : « Elle dessine un chat. »')
  ] } },

{ id: 'accords', titre: 'Les accords du groupe nominal', indice: 'Cherche le nom : il commande. Est-il masculin ou féminin ? Singulier ou pluriel ?',
  lecon: [
    ['Le nom commande', 'Dans « des chaussures neuves », le nom <b>chaussures</b> est féminin pluriel. Il donne son genre et son nombre au déterminant et à l’adjectif.', D.phrase([['des', 'pluriel', 3], ['chaussures', 'nom', 1], ['neuves', 'féminin pluriel', 2]])],
    ['Des pluriels en x', 'un cheval, des <b>chevaux</b> ; un bateau, des <b>bateaux</b> ; un jeu, des <b>jeux</b>. Un mot qui finit déjà par s, x ou z ne change pas : une souris, des souris.', ''],
    ['Des féminins qui s’entendent', 'léger, <b>légère</b> ; heureux, <b>heureuse</b> ; blanc, <b>blanche</b> ; gentil, <b>gentille</b> ; neuf, <b>neuve</b>.', '']
  ],
  autre: ['Pense à un chef d’orchestre', 'Le nom lève sa baguette : « Nous sommes plusieurs, et au féminin ! » Tous les mots de son groupe jouent la même note.', ''],
  q: { 1: [
    W('Écris au pluriel : « un chat noir », « des … »', 'chats noirs', 'Le nom et l’adjectif prennent un s.'),
    W('Écris au féminin : « un ami content », « une amie … »', 'contente', 'Au féminin, on ajoute un e.')
  ], 2: [
    W('Écris au pluriel : « un cheval », « des … »', 'chevaux', 'La plupart des mots en al font aux.'),
    W('Écris « léger » comme il faut : « une valise … »', 'légère', 'Valise est féminin : légère, avec un accent grave.'),
    W('Écris « blanc » comme il faut : « des fleurs … »', 'blanches', 'Fleurs est féminin pluriel : blanches.'),
    Q('Quel groupe est bien écrit ?', 'des gâteaux délicieux', ['des gâteaus délicieux', 'des gâteaux délicieuxs', 'des gâteau délicieux'], 'Un gâteau, des gâteaux. Délicieux finit déjà par x.'),
    W('Écris « heureux » comme il faut : « des filles … »', 'heureuses', 'Heureux, heureuse, et un s au pluriel.')
  ], 3: [
    Q('Complète : « Les murs de la chambre sont … »', 'bleus', ['bleue', 'bleu', 'bleues'], 'Ce sont les murs qui sont bleus : masculin pluriel.'),
    W('Écris au pluriel : « un vieux journal », « de … »', 'vieux journaux', 'Vieux ne change pas. Journal devient journaux.'),
    W('Écris « gros » comme il faut : « trois … araignées »', 'grosses', 'Araignées est féminin pluriel : grosses.')
  ] } },

{ id: 'present', titre: 'Le présent', indice: 'Trouve d’abord le sujet, puis regarde la fin du verbe.',
  lecon: [
    ['Verbes en er', 'Je chant<b>e</b>, tu chant<b>es</b>, il chant<b>e</b>, nous chant<b>ons</b>, vous chant<b>ez</b>, ils chant<b>ent</b>.', D.tableau([['je', 'chante', 'nous', 'chantons'], ['tu', 'chantes', 'vous', 'chantez'], ['il', 'chante', 'ils', 'chantent']])],
    ['Verbes comme finir', 'Je fin<b>is</b>, tu fin<b>is</b>, il fin<b>it</b>, nous fin<b>issons</b>, vous fin<b>issez</b>, ils fin<b>issent</b>.', ''],
    ['Les rebelles', 'vous <b>faites</b>, vous <b>dites</b>, ils <b>font</b>, ils <b>vont</b>, je <b>peux</b>, tu <b>veux</b>, ils <b>viennent</b>, ils <b>prennent</b>.', ''],
    ['Garder le même son', 'Nous man<b>ge</b>ons et nous lan<b>ç</b>ons : le e et la cédille gardent le son du verbe.', '']
  ],
  autre: ['Pense à des chaussures', 'Chaque sujet a ses chaussures. Avec tu, des chaussures en <b>s</b>. Avec ils, en <b>nt</b>. Avec nous, en <b>ons</b>. Le bon verbe a les chaussures de son sujet.', ''],
  q: { 1: [
    h => qConj(h, ['chanter'], 'pr', undefined, 'Verbes en er : e, es, e, ons, ez, ent.'),
    h => qConj(h, ['être', 'avoir'], 'pr', undefined, 'À savoir par cœur.'),
    Q('Complète : « Tu … la porte. »', 'fermes', ['ferme', 'ferment', 'fermez'], 'Avec tu, un verbe en er prend es.')
  ], 2: [
    h => h.n(0, 1) ? qConj(h, ['finir'], 'pr', undefined, 'Verbes comme finir : is, is, it, issons, issez, issent.') : qConj(h, ['manger', 'lancer'], 'pr', undefined, 'Devant ons, on garde le son : nous mangeons, nous lançons.'),
    h => qConj(h, ['faire', 'dire', 'aller'], 'pr', undefined, 'Attention : vous faites, vous dites, ils font, ils vont.'),
    h => qConj(h, ['pouvoir', 'vouloir', 'voir'], 'pr', undefined, 'Je peux, tu veux : x. Il peut, il voit : t.')
  ], 3: [
    h => qConj(h, ['prendre', 'venir'], 'pr', undefined, 'Je prends, il prend, ils prennent. Je viens, ils viennent.'),
    h => qConj(h, ['faire', 'dire', 'pouvoir', 'vouloir', 'manger', 'lancer'], 'pr', [3, 4, 5], 'Regarde bien nous, vous et ils.'),
    W('Écris « nettoyer » au présent : « Il … sa chambre. »', 'nettoie', 'Devant un e muet, le y devient i : il nettoie.')
  ] } },

{ id: 'imparfait', titre: 'L’imparfait', indice: 'Toujours les mêmes fins : ais, ais, ait, ions, iez, aient.',
  lecon: [
    ['Avant, ça durait', 'L’imparfait raconte ce qui durait ou se répétait dans le passé : « Quand j’étais petit, je <b>dormais</b> avec un panda. »', ''],
    ['Un seul jeu de fins', 'Pour tous les verbes : <b>ais, ais, ait, ions, iez, aient</b>. On part du présent avec « nous » : nous finiss-ons, je <b>finiss</b>ais.', D.tableau([['je', 'finissais', 'nous', 'finissions'], ['tu', 'finissais', 'vous', 'finissiez'], ['il', 'finissait', 'ils', 'finissaient']])],
    ['Deux surprises', '<b>Être</b> : j’étais. Et pour garder le son : je man<b>ge</b>ais, je lan<b>ç</b>ais. Mais nous mangions, nous lancions.', '']
  ],
  autre: ['Pense à un vieux film', 'Dans un vieux film, on voit le décor : il pleuvait, les gens marchaient, un chien aboyait. L’imparfait, c’est le décor du passé.', ''],
  q: { 1: [
    h => qConj(h, ['chanter'], 'im', undefined, 'ais, ais, ait, ions, iez, aient.'),
    Q('Quelle phrase est à l’imparfait ?', 'Il neigeait souvent.', ['Il neige souvent.', 'Il neigera souvent.', 'Il a neigé souvent.'], 'La fin ait indique l’imparfait.')
  ], 2: [
    h => qConj(h, ['être', 'avoir', 'finir'], 'im', undefined, 'J’étais, j’avais, je finissais.'),
    h => qConj(h, ['aller', 'faire', 'dire', 'venir'], 'im', undefined, 'On part de « nous » au présent : nous fais-ons, je faisais.')
  ], 3: [
    h => qConj(h, ['manger', 'lancer'], 'im', undefined, 'Je mangeais, mais nous mangions. Je lançais, mais nous lancions.'),
    h => qConj(h, ['voir', 'prendre', 'pouvoir', 'vouloir'], 'im', undefined, 'Nous voyons, je voyais. Nous prenons, je prenais.')
  ] } },

{ id: 'futur', titre: 'Le futur', indice: 'Cherche le r : il est toujours juste avant la fin. Puis : ai, as, a, ons, ez, ont.',
  lecon: [
    ['Ce qui arrivera', 'On garde souvent le verbe entier, puis on ajoute <b>ai, as, a, ons, ez, ont</b> : chanter, je chanter<b>ai</b>.', D.tableau([['je', 'chanterai', 'nous', 'chanterons'], ['tu', 'chanteras', 'vous', 'chanterez'], ['il', 'chantera', 'ils', 'chanteront']])],
    ['Les débuts à retenir', 'être : je <b>ser</b>ai. avoir : j’<b>aur</b>ai. aller : j’<b>ir</b>ai. faire : je <b>fer</b>ai. venir : je <b>viendr</b>ai. voir : je <b>verr</b>ai. pouvoir : je <b>pourr</b>ai. vouloir : je <b>voudr</b>ai.', ''],
    ['Le e qu’on n’entend pas', 'On dit « je jou’rai », mais on écrit je jou<b>e</b>rai. Le verbe entier est dedans : jouer + ai.', '']
  ],
  autre: ['Pense au verbe avoir', 'Les fins du futur ressemblent au verbe avoir : j’<b>ai</b>, tu <b>as</b>, il <b>a</b>, ils <b>ont</b>. Chanter + ai, chanter + as, chanter + a, chanter + ont.', ''],
  q: { 1: [
    h => qConj(h, ['chanter', 'finir'], 'fu', undefined, 'Le verbe entier, puis ai, as, a, ons, ez, ont.'),
    Q('Quelle phrase est au futur ?', 'Nous partirons à midi.', ['Nous partions à midi.', 'Nous partons à midi.', 'Nous sommes partis à midi.'], 'On voit le r juste avant ons.')
  ], 2: [
    h => qConj(h, ['être', 'avoir', 'aller', 'faire'], 'fu', undefined, 'Débuts à retenir : ser, aur, ir, fer.'),
    h => qConj(h, ['dire', 'prendre', 'manger', 'lancer'], 'fu', undefined, 'Dire et prendre perdent leur e : je dirai, je prendrai.')
  ], 3: [
    h => qConj(h, ['venir', 'voir', 'pouvoir', 'vouloir'], 'fu', undefined, 'Débuts à retenir : viendr, verr, pourr, voudr.'),
    W('Écris « oublier » au futur : « Tu n’… pas ton sac. »', 'oublieras', 'Oublier + as : on garde le e, même si on ne l’entend pas.'),
    W('Écris « jouer » au futur : « Demain, ils … dehors. »', 'joueront', 'Jouer + ont. On n’entend pas le e, mais on l’écrit.')
  ] } },

{ id: 'passecompose', titre: 'Le passé composé', indice: 'Deux mots : avoir ou être au présent, puis le participe passé.',
  lecon: [
    ['Deux mots', '<b>Avoir</b> ou <b>être</b> au présent, puis le <b>participe passé</b> : j’ai chanté, il est venu.', D.phrase([['Elle', 'sujet', 1], ['a', 'auxiliaire', 4], ['chanté', 'participe passé', 2]])],
    ['Avec être, on accorde', 'Le participe suit le sujet : il est parti, elle est parti<b>e</b>, ils sont parti<b>s</b>, elles sont parti<b>es</b>.', D.tableau([['il', 'est parti', 'ils', 'sont partis'], ['elle', 'est partie', 'elles', 'sont parties']])],
    ['Dire non', 'Les deux mots de la négation entourent l’auxiliaire : « Je <b>n’</b>ai <b>pas</b> compris. »', '']
  ],
  autre: ['Pense à deux aiguilles', 'Comme une horloge : la première aiguille, l’auxiliaire, dit qui. La deuxième, le participe, dit quelle action. Il faut les deux pour lire l’heure.', ''],
  q: { 1: [
    h => qConj(h, ['chanter', 'finir'], 'pc', undefined, 'Avoir au présent, puis chanté ou fini.'),
    Q('Quel est l’infinitif de « nous avons <b>pris</b> » ?', 'prendre', ['prier', 'priser', 'avoir'], 'Prendre donne pris au participe passé.')
  ], 2: [
    h => qConj(h, ['aller', 'venir'], 'pc', undefined, 'Avec être, on accorde avec le sujet.'),
    h => qConj(h, ['faire', 'dire', 'voir', 'prendre', 'avoir', 'être'], 'pc', undefined, 'Participes : fait, dit, vu, pris, eu, été.'),
    Q('Quelle phrase est bien écrite ?', 'Nous n’avons pas mangé.', ['Nous n’avons mangé pas.', 'Nous avons pas mangé.', 'Nous n’avons pas manger.'], 'N’ et pas entourent l’auxiliaire, puis vient le participe en é.')
  ], 3: [
    Q('Complète : « Les filles sont … à huit heures. »', 'arrivées', ['arrivés', 'arrivée', 'arriver'], 'Avec être, on accorde avec « les filles » : féminin pluriel.'),
    W('Écris « partir » au passé composé : « Ma mère est … tôt. »', 'partie', 'Avec être, on accorde avec « ma mère » : e.'),
    h => qConj(h, ['pouvoir', 'vouloir', 'venir', 'aller'], 'pc', undefined, 'Participes : pu, voulu, venu, allé.')
  ] } },

{ id: 'homophones', titre: 'Les mots qui se ressemblent', indice: 'Remplace le mot : avait, étaient, était, « mon » ou « ou bien ».',
  lecon: [
    ['a ou à', 'Si tu peux dire <b>avait</b>, écris <b>a</b>. Sinon, écris <b>à</b>. « Il a faim » : il avait faim.', ''],
    ['est ou et, son ou sont', 'On peut dire <b>était</b> : écris <b>est</b>. On peut dire <b>étaient</b> : écris <b>sont</b>. On peut dire « mon » : écris <b>son</b>.', ''],
    ['on ou ont, ou ou où', 'On peut dire <b>avaient</b> : écris <b>ont</b>. On peut dire « ou bien » : écris <b>ou</b>. Pour un lieu : <b>où</b>.', '']
  ],
  autre: ['Pense à un détective', 'Deux suspects se ressemblent. Fais passer le test à chacun : mets la phrase à hier. Celui qui change est un verbe.', ''],
  q: { 1: [
    W('Écris le mot qui manque (a ou à) : « Elle … mal au genou. »', 'a', 'Elle avait mal : c’est le verbe avoir.'),
    W('Écris le mot qui manque (et ou est) : « Le panda … gourmand. »', 'est', 'Le panda était gourmand : c’est le verbe être.'),
    W('Écris le mot qui manque (son ou sont) : « Il range … bureau. »', 'son', 'On peut dire « mon bureau ».')
  ], 2: [
    W('Écris le mot qui manque (on ou ont) : « Mes cousins … gagné. »', 'ont', 'Ils avaient gagné : verbe avoir.'),
    W('Écris le mot qui manque (ou, où) : « Je sais … tu te caches. »', 'où', 'C’est un lieu : où, avec un accent.'),
    W('Écris le mot qui manque (a ou à) : « Il pense … son match. »', 'à', '« Il pense avait son match » ne marche pas : à.'),
    Q('Complète : « … chaussures sont mouillées. » Ce sont les chaussures de Paul.', 'Ses', ['Ces', 'C’est', 'S’est'], 'Ce sont les siennes : ses.')
  ], 3: [
    Q('Complète : « … la fin du film. »', 'C’est', ['Ses', 'Ces', 'S’est'], 'On peut dire « cela est » : c’est.'),
    W('Écris « jouer » comme il faut : « Il veut … dehors. »', 'jouer', 'Il veut vendre : infinitif, donc er.'),
    W('Écris « manger » comme il faut : « Il a … sa soupe. »', 'mangé', 'Il a vendu sa soupe : participe passé, donc é.')
  ] } },

{ id: 'mots', titre: 'Le vocabulaire', indice: 'Coupe le mot en morceaux : préfixe, radical, suffixe. Puis regarde la phrase autour.',
  lecon: [
    ['Les mots en famille', 'dent, dentiste, dentaire, dentelé : ils partagent le même <b>radical</b>. Un <b>préfixe</b> se met devant (<b>re</b>faire), un <b>suffixe</b> derrière (dent<b>iste</b>).', ''],
    ['Pareil ou contraire', 'Des <b>synonymes</b> ont presque le même sens : content, joyeux. Des <b>antonymes</b> ont un sens contraire : content, triste.', ''],
    ['Trois façons de parler', '<b>Familier</b> : un bouquin, avec les copains. <b>Courant</b> : un livre. <b>Soutenu</b> : un ouvrage. On choisit selon la personne à qui l’on parle.', D.temps([['familier', 'une bagnole'], ['courant', 'une voiture', 1], ['soutenu', 'une automobile']])]
  ],
  autre: ['Pense à des briques', 'in + croy + able : ce qu’on ne peut pas croire. Chaque brique a un sens, et tu en connais déjà beaucoup.', ''],
  q: { 1: [
    Q('Quel mot est de la même famille que « terre » ?', 'terrain', ['terrible', 'terminer', 'terminus'], 'Terrain vient de terre. Terrible est de la famille de terreur.'),
    Q('Quel est le contraire de « rapide » ?', 'lent', ['vite', 'pressé', 'fort'], 'Rapide et lent sont des antonymes.'),
    Q('Que veut dire « relire » ?', 'lire encore une fois', ['lire mal', 'ne pas lire', 'lire avant'], 'Le préfixe re- veut dire « encore ».')
  ], 2: [
    W('Écris le contraire de « possible », avec un préfixe.', 'impossible', 'Devant p, b ou m, in- devient im-.'),
    Q('Quel mot est <b>familier</b> ?', 'bouffer', ['manger', 'se nourrir', 'déjeuner'], 'Avec un adulte ou à l’écrit, on choisit « manger ».'),
    Q('Ton message est pour la directrice. Quelle phrase choisis-tu ?', 'Pourriez-vous m’aider, s’il vous plaît ?', ['Tu peux m’aider ou quoi ?', 'Hé, file-moi un coup de main !', 'Aide-moi vite !'], 'On la vouvoie, avec une question polie.'),
    Q('Quel mot remplace le mieux « grand » dans « un grand bruit » ?', 'fort', ['haut', 'long', 'âgé'], 'Un bruit est fort. Un synonyme dépend de la phrase.'),
    Q('« Une fillette » est :', 'une petite fille', ['une grande fille', 'une fille méchante', 'plusieurs filles'], 'Le suffixe -ette veut souvent dire « petit ».')
  ], 3: [
    Q('« Il a les yeux plus gros que le ventre. » Que veut dire cette expression ?', 'Il prend plus à manger qu’il ne peut finir.', ['Il a de très gros yeux.', 'Il a mal au ventre.', 'Il regarde son ventre.'], 'C’est le sens figuré : il ne faut pas lire mot à mot.'),
    W('Écris l’adverbe formé sur « lent ».', 'lentement', 'On prend le féminin « lente », puis on ajoute -ment.'),
    Q('Quel mot est <b>soutenu</b> ?', 'une demeure', ['une baraque', 'une maison', 'un chez-moi'], 'Baraque est familier, maison est courant, demeure est soutenu.')
  ] } },

{ id: 'lecture', titre: 'Lire entre les lignes', indice: 'Cherche les indices : un objet, un bruit, un geste. Puis demande-toi ce qu’ils prouvent.',
  lecon: [
    ['Écrit, ou caché ?', 'Certaines réponses sont écrites dans le texte. D’autres se devinent avec des <b>indices</b>. « Il ouvrit son parapluie » : le texte ne dit pas qu’il pleut, mais tu le sais.', ''],
    ['Qui est « il » ?', 'Les pronoms remplacent des personnages. À chaque « il », « elle » ou « lui », demande-toi : de qui parle-t-on ?', ''],
    ['Relire avant de répondre', 'Lis la question, puis <b>retourne dans le texte</b>. Pose ton doigt sur la phrase qui prouve ta réponse.', '']
  ],
  autre: ['Pense à une enquête', 'Un bon détective ne dit pas « je crois ». Il montre la preuve. Pour chaque réponse, trouve le mot du texte qui te donne raison.', ''],
  q: { 1: [
    Q('<q>Maya secoua la neige de ses bottes avant d’entrer.</q> En quelle saison sommes-nous ?', 'en hiver', ['en été', 'en automne', 'on ne peut pas savoir'], 'L’indice est la neige sur les bottes.'),
    Q('<q>Le chien de Karim a mangé ses devoirs. Il est furieux.</q> Qui est furieux, d’après le sens ?', 'Karim', ['le chien', 'la voisine', 'les devoirs'], 'Ce sont les devoirs de Karim qui ont disparu : il a une raison d’être furieux.')
  ], 2: [
    Q('<q>Tom regarda sa montre pour la dixième fois. Il tapait du pied. Toujours aucun bus à l’horizon.</q> Que ressent Tom ?', 'de l’impatience', ['de la peur', 'de la joie', 'de la fatigue'], 'La montre, le pied qui tape et le bus qui n’arrive pas : trois indices.'),
    Q('<q>La salle s’éteignit. Le rideau rouge s’ouvrit, et tout le monde se tut.</q> Où se passe la scène ?', 'dans un théâtre', ['dans une gare', 'dans une forêt', 'dans une piscine'], 'Le rideau rouge et le silence du public sont les indices.'),
    Q('<q>« Bien sûr que je n’ai pas peur », dit Hugo en serrant très fort la main de sa sœur.</q> Que comprend-on ?', 'Hugo a peur, mais il ne veut pas le dire.', ['Hugo n’a pas peur du tout.', 'Sa sœur a peur.', 'Hugo est en colère.'], 'Son geste contredit ses paroles.')
  ], 3: [
    Q('<q>Le renard félicita longuement le corbeau pour sa belle voix. Il ne quittait pas le fromage des yeux.</q> Pourquoi le renard fait-il des compliments ?', 'Il veut le fromage.', ['Il aime la musique.', 'Il est l’ami du corbeau.', 'Il veut apprendre à chanter.'], 'Ce qu’il regarde montre ce qu’il veut vraiment.'),
    Q('<q>Lundi, le vase était sur l’étagère. Mardi matin, il y avait de l’eau par terre, des fleurs sous la table et un chat très silencieux.</q> Que s’est-il sûrement passé ?', 'Le chat a fait tomber le vase.', ['Il a plu dans la maison.', 'Quelqu’un a lavé le sol.', 'Le chat a cueilli des fleurs.'], 'L’eau, les fleurs et le chat trop sage : les indices vont ensemble.'),
    Q('<q>Grand-père dit toujours que l’ascenseur est trop lent. Il monte pourtant les trois étages en soufflant comme un bœuf.</q> Que peut-on penser ?', 'Les escaliers le fatiguent, mais il ne veut pas l’avouer.', ['L’ascenseur est en panne.', 'Il habite au premier étage.', 'Il élève des bœufs.'], '« En soufflant comme un bœuf » montre qu’il est fatigué. C’est une comparaison.')
  ] } }
];

/* ---------- AJOUTS v4 ---------- */
Object.assign(V, {
  'nettoyer': { pr: 'nettoie nettoies nettoie nettoyons nettoyez nettoient', im: 'nettoy', fu: 'nettoier', ps: 'nettoyai nettoyas nettoya nettoyâmes nettoyâtes nettoyèrent', pp: 'nettoyé', ip: 'nettoie nettoyons nettoyez' },
  'employer': { pr: 'emploie emploies emploie employons employez emploient', im: 'employ', fu: 'emploier', ps: 'employai employas employa employâmes employâtes employèrent', pp: 'employé', ip: 'emploie employons employez' },
  'essuyer': { pr: 'essuie essuies essuie essuyons essuyez essuient', im: 'essuy', fu: 'essuier', ps: 'essuyai essuyas essuya essuyâmes essuyâtes essuyèrent', pp: 'essuyé', ip: 'essuie essuyons essuyez' },
  'appeler': { pr: 'appelle appelles appelle appelons appelez appellent', im: 'appel', fu: 'appeller', ps: 'appelai appelas appela appelâmes appelâtes appelèrent', pp: 'appelé', ip: 'appelle appelons appelez' },
  'jeter': { pr: 'jette jettes jette jetons jetez jettent', im: 'jet', fu: 'jetter', ps: 'jetai jetas jeta jetâmes jetâtes jetèrent', pp: 'jeté', ip: 'jette jetons jetez' },
  'acheter': { pr: 'achète achètes achète achetons achetez achètent', im: 'achet', fu: 'achèter', ps: 'achetai achetas acheta achetâmes achetâtes achetèrent', pp: 'acheté', ip: 'achète achetons achetez' },
  'peler': { pr: 'pèle pèles pèle pelons pelez pèlent', im: 'pel', fu: 'pèler', ps: 'pelai pelas pela pelâmes pelâtes pelèrent', pp: 'pelé', ip: 'pèle pelons pelez' }
});
FRANCAIS.push({ id: 'verbesy', titre: 'Verbes en yer, eler, eter', indice: 'Écoute la fin : entends-tu « ons » ou « ez » ? Si oui, garde le verbe comme à l’infinitif. Sinon, il change.',
  lecon: [
    ['Le y devient i', 'Nettoyer, employer, essuyer : quand la fin ne s’entend pas (e, es, ent), le <b>y</b> devient <b>i</b>. Je netto<b>i</b>e, mais nous netto<b>y</b>ons.', D.tableau([['je', 'nettoie', 'nous', 'nettoyons'], ['tu', 'nettoies', 'vous', 'nettoyez'], ['il', 'nettoie', 'ils', 'nettoient']])],
    ['Appeler et jeter doublent', 'J’appe<b>ll</b>e, tu je<b>tt</b>es, mais nous appe<b>l</b>ons, vous je<b>t</b>ez. La consonne double devant une fin qu’on n’entend pas.', D.tableau([['j’', 'appelle', 'nous', 'appelons'], ['tu', 'appelles', 'vous', 'appelez'], ['il', 'appelle', 'ils', 'appellent']])],
    ['Acheter et peler prennent un accent', 'J’ach<b>è</b>te, il p<b>è</b>le, mais nous achetons, vous pelez. L’accent grave fait le même travail que la consonne double.', D.tableau([['j’', 'achète', 'nous', 'achetons'], ['tu', 'achètes', 'vous', 'achetez'], ['il', 'achète', 'ils', 'achètent']])],
    ['Et payer ?', 'Pour les verbes en <b>ayer</b>, les deux sont justes : il pa<b>i</b>e ou il pa<b>y</b>e.', '']
  ],
  autre: ['Pense à une botte', 'Dans le tableau, entoure je, tu, il et ils : cela dessine une <b>botte</b>. Dans la botte, le verbe change. Dehors, avec nous et vous, il reste comme à l’infinitif.', D.tableau([['je', '<b>jette</b>', 'nous', 'jetons'], ['tu', '<b>jettes</b>', 'vous', 'jetez'], ['il', '<b>jette</b>', 'ils', '<b>jettent</b>']])],
  q: { 1: [
    Q('Complète : « Elle … la table. »', 'essuie', ['essuye', 'essuient', 'essuies'], 'Devant le e qu’on n’entend pas, le y devient i.'),
    Q('Complète : « Nous … nos amis. »', 'appelons', ['appellons', 'appelon', 'appelont'], 'Avec nous, on entend la fin : un seul l.')
  ], 2: [
    h => qConj(h, ['nettoyer', 'employer', 'essuyer'], 'pr', undefined, 'La fin s’entend avec nous et vous : on garde y. Sinon : i.'),
    h => qConj(h, ['appeler', 'jeter'], 'pr', undefined, 'La consonne double, sauf avec nous et vous.'),
    h => qConj(h, ['acheter', 'peler'], 'pr', undefined, 'Un accent grave, sauf avec nous et vous.')
  ], 3: [
    h => qConj(h, ['nettoyer', 'appeler', 'jeter', 'acheter', 'essuyer', 'peler'], 'pr', undefined, 'Pense à la botte : je, tu, il et ils changent.'),
    Q('Quelle phrase est bien écrite ?', 'Ils jettent le papier et nous nettoyons.', ['Ils jetent le papier et nous nettoyons.', 'Ils jettent le papier et nous nettoions.', 'Ils jètent le papier et nous nettoyons.'], 'Ils jettent : deux t. Nous nettoyons : y.'),
    M('Touche le verbe <b>mal écrit</b>.', 'Vous jettez les épluchures pendant qu’il pèle une pomme.', 1, 'Avec vous, un seul t : vous jetez.')
  ], 4: [
    h => qConj(h, ['nettoyer', 'appeler', 'jeter', 'acheter'], 'fu', undefined, 'Défi : au futur, le changement est partout, même avec nous et vous.')
  ] } });
AJOUTE(FRANCAIS, 'accords', 2,
  Q('Dans « un vieux pont de pierre », quel est le <b>nom noyau</b> ?', 'pont', ['pierre', 'vieux', 'un'], 'C’est lui qui commande : on parle d’un pont. « De pierre » le complète.'),
  Q('Dans « une longue route déserte », quelle est la fonction de « déserte » ?', 'épithète du nom « route »', ['sujet du verbe', 'complément d’objet', 'nom noyau'], 'L’adjectif placé à côté du nom, dans le groupe nominal, est épithète.'));
AJOUTE(FRANCAIS, 'accords', 3,
  Q('Dans quelle phrase l’adjectif est-il <b>épithète</b> ?', 'Le petit renard dort.', ['Le renard est petit.', 'Ce renard semble petit.', 'Il devient petit.'], 'Épithète : collé au nom. Après être, sembler ou devenir, il est attribut du sujet.'),
  M('Touche le <b>nom noyau</b> du sujet.', 'Les grandes fenêtres de la maison brillent.', 2, 'Ce sont les fenêtres qui brillent. « De la maison » complète ce nom.'));
AJOUTE(FRANCAIS, 'complements', 2,
  Q('Remplace le groupe en gras : « Je parle <b>à mes cousins</b>. »', 'Je leur parle.', ['Je les parle.', 'Je lui parle.', 'Je leurs parle.'], 'Parler à plusieurs personnes : leur, sans s devant un verbe.'),
  Q('« Le gardien ouvre la grille. » Remplace « la grille » par un pronom.', 'Le gardien l’ouvre.', ['Le gardien lui ouvre.', 'Le gardien les ouvre.', 'Le gardien leur ouvre.'], 'Il ouvre quoi ? La grille. « La » devient « l’ » devant une voyelle.'));
AJOUTE(FRANCAIS, 'complements', 3,
  Q('« Marie a trouvé un chaton. Elle <b>lui</b> donne du lait. » Qui est « lui » ?', 'le chaton', ['Marie', 'le lait', 'le voisin'], 'Elle donne du lait à qui ? Au chaton.'),
  Q('« Ces histoires, Papi <b>nous</b> <b>les</b> raconte souvent. » Que remplace « les » ?', 'ces histoires', ['Papi', 'nous', 'souvent'], 'Il raconte quoi ? Ces histoires. « Les » est COD, « nous » est COI.'));
