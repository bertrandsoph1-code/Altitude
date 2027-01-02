'use strict';
/* Compléments de 6e : une métropole d'Asie, l'adjectif épithète, vitesse et durée, lecture de graphiques. Exercices écrits pour le jeu. Ne pas changer les id ni l'ordre des questions.
   Chiffres de Mumbai : ONU, World Urbanization Prospects 2025 (environ 20 millions en 2025 ; d'autres sources vont jusqu'à 23 selon les limites choisies) ; Banque mondiale (environ 8 millions de voyageurs par jour dans les trains de banlieue). */
G.courbe = (t, v, max, pas) => { // noms en abscisse, valeurs, maximum, graduation
  const X = i => 62 + i * 262 / (t.length - 1), Y = a => 176 - a / max * 150; let s = '';
  for (let a = 0; a <= max; a += pas) s += `<path d="M50 ${Y(a)}H330" stroke="#9aa3c7" stroke-width="1"/><text x="42" y="${Y(a) + 5}" text-anchor="end">${a}</text>`;
  t.forEach((n, i) => { s += `<path d="M${X(i)} 26V176" stroke="#9aa3c7" stroke-width="1"/>` + G.T(X(i), 198, n); });
  return svg(346, 208, s + `<path d="M${v.map((a, i) => X(i) + ' ' + Y(a)).join('L')}" fill="none" stroke="#e0233f" stroke-width="4"/>` + v.map((a, i) => `<circle cx="${X(i)}" cy="${Y(a)}" r="6" class="plein"/>`).join(''), 'graphique');
};

GEO_6E.push(
{ id: 'mumbai', titre: 'Vivre à Mumbai', indice: 'Pense aux contrastes : tours et bidonvilles, richesse et pauvreté, trains rapides mais bondés.',
  lecon: [
    ['Une métropole géante', '<b>Mumbai</b>, autrefois appelée Bombay, se trouve sur la côte ouest de l’<b>Inde</b>, au bord de la <b>mer d’Arabie</b>. Plus de 20 millions de personnes y vivent, banlieues comprises. Ce n’est pas la capitale du pays, qui est New Delhi, mais c’est sa <b>capitale économique</b> : port, banques, Bourse et cinéma, avec <b>Bollywood</b>.', D.tableau([['pays', 'Inde'], ['mer', 'mer d’Arabie'], ['habitants', 'plus de 20 millions'], ['fonctions', 'port, finance, cinéma']])],
    ['Se loger, se déplacer', 'Des tours de luxe côtoient des <b>bidonvilles</b>. Le plus connu, <b>Dharavi</b>, est aussi un lieu de travail : on y fabrique du cuir et des poteries, on y recycle. Chaque jour, environ 8 millions de voyageurs prennent les <b>trains de banlieue</b>, bondés aux heures de pointe. Il y a aussi le métro, les bus et les <b>rickshaws</b>, des taxis à trois roues.', ''],
    ['Quatre grands défis', '<b>Se loger</b> : la place manque et coûte cher. <b>Se déplacer</b> : les trajets sont longs. <b>L’environnement</b> : pollution, déchets, et inondations pendant la <b>mousson</b>, la saison des grandes pluies, de juin à septembre. <b>Les inégalités</b> entre les très riches et les très pauvres.', '']
  ],
  autre: ['Imagine deux élèves', 'Priya vit au 30e étage, avec vue sur la mer. À deux kilomètres, Arjun partage une seule pièce avec sa famille, et son père travaille dans l’atelier d’à côté. Même ville, même mousson, même train bondé, mais pas la même vie. Habiter, c’est se loger, se déplacer, travailler et se détendre.', ''],
  q: { 1: [
    Q('Dans quel pays se trouve Mumbai ?', 'en Inde', ['en Chine', 'au Brésil', 'au Nigeria'], 'Elle est sur la côte ouest de l’Inde, au bord de la mer d’Arabie.'),
    Q('Quel était l’ancien nom de Mumbai ?', 'Bombay', ['Calcutta', 'Pékin', 'Dacca'], 'Le nom officiel a changé en 1995, mais on entend encore « Bombay ».'),
    Q('Qu’est-ce que la mousson ?', 'une saison de très fortes pluies', ['un plat épicé', 'un tremblement de terre', 'un vent glacé'], 'En Inde, elle dure à peu près de juin à septembre.'),
    Q('Comment s’appelle l’industrie du cinéma de Mumbai ?', 'Bollywood', ['Hollywood', 'Marine Drive', 'Dharavi'], 'Le B de Bombay, et la fin de Hollywood.')
  ], 2: [
    Q('Mumbai est la « capitale économique » de l’Inde. Que veut dire cette expression ?', 'Les affaires, le port et les banques y sont concentrés.', ['Le gouvernement du pays s’y trouve.', 'C’est la ville la plus ancienne.', 'La vie n’y coûte rien.'], 'Le gouvernement, lui, est à New Delhi, la capitale politique.'),
    Q('Quel est le transport le plus utile pour traverser chaque jour cette ville immense ?', 'le train de banlieue', ['le ferry', 'l’avion', 'le téléphérique'], 'Il transporte environ 8 millions de voyageurs par jour.'),
    Q('Dharavi est un bidonville. Pourquoi est-ce aussi un lieu de travail ?', 'On y trouve des milliers d’ateliers : cuir, poterie, recyclage.', ['Le port s’y trouve.', 'Tous les films y sont tournés.', 'C’est un quartier de bureaux.'], 'On imagine souvent un lieu sans activité. C’est le contraire.'),
    Q('Que veut dire « densité de population » ?', 'le nombre d’habitants par kilomètre carré', ['le nombre de maisons', 'la taille des habitants', 'la hauteur des tours'], 'Plus il y a de monde sur une petite surface, plus la densité est forte.'),
    Q('Comment appelle-t-on les taxis à trois roues de Mumbai ?', 'des rickshaws', ['des ferries', 'des tramways', 'des slums'], '« Slum » veut dire bidonville en anglais.')
  ], 3: [
    Q('Une tour de luxe se dresse au bord d’un bidonville. Quelle légende convient le mieux à ton croquis ?', 'Des contrastes de logement très forts', ['Une ville sans habitants', 'Un quartier où tout se ressemble', 'Une campagne près de la mer'], 'Un bon titre dit ce que l’on voit et ce que cela montre : ici, les inégalités.'),
    Q('Pourquoi la mousson touche-t-elle plus durement les bidonvilles ?', 'Les maisons y sont fragiles et l’eau s’évacue mal.', ['Il y pleut plus qu’ailleurs.', 'Ils sont au sommet des montagnes.', 'Les habitants n’ont pas de parapluie.'], 'La même pluie tombe sur toute la ville. Ce sont les conditions de logement qui changent tout.'),
    Q('Un site donne 20 millions d’habitants à Mumbai, un autre 22. Quelle est la meilleure explication ?', 'Ils ne tracent pas les limites de la ville au même endroit.', ['L’un des deux invente forcément.', 'Deux millions d’habitants sont partis en vacances.', 'On ne peut jamais rien savoir.'], 'Compte-t-on seulement la ville, ou aussi ses banlieues ? Un bon géographe cherche la source et la date.'),
    Q('Une ville veut reconstruire un bidonville en immeubles neufs. Quelle question faut-il poser en premier ?', 'Les habitants pourront-ils y rester, et y travailler ?', ['De quelle couleur seront les murs ?', 'Y aura-t-il un cinéma ?', 'Les tours seront-elles les plus hautes du monde ?'], 'Un logement neuf n’aide pas celui qui doit partir loin de son travail.'),
    h => { const a = h.n(3, 7), b = h.n(2, 6) * 1000; return num(`Un quartier de ${a} km² compte ${fr(a * b)} habitants. Quelle est sa densité, en habitants par km² ?`, b, `Densité = habitants ÷ surface : ${fr(a * b)} ÷ ${a} = ${fr(b)} habitants par km².`); }
  ] } }
);

