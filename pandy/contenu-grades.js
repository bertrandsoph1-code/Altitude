'use strict';
/* Une seule échelle : 10 prestiges, 4 étapes dans chacun. Le personnage grandit à chaque prestige, et seul le travail le fait grandir.
   Le prestige mesure le travail réussi, pas le niveau scolaire (voir « Mes étoiles »).
   seuils : points, depuis le début, pour chaque prestige. preuves : notions confirmées ou revues plusieurs jours après, depuis le début.
     prixPoint : Crocs par point manquant, seulement à la dernière étape.
   par : 'enfant' = tous les personnages de l'enfant ont le même prestige ; 'perso' = chaque personnage part de zéro. revoir : délais, en jours, entre deux vérifications d'une notion confirmée. */
const REGLE_GRADES = { seuils: [0, 1500, 5000, 9000, 12000, 14000, 15500, 17000, 18000, 18900, 19900], preuves: [0, 1, 12, 35, 60, 85, 110, 130, 145, 160, 180], etapes: 4, par: 'enfant', maitrise: 30, confirme: 60, revu: 40, revoir: [21, 45, 60], boss: 120, jour: 30, prixPoint: 8, enigme: 40 };
/* nom, symbole (dans un carré de 60 centré en 0,0) */
const GRADES = [
  ['Promeneur', '<path d="M-16-18h16v20l16 6v12h-32z" fill="#a86a32"/><path d="M-16 14h32" fill="none"/>'],
  ['Marcheur', '<path d="M-14-22L-4 24M14-22L4 24" fill="none" stroke-width="6"/><path d="M-22 14h14M8 14h14" fill="none"/>'],
  ['Pisteur', '<path d="M0 20q-16-2-12-16 12-10 24 0 4 14-12 16z" fill="#33406b"/><circle cx="-18" cy="-8" r="5" fill="#33406b"/><circle cx="-7" cy="-18" r="5" fill="#33406b"/><circle cx="7" cy="-18" r="5" fill="#33406b"/><circle cx="18" cy="-8" r="5" fill="#33406b"/>'],
  ['Éclaireur', '<circle r="22" fill="#fff"/><path d="M0-17L6 0 0 17-6 0z" fill="#e0233f"/>'],
  ['Grimpeur', '<path d="M-12-14q0-10 12-10t12 10v26q0 12-12 12t-12-12z" fill="none" stroke-width="7"/><path d="M12-8v16" stroke="#e0233f" stroke-width="7"/>'],
  ['Chef de cordée', '<path d="M-20-14h40v9h-40zM-20-4h40v9h-40zM-20 6h40v9h-40z" fill="#ffd21f"/><path d="M-9-20h18V22H-9z" fill="#e0233f"/><path d="M20 10q10 6 2 14" fill="none"/>'],
  ['Porteur de lumière', '<path d="M-8-18q8-10 16 0" fill="none"/><path d="M-14-14h28l5 30h-38z" fill="#ffd21f"/><path d="M0-6q9 9 0 18-9-9 0-18z" fill="#f26a1b"/>'],
  ['Bâtisseur de refuge', '<path d="M-20 20V-2h40v22z" fill="#a86a32"/><path d="M-27 0L0-24 27 0z" fill="#e0233f"/><path d="M-6 20V6H6v14z" fill="#ffd21f"/>'],
  ['Dompteur de tempête', '<path d="M-20 0q-4-16 12-16 10-12 22 0 14 2 8 16z" fill="#fff"/><path d="M4 2L-8 14H2l-4 12L12 10H2z" fill="#ffd21f"/>'],
  ['Maître des glaces', '<path d="M0-24V24M-21-12L21 12M-21 12L21-12M-7-20l7 7 7-7M-7 20l7-7 7 7" fill="none" stroke="#1b6fa8" stroke-width="5"/>'],
  ['Légende du sommet', '<path d="M-26 22L0-10 26 22z" fill="#33406b"/><path d="M0-10l10 12-6-1-4 4-4-4-6 1z" fill="#fff"/><path d="M0-32l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffd21f"/>']
];
const METAUX = [['#c98a4b', '#f0c08a'], ['#9fb0d6', '#e8eefb'], ['#e8a800', '#ffe98a'], ['#35a8d8', '#c9f3ff']]; // un métal pour 3 prestiges
const INSIGNE = p => { const [a, b] = METAUX[Math.min(3, Math.floor(p / 3))]; return `<svg viewBox="-60 -66 120 132" class="insigne" aria-hidden="true"><g ${T5}><path d="M0-58L50-29V29L0 58-50 29V-29z" fill="${a}"/><path d="M0-45L39-22V22L0 45-39 22V-22z" fill="${b}" stroke="none"/><g transform="scale(.9)">${GRADES[p][1]}</g>${p ? `<circle cx="36" cy="42" r="19" fill="#e0233f"/>` : ''}</g>${p ? `<text x="36" y="51" text-anchor="middle" font-size="${p > 9 ? 22 : 26}" font-weight="700" fill="#fff">${p}</text>` : ''}</svg>`; };
/* Énigmes du sommet, CM1 et un peu plus : une par jour, à partir du premier prestige. [matière, question, bonne réponse, [3 autres], explication] */
const ENIGMES = [
  ['Maths', 'Un jeu coûte 24 €. Son prix baisse de moitié. Puis ce nouveau prix augmente de moitié. Combien coûte-t-il à la fin ?', '18 €', ['24 €', '12 €', '30 €'], 'La moitié de 24, c’est 12 : il coûte 12 €. La moitié de 12, c’est 6 : 12 + 6 = 18 €. Les deux moitiés ne sont pas calculées sur le même prix.'],
  ['Maths', 'Un rectangle a un périmètre de 24 cm. Sa longueur est le double de sa largeur. Quelle est son aire ?', '32 cm²', ['24 cm²', '36 cm²', '12 cm²'], 'Une longueur et une largeur font la moitié du tour : 12 cm. C’est 3 fois la largeur. La largeur est donc 4 cm et la longueur 8 cm. Aire : 4 × 8 = 32 cm².'],
  ['Français', 'Quel est le sujet du verbe dans : « Derrière la vieille grange dorment trois chatons » ?', 'trois chatons', ['la vieille grange', 'derrière la vieille grange', 'il n’y en a pas'], 'Qui dort ? Ce sont trois chatons qui dorment. Le sujet peut se trouver après le verbe.'],
  ['Sciences', 'Une lampe éclaire un jouet placé entre elle et un mur. Tu avances le jouet vers le mur, sans bouger la lampe. Que fait son ombre ?', 'Elle rétrécit.', ['Elle grandit.', 'Elle ne change pas.', 'Elle passe de l’autre côté.'], 'Plus le jouet est loin de la lampe, moins il cache de lumière : son ombre sur le mur devient plus petite.'],
  ['Maths', 'Lina mange un quart d’un gâteau. Puis Tom mange un tiers de ce qui reste. Quelle part du gâteau reste-t-il ?', 'la moitié', ['un quart', 'un tiers', 'les trois quarts'], 'Après Lina, il reste 3 quarts. Un tiers de 3 quarts, c’est 1 quart. Tom mange donc 1 quart, et il reste 2 quarts : la moitié.'],
  ['Histoire', 'Un moine finit de copier un livre en l’an 1200. En quel siècle est-ce ?', 'au 12e siècle', ['au 13e siècle', 'au 11e siècle', 'au 20e siècle'], 'Le 1er siècle va de l’an 1 à l’an 100. Le 12e siècle va donc de 1101 à 1200. Le 13e commence en 1201.'],
  ['Géographie', 'Sur une carte, 1 cm représente 10 km. Deux villes sont à 7 cm et 5 mm l’une de l’autre. Quelle est la distance réelle à vol d’oiseau ?', '75 km', ['70 km', '12 km', '750 km'], '7 cm font 70 km. 5 mm, c’est la moitié de 1 cm, donc 5 km. 70 + 5 = 75 km.'],
  ['Maths', 'Je suis un nombre de 3 chiffres. Mon chiffre des centaines est le double de celui des unités. Mon chiffre des dizaines a 1 de plus que celui des centaines. La somme de mes chiffres est 11. Qui suis-je ?', '452', ['254', '542', '461'], 'Avec 2 aux unités : 2 × 2 = 4 aux centaines, et 4 + 1 = 5 aux dizaines. On vérifie : 4 + 5 + 2 = 11.'],
  ['Français', 'Dans quelle phrase est-ce <b>Paul</b> qui est malade ?', 'Paul, dit maman, est malade.', ['Paul dit : « Maman est malade. »', 'Paul dit que maman est malade.', 'Maman, dit Paul, est malade.'], 'Entre les deux virgules, « dit maman » indique seulement qui parle. Si on l’enlève, il reste : Paul est malade.'],
  ['Sciences', 'Tu veux savoir si le sucre se dissout plus vite dans l’eau chaude. Quelle expérience choisis-tu ?', 'Deux verres avec autant d’eau et de sucre : un chaud, un froid', ['Un verre chaud avec un sucre, un verre froid avec trois sucres', 'Un seul verre d’eau chaude', 'Deux verres d’eau chaude, avec et sans sucre'], 'On ne change qu’une seule chose à la fois : ici, la température de l’eau. Sinon, on ne sait pas ce qui explique le résultat.'],
  ['Anglais', 'Choisis le bon mot : “My sister loves apples, but she doesn’t ___ bananas.”', 'like', ['likes', 'liking', 'liked'], 'Avec “she”, on écrit “she likes”. Mais après “doesn’t”, le s est déjà dans “does” : “she doesn’t like”.'],
  ['Maths', 'Cinq amis se serrent tous la main, une seule fois chacun avec chacun. Combien y a-t-il de poignées de main ?', '10', ['20', '25', '5'], 'Le premier serre 4 mains, le deuxième 3 nouvelles, puis 2, puis 1 : 4 + 3 + 2 + 1 = 10. Si tu trouves 20, tu as compté chaque poignée deux fois.']
];
