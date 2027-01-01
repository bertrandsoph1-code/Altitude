'use strict';
/* Saison 2 : « L'horloge arrêtée ». Un chapitre s'ouvre par boss battu, une fois la saison 1 terminée.
   { titre, cases, choix: [[texte, cases], [texte, cases]], fin } ; une case = [décor, personnages, bulles[[qui, texte]]]. Les deux choix mènent à la même suite. */
const NOM_SAISON2 = 'L’horloge arrêtée';
Object.assign(PERSO, {
  celeste: `<path d="M-60 104Q-56 50-18 42h36Q56 50 60 104z" fill="#2a5bd7"/><path d="M-20 44q20 18 40 0l6 20q-26 16-52 0z" fill="#ffd21f"/><path d="M-32-14Q-30 30-14 40L0 46 14 40Q30 30 32-14z" fill="#f0c49c"/><path d="M-36 8Q-46-46 0-46T36 8L28-16Q4-20-8-30-16-14-28-12z" fill="#d9dbe3"/><path d="M-36 8q-10 20 0 34M36 8q10 20 0 34" fill="none" stroke="#d9dbe3" stroke-width="10"/>${yeux(2)}<path d="M0 6l-4 10 7 1M-12 25q12 9 24 0" fill="none" stroke-width="3"/>`,
  chat: `<path d="M-46 104Q-50 54-24 40h48Q50 54 46 104z" fill="#33406b"/><path d="M-38-8L-44-50-16-34h32L44-50 38-8Q40 34 0 40-40 34-38-8z" fill="#33406b"/><path d="M-26-6q12-10 20 2-8 10-20-2zM26-6q-12-10-20 2 8 10 20-2z" fill="#ffd21f"/><path d="M-15-8v8M15-8v8" stroke-width="3.5"/><path d="M-5 12H5L0 18zM0 18q-8 10-14 4M0 18q8 10 14 4M-20 14l-28-6M-20 18l-28 4M20 14l28-6M20 18l28 4" fill="none" stroke-width="3"/><path d="M-26 44q26 14 52 0" fill="none" stroke="#e0233f" stroke-width="8"/><circle cy="58" r="11" fill="#ffd21f"/><circle cy="58" r="3.5" fill="#120d24"/>`
});
Object.assign(DECOR, {
  rouages: `<path d="M0 0H300V200H0z" fill="#5a2a6b"/><path d="M0 0H300V200H0z" fill="url(#trame)"/><g stroke="${ENCRE}" stroke-width="6"><circle cx="78" cy="76" r="52" fill="none" stroke="#ffd21f" stroke-width="22" stroke-dasharray="17 10"/><circle cx="78" cy="76" r="44" fill="#ffd21f"/><circle cx="78" cy="76" r="14" fill="#5a2a6b"/><circle cx="214" cy="52" r="34" fill="none" stroke="#f26a1b" stroke-width="18" stroke-dasharray="14 9"/><circle cx="214" cy="52" r="28" fill="#f26a1b"/><circle cx="214" cy="52" r="9" fill="#5a2a6b"/><circle cx="160" cy="138" r="25" fill="none" stroke-dasharray="8 8" stroke="#fff"/></g>`,
  tunnel: `<path d="M0 0H300V200H0z" fill="#253057"/><path d="M0 0L60 20 120 4 180 22 240 6 300 20V0z" fill="#4b5c96"/><path d="M150 40q64 0 64 70v90H86v-90q0-70 64-70z" fill="#120d24" stroke="${ENCRE}" stroke-width="6"/><path d="M150 72q34 0 34 44v84h-68v-84q0-44 34-44z" fill="#2b3a7a"/><circle cx="150" cy="128" r="13" fill="#fff3b8"/><path d="M150 128L96 200h108z" fill="#ffd21f" opacity=".35"/><path d="M34 60l10 34 10-34zM250 56l10 40 10-40zM70 40l7 24 7-24z" fill="#a9dcf7" stroke="${ENCRE}" stroke-width="4"/>`,
  vallee: `<path d="M0 0H300V200H0z" fill="#f26a1b"/><circle cx="150" cy="96" r="44" fill="#ffd21f"/>${MONT(50, 40, 120, '#7a3a78', '#5b2b5e', 1)}${MONT(256, 52, 120, '#7a3a78', '#5b2b5e', 1)}<path d="M0 150Q150 112 300 150V200H0z" fill="#fff"/><g stroke="${ENCRE}" stroke-width="4"><path d="M176 142v-24l20-16 20 16v24z" fill="#a33a14"/><path d="M168 122l28-24 28 24" fill="none" stroke="#fff" stroke-width="8"/><path d="M190 142v-14h12v14z" fill="#ffd21f"/></g>`,
  lumiere: `<path d="M0 0H300V200H0z" fill="#17204d"/><path d="M70 92L300 20V70zM230 96L0 30V76z" fill="#ffd21f" opacity=".45"/><path d="M150 60l8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2z" fill="#fff3b8"/>${MONT(62, 92, 100, '#4b5c96', '#33406b', 1)}${MONT(238, 96, 100, '#4b5c96', '#33406b', 1)}${COUPOLE(62, 100, .7, 0)}${COUPOLE(238, 104, .7, 0)}<g fill="#fff"><circle cx="40" cy="20" r="2.5"/><circle cx="120" cy="30" r="2"/><circle cx="190" cy="16" r="2.5"/><circle cx="268" cy="96" r="2"/></g>`
});
const SAISON2 = [
  { titre: 'Minuit moins trois', cases: [
    ['horloge', ['sana'], [['', 'L’horloge ne tourne plus. Ses aiguilles sont bloquées à 23 h 57.'], ['Sana', 'Trois minutes avant minuit. Ce n’est pas une panne, c’est un message.']]],
    ['papier', ['maude'], [['Maude', 'Derrière le cadran, il y a une trappe. Et dessus, c’est écrit : « Il me manque une dent. »'], ['Bako', 'Une horloge avec des dents ? Je passe mon tour.']]] ],
    choix: [
      ['Ouvrir la trappe tout de suite', [['rouages', ['bako'], [['Bako', 'C’est plein de roues dentées ! Ah… « une dent ». J’avais compris. Enfin, maintenant.']]], ['rouages', ['leo'], [['Léo', 'Regardez, là : un trou rond, tout propre, sans poussière. Une roue a été enlevée il n’y a pas longtemps.']]]]],
      ['Demander à Monsieur Bidault', [['couloir', ['bidault'], [['M. Bidault', 'Une dent ? J’en ai trente-deux, merci. Oh… vous parlez de l’horloge. C’est une roue dentée, voyons !']]], ['couloir', ['sana'], [['Sana', 'Il a rougi. Il sait quelque chose. Et il a des poils de chat sur sa veste.']]]]]
    ],
    fin: 'Une roue dentée a disparu. Et quelqu’un, au collège, a un chat.' },
  { titre: 'Un collier très précieux', cases: [
    ['couloir', ['chat'], [['', 'Le chat de Monsieur Bidault s’appelle Pendule. Il dort, il mange, et il ne se laisse pas caresser.'], ['Bako', 'Attendez. Regardez sa médaille.']]],
    ['couloir', ['maude', 'chat'], [['Maude', 'Ce n’est pas une médaille. Douze dents, en laiton : c’est la roue de l’horloge !']]] ],
    choix: [
      ['L’attirer avec une sardine', [['dortoir', ['bako', 'chat'], [['Bako', 'Viens, Pendule… Regarde la belle sardine…'], ['', 'Le chat prend la sardine. Et il s’en va. Avec la roue.']]], ['couloir', ['leo'], [['Léo', 'Entre félins, je vous le dis : il nous invite à le suivre.']]]]],
      ['Le suivre sans faire de bruit', [['nuit', ['chat'], [['', 'Pendule traverse la cour, dans la neige, sans se presser.'], ['Sana', 'Il se retourne pour vérifier qu’on est là. Ce chat nous guide.']]], ['couloir', ['bako'], [['Bako', 'On suit un chat, la nuit, dans la neige. Tout va bien.']]]]]
    ],
    fin: 'Pendule gratte derrière l’observatoire. Sous la neige, il y a une porte.' },
  { titre: 'Le tunnel sous la neige', cases: [
    ['tunnel', ['leo'], [['', 'La porte ouvre sur un tunnel. L’air sent la pierre froide et, bizarrement, le chocolat.'], ['Léo', 'Je passe devant. J’ai une crinière, ça tient chaud.']]],
    ['tunnel', ['sana', 'bako'], [['Sana', 'Deux chemins. À gauche, un courant d’air. À droite, des rails.'], ['Bako', 'Et Pendule ? Il a disparu. Merci, Pendule.']]] ],
    choix: [
      ['Suivre le courant d’air', [['tunnel', ['maude'], [['Maude', 'L’air bouge : il y a donc une sortie. C’est logique.']]], ['tunnel', ['leo'], [['', 'Le vent éteint la lampe. Dans le noir, deux yeux jaunes s’allument.'], ['Léo', 'Pendule ! Tu m’as fait vieillir de trois ans.']]]]],
      ['Suivre les rails', [['tunnel', ['bako'], [['Bako', 'Un wagonnet ! On monte ? On monte !'], ['', 'Le wagonnet grince, accélère, et tout le monde crie. Surtout Léo.']]], ['tunnel', ['sana'], [['Sana', 'On a parcouru 600 mètres en une minute. C’est du 36 kilomètres à l’heure. J’ai compté.']]]]]
    ],
    fin: 'Au bout du tunnel, une lumière orange. Ce n’est plus leur vallée.' },
  { titre: 'De l’autre côté', cases: [
    ['vallee', ['maude'], [['', 'Une petite maison fume au milieu de la neige. Sur la porte, deux lettres : C. V.'], ['Maude', 'C’est ici. Trente ans de mystère, et il y a une sonnette.']]],
    ['vallee', ['celeste', 'chat'], [['Céleste', 'Vous voilà enfin. Pendule met toujours un temps fou.'], ['Bako', 'Elle a dit « enfin » ?']]] ],
    choix: [
      ['Lui faire confiance et tout raconter', [['vallee', ['celeste'], [['Céleste', 'Vous avez lu le carnet, décodé le morse et suivi un chat. Je n’espérais pas mieux.']]], ['vallee', ['sana'], [['Sana', 'C’était un test ? Depuis le début ?'], ['', 'Céleste sourit et pose cinq tasses de chocolat sur la table.']]]]],
      ['Lui poser une question piège', [['vallee', ['sana', 'celeste'], [['Sana', 'Si vous êtes Céleste, quel était le code de la porte ?'], ['Céleste', 'Quarante-huit. Douze, vingt-quatre, trente-six… C’est moi qui l’ai choisi, j’avais votre âge.']]], ['vallee', ['bako'], [['Bako', 'C’est elle. Et ça sent le chocolat. Deux bonnes nouvelles.']]]]]
    ],
    fin: '« L’horloge ne compte pas les heures, dit Céleste. Elle compte à rebours. »' },
  { titre: 'Le compte à rebours', cases: [
    ['papier', ['celeste'], [['Céleste', 'Une fois tous les trente ans, une étoile passe exactement entre nos deux sommets. L’horloge tourne à l’envers pour l’attendre.'], ['Maude', 'Et elle s’est arrêtée trois minutes avant.']]],
    ['rouages', ['sana'], [['Sana', 'L’étoile passe quand ?'], ['', 'Céleste regarde par la fenêtre. « Ce soir. »']]] ],
    choix: [
      ['Réparer l’horloge d’abord', [['rouages', ['maude', 'bako'], [['Maude', 'Doucement… encore un cran…'], ['Bako', 'CLIC ! J’adore ce bruit.']]], ['horloge', ['leo'], [['Léo', 'Elle repart. À l’envers, bien sûr. Trois minutes. Courez !']]]]],
      ['Rallumer les deux lampes d’abord', [['signal', ['bako'], [['Bako', 'La lampe de Céleste répond à la nôtre. Les deux sommets se parlent !']]], ['rouages', ['sana'], [['Sana', 'Et maintenant, la roue. Pendule, rends-nous ton collier, s’il te plaît.'], ['', 'Pour la première fois, le chat se laisse faire.']]]]]
    ],
    fin: 'Trois. Deux. Une. Les aiguilles se rejoignent sur minuit.' },
  { titre: 'Minuit', cases: [
    ['lumiere', [], [['', 'L’étoile se glisse entre les deux sommets. Les deux faisceaux se croisent exactement dessus.']]],
    ['lumiere', ['celeste'], [['Céleste', 'Il y a trente ans, j’étais seule pour la voir. Ce soir, nous sommes six. Enfin, sept, avec Pendule.']]],
    ['couloir', ['bidault'], [['M. Bidault', 'Hum. Comme gardien du chat, je déclare l’observatoire officiellement rouvert. Il appartient à ses élèves.']]] ],
    choix: [
      ['L’appeler « l’observatoire Céleste »', [['lumiere', ['celeste'], [['Céleste', 'Mon nom sur un observatoire ? Je vais devoir m’asseoir.'], ['Léo', 'Attention, pas sur le chat.']]]]],
      ['L’appeler « l’observatoire Pendule »', [['lumiere', ['chat'], [['', 'Pendule bâille. C’est sa façon de dire merci.'], ['Bako', 'Un observatoire au nom d’un chat. Notre collège est le meilleur du monde.']]]]]
    ],
    fin: 'Fin de la saison 2. Mais sur le cadran, une petite aiguille, que personne n’avait vue, se met à tourner.' }
];
