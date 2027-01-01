'use strict';
/* Une seule échelle : 10 prestiges, 4 étapes dans chacun. Le personnage grandit à chaque prestige, et seul le travail le fait grandir.
   Le prestige mesure le travail réussi, pas le niveau scolaire (voir « Mes étoiles »).
   seuils : points, depuis le début, pour chaque prestige. preuves : notions confirmées ou revues plusieurs jours après, depuis le début.
     prixPoint : Crocs par point manquant, seulement à la dernière étape.
   par : 'enfant' = tous les personnages de l'enfant ont le même prestige ; 'perso' = chaque personnage part de zéro. revoir : délais, en jours, entre deux vérifications d'une notion confirmée. */
const REGLE_GRADES = { seuils: [0, 1500, 5000, 9000, 12500, 15500, 18000, 20000, 21500, 23000, 24500], preuves: [0, 1, 12, 35, 65, 95, 125, 150, 170, 190, 210], etapes: 4, par: 'enfant', maitrise: 30, confirme: 60, revu: 40, revoir: [21, 45, 60], boss: 120, jour: 30, prixPoint: 8, enigme: 40 };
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
/* Énigmes du sommet : une par jour, à partir du premier prestige. [matière, question, bonne réponse, [3 autres], explication] */
const ENIGMES = [
  ['Maths', 'Un vélo coûte 240 €. Son prix baisse d’un quart. Puis ce nouveau prix augmente d’un quart. Combien coûte-t-il à la fin ?', '225 €', ['240 €', '230 €', '180 €'], 'Un quart de 240, c’est 60 : il coûte 180 €. Un quart de 180, c’est 45 : 180 + 45 = 225 €. Les deux quarts ne sont pas calculés sur le même prix.'],
  ['Maths', 'Le périmètre d’un rectangle est 30 cm. Sa longueur est le double de sa largeur. Quelle est son aire ?', '50 cm²', ['200 cm²', '45 cm²', '30 cm²'], 'Une longueur et une largeur font la moitié du périmètre : 15 cm. C’est 3 fois la largeur, donc la largeur est 5 cm et la longueur 10 cm. Aire : 5 × 10 = 50 cm².'],
  ['Français', 'Quel est le sujet du verbe « frappait » dans : « La pluie que le vent poussait frappait les vitres » ?', 'la pluie que le vent poussait', ['le vent', 'les vitres', 'le vent poussait'], 'Qu’est-ce qui frappait les vitres ? La pluie que le vent poussait. « Le vent » est le sujet de « poussait ».'],
  ['Sciences', 'Un objet a une masse de 120 g et un volume de 150 mL. Que fait-il dans l’eau ? (1 mL d’eau pèse 1 g.)', 'Il flotte, car 150 mL d’eau pèsent plus que lui.', ['Il coule, car il pèse plus de 100 g.', 'Il coule, car son volume est trop grand.', 'On ne peut pas savoir sans sa forme.'], 'Le même volume d’eau pèse 150 g. L’objet plein est plus léger que l’eau qu’il remplacerait : il flotte.'],
  ['Maths', 'Sur un gâteau, Lina prend un tiers. Puis Tom prend la moitié de ce qui reste. Quelle fraction du gâteau reste-t-il ?', '1/3', ['1/6', '1/2', '2/3'], 'Après Lina, il reste 2/3. La moitié de 2/3, c’est 1/3. Tom prend donc 1/3, et il reste 1/3.'],
  ['Histoire', 'Dans un sol jamais remué, on trouve une monnaie romaine, et plus profond, une hache en bronze. Que peut-on conclure ?', 'La hache a sans doute été enterrée avant la monnaie.', ['La hache est romaine.', 'La monnaie a été enterrée avant la hache.', 'Les deux objets ont le même âge.'], 'Dans un sol jamais remué, les couches du dessous se sont déposées avant celles du dessus.'],
  ['Géographie', 'Sur une carte, 1 cm représente 25 km. Deux villes sont à 6 cm et 4 mm l’une de l’autre. Quelle est la distance réelle à vol d’oiseau ?', '160 km', ['154 km', '150 km', '1 600 km'], '6 cm et 4 mm, c’est 6,4 cm. 6,4 × 25 = 160 km.'],
  ['Maths', 'Il est 3 h 30. Quel est l’angle entre les deux aiguilles de l’horloge ?', '75°', ['90°', '105°', '60°'], 'Entre deux chiffres, il y a 30°. La grande aiguille est sur le 6. La petite est à mi-chemin entre le 3 et le 4. Cela fait deux espaces et demi : 2,5 × 30 = 75°.'],
  ['Français', 'Quelle phrase contient une métaphore ?', 'Sur la glace, cette championne est une flèche.', ['Cette championne file comme une flèche.', 'Une flèche est plantée dans la glace.', 'Elle va plus vite qu’une flèche.'], 'La métaphore rapproche deux choses sans mot de comparaison. « Comme » et « plus vite que » annoncent une comparaison.'],
  ['Sciences', 'Tu veux prouver que les graines ont besoin d’eau pour germer. Quelle expérience choisis-tu ?', 'Deux pots identiques au même endroit, un seul arrosé', ['Un pot arrosé au soleil, un pot sec à l’ombre', 'Un seul pot, arrosé chaque jour', 'Deux pots arrosés, avec des graines différentes'], 'On ne change qu’une seule chose à la fois : ici, l’eau. Sinon, on ne sait pas ce qui explique le résultat.'],
  ['Anglais', 'Choose the right words: “When we arrived, the film ___, so we missed the beginning.”', 'had already started', ['has already started', 'already starts', 'will already start'], 'The film started before we arrived. For an action that comes before another past action, English uses “had” + past participle.'],
  ['Histoire', 'Selon la légende, Rome est fondée en 753 avant J.-C. Auguste devient le premier empereur en 27 avant J.-C. Combien d’années séparent ces deux dates ?', '726 ans', ['780 ans', '753 ans', '736 ans'], 'Les deux dates sont avant J.-C. : on les soustrait. 753 − 27 = 726.']
];
