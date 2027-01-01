'use strict';
/* Sciences, 6e. Programme de cycle 3 du 22/06/2023, maintenu en 6e en 2026-2027 (le programme de juin 2026 s'applique en 6e à la rentrée 2027).
   Niveau 1 = bases de CM, 2 = attendu de 6e, 3 = 6e solide. Ne pas changer les id ni l'ordre des questions. */
const SCIENCES_6E = [
{ id: 'matiere', titre: 'Les propriétés de la matière', indice: 'Pose-toi une question à la fois : conduit-il le courant ? la chaleur ? est-il attiré par un aimant ? reprend-il sa forme ?',
  lecon: [
    ['Une propriété, un test', 'Une <b>propriété</b> dit comment un matériau se comporte. Pour la connaître, on fait un <b>test</b> : on le plie, on l’approche d’un aimant, on le met dans un circuit.', ''],
    ['Les mots à connaître', '<b>Conducteur électrique</b> : laisse passer le courant, comme les métaux. <b>Élastique</b> : se déforme, puis reprend sa forme. <b>Soluble</b> : se dissout dans l’eau, comme le sucre. <b>Magnétique</b> : attiré par un aimant, comme le fer.', D.temps([['Élastique', 'revient à sa forme', 1], ['Soluble', 'se dissout dans l’eau'], ['Magnétique', 'attiré par l’aimant']])],
    ['Choisir un matériau', 'On choisit un matériau pour ses propriétés. Une casserole a un fond en métal, qui conduit la chaleur, et une poignée en plastique, qui la conduit mal. In English : material, conductor, magnet, elastic.', '']
  ],
  autre: ['Pense à une équipe', 'Chaque joueur a ses points forts. Le fer est solide et attiré par l’aimant, mais il rouille. Le verre laisse passer la lumière, mais il casse. Pour choisir, on regarde la mission, puis on prend le matériau qui a les bons points forts.', ''],
  q: { 1: [
    Q('Lequel de ces matériaux est un métal ?', 'le cuivre', ['le verre', 'le coton', 'le caoutchouc'], 'Le cuivre, le fer, l’aluminium et l’or sont des métaux.'),
    Q('Que fait un objet élastique quand on arrête de tirer dessus ?', 'Il reprend sa forme.', ['Il reste déformé.', 'Il fond.', 'Il se dissout.'], 'Élastique ne veut pas seulement dire « qui s’étire » : il faut aussi que l’objet reprenne sa forme.'),
    Q('Quel matériau laisse passer la lumière et permet de voir au travers ?', 'le verre', ['le bois', 'le fer', 'le carton'], 'Le verre est transparent.'),
    Q('Quel objet est attiré par un aimant ?', 'un clou en fer', ['une bague en or', 'une règle en plastique', 'un bouchon en liège'], 'Un aimant attire le fer et l’acier, mais pas tous les métaux.')
  ], 2: [
    Q('Pourquoi les fils électriques ont-ils du cuivre à l’intérieur et du plastique autour ?', 'Le cuivre conduit le courant, le plastique l’arrête.', ['Le plastique conduit mieux que le cuivre.', 'Le cuivre est attiré par l’aimant.', 'Le plastique sert seulement à faire joli.'], 'Le cuivre est conducteur. Le plastique est isolant : il nous protège.'),
    Q('Un aimant attire-t-il tous les métaux ?', 'Non, il attire le fer, mais pas l’aluminium ni le cuivre.', ['Oui, tous sans exception.', 'Non, il n’attire aucun métal.', 'Oui, et il attire aussi le bois.'], 'C’est un piège classique. Fer, acier et nickel sont attirés. Aluminium, cuivre et or ne le sont pas.'),
    Q('Que veut dire « soluble dans l’eau » ?', 'qui se dissout dans l’eau', ['qui flotte sur l’eau', 'qui coule dans l’eau', 'qui absorbe l’eau'], 'Le sel est soluble : il se sépare en morceaux trop petits pour être vus. Le sable n’est pas soluble.'),
    Q('Une cuillère en métal et une cuillère en bois trempent dans une soupe brûlante. Laquelle chauffe le plus vite au bout du manche ?', 'celle en métal', ['celle en bois', 'les deux en même temps', 'aucune des deux'], 'Le métal est un bon conducteur de chaleur. Le bois est un isolant.'),
    Q('De la pâte à modeler s’étale quand on appuie, et reste étalée. Est-elle élastique ?', 'Non, car elle ne reprend pas sa forme.', ['Oui, car elle se déforme.', 'Oui, car elle est molle.', 'Non, car elle est colorée.'], 'Se déformer ne suffit pas. Un matériau élastique revient à sa forme de départ.')
  ], 3: [
    Q('On chauffe de la glace et on note la température : −5 °C, −2 °C, 0 °C, 0 °C, 0 °C, 3 °C. Que se passe-t-il pendant que la température reste à 0 °C ?', 'La glace fond.', ['La glace gèle encore plus.', 'L’eau bout.', 'Le thermomètre est cassé.'], 'Pendant le changement d’état, la température de l’eau pure reste à 0 °C. C’est un palier.'),
    Q('Tu veux savoir si un matériau conduit le courant. Quelle expérience choisis-tu ?', 'Le placer dans un circuit avec une pile et une lampe.', ['Le mettre dans l’eau.', 'Le peser.', 'Le regarder à la loupe.'], 'Si la lampe brille, le courant passe. Une bonne expérience répond à une seule question.'),
    Q('Pour comparer deux matériaux, on met le même glaçon dans du coton et dans du papier aluminium. Que faut-il garder identique ?', 'la taille du glaçon et la température de la pièce', ['rien, seul le résultat compte', 'la couleur des deux emballages', 'le prix des matériaux'], 'On ne change qu’une seule chose à la fois, sinon on ne sait pas ce qui explique le résultat.'),
    Q('La lampe s’allume avec une clé, mais pas avec une gomme. Quelle conclusion est juste ?', 'La clé conduit le courant, pas la gomme.', ['Tous les objets durs conduisent le courant.', 'La gomme est trop légère.', 'La pile est vide.'], 'Une conclusion dit seulement ce que l’expérience a montré.')
  ] } },

{ id: 'densite', titre: 'Masse, volume et densité', indice: 'Compare toujours à volume égal. 1 L d’eau a une masse de 1 kg. Plus léger que l’eau pour le même volume : ça flotte.',
  lecon: [
    ['Deux mesures différentes', 'La <b>masse</b> se mesure avec une balance, en grammes (g) ou en kilogrammes (kg). Le <b>volume</b> est la place occupée. Il se mesure en litres (L) ou en cm³. <b>1 mL = 1 cm³.</b>', ''],
    ['Comparer à volume égal', 'Prends 3 cubes de la même taille. Le cube d’eau pèse 100 g, celui de sapin 50 g, celui de fer 790 g. Le sapin est <b>moins dense</b> que l’eau, il flotte. Le fer est <b>plus dense</b>, il coule.', D.modele([['Sapin', [['50 g', 40]]], ['Eau', [['100 g', 80, 1]]], ['Fer', [['790 g', 320]]]])],
    ['Les gaz aussi', 'L’air a une masse : environ 1,2 g par litre. Un ballon bien gonflé pèse un peu plus lourd qu’un ballon dégonflé. In English : mass, volume, density, to float, to sink.', '']
  ],
  autre: ['Pense à un sac', 'Remplis deux sacs identiques, un de plumes et un de cailloux. Même place, mais pas la même masse : les cailloux sont plus denses. Un gros tronc flotte et une petite bille de verre coule : ce n’est donc pas la taille qui décide.', ''],
  q: { 1: [
    Q('Avec quel instrument mesure-t-on une masse ?', 'une balance', ['un thermomètre', 'une règle', 'un chronomètre'], 'La balance donne la masse, en grammes ou en kilogrammes.'),
    Q('Quelle unité sert à mesurer un volume ?', 'le litre', ['le gramme', 'le mètre', 'la seconde'], 'Litre, millilitre, cm³ : ce sont des unités de volume.'),
    h => { const a = h.n(2, 9); return num(`Quelle est la masse de <b>${a} L</b> d’eau, en kg ?`, a, `1 L d’eau a une masse de 1 kg. Donc ${a} L ont une masse de ${a} kg.`); },
    h => { const a = h.n(2, 9) * 50; return num(`<b>${a} mL</b>, c’est combien de cm³ ?`, a, `1 mL = 1 cm³. Donc ${a} mL = ${a} cm³.`); }
  ], 2: [
    h => { const a = h.n(3, 8) * 10, o = h.n(3, 30), v = a + o; return num(`Une éprouvette contient <b>${a} mL</b> d’eau. On y plonge un caillou : l’eau monte à <b>${v} mL</b>. Quel est le volume du caillou, en mL ?`, o, `Le caillou prend la place de l’eau : ${v} − ${a} = ${o} mL.`); },
    h => { const [n, m] = h.parmi([['de liège', 24], ['de sapin', 50], ['de cire', 90]]); return qcm(h, `Un cube ${n} de 100 cm³ pèse <b>${m} g</b>. Le même volume d’eau pèse 100 g. Que fait le cube dans l’eau ?`, 'Il flotte.', ['Il coule.', 'Il se dissout.', 'Il reste au fond, puis remonte.'], `${m} g, c’est moins que 100 g pour le même volume : il est moins dense que l’eau, donc il flotte.`); },
    h => { const [n, m] = h.parmi([['d’aluminium', 270], ['de verre', 250], ['de fer', 790]]); return qcm(h, `Un cube plein ${n} de 100 cm³ pèse <b>${m} g</b>. Le même volume d’eau pèse 100 g. Que fait le cube dans l’eau ?`, 'Il coule.', ['Il flotte.', 'Il fond.', 'Il se dissout.'], `${m} g, c’est plus que 100 g pour le même volume : il est plus dense que l’eau, donc il coule.`); },
    Q('Un litre d’huile pèse environ 920 g. Un litre d’eau pèse 1\u202f000 g. On verse les deux dans un verre. Où se trouve l’huile ?', 'au-dessus de l’eau', ['au-dessous de l’eau', 'mélangée à l’eau', 'sur les bords seulement'], 'À volume égal, l’huile est plus légère. Elle est moins dense, donc elle flotte sur l’eau.'),
    Q('Un ballon dégonflé pèse 400 g. On le gonfle fort. Que montre la balance ?', 'un peu plus de 400 g', ['un peu moins de 400 g', 'exactement 400 g', '0 g'], 'L’air a une masse. En ajouter augmente la masse du ballon.')
  ], 3: [
    h => { const m = h.parmi([3, 5, 8]), v = h.n(3, 9) * 10; return num(`10 cm³ d’un matériau pèsent <b>${m * 10} g</b>. Combien pèsent <b>${v} cm³</b> du même matériau, en g ?`, m * v, `La masse est proportionnelle au volume. ${v} cm³, c’est ${v / 10} fois 10 cm³ : ${v / 10} × ${m * 10} = ${m * v} g.`); },
    Q('Un tronc de sapin de 200 kg flotte. Une bille de verre de 5 g coule. Pourquoi ?', 'On compare à volume égal : le sapin est moins dense que l’eau, le verre est plus dense.', ['Les gros objets flottent toujours.', 'Le tronc est plus lourd, donc l’eau le pousse.', 'Le verre est transparent.'], 'Ni la taille ni la masse seule ne suffisent. C’est la densité qui compte.'),
    Q('On coupe en deux un bloc de bois qui flotte. Que fait chaque moitié ?', 'Elle flotte aussi.', ['Elle coule, car elle est plus petite.', 'L’une flotte et l’autre coule.', 'Elle se dissout.'], 'La moitié a deux fois moins de masse et deux fois moins de volume. La densité ne change pas.'),
    Q('Un glaçon flotte sur l’eau. Que peut-on en conclure ?', 'La glace est moins dense que l’eau liquide.', ['La glace est plus lourde que l’eau.', 'Le froid fait flotter tous les objets.', 'La glace ne contient pas d’eau.'], 'En gelant, l’eau prend plus de place. 1 L de glace pèse environ 920 g.')
  ] } },

{ id: 'melanges', titre: 'Mélanges et dissolution', indice: 'Peut-on distinguer les éléments à l’œil nu ? Puis demande-toi comment les séparer : filtrer, laisser reposer, évaporer.',
  lecon: [
    ['Deux sortes de mélanges', 'Dans un mélange <b>hétérogène</b>, on distingue les éléments à l’œil nu : eau et sable. Dans un mélange <b>homogène</b>, on ne les distingue plus : eau salée.', ''],
    ['Dissoudre n’est pas disparaître', 'Le sucre dissous est toujours là : l’eau est sucrée, et la masse est la somme des deux. À partir d’une certaine quantité, le solide ne se dissout plus. L’eau est <b>saturée</b>.', D.modele([['Avant', [['eau 100 g', 180], ['sucre 10 g', 100, 1]]], ['Après', [['eau sucrée 110 g', 280, 1]]]])],
    ['Séparer', '<b>Filtrer</b> retient les grains solides. <b>Décanter</b>, c’est laisser reposer. <b>Évaporer</b> l’eau permet de récupérer le sel. In English : mixture, to dissolve, filter, evaporation.', '']
  ],
  autre: ['Pense à la cuisine', 'Des pâtes dans l’eau : tu les vois, et la passoire les sépare. C’est un mélange hétérogène. Le sel de l’eau de cuisson : tu ne le vois plus et il traverse la passoire. C’est un mélange homogène.', ''],
  q: { 1: [
    Q('On verse du sable dans l’eau et on remue. Que voit-on ?', 'des grains dans l’eau : le sable ne se dissout pas', ['plus rien : le sable a disparu', 'de la glace', 'du sable qui flotte pour toujours'], 'Le sable n’est pas soluble dans l’eau.'),
    Q('Lequel de ces solides se dissout dans l’eau ?', 'le sucre', ['le sable', 'le gravier', 'le riz cru'], 'Le sucre et le sel sont solubles dans l’eau.'),
    Q('Avec quoi sépare-t-on le sable et l’eau ?', 'un filtre', ['un aimant', 'une balance', 'une loupe'], 'L’eau passe, le filtre retient les grains.')
  ], 2: [
    Q('Comment appelle-t-on un mélange où l’on ne distingue pas les éléments à l’œil nu ?', 'homogène', ['hétérogène', 'saturé', 'solide'], 'Homo veut dire « le même ». L’eau salée est homogène.'),
    Q('L’eau et l’huile dans un verre, après un moment de repos :', 'forment deux couches séparées', ['deviennent un mélange homogène', 'se transforment en glace', 'disparaissent'], 'Ces deux liquides ne sont pas miscibles : ils ne se mélangent pas.'),
    h => { const e = h.n(2, 9) * 50, s = h.n(1, 6) * 5; return num(`On dissout <b>${s} g</b> de sucre dans <b>${e} g</b> d’eau. Quelle est la masse du mélange, en g ?`, e + s, `Le sucre est toujours là, même si on ne le voit plus : ${e} + ${s} = ${e + s} g.`); },
    Q('Comment récupérer le sel dissous dans l’eau de mer ?', 'en laissant l’eau s’évaporer', ['avec un filtre à café', 'avec un aimant', 'en remuant plus vite'], 'Le sel dissous traverse le filtre. Si l’eau s’évapore, le sel reste : c’est le principe des marais salants.'),
    Q('Dans un verre d’eau, du sel reste au fond même si on remue longtemps. Que dit-on de l’eau ?', 'Elle est saturée.', ['Elle est gelée.', 'Elle est pure.', 'Elle est filtrée.'], 'L’eau saturée ne peut plus dissoudre de sel.')
  ], 3: [
    h => { const v = h.n(2, 6), s = 36 * v; return num(`À 20 °C, <b>100 mL</b> d’eau peuvent dissoudre au plus <b>36 g</b> de sel. Combien de grammes au plus dans <b>${v * 100} mL</b> ?`, s, `${v * 100} mL, c’est ${v} fois 100 mL : ${v} × 36 = ${s} g.`); },
    Q('Tu as un mélange de sable, de sel et d’eau. Dans quel ordre sépares-tu tout ?', 'filtrer pour retirer le sable, puis évaporer l’eau', ['évaporer l’eau, puis c’est fini', 'utiliser un aimant, puis filtrer', 'filtrer pour retirer le sel, puis le sable'], 'Le filtre garde le sable. L’eau salée passe. L’évaporation laisse le sel.'),
    Q('De quoi l’air est-il surtout composé ?', 'de diazote, environ 78 %', ['de dioxygène, environ 78 %', 'de dioxyde de carbone', 'de vapeur d’eau seulement'], 'L’air contient environ 78 % de diazote et 21 % de dioxygène. C’est un mélange de gaz.'),
    Q('On verse du vinaigre sur du bicarbonate : des bulles se forment. Pourquoi est-ce plus qu’un simple mélange ?', 'Un nouveau gaz est apparu : c’est une transformation chimique.', ['Le vinaigre bout.', 'Le bicarbonate fond.', 'L’air sort du verre.'], 'Du dioxyde de carbone se forme. Il n’était pas là au départ.')
  ] } },

{ id: 'energie', titre: 'L’énergie sous toutes ses formes', indice: 'Demande-toi ce qui entre et ce qui sort : électricité, mouvement, lumière, chaleur ?',
  lecon: [
    ['Des formes différentes', 'L’énergie peut être <b>électrique</b>, <b>lumineuse</b>, <b>thermique</b> (la chaleur), <b>chimique</b> (dans une pile, un aliment, de l’essence) ou <b>cinétique</b> (le mouvement).', ''],
    ['L’énergie se transforme', 'Une lampe reçoit de l’énergie électrique. Elle la transforme en lumière, et aussi en un peu de chaleur. On dit que c’est un <b>convertisseur</b>.', D.temps([['électrique', 'ce qui entre'], ['lampe', 'le convertisseur', 1], ['lumineuse et thermique', 'ce qui sort']])],
    ['Renouvelable ou non', 'Le Soleil, le vent et l’eau en mouvement se renouvellent vite : ce sont des sources <b>renouvelables</b>. Le charbon, le pétrole, le gaz et l’uranium s’épuisent à l’échelle humaine. In English : renewable, wind turbine, heat, fuel.', '']
  ],
  autre: ['Pense à l’argent', 'L’énergie ressemble à de l’argent que l’on change de monnaie. Le ventilateur reçoit de l’énergie électrique et rend du mouvement. Elle ne disparaît pas, elle change de forme. Un peu part toujours en chaleur : touche un chargeur, il est tiède.', ''],
  q: { 1: [
    Q('Quelle source d’énergie fait tourner une éolienne ?', 'le vent', ['le charbon', 'le pétrole', 'l’uranium'], 'Le vent pousse les pales, qui font tourner une génératrice.'),
    Q('Quelle source d’énergie est renouvelable ?', 'le Soleil', ['le pétrole', 'le charbon', 'le gaz naturel'], 'Le Soleil nous éclaire chaque jour. Le pétrole met des millions d’années à se former.'),
    Q('De quoi notre corps tire-t-il son énergie ?', 'des aliments', ['de l’eau seulement', 'de l’air froid', 'de la lumière'], 'Les aliments contiennent de l’énergie chimique.'),
    Q('Quelle forme d’énergie une lampe donne-t-elle en plus de la lumière ?', 'de la chaleur', ['du carburant', 'du vent', 'du son seulement'], 'Une lampe allumée chauffe un peu.')
  ], 2: [
    h => { const [o, e, s, x] = h.parmi([['Un ventilateur', 'électrique', 'cinétique', 'L’électricité fait tourner les pales : c’est du mouvement.'], ['Un grille-pain', 'électrique', 'thermique', 'Il chauffe le pain.'], ['Un panneau photovoltaïque', 'lumineuse', 'électrique', 'Il reçoit la lumière et produit du courant.'], ['Une éolienne', 'cinétique', 'électrique', 'Le mouvement de l’air devient du courant.'], ['Une bougie', 'chimique', 'lumineuse', 'La cire brûle : elle donne de la lumière et de la chaleur.']]); const F = ['électrique', 'cinétique', 'thermique', 'chimique', 'lumineuse'].filter(y => y !== s && !(o === 'Une bougie' && y === 'thermique') && y !== e); return qcm(h, `${o} reçoit de l’énergie <b>${e}</b>. Quelle énergie utile donne-t-il surtout, parmi ces choix ?`.replace('donne-t-il', /^Une/.test(o) ? 'donne-t-elle' : 'donne-t-il').replace('reçoit', o === 'Une bougie' ? 'utilise' : 'reçoit'), s, F.slice(0, 3), x); },
    Q('Quelle forme d’énergie une pile contient-elle ?', 'de l’énergie chimique', ['de l’énergie du vent', 'de l’énergie lumineuse', 'de l’énergie cinétique'], 'Dans la pile, des produits réagissent. L’énergie chimique devient électrique quand le circuit est fermé.'),
    Q('Quel groupe contient seulement des sources renouvelables ?', 'Soleil, vent, eau en mouvement', ['Soleil, pétrole, vent', 'charbon, gaz, pétrole', 'uranium, vent, charbon'], 'Il suffit d’une seule source qui s’épuise pour que le groupe soit faux.'),
    Q('Une voiture roule avec de l’essence. Quelle est la chaîne d’énergie ?', 'chimique, puis cinétique et thermique', ['électrique, puis chimique', 'lumineuse, puis cinétique', 'cinétique, puis chimique'], 'L’essence brûle dans le moteur. La voiture avance, et le moteur chauffe.'),
    Q('Comment dit-on « éolienne » en anglais ?', 'wind turbine', ['power station', 'solar panel', 'battery'], 'Wind : le vent. Solar panel : panneau solaire.')
  ], 3: [
    Q('L’uranium ne produit presque pas de dioxyde de carbone dans la centrale. Est-il renouvelable pour autant ?', 'Non, ses réserves sont limitées.', ['Oui, puisqu’il ne fait pas de fumée.', 'Oui, il repousse.', 'Non, car c’est un métal coloré.'], 'Ce sont deux questions différentes : est-ce que cela s’épuise, et est-ce que cela émet des gaz à effet de serre ?'),
    Q('Dans un barrage, quelle est la bonne chaîne ?', 'l’eau tombe, la turbine tourne, l’alternateur produit de l’électricité', ['l’eau bout, la lampe s’allume, l’eau tombe', 'l’électricité fait monter l’eau, puis le vent souffle', 'l’eau brûle, la turbine chauffe'], 'Énergie de l’eau en hauteur, puis mouvement, puis électricité.'),
    Q('Une boîte noire et une boîte blanche restent une heure au soleil. La noire atteint 48 °C, la blanche 39 °C. Que conclure ?', 'Dans cette expérience, le noir a absorbé plus d’énergie lumineuse.', ['Le blanc produit du froid.', 'Toutes les boîtes noires font 48 °C.', 'Le soleil éclaire moins le blanc.'], 'On compare les deux mesures. La conclusion parle de cette expérience, pas de toutes les boîtes.'),
    h => { const a = h.parmi([5, 8, 10]), t = h.n(3, 9); return num(`Une lampe utilise <b>${a} Wh</b> d’énergie par heure. Combien de Wh utilise-t-elle en <b>${t} heures</b> ?`, a * t, `${a} × ${t} = ${a * t} Wh.`); }
  ] } },

{ id: 'signal', titre: 'Circuits, signal et information', indice: 'Suis le courant du doigt : le chemin doit faire une boucle complète. Un signal transporte une information.',
  lecon: [
    ['Une boucle fermée', 'Le courant circule seulement si le circuit forme une <b>boucle fermée</b> : pile, fils, lampe, retour à la pile. L’interrupteur ouvre ou ferme la boucle.', ''],
    ['Signal et information', 'Un <b>signal</b> transporte une <b>information</b>. Le feu rouge est un signal lumineux. L’information, c’est « arrête-toi ». Un signal peut aussi être sonore ou électrique.', D.temps([['signal', 'la sonnerie', 1], ['information', 'le cours est fini']])],
    ['Capteurs et sécurité', 'Un <b>capteur</b> détecte quelque chose : lumière, température, mouvement. Et une règle absolue : on ne fait jamais d’expérience avec une prise de la maison, seulement avec des piles. In English : circuit, switch, sensor.', '']
  ],
  autre: ['Pense à un circuit de train', 'Le train électrique tourne si les rails font le tour complet. Retire un seul rail, et tout s’arrête, même si la gare est en marche. L’interrupteur, c’est ce rail qu’on retire et qu’on remet.', ''],
  q: { 1: [
    Q('Que fait un interrupteur ouvert ?', 'Il coupe le courant.', ['Il laisse passer le courant.', 'Il recharge la pile.', 'Il change la couleur de la lampe.'], 'Ouvert : la boucle est coupée. Fermé : le courant passe. C’est l’inverse d’une porte !'),
    Q('La sonnerie du collège est un signal :', 'sonore', ['lumineux', 'chimique', 'solide'], 'On l’entend : c’est un son.'),
    Q('Quel élément fournit l’énergie dans un petit circuit ?', 'la pile', ['la lampe', 'l’interrupteur', 'le fil'], 'La pile est le générateur.')
  ], 2: [
    Q('Au feu rouge, quelle est l’information ?', 'Il faut s’arrêter.', ['La lumière est rouge.', 'Il fait nuit.', 'Le feu fonctionne à l’électricité.'], 'La lumière rouge est le signal. « Arrête-toi » est l’information.'),
    Q('Une lampe ne brille pas alors que la pile est neuve. Quelle explication est possible ?', 'La boucle est ouverte quelque part.', ['Il y a trop de lumière dans la pièce.', 'La lampe est trop propre.', 'Le fil est trop joli.'], 'On vérifie tout le tour : fils, interrupteur, lampe.'),
    Q('Quel capteur allume l’éclairage d’un jardin quand la nuit tombe ?', 'un capteur de lumière', ['un capteur de son', 'un thermomètre', 'une boussole'], 'Il détecte que la lumière baisse, et le système allume la lampe.'),
    Q('Dans un circuit à une boucle, on échange la place de la lampe et de l’interrupteur. Que se passe-t-il ?', 'Le circuit fonctionne de la même façon.', ['La lampe grille.', 'La pile se vide aussitôt.', 'L’interrupteur ne marche plus.'], 'Dans une seule boucle, l’ordre ne change rien.')
  ], 3: [
    Q('Deux lampes sont dans la même boucle. On dévisse la première. Que fait la seconde ?', 'Elle s’éteint.', ['Elle brille plus fort.', 'Elle ne change pas.', 'Elle clignote.'], 'Dévisser une lampe ouvre la boucle. Le courant ne passe plus du tout.'),
    Q('Un radiateur s’allume quand la pièce passe sous 19 °C. Dans quel ordre ?', 'le capteur mesure, le système compare à 19 °C, le radiateur s’allume', ['le radiateur s’allume, puis le capteur mesure', 'le système compare, puis il fait chaud, puis le capteur mesure', 'la température obéit au radiateur sans capteur'], 'Capter, traiter, agir : c’est la chaîne de beaucoup d’objets automatiques.'),
    Q('Pourquoi ne touche-t-on jamais un appareil branché avec les mains mouillées ?', 'L’eau du robinet laisse passer le courant vers le corps.', ['L’eau refroidit l’appareil.', 'L’appareil devient glissant, c’est tout.', 'L’eau arrête le courant.'], 'L’eau du robinet est conductrice. Le courant des prises peut tuer.')
  ] } },

{ id: 'aliments', titre: 'Bien se nourrir', indice: 'Que donne cet aliment : de l’énergie, de quoi construire le corps, ou des vitamines et des fibres ?',
  lecon: [
    ['À quoi servent les aliments ?', 'Le pain, le riz et les pâtes donnent de l’<b>énergie</b>. La viande, le poisson, les œufs et les légumes secs aident à <b>construire</b> le corps. Les fruits et légumes apportent des <b>vitamines</b> et des <b>fibres</b>.', D.temps([['énergie', 'pain, riz, pâtes'], ['construction', 'œufs, poisson, lentilles', 1], ['vitamines et fibres', 'fruits, légumes']])],
    ['Des besoins qui changent', 'Les besoins dépendent de l’âge et de l’activité. Un sportif dépense plus d’énergie qu’une personne assise. La seule boisson indispensable est l’<b>eau</b>.', ''],
    ['Conserver', 'Des <b>micro-organismes</b> se développent dans les aliments. Le froid les ralentit. La stérilisation les détruit. D’autres sont utiles : ils font le pain et le yaourt. C’est la <b>fermentation</b>. In English : food, yeast, to preserve.', '']
  ],
  autre: ['Pense à un chantier', 'Pour bâtir une maison, il faut des briques, du carburant pour les machines et des outils. Les protéines sont les briques, les féculents le carburant, les vitamines les petits outils sans lesquels rien n’avance.', ''],
  q: { 1: [
    Q('Quelle boisson est indispensable au corps ?', 'l’eau', ['le soda', 'le café', 'le sirop'], 'Le corps perd de l’eau toute la journée. Il faut la remplacer.'),
    Q('Quel groupe contient les lentilles, les haricots secs et les pois chiches ?', 'les légumes secs', ['les fruits', 'les produits laitiers', 'les boissons'], 'Ils apportent des protéines, des fibres et de l’énergie.'),
    Q('Où range-t-on la viande crue pour ralentir les microbes ?', 'au réfrigérateur', ['dans un placard', 'au soleil', 'près du four'], 'Le froid ralentit la multiplication des micro-organismes.')
  ], 2: [
    Q('Quel aliment apporte surtout de l’énergie pour un effort long ?', 'un plat de pâtes', ['une feuille de salade', 'un verre d’eau', 'un concombre'], 'Les féculents libèrent leur énergie peu à peu.'),
    Q('Quel rôle jouent les protéines ?', 'Elles servent à construire et à réparer le corps.', ['Elles remplacent l’eau.', 'Elles donnent leur couleur aux fruits.', 'Elles ne servent à rien.'], 'Elles sont utiles aux muscles et à la croissance.'),
    Q('Quel être vivant fait gonfler la pâte à pain ?', 'la levure', ['la fourmi', 'le moustique', 'le champignon de Paris'], 'La levure est un micro-organisme. Elle produit un gaz, le dioxyde de carbone.'),
    Q('Le congélateur détruit-il les microbes ?', 'Non, il arrête leur multiplication.', ['Oui, tous.', 'Oui, sauf ceux de la glace.', 'Non, il les multiplie.'], 'Quand l’aliment décongèle, les microbes peuvent se multiplier à nouveau.')
  ], 3: [
    Q('Deux pâtes à pain identiques : l’une à 5 °C, l’autre à 30 °C. Après une heure, seule la seconde a gonflé. Que conclure ?', 'Dans cette expérience, la levure agit mieux à 30 °C qu’à 5 °C.', ['La levure meurt toujours à 5 °C.', 'La pâte froide n’a pas de levure.', 'Plus il fait chaud, mieux c’est, même à 200 °C.'], 'On ne conclut que sur ce qui a été testé : 5 °C et 30 °C.'),
    Q('Pourquoi un menu « steak, œuf, fromage » n’est-il pas équilibré ?', 'Il manque des fruits ou légumes et des féculents.', ['Il contient trop d’eau.', 'Il n’y a pas assez de protéines.', 'Il est trop coloré.'], 'Trois aliments riches en protéines, mais ni fibres ni féculents.'),
    h => { const a = h.n(4, 9) * 10; return num(`100 g de pâtes crues apportent environ <b>350 kcal</b>. Combien de kcal pour <b>${a} g</b> ?`, 3.5 * a, `1 g apporte 3,5 kcal. ${a} × 3,5 = ${fr(3.5 * a)} kcal.`); }
  ] } },

{ id: 'vivant', titre: 'Le vivant et ses familles', indice: 'Pour classer, regarde ce que l’animal possède (poils, plumes, os), pas où il vit ni ce qu’il mange.',
  lecon: [
    ['La cellule', 'Tous les êtres vivants sont faits de <b>cellules</b>. Certains n’en ont qu’une seule, comme une bactérie. Nous en avons des milliers de milliards. On les voit au <b>microscope</b>.', ''],
    ['Classer par ce qu’on possède', 'Les scientifiques classent les animaux selon les caractères qu’ils ont en commun. La chauve-souris a des poils et allaite ses petits : c’est un <b>mammifère</b>, même si elle vole.', D.temps([['squelette interne', 'vertébrés'], ['squelette et poils', 'mammifères', 1]])],
    ['Qui mange qui ?', 'Une <b>chaîne alimentaire</b> commence presque toujours par un végétal. Les végétaux verts fabriquent leur matière avec de la lumière, de l’eau, des sels minéraux et du dioxyde de carbone. In English : cell, mammal, food chain.', '']
  ],
  autre: ['Pense à des boîtes', 'Imagine des boîtes qui s’emboîtent. Dans la grande boîte « vertébrés », il y a tous ceux qui ont un squelette interne avec une colonne vertébrale. Dedans, la boîte « mammifères » : ceux qui ont aussi des poils. Le chat est dans les deux.', ''],
  q: { 1: [
    Q('Quel animal est un mammifère ?', 'le dauphin', ['le requin', 'le manchot', 'le crocodile'], 'Le dauphin allaite ses petits et respire avec des poumons.'),
    Q('Quel animal est un insecte ?', 'l’abeille', ['l’araignée', 'l’escargot', 'le ver de terre'], 'Un insecte a 6 pattes. L’araignée en a 8.'),
    Q('Dans « herbe, lapin, renard », que mange le lapin ?', 'l’herbe', ['le renard', 'd’autres lapins', 'rien'], 'La chaîne va de celui qui est mangé vers celui qui mange.')
  ], 2: [
    Q('Qu’est-ce que tous les êtres vivants ont en commun ?', 'Ils sont faits d’une ou plusieurs cellules.', ['Ils ont des os.', 'Ils savent se déplacer.', 'Ils ont des yeux.'], 'Une plante, une bactérie et un humain sont tous faits de cellules.'),
    Q('La chauve-souris a des poils et allaite ses petits. Dans quel groupe la classe-t-on ?', 'les mammifères', ['les oiseaux', 'les insectes', 'les reptiles'], 'Voler ne suffit pas pour être un oiseau : il faut des plumes.'),
    Q('De quoi une plante verte a-t-elle besoin pour fabriquer sa matière ?', 'de lumière, d’eau, de sels minéraux et de dioxyde de carbone', ['de viande et d’eau', 'de terre seulement', 'de sucre et de chaleur'], 'La plante ne mange pas la terre. Elle y prend de l’eau et des sels minéraux.'),
    Q('Que font les abeilles en passant de fleur en fleur ?', 'Elles transportent le pollen et aident les fruits à se former.', ['Elles mangent les graines.', 'Elles abîment toujours les fleurs.', 'Elles arrosent les plantes.'], 'C’est la pollinisation.')
  ], 3: [
    Q('Dans un étang : algues, têtards, poissons, hérons. Tous les poissons disparaissent. Que se passe-t-il d’abord pour les têtards ?', 'Ils sont plus nombreux, car moins mangés.', ['Ils disparaissent aussitôt.', 'Ils deviennent des poissons.', 'Rien ne change jamais.'], 'Moins de prédateurs, donc plus de têtards au début. Ensuite, ils mangeront plus d’algues.'),
    Q('Que deviennent les feuilles mortes dans le sol d’une forêt ?', 'Elles sont décomposées, surtout par des micro-organismes.', ['Elles restent là pour toujours.', 'Elles se transforment en pierre en un an.', 'Elles remontent dans l’arbre.'], 'La décomposition rend des sels minéraux au sol, que les plantes réutilisent.'),
    Q('Le requin et le dauphin se ressemblent. Pourquoi ne sont-ils pas de la même famille proche ?', 'Le dauphin est un mammifère, le requin est un poisson : leurs caractères sont différents.', ['L’un est plus gros.', 'Ils ne vivent pas dans le même océan.', 'Le requin est méchant.'], 'Se ressembler ne suffit pas : le requin a des branchies et n’allaite pas.')
  ] } }
];

