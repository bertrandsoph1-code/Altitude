'use strict';
/* Personnages, tenues complètes et accessoires qui existent en 3D. Léger : chargé partout. Les modèles sont dans perso3d.js, chargé à l'ouverture de « Mon perso ».
   PERSOS : id -> [nom, prix, humain (choix de la teinte de peau), visage [x, y, largeur, hauteur] en % de l'image]. */
const DOSSIER3D = '../';
const PERSOS = {
  garcon: ['Garçon', 0, 1, [17.1, 13.7, 65.9, 40.6]], fille: ['Fille', 0, 1, [17.1, 13.7, 65.9, 40.6]], loup: ['Loup', 0, 0, [15.9, 15.5, 68.3, 39.9]], aigle: ['Aigle', 0, 0, [15.9, 13.7, 68.3, 40.6]],
  comete: ['Comète', null, 1, [17.1, 13.7, 65.9, 40.6]], ninja: ['Ninja', null, 1, [17.1, 13.7, 65.9, 40.6]], dino: ['Dino', null, 1, [14.7, 13.7, 70.7, 42.5]],
  renard: ['Renard', null, 0, [15.9, 15.5, 68.3, 39.9]], eclipse: ['Éclipse', null, 1, [17.1, 13.7, 65.9, 40.6]], robot: ['Robot', null, 0, [17.1, 13.7, 65.9, 40.6]]
};
const LOOKS = { base: ['Tenue de base', 0], street: ['Street', 160], pilote: ['Pilote', 180], espace: ['Explorateur de l’espace', 280], prestige1: ['Ombre d’argent', 1200, 2], prestige2: ['Dino cosmique', 2000, 4], prestige3: ['Robot néon', 3000, 6], prestige4: ['Maître du givre', 4000, 8], prestige5: ['Légende dorée', 5500, 10] }; // troisième valeur : prestige demandé avant de pouvoir l'acheter
/* Personnages à débloquer, dans cet ordre : jours validés demandés depuis le précédent, et au moins une notion maîtrisée ou confirmée entre-temps. */
const DEBLOQUE = { ordre: ['dino', 'robot', 'eclipse', 'ninja', 'renard', 'comete'], jours: [5, 5, 5, 5, 5, 5] };
const ARTICLES3D = ['baskets', 'bottes', 'cargo', 'eclair', 'maillot', 'explorateur', 'glace', 'casquette', 'bonnet', 'couronne', 'lunettes', 'ski', 'sac', 'cape', 'ailes', 'ballon', 'lampe'];
/* Accessoires propres à un personnage : [nom, emplacement, prix, (dessin), prestige demandé avant de pouvoir l'acheter, personnage]. Visibles seulement sur lui, jamais perdus ailleurs. Hors boîte mystère. */
const PROPRES3D = {
  'garcon-medaille': ['Médaille de champion', 'cou', 80, '', 1, 'garcon'],
  'garcon-skate': ['Skate orange', 'main', 150, '', 3, 'garcon'],
  'garcon-guitare': ['Guitare électrique', 'dos', 260, '', 5, 'garcon'],
  'garcon-audio': ['Casque audio', 'tete', 400, '', 7, 'garcon'],
  'garcon-drone': ['Petit drone', 'ami', 600, '', 9, 'garcon'],
  'fille-foulard': ['Écharpe étoilée', 'cou', 80, '', 1, 'fille'],
  'fille-photo': ['Appareil photo', 'main', 150, '', 3, 'fille'],
  'fille-papillon': ['Ailes de papillon', 'dos', 260, '', 5, 'fille'],
  'fille-chat': ['Casque à oreilles de chat', 'tete', 400, '', 7, 'fille'],
  'fille-etoile': ['Étoile filante', 'ami', 600, '', 9, 'fille'],
  'loup-croc': ['Collier de la meute', 'cou', 80, '', 1, 'loup'],
  'loup-lune': ['Boule de lune', 'main', 150, '', 3, 'loup'],
  'loup-nuit': ['Cape de la nuit', 'dos', 260, '', 5, 'loup'],
  'loup-croissant': ['Diadème de lune', 'tete', 400, '', 7, 'loup'],
  'loup-louveteau': ['Louveteau', 'ami', 600, '', 9, 'loup'],
  'renard-echarpe': ['Écharpe d’automne', 'cou', 80, '', 1, 'renard'],
  'renard-carte': ['Carte au trésor', 'main', 150, '', 3, 'renard'],
  'renard-camp': ['Sac de campeur', 'dos', 260, '', 5, 'renard'],
  'renard-chapeau': ['Chapeau d’aventurier', 'tete', 400, '', 7, 'renard'],
  'renard-herisson': ['Hérisson', 'ami', 600, '', 9, 'renard'],
  'aigle-plumes': ['Collier de plumes', 'cou', 80, '', 1, 'aigle'],
  'aigle-longuevue': ['Longue-vue', 'main', 150, '', 3, 'aigle'],
  'aigle-ailes': ['Grandes ailes d’aigle', 'dos', 260, '', 5, 'aigle'],
  'aigle-aviateur': ['Casque d’aviateur', 'tete', 400, '', 7, 'aigle'],
  'aigle-aiglon': ['Aiglon', 'ami', 600, '', 9, 'aigle'],
  'comete-amulette': ['Amulette stellaire', 'cou', 80, '', 1, 'comete'],
  'comete-orbe': ['Étoile d’énergie', 'main', 150, '', 3, 'comete'],
  'comete-fusees': ['Fusées jumelles', 'dos', 260, '', 5, 'comete'],
  'comete-ronde': ['Couronne d’étoiles', 'tete', 400, '', 7, 'comete'],
  'comete-comete': ['Mini-comète', 'ami', 600, '', 9, 'comete'],
  'eclipse-soleil': ['Collier soleil', 'cou', 80, '', 1, 'eclipse'],
  'eclipse-globe': ['Globe d’éclipse', 'main', 150, '', 3, 'eclipse'],
  'eclipse-disque': ['Disque solaire', 'dos', 260, '', 5, 'eclipse'],
  'eclipse-diademe': ['Diadème solaire', 'tete', 400, '', 7, 'eclipse'],
  'eclipse-soleil2': ['Petit soleil', 'ami', 600, '', 9, 'eclipse'],
  'robot-noeud': ['Nœud papillon néon', 'cou', 80, '', 1, 'robot'],
  'robot-manette': ['Manette de jeu', 'main', 150, '', 3, 'robot'],
  'robot-cle': ['Clé à remonter', 'dos', 260, '', 5, 'robot'],
  'robot-parabole': ['Parabole', 'tete', 400, '', 7, 'robot'],
  'robot-mini': ['Mini-robot', 'ami', 600, '', 9, 'robot'],
  'ninja-echarpe': ['Longue écharpe', 'cou', 80, '', 1, 'ninja'],
  'ninja-eventail': ['Éventail', 'main', 150, '', 3, 'ninja'],
  'ninja-parchemin': ['Parchemin géant', 'dos', 260, '', 5, 'ninja'],
  'ninja-paille': ['Chapeau de paille', 'tete', 400, '', 7, 'ninja'],
  'ninja-grenouille': ['Grenouille', 'ami', 600, '', 9, 'ninja'],
  'dino-fossile': ['Collier fossile', 'cou', 80, '', 1, 'dino'],
  'dino-oeuf': ['Œuf mystère', 'main', 150, '', 3, 'dino'],
  'dino-plaques': ['Plaques de stégosaure', 'dos', 260, '', 5, 'dino'],
  'dino-volcan': ['Chapeau volcan', 'tete', 400, '', 7, 'dino'],
  'dino-bebe': ['Bébé dino', 'ami', 600, '', 9, 'dino']
};
Object.assign(TENUES, PROPRES3D);
/* Passage à la 3D, une seule fois par progression : ce qui n'existe plus est remboursé au prix payé, le reste est gardé. */
function passage3D(st) {
  if (st.p3 && PERSOS[st.av]?.[1] === null && !(st.poss || []).includes('a:' + st.av)) st.poss = [...st.poss || [], 'a:' + st.av]; // choisi au premier écran de la v11 : il le garde
  if (st.p3) return; st.p3 = 1; if (!st.sk) return;
  const perdu = c => { const [t, id] = c.split(':'); return t === 'a' ? !PERSOS[id] || PERSOS[id][1] === 0 : t === 't' && !ARTICLES3D.includes(id) && !PROPRES3D[id]; }, prix = c => { const [t, id] = c.split(':'); return t === 'a' ? AVATARS[id]?.[1] || 0 : TENUES[id]?.[2] || 0; };
  if (st.av && PERSOS[st.av]?.[1] === null && !(st.poss || []).includes('a:' + st.av)) st.poss = [...st.poss || [], 'a:' + st.av]; // déjà utilisé : il reste à lui
  if ((st.poss || []).includes('a:dragon')) st.poss = [...st.poss, 'a:dino']; // le dragon devient le dino, en plus du remboursement
  const L = (st.poss || []).filter(perdu), n = L.reduce((a, c) => a + prix(c), 0), ancien = st.av && !PERSOS[st.av] ? AVATARS[st.av]?.[0] : '';
  st.poss = (st.poss || []).filter(c => !perdu(c)); st.crocs = (st.crocs || 0) + n;
  st.tenue = Object.fromEntries(Object.entries(st.tenue || {}).filter(([, id]) => ARTICLES3D.includes(id)));
  if (st.av) st.neuf3d = { n, ancien }; if (!PERSOS[st.av]) delete st.av;
}