FRANCAIS.push(
{ id: 'epithete', titre: 'L’adjectif épithète', indice: 'L’épithète touche le nom, sans verbe entre les deux. On peut l’enlever, et elle s’accorde avec le nom.',
  lecon: [
    ['Collé au nom', 'L’adjectif <b>épithète</b> est placé à côté du nom, <b>sans verbe</b> entre les deux : un <b>long</b> voyage, une tempête <b>violente</b>. Il peut être avant ou après.', ''],
    ['On peut l’enlever', '« Une tempête <b>violente</b> éclate » devient « une tempête éclate ». La phrase reste correcte, avec moins de détails. L’<b>attribut</b>, lui, suit un verbe comme être : « la tempête est violente ». On ne peut pas dire « la tempête est ».', D.tableau([['épithète', 'attribut'], ['une mer calme', 'la mer est calme'], ['sans verbe', 'après un verbe d’état']])],
    ['Il s’accorde avec le nom', 'Même genre, même nombre : des tempêtes <b>violentes</b>, de longs voyages. Cherche le nom, pose-toi la question « masculin ou féminin ? un ou plusieurs ? », puis écris la terminaison.', '']
  ],
  autre: ['Pense à un aimant', 'L’épithète est collée au nom comme un aimant sur un frigo : on la pose, on la retire, le frigo est toujours là. L’attribut a besoin d’un fil, le verbe être, pour rejoindre le nom.', ''],
  q: { 1: [
    Q('Dans « un navire <b>rapide</b> traverse la baie », à quel mot se rapporte l’adjectif en gras ?', 'navire', ['baie', 'traverse', 'un'], 'Qu’est-ce qui est rapide ? Le navire.'),
    Q('Quel est l’adjectif dans « une île lointaine » ?', 'lointaine', ['une', 'île', 'aucun mot'], 'Il dit comment est l’île.'),
    Q('Complète : « des vagues … »', 'immenses', ['immense', 'immence', 'immenseses'], '« Vagues » est au pluriel : l’adjectif prend un s.')
  ], 2: [
    Q('Dans quelle phrase l’adjectif en gras est-il épithète ?', 'Un <b>vieux</b> chien attend près de la porte.', ['Le chien est <b>vieux</b>.', 'Ce chien semble <b>vieux</b>.', 'Le chien devient <b>vieux</b>.'], 'Dans la bonne phrase, « vieux » touche le nom, sans verbe. Ailleurs, il est attribut.'),
    Q('On enlève l’épithète de « Le marin courageux affronte la houle ». Que reste-t-il ?', 'Le marin affronte la houle.', ['Le courageux affronte la houle.', 'Le marin courageux affronte.', 'Marin affronte la houle.'], '« Courageux » complète « marin ». Sans lui, la phrase tient encore debout.'),
    Q('Complète : « de … montagnes se dressent »', 'hautes', ['hauts', 'haute', 'haut'], '« Montagnes » est féminin pluriel : haut + e + s.'),
    Q('« La mer paraît calme. » Quelle est la fonction de « calme » ?', 'attribut du sujet', ['épithète', 'COD', 'complément du nom'], 'Il est relié au sujet « la mer » par le verbe « paraître ».'),
    h => { const [n, r, a, e] = h.parmi([['des voiles', 'blanches', ['blancs', 'blanche', 'blanchent'], '« Voiles » est féminin pluriel ici : blanches.'], ['un vent', 'frais', ['fraîche', 'fraîches', 'frai'], '« Vent » est masculin singulier : frais. Au féminin, on écrit fraîche.'], ['des animaux', 'peureux', ['peureuxs', 'peureuses', 'peureu'], 'Un adjectif terminé par x ne change pas au masculin pluriel.'], ['une nuit', 'épaisse', ['épais', 'épaises', 'épaise'], '« Nuit » est féminin singulier : épais devient épaisse.']]); return qcm(h, `Complète : « ${n} … »`, r, a, e); }
  ], 3: [
    Q('« L’immense rocher gris cache une grotte étroite. » Combien y a-t-il d’épithètes ?', '3', ['1', '2', '4'], 'Immense et gris complètent « rocher », étroite complète « grotte ».'),
    Q('Dans quelle phrase y a-t-il une épithète ET un attribut ?', 'Ce long voyage est dangereux.', ['Le voyage est long et dangereux.', 'Ce long voyage dangereux commence.', 'Le voyage commence.'], '« Long » touche le nom : épithète. « Dangereux » suit le verbe être : attribut.'),
    Q('« Un homme grand » et « un grand homme » : que change la place de l’adjectif ?', 'Le premier est de haute taille, le second est admiré.', ['Rien du tout.', 'Le second est plus petit.', 'Le premier est plus célèbre.'], 'Pour certains adjectifs, la place change le sens : grand, ancien, pauvre, propre…'),
    Q('Trouve le groupe sans faute.', 'des rames et des cordages neufs', ['des rames et des cordages neuves', 'des rames et des cordages neuf', 'des rames et des cordage neufs'], 'Un nom féminin et un nom masculin ensemble : l’adjectif se met au masculin pluriel.')
  ] } }
);

