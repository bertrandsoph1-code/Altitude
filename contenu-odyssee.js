'use strict';
/* Français, 6e : l'Odyssée, « m » devant m, b, p, quand / quant / qu’en, les mots en af-, ef-, of-, les mots de la peur et du merveilleux. Exercices et récits écrits pour le jeu. Ne pas changer les id ni l'ordre des questions. */
FRANCAIS.push(
{ id: 'odyssee', titre: 'L’Odyssée d’Ulysse', indice: 'Demande-toi où est Ulysse, qui l’empêche de rentrer, et quelle ruse il utilise.',
  lecon: [
    ['Un très long retour', 'L’<b>Odyssée</b> est attribuée au poète grec <b>Homère</b>. Après dix ans de guerre à Troie, <b>Ulysse</b> met encore dix ans à rentrer chez lui, à <b>Ithaque</b>. Sa femme <b>Pénélope</b> et son fils <b>Télémaque</b> l’attendent. Ce long récit de héros, en vers, est une <b>épopée</b>.', D.temps([['Troie', '10 ans de guerre'], ['la mer', '10 ans d’épreuves'], ['Ithaque', 'le retour', 1]])],
    ['Les épreuves', 'Le Cyclope <b>Polyphème</b> enferme Ulysse. La magicienne <b>Circé</b> change ses compagnons en porcs. Les <b>Sirènes</b> attirent les marins par leur chant. <b>Charybde</b> et <b>Scylla</b> gardent un passage. La nymphe <b>Calypso</b> le retient sept ans.', ''],
    ['Les dieux s’en mêlent', '<b>Poséidon</b>, dieu de la mer, le poursuit : Ulysse a aveuglé son fils, Polyphème. <b>Athéna</b>, déesse de l’intelligence, le protège. Ulysse n’est pas le plus fort : il est <b>rusé</b>. Homère l’appelle « l’homme aux mille ruses ».', '']
  ],
  autre: ['Pense à un jeu d’aventure', 'But : rentrer à la maison. Chaque île est un niveau, avec un gardien et un piège. La force ne suffit pas : il faut trouver l’astuce. Et un dieu en colère relance la tempête dès que tout va bien.', ''],
  q: { 1: [
    Q('Comment s’appelle l’île d’Ulysse ?', 'Ithaque', ['Troie', 'Athènes', 'la Crète'], 'Ulysse est le roi d’Ithaque. Tout le récit raconte son retour vers cette île.'),
    Q('Qui attend Ulysse chez lui ?', 'Pénélope et Télémaque', ['Circé et Calypso', 'Zeus et Héra', 'Achille et Hector'], 'Pénélope est sa femme, Télémaque est son fils.'),
    Q('De quelle guerre revient Ulysse ?', 'la guerre de Troie', ['la guerre des Gaules', 'la guerre contre Rome', 'la guerre de Crète'], 'Elle a duré dix ans. On raconte qu’Ulysse a eu l’idée du cheval de bois.'),
    Q('Quel dieu poursuit Ulysse de sa colère ?', 'Poséidon', ['Apollon', 'Arès', 'Hermès'], 'Poséidon est le dieu de la mer : il déclenche les tempêtes.'),
    Q('Que font les Sirènes pour attirer les marins ?', 'Elles chantent.', ['Elles allument un feu.', 'Elles offrent de l’or.', 'Elles lancent des filets.'], 'Leur chant est si beau que les marins oublient tout et se perdent.')
  ], 2: [
    Q('Comment appelle-t-on un long récit en vers qui raconte les exploits d’un héros ?', 'une épopée', ['une fable', 'une comédie', 'un journal'], 'L’Iliade et l’Odyssée sont des épopées. Aujourd’hui, « une épopée » peut aussi être une grande aventure réelle.'),
    Q('Comment Ulysse écoute-t-il les Sirènes sans danger ?', 'Il se fait attacher au mât du bateau.', ['Il se cache dans la cale.', 'Il plonge dans la mer.', 'Il chante plus fort qu’elles.'], 'Ses compagnons ont de la cire dans les oreilles : ils rament sans rien entendre. Lui écoute, mais il ne peut pas bouger.'),
    Q('Que fait Circé aux compagnons d’Ulysse ?', 'Elle les transforme en porcs.', ['Elle les change en pierre.', 'Elle les endort pour cent ans.', 'Elle les enferme dans un labyrinthe.'], 'Circé est une magicienne. Le labyrinthe, c’est l’histoire du Minotaure, et la pierre, celle de Méduse.'),
    Q('Pourquoi Poséidon déteste-t-il Ulysse ?', 'Ulysse a aveuglé son fils.', ['Ulysse a volé son trident.', 'Ulysse a brûlé son temple.', 'Ulysse a refusé de prier Zeus.'], 'Le Cyclope Polyphème est le fils de Poséidon.'),
    Q('Quelle déesse protège Ulysse ?', 'Athéna', ['Aphrodite', 'Artémis', 'Déméter'], 'Athéna est la déesse de l’intelligence. Elle aime ce héros rusé.'),
    Q('Aujourd’hui, que veut dire « une odyssée » ?', 'un long voyage plein d’aventures', ['un petit bateau', 'une île déserte', 'un chant très doux'], 'Le titre du récit est devenu un nom commun.')
  ], 3: [
    Q('Pénélope a promis de choisir un nouveau mari quand son tissage sera fini. Que fait-elle la nuit ?', 'Elle défait ce qu’elle a tissé le jour.', ['Elle tisse deux fois plus vite.', 'Elle brûle le tissu.', 'Elle écrit à Ulysse.'], 'Ainsi, l’ouvrage n’avance jamais et elle gagne du temps. Pénélope est aussi rusée qu’Ulysse.'),
    Q('À la fin, comment Ulysse prouve-t-il qui il est ?', 'Il tend son arc, que personne d’autre ne peut tendre.', ['Il montre sa couronne.', 'Il fait parler un Cyclope.', 'Il gagne une course de bateaux.'], 'Il arrive déguisé en mendiant. Il tend l’arc, et sa flèche traverse une rangée de haches.'),
    Q('<q>Le vieux chien leva la tête. Vingt ans avaient passé, et l’homme portait des haillons. Pourtant, sa queue remua.</q> Que comprend-on ?', 'Le chien a reconnu son maître.', ['Le chien a peur du mendiant.', 'Le chien a faim.', 'Le chien veut partir à la chasse.'], 'Dans l’Odyssée, le chien Argos reconnaît Ulysse malgré son déguisement. « Pourtant » montre que c’est surprenant.'),
    Q('Homère écrit souvent « l’Aurore aux doigts de rose ». Que désigne cette image ?', 'les couleurs du ciel au lever du jour', ['une fleur du jardin', 'la main de Pénélope', 'un coucher de soleil sur Troie'], 'L’Aurore, c’est le début du jour, vu comme une déesse. Ces mots qui reviennent aidaient celui qui récitait le poème par cœur.'),
    Q('Dans quel épisode Ulysse gagne-t-il surtout grâce à un jeu sur un mot ?', 'avec le Cyclope, en disant s’appeler « Personne »', ['avec les Sirènes, au mât du bateau', 'avec Calypso, sur son île', 'avec Poséidon, dans la tempête'], '« Personne m’a fait mal ! » crie le Cyclope. Les autres croient qu’il n’y a pas de coupable.')
  ] } },

{ id: 'mbp', titre: 'M devant m, b, p', indice: 'Regarde la lettre qui suit. Si c’est m, b ou p, écris m. Puis pense aux exceptions : bonbon, embonpoint, néanmoins.',
  lecon: [
    ['La règle', 'Devant les lettres <b>m</b>, <b>b</b> et <b>p</b>, on écrit <b>m</b> et non n.', '<p class="phrase"><span>la ja<b>m</b>be, la te<b>m</b>pête, e<b>m</b>mener… mais la mo<b>n</b>tagne</span></p>'],
    ['Les exceptions', 'Cinq mots à retenir, avec un n : <b>bonbon</b>, <b>bonbonne</b>, <b>bonbonnière</b>, <b>embonpoint</b>, <b>néanmoins</b>. Dans « embonpoint », regarde bien : le premier son suit la règle (em-b), le deuxième non (bon-point).', ''],
    ['Très utile avec les préfixes', 'Le début du mot s’adapte à la lettre qui suit : <b>in</b>visible, mais <b>im</b>possible ; <b>en</b>fermer, mais <b>em</b>mener ; <b>con</b>tenir, mais <b>com</b>battre.', '']
  ],
  autre: ['Pense à ta bouche', 'Dis « m », « b », « p ». À chaque fois, tes lèvres se ferment. Les trois lettres se ressemblent, alors elles s’entendent bien : un m se glisse juste avant elles. Avec t ou d, les lèvres restent ouvertes : on écrit n.', ''],
  q: { 1: [
    Q('Complète : la te…ête secoue le bateau. Écris le mot entier.', 'tempête', ['tenpête', 'tenmpête', 'tempète'], 'Devant p, on écrit m. Et l’accent est circonflexe : ê.'),
    Q('Quel mot est bien écrit ?', 'un tambour', ['un tanbour', 'un tenbour', 'un tammbour'], 'Devant b, on écrit m.'),
    Q('Quel mot est bien écrit ?', 'la jambe', ['la janbe', 'la jenbe', 'la jammbe'], 'Devant b, on écrit m.'),
    Q('Devant quelles lettres écrit-on m, et non n ?', 'm, b et p', ['m, n et t', 'b, d et p', 't, d et p'], 'Ce sont les trois lettres que l’on prononce en fermant les lèvres.'),
    Q('Quel mot s’écrit avec un n ?', 'une mo…tagne', ['un po…pier', 'une a…poule', 'une o…bre'], 'La lettre qui suit est un t : on garde n. Les autres sont suivis de p ou b : pompier, ampoule, ombre.')
  ], 2: [
    Q('Complète : possible, et son contraire… Écris le contraire.', 'impossible', ['inpossible', 'immpossible', 'unpossible'], 'Le préfixe in- devient im- devant p.'),
    Q('Quel est le contraire de « mobile » ?', 'immobile', ['inmobile', 'imobile', 'unmobile'], 'In- devient im- devant m. On a donc deux m : im-mobile.'),
    Q('Quel mot est une exception à la règle ?', 'bonbon', ['bambou', 'compas', 'timbre'], '« Bonbon » répète deux fois « bon » : on garde les deux n.'),
    Q('Complète : je vais e…porter un parapluie. Écris le verbe entier.', 'emporter', ['enporter', 'amporter', 'anporter'], 'Devant p, le préfixe en- devient em-.'),
    Q('Dans quelle liste tous les mots sont-ils bien écrits ?', 'ombre, lampe, sentir', ['onbre, lampe, sentir', 'ombre, lanpe, semtir', 'ombre, lampe, semtir'], 'm devant b et p, mais n devant t : ombre, lampe, sentir.'),
    Q('Quel mot complète la phrase : « Il fait nuit, … on voit le port » ?', 'néanmoins', ['néammoins', 'néamoins', 'néenmoins'], '« Néanmoins » veut dire « pourtant ». C’est une exception : n devant m.')
  ], 3: [
    Q('Trouve l’erreur : « Le capitaine embarque des bonbonnes, un compas et une lenpe. »', 'lenpe', ['embarque', 'bonbonnes', 'compas'], 'Il faut écrire « lampe ». « Bonbonne », une grosse bouteille, est une exception de la famille de bonbon.'),
    Q('Quel mot a le même préfixe que « combattre » ?', 'composer', ['contenir', 'comédie', 'comique'], 'Com-battre, com-poser : con- est devenu com- devant b et p. « Comédie » et « comique » n’ont pas de préfixe.'),
    Q('« Un homme de bon embonpoint » : que veut dire ce mot, et pourquoi a-t-il un n devant p ?', 'Il est un peu gros ; le mot vient de « en bon point ».', ['Il est très fort ; c’est une faute ancienne.', 'Il est en retard ; le mot vient de « point ».', 'Il est maigre ; le mot vient de « pont ».'], '« En bon point » voulait dire « en bonne santé ». Le mot « bon » a gardé son n.'),
    Q('Quel préfixe convient pour dire « qu’on ne peut pas manger » avec « mangeable » ?', 'im-, immangeable', ['in-, inmangeable', 'im-, imangeable', 'il-, ilmangeable'], 'In- devient im- devant m, et le radical garde son m : im-mangeable, deux m.'),
    Q('Dans quelle phrase y a-t-il une faute ?', 'Le vent enmène le navire vers la côte.', ['La trompette annonce le combat.', 'Le champion grimpe sans trembler.', 'L’enfant compte ses bonbons.'], 'Devant m, on écrit m : « emmène ».')
  ] } },

{ id: 'peur', titre: 'Les mots de la peur', indice: 'Mets les mots sur une échelle : de la petite inquiétude à la grande terreur.',
  lecon: [
    ['Du plus faible au plus fort', 'On ne dit pas toujours « peur ». Choisis le mot selon la force : <b>inquiétude</b>, <b>crainte</b>, <b>peur</b>, <b>effroi</b>, <b>terreur</b>.', D.temps([['inquiétude', 'un petit doute'], ['peur', 'un danger'], ['terreur', 'on ne contrôle plus rien', 1]])],
    ['Montrer au lieu de dire', 'Un bon récit montre ce que fait le corps : <b>trembler</b>, <b>frissonner</b>, <b>pâlir</b>, <b>sursauter</b>, rester <b>pétrifié</b>. Le lecteur devine la peur, et il la ressent.', ''],
    ['Familles et expressions', '<b>Effrayé</b> : il ressent la peur. <b>Effrayant</b> : il fait peur. Avec <b>-phobie</b>, du grec <i>phobos</i>, on nomme une peur très forte : la <b>claustrophobie</b>, peur d’être enfermé. Et on dit : avoir la chair de poule, avoir le sang glacé, prendre ses jambes à son cou.', '']
  ],
  autre: ['Pense à un volume', 'Inquiétude, c’est le son à 2. Peur, à 5. Terreur, à 10. Un écrivain règle le volume : s’il met tout à 10 dès la première ligne, il n’a plus rien pour le monstre.', ''],
  q: { 1: [
    Q('Quel mot est un synonyme de « peur » ?', 'la crainte', ['la joie', 'la colère', 'la fatigue'], 'La crainte est une peur, souvent d’une chose qui pourrait arriver.'),
    Q('Quel mot est le plus fort ?', 'la terreur', ['l’inquiétude', 'la crainte', 'le souci'], 'La terreur est une peur extrême : on ne peut plus réfléchir.'),
    Q('Que fait souvent le corps quand on a peur ?', 'Il tremble.', ['Il s’endort.', 'Il rougit de plaisir.', 'Il grandit.'], 'Trembler, frissonner, pâlir : ces verbes montrent la peur sans la nommer.'),
    Q('Que veut dire « avoir la chair de poule » ?', 'avoir les poils dressés par le froid ou la peur', ['avoir très faim', 'être déguisé', 'courir très vite'], 'La peau fait de petits points, comme celle d’une poule plumée.')
  ], 2: [
    Q('Complète avec le bon mot : « Le monstre est … , tout le village se cache. »', 'effrayant', ['effrayé', 'effraie', 'effroi'], 'Il fait peur : effrayant. Les villageois, eux, sont effrayés.'),
    Q('Que veut dire « pétrifié de peur » ?', 'si effrayé qu’on ne peut plus bouger', ['très en colère', 'couvert de poussière', 'prêt à courir'], '« Pétrifier » vient d’un mot qui veut dire pierre. On reste figé comme une statue.'),
    Q('Que fait celui qui « prend ses jambes à son cou » ?', 'Il s’enfuit très vite.', ['Il fait de la gymnastique.', 'Il tombe.', 'Il attend sans bouger.'], 'L’image est drôle : il court si vite que ses jambes semblent monter jusqu’au cou.'),
    Q('De quoi a peur une personne claustrophobe ?', 'd’être enfermée dans un petit espace', ['des araignées', 'de l’eau', 'de la foule'], 'Le mot commence comme « clos », qui veut dire fermé. La peur des araignées, c’est l’arachnophobie.'),
    Q('Dans quel ordre la peur grandit-elle ?', 'inquiétude, peur, terreur', ['terreur, inquiétude, peur', 'peur, terreur, inquiétude', 'terreur, peur, inquiétude'], 'D’un petit doute à la perte de contrôle. Ranger ainsi s’appelle une gradation.'),
    Q('Complète : sous le choc, les marins pâl… Écris le verbe au passé simple, avec « ils ».', 'pâlirent', ['pâlissent', 'pâlissaient', 'pâliront'], 'Au passé simple, ils pâlirent : l’action est soudaine.')
  ], 3: [
    Q('<q>La torche s’éteignit. Un souffle tiède passa sur sa nuque. Il n’osa plus respirer.</q> Comment l’auteur montre-t-il la peur ?', 'par les sensations et les réactions du corps', ['en répétant le mot « peur »', 'par un dialogue', 'en décrivant le paysage au loin'], 'Le mot « peur » n’apparaît pas. Le noir, le souffle, la respiration coupée suffisent.'),
    Q('Quelle phrase montre la peur la plus forte ?', 'Glacé d’effroi, il resta cloué au sol.', ['Un peu inquiet, il regarda derrière lui.', 'Il craignait que la pluie tombe.', 'Il hésita devant la porte.'], '« Glacé d’effroi » et « cloué au sol » montrent qu’il ne peut plus rien faire.'),
    Q('Quel mot n’est pas de la famille de « terreur » ?', 'territoire', ['terrifiant', 'terroriser', 'terrible'], '« Territoire » vient de « terre ». Les autres viennent d’un mot latin qui veut dire faire trembler de peur.'),
    Q('Remplace « avait peur » par un mot précis : « Le petit mousse avait peur de la punition. »', 'redoutait', ['adorait', 'préparait', 'racontait'], '« Redouter », c’est avoir peur de ce qui va arriver. Le mot évite de répéter « avoir peur ».'),
    Q('<q>« Je n’ai pas peur », dit-il. Mais ses dents claquaient.</q> Que faut-il comprendre ?', 'Il a peur et il le cache.', ['Il a faim.', 'Il dit la vérité.', 'Il se moque de quelqu’un.'], 'Ses paroles et son corps se contredisent. « Mais » te met sur la piste.')
  ] } },

{ id: 'quand', titre: 'Quand, quant ou qu’en', indice: 'Essaie « lorsque » ou « à quel moment » : c’est quand. Suivi de à, au ou aux : c’est quant. Si tu peux séparer « que » et « en » : c’est qu’en.',
  lecon: [
    ['Quand, avec un d', 'Il parle du <b>temps</b>. Remplace-le par « lorsque » ou « à quel moment ».', '<p class="phrase"><span><b>Quand</b> la nuit tombe, le phare s’allume. <small>Lorsque la nuit tombe…</small></span></p>'],
    ['Quant, avec un t', 'Il veut dire « pour ce qui concerne ». Il est toujours suivi de <b>à</b>, <b>au</b> ou <b>aux</b>.', '<p class="phrase"><span><b>Quant à</b> moi, je reste au chaud. <b>Quant aux</b> autres, ils dorment déjà.</span></p>'],
    ['Qu’en, en deux mots', 'C’est <b>que</b> + <b>en</b>. On peut souvent déplacer ou enlever « en… ».', '<p class="phrase"><span>Je crois <b>qu’en</b> lisant, on voyage. <small>Je crois que l’on voyage, en lisant.</small></span></p>']
  ],
  autre: ['Pense à trois portes', 'Sur la première, une horloge : quan<b>d</b>, comme « <b>d</b>ate ». Sur la deuxième, un doigt qui montre quelqu’un : quan<b>t</b> à <b>t</b>oi. Sur la troisième, deux petits mots collés par une apostrophe : qu’en.', ''],
  q: { 1: [
    Q('« … le coq chante, le fermier se lève. » Quel mot convient ?', 'Quand', ['Quant', 'Qu’en', 'Camp'], 'On peut dire « lorsque le coq chante ».'),
    Q('« … à ma sœur, elle préfère les romans policiers. » Quel mot convient ?', 'Quant', ['Quand', 'Qu’en', 'Camp'], 'Le mot est suivi de « à » et veut dire « pour ce qui concerne ma sœur ».'),
    Q('« … pars-tu en voyage ? » Quel mot convient ?', 'Quand', ['Quant', 'Qu’en', 'Camp'], 'On peut dire « à quel moment pars-tu ? ».'),
    Q('Par quel mot peut-on remplacer « quand » ?', 'lorsque', ['pourtant', 'parce que', 'pour'], 'Si « lorsque » fonctionne, écris quand, avec un d.')
  ], 2: [
    Q('« Ce n’est … essayant que l’on apprend. » Quel mot convient ?', 'qu’en', ['quand', 'quant', 'camp'], '« En essayant » va ensemble : ce n’est que / en essayant.'),
    Q('« Les lions dorment. … aux hyènes, elles attendent. » Quel mot convient ?', 'Quant', ['Quand', 'Qu’en', 'Camp'], 'Devant « aux », on écrit quant, avec un t.'),
    Q('« Voici mon dessin. … penses-tu ? » Quel mot convient ?', 'Qu’en', ['Quand', 'Quant', 'Camp'], '« Que penses-tu de ce dessin ? » : en remplace « de ce dessin ».'),
    Q('« Il ne sort … hiver, pour voir la neige. » Quel mot convient ?', 'qu’en', ['quand', 'quant', 'camp'], 'Il sort seulement « en hiver » : ne… que + en hiver.'),
    Q('Dans quelle phrase « quand » est-il bien écrit ?', 'Quand il a vu la mer, il a couru.', ['Quand à lui, il dort.', 'Il ne chante quand famille.', 'Quand aux chats, ils filent.'], 'On peut dire « lorsqu’il a vu la mer ». Devant « à » et « aux », il faut quant.')
  ], 3: [
    Q('« … Ulysse revient, son chien le reconnaît. … à Pénélope, elle hésite encore. » Quels mots conviennent, dans l’ordre ?', 'Quand, Quant', ['Quant, Quand', 'Quand, Qu’en', 'Qu’en, Quant'], 'Lorsqu’Ulysse revient : quand. Pour ce qui concerne Pénélope : quant à.'),
    Q('« Je sais … ouvrant ce coffre, je prends un risque. » Comment le prouver ?', 'qu’en : on peut dire « que je prends un risque en ouvrant ce coffre »', ['quand : on peut dire « lorsque ouvrant »', 'quant : il y a un verbe après', 'quand : la phrase parle du futur'], 'On déplace « en ouvrant ce coffre » : « que » et « en » se séparent.'),
    Q('Trouve la phrase sans faute.', 'Quand viendras-tu, et qu’en dis-tu ?', ['Quant viendras-tu, et quand dis-tu ?', 'Qu’en viendras-tu, et quant dis-tu ?', 'Quand viendras-tu, et quant dis-tu ?'], '« À quel moment viendras-tu » : quand. « Que dis-tu de cela » : qu’en.'),
    Q('« Il viendra … même. » Quel mot convient ?', 'quand', ['quant', 'qu’en', 'camp'], '« Quand même » est une expression à retenir : elle s’écrit avec un d.')
  ] } },

{ id: 'doublef', titre: 'Les mots en af-, ef-, of-', indice: 'Au début d’un mot, af, ef, of : presque toujours deux f. Retiens les exceptions : afin, Afrique, africain.',
  lecon: [
    ['Presque toujours deux f', 'Un mot français qui commence par <b>af</b>, <b>ef</b> ou <b>of</b> prend en général <b>deux f</b> : a<b>ff</b>aire, e<b>ff</b>ort, o<b>ff</b>rir.', ''],
    ['Les exceptions utiles', '<b>afin</b>, <b>Afrique</b>, <b>africain</b>. Attention aussi : la règle parle du <b>début</b> du mot. Plus loin dans le mot, cela change : ca<b>f</b>é, ga<b>f</b>e, mais co<b>ff</b>re. Et quelques mots venus d’autres langues font exception, comme « afro ».', ''],
    ['D’où viennent ces deux f ?', 'Souvent, c’est un préfixe latin collé au mot : <i>ad</i> + un mot en f devient <b>aff-</b>, <i>ex</i> + un mot en f devient <b>eff-</b>. Le dernier son s’est transformé en f.', '']
  ],
  autre: ['Pense à une paire de gants', 'Au début du mot, le f n’aime pas sortir seul : il vient avec son jumeau. Seuls trois aventuriers voyagent avec un seul f : afin, Afrique, africain.', ''],
  q: { 1: [
    Q('Complète : il faut faire un e…ort. Écris le mot entier.', 'effort', ['éfort', 'efort', 'éffort'], 'Ef- au début du mot : deux f. Et pas d’accent devant une consonne double.'),
    Q('Quel mot est bien écrit ?', 'offrir', ['ofrir', 'offrire', 'aufrir'], 'Of- au début du mot : deux f.'),
    Q('Quel mot est bien écrit ?', 'Afrique', ['Affrique', 'Afrrique', 'Aphrique'], 'C’est une des exceptions : un seul f.'),
    Q('Quel mot est bien écrit ?', 'une affiche', ['une afiche', 'une affishe', 'une aphiche'], 'Af- au début du mot : deux f.')
  ], 2: [
    Q('Quel mot prend un seul f ?', 'a…in de réussir', ['un a…aire', 'un o…icier', 'une e…raction'], '« Afin » est une exception. Les autres en prennent deux.'),
    Q('Complète : la gomme sert à e…acer. Écris le verbe entier.', 'effacer', ['éfacer', 'efacer', 'éffacer'], 'Ef- : deux f, sans accent sur le e.'),
    Q('Pourquoi n’y a-t-il pas d’accent sur le premier e de « effrayer » ?', 'parce qu’il est suivi d’une consonne double', ['parce que c’est un verbe', 'parce qu’il est muet', 'parce que c’est une exception'], 'Devant deux consonnes identiques, le e se prononce déjà è ou é : pas d’accent.'),
    Q('Dans quelle liste tous les mots sont-ils bien écrits ?', 'affamé, offense, africain', ['afamé, offense, africain', 'affamé, ofense, affricain', 'affamé, offense, affricain'], 'Deux f dans affamé et offense, un seul dans africain.'),
    Q('Que veut dire « un affluent » ?', 'un cours d’eau qui se jette dans un autre', ['un grand bruit', 'une personne triste', 'un vent du nord'], 'Il « coule vers » un autre. On retrouve « fluer », couler, comme dans « fleuve ».')
  ], 3: [
    Q('Trouve l’erreur : « L’officier affronte l’effroi, afin de protéger son afection. »', 'afection', ['officier', 'affronte', 'afin'], 'Il faut écrire « affection ». « Afin » est bien écrit avec un seul f.'),
    Q('Quel mot ne suit pas la règle, car son « f » n’est pas au début ?', 'café', ['effet', 'offre', 'affaire'], 'La règle concerne af-, ef-, of- en début de mot. « Café » commence par ca.'),
    Q('Que veut dire « effleurer » ?', 'toucher à peine', ['arracher les fleurs', 'frapper fort', 'sentir bon'], 'Comme si on touchait seulement la fleur, la surface. Deux f au début, comme prévu.'),
    Q('Quel mot est de la famille de « faible » ?', 'affaiblir', ['affable', 'afin', 'effet'], 'Af-faiblir, rendre faible. Le préfixe donne les deux f.')
  ] } },

{ id: 'merveilleux', titre: 'Les mots du merveilleux', indice: 'Cherche si le mot parle du récit (légende, péripétie), d’un être imaginaire (chimère, gnome) ou de l’imagination.',
  lecon: [
    ['Les mots du récit', 'Un récit avance par <b>épisodes</b>. Les <b>péripéties</b> sont les événements qui le compliquent. Le <b>dénouement</b> le termine : on « dénoue » le problème. Raconter, c’est <b>narrer</b>.', D.temps([['élément déclencheur', 'tout commence'], ['péripéties', 'ça se complique'], ['dénouement', 'le nœud se défait', 1]])],
    ['Vrai ou inventé ?', 'Une <b>légende</b> mêle des faits et de l’imaginaire. Une <b>anecdote</b> est une petite histoire courte, souvent vraie. Un récit <b>authentique</b> est vrai. Un exploit <b>fabuleux</b> ou <b>irréel</b> ne peut pas exister.', ''],
    ['Merveilleux ou fantastique', 'Dans le <b>merveilleux</b>, la magie est normale : personne ne s’étonne qu’un chat parle. Dans le <b>fantastique</b>, on hésite : est-ce un fantôme, ou un rêve ?', '']
  ],
  autre: ['Pense à deux films', 'Dans un conte, le dragon arrive, et le roi dit : « Encore lui ! » C’est le merveilleux. Dans une maison d’aujourd’hui, une porte s’ouvre toute seule, et l’on se demande si l’on rêve : c’est le fantastique.', ''],
  q: { 1: [
    Q('Comment appelle-t-on la fin d’un récit, quand le problème est réglé ?', 'le dénouement', ['le prologue', 'la légende', 'le titre'], 'On « dénoue » l’histoire, comme un nœud.'),
    Q('Que veut dire « narrer » ?', 'raconter', ['se moquer', 'dormir', 'inventer un nom'], 'De la même famille : narrateur, narration, narratif.'),
    Q('Quel mot désigne un petit être imaginaire qui vit sous la terre ?', 'un gnome', ['un géant', 'un cyclope', 'un héros'], 'Dans les contes, il garde souvent des trésors.'),
    Q('Quel mot est de la famille d’« imaginer » ?', 'imaginaire', ['image de marque', 'magicien', 'magasin'], 'Imaginer, imagination, imaginaire, imaginatif. « Magicien » vient de « magie ».')
  ], 2: [
    Q('Que sont les péripéties d’un récit ?', 'les événements qui le compliquent', ['les personnages', 'les images', 'les dernières lignes'], 'Une tempête, un piège, une trahison : le héros doit réagir.'),
    Q('Dans un conte, un chat parle et personne ne s’étonne. Comment appelle-t-on ce genre de récit ?', 'merveilleux', ['fantastique', 'policier', 'authentique'], 'La magie y est normale. Dans le fantastique, le personnage douterait.'),
    Q('Quel est le contraire de « réel », quand on parle d’une histoire ?', 'irréel', ['inréel', 'déréel', 'imréel'], 'Le préfixe in- devient ir- devant un r.'),
    Q('Que veut dire « une anecdote » ?', 'une petite histoire courte et curieuse', ['un long poème', 'une règle du jeu', 'un mensonge'], 'On la raconte souvent à table, pour amuser ou surprendre.'),
    Q('Que veut dire « captivant » ?', 'qui retient toute l’attention', ['qui fait dormir', 'qui est en prison', 'qui est faux'], 'Même famille que « captif », prisonnier : le lecteur est « prisonnier » de l’histoire.')
  ], 3: [
    Q('« Devenir riche sans effort, c’est une chimère. » Que veut dire « chimère » ici ?', 'un rêve impossible', ['un animal dangereux', 'un métier difficile', 'une bonne idée'], 'La Chimère est un monstre de la mythologie grecque. Comme elle n’existe pas, le mot désigne aussi un rêve irréalisable.'),
    Q('Quel mot convient : « Son histoire est tellement compliquée et bizarre qu’elle en devient … » ?', 'abracadabrante', ['authentique', 'exacte', 'ordinaire'], 'On reconnaît « abracadabra », la formule magique. Le mot veut dire incroyable, sans logique.'),
    Q('<q>La statue avait-elle bougé ? Il se frotta les yeux. Sans doute la fatigue…</q> Pourquoi ce récit est-il fantastique ?', 'Le personnage hésite entre le réel et le surnaturel.', ['Il y a une fée.', 'Il se passe dans un château.', 'La statue est très belle.'], 'Le doute fait le fantastique : « avait-elle », « sans doute ».'),
    Q('Quelle différence y a-t-il entre « imaginaire » et « imaginatif » ?', 'Imaginaire : qui n’existe pas. Imaginatif : qui a beaucoup d’imagination.', ['Il n’y en a pas.', 'Imaginaire : qui a des idées. Imaginatif : qui n’existe pas.', 'Imaginaire : très grand. Imaginatif : très petit.'], 'Un ami imaginaire n’existe pas. Un élève imaginatif a mille idées.')
  ] } }
);
Object.assign(BD, {
  'francais.quand': ['Quand à moi, je ne fais jamais de faute !', 'Tu viens d’en faire une. Devant « à », c’est quant.'],
  'francais.doublef': ['J’ai tout mis en double : affin, Affrique… Plus il y en a, mieux c’est !', 'Et voilà les trois seuls mots qu’il fallait laisser tranquilles.'],
  'francais.merveilleux': ['Mon dragon a fait mes devoirs. C’est une histoire authentique.', 'Fabuleuse, oui. Authentique, non.'],
  'francais.odyssee': ['Dix ans pour rentrer ? Il fallait demander son chemin !', 'Il l’a fait. Le Cyclope avait une autre idée du dîner.'],
  'francais.mbp': ['J’écris « tenpête », « janbe » et « bombon ». Tout est réglé !', 'Presque. Tu as réussi à tout inverser.'],
  'francais.peur': ['Il eut peur. Puis il eut peur. Ensuite, il eut très peur. Fin.', 'Moi, j’ai peur de ta prochaine phrase. Varie un peu !']
});
Object.assign(PLUS, {
  'francais.quand': ['<b>Trois écritures, un seul son.</b> Une petite question suffit pour choisir.', 'Il existe un drôle de nom : le quant-à-soi. « Rester sur son quant-à-soi », c’est garder ses distances.'],
  'francais.doublef': ['<b>Les f vont par deux.</b> Sauf trois voyageurs solitaires.', 'À toi : écris une phrase avec affreux, effort, offrir et afin. La plus drôle gagne.'],
  'francais.merveilleux': ['<b>Un chat botté qui parle, et personne ne s’étonne.</b> Bienvenue dans le merveilleux.', 'La Chimère de la mythologie a un corps de chèvre, une tête de lion et une queue de serpent. Elle crache du feu. C’est le héros Bellérophon, sur le cheval ailé Pégase, qui la bat.'],
  'francais.odyssee': ['<b>Un voyage de dix ans, et un chien qui n’a rien oublié.</b>', 'Au 16e siècle, le poète Joachim du Bellay, loin de chez lui, commence un poème célèbre par « Heureux qui, comme Ulysse, a fait un beau voyage ». Lui aussi rêvait de rentrer.'],
  'francais.mbp': ['<b>Trois lettres qui ferment les lèvres.</b> Essaie devant un miroir.', 'L’anglais suit souvent la même habitude : <i>impossible</i>, <i>symbol</i>, <i>computer</i>. Mais pas toujours : pense à <i>input</i>.'],
  'francais.peur': ['<b>Le mot « peur » est interdit.</b> Comment ferais-tu sentir la peur ?', 'À toi : écris trois phrases sur une cave obscure, sans les mots peur, noir et monstre. Fais-les lire : a-t-on frissonné ?']
});
Object.assign(AVANT, { 'francais.odyssee': 'francais.lecture', 'francais.peur': 'francais.mots', 'francais.quand': 'francais.homophones', 'francais.merveilleux': 'francais.mots' });
/* Objectif de mi-année : ces notions alternent avec la conjugaison et la grammaire. */
MI_ANNEE.francais = ['odyssee', 'present', 'quand', 'imparfait', 'mbp', 'passecompose', 'recit', 'peur', 'sujet', 'doublef', 'complements', 'merveilleux', 'mots', 'lecture', 'nature', 'accords', 'homophones'];