/* Expériences du labo : on prédit, on observe, on conclut. v = index de la bonne prédiction */
const LABO = {
  flotte: [['un cube de sapin', 50], ['un bouchon de liège', 24], ['un glaçon', 92], ['une bougie en cire', 90], ['un cube d’aluminium', 270], ['un galet de granit', 270], ['une bille de verre', 250], ['un cube de fer', 790], ['un morceau d’ébène, un bois très dense', 110]],
  circuit: [['une clé en acier', 1], ['une feuille d’aluminium', 1], ['une mine de crayon en graphite', 1], ['une pièce en cuivre', 1], ['une gomme', 0], ['une règle en plastique', 0], ['un bâton en bois sec', 0], ['un morceau de verre', 0]],
  aimant: [['un clou en fer', 1], ['un trombone en acier', 1], ['une canette en aluminium', 0], ['un fil de cuivre', 0], ['une bague en or', 0], ['un bouchon en plastique', 0]],
  couches: [['de l’huile', 92, '#ffd21f'], ['du sirop de grenadine, versé tout doucement', 130, '#e0233f'], ['du miel', 140, '#d98a1c']]
};
function enigmeLabo(d, type, h) {
  const P = (bon, ...faux) => { const c = h.melange([bon, ...faux]); return { pq: c, pr: c.indexOf(bon) }; };
  if (type === 'flotte') {
    const L = LABO.flotte.filter(x => d > 1 ? true : x[1] < 60 || x[1] > 200), [n, m] = h.parmi(L), k = d > 2 ? h.parmi([2, 3, 5]) : 1, f = m < 100;
    return { type, s: 'sciences.densite', d, n, t: n + k, q: `Voici <b>${n}</b>. ${k * 100} cm³ de ce matériau pèsent <b>${m * k} g</b>.`, note: `${k * 100} cm³ d’eau pèsent ${k * 100} g.`, o: ['Ça flotte', 'Ça coule'], v: f ? 0 : 1,
      ...P(f ? 'À volume égal, il est plus léger que l’eau.' : 'À volume égal, il est plus lourd que l’eau.', f ? 'Il est petit, et les petits objets flottent.' : 'Il est petit, et les petits objets coulent.', f ? 'À volume égal, il est plus lourd que l’eau.' : 'À volume égal, il est plus léger que l’eau.'), exp: `${m * k} g pour ${k * 100} cm³, contre ${k * 100} g pour l’eau. ${f ? 'Il est moins dense que l’eau, donc il flotte.' : 'Il est plus dense que l’eau, donc il coule.'}` };
  }
  if (type === 'couches') {
    const [n, m, c] = h.parmi(LABO.couches), f = m < 100;
    return { type, s: 'sciences.densite', d, n, c, t: n, q: `Dans un verre d’eau, on ajoute <b>${n}</b>. 100 mL pèsent <b>${m} g</b>.`, note: '100 mL d’eau pèsent 100 g.', o: ['Au-dessus de l’eau', 'Au fond du verre'], v: f ? 0 : 1, ...P(f ? 'Il est moins dense que l’eau.' : 'Il est plus dense que l’eau.', f ? 'Il est plus dense que l’eau.' : 'Il est moins dense que l’eau.', 'Le dernier liquide versé reste toujours en haut.'), exp: `${m} g contre 100 g pour le même volume d’eau. Le liquide ${f ? 'le moins dense va au-dessus' : 'le plus dense va au fond'}.` };
  }
  if (type === 'circuit') {
    const [n, c] = h.parmi(LABO.circuit);
    return { type, s: 'sciences.matiere', d, n, t: n, q: `On ferme le circuit avec <b>${n}</b>.`, note: 'La pile et la lampe fonctionnent.', o: ['La lampe s’allume', 'La lampe reste éteinte'], v: c ? 0 : 1, ...P(c ? 'Ce matériau laisse passer le courant : il est conducteur.' : 'Ce matériau ne laisse pas passer le courant : il est isolant.', c ? 'Tous les objets durs laissent passer le courant.' : 'L’objet est trop léger pour le courant.', 'Ce matériau fabrique lui-même du courant.'), exp: c ? (/graphite/.test(n) ? 'Surprise : le graphite n’est pas un métal, mais il conduit le courant.' : 'Les métaux conduisent le courant.') : 'Plastique, verre, caoutchouc et bois sec sont des isolants.' };
  }
  if (type === 'aimant') {
    const [n, c] = h.parmi(LABO.aimant), met = /aluminium|cuivre|or$/.test(n);
    return { type, s: 'sciences.matiere', d, n, t: n, q: `On approche un aimant de <b>${n}</b>.`, note: 'L’aimant est puissant.', o: ['L’objet est attiré', 'Rien ne bouge'], v: c ? 0 : 1, ...P(c ? 'Il contient du fer.' : met ? 'C’est un métal, mais il ne contient pas de fer.' : 'Ce n’est pas un métal.', 'Un aimant attire tous les métaux.', 'Un aimant attire tout ce qui est petit.'), exp: c ? 'L’acier est fabriqué surtout avec du fer : l’aimant l’attire.' : met ? 'L’aluminium, le cuivre et l’or sont des métaux, mais un aimant ne les attire pas.' : 'Le plastique n’est pas attiré par un aimant.' };
  }
  const v = d > 1 ? h.parmi([100, 200, 300]) : 100, max = 36 * v / 100, tout = h.n(0, 1) === 1, m = tout ? Math.round(max * h.parmi([.3, .5, .7])) : Math.round(max * h.parmi([1.4, 1.7, 2]));
  return { type: 'sel', s: 'sciences.melanges', d, n: 'du sel', tout, t: 'sel' + v + m, q: `On verse <b>${m} g</b> de sel dans <b>${v} mL</b> d’eau à 20 °C, et on remue longtemps.`, note: '100 mL d’eau peuvent dissoudre 36 g de sel au maximum.', o: ['Tout se dissout', 'Il reste du sel au fond'], v: tout ? 0 : 1,
    ...P(tout ? 'Il y a moins de sel que le maximum possible.' : 'L’eau est saturée : elle ne peut pas en dissoudre plus.', tout ? 'L’eau dissout toujours tout le sel, sans limite.' : 'Le sel n’est pas soluble dans l’eau.', 'Le sel a été détruit par l’eau.'), exp: `${v === 100 ? 'Le maximum est 36 g' : `${v} mL, c’est ${v / 100} fois 100 mL. Le maximum est ${v / 100} × 36 = ${max} g`}. On a versé ${m} g, donc ${tout ? 'tout se dissout. Le sel est toujours là, mais on ne le voit plus.' : `environ ${m - max} g restent au fond.`}` };
}