{
  const MIN = [[30, 2, 'la moitié', 'le double'], [15, 4, 'le quart', 'quatre fois plus'], [20, 3, 'le tiers', 'trois fois plus'], [10, 6, 'un sixième', 'six fois plus']];
  const ligne = (...c) => D.tableau([['durée', ...c.map(x => x[0])], ['distance', ...c.map(x => x[1])]]);
  MATHS.push(
  { id: 'vitesse', titre: 'Vitesse, distance, durée', indice: 'Écris d’abord ce qu’on parcourt en 1 heure. Ensuite, multiplie ou partage.',
    lecon: [
      ['Commence toujours par 1 heure', '« 30 km/h » veut dire : <b>30 km en 1 heure</b>. Écris-le dans un petit tableau. En 2 heures, c’est le double. En 30 minutes, la moitié. En 15 minutes, le quart. Les deux lignes changent toujours <b>de la même façon</b>.', ligne(['15 min', '7,5 km'], ['30 min', '15 km'], ['1 h', '30 km'], ['2 h', '60 km'])],
      ['Trouver ce qui manque', 'La vitesse : ramène à <b>1 heure</b>. 20 km en 30 min, cela fait 40 km en 1 h, donc 40 km/h. La durée : cherche <b>combien de fois</b> la distance d’une heure tient dans le trajet. 180 km à 60 km/h : 180 ÷ 60 = 3 heures.', ''],
      ['Des km/h aux m/s', 'On change les deux unités, une par une. 36 km/h : 36 km = <b>36\u202f000 m</b>, et 1 h = <b>3\u202f600 s</b>. En une seconde : 36\u202f000 ÷ 3\u202f600 = <b>10 m/s</b>.', D.temps([['36 km en 1 h', 'départ'], ['36\u202f000 m en 3\u202f600 s', 'on change les unités'], ['10 m en 1 s', 'on divise', 1]])],
      ['Le piège de l’aller-retour', 'Aller : 60 km à 60 km/h. Retour : 60 km à 20 km/h. La moyenne n’est <b>pas</b> 40 ! L’aller dure 1 h, le retour 3 h. En tout : 120 km en 4 h, soit <b>30 km/h</b>. Le trajet lent dure plus longtemps, donc il compte plus.', D.tableau([['', 'distance', 'durée'], ['aller', '60 km', '1 h'], ['retour', '60 km', '3 h'], ['total', '120 km', '4 h']])]
    ],
    autre: ['Pense à une recette', 'Pour 1 personne, il faut 30 g de chocolat. Pour 2, le double. Pour une demi-part, la moitié. La vitesse est une recette pour 1 heure : tu l’adaptes à la durée que tu veux.', ''],
    q: { 1: [
      h => { const v = h.n(2, 9) * 10; return num(`Un bus roule à ${v} km/h. Combien de kilomètres parcourt-il en 1 heure ?`, v, `${v} km/h se lit « ${v} kilomètres par heure » : ${v} km en 1 heure. Rien à calculer.`); },
      h => { const v = h.n(2, 9) * 10, t = h.n(2, 4); return num(`Un scooter roule à ${v} km/h. Combien de kilomètres parcourt-il en ${t} heures ?`, v * t, `${v} km chaque heure : ${t} × ${v} = ${v * t} km.`, { vis: ligne(['1 h', v + ' km'], [t + ' h', '?']) }); },
      h => { const v = h.n(2, 9) * 10; return num(`Un scooter roule à ${v} km/h. Combien de kilomètres parcourt-il en 30 minutes ?`, v / 2, `30 minutes, c’est la moitié d’une heure : ${v} ÷ 2 = ${v / 2} km.`, { vis: ligne(['30 min', '?'], ['1 h', v + ' km']) }); },
      h => { const [m, , n] = h.parmi(MIN); return qcm(h, `Quelle part d’une heure représentent ${m} minutes ?`, n, MIN.map(x => x[2]).filter(x => x !== n), `Une heure, c’est 60 minutes. 60 ÷ ${m} = ${60 / m} : il faut ${60 / m} fois ${m} minutes pour faire une heure.`); }
    ], 2: [
      h => { const k = h.n(3, 20) * 4; return num(`Un cycliste roule à ${k} km/h. Combien de kilomètres parcourt-il en 15 minutes ?`, k / 4, `15 minutes, c’est le quart d’une heure : ${k} ÷ 4 = ${k / 4} km.`, { vis: ligne(['15 min', '?'], ['1 h', k + ' km']) }); },
      h => { const k = h.n(3, 20) * 4; return num(`Un cycliste roule à ${k} km/h. Combien de kilomètres parcourt-il en 45 minutes ?`, k / 4 * 3, `45 minutes, c’est 3 quarts d’heure. Un quart : ${k} ÷ 4 = ${k / 4} km. Trois quarts : ${k / 4} × 3 = ${k / 4 * 3} km.`, { vis: ligne(['15 min', k / 4 + ' km'], ['45 min', '?'], ['1 h', k + ' km']) }); },
      h => { const v = h.n(3, 12) * 10, t = h.n(2, 6); return num(`Un train roule à ${v} km/h. Combien d’heures met-il pour parcourir ${v * t} km ?`, t, `Combien de fois ${v} dans ${v * t} ? ${v * t} ÷ ${v} = ${t}. Il met ${t} heures.`, { vis: ligne(['1 h', v + ' km'], ['?', v * t + ' km']) }); },
      h => { const [m, k, n, f] = h.parmi(MIN), d = h.n(3, 12); return num(`Une voiture parcourt ${d} km en ${m} minutes. Quelle est sa vitesse, en km/h ?`, d * k, `${m} minutes, c’est ${n} d’une heure. En 1 heure, elle parcourt ${f} : ${d} × ${k} = ${d * k} km. Vitesse : ${d * k} km/h.`, { vis: ligne([m + ' min', d + ' km'], ['1 h', '?']) }); },
      h => { const v = h.n(6, 45), t = h.n(2, 5); return num(`Une randonneuse à vélo parcourt ${v * t} km en ${t} heures. Quelle est sa vitesse moyenne, en km/h ?`, v, `On ramène à 1 heure : ${v * t} ÷ ${t} = ${v} km/h.`); },
      h => { const v = h.n(3, 12), t = h.n(4, 20) * 5; return num(`Un nageur d’un jeu avance à ${v} m/s. Combien de mètres parcourt-il en ${t} secondes ?`, v * t, `${v} mètres chaque seconde : ${v} × ${t} = ${v * t} m.`); }
    ], 3: [
      h => { const k = h.n(2, 6); return num(`Première étape : ${18 * k} km/h, c’est combien de <b>mètres</b> en une heure ?`, 18000 * k, `1 km = 1\u202f000 m, donc ${18 * k} km = ${fr(18000 * k)} m.`); },
      h => { const k = h.n(2, 6); return num(`Un véhicule roule à ${18 * k} km/h. Cela fait ${fr(18000 * k)} m en 3\u202f600 s. Quelle est sa vitesse en m/s ?`, 5 * k, `${fr(18000 * k)} ÷ 3\u202f600 = ${180 * k} ÷ 36 = ${5 * k} m/s.`); },
      h => { const v = h.parmi([5, 10, 15, 20, 25]); return num(`Un cheval galope à ${v} m/s. En une heure, il y a 3\u202f600 s. Quelle serait sa vitesse en km/h ?`, v * 3.6, `${v} × 3\u202f600 = ${fr(v * 3600)} m en une heure, soit ${fr(v * 3.6)} km. Donc ${fr(v * 3.6)} km/h.`); },
      h => { const m = h.n(2, 5), v = h.n(3, 12); return num(`Un robot avance à ${v} m/s pendant ${m} minutes. Combien de mètres parcourt-il ?`, v * m * 60, `Attention aux unités : ${m} min = ${m * 60} s. ${v} × ${m * 60} = ${fr(v * m * 60)} m.`); },
      h => { const [d, a, b] = h.parmi([[60, 60, 20], [60, 30, 15], [120, 60, 40], [60, 60, 30], [120, 60, 20], [120, 120, 40], [90, 90, 45]]), t = d / a + d / b; return num(`Aller : ${d} km à ${a} km/h. Retour : ${d} km à ${b} km/h. Combien d’heures dure tout le trajet ?`, t, `Aller : ${d} ÷ ${a} = ${d / a} h. Retour : ${d} ÷ ${b} = ${d / b} h. Total : ${d / a} + ${d / b} = ${t} h.`); },
      h => { const [d, a, b] = h.parmi([[60, 60, 20], [60, 30, 15], [120, 60, 40], [60, 60, 30], [120, 60, 20], [120, 120, 40], [90, 90, 45]]), t = d / a + d / b; return num(`Aller : ${d} km en ${d / a} h. Retour : ${d} km en ${d / b} h. Quelle est la vitesse moyenne sur <b>tout</b> le trajet, en km/h ?`, 2 * d / t, `Distance totale : ${2 * d} km. Durée totale : ${t} h. ${2 * d} ÷ ${t} = ${2 * d / t} km/h. Faire la moyenne des deux vitesses donnerait ${fr((a + b) / 2)}, et ce serait faux.`, { vis: D.tableau([['', 'distance', 'durée'], ['aller', d + ' km', d / a + ' h'], ['retour', d + ' km', d / b + ' h']]) }); },
      Q('On va à 100 km/h à l’aller et à 50 km/h au retour, sur la même route. Pourquoi la vitesse moyenne n’est-elle pas 75 km/h ?', 'On passe plus de temps à rouler lentement.', ['La route du retour est plus longue.', 'Il faut additionner les vitesses.', 'Il faut garder la plus grande vitesse.'], 'Le retour dure deux fois plus longtemps, donc il compte davantage. Calcule toujours distance totale ÷ durée totale.')
    ] } }
  );
  const ajoute = (id, n, ...g) => MATHS.find(s => s.id === id).q[n].push(...g), H = ['8 h', '10 h', '12 h', '14 h', '16 h'];
  MATHS.find(s => s.id === 'donnees').lecon.push(['Lire un graphique', 'Un graphique a deux <b>axes</b>. En bas, par exemple, l’heure. À gauche, la température. Chaque point donne <b>deux</b> informations. Pars de 12 h, monte jusqu’au point, puis va vers la gauche : 25 degrés. Lis toujours le titre, les axes et la graduation avant de répondre.', G.courbe(H, [10, 20, 25, 30, 20], 40, 10)]);
  const jour = h => { const m = h.n(2, 4) * 5; return [m, m + 5, m + 15, m + 20, m + 10]; };
  ajoute('donnees', 1,
    h => { const a = h.melange([11, 12, 13, 14, 15, 16]), N = ['orange', 'bleue'], i = h.n(0, 1), j = h.n(0, 1), v = a.slice(0, 4); return num(`Combien y a-t-il de <b>${['tentes', 'cordes'][j]}</b> dans l’équipe <b>${N[i]}</b> ?`, v[2 * i + j], `On suit la ligne « équipe ${N[i]} » jusqu’à la colonne « ${['tentes', 'cordes'][j]} » : ${v[2 * i + j]}.`, { vis: D.tableau([['', 'tentes', 'cordes'], ['équipe orange', v[0], v[1]], ['équipe bleue', v[2], v[3]]]) }); },
    h => { const v = jour(h), i = h.n(0, 4); return num(`Ce graphique donne la température en degrés. Quelle température fait-il à ${H[i]} ?`, v[i], `On part de ${H[i]}, on monte jusqu’au point, puis on va vers la gauche : ${v[i]} degrés.`, { vis: G.courbe(H, v, 40, 5) }); });
  ajoute('donnees', 2,
    h => { const v = jour(h), i = h.n(0, 3); return num(`Ce graphique donne la température en degrés. À quelle heure fait-il ${v[3]} degrés ? Écris seulement le nombre d’heures.`, 14, `On part de ${v[3]} à gauche, on va jusqu’au point, puis on descend : 14 h. C’est le moment le plus chaud.`, { vis: G.courbe(H, v, 40, 5) }); },
    h => { const v = jour(h), i = h.n(0, 2); return num(`Ce graphique donne la température en degrés. De combien de degrés augmente-t-elle entre ${H[i]} et ${H[i + 1]} ?`, v[i + 1] - v[i], `${v[i + 1]} degrés à ${H[i + 1]}, ${v[i]} degrés à ${H[i]} : ${v[i + 1]} − ${v[i]} = ${v[i + 1] - v[i]}.`, { vis: G.courbe(H, v, 40, 5) }); },
    h => { const N = ['escalade', 'dessin', 'échecs', 'théâtre'], v = h.melange([4, 8, 12, 16, 24, 28, 32]).slice(0, 4), i = h.n(0, 3); return num(`Combien d’inscrits y a-t-il en <b>${N[i]}</b> ? Regarde bien ce que vaut une graduation.`, v[i], `Entre deux lignes, il y a 4 inscrits. Le haut de la barre « ${N[i]} » arrive à ${v[i]}.`, { vis: G.barres(N.map((n, k) => [n, v[k]]), 32, 4) }); });
  ajoute('donnees', 3,
    h => { const v = h.n(2, 6) * 10; return num('Ce graphique donne la distance parcourue par un bus, en kilomètres, selon la durée. Quelle est sa vitesse, en km/h ?', v, `En 1 heure, on lit ${v} km. Le bus roule à ${v} km/h.`, { vis: G.courbe(['0 h', '1 h', '2 h', '3 h'], [0, v, 2 * v, 3 * v], 3 * v, v / 2) }); },
    h => { const v = h.n(2, 6) * 10; return qcm(h, 'Ce graphique donne la distance parcourue par un cycliste, en kilomètres. Que se passe-t-il entre 1 h et 2 h ?', 'Il est arrêté.', ['Il roule à vitesse constante.', 'Il revient en arrière.', 'Il accélère.'], `La distance reste à ${v} km pendant une heure : il n’avance plus. C’est peut-être la pause goûter.`, { vis: G.courbe(['0 h', '1 h', '2 h', '3 h'], [0, v, v, 2 * v], 2 * v, v / 2) }); });
}

