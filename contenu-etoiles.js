'use strict';
/* Étoiles : 4 par notion, jamais perdues. Domaines : les grandes parties de chaque matière. Une notion n'est que dans un domaine ; toute nouvelle notion doit y être ajoutée. */
const ETOILES_NOMS = ['À découvrir', 'Je découvre', 'Je m’entraîne', 'Je sais faire', 'Je maîtrise'];
const DOMAINES = {
  maths: [['Nombres', ['grands', 'decimaux', 'fractions']], ['Calcul', ['calcul', 'priorites', 'division', 'fracalc']], ['Géométrie', ['droites', 'angles', 'cercle', 'symetrie']], ['Grandeurs et mesures', ['durees', 'vitesse', 'aires', 'volumes']], ['Problèmes et données', ['proportion', 'pourcent', 'mystere', 'hasard', 'donnees']]],
  francais: [['Grammaire', ['nature', 'epithete', 'sujet', 'complements', 'phrase']], ['Conjugaison', ['present', 'imparfait', 'passecompose', 'recit', 'conditionnel']], ['Orthographe', ['accords', 'homophones', 'mbp', 'quand', 'doublef']], ['Vocabulaire', ['mots', 'peur', 'merveilleux']], ['Lecture et littérature', ['lecture', 'origine', 'poesie', 'theatre', 'aventure', 'monstres', 'odyssee']]],
  histoire: [['Méthode', ['reperes']], ['Préhistoire et premiers États', ['origines', 'neolithique', 'ecriture']], ['Grecs, Romains, Hébreux', ['grecs', 'rome', 'monotheisme']], ['L’empire romain et le monde', ['empire', 'chretiens', 'soie']]],
  geo: [['Habiter le monde', ['monde']], ['Campagnes et espaces difficiles', ['contraintes', 'agricole']], ['Villes et littoraux', ['metropoles', 'mumbai', 'littoraux']]],
  sciences: [['Matière', ['matiere', 'densite', 'melanges']], ['Énergie, signal, mouvement', ['energie', 'signal', 'mouvement']], ['Le vivant', ['vivant', 'fleurs', 'evolution', 'aliments', 'puberte']], ['La Terre', ['terre', 'climat']]],
  anglais: [['Reading', ['inference', 'figurative']], ['Writing', ['punctuation', 'sentences']], ['Grammar', ['tenses']], ['Words', ['spelling', 'disguise', 'vocabulary']]]
};
/* Crocs d'un exercice en plus, par bonne réponse. defi : notion encore difficile pour l'enfant ; cours : en apprentissage ; su : déjà réussie.
   Par notion et par jour : « plein » réponses payées en entier, puis « plein » à moitié, puis plus rien. releve : notion défi amenée à 3 étoiles, une seule fois. */
const PAIE = { defi: 6, cours: 2, su: 1, plein: 10, releve: 50, mission: { defi: 3, cours: 1, su: 1 }, correction: 2 };
/* Repères pour les parents : les quatre positions du livret scolaire, d'après la maîtrise moyenne des notions travaillées d'un domaine (0 à 100). */
const LIVRET = [[0, 'non atteints'], [35, 'partiellement atteints'], [65, 'atteints'], [88, 'dépassés']];
const LIVRET_ASSEZ = 8; // réponses nécessaires dans le domaine pour donner une position