/* Repères d'histoire : le métier d'historien, les siècles, lire un document */
HISTOIRE_6E.unshift({ id: 'reperes', titre: 'Le métier d’historien', indice: 'Pour trouver le siècle, prends le nombre de centaines et ajoute 1 : 1515, c’est 15 + 1, donc le 16e siècle.',
  lecon: [
    ['Comment sait-on ?', 'L’historien cherche des <b>sources</b> : textes, objets, bâtiments, images. Pour la <b>Préhistoire</b>, il n’y a pas de textes. On étudie des <b>vestiges</b> trouvés dans le sol.', ''],
    ['Le début et la fin', 'La Préhistoire commence avec les premiers humains. Elle se termine quand apparaît l’<b>écriture</b>, vers 3300 avant J.-C. Alors commence l’<b>Histoire</b>.', D.temps([['Paléolithique', 'nomades, pierre taillée'], ['Néolithique', 'agriculture, villages'], ['Histoire', 'écriture, vers −3300', 1]])],
    ['Compter les siècles', 'Un siècle dure 100 ans. Le 1er siècle va de l’an 1 à l’an 100. L’année 1789 est donc au <b>18e siècle</b>. Avant J.-C., on compte à l’envers. In English : century, source, BC and AD.', '']
  ],
  autre: ['Pense à ton âge', 'Un bébé de 6 mois est dans sa 1re année, alors qu’il a 0 an. Pour les siècles, c’est pareil : en l’an 50, zéro siècle complet est passé, mais on est dans le 1er siècle. Voilà pourquoi on ajoute 1.', ''],
  q: { 1: [
    Q('Combien d’années y a-t-il dans un siècle ?', '100 ans', ['10 ans', '1\u202f000 ans', '50 ans'], 'Un siècle : 100 ans. Un millénaire : 1\u202f000 ans.'),
    Q('Quelle invention marque la fin de la Préhistoire ?', 'l’écriture', ['le feu', 'la roue', 'l’agriculture'], 'Avec l’écriture, on a des textes : c’est le début de l’Histoire.'),
    Q('Quel est l’ordre correct ?', 'Paléolithique, Néolithique, écriture', ['Néolithique, Paléolithique, écriture', 'écriture, Paléolithique, Néolithique', 'Paléolithique, écriture, Néolithique'], 'D’abord la pierre taillée et les nomades, puis l’agriculture, puis l’écriture.')
  ], 2: [
    h => { const a = h.n(11, 19) * 100 + h.n(2, 98), s = Math.floor(a / 100) + 1; return num(`Dans quel siècle se trouve l’année <b>${a}</b> ? Écris seulement le nombre.`, s, `${Math.floor(a / 100)} centaines, plus 1 : c’est le ${s}e siècle.`); },
    h => { const a = h.n(3, 30) * 100, b = h.n(3, 30) * 100 + 50; return qcm(h, 'Quelle date est la plus <b>ancienne</b> ?', `${Math.max(a, b)} avant J.-C.`, [`${Math.min(a, b)} avant J.-C.`, 'l’an 100', 'l’an 1000'], 'Avant J.-C., on compte à l’envers : le plus grand nombre est le plus ancien.'); },
    Q('« En fouillant un champ, l’équipe a trouvé une faucille en pierre, des grains de blé brûlés et un vase. » D’après ce document, que faisaient ces habitants ?', 'Ils cultivaient des céréales.', ['Ils écrivaient des livres.', 'Ils élevaient des dauphins.', 'Ils vivaient seulement de la chasse.'], 'La faucille coupe les céréales, et le blé est cultivé. La réponse est dans le document.'),
    Q('Laquelle de ces sources est un texte ?', 'une tablette d’argile gravée de signes', ['un os de mammouth', 'un vase cassé', 'une empreinte de pied'], 'Les signes gravés sont une écriture. Les autres sont des vestiges sans texte.')
  ], 3: [
    h => { const s = h.n(12, 20); return num(`Quelle est la <b>première année</b> du ${s}e siècle ?`, (s - 1) * 100 + 1, `${s - 1} siècles complets, c’est ${(s - 1) * 100} ans. Le siècle suivant commence en ${(s - 1) * 100 + 1}.`); },
    h => { const a = h.n(2, 9) * 100, b = h.n(2, 15) * 100; return num(`Environ combien d’années séparent <b>${a} avant J.-C.</b> et l’an <b>${b}</b> ?`, a + b, `On additionne les deux distances jusqu’au point de départ : ${a} + ${b} = ${fr(a + b)} ans.`); },
    Q('« Le roi m’a donné deux champs parce qu’il me trouve courageux », écrit un soldat sur une stèle. Pourquoi l’historien reste-t-il prudent ?', 'Le soldat parle de lui-même, il peut exagérer.', ['Les stèles sont toujours fausses.', 'Un soldat ne peut pas avoir de champ.', 'La pierre ne se conserve pas.'], 'On se demande toujours qui écrit, pour qui, et pourquoi. Puis on compare avec d’autres sources.'),
    Q('On trouve dans une grotte des outils sous une couche de cendres, elle-même sous une couche de terre récente. Que peut-on penser ?', 'Les outils sont plus anciens que les cendres.', ['Les outils sont plus récents que les cendres.', 'Tout a le même âge.', 'La terre récente est la plus ancienne.'], 'En général, plus une couche est profonde, plus elle est ancienne.')
  ] } });

