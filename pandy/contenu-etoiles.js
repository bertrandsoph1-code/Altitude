'use strict';
/* Étoiles : 4 par notion, jamais perdues. Domaines : les grandes parties de chaque matière. Une notion n'est que dans un domaine ; toute nouvelle notion doit y être ajoutée. */
const ETOILES_NOMS = ['À découvrir', 'Je découvre', 'Je m’entraîne', 'Je sais faire', 'Je maîtrise'];
const DOMAINES = {
  maths: [['Nombres', ['grands', 'decimaux', 'fractions', 'fractions2', 'multiples']], ['Calcul', ['mental', 'calcul', 'multiplication', 'division']], ['Géométrie', ['geometrie', 'angles', 'symetrie']], ['Grandeurs et mesures', ['mesures', 'durees', 'aires']], ['Problèmes et données', ['problemes', 'proportion', 'donnees', 'motifs']]],
  francais: [['Grammaire', ['phrase', 'nature', 'sujet', 'complements']], ['Conjugaison', ['present', 'imparfait', 'futur', 'passecompose', 'verbesy']], ['Orthographe', ['accords', 'homophones']], ['Vocabulaire', ['mots']], ['Lecture', ['lecture']]],
  histoire: [['Méthode', ['reperes']], ['Le Moyen Âge', ['moyenage', 'rois']], ['De la Renaissance à la Révolution', ['renaissance', 'explorations', 'revolution']]],
  geo: [['Se nourrir et se déplacer', ['nourrir', 'deplacer']], ['Un monde relié, mais inégal', ['inegalites', 'internet']]],
  sciences: [['Matière et mesures', ['mesures', 'volume', 'melanges']], ['Lumière et météo', ['ombres', 'meteo']], ['Le vivant', ['vivant', 'ecosysteme', 'cerveau', 'puberte']], ['Objets techniques', ['objets']]],
  anglais: [['Reading', ['mainidea', 'reading']], ['Writing', ['sentences']], ['Grammar', ['nouns', 'present', 'be', 'past', 'questions']], ['Words', ['words', 'wordplay', 'spelling', 'longvowels']]]
};
/* Crocs d'un exercice en plus, par bonne réponse. defi : notion encore difficile pour l'enfant ; cours : en apprentissage ; su : déjà réussie.
   Par notion et par jour : « plein » réponses payées en entier, puis « plein » à moitié, puis plus rien. releve : notion défi amenée à 3 étoiles, une seule fois. */
const PAIE = { defi: 6, cours: 2, su: 1, plein: 10, releve: 50, mission: { defi: 3, cours: 1, su: 1 }, correction: 2 };
/* Repères pour les parents : les quatre positions du livret scolaire, d'après la maîtrise moyenne des notions travaillées d'un domaine (0 à 100). */
const LIVRET = [[0, 'non atteints'], [35, 'partiellement atteints'], [65, 'atteints'], [88, 'dépassés']];
const LIVRET_ASSEZ = 8; // réponses nécessaires dans le domaine pour donner une position
