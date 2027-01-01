'use strict';
/* Saison 2 du jeu CM1 : « La vallée qui chante ». Histoire originale. Un chapitre par boss battu. choix : [texte, cases de la suite] */
const NOM_SAISON2 = 'La vallée qui chante';
Object.assign(DECOR, {
  bambous: `<path d="M0 0H300V200H0z" fill="#bfe9c9"/><path d="M0 120Q150 90 300 126V200H0z" fill="#58b878"/><g stroke="${ENCRE}" stroke-width="4">${[18, 62, 118, 190, 236, 282].map((x, i) => `<path d="M${x - 8}-6h16v210h-16z" fill="${i % 2 ? '#19a974' : '#0b8f5a'}"/><path d="M${x - 8} ${30 + i * 7 % 24}h16M${x - 8} ${86 + i * 11 % 26}h16M${x - 8} ${146 + i * 5 % 20}h16"/>`).join('')}</g><g fill="#19c58a" stroke="${ENCRE}" stroke-width="3"><path d="M70 40q24-20 40-4-16 18-40 4zM198 66q26-18 38 0-16 16-38 0zM54 92q-26-16-36 2 14 16 36-2z"/></g>`,
  train: `<path d="M0 0H300V200H0z" fill="#7b3fc4"/><path d="M0 0H300V200H0z" fill="url(#trame)"/><g stroke="${ENCRE}" stroke-width="6"><path d="M30 20h108v84H30zM162 20h108v84H162z" fill="#17204d"/><path d="M0 128h300v72H0z" fill="#c2325a"/></g><circle cx="110" cy="44" r="10" fill="#fff3b8"/><path d="M34 100l30-34 18 18 16-22 36 38zM166 100l24-24 22 18 26-34 28 40z" fill="#4b5c96"/><path d="M0 128h300" stroke="#ffd21f" stroke-width="5"/>`,
  village: `<path d="M0 0H300V200H0z" fill="#ffb46b"/><circle cx="226" cy="52" r="28" fill="#fff3b8"/>${MONT(70, 40, 120, '#7b6bb0', '#5d4f8f')}<path d="M0 138Q150 116 300 140V200H0z" fill="#58b878"/><g stroke="${ENCRE}" stroke-width="5" stroke-linejoin="round"><path d="M34 96h72v54H34zM186 90h84v62h-84z" fill="#fdfaf3"/><path d="M20 98q24-10 50-38 26 28 50 38zM170 92q30-10 58-42 28 32 58 42z" fill="#e0233f"/><path d="M60 118h20v32H60zM218 114h22v38h-22z" fill="#a33a14"/></g>`,
  riviere: `<path d="M0 0H300V200H0z" fill="#8fe0ea"/>${MONT(240, 34, 120, '#8d9bc4', '#5d6a9a', 1)}<path d="M0 104Q150 84 300 108V200H0z" fill="#58b878"/><path d="M120 92q40 20-6 44t30 64h156v-20q-120-10-96-40 20-28-50-48z" fill="#2274e5" stroke="${ENCRE}" stroke-width="5"/><path d="M152 122h30M150 160h40M200 184h50" stroke="#bff0f2" stroke-width="5"/><path d="M20 200v-90M44 200v-74" stroke="#0b8f5a" stroke-width="9"/>`,
  cloche: `<path d="M0 0H300V200H0z" fill="#e0233f"/><path d="M150 90L-60-20M150 90L60-80M150 90L240-80M150 90L380 0M150 90L400 150M150 90L-100 150" stroke="#ff4d67" stroke-width="24"/><g stroke="${ENCRE}" stroke-width="7" stroke-linejoin="round"><path d="M150 0v24"/><path d="M150 24q48 0 50 62 2 34 22 48H78q20-14 22-48 2-62 50-62z" fill="#ffd21f"/><circle cx="150" cy="146" r="13" fill="#a33a14"/><path d="M104 92q46 14 92 0" fill="none" stroke-width="5"/></g>`,
  hauteur: `<path d="M0 0H300V200H0z" fill="#8fd4f2"/><g fill="#fff"><path d="M20 60q10-20 30-10 20-16 32 6 18 2 12 16H14zM200 36q10-16 28-8 18-12 28 6 14 2 10 12h-72z"/></g><path d="M0 176q40-20 80 0t80-4 80 4 80-6V200H0z" fill="#19a974"/><g stroke="${ENCRE}" stroke-width="4"><path d="M30 60h14v150H30zM250 70h14v140h-14zM128-6h16v210h-16z" fill="#0b8f5a"/><path d="M30 100h14M30 146h14M250 110h14M250 156h14M128 40h16M128 96h16M128 150h16"/><path d="M144 46h26v10"/><path d="M170 54q12 0 13 16 1 9 6 12h-38q5-3 6-12 1-16 13-16z" fill="#ffd21f"/></g>`
});
PERSO.mei = `<path d="M-58 104Q-54 52-20 44h40Q54 52 58 104z" fill="#0b8f8c"/><path d="M-20 44l20 22 20-22" fill="#ffd21f"/><circle cx="-34" cy="-32" r="14" fill="#1d1a2b"/><circle cx="34" cy="-32" r="14" fill="#1d1a2b"/><path d="M0-44q40 0 42 40 0 42-42 44-42-2-42-44 2-40 42-40z" fill="#fdfaf3"/><path d="M-5-2q-10-8-20 0-8 10-2 18 10 4 20-8zM5-2q10-8 20 0 8 10 2 18-10 4-20-8z" fill="#1d1a2b" stroke-width="2"/><circle cx="-14" cy="5" r="5" fill="#fff" stroke="none"/><circle cx="14" cy="5" r="5" fill="#fff" stroke="none"/><circle cx="-13" cy="6" r="2.6" fill="${ENCRE}" stroke="none"/><circle cx="15" cy="6" r="2.6" fill="${ENCRE}" stroke="none"/><g fill="none" stroke="#ffd21f" stroke-width="3.5"><circle cx="-15" cy="5" r="13"/><circle cx="15" cy="5" r="13"/></g><path d="M-5 16h10l-5 6z" fill="#1d1a2b" stroke-width="2"/><path d="M-10 27q10 8 20 0" fill="none" stroke-width="3"/><path d="M-16-42q-4-20 16-22 20 2 16 22-16-8-32 0z" fill="#d9dbe3"/><path d="M-22-64l44 14" stroke="#a33a14" stroke-width="5"/>`;
const SAISON2 = [
  { titre: 'La carte postale', cases: [
    ['papier', ['leo'], [['Pandy', 'Une carte de ma grand-mère Mei ! « Les cloches de la vallée disparaissent. Viens vite. Apporte ta tête. »'], ['', 'Au dos, quatre mots : une cloche par nuit.']]],
    ['dortoir', ['maude', 'bako'], [['Maude', 'Combien de cloches y a-t-il ?'], ['Bako', 'Cinq. Et la carte a mis deux jours à arriver. Il en resterait trois !']]],
    ['couloir', ['bidault'], [['M. Bidault', 'Partir au milieu du trimestre ? Hors de question. Le train est à quelle heure, déjà ?']]] ],
    choix: [['Emporter la loupe de Sana', [['couloir', ['sana'], [['Sana', 'Bonne idée. Une trace, c’est toujours plus petit qu’on ne croit.']]]]], ['Emporter le goûter de Bako', [['couloir', ['bako'], [['Bako', 'Douze brioches pour six. Deux chacun. Je les ai déjà comptées. Trois fois.']]]]]],
    fin: 'Le train de nuit siffle. Sur le quai, quelqu’un a posé une petite cloche en papier.' },
  { titre: 'Le train de nuit', cases: [
    ['train', ['leo', 'sana'], [['Pandy', 'Enfant, je m’endormais en écoutant les cloches. Le vent jouait, et la vallée chantait.'], ['Sana', 'Donc, sans vent, pas de musique ?']]],
    ['train', ['bako'], [['Bako', 'Départ à 21 h 40, arrivée à 6 h 15. Ça fait 8 h 35 de sommeil !'], ['', 'À 3 heures du matin, personne ne dort. M. Bidault ronfle en trois langues.']]],
    ['signal', ['maude'], [['Maude', 'Regardez, là-bas, entre les montagnes. Une lumière monte. Tout doucement. Toute droite.']]] ],
    choix: [['Noter l’heure de la lumière', [['papier', ['maude'], [['Maude', 'À 3 h 12, elle était au niveau de la crête. À 4 h 12, un peu plus haut. Ce n’est pas une étoile.']]]]], ['Réveiller M. Bidault', [['train', ['bidault'], [['M. Bidault', 'Une lumière qui monte ? C’est sûrement le petit déjeuner. Réveillez-moi quand il descend.']]]]]],
    fin: 'Au matin, le train s’arrête. Une gare, une forêt de bambous, et un grand silence.' },
  { titre: 'Mamie Mei', cases: [
    ['village', ['mei', 'leo'], [['Mei', 'Mon petit Pandy ! Tu as grandi. Ou alors, j’ai rétréci.'], ['Pandy', 'Mamie ! Combien en reste-t-il ?']]],
    ['village', ['mei'], [['Mei', 'Une seule. Je les avais attachées moi-même aux bambous, il y a trois semaines, juste à la hauteur de mon nez.']]],
    ['bambous', ['sana', 'bako'], [['Sana', 'Pas de traces de pas. Pas d’échelle. Pas de corde par terre.'], ['Bako', 'Un voleur qui vole… en volant ?']]] ],
    choix: [['Mesurer la hauteur de la dernière cloche', [['bambous', ['maude'], [['Maude', '1 mètre 92. C’est bizarre. Mamie Mei mesure 1 mètre 20. Son nez n’est pas si haut.']]]]], ['Monter la garde toute la nuit', [['nuit', ['bako'], [['Bako', 'Je ne fermerai pas l’œil. Promis. Je… zzz…']]]]]],
    fin: 'Cette nuit-là, la dernière cloche disparaît aussi.' },
  { titre: 'Cinq suspects', cases: [
    ['village', ['maude'], [['Maude', 'Je fais une liste. Qui aime les cloches ? Qui dort le jour ? Qui a des mains, des pattes ou des ailes ?']]],
    ['village', ['bidault', 'mei'], [['M. Bidault', 'Madame Mei, votre voisin le forgeron a cinq casseroles neuves. Cinq !'], ['Mei', 'Il en avait déjà cinq l’an dernier. Il adore la soupe.']]],
    ['bambous', ['leo'], [['Pandy', 'Chut ! Écoutez.'], ['', 'Ding. Très loin. Très léger. Ding.']]] ],
    choix: [['Suivre le son vers la rivière', [['riviere', ['sana'], [['Sana', 'Ici, on n’entend plus rien. Le son ne vient pas de l’eau. On élimine !']]]]], ['Interroger le forgeron', [['village', ['bako'], [['Bako', 'Il m’a offert de la soupe. Innocent. Et délicieux.']]]]]],
    fin: 'Le son revient quand le vent se lève. Et il semble tomber du ciel.' },
  { titre: 'La marque de craie', cases: [
    ['bambous', ['maude', 'sana'], [['Maude', 'Je trace un trait à la craie sur ce jeune bambou, juste à la hauteur de mes yeux.'], ['Sana', 'Pour quoi faire ?'], ['Maude', 'Une idée. Peut-être idiote.']]],
    ['nuit', [], [['', 'La nuit passe. Il pleut, puis il fait chaud. Dans la forêt, on entend de tout petits craquements.']]],
    ['bambous', ['bako'], [['Bako', 'Maude ! Ton trait ! Il est au-dessus de ma tête !']]] ],
    choix: [['Accuser quelqu’un de l’avoir effacé', [['bambous', ['sana'], [['Sana', 'Non. C’est bien le même trait, tremblé au même endroit. Personne ne l’a touché.']]]]], ['Mesurer encore', [['bambous', ['maude'], [['Maude', '1 m 30 hier soir, 1 m 84 ce matin. Différence : 54 centimètres en une nuit !']]]]]],
    fin: 'Pandy regarde le trait, puis le ciel. Ses yeux deviennent tout ronds.' },
  { titre: 'Le voleur, c’est…', cases: [
    ['bambous', ['leo'], [['Pandy', 'Mamie ne s’est pas trompée de hauteur. Ce sont les bambous qui ont grandi !']]],
    ['hauteur', [], [['', 'Certains bambous peuvent pousser de près de 90 centimètres en une journée. Les cloches n’ont pas été volées. Elles sont montées !']]],
    ['village', ['mei', 'maude'], [['Mei', 'Je les avais attachées à de jeunes pousses… Quelle tête de bambou je fais !'], ['Maude', 'Tout est expliqué : pas de traces, pas d’échelle, pas de voleur.']]] ],
    choix: [['Grimper les chercher', [['hauteur', ['bako'], [['Bako', 'Je monte ! Je vois la mer ! Ah non, c’est du brouillard. Comment on descend ?']]]]], ['Attendre que le vent se lève', [['hauteur', ['sana'], [['Sana', 'Écoutez. Ding, dong, ding. La vallée rechante, mais quatre notes seulement…']]]]]],
    fin: 'Quatre cloches dans le ciel. Il y en avait cinq.' },
  { titre: 'La cinquième cloche', cases: [
    ['papier', ['sana'], [['Sana', 'Reprenons. Cinq cloches, quatre retrouvées. Celle qui manque est la plus petite, et la plus ancienne.']]],
    ['village', ['mei'], [['Mei', 'C’était un cadeau. Une jeune fille passionnée d’étoiles, il y a bien longtemps. Elle s’appelait… Céleste.']]],
    ['bambous', ['maude', 'bako'], [['Maude', 'Céleste Vautrin ? Celle de l’observatoire ?!'], ['Bako', 'Je savais que ce nom me poursuivrait jusqu’au petit déjeuner.']]] ],
    choix: [['Demander à voir une photo', [['papier', ['mei'], [['Mei', 'La voici. Elle tient la cloche, et derrière elle, regardez : une horloge sans aiguilles.']]]]], ['Chercher au pied du bambou', [['bambous', ['sana'], [['Sana', 'La terre a été creusée. Et cette fois, il y a des traces. Petites. Avec des griffes.']]]]]],
    fin: 'Une trace de boue part vers la rivière. Le vrai voleur existe donc bien.' },
  { titre: 'La piste des griffes', cases: [
    ['riviere', ['sana', 'maude'], [['Sana', 'Cinq doigts devant. Une queue plate qui traîne. Des copeaux de bois partout.'], ['Maude', 'Qui coupe du bois sans hache ?']]],
    ['riviere', ['bako'], [['Bako', 'Un castor ! Et l’eau est bien haute, par ici. Il a construit un barrage.']]],
    ['riviere', ['leo'], [['Pandy', 'Dans son barrage, il y a des branches, de la boue, une pantoufle… M. Bidault, n’est-ce pas la vôtre ?']]] ],
    choix: [['Retirer la pantoufle', [['riviere', ['bidault'], [['M. Bidault', 'Malheureux ! Tout va s’effond… Ah non, ça tient. Ce castor est un excellent ingénieur.']]]]], ['Observer sans toucher', [['riviere', ['maude'], [['Maude', 'Regardez ce qu’il pose dans un trou, entre deux branches : quelque chose qui brille.']]]]]],
    fin: 'Ding. Au cœur du barrage, une toute petite cloche sonne sous l’eau.' },
  { titre: 'Marché conclu', cases: [
    ['riviere', ['bidault', 'bako'], [['M. Bidault', 'On casse le barrage et on récupère la cloche ?'], ['Bako', 'C’est sa maison, monsieur. On ne casse pas la maison des gens.']]],
    ['riviere', ['sana'], [['Sana', 'Il ne veut pas une cloche. Il veut boucher un trou. Trouvons mieux qu’une cloche.']]],
    ['papier', ['maude'], [['Maude', 'Le trou mesure 12 cm sur 9. Il nous faut un objet un peu plus grand, qui ne craint pas l’eau.']]] ],
    choix: [['Proposer une grosse pierre plate', [['riviere', ['leo'], [['Pandy', 'Il la renifle. Il la tapote. Il la prend ! Et il pousse la cloche vers nous.']]]]], ['Proposer la casserole du forgeron', [['riviere', ['bako'], [['Bako', 'Elle sent la soupe. Le castor est ravi. Il l’a mise à l’envers : le voilà avec un toit !']]]]]],
    fin: 'Pandy essuie la cloche. À l’intérieur, des lettres minuscules apparaissent.' },
  { titre: 'Le message dans la cloche', cases: [
    ['cloche', [], [['', 'Cinq mots gravés en rond, sans début ni fin : SONNE QUAND LE JOUR ÉGALE…']]],
    ['papier', ['maude', 'sana'], [['Maude', 'Le jour égale… quoi ?'], ['Sana', 'La nuit ! Deux fois par an, le jour et la nuit durent presque autant : aux équinoxes, en mars et en septembre.']]],
    ['village', ['mei'], [['Mei', 'Céleste disait toujours : « Ce jour-là, mon horloge repartira dans le bon sens. »']]] ],
    choix: [['Sonner la cloche tout de suite', [['cloche', ['bako'], [['Bako', 'Ding ! Rien. Bon. Il fallait bien que quelqu’un essaie.']]]]], ['Calculer la date', [['papier', ['maude'], [['Maude', 'L’équinoxe de printemps tombe vers le 20 mars. Il faut être à l’observatoire ce jour-là !']]]]]],
    fin: 'L’horloge à l’envers du collège attendait donc une cloche, cachée à des centaines de kilomètres.' },
  { titre: 'La vallée rechante', cases: [
    ['village', ['mei', 'leo'], [['Mei', 'Gardez la petite cloche. Elle a un travail à finir. Les quatre autres suffiront à mes siestes.'], ['Pandy', 'Et cette fois, Mamie, attache-les à de vieux bambous. Ceux-là ont fini de grandir.']]],
    ['hauteur', [], [['', 'Un bambou atteint toute sa hauteur en quelques mois. Ensuite, il durcit, mais il ne grandit plus.']]],
    ['village', ['bidault'], [['M. Bidault', 'Je propose de rester une semaine. Pour la science. Et pour la soupe.']]] ],
    choix: [['Écouter le concert du soir', [['bambous', ['leo'], [['Pandy', 'Ding, dong, ding, dong. Chut. C’est ma berceuse. J’ai une poussière dans l’œil. Encore.']]]]], ['Dire au revoir au castor', [['riviere', ['sana'], [['Sana', 'Il nous a fait un signe de la queue : plaf ! On est trempés. Je crois que c’est un merci.']]]]]],
    fin: 'Dans le train du retour, la petite cloche tinte toute seule. Trois courts, trois longs, trois courts.' },
  { titre: 'L’heure juste', cases: [
    ['horloge', ['maude', 'sana'], [['Maude', 'Nous y voilà. L’horloge, la cloche, et le jour qui égale la nuit.'], ['Sana', 'Prêts ? Bako, c’est à toi. Cette fois, tu as le droit.']]],
    ['cloche', [], [['', 'DING ! L’horloge frémit. Elle recule d’une minute, hésite… puis repart dans le bon sens.']]],
    ['papier', ['leo'], [['Pandy', 'Un tiroir s’est ouvert sous l’horloge. Il y a une clé, et une étiquette : « Pour ceux qui savent attendre. C. V. »']]] ],
    choix: [['Prendre la clé', [['porte', ['bako'], [['Bako', 'Elle est tiède. Comme si quelqu’un venait de la poser là.']]]]], ['Lire l’étiquette de l’autre côté', [['papier', ['maude'], [['Maude', 'Il y a une adresse. Et la date d’aujourd’hui. Céleste nous attend !']]]]]],
    fin: 'Fin de la saison 2. Mais cette clé, qu’ouvre-t-elle donc ?' }
];