/* Exercices ajoutés à la fin des listes : périmètres, conjugaison, échelle d'une carte */
ajoute(MATHS, 'aires', 1, h => { const c = h.n(3, 15); return num(`Un carré a des côtés de <b>${c} cm</b>. Quel est son périmètre, en cm ?`, 4 * c, `Un carré a 4 côtés égaux. On fait le tour : 4 × ${c} = ${4 * c} cm.`, { vis: D.rect(c, c) }); },
  h => { const l = [h.n(3, 9), h.n(3, 9), h.n(3, 9), h.n(10, 15), h.n(3, 9)]; return num(`Un jardin a 5 côtés : ${l.join(' m, ')} m. Quelle longueur de clôture faut-il pour en faire le tour, en m ?`, l.reduce((a, b) => a + b), `Le périmètre, c’est la somme de tous les côtés : ${l.join(' + ')} = ${l.reduce((a, b) => a + b)} m.`); });
ajoute(MATHS, 'aires', 2, h => { const L = h.n(21, 69) / 10, l = h.n(11, 20) / 10; return num(`Une chambre mesure <b>${fr(L)} m</b> sur <b>${fr(l)} m</b>. Quel est son périmètre, en m ?`, 2 * (L + l), `${fr(L)} + ${fr(l)} = ${fr(L + l)}. On double : 2 × ${fr(L + l)} = ${fr(2 * (L + l))} m.`, { vis: D.rect(L, l, 'm') }); },
  h => { const a = h.n(4, 9), b = h.n(2, 3), c = h.n(5, 8), d = h.n(2, 3), L = a + b, H = c + d; return num(`Dans un rectangle de ${L} cm sur ${H} cm, on découpe un petit rectangle de ${b} cm sur ${d} cm dans un <b>coin</b>. Quel est le périmètre de la nouvelle figure, en cm ?`, 2 * (L + H), `Dessine-la : les deux nouveaux côtés remplacent exactement ceux qu’on a enlevés. Le tour reste 2 × (${L} + ${H}) = ${2 * (L + H)} cm.`); });
