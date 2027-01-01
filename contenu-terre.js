'use strict';
/* Suite du programme de sciences de 6e (BO du 22/06/2023) : mouvement, Terre et Soleil, pollinisation, parentés et fossiles, climat.
   Ne pas changer les id ni l'ordre des questions. */
const DT = {
  soleil(t) { // Terre à droite du Soleil ; t = 1 : côté nuit noté
    return svg(330, 190, `<circle cx="52" cy="95" r="38" fill="#ffc91f" stroke="#160d22" stroke-width="3"/><path d="M100 95H176M100 70H172M100 120H172" stroke="#d98e04" stroke-width="3" stroke-dasharray="8 6"/><circle cx="238" cy="95" r="54" fill="#4bb4e6" stroke="#160d22" stroke-width="3"/><path d="M238 41a54 54 0 0 1 0 108z" fill="#160d22"/><path d="M215 26L261 164" stroke="#e0233f" stroke-width="3"/>` + G.T(52, 156, 'Soleil') + (t ? G.T(206, 100, 'jour', 'class="fort"') + `<text x="250" y="100" fill="#fff" style="fill:#fff">nuit</text>` : ''), 'le Soleil éclaire une moitié de la Terre, dont l’axe est penché');
  },
  fleur() {
    return svg(330, 220, `<path d="M165 210V150" stroke="#138a5e" stroke-width="7"/><path d="M165 150C90 160 70 80 110 56 130 90 150 110 165 150M165 150C240 160 260 80 220 56 200 90 180 110 165 150" fill="#ff9ec4" stroke="#160d22" stroke-width="3"/><path d="M152 148c-8-26 2-36 8-44V66h10v38c6 8 16 18 8 44z" fill="#7bd88f" stroke="#160d22" stroke-width="3"/><path d="M140 140L126 84M190 140L204 84" stroke="#160d22" stroke-width="3"/><ellipse cx="125" cy="78" rx="8" ry="12" fill="#ffc91f" stroke="#160d22" stroke-width="3"/><ellipse cx="205" cy="78" rx="8" ry="12" fill="#ffc91f" stroke="#160d22" stroke-width="3"/>` + `<text x="6" y="40">étamine : pollen</text><path d="M70 46L116 72" class="fin"/><text x="216" y="30">pistil</text><path d="M214 30L172 66" class="fin"/>`, 'une fleur coupée : étamines et pistil');
  },
  arbre() {
    return svg(340, 200, `<path d="M20 180L170 20L320 180M215 68L110 180M267 124L215 180" class="trait"/>` + [[24, 'requin'], [110, 'lézard'], [215, 'chat'], [312, 'humain']].map(([x, n]) => G.T(x, 197, n)).join(''), 'un arbre de parenté');
  }
};
SCIENCES_6E.push(
{ id: 'mouvement', titre: 'Mouvement et vitesse', indice: 'Vitesse = distance ÷ durée. Demande-toi quelle distance est parcourue en une seule heure ou une seule seconde.',
  lecon: [
    ['Décrire un mouvement', 'La <b>trajectoire</b> est le chemin suivi. Elle peut être <b>rectiligne</b> (une ligne droite) ou <b>circulaire</b> (un cercle). On dit toujours par rapport à quoi ça bouge : assis dans un train, tu es immobile par rapport au siège, mais en mouvement par rapport au quai.', ''],
    ['Rapide ou lent ?', 'La <b>vitesse</b> dit quelle distance est parcourue pendant une durée donnée. À 12 km/h, on parcourt 12 km en une heure. <b>Vitesse = distance ÷ durée.</b>', D.tableau([['durée', '1 h', '2 h', '3 h'], ['distance', '12 km', '24 km', '36 km']])],
    ['Uniforme, accéléré, ralenti', 'Si la vitesse reste la même, le mouvement est <b>uniforme</b> : on parcourt des distances égales pendant des durées égales. Si elle augmente, il est <b>accéléré</b>. Si elle diminue, il est <b>ralenti</b>.', svg(330, 130, [30, 90, 150, 210, 270].map(x => `<circle cx="${x}" cy="30" r="8" class="plein"/>`).join('') + [30, 50, 90, 150, 230].map(x => `<circle cx="${x}" cy="90" r="8" class="plein"/>`).join('') + '<text x="20" y="60">uniforme : écarts égaux</text><text x="20" y="120">accéléré : écarts qui grandissent</text>', 'positions à intervalles réguliers')]
  ],
  autre: ['Pense à des photos', 'Un appareil prend une photo toutes les secondes. Si le skieur avance du même écart à chaque photo, il va à vitesse constante. Si les écarts grandissent, il accélère.', ''],
  q: { 1: [
    Q('Une grande roue tourne. Quelle est la trajectoire d’une cabine ?', 'circulaire', ['rectiligne', 'en zigzag', 'elle n’en a pas'], 'La cabine suit un cercle autour du centre de la roue.'),
    h => { const v = h.n(3, 9) * 10, t = h.n(2, 5); return num(`Une voiture roule à ${v} km/h sans changer de vitesse. Quelle distance parcourt-elle en ${t} heures, en kilomètres ?`, v * t, `${v} km chaque heure, pendant ${t} heures : ${v} × ${t} = ${v * t} km.`); },
    Q('Quel animal est le plus rapide ?', 'le guépard, environ 100 km/h', ['le lièvre, environ 60 km/h', 'le chat, environ 45 km/h', 'l’éléphant, environ 25 km/h'], 'On compare les vitesses dans la même unité : 100 est le plus grand.')
  ], 2: [
    h => { const v = h.n(4, 9), t = h.n(2, 6); return num(`Un coureur parcourt ${v * t} m en ${t} s. Quelle est sa vitesse, en mètres par seconde ?`, v, `Vitesse = distance ÷ durée = ${v * t} ÷ ${t} = ${v} m/s.`); },
    h => { const [s, r, e] = h.parmi([['Les écarts entre les photos restent égaux.', 'uniforme', 'Des distances égales pendant des durées égales : la vitesse ne change pas.'], ['Les écarts entre les photos grandissent.', 'accéléré', 'Il parcourt de plus en plus de distance chaque seconde : sa vitesse augmente.'], ['Les écarts entre les photos diminuent.', 'ralenti', 'Il parcourt de moins en moins de distance chaque seconde : sa vitesse diminue.']]); return qcm(h, `On photographie un skieur toutes les secondes. ${s} Son mouvement est…`, r, ['uniforme', 'accéléré', 'ralenti'], e); },
    Q('Tu es assis dans un train qui roule. Par rapport à quoi es-tu immobile ?', 'par rapport à ton siège', ['par rapport au quai', 'par rapport aux arbres', 'par rapport aux rails'], 'Le siège avance avec toi. Le quai, les arbres et les rails, eux, « défilent ».'),
    Q('Quelle unité mesure une vitesse ?', 'le km/h', ['le km', 'l’heure', 'le kg'], 'Une distance divisée par une durée : des kilomètres par heure.')
  ], 3: [
    h => { const v = h.n(5, 12) * 10, t = h.n(2, 6); return num(`Un train roule à ${v} km/h. Combien d’heures met-il pour parcourir ${v * t} km ?`, t, `On cherche combien de fois ${v} km dans ${v * t} km : ${v * t} ÷ ${v} = ${t} heures.`); },
    h => { const k = h.parmi([12, 16, 20, 24, 30, 36]), m = h.parmi([30, 15]); return num(`Un cycliste roule à ${k} km/h. Quelle distance parcourt-il en ${m} minutes, en kilomètres ?`, k * m / 60, `${m} minutes, c’est ${m === 30 ? 'la moitié' : 'le quart'} d’une heure. ${k} ÷ ${60 / m} = ${fr(k * m / 60)} km.`); },
    h => { const a = h.n(4, 7), b = a + h.n(1, 3), t = h.n(5, 10); return num(`Deux coureurs partent ensemble. L’un court à ${a} m/s, l’autre à ${b} m/s. Quelle distance les sépare après ${t} secondes, en mètres ?`, (b - a) * t, `Chaque seconde, l’écart grandit de ${b} − ${a} = ${b - a} m. Après ${t} s : ${b - a} × ${t} = ${(b - a) * t} m.`); },
    Q('Une voiture roule deux fois plus vite sur le même trajet. Que devient la durée ?', 'Elle est divisée par 2.', ['Elle est multipliée par 2.', 'Elle ne change pas.', 'Elle est divisée par 4.'], 'Plus on va vite, moins le trajet dure : deux fois plus vite, deux fois moins longtemps.')
  ] } },

{ id: 'terre', titre: 'La Terre, le Soleil et les saisons', indice: 'La Terre fait deux choses : elle tourne sur elle-même (jour et nuit) et autour du Soleil (année, saisons).',
  lecon: [
    ['Le jour et la nuit', 'La Terre <b>tourne sur elle-même</b> en 24 heures environ. Le Soleil éclaire toujours une seule moitié : d’un côté il fait jour, de l’autre il fait nuit. C’est la Terre qui tourne, pas le Soleil qui se déplace.', DT.soleil(1)],
    ['L’année', 'La Terre tourne aussi <b>autour du Soleil</b>, en 365 jours et un quart environ. C’est une année. Le quart de jour en trop explique les années <b>bissextiles</b> : un jour de plus tous les 4 ans.', D.temps([['sur elle-même', '24 heures : un jour'], ['autour du Soleil', '365 jours ¼ : une année', 1]])],
    ['Les saisons', 'L’axe de la Terre est <b>penché</b>. En juin, l’hémisphère nord penche vers le Soleil : les rayons arrivent plus droit, les journées sont longues, c’est l’été. Au même moment, c’est l’hiver dans l’hémisphère sud. Ce n’est <b>pas</b> une question de distance au Soleil.', DT.soleil()]
  ],
  autre: ['Fais l’expérience', 'Éclaire une orange avec une lampe. Fais-la tourner sur elle-même : chaque point passe de la lumière à l’ombre. Penche-la : le haut reçoit plus de lumière d’un côté du trajet, moins de l’autre. Tu viens de fabriquer le jour et les saisons.', ''],
  q: { 1: [
    Q('Pourquoi y a-t-il le jour et la nuit ?', 'parce que la Terre tourne sur elle-même', ['parce que le Soleil tourne autour de la Terre', 'parce que la Lune cache le Soleil', 'parce que le Soleil s’éteint'], 'En 24 heures, chaque endroit passe de la moitié éclairée à la moitié sombre.'),
    Q('Combien de temps met la Terre pour faire le tour du Soleil ?', 'environ 365 jours', ['24 heures', 'environ 30 jours', '7 jours'], 'C’est une année.'),
    Q('Le Soleil est…', 'une étoile', ['une planète', 'un satellite', 'une comète'], 'Il produit sa propre lumière. Les planètes, elles, sont éclairées par lui.')
  ], 2: [
    Q('Quelle est la cause des saisons ?', 'l’axe penché de la Terre', ['la distance entre la Terre et le Soleil', 'les phases de la Lune', 'les nuages'], 'La Terre est même un peu plus proche du Soleil en janvier, en plein hiver de l’hémisphère nord !'),
    Q('C’est l’été en France. Quelle saison est-ce en Australie ?', 'l’hiver', ['l’été', 'le printemps', 'l’automne'], 'L’Australie est dans l’hémisphère sud : les saisons y sont inversées.'),
    Q('Pourquoi y a-t-il des années bissextiles ?', 'parce que la Terre met 365 jours et un quart pour faire son tour', ['parce que la Lune ralentit', 'parce que février est trop court', 'parce que les jours raccourcissent'], 'Quatre quarts de jour font un jour : on ajoute le 29 février.'),
    Q('Quelle planète est la plus proche du Soleil ?', 'Mercure', ['la Terre', 'Mars', 'Neptune'], 'Dans l’ordre : Mercure, Vénus, Terre, Mars, Jupiter, Saturne, Uranus, Neptune.')
  ], 3: [
    Q('Il est midi à Paris. Pourquoi fait-il nuit au même moment en Nouvelle-Zélande ?', 'Elle est de l’autre côté de la Terre, dans l’ombre.', ['Elle est plus loin du Soleil de 1\u202f000 km.', 'C’est l’hiver.', 'La Lune lui fait de l’ombre.'], 'Le Soleil n’éclaire qu’une moitié de la Terre à la fois.'),
    Q('En été, pourquoi fait-il plus chaud qu’en hiver ?', 'Les rayons arrivent plus droit et les journées sont plus longues.', ['La Terre est plus près du Soleil.', 'Le Soleil brûle plus fort.', 'La Terre tourne plus vite.'], 'Des rayons plus droits chauffent mieux une même surface, et pendant plus longtemps.'),
    h => { const t = h.parmi([2, 4, 6]); return num(`La Terre tourne de 360° en 24 heures. De combien de degrés tourne-t-elle en ${t} heures ?`, 15 * t, `360 ÷ 24 = 15° par heure. 15 × ${t} = ${15 * t}°.`); },
    Q('Le 21 juin, où le Soleil ne se couche-t-il pas ?', 'au nord du cercle polaire arctique', ['à l’équateur', 'à Paris', 'au pôle Sud'], 'Le pôle Nord est penché vers le Soleil : il y fait jour 24 heures sur 24. Au pôle Sud, c’est la nuit.')
  ] } },

{ id: 'fleurs', titre: 'De la fleur au fruit', indice: 'Pollen → pistil → fruit et graines. Cherche qui transporte le pollen.',
  lecon: [
    ['Dans une fleur', 'Les <b>étamines</b> fabriquent le <b>pollen</b>. Le <b>pistil</b> contient des <b>ovules</b>. Pour faire une graine, le pollen doit arriver sur un pistil.', DT.fleur()],
    ['La pollinisation', 'Le transport du pollen s’appelle la <b>pollinisation</b>. Il est fait par des animaux, comme les abeilles, les papillons ou certaines chauves-souris, ou par le <b>vent</b>. L’insecte vient chercher du nectar et repart couvert de pollen.', ''],
    ['Fleur, puis fruit', 'Après la fécondation, le pistil devient un <b>fruit</b> et les ovules deviennent des <b>graines</b>. Une graine donne une nouvelle plante. Sans pollinisateurs, beaucoup de nos fruits disparaîtraient.', D.temps([['fleur', 'pollen et pistil'], ['pollinisation', 'le pollen voyage'], ['fruit', 'avec ses graines', 1]])]
  ],
  autre: ['Ouvre une pomme', 'Au bout de la pomme, à l’opposé de la queue, il y a de petits restes secs : c’est ce qui reste de la fleur. Et au centre, les pépins sont les graines. Une pomme, c’est une ancienne fleur.', ''],
  q: { 1: [
    Q('Quel insecte transporte souvent le pollen ?', 'l’abeille', ['la fourmi', 'le moustique', 'le pou'], 'Elle se couvre de pollen en cherchant du nectar.'),
    Q('Que trouve-t-on dans un fruit ?', 'des graines', ['des racines', 'des étamines', 'des feuilles'], 'Les pépins sont des graines. Un noyau en contient une.'),
    Q('De quelle partie de la plante vient la cerise ?', 'de la fleur', ['de la racine', 'de la feuille', 'de l’écorce'], 'Le pistil de la fleur de cerisier se transforme en cerise.')
  ], 2: [
    Q('Où est fabriqué le pollen ?', 'dans les étamines', ['dans le pistil', 'dans les pétales', 'dans les racines'], 'Regarde la poudre jaune au bout des étamines.', ),
    Q('Qu’est-ce que la pollinisation ?', 'le transport du pollen jusqu’au pistil', ['la fabrication du miel', 'la chute des feuilles', 'la pousse des racines'], 'C’est l’étape indispensable avant le fruit et la graine.'),
    Q('Que devient le pistil après la fécondation ?', 'un fruit', ['une feuille', 'une étamine', 'un pétale'], 'Et les ovules qu’il contient deviennent des graines.'),
    Q('Le maïs a des fleurs sans couleur et sans nectar. Comment son pollen voyage-t-il ?', 'par le vent', ['par les abeilles', 'par les poissons', 'par les racines'], 'Pas de couleur, pas de nectar : rien n’attire les insectes. Le vent suffit.')
  ], 3: [
    Q('On met un filet très fin sur la moitié des fleurs d’un pommier. Ces fleurs ne donnent pas de pommes. Que montre l’expérience ?', 'Les pommiers ont besoin des insectes.', ['Le filet empêche la pluie de tomber.', 'Les pommes ont besoin de froid.', 'Les pommiers se passent des insectes.'], 'La seule différence importante : les insectes ne peuvent plus passer.'),
    Q('Pourquoi garde-t-on une moitié du pommier <b>sans</b> filet ?', 'pour comparer', ['pour économiser le filet', 'pour nourrir les oiseaux', 'pour aller plus vite'], 'C’est le témoin. Sans lui, on ne saurait pas si l’arbre aurait donné des pommes.'),
    Q('Un agriculteur plante des haies et des fleurs autour de son verger. Pourquoi ?', 'pour attirer des pollinisateurs', ['pour faire de l’ombre aux pommes', 'pour garder la neige', 'pour éviter les graines'], 'Plus de nourriture et d’abris pour les insectes : plus de fleurs pollinisées, donc plus de fruits.')
  ] } },

{ id: 'evolution', titre: 'Fossiles et parentés', indice: 'Plus deux espèces partagent de caractères, plus leur parenté est proche. Les fossiles montrent les espèces disparues.',
  lecon: [
    ['Des traces dans la roche', 'Un <b>fossile</b> est la trace ou le reste d’un être vivant conservé dans la roche. Les fossiles montrent que les espèces du passé étaient différentes : la <b>biodiversité</b> change au cours du temps.', D.temps([['3,5 milliards d’années', 'premières traces de vie'], ['66 millions d’années', 'fin des grands dinosaures'], ['300\u202f000 ans', 'Homo sapiens', 1]])],
    ['Des crises', 'Il y a <b>66 millions d’années</b>, un énorme astéroïde a percuté la Terre, et de grands volcans étaient en activité. Beaucoup d’espèces ont disparu, dont les grands dinosaures. D’autres ont survécu : les oiseaux sont les descendants de petits dinosaures.', ''],
    ['Un arbre de famille', 'Deux espèces qui ont un <b>ancêtre commun</b> récent sont proches parentes. Le chat et l’humain ont tous les deux des poils : ils sont plus proches l’un de l’autre que du lézard. On dit cousins, jamais « descendants l’un de l’autre ».', DT.arbre()]
  ],
  autre: ['Pense à tes cousins', 'Ton cousin et toi, vous avez les mêmes grands-parents. Tu ne descends pas de ton cousin ! Pareil pour l’humain et le chimpanzé : ils ont un ancêtre commun, et aucun ne descend de l’autre.', ''],
  q: { 1: [
    Q('Qu’est-ce qu’un fossile ?', 'la trace ou le reste d’un être vivant conservé dans la roche', ['une pierre précieuse', 'un animal très vieux mais vivant', 'un outil préhistorique'], 'Coquilles, os, empreintes de pas ou de feuilles.'),
    Q('Quel animal actuel descend de petits dinosaures ?', 'la poule', ['le lézard', 'le crocodile', 'la grenouille'], 'Les oiseaux descendent de dinosaures à plumes. Le lézard et le crocodile sont des parents plus éloignés.'),
    Q('Les humains ont-ils vécu en même temps que le tyrannosaure ?', 'Non, des millions d’années les séparent.', ['Oui, ils le chassaient.', 'Oui, mais en Afrique seulement.', 'On ne peut pas le savoir.'], 'Le tyrannosaure a disparu il y a 66 millions d’années, Homo sapiens a 300\u202f000 ans.')
  ], 2: [
    Q('Que s’est-il passé il y a environ 66 millions d’années ?', 'une grande crise a fait disparaître de nombreuses espèces', ['l’apparition de l’humain', 'la naissance du Soleil', 'l’invention du feu'], 'Un astéroïde géant est l’une des grandes causes retenues par les scientifiques.'),
    Q('D’après l’arbre, quel animal est le plus proche parent de l’humain ?', 'le chat', ['le lézard', 'le requin', 'ils sont tous à égalité'], 'L’humain et le chat partagent l’ancêtre commun le plus récent.', ),
    Q('L’humain et le chimpanzé…', 'ont un ancêtre commun', ['descendent l’un de l’autre', 'n’ont aucun lien', 'sont la même espèce'], 'Comme deux cousins : leur ancêtre commun a vécu il y a des millions d’années.'),
    Q('On trouve des coquillages fossiles au sommet d’une montagne. Que peut-on penser ?', 'Il y avait autrefois la mer à cet endroit.', ['Des oiseaux les ont tous apportés.', 'Ce sont des coquillages de montagne.', 'La mer montait jusque-là le mois dernier.'], 'Les roches se sont formées au fond de la mer, puis elles ont été soulevées très lentement.')
  ], 3: [
    Q('Dans une même falaise, quelle couche contient en général les fossiles les plus anciens ?', 'la couche du bas', ['la couche du haut', 'la couche du milieu', 'la plus claire'], 'Les couches se déposent l’une sur l’autre : la plus profonde est arrivée en premier.'),
    Q('Archéoptéryx avait des plumes, des dents et une longue queue osseuse. Pourquoi est-il important ?', 'Il montre le lien entre dinosaures et oiseaux.', ['C’est le premier mammifère.', 'C’est l’ancêtre des poissons.', 'Il vit encore en Australie.'], 'Plumes comme un oiseau, dents et queue comme un dinosaure.'),
    Q('Requin, lézard, chat : lequel partage le plus de caractères avec le lion ?', 'le chat', ['le lézard', 'le requin', 'aucun'], 'Poils, lait, griffes qui rentrent : ce sont deux félins, très proches parents.')
  ] } },

{ id: 'climat', titre: 'Météo, climat et effet de serre', indice: 'La météo, c’est aujourd’hui ou demain. Le climat, c’est l’habitude sur des dizaines d’années.',
  lecon: [
    ['Météo ou climat ?', 'La <b>météo</b> dit le temps qu’il fait à un endroit, un jour donné. Le <b>climat</b>, c’est la moyenne du temps sur environ <b>30 ans</b>. Une semaine froide ne dit donc rien sur le climat.', D.temps([['météo', 'demain, il pleut à Lille'], ['climat', 'il pleut souvent à Lille en automne', 1]])],
    ['L’effet de serre', 'L’atmosphère contient des gaz, comme la vapeur d’eau et le <b>dioxyde de carbone</b> (CO₂), qui retiennent une partie de la chaleur. C’est l’<b>effet de serre</b>. Il est naturel et utile : sans lui, il ferait en moyenne −18 °C sur Terre, au lieu de 15 °C.', ''],
    ['Un réchauffement', 'En brûlant du charbon, du pétrole et du gaz, les humains ajoutent beaucoup de CO₂. L’effet de serre augmente et la Terre <b>se réchauffe</b>. Conséquences : canicules, glaciers qui fondent, mer qui monte. On peut agir en réduisant ces rejets et en s’adaptant.', D.temps([['on brûle', 'charbon, pétrole, gaz'], ['CO₂', 'il y en a plus dans l’air'], ['chaleur', 'mieux retenue', 1]])]
  ],
  autre: ['Pense à une couverture', 'La nuit, une couverture garde ta chaleur : c’est l’effet de serre, et c’est bien. Ajoute-en trois de plus : tu as trop chaud. Les humains ajoutent des couvertures autour de la Terre.', ''],
  q: { 1: [
    Q('« Demain, il pleuvra à Nice. » Est-ce de la météo ou du climat ?', 'de la météo', ['du climat', 'de la géologie', 'de l’astronomie'], 'On parle d’un lieu et d’un jour précis.'),
    Q('Avec quel instrument mesure-t-on la température ?', 'un thermomètre', ['un baromètre', 'une balance', 'un chronomètre'], 'Le baromètre, lui, mesure la pression de l’air.'),
    Q('Quel climat a des étés chauds et secs et des hivers doux ?', 'le climat méditerranéen', ['le climat polaire', 'le climat équatorial', 'le climat de montagne'], 'C’est celui de Marseille ou d’Athènes.')
  ], 2: [
    Q('Sur quelle durée calcule-t-on un climat ?', 'environ 30 ans', ['une semaine', 'un mois', 'un an'], 'Il faut beaucoup d’années pour que les hasards d’un été ou d’un hiver se compensent.'),
    Q('À quoi sert l’effet de serre naturel ?', 'à garder assez de chaleur pour vivre', ['à faire tourner la Terre', 'à cacher le Soleil', 'à fabriquer de la neige'], 'Sans lui, la température moyenne serait d’environ −18 °C.'),
    Q('Quel gaz est surtout rejeté quand on brûle du pétrole ou du charbon ?', 'le dioxyde de carbone', ['l’oxygène', 'l’hélium', 'l’azote'], 'Son symbole est CO₂. Il renforce l’effet de serre.'),
    Q('Quelle est une conséquence du réchauffement climatique ?', 'Le niveau de la mer monte.', ['Les jours durent 25 heures.', 'La Lune s’approche.', 'Il n’y a plus de saisons.'], 'Les glaces posées sur la terre fondent, et l’eau plus chaude prend un peu plus de place.')
  ], 3: [
    Q('« Il a neigé hier, donc le climat ne se réchauffe pas. » Que répondre ?', 'Un seul jour, c’est de la météo, pas du climat.', ['C’est vrai, la neige le prouve.', 'La neige n’existe plus.', 'Le climat change chaque jour.'], 'Pour parler du climat, on regarde des moyennes sur des dizaines d’années.'),
    Q('Quel geste réduit le plus les rejets de CO₂ ?', 'remplacer un trajet en avion par le train', ['éteindre une lampe de bureau', 'fermer le robinet en se brossant les dents', 'trier une feuille de papier'], 'Tous les gestes comptent, mais pas autant. L’avion brûle beaucoup de carburant.'),
    Q('Une ville plante des arbres et peint ses toits en blanc. Que fait-elle ?', 'Elle s’adapte aux fortes chaleurs.', ['Elle fabrique du CO₂.', 'Elle change la météo du pays.', 'Elle économise la peinture.'], 'Les arbres font de l’ombre et rafraîchissent l’air, le blanc renvoie la lumière.')
  ] } }
);
/* Dessin montré avec la question qui en a besoin */
{ const f = (i, n, k, v) => { const s = SCIENCES_6E.find(x => x.id === i), g = s.q[n][k]; s.q[n][k] = h => ({ ...g(h), vis: v }); }; f('evolution', 2, 1, DT.arbre()); f('terre', 1, 0, DT.soleil()); f('fleurs', 2, 2, DT.fleur()); }
Object.assign(BD, {
  'sciences.mouvement': ['Je suis assis dans le train, donc je ne bouge pas.', 'Dis-le à la vache qui vient de te voir passer à 300 km/h.'],
  'sciences.terre': ['En été, il fait chaud parce qu’on est plus près du Soleil. Évident !', 'Et pourtant, c’est en janvier qu’on en est le plus près.'],
  'sciences.fleurs': ['Les abeilles, ça pique et ça ne sert à rien.', 'D’accord. Alors rends-moi tes cerises, tes pommes et ton chocolat.'],
  'sciences.evolution': ['L’homme descend du chimpanzé. Je l’ai lu quelque part !', 'Et toi, tu descends de ton cousin ?'],
  'sciences.climat': ['Il fait froid ce matin. Le réchauffement, c’est terminé !', 'Un matin, c’est de la météo. Reviens dans 30 ans.']
});
Object.assign(PLUS, {
  'sciences.mouvement': ['<b>Plus vite qu’un guépard ?</b> Tout dépend de ce qu’on mesure.', 'Même immobile dans ton lit, tu voyages autour du Soleil à environ 30 kilomètres par seconde. Tu ne le sens pas, car tout ce qui t’entoure avance avec toi.'],
  'sciences.terre': ['<b>Ce soir, le Soleil ne se couchera pas.</b> C’est toi qui vas tourner.', 'Sur Vénus, un tour sur elle-même dure plus longtemps qu’un tour autour du Soleil : 243 jours terrestres contre 225.'],
  'sciences.fleurs': ['<b>Un marché secret :</b> du nectar contre une livraison.', 'Le cacaoyer est pollinisé par de minuscules moucherons. Sans eux, pas de chocolat.'],
  'sciences.evolution': ['<b>Une poule et un tyrannosaure dans la même famille ?</b> Oui.', 'Plus de 99 % des espèces qui ont existé sur Terre ont disparu, selon les estimations. Celles d’aujourd’hui sont les survivantes.'],
  'sciences.climat': ['<b>Sans effet de serre, la Terre serait gelée.</b> Avec trop, elle surchauffe.', 'Les scientifiques lisent le climat du passé dans la glace de l’Antarctique : les petites bulles d’air enfermées ont jusqu’à 800\u202f000 ans.']
});
Object.assign(AVANT, { 'sciences.fleurs': 'sciences.vivant', 'sciences.evolution': 'sciences.vivant', 'sciences.climat': 'sciences.energie' });
