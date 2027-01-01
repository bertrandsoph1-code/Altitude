/* Histoire originale à suivre. faut = nombre de notions apprises et réussies pour ouvrir l'épisode. Une case : [décor, personnages, bulles[[qui, texte]]] */
const HISTOIRE = [
  { titre: 'La lumière de trop', faut: 0, cases: [
    ['nuit', [], [['', 'Collège des Cimes, 1\u202f900 mètres d’altitude. L’observatoire est fermé depuis trente ans.']]],
    ['dortoir', ['bako', 'maude'], [['Bako', 'Maude ! L’observatoire est allumé !'], ['Maude', 'Impossible. Il n’y a plus d’électricité là-haut.']]],
    ['papier', ['leo'], [['Pandy', 'Quelqu’un a glissé ça sous la porte. 12, 24, 36… et la suite a été déchirée.']]] ],
    ecris: 'Raconte en 3 à 5 phrases qui a glissé ce papier, et pourquoi.',
    fin: 'Au dos du papier, trois mots : « Apportez le nombre. »' },
  { titre: 'Le nombre manquant', faut: 1, cases: [
    ['porte', ['maude', 'bako'], [['Maude', '12, 24, 36… On ajoute 12. Le code, c’est 48 !'], ['Bako', 'J’allais le dire. Enfin, presque.']]],
    ['porte', ['leo'], [['Pandy', 'La porte s’ouvre toute seule. J’adore. Passez devant.']]],
    ['horloge', ['sana'], [['Sana', 'Regardez la poussière : il y a des traces de pas. Et elles sont de ce matin.']]] ],
    ecris: 'Décris la salle de l’observatoire à l’imparfait, en 3 à 5 phrases.',
    fin: 'Au fond de la salle, une vieille horloge tourne… à l’envers.' },
  { titre: 'Le carnet de C. V.', faut: 3, cases: [
    ['papier', ['sana'], [['Sana', 'Un carnet ! « Si vous lisez ceci, c’est que j’avais réussi. »'], ['Bako', 'Drôle de phrase. C’est du passé ou du futur ?']]],
    ['papier', ['maude'], [['Maude', 'Plus-que-parfait : c’était fini avant qu’elle écrive. Elle avait donc déjà trouvé quelque chose.']]],
    ['dortoir', ['leo', 'bako'], [['Pandy', 'C’est signé C. V. Ça ne peut pas être un curriculum vitae.'], ['Bako', 'Pandy…']]] ],
    ecris: 'Imagine ce que C. V. avait réussi. Utilise au moins un plus-que-parfait.',
    fin: 'Sur la dernière page, un plan du collège. Une croix marque la salle des professeurs.' },
  { titre: 'Monsieur Bidault a un secret', faut: 5, cases: [
    ['couloir', ['bidault'], [['M. Bidault', 'Moi, me promener la nuit ? Jamais ! Enfin, pas le mardi.']]],
    ['couloir', ['sana', 'maude'], [['Sana', 'Il a trois paires de lunettes sur la tête et de la neige sur ses pantoufles.'], ['Maude', 'Deux indices. Une seule conclusion : il revient de dehors.']]],
    ['nuit', ['leo', 'bidault'], [['M. Bidault', 'Bon, d’accord ! Chaque nuit, je monte nourrir… un chat.'], ['Pandy', 'Un cousin à moi ? Je demande à voir.']]] ],
    ecris: 'Écris le dialogue entre Pandy et le chat. Attention aux tirets et aux guillemets.',
    fin: 'Mais M. Bidault ne possède pas la clé de l’observatoire. Alors, qui allume la lumière ?' },
  { titre: 'Trois courts, trois longs', faut: 8, cases: [
    ['signal', ['bako'], [['Bako', 'Là, sur la montagne d’en face ! Une lampe clignote.']]],
    ['signal', ['maude', 'sana'], [['Maude', 'Trois courts, trois longs, trois courts. C’est un SOS en morse !'], ['Sana', 'Non, attends. Il y a d’autres lettres après.']]],
    ['papier', ['leo'], [['Pandy', 'J’ai tout noté avec la patte, alors soyez indulgents : « C, E, L, E, S, T, E. »']]] ],
    ecris: 'Raconte la scène au passé simple, en commençant par « Soudain ».',
    fin: 'Céleste. C comme dans C. V.' },
  { titre: 'Céleste répond', faut: 12, cases: [
    ['horloge', ['sana'], [['Sana', 'Céleste Vautrin, élève ici il y a trente ans. Elle avait construit la lampe pour parler avec l’autre vallée.']]],
    ['signal', ['bako', 'maude'], [['Bako', 'Et personne ne lui a jamais répondu ?'], ['Maude', 'Jusqu’à ce soir. À toi la lampe, Bako !']]],
    ['signal', ['leo'], [['Pandy', 'Elle répond ! « Bravo. Il vous reste à trouver pourquoi l’horloge tourne à l’envers. »']]] ],
    ecris: 'Écris la réponse de l’équipe à Céleste, avec au moins une phrase qui commence par « Si ».',
    fin: 'Fin de la saison 1. L’horloge, elle, vient de s’arrêter.' }
];