ajoute(FRANCAIS, 'recit', 1, h => qConj(h, ['être', 'avoir'], 'ps', [2, 5], 'Être : il fut, ils furent. Avoir : il eut, ils eurent.'));
ajoute(FRANCAIS, 'recit', 2, h => qConj(h, ['chanter', 'finir', 'manger', 'lancer'], 'ps', [2, 5], '1er groupe : a, èrent. 2e groupe : it, irent.'), h => qConj(h, ['venir', 'prendre', 'voir', 'faire'], 'ps', [2, 5], 'En « in » : il vint. En « i » : il prit, il vit, il fit.'));
ajoute(FRANCAIS, 'imparfait', 1, h => qConj(h, ['être', 'avoir', 'aller', 'faire'], 'fu', undefined, 'Radicaux à retenir : ser, aur, ir, fer. Puis ai, as, a, ons, ez, ont.'));
ajoute(FRANCAIS, 'complements', 2, Q('Dans « la porte de la cave grince », quel est le complément du nom « porte » ?', 'de la cave', ['la porte', 'grince', 'la porte de la'], 'Le complément du nom précise le nom. Il commence souvent par de, à, en ou pour : quelle porte ? celle de la cave.'),
  Q('Quel groupe contient un complément du nom ?', 'une tarte aux pommes', ['une belle tarte', 'manger une tarte', 'très bonne'], '« Aux pommes » précise le nom « tarte ». « Belle » est un adjectif.'));
