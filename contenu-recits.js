'use strict';
/* Lecture et culture littéraire, 6e : récits des origines, poésie, ruses au théâtre, aventure, monstres.
   Textes : domaine public (cités tels quels) ou récits écrits pour le jeu. Ne pas changer les id ni l'ordre des questions. */
FRANCAIS.push(
{ id: 'origine', titre: 'Les récits des origines', indice: 'Un récit des origines répond à une grande question : d’où vient le monde, pourquoi les choses sont-elles ainsi ?',
  lecon: [
    ['Expliquer le monde', 'Un <b>mythe</b> est un récit très ancien, avec des dieux ou des héros, qui explique l’origine du monde, des humains ou d’un phénomène. Il n’est pas fait pour être « vrai » comme un cours de sciences : il donne un <b>sens</b>.', ''],
    ['Des récits cousins', 'On raconte un <b>déluge</b> en Mésopotamie (Gilgamesh), dans la Bible (Noé) et chez le poète latin Ovide (Deucalion et Pyrrha). À chaque fois : une faute, une punition par l’eau, des survivants, un nouveau départ.', D.temps([['faute', 'les humains agissent mal'], ['déluge', 'l’eau recouvre tout'], ['nouveau départ', 'quelques survivants', 1]])],
    ['Le temps du mythe', '« Au commencement », « en ce temps-là » : le récit se passe avant l’histoire, dans un temps sans date. Les verbes sont au passé simple et à l’imparfait.', '']
  ],
  autre: ['Pense à un petit frère', 'Il demande : « Pourquoi la mer est-elle salée ? » Tu réponds par une histoire avec un géant maladroit et un sac de sel. Tu viens d’inventer un récit des origines.', ''],
  q: { 1: [
    Q('Qu’est-ce qu’un mythe ?', 'un récit ancien qui explique l’origine des choses', ['une recette', 'un article de journal', 'un calcul'], 'Il met en scène des dieux, des héros ou des forces de la nature.'),
    Q('Quels mots annoncent un récit des origines ?', 'Au commencement…', ['Hier, à 14 h…', 'La semaine prochaine…', 'D’après la météo…'], 'Le récit se passe dans un temps très ancien, sans date.'),
    Q('Dans la Bible, qui construit une arche pour sauver les animaux ?', 'Noé', ['Ulysse', 'Romulus', 'Gilgamesh'], 'Il embarque sa famille et un couple de chaque espèce.')
  ], 2: [
    Q('<q>Au commencement, le ciel était collé à la terre, et les hommes marchaient courbés. Un enfant poussa le ciel avec un bâton. Depuis ce jour, il est resté là-haut.</q> Qu’explique ce récit ?', 'pourquoi le ciel est si haut', ['comment fabriquer un bâton', 'pourquoi il pleut', 'pourquoi les enfants grandissent'], '« Depuis ce jour » relie l’histoire au monde d’aujourd’hui : le ciel est resté en haut.'),
    Q('Quelle expression relie souvent le mythe au monde actuel ?', 'C’est depuis ce jour que…', ['Pour commencer…', 'Par exemple…', 'À mon avis…'], 'Elle montre que le récit explique ce que l’on voit encore aujourd’hui.'),
    Q('Quel point commun ont les récits de Noé et de Deucalion ?', 'un déluge et un nouveau départ', ['un cheval de bois', 'un trésor caché', 'une course de chars'], 'Les deux récits racontent une inondation immense et des survivants qui recommencent.'),
    Q('Qui a écrit <i>Les Métamorphoses</i>, en latin ?', 'Ovide', ['Molière', 'Homère', 'La Fontaine'], 'Ovide est un poète romain du temps d’Auguste. Ses personnages se transforment.')
  ], 3: [
    Q('<q>Le géant pleura si longtemps que ses larmes remplirent les vallées. Voilà pourquoi la mer a un goût de sel.</q> Quel lien fait le récit entre les larmes et la mer ?', 'Les deux sont salées.', ['Les deux sont bleues.', 'Les deux sont chaudes.', 'Les deux font du bruit.'], 'Le mythe part d’une ressemblance réelle, le goût de sel, et invente une cause.'),
    Q('Un mythe et un texte scientifique expliquent tous les deux l’origine du monde. Quelle est la différence ?', 'Le texte scientifique s’appuie sur des preuves.', ['Le mythe est toujours plus court.', 'Le mythe est écrit en vers.', 'Le texte scientifique parle de dieux.'], 'Le mythe donne un sens par une histoire. La science cherche des preuves que l’on peut vérifier.'),
    Q('<q>Il les façonna avec de l’argile, puis il souffla sur leur visage.</q> Que raconte ce passage ?', 'la création des humains', ['la fabrication d’un vase', 'une tempête', 'un goûter'], '« Façonner » veut dire donner une forme. Le souffle donne la vie : on retrouve cette image dans plusieurs mythes.')
  ] } },

{ id: 'poesie', titre: 'Lire un poème', indice: 'Compte les syllabes, écoute les fins de vers, et cherche les images.',
  lecon: [
    ['Vers et strophes', 'Une ligne d’un poème s’appelle un <b>vers</b>. Un groupe de vers est une <b>strophe</b>. Quatre vers forment un <b>quatrain</b>, trois un <b>tercet</b>. Quand les fins de vers ont le même son, elles <b>riment</b>.', ''],
    ['Compter les syllabes', 'Le <b>e</b> à la fin d’un mot se prononce devant une consonne, pas devant une voyelle ni à la fin du vers. 12 syllabes : un <b>alexandrin</b>. 8 syllabes : un octosyllabe.', D.temps([['De-main-dès-l’aube', '4'], ['à-l’heure-où-blan-chit', '5'], ['la-cam-pagne', '3, total 12', 1]])],
    ['Les images', 'La <b>comparaison</b> utilise un outil : « rapide <b>comme</b> l’éclair ». La <b>métaphore</b> s’en passe : « cet élève est un éclair ». La <b>personnification</b> fait agir une chose comme une personne : « le vent chuchote ».', '']
  ],
  autre: ['Pense à une chanson', 'Les vers, ce sont les lignes. Les strophes, ce sont les couplets. Les rimes aident à retenir les paroles. Un poème, c’est une chanson dont la musique est dans les mots.', ''],
  q: { 1: [
    Q('Comment appelle-t-on une ligne d’un poème ?', 'un vers', ['une phrase', 'une rime', 'un chapitre'], 'Un vers ne s’arrête pas forcément à la fin de la phrase.'),
    Q('Quel mot rime avec « montagne » ?', 'campagne', ['montée', 'sommet', 'colline'], 'On entend le même son à la fin : -agne.'),
    Q('<q>La Cigale, ayant chanté<br>Tout l’été,<br>Se trouva fort dépourvue<br>Quand la bise fut venue.</q> Avec quel mot rime « dépourvue » ?', 'venue', ['chanté', 'bise', 'été'], 'Dépourvue et venue finissent par le même son. « La bise » est ici un vent froid. (La Fontaine)')
  ], 2: [
    Q('Comment appelle-t-on une strophe de quatre vers ?', 'un quatrain', ['un tercet', 'un alexandrin', 'un refrain'], 'Quatrain vient de quatre. Le tercet a trois vers.'),
    Q('« La lune est comme une lampe. » Quelle image est-ce ?', 'une comparaison', ['une métaphore', 'une personnification', 'une rime'], 'Le mot « comme » est l’outil de comparaison.'),
    Q('« Le vent hurle sa colère. » Quelle image est-ce ?', 'une personnification', ['une comparaison', 'une strophe', 'une rime'], 'Le vent agit comme une personne : il hurle et il est en colère.'),
    Q('Combien de syllabes compte un alexandrin ?', '12', ['8', '10', '14'], 'C’est le grand vers du théâtre et de la poésie classiques.'),
    Q('<q>Maître Corbeau, sur un arbre perché,<br>Tenait en son bec un fromage.</q> Pourquoi La Fontaine écrit-il « Maître Corbeau » ?', 'pour le traiter comme une personne', ['parce qu’il est professeur', 'parce qu’il est vieux', 'pour la rime'], 'Dans les fables, les animaux parlent et agissent comme des humains.')
  ], 3: [
    Q('<q>Les sanglots longs<br>Des violons<br>De l’automne<br>Blessent mon cœur<br>D’une langueur<br>Monotone.</q> Quel sentiment domine ?', 'la tristesse', ['la colère', 'la joie', 'la peur'], '« Sanglots », « blessent », « langueur » : le poète se sent triste, comme l’automne. (Verlaine)'),
    Q('Dans « Les sanglots longs des violons », quel son se répète ?', 'le son « on »', ['le son « i »', 'le son « ou »', 'le son « u »'], 'L<b>on</b>gs, viol<b>on</b>s : ce son grave imite l’instrument. Répéter une voyelle s’appelle une assonance.'),
    Q('Transforme en métaphore : « Ses yeux brillent comme des étoiles. »', 'Ses yeux sont des étoiles.', ['Ses yeux brillent beaucoup.', 'Ses yeux ressemblent à des étoiles.', 'Il regarde les étoiles.'], 'La métaphore supprime l’outil de comparaison : « comme » et « ressemblent à » disparaissent.'),
    Q('<q>Demain, dès l’aube, à l’heure où blanchit la campagne,<br>Je partirai. Vois-tu, je sais que tu m’attends.</q> Que remarques-tu sur « Je partirai » ?', 'La phrase se termine au début du vers.', ['Elle rime avec campagne.', 'Elle est à l’imparfait.', 'Elle compte 12 syllabes.'], 'La phrase déborde sur le vers suivant et s’arrête net : on sent la décision. Ce débordement s’appelle un rejet. (Victor Hugo)')
  ] } },

{ id: 'theatre', titre: 'Ruses et théâtre', indice: 'Au théâtre, sépare ce que l’on dit (répliques) et ce que l’on fait (didascalies). Puis demande-toi qui trompe qui.',
  lecon: [
    ['Un texte pour être joué', 'Une pièce est découpée en <b>actes</b> et en <b>scènes</b>. Ce que dit un personnage est une <b>réplique</b>. Les indications de jeu, souvent en italique, sont des <b>didascalies</b> : on ne les dit pas, on les fait.', '<p class="phrase"><b>ZOU</b>, <i>cachant le gâteau.</i> Quel gâteau ?</p>'],
    ['Le plaisir de la ruse', 'Dans le <b>Roman de Renart</b>, les <b>fabliaux</b>, les farces et les comédies, le plus faible gagne souvent par la ruse. Pense à Renart, à Maître Pathelin ou à Scapin. Le spectateur s’amuse, car il <b>sait</b> ce que la victime ne sait pas.', ''],
    ['Faire rire', 'Le comique vient des <b>gestes</b> (coups de bâton), des <b>mots</b> (répétitions, jeux de mots), de la <b>situation</b> (quiproquo) ou du <b>caractère</b> (l’avare qui ne pense qu’à son argent). Un <b>quiproquo</b> : prendre une personne ou une chose pour une autre.', '']
  ],
  autre: ['Pense à un film', 'Le scénario contient les dialogues, ce sont les répliques, et des notes : « il sort en claquant la porte », ce sont les didascalies. Et tu ris quand tu vois le voleur derrière la porte alors que le héros ne le voit pas.', ''],
  q: { 1: [
    Q('Comment appelle-t-on ce que dit un personnage de théâtre ?', 'une réplique', ['une strophe', 'un chapitre', 'une didascalie'], 'Les personnages se répondent, réplique après réplique.'),
    Q('Comment s’appelle une partie d’une pièce de théâtre ?', 'un acte', ['un vers', 'un tome', 'un épisode'], 'Une pièce est divisée en actes, et les actes en scènes.'),
    Q('Que veut dire « ruser » ?', 'tromper habilement pour obtenir quelque chose', ['courir vite', 'dire la vérité', 'se battre à l’épée'], 'Le rusé gagne avec sa tête, pas avec ses muscles.')
  ], 2: [
    Q('<q>LÉO, <i>à voix basse.</i> Ne bouge plus. Il est derrière la porte.</q> Quelle est la didascalie ?', 'à voix basse', ['Léo', 'Ne bouge plus', 'Il est derrière la porte'], 'C’est une indication pour l’acteur : il ne la prononce pas.'),
    Q('Qui a écrit <i>Les Fourberies de Scapin</i> ?', 'Molière', ['Victor Hugo', 'Ovide', 'Jules Verne'], 'Une comédie de 1671. Scapin est un valet très rusé.'),
    Q('Qu’est-ce qu’un quiproquo ?', 'une erreur sur une personne ou une chose', ['un coup de bâton', 'une fin triste', 'un décor'], 'Le public, lui, a tout compris : c’est pour cela qu’il rit.'),
    Q('Une farce est une pièce…', 'courte et comique', ['longue et triste', 'sans personnages', 'chantée en latin'], 'La plus célèbre, <i>La Farce de Maître Pathelin</i>, date du 15e siècle.')
  ], 3: [
    Q('<q>GÉRONTE. Que diable allait-il faire dans cette galère ?</q> Géronte répète cette phrase plusieurs fois au lieu de donner l’argent pour sauver son fils. Qu’est-ce que cela montre ?', 'Il est avare.', ['Il est courageux.', 'Il aime les bateaux.', 'Il est sourd.'], 'Il cherche à gagner du temps pour ne pas payer. C’est un comique de mots et de caractère. (Molière)'),
    Q('<q>ZOU, <i>au public.</i> Il ne se doute de rien ! <i>(À Léo.)</i> Bonjour, mon cher ami.</q> Que fait Zou dans la première phrase ?', 'Elle parle au public sans que Léo l’entende.', ['Elle parle à Léo.', 'Elle se parle dans un rêve.', 'Elle lit une lettre.'], 'C’est un <b>aparté</b>. Le public devient complice de la ruse.'),
    Q('Le renard flatte le corbeau pour avoir son fromage. Sur quel défaut compte-t-il ?', 'la vanité', ['la paresse', 'la peur', 'la colère'], 'Le corbeau veut montrer sa belle voix : il ouvre le bec. Il aime trop les compliments.'),
    Q('Un valet trompe un maître riche et injuste. Pourquoi le public est-il souvent du côté du valet ?', 'Le plus faible prend sa revanche.', ['Le valet est plus riche.', 'Le maître est un héros.', 'Le valet ne ment jamais.'], 'La comédie se moque des puissants. La ruse remet un peu de justice.')
  ] } },

{ id: 'aventure', titre: 'Récits d’aventures', indice: 'Cherche le lieu dangereux, l’obstacle, et ce que le héros ressent.',
  lecon: [
    ['Partir loin', 'Un récit d’aventures emmène un héros dans un lieu <b>inconnu et dangereux</b> : île déserte, mer, jungle. Il affronte des <b>épreuves</b> et il en sort changé. Exemples : <i>Robinson Crusoé</i> (Defoe), <i>L’Île au trésor</i> (Stevenson), <i>L’Île mystérieuse</i> (Jules Verne).', ''],
    ['Fabriquer le suspense', 'L’auteur ralentit, cache des informations, fait entendre un bruit, coupe au pire moment. Les <b>péripéties</b> sont les événements qui relancent l’action.', D.temps([['départ', 'tout va bien'], ['danger', 'la tempête'], ['péripéties', 'survivre, explorer'], ['retour', 'le héros a changé', 1]])],
    ['Qui raconte ?', 'Si le récit dit « <b>je</b> », le narrateur est un personnage : on ne sait que ce qu’il sait. S’il dit « <b>il</b> » ou « <b>elle</b> », le narrateur est hors de l’histoire.', '']
  ],
  autre: ['Pense à ta BD préférée', 'Dernière case de la page : une ombre, une main qui s’approche. Tu tournes la page tout de suite. C’est exactement ce que fait un écrivain à la fin d’un chapitre.', ''],
  q: { 1: [
    Q('Où se passe <i>Robinson Crusoé</i> ?', 'sur une île déserte', ['dans un château', 'sur la Lune', 'dans une école'], 'Robinson fait naufrage et doit survivre seul pendant de longues années.'),
    Q('Comment appelle-t-on l’attente inquiète du lecteur ?', 'le suspense', ['le sommaire', 'la conclusion', 'le résumé'], 'On veut savoir ce qui va se passer, et on a un peu peur.'),
    Q('<q>J’entendis craquer le bateau. Je courus sur le pont.</q> Qui raconte ?', 'un personnage de l’histoire', ['un narrateur qui n’est pas dans l’histoire', 'le bateau', 'le lecteur'], 'Le « je » montre que le narrateur vit l’aventure.')
  ], 2: [
    Q('<q>La corde grinça. Un fil céda, puis un autre. Mina n’osait plus regarder en bas.</q> Comment l’auteur crée-t-il le suspense ?', 'Il ralentit et donne des détails inquiétants.', ['Il donne la fin tout de suite.', 'Il décrit le beau temps.', 'Il fait une liste de courses.'], 'La corde cède fil après fil : chaque détail fait durer la peur.'),
    Q('Qu’est-ce qu’une péripétie ?', 'un événement qui relance l’action', ['un personnage secondaire', 'le titre du livre', 'la morale de la fin'], 'Une tempête, une trahison, une découverte : tout repart.'),
    Q('Qui a écrit <i>L’Île mystérieuse</i> et <i>Vingt Mille Lieues sous les mers</i> ?', 'Jules Verne', ['Molière', 'Ovide', 'La Fontaine'], 'Un auteur français du 19e siècle, passionné de sciences et de voyages.'),
    Q('<q>Robinson compta les jours en gravant une entaille par jour sur un poteau.</q> Pourquoi fait-il cela ?', 'pour ne pas perdre la notion du temps', ['pour décorer l’île', 'pour fabriquer un bateau', 'pour faire peur aux animaux'], 'Seul sur l’île, il garde un lien avec sa vie d’avant.')
  ], 3: [
    Q('<q>Le feu était éteint. Pourtant, les cendres étaient encore chaudes.</q> Que comprend le héros ?', 'Quelqu’un était là il y a peu de temps.', ['Le feu n’a jamais brûlé.', 'Il va pleuvoir.', 'Il est chez lui.'], 'Des cendres chaudes : le feu vient de s’éteindre. Le texte ne le dit pas, c’est à toi de le déduire.'),
    Q('<q>L’océan ouvrit la gueule et avala la barque.</q> Quel effet produit cette image ?', 'L’océan paraît vivant et menaçant.', ['L’océan paraît calme.', 'La barque paraît solide.', 'On a envie de se baigner.'], '« Gueule » et « avala » font de l’océan un monstre : c’est une métaphore.'),
    Q('Au début, Tom refusait de partager son eau. À la fin, il donne sa dernière gourde. Qu’est-ce que l’aventure a changé ?', 'Il est devenu généreux.', ['Il est devenu riche.', 'Il n’a plus jamais soif.', 'Il est devenu plus rapide.'], 'Dans un récit d’aventures, le voyage transforme le caractère du héros.')
  ] } },

{ id: 'monstres', titre: 'Le monstre et le héros', indice: 'Le monstre dépasse les limites : trop grand, mélangé, trop cruel. Demande-toi aussi ce que son combat apprend sur le héros.',
  lecon: [
    ['Qu’est-ce qu’un monstre ?', 'Un monstre est souvent un <b>mélange</b> : le <b>Minotaure</b> a un corps d’homme et une tête de taureau. Il peut être trop grand, comme le <b>Cyclope</b>, ou avoir trop de têtes, comme l’<b>Hydre</b>. Il fait peur parce qu’il sort des règles de la nature.', ''],
    ['Le héros face au monstre', 'Ulysse bat le Cyclope par la <b>ruse</b> : il dit s’appeler « Personne ». Thésée entre dans le labyrinthe avec le fil d’<b>Ariane</b>. Le combat révèle les qualités du héros : courage, intelligence, patience.', D.temps([['Ulysse', 'le Cyclope, par la ruse'], ['Thésée', 'le Minotaure, avec un fil'], ['Persée', 'Méduse, avec un bouclier poli', 1]])],
    ['Des monstres humains', 'Dans les contes, l’<b>ogre</b> mange les enfants et <b>Barbe-Bleue</b> tue ses femmes. Parfois, c’est l’inverse : la Bête a un corps affreux et un cœur bon. Le vrai monstre n’est pas toujours celui qu’on croit.', '']
  ],
  autre: ['Pense à un jeu', 'Le boss final a un point faible. Le héros gagne quand il le trouve. Ulysse ne peut pas pousser le rocher qui ferme la grotte : il a donc besoin du Cyclope vivant, mais aveugle. Réfléchir avant de frapper, c’est être un héros.', ''],
  q: { 1: [
    Q('Combien d’yeux a un Cyclope ?', 'un seul', ['deux', 'trois', 'cent'], 'Un œil unique au milieu du front.'),
    Q('Où vit le Minotaure ?', 'dans un labyrinthe', ['dans une grotte', 'sur une île volante', 'au fond d’un lac'], 'Le labyrinthe a été construit en Crète par Dédale.'),
    Q('Quel personnage de conte mange les enfants ?', 'l’ogre', ['le prince', 'la fée', 'le meunier'], 'Dans <i>Le Petit Poucet</i>, l’ogre possède aussi des bottes de sept lieues.')
  ], 2: [
    Q('Ulysse dit au Cyclope : « Mon nom est Personne. » Pourquoi est-ce une ruse ?', 'Le Cyclope criera « Personne m’a fait mal », et nul ne viendra l’aider.', ['C’est son vrai nom.', 'Le Cyclope a peur de ce nom.', 'Cela le rend invisible.'], 'Les autres Cyclopes comprennent qu’il n’y a aucun coupable, et ils repartent.'),
    Q('À quoi sert le fil d’Ariane ?', 'à retrouver la sortie du labyrinthe', ['à attacher le Minotaure', 'à coudre une voile', 'à pêcher'], 'Thésée le déroule en entrant. Aujourd’hui, « un fil d’Ariane » désigne un guide.'),
    Q('Que se passe-t-il quand on regarde Méduse dans les yeux ?', 'On est changé en pierre.', ['On devient invisible.', 'On s’endort.', 'On se met à voler.'], 'Persée la regarde dans le reflet de son bouclier. « Être médusé » veut dire être figé de surprise.'),
    Q('Le Minotaure est un être hybride. Que veut dire « hybride » ?', 'formé d’un mélange', ['très ancien', 'très rapide', 'invisible'], 'Mi-homme, mi-taureau.')
  ], 3: [
    Q('<q>La Bête baissa les yeux. « Je vous fais peur, dit-elle. Partez, si vous le voulez. »</q> Qu’apprend-on sur la Bête ?', 'Elle est triste et respectueuse.', ['Elle prépare un piège.', 'Elle ne sait pas parler.', 'Elle est très fière de son apparence.'], 'Elle baisse les yeux et laisse le choix. Son apparence effraie, mais ses actes sont bons.'),
    Q('Pourquoi Ulysse ne tue-t-il pas le Cyclope endormi ?', 'Lui seul peut déplacer le rocher qui ferme la grotte.', ['Il a pitié de lui.', 'Il a perdu son épée.', 'Il veut devenir son ami.'], 'Sans le Cyclope, tout le monde resterait enfermé. Ulysse réfléchit avant d’agir.'),
    Q('Dans quelle phrase « monstre » est-il employé au sens figuré ?', 'J’ai un travail monstre à finir.', ['Le monstre sortit du lac.', 'Thésée tua le monstre.', 'Le monstre avait trois têtes.'], 'Ici, « monstre » veut dire énorme. Il n’y a aucune créature.'),
    Q('Quel mot est de la même famille que « monstre » ?', 'monstrueux', ['montre', 'montagne', 'monter'], 'On retrouve le même radical, monstr-.')
  ] } }
);
Object.assign(BD, {
  'francais.origine': ['Le ciel est haut parce qu’un enfant l’a poussé avec un bâton. Je note, pour le contrôle de sciences.', 'Note-le plutôt dans ton cahier de français.'],
  'francais.poesie': ['Un poème, c’est quand on va à la ligne sans raison.', 'Il y a toujours une raison. Compte donc les syllabes.'],
  'francais.theatre': ['« Il sort en courant. » Je dis ça bien fort, sur la scène ?', 'Non. Tu le fais !'],
  'francais.aventure': ['Le héros part, tout va bien, il rentre. Fin.', 'Et pourquoi je tournerais la page, moi ?'],
  'francais.monstres': ['Mon monstre est grand, fort, et il n’a aucun point faible.', 'Alors ton histoire va être très courte.']
});
Object.assign(PLUS, {
  'francais.origine': ['<b>Avant les livres de sciences, il y avait des histoires.</b>', 'L’épopée de Gilgamesh, écrite sur des tablettes d’argile en Mésopotamie, raconte un déluge bien avant la Bible. C’est une des plus vieilles histoires du monde.'],
  'francais.poesie': ['<b>12 syllabes, pas une de plus.</b> Les poètes aussi ont des règles du jeu.', 'À toi : écris quatre vers de 8 syllabes sur ta montagne préférée. Compte sur tes doigts, comme les vrais poètes.'],
  'francais.theatre': ['<b>Le public sait tout. La victime, rien.</b> C’est là que l’on rit.', 'Au théâtre, on évite de dire le mot « corde » : il porterait malheur. Et le vert y est souvent mal vu : méfie-toi de ton pull.'],
  'francais.aventure': ['<b>Une île, un naufragé, un seul couteau.</b> Que fais-tu en premier ?', 'Robinson Crusoé s’inspire d’un vrai marin, Alexander Selkirk, resté seul plus de quatre ans sur une île du Pacifique.'],
  'francais.monstres': ['<b>Chaque monstre a son point faible.</b> Le héros, c’est celui qui le cherche.', 'Invente un monstre en mélangeant deux animaux. Donne-lui une force et une faiblesse. Tu as déjà le début d’un récit.']
});
Object.assign(AVANT, { 'francais.origine': 'francais.lecture', 'francais.poesie': 'francais.mots', 'francais.theatre': 'francais.lecture', 'francais.aventure': 'francais.lecture', 'francais.monstres': 'francais.lecture' });