Object.assign(BD, {
  'geo.mumbai': ['Un train pour huit millions de voyageurs ? Je veux bien une place assise.', 'Commence déjà par trouver une place debout.'],
  'francais.epithete': ['J’ai enlevé tous les adjectifs de mon texte. C’est plus court !', 'On est passé d’un « dragon féroce et affamé » à « un dragon ». Dommage.'],
  'maths.vitesse': ['J’ai fait l’aller à 20 et le retour à 10. Moyenne : 15 !', 'Et pourquoi le retour t’a-t-il paru si long ?']
});
Object.assign(PLUS, {
  'geo.mumbai': ['<b>Une ville où l’on tourne des centaines de films.</b> Et où il faut parfois se battre pour monter dans le train.', 'Des milliers de livreurs, les dabbawalas, apportent chaque jour à midi des repas faits maison dans les bureaux, à vélo et en train. Des universités ont étudié leur organisation.'],
  'francais.epithete': ['<b>Trois petits mots peuvent changer un monstre.</b> Petit, timide, affamé : lequel choisis-tu ?', 'Le mot « épithète » vient du grec et veut dire « qui est ajouté ». Homère en colle à tous ses héros : Achille « aux pieds légers », l’aurore « aux doigts de rose ».'],
  'maths.vitesse': ['<b>Aller vite puis lentement.</b> La moyenne cache un piège que beaucoup d’adultes ratent.', 'Sur un trajet de 10 km, rouler à 100 km/h plutôt qu’à 80 fait gagner 1 minute et demie. Vérifie : 7,5 minutes contre 6.']
});
Object.assign(AVANT, { 'geo.mumbai': 'geo.metropoles', 'francais.epithete': 'francais.accords', 'maths.vitesse': 'maths.durees' });
/* Ordre des notions : d'abord l'objectif de mi-année, puis la suite de l'année. Les acquis ne changent pas. */
Object.assign(MI_ANNEE, {
  maths: ['calcul', 'donnees', 'vitesse', 'decimaux', 'droites', 'aires', 'durees', 'fractions', 'division', 'grands', 'priorites'],
  francais: ['odyssee', 'present', 'epithete', 'mbp', 'recit', 'quand', 'nature', 'peur', 'sujet', 'doublef', 'passecompose', 'homophones', 'complements', 'merveilleux', 'mots', 'imparfait', 'accords', 'lecture'],
  histoire: ['reperes', 'origines', 'neolithique', 'ecriture', 'grecs'], geo: ['metropoles', 'mumbai', 'monde', 'contraintes', 'agricole'],
  sciences: ['densite', 'melanges', 'signal', 'matiere', 'mouvement', 'energie']
});
const SUITE_ANNEE = { maths: ['fracalc', 'pourcent', 'proportion', 'angles', 'cercle', 'symetrie', 'volumes', 'hasard', 'mystere'], francais: ['monstres', 'origine', 'phrase', 'poesie', 'conditionnel', 'theatre', 'aventure'], histoire: ['rome', 'monotheisme', 'empire', 'chretiens', 'soie'], geo: ['littoraux'], sciences: ['aliments', 'vivant', 'fleurs', 'terre', 'evolution', 'climat'] };
/* Notions qui servent à l'échelle des niveaux : liste inchangée, pour qu'un niveau atteint ne baisse pas quand le jeu gagne des notions. */
const NIVEAU_BASE = { maths: ['calcul', 'fractions', 'aires', 'droites', 'decimaux', 'grands', 'priorites', 'division', 'durees'], francais: ['present', 'imparfait', 'passecompose', 'recit', 'sujet', 'complements', 'mots', 'lecture', 'nature', 'accords', 'homophones'], geo: ['monde', 'contraintes', 'agricole'], sciences: ['matiere', 'densite', 'melanges', 'energie', 'signal'] };