ajoute(GEO_6E, 'monde', 2, h => { const k = h.parmi([10, 50, 100, 200]), n = h.n(3, 9); return num(`Sur une carte, <b>1 cm</b> représente <b>${k} km</b>. Deux villes sont à ${n} cm l’une de l’autre. Quelle est la distance réelle, en km ?`, k * n, `Chaque centimètre vaut ${k} km : ${n} × ${k} = ${fr(k * n)} km.`); },
  Q('À quoi sert la légende d’une carte ?', 'à expliquer les couleurs et les symboles', ['à donner le nom de l’auteur', 'à raconter une histoire', 'à indiquer le nord'], 'On lit d’abord le titre, puis la légende. L’orientation indique le nord.'));

/* Calcul posé : les virgules s'alignent, on complète par des zéros */
const POSE = (a, b, o) => { const k = Math.max(...[a, b].map(x => (String(x).split('.')[1] || '').length)), t = [a, b].map(x => x.toFixed(k).replace('.', ',')), w = Math.max(...t.map(x => x.length)); return `<pre class="pose" aria-label="${fr(a)} ${o} ${fr(b)}, posé en colonnes">  ${t[0].padStart(w)}\n${o} ${t[1].padStart(w)}\n${'─'.repeat(w + 2)}</pre>`; };
ajoute(MATHS, 'calcul', 1, h => { const a = h.n(1201, 6999), b = h.n(1201, 2999), r = a + b; return num('Pose et calcule cette addition.', r, `On commence par les unités, sans oublier les retenues : ${fr(a)} + ${fr(b)} = ${fr(r)}.`, { vis: POSE(a, b, '+') }); },
  h => { const a = h.n(5001, 9999), b = h.n(1201, 4899), r = a - b; return num('Pose et calcule cette soustraction.', r, `${fr(a)} − ${fr(b)} = ${fr(r)}. Pour vérifier : ${fr(r)} + ${fr(b)} = ${fr(a)}.`, { vis: POSE(a, b, '−') }); });
ajoute(MATHS, 'calcul', 2, h => { const a = h.n(201, 999) / 10, b = h.n(201, 1999) / 100, r = propre(a + b); return num('Pose et calcule cette addition.', r, `On aligne les virgules, puis on ajoute des zéros si besoin : ${fr(a)} + ${fr(b)} = ${fr(r)}.`, { vis: POSE(a, b, '+') }); },
  h => { const a = h.n(301, 999) / 10, b = h.n(201, 2899) / 100, r = propre(a - b); return num('Pose et calcule cette soustraction.', r, `On aligne les virgules et on complète avec des zéros : ${fr(a)} − ${fr(b)} = ${fr(r)}. Pour vérifier, fais l’addition : ${fr(r)} + ${fr(b)} = ${fr(a)}.`, { vis: POSE(a, b, '−') }); },
  h => { const a = h.n(12, 98) / 10, b = h.n(3, 9), r = propre(a * b); return num(`Pose et calcule : <b>${fr(a)} × ${b}</b>`, r, `On calcule ${fr(a * 10)} × ${b} = ${fr(propre(a * 10 * b))}, puis on divise par 10 : ${fr(r)}.`); });
ajoute(MATHS, 'calcul', 3, h => { const a = h.n(23, 89), b = h.n(12, 49), r = propre(a * b / 10); return num(`Pose et calcule : <b>${fr(a / 10)} × ${b}</b>`, r, `${a} × ${b} = ${fr(a * b)}. Il y a 1 chiffre après la virgule, donc ${fr(r)}.`); });
/* Vocabulaire du conte et étapes du récit */
ajoute(FRANCAIS, 'mots', 1, Q('Dans un conte, comment appelle-t-on le personnage principal ?', 'le héros ou l’héroïne', ['le narrateur', 'l’auteur', 'le décor'], 'Le héros vit l’aventure. Le narrateur la raconte. L’auteur a écrit le livre.'),
  Q('« Il était une fois » est une formule…', 'd’ouverture : elle commence le conte', ['de fermeture : elle termine le conte', 'de politesse', 'magique qui jette un sort'], 'Elle place l’histoire dans un passé lointain et imprécis.'));