/* Niveau 4 : le programme de l'année, en plus exigeant (plusieurs étapes, pièges). HORS_ANNEE : questions qui le dépassent, gardées pour ne rien décaler, mais plus jamais posées. Clé « niveau.numéro ». */
const HORS_ANNEE = { 'maths.grands': ['4.0'], 'maths.pourcent': ['4.0'], 'maths.aires': ['4.0'], 'maths.hasard': ['4.0'], 'maths.mystere': ['4.0'], 'maths.vitesse': ['3.1', '3.2'] };
{
  const plus4 = (id, ...g) => { const s = MATHS.find(x => x.id === id); s.q[4] = s.q[4] || []; s.q[4].push(...g); }, H = (a, b) => `${Math.floor(a / 60) % 24} h ${String(a % 60).padStart(2, '0')}`;
  plus4('grands',
    h => { const a = h.n(12, 68) * 10000 + h.n(1, 9) * 1000 + h.n(10, 49) * 10, b = h.n(2, 3), c = h.n(2, 5), r = a + b * 10000 + c * 100; return num(`Une ville a ${fr(a)} habitants. Une autre en a <b>${b} dizaines de mille et ${c} centaines</b> de plus. Combien a-t-elle d’habitants ?`, r, `${b} dizaines de mille = ${fr(b * 10000)}. ${c} centaines = ${c * 100}. Donc ${fr(a)} + ${fr(b * 10000)} + ${c * 100} = ${fr(r)}.`); },
    h => { const n = h.n(3, 9) * 1000 + h.n(10, 99), p = 24; return num(`Un cinéma a vendu ${fr(n)} billets. On les range par paquets de 100. Combien de paquets <b>complets</b> obtient-on ?`, Math.floor(n / 100), `${fr(n)} = ${Math.floor(n / 100)} × 100 + ${n % 100}. On obtient ${Math.floor(n / 100)} paquets complets. Les ${n % 100} billets qui restent ne remplissent pas un paquet.`); });
  plus4('decimaux',
    h => { const e = h.n(2, 9), x = h.n(1, 4), r = propre(e + x / 10 + 2 * x / 100); return num(`Je suis compris entre ${e} et ${e + 1}. Mon chiffre des dixièmes est ${x}. Mon chiffre des centièmes est <b>le double</b>. Je n’ai pas d’autre chiffre. Qui suis-je ?`, r, `Partie entière : ${e}. Dixièmes : ${x}. Centièmes : 2 × ${x} = ${2 * x}. C’est ${fr(r)}.`); },
    h => { const a = h.n(1, 8), r = propre(a + .1 - .001); return num(`Quel est le plus grand nombre à <b>trois chiffres après la virgule</b> qui soit plus petit que ${fr(propre(a + .1))} ?`, r, `${fr(propre(a + .1))} = ${a},100. Juste avant, au millième près, il y a ${fr(r)}.`); });
  plus4('pourcent',
    h => { const p = h.n(4, 30) * 10, t = h.parmi([10, 20, 30, 50]), l = h.n(3, 9), r = propre(p - p * t / 100 + l); return num(`Un vélo coûte ${p} €. Il est soldé à −${t} %. Il faut ensuite payer ${l} € de livraison. Combien paie-t-on <b>en tout</b>, en euros ?`, r, `Réduction : ${t} % de ${p} = ${fr(propre(p * t / 100))} €. Prix soldé : ${fr(propre(p - p * t / 100))} €. Avec la livraison : ${fr(r)} €.`); },
    h => { const n = h.n(2, 9) * 20, f = n / 2 + n / 10; return num(`Un club a ${n} membres. 60 % sont des filles. <b>La moitié des filles</b> a moins de 12 ans. Combien de filles ont moins de 12 ans ?`, f / 2, `60 % de ${n}, c’est ${f} filles. La moitié de ${f}, c’est ${f / 2}.`); });
  plus4('aires',
    h => { const L = h.n(6, 11), H2 = 3, a = L * H2 - 2, c = h.parmi([5, 6, 8]), r = Math.ceil(a / c); return num(`Un mur mesure ${L} m sur ${H2} m. Il a une fenêtre de 2 m sur 1 m, qu’on ne peint pas. Un pot de peinture couvre ${c} m². Combien de pots faut-il <b>acheter</b> ?`, r, `Aire à peindre : ${L} × ${H2} − 2 × 1 = ${a} m². ${a} ÷ ${c} : ${a % c ? `${r - 1} pots ne suffisent pas, il en faut ${r}` : `il faut exactement ${r} pots`}.`); },
    h => { const c = h.n(4, 12), l = h.n(2, c - 1), L = 2 * c - l; return num(`Un carré de ${c} cm de côté et un rectangle ont <b>le même périmètre</b>. Le rectangle a une largeur de ${l} cm. Quelle est l’<b>aire</b> du rectangle, en cm² ?`, L * l, `Périmètre du carré : 4 × ${c} = ${4 * c} cm. Longueur + largeur = ${2 * c} cm, donc la longueur est ${L} cm. Aire : ${L} × ${l} = ${L * l} cm². Même périmètre ne veut pas dire même aire.`); });
  plus4('hasard',
    h => { const [r, b, p] = h.parmi([[4, 6, 10], [3, 7, 10], [2, 8, 10], [5, 5, 10], [6, 14, 5]]), t = r + b + p, x = propre((r + p) / t * 100); return num(`Un sac contient ${r} billes rouges et ${b} bleues. On <b>ajoute</b> ${p} billes rouges. Quelle est maintenant la probabilité de tirer une rouge, en pourcentage ?`, x, `Il y a maintenant ${r + p} rouges sur ${t} billes. ${r + p} sur ${t}, c’est ${fr(x)} %. Attention : le total a changé lui aussi.`); });
  plus4('mystere',
    h => { const a = h.n(4, 15), k = h.n(2, 5), t = a * (k + 1); return num(`Hugo a <b>${k} fois plus</b> de cartes qu’Inès. À eux deux, ils en ont ${t}. Combien <b>Hugo</b> en a-t-il ?`, a * k, `Inès a 1 part et Hugo ${k} parts : ${k + 1} parts en tout. Une part vaut ${t} ÷ ${k + 1} = ${a}. Hugo en a ${k} × ${a} = ${a * k}.`); },
    h => { const c = h.n(2, 6), g = h.n(3, 9), n = h.n(2, 4), t = n * c + g; return num(`${n} cahiers et un livre coûtent ${t} €. Le livre coûte ${g} €. Combien coûtent <b>${n + 3} cahiers</b>, en euros ?`, (n + 3) * c, `Les ${n} cahiers coûtent ${t} − ${g} = ${t - g} €, donc un cahier coûte ${c} €. ${n + 3} cahiers : ${n + 3} × ${c} = ${(n + 3) * c} €.`); });
  plus4('durees',
    h => { const a = 8 * 60 + h.n(1, 5) * 5, p = h.n(5, 8) * 5, t = h.n(4, 7) * 5, r = a - p - t; return qcm(h, `Le cours commence à ${H(a)}. Il faut ${p} minutes pour se préparer et ${t} minutes de trajet. À quelle heure <b>au plus tard</b> faut-il se lever ?`, H(r), [H(r + 10), H(a - p), H(r - 15)], `${p} + ${t} = ${p + t} minutes. On recule de ${p + t} minutes depuis ${H(a)} : ${H(r)}.`); });
  plus4('vitesse',
    h => { const [v, k, m] = h.parmi([[60, 45, 45], [20, 10, 30], [40, 10, 15], [80, 60, 45], [60, 20, 20]]), a = 9 * 60 + h.n(1, 6) * 5, p = h.n(2, 4) * 5, r = a + m + p; return qcm(h, `Un bus part à ${H(a)}. Il parcourt ${k} km à ${v} km/h, avec <b>un arrêt de ${p} minutes</b>. À quelle heure arrive-t-il ?`, H(r), [H(a + m), H(r + 10), H(a + m - p)], `À ${v} km/h, ${k} km prennent ${m} minutes. Avec l’arrêt : ${m} + ${p} = ${m + p} minutes. ${H(a)} + ${m + p} min = ${H(r)}.`); });
}