ajoute(FRANCAIS, 'mots', 2, Q('Dans un conte, qui est l’adjuvant ?', 'le personnage ou l’objet qui aide le héros', ['l’ennemi du héros', 'le roi', 'celui qui raconte'], 'L’adjuvant aide. L’opposant gêne. Exemple : la fée aide Cendrillon.'),
  Q('« Un jour, un ogre enleva la princesse. » Quelle étape du récit est-ce ?', 'l’élément déclencheur', ['la situation initiale', 'la situation finale', 'la morale'], '« Un jour » : quelque chose vient casser le calme du début.'),
  Q('Que veut dire « merveilleux » quand on parle d’un conte ?', 'où la magie existe et semble normale', ['très bien écrit', 'qui fait peur', 'qui est arrivé pour de vrai'], 'Dans le monde merveilleux, personne ne s’étonne de voir parler un loup.'),
  Q('Que veut dire « ruse » ?', 'une astuce pour tromper', ['une grande colère', 'une force énorme', 'une épée'], 'Le Petit Poucet gagne par la ruse : il trompe l’ogre.'));
ajoute(FRANCAIS, 'mots', 3, Q('Range les étapes du récit dans l’ordre.', 'situation initiale, élément déclencheur, péripéties, dénouement, situation finale', ['élément déclencheur, situation initiale, péripéties, situation finale, dénouement', 'péripéties, situation initiale, dénouement, élément déclencheur, situation finale', 'situation finale, péripéties, dénouement, élément déclencheur, situation initiale'], 'Le calme, un problème, des aventures, une solution, un nouveau calme.'),
  Q('« Le vieillard lui <b>confia</b> un anneau. » Que veut dire « confia » ici ?', 'lui donna en lui faisant confiance', ['lui vola', 'lui vendit très cher', 'lui cacha'], 'Dans « confier », on entend « confiance ».'));

Object.assign(BD, {
  'histoire.reperes': ['1789, c’est le 17e siècle, puisque ça commence par 17 !', 'Et un bébé de 6 mois, il est dans quelle année de sa vie ?'],
  'sciences.matiere': ['Un aimant attire tous les métaux. J’en suis sûr !', 'Parfait. Attrape donc cette canette avec.'], 'sciences.densite': ['Ça coule parce que c’est lourd. Facile !', 'Un tronc de 200 kg flotte. On en reparle ?'],
  'sciences.melanges': ['Le sucre a disparu dans l’eau. De la magie !', 'Goûte, pour voir.'], 'sciences.energie': ['Mon téléphone chauffe, il fabrique de l’énergie !', 'Il en transforme. Ce n’est pas pareil.'],
  'sciences.signal': ['L’interrupteur est ouvert, donc le courant passe. Comme une porte !', 'C’est exactement l’inverse. Regarde la boucle.'], 'sciences.aliments': ['Le congélateur tue les microbes, on est tranquilles.', 'Il les endort. Quand ça décongèle, ils se réveillent.'],
  'sciences.vivant': ['La chauve-souris vole : c’est un oiseau.', 'Un oiseau avec des poils ? Regarde de plus près.']
});
Object.assign(PLUS, {
  'histoire.reperes': ['<b>Enquête ouverte.</b> Pas de témoin, pas de vidéo : juste des indices.', 'Le 21e siècle a commencé le 1er janvier 2001, pas en 2000. Beaucoup de gens ont fait la fête un an trop tôt.'],
  'sciences.matiere': ['<b>Le labo est ouvert.</b> Chaque matériau a un secret, et un test pour le découvrir.', 'Le diamant et le graphite de ton crayon sont faits du même élément, le carbone. L’un raye presque tout, l’autre laisse une trace sur le papier.'], 'sciences.densite': ['<b>Un bateau en acier flotte.</b> Une bille d’acier coule. Pourquoi ?', 'Le bateau est creux : il contient beaucoup d’air. Pour tout son volume, il pèse moins que la même place remplie d’eau.'],
  'sciences.melanges': ['<b>Peut-on sortir le sel de la mer ?</b> Oui, avec du soleil et de la patience.', 'La mer Morte contient environ dix fois plus de sel que l’océan. Son eau est si dense que l’on y flotte sans nager.'], 'sciences.energie': ['<b>Rien ne se crée, tout se transforme.</b> Même dans ton téléphone.', 'En une heure environ, le Soleil envoie sur la Terre à peu près autant d’énergie que l’humanité en consomme en un an.'],
  'sciences.signal': ['<b>Une boucle, sinon rien.</b> Le courant ne fait pas demi-tour.', 'Le code Morse envoie des lettres avec seulement deux signaux : un court et un long. SOS s’écrit · · · – – – · · ·'], 'sciences.aliments': ['<b>Des milliards d’ouvriers invisibles</b> travaillent dans ton yaourt.', 'Le miel se conserve très longtemps : il contient trop peu d’eau pour la plupart des microbes.'],
  'sciences.vivant': ['<b>8 pattes ou 6 pattes ?</b> Un détail change toute la famille.', 'Le champignon n’est ni une plante ni un animal. Et, sur l’arbre du vivant, il est plus proche de nous que d’une salade.']
});
PARCOURS[0].matieres.push({ id: 'sciences', nom: 'Sciences', skills: SCIENCES_6E });
/* Ordre de travail : ce qui sert de base aux autres notions d'abord */
Object.assign(MI_ANNEE, { maths: ['calcul', 'fractions', 'aires', 'decimaux', 'grands', 'priorites', 'division', 'durees'], francais: ['present', 'imparfait', 'passecompose', 'recit', 'sujet', 'complements', 'mots', 'lecture', 'nature', 'accords', 'homophones'], histoire: ['reperes', 'origines', 'neolithique', 'ecriture', 'grecs'], sciences: ['matiere', 'densite', 'melanges', 'energie', 'signal'] });
Object.assign(AVANT, { 'histoire.origines': 'histoire.reperes', 'sciences.densite': 'sciences.matiere', 'sciences.melanges': 'sciences.matiere', 'sciences.signal': 'sciences.energie' });
