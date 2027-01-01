'use strict';
/* Anglais, CM1. Consignes et explications en français, phrases en anglais britannique. Textes originaux.
   Programme de langues vivantes du cours moyen, BO n° 12 du 19/03/2026, appliqué en CM1 à la rentrée 2026 (niveau A1). Le passé va au-delà : c'est un défi.
   Niveau 1 = déjà vu (CE2), 2 = CM1, 3 = solide, 4 = défi. Ne pas changer les id ni l'ordre des questions. */
const EXTRAIT = t => `<p class="extrait" lang="en">${t}</p>`, EN = t => `<b lang="en">${t}</b>`;
const REPARE = (phrase, faux, rep, exp) => W(`Un mot est faux. Relis, puis écris <b>seulement ce mot</b>, corrigé.${EXTRAIT(phrase)}`, rep, `On écrit ${EN(phrase.replace(faux, rep))}. ${exp}`);
const ANGLAIS_CM1 = [
{ id: 'reading', titre: 'Lire une histoire en anglais', indice: 'Ne traduis pas tout. Cherche qui, où et quand, puis le mot qui prouve ta réponse.',
  lecon: [
    ['Tu n’as pas besoin de tout comprendre', 'Lis une première fois sans t’arrêter. Beaucoup de mots ressemblent au français ou se devinent grâce à la phrase : ' + EN('The elephant drinks water') + '.', ''],
    ['Les petits mots changent tout', EN('but') + ' annonce un contraire. ' + EN('never') + ' veut dire jamais. ' + EN('only') + ' veut dire seulement. Un lecteur pressé les saute, et il se trompe !', D.tableau([['but', 'mais'], ['never', 'jamais'], ['only', 'seulement'], ['because', 'parce que']])],
    ['Prouve-le', 'Avant de valider, montre du doigt le mot du texte qui donne la réponse. Pas de preuve ? Relis.', '']
  ],
  autre: ['Comme un détective', 'Un texte en anglais, c’est une scène à fouiller. Tu relèves les indices que tu connais (un lieu, une couleur, un nombre), et tu les relies. Les mots inconnus attendront.', ''],
  q: { 1: [
    Q(EXTRAIT('Lucy has a small brown dog. His name is Biscuit.') + 'Qui est Biscuit ?', 'le chien de Lucy', ['le frère de Lucy', 'un gâteau', 'le chat de Lucy'], '« Dog » veut dire chien, et « his name » parle de lui.'),
    Q(EXTRAIT('It is cold today. Ben puts on his hat and his gloves.') + 'Quel temps fait-il ?', 'Il fait froid.', ['Il fait chaud.', 'Il pleut.', 'Il fait nuit.'], '« Cold » veut dire froid. Le bonnet et les gants le confirment.'),
    Q(EXTRAIT('Anna likes apples, but she doesn’t like bananas.') + 'Que n’aime pas Anna ?', 'les bananes', ['les pommes', 'les deux', 'elle aime tout'], '« But » annonce le contraire : she doesn’t like bananas.')
  ], 2: [
    Q(EXTRAIT('Tom gets up at seven. He has breakfast, then he walks to school with his sister.') + 'Comment Tom va-t-il à l’école ?', 'à pied', ['en bus', 'à vélo', 'en voiture'], '« He walks » : il marche.'),
    Q(EXTRAIT('There are four cakes on the table. Three are chocolate. Only one is lemon, and it is for Grandma.') + 'Pour qui est le gâteau au citron ?', 'pour la grand-mère', ['pour trois enfants', 'pour personne', 'pour le chocolatier'], '« Only one is lemon, and it is for Grandma. »'),
    Q(EXTRAIT('Mia never eats meat. At the party, she takes the cheese sandwich.') + 'Pourquoi Mia prend-elle le sandwich au fromage ?', 'Elle ne mange jamais de viande.', ['Elle n’a pas faim.', 'Elle mange toujours de la viande.', 'Il n’y a pas de pain.'], '« Never » veut dire jamais. Ce petit mot donne toute la réponse.'),
    Q(EXTRAIT('“Be quiet!” says Dad. “The baby is sleeping.”') + 'Pourquoi faut-il se taire ?', 'Le bébé dort.', ['Le bébé chante.', 'Papa dort.', 'Papa téléphone.'], '« The baby is sleeping » : le bébé est en train de dormir.')
  ], 3: [
    Q(EXTRAIT('Jack opens his bag. No lunch box. He looks at the clock, then at his friend’s big sandwich.') + 'Quel est le problème de Jack ?', 'Il a oublié son repas.', ['Il a perdu sa montre.', 'Il n’aime pas son ami.', 'Il est en avance.'], '« No lunch box » : la boîte du déjeuner n’est pas là. Le texte ne dit pas « oublié », tu le devines.'),
    Q(EXTRAIT('The old lady smiles at the empty chair. “Good morning, Arthur,” she says. The cat jumps down from the curtain.') + 'Qui est sûrement Arthur ?', 'le chat', ['un enfant', 'la chaise', 'le facteur'], 'La chaise est vide, puis le chat descend du rideau. C’est à lui qu’elle parlait.'),
    Q(EXTRAIT('Every Saturday, Sam plays football. Today is Saturday, but his boots are still clean.') + 'Que comprend-on ?', 'Sam n’a pas encore joué.', ['Sam a déjà joué.', 'Sam déteste le football.', 'Nous sommes dimanche.'], '« Still clean » : encore propres. S’il avait joué, elles seraient sales.')
  ], 4: [
    Q(EXTRAIT('“I am not scared of spiders,” says Max from the top of the wardrobe.') + 'Que comprend-on ?', 'Max a très peur.', ['Max range ses vêtements.', 'Max adore les araignées.', 'Max est une araignée.'], '« From the top of the wardrobe » : il parle du haut de l’armoire. Son geste contredit ses paroles.'),
    Q(EXTRAIT('The sign says: “Do not feed the ducks.” The ducks are bigger than the dogs.') + 'Que suggère la deuxième phrase ?', 'Personne ne respecte le panneau.', ['Les chiens ont faim.', 'Les canards savent lire.', 'Le panneau est neuf.'], '« Feed » veut dire nourrir. Des canards si gros mangent sûrement beaucoup trop.')
  ] } },
{ id: 'words', titre: 'Des mots pour tout dire', indice: 'Cherche un mot de la même famille, ou élimine ceux que tu connais déjà.',
  lecon: [
    ['Range tes mots par familles', 'On retient mieux des mots rangés ensemble : le corps (' + EN('head, arm, leg') + '), la maison (' + EN('kitchen, bedroom, stairs') + '), le temps (' + EN('sunny, windy, snowy') + ').', ''],
    ['Attention aux faux amis', 'Ils ressemblent au français, mais ils mentent !', D.tableau([['library', 'bibliothèque'], ['bookshop', 'librairie'], ['coin', 'pièce de monnaie'], ['chair', 'chaise']])],
    ['Deux mots en un', 'L’anglais colle des mots : ' + EN('bed + room') + ' donne ' + EN('bedroom') + ', la chambre. ' + EN('snow + man') + ' donne ' + EN('snowman') + '. Coupe le mot, et tu le devines.', '']
  ],
  autre: ['Par paires', 'Apprends chaque mot avec son contraire : ' + EN('big, small') + ', ' + EN('fast, slow') + ', ' + EN('early, late') + '. Deux mots pour le prix d’un.', ''],
  q: { 1: [
    h => { const [a, b, x] = h.parmi([['big', 'small', ['tall', 'long', 'red']], ['hot', 'cold', ['warm', 'sunny', 'dry']], ['happy', 'sad', ['funny', 'nice', 'glad']], ['old', 'young', ['tall', 'grey', 'late']], ['day', 'night', ['week', 'light', 'morning']]]); return qcm(h, `Quel est le contraire de ${EN(a)} ?`, b, x, `${a} et ${b} sont des contraires.`); },
    h => { const [a, b, x] = h.parmi([['une cuisine', 'a kitchen', ['a chicken', 'a bathroom', 'a cooker']], ['un genou', 'a knee', ['a nose', 'an elbow', 'a neck']], ['une fenêtre', 'a window', ['a door', 'a wall', 'a winter']], ['un cheval', 'a horse', ['a house', 'a hen', 'a cow']]]); return qcm(h, `Comment dit-on « ${a} » ?`, b, x, `« ${a} » se dit ${b}.`); },
    Q('Quel mot n’est pas un vêtement ?', 'a spoon', ['a shirt', 'a coat', 'a scarf'], 'A spoon : une cuillère. A scarf : une écharpe.')
  ], 2: [
    Q(`Où vas-tu si tu vas à la ${EN('library')} ?`, 'à la bibliothèque', ['à la librairie', 'au laboratoire', 'à la piscine'], 'Library ressemble à librairie, mais c’est un faux ami. La librairie se dit bookshop.'),
    Q(`« Rain » veut dire pluie, « bow » veut dire arc. Qu’est-ce qu’un ${EN('rainbow')} ?`, 'un arc-en-ciel', ['un parapluie', 'un orage', 'un imperméable'], 'Rain + bow : l’arc de la pluie. Joli, non ?'),
    h => { const [a, b, x] = h.parmi([['early', 'late', ['soon', 'quick', 'now']], ['fast', 'slow', ['strong', 'quick', 'far']], ['noisy', 'quiet', ['loud', 'quite', 'nosy']], ['empty', 'full', ['clean', 'half', 'heavy']], ['clean', 'dirty', ['tidy', 'new', 'dry']]]); return qcm(h, `Quel est le contraire de ${EN(a)} ?`, b, x, `${a} et ${b} sont des contraires. Apprends-les ensemble.`); },
    h => { const [j, a] = h.parmi([['Tuesday', 'Wednesday'], ['Wednesday', 'Thursday'], ['Friday', 'Saturday'], ['Monday', 'Tuesday']]); return txt(`Quel jour vient juste après ${EN(j)} ? Écris-le en anglais.`, a, `Après ${j}, c’est ${a}. Les jours prennent toujours une majuscule en anglais.`); }
  ], 3: [
    Q(EXTRAIT('The bag is too heavy. I can’t carry it.') + `Que veut dire ${EN('heavy')} ?`, 'lourd', ['vide', 'cher', 'joli'], 'Je n’arrive pas à le porter : la phrase te donne le sens.'),
    Q(`Une ${EN('teaspoon')} sert à…`, 'remuer le thé', ['faire bouillir l’eau', 'couper un gâteau', 'servir la soupe'], 'Tea + spoon : cuillère à thé, notre petite cuillère.'),
    Q(`${EN('Kind')}, ${EN('friendly')}, ${EN('nice')}, ${EN('rude')}. Quel mot est l’intrus ?`, 'rude', ['kind', 'friendly', 'nice'], 'Rude veut dire impoli. Encore un faux ami ! Les trois autres sont des qualités.')
  ], 4: [
    Q(`${EN('Un')} change un mot en son contraire : happy, unhappy. Que veut dire ${EN('unlucky')} ?`, 'qui n’a pas de chance', ['très chanceux', 'sans clé', 'qui ferme à clé'], 'Luck : la chance. Lucky : chanceux. Unlucky : malchanceux.'),
    Q(`« It’s raining cats and dogs! » Que veut dire cette expression ?`, 'Il pleut très fort.', ['Des animaux tombent du toit.', 'Les chats et les chiens se battent.', 'Il ne pleut pas.'], 'C’est une image. En français, il pleut des cordes. Pas plus logique !')
  ] } },
{ id: 'be', titre: 'Être et avoir : be et have', indice: 'I am, you are, he is. Pour l’âge, la faim et la peur, l’anglais utilise be.',
  lecon: [
    ['Be, trois formes à connaître', 'I <b>am</b>, he, she, it <b>is</b>, you, we, they <b>are</b>. Forme courte : I’m, he’s, they’re.', D.tableau([['I', 'am'], ['he, she, it', 'is'], ['you, we, they', 'are']])],
    ['Have devient has', 'I <b>have</b> a bike. Mais avec he, she, it : she <b>has</b> a bike.', D.tableau([['I, you, we, they', 'have'], ['he, she, it', 'has']])],
    ['Le piège français', 'On dit « j’<b>ai</b> 9 ans », mais ' + EN('I am 9') + '. Pareil pour ' + EN('I am hungry') + ' (j’ai faim) et ' + EN('I am cold') + ' (j’ai froid).', '']
  ],
  autre: ['Une question pour choisir', 'Est-ce que je possède quelque chose ? Un chien, un vélo, des yeux bleus : ' + EN('have') + '. Est-ce que je décris comment je suis ? Grand, fatigué, affamé, âgé de 9 ans : ' + EN('be') + '.', ''],
  q: { 1: [
    h => { const [s, r, f] = h.parmi([['I', 'am', 'tired'], ['She', 'is', 'tall'], ['They', 'are', 'late'], ['My dog', 'is', 'funny'], ['We', 'are', 'ready']]); return qcm(h, `Complète : ${EN(`${s} … ${f}.`)}`, r, ['am', 'is', 'are', 'be'].filter(x => x !== r), `On dit ${s} ${r} ${f}.`); },
    Q('Comment dit-on « J’ai 9 ans » ?', 'I am 9.', ['I have 9 years.', 'I have 9.', 'I am 9 years.'], 'Pour l’âge, l’anglais utilise être : I am 9, ou I am 9 years old.')
  ], 2: [
    h => { const [s, r, f] = h.parmi([['My sister', 'has', 'a red bike'], ['The cat', 'has', 'green eyes'], ['I', 'have', 'two brothers'], ['We', 'have', 'a big garden'], ['Tom', 'has', 'a new bag']]); return txt(`Complète avec <b>have</b> ou <b>has</b> : ${EN(`${s} … ${f}.`)}`, r, `${s} ${r} ${f}. Avec he, she ou it, have devient has.`); },
    Q('Comment dit-on « Elle a faim » ?', 'She is hungry.', ['She has hungry.', 'She has hunger.', 'She is hunger.'], 'Faim, soif, peur, froid : en anglais, on « est » affamé. She is hungry.'),
    Q(`Que veut dire ${EN('he’s')} dans « He’s my best friend » ?`, 'he is', ['he has', 'his', 'he was'], 'L’apostrophe remplace le i de is.'),
    REPARE('My cousins is at the beach.', 'is', 'are', 'My cousins, they : are.')
  ], 3: [
    REPARE('The teacher have a blue car.', 'have', 'has', 'The teacher, he ou she : has.'),
    Q('Quelle phrase est juste ?', 'There are two cats on the roof.', ['There is two cats on the roof.', 'They are two cats on the roof.', 'It has two cats on the roof.'], 'Il y a + plusieurs choses : there are. Une seule : there is.'),
    Q('Comment dit-on « Je n’ai pas peur » ?', 'I’m not scared.', ['I have not scared.', 'I don’t am scared.', 'I no have fear.'], 'Avec be, on ajoute juste not : I am not, I’m not.')
  ], 4: [
    Q('Quelle phrase est juste ?', 'My brother and I are hungry.', ['My brother and I am hungry.', 'My brother and I have hungry.', 'My brother and I is hungry.'], 'My brother and I, c’est we : we are. Ne regarde pas seulement le mot juste avant.'),
    REPARE('The boy with the two dogs are my neighbour.', 'are', 'is', 'Le sujet est the boy, un seul garçon, pas the dogs.')
  ] } },
{ id: 'present', titre: 'Raconter sa journée : le présent', indice: 'He, she, it : ajoute un s au verbe. Avec don’t ou doesn’t, le verbe redevient simple.',
  lecon: [
    ['Le s qui se sauve', 'I play, you play, we play, they play. Mais he play<b>s</b>, she play<b>s</b>, it play<b>s</b>. C’est l’oubli le plus fréquent !', D.tableau([['I, you, we, they', 'play'], ['he, she, it', 'plays']])],
    ['Dire non', 'I <b>don’t</b> like. She <b>doesn’t</b> like. Regarde : doesn’t a déjà pris le s, le verbe n’en a plus besoin.', ''],
    ['En ce moment', 'Pour une action en train de se faire, on utilise be + ing : ' + EN('I am reading') + ', je suis en train de lire. Tous les jours : ' + EN('I read every day') + '.', D.temps([['every day', 'I read'], ['now', 'I am reading', 1]])]
  ],
  autre: ['Un seul s à partager', 'Imagine un seul s pour toute la phrase. He like<b>s</b> milk : le verbe l’a pris. He doe<b>s</b>n’t like milk : does l’a pris. Jamais deux à la fois !', ''],
  q: { 1: [
    h => { const [s, v, r, f] = h.parmi([['She', 'play', 'plays', 'tennis'], ['He', 'like', 'likes', 'pizza'], ['My dad', 'cook', 'cooks', 'dinner'], ['The dog', 'sleep', 'sleeps', 'here']]); return qcm(h, `Complète : ${EN(`${s} … ${f}.`)}`, r, [v, v + 'ing', v + 'es'], `${s} ${r} : avec he, she, it, on ajoute un s.`); },
    Q('Quelle phrase veut dire « Je n’aime pas le lait » ?', 'I don’t like milk.', ['I not like milk.', 'I like not milk.', 'I no like milk.'], 'Pour dire non : don’t + verbe.')
  ], 2: [
    h => { const [s, v, r, f] = h.parmi([['Emma', 'read', 'reads', 'every evening'], ['My brother', 'go', 'goes', 'to school by bus'], ['The baby', 'cry', 'cries', 'at night'], ['Mum', 'watch', 'watches', 'the news'], ['Tom', 'run', 'runs', 'very fast']]); return txt(`Écris ${EN(v)} comme il faut : ${EN(`${s} … ${f}.`)}`, r, `${s} ${r} ${f}. On ajoute s, parfois es : goes, watches. Et cry devient cries.`); },
    Q(`Complète : ${EN('She … like spiders.')}`, 'doesn’t', ['don’t', 'isn’t', 'not'], 'Avec she : doesn’t.'),
    Q('« Regarde ! Il neige. » Quelle phrase choisis-tu ?', 'Look! It is snowing.', ['Look! It snows every day.', 'Look! It snow.', 'Look! It snowing.'], 'Cela se passe maintenant : is + snowing.'),
    REPARE('My sister play the piano.', 'play', 'plays', 'My sister, she : il faut un s.')
  ], 3: [
    REPARE('He doesn’t likes carrots.', 'likes', 'like', 'Doesn’t a déjà pris le s. Le verbe reste simple.'),
    h => { const [v, r] = h.parmi([['swim', 'swimming'], ['write', 'writing'], ['run', 'running'], ['dance', 'dancing'], ['sit', 'sitting']]); return txt(`Écris ${EN(v)} avec <b>ing</b> : ${EN('They are …')} now.`, r, `On écrit ${r}. Write perd son e : writing. Swim double son m : swimming.`); },
    Q(`Complète : ${EN('Be quiet, Dad … .')}`, 'is working', ['works', 'work', 'working'], 'On se tait parce qu’il travaille en ce moment : is working.')
  ], 4: [
    REPARE('Nobody know the answer.', 'know', 'knows', 'Nobody, personne, compte comme he : il faut un s.'),
    Q('Quelle phrase est juste ?', 'He usually walks, but today he is taking the bus.', ['He usually walks, but today he take the bus.', 'He is usually walk, but today he takes the bus.', 'He usually walk, but today he is taking the bus.'], 'Usually, d’habitude : walks. Today, en ce moment : is taking.')
  ] } },
{ id: 'past', titre: 'Raconter hier : le passé', indice: 'Yesterday, last week, ago : c’est le passé. Verbe normal : ed. Verbe rebelle : à savoir par cœur.',
  lecon: [
    ['La règle facile', 'On ajoute <b>ed</b>, et c’est pareil pour tout le monde : I play<b>ed</b>, she play<b>ed</b>, they play<b>ed</b>. Pas de s avec she !', ''],
    ['Les verbes rebelles', 'Les verbes les plus utiles n’obéissent pas. Apprends-les par petits groupes.', D.tableau([['go', 'went'], ['see', 'saw'], ['eat', 'ate'], ['have', 'had'], ['make', 'made'], ['come', 'came']])],
    ['Be au passé', 'I, he, she, it <b>was</b>. You, we, they <b>were</b>. Pour dire non : <b>didn’t</b> + verbe simple : ' + EN('I didn’t see') + '.', D.tableau([['I, he, she, it', 'was'], ['you, we, they', 'were']])]
  ],
  autre: ['Didn’t fait tout le travail', 'Dans ' + EN('I didn’t go') + ', didn’t porte déjà le passé, comme un sac à dos. Le verbe marche les mains libres : go, et pas went.', ''],
  q: { 1: [
    h => { const [v, r] = h.parmi([['play', 'played'], ['jump', 'jumped'], ['watch', 'watched'], ['open', 'opened']]); return txt(`Écris ${EN(v)} au passé : ${EN('Yesterday, I …')}`, r, `On ajoute ed : ${r}.`); },
    Q('Quel mot indique le passé ?', 'yesterday', ['tomorrow', 'now', 'every day'], 'Yesterday : hier. Tomorrow : demain.')
  ], 2: [
    h => { const [v, r] = h.parmi([['go', 'went'], ['see', 'saw'], ['eat', 'ate'], ['have', 'had'], ['make', 'made'], ['come', 'came'], ['run', 'ran'], ['find', 'found']]); return txt(`Un verbe rebelle ! Écris ${EN(v)} au passé : ${EN('Yesterday, she …')}`, r, `To ${v} : yesterday, she ${r}. À apprendre par cœur.`); },
    h => { const [s, r, f] = h.parmi([['We', 'were', 'at the zoo'], ['It', 'was', 'cold'], ['My friends', 'were', 'happy'], ['I', 'was', 'in bed']]); return txt(`Complète avec <b>was</b> ou <b>were</b> : ${EN(`${s} … ${f} yesterday.`)}`, r, `${s} ${r} ${f}. I, he, she, it : was. Les autres : were.`); },
    Q('Comment dit-on « il y a deux jours » ?', 'two days ago', ['there is two days', 'ago two days', 'two days before now ago'], 'Ago se place à la fin : two days ago.')
  ], 3: [
    REPARE('I didn’t saw the bus.', 'saw', 'see', 'Didn’t porte déjà le passé. Le verbe reste simple.'),
    REPARE('Last night, we eated pasta.', 'eated', 'ate', 'Eat est un verbe rebelle : ate.'),
    h => { const [v, r] = h.parmi([['buy', 'bought'], ['think', 'thought'], ['take', 'took'], ['write', 'wrote'], ['give', 'gave'], ['swim', 'swam']]); return txt(`Écris ${EN(v)} au passé : ${EN('Last week, he …')}`, r, `To ${v} : last week, he ${r}.`); }
  ], 4: [
    Q('Quelle question est juste ?', 'Did you find your shoes?', ['Did you found your shoes?', 'You did find your shoes?', 'Do you found your shoes?'], 'Did porte le passé, et le verbe reste simple : find.'),
    Q(EXTRAIT('When I came home, the dog was eating my homework.') + 'Que s’est-il passé ?', 'Le chien était en train de manger les devoirs à mon arrivée.', ['Le chien a mangé les devoirs après mon départ.', 'Le chien va manger les devoirs.', 'J’ai mangé avec le chien.'], 'Was eating : l’action était en cours quand je suis arrivé.')
  ] } },
{ id: 'nouns', titre: 'Un, des, son, sa : les noms', indice: 'Pluriel : s au nom, jamais à l’adjectif. Son, sa : regarde qui possède, pas l’objet.',
  lecon: [
    ['L’adjectif ne bouge pas', 'Il se place <b>avant</b> le nom et ne prend jamais de s : two <b>black</b> cats, deux chats noirs.', ''],
    ['Les pluriels rebelles', 'D’habitude, on ajoute s. Mais certains changent tout entiers.', D.tableau([['one child', 'two children'], ['one foot', 'two feet'], ['one mouse', 'two mice'], ['one man', 'two men']])],
    ['His ou her ?', 'En français, on regarde l’objet : <b>son</b> vélo. En anglais, on regarde le <b>propriétaire</b>. Le vélo de Léa : <b>her</b> bike. Le vélo de Tom : <b>his</b> bike.', D.tableau([['à un garçon', 'his'], ['à une fille', 'her'], ['à plusieurs', 'their']])]
  ],
  autre: ['Regarde le propriétaire', 'Pour dire « sa mère », demande : la mère de qui ? De Paul ? ' + EN('his mother') + '. De Julie ? ' + EN('her mother') + '. Le mot mère, lui, n’a rien à dire.', ''],
  q: { 1: [
    h => { const [s, r] = h.parmi([['one cat', 'cats'], ['one box', 'boxes'], ['one apple', 'apples'], ['one bus', 'buses']]); return txt(`Écris au pluriel : ${EN(`${s}, two …`)}`, r, `Two ${r}. Après x ou s, on ajoute es.`); },
    Q('Comment dit-on « un chien noir » ?', 'a black dog', ['a dog black', 'a blacks dog', 'an black dog'], 'L’adjectif se place avant le nom.'),
    Q(`Complète : ${EN('I eat … orange.')}`, 'an', ['a', 'two', 'any'], 'Devant une voyelle qu’on entend : an.')
  ], 2: [
    h => { const [s, r] = h.parmi([['child', 'children'], ['foot', 'feet'], ['tooth', 'teeth'], ['mouse', 'mice'], ['man', 'men'], ['woman', 'women']]); return txt(`Un pluriel rebelle : ${EN(`one ${s}, two …`)}`, r, `One ${s}, two ${r}. Pas de s à la fin !`); },
    h => { const [p, r] = h.parmi([['Tom loves … sister.', 'his'], ['Emma rides … bike.', 'her'], ['The boy forgot … bag.', 'his'], ['My mum is with … brother.', 'her']]); return qcm(h, `Complète : ${EN(p)} C’est à la personne dont on parle.`, r, ['his', 'her', 'its', 'he'].filter(x => x !== r), `On regarde le propriétaire : ${p.replace('…', r)}`); },
    REPARE('She has two blues pens.', 'blues', 'blue', 'L’adjectif ne prend jamais de s.'),
    Q('Comment dit-on « le chien de Lucy » ?', 'Lucy’s dog', ['the dog Lucy', 'Lucy dog’s', 'the Lucy’s dog'], 'Le propriétaire d’abord, puis ’s, puis l’objet.')
  ], 3: [
    REPARE('The childrens are in the garden.', 'childrens', 'children', 'Children est déjà au pluriel.'),
    Q('Comment dit-on « une petite souris grise » ?', 'a small grey mouse', ['a grey small mouse', 'a mouse small grey', 'a small grey mice'], 'La taille vient avant la couleur : small, puis grey. Et mice, c’est le pluriel.'),
    Q(`Combien y a-t-il de sœurs dans ${EN('my sister’s room')} ?`, 'une seule', ['deux', 'aucune', 'trois'], 'Une sœur : sister’s. Plusieurs sœurs : sisters’, avec l’apostrophe après le s.')
  ], 4: [
    Q('Quelle phrase est juste ?', 'I have some homework.', ['I have some homeworks.', 'I have a homeworks.', 'I have two homework.'], 'Homework ne se compte pas en anglais : jamais de s. Même si tu en as beaucoup !'),
    REPARE('My parents love they house.', 'they', 'their', 'La maison de mes parents, à eux : their house.')
  ] } },
{ id: 'spelling', titre: 'Les mots qui se ressemblent', indice: 'Dis la forme longue : it’s = it is, they’re = they are. Si elle marche, il faut l’apostrophe.',
  lecon: [
    ['Même son, autre mot', 'À l’oreille, ' + EN('their, there, they’re') + ' sont pareils. C’est le sens qui décide, comme pour « a » et « à » en français.', D.tableau([['their', 'leur : their bags'], ['there', 'là : over there'], ['they’re', 'they are']])],
    ['To, too, two', '<b>To</b> : vers, à. <b>Too</b> : trop, ou aussi. <b>Two</b> : le nombre 2. Too a <b>trop</b> de o !', ''],
    ['Les lettres muettes', 'On les écrit, mais on ne les entend pas : <b>k</b>now, <b>k</b>nee, <b>w</b>rite, clim<b>b</b>, We<b>d</b>nesday.', '']
  ],
  autre: ['Le test de la forme longue', 'Tu hésites ? Remplace. « It is raining » marche : ' + EN('it’s raining') + '. « The dog eats it is bone » ne veut rien dire : ' + EN('its bone') + '.', ''],
  q: { 1: [
    Q(`Complète : ${EN('I have … cats.')} (2)`, 'two', ['to', 'too', 'tow'], 'Le nombre 2 : two.'),
    Q(`Complète : ${EN('… raining.')}`, 'It’s', ['Its', 'Is', 'It'], 'It is raining : it’s, avec une apostrophe.'),
    Q('Quel mot est bien écrit ?', 'friend', ['freind', 'frend', 'frind'], 'Une astuce : fri-END. Un ami jusqu’à la fin, the end.')
  ], 2: [
    h => { const [p, r] = h.parmi([['They love … dog.', 'their'], ['Your bag is over … .', 'there'], ['Look, … dancing!', 'they’re'], ['The boys lost … ball.', 'their']]); return qcm(h, `Complète : ${EN(p)}`, r, ['their', 'there', 'they’re', 'the'].filter(x => x !== r), `Their : leur. There : là. They’re : they are. Ici, ${p.replace('…', r)}`); },
    Q(`Complète : ${EN('This soup is … hot!')}`, 'too', ['to', 'two', 'tow'], 'Trop chaude : too.'),
    Q('Quelle lettre ne s’entend pas dans « knee » ?', 'k', ['n', 'e', 'aucune'], 'Knee, know, knife : le k reste muet devant n.'),
    REPARE('We go too school by bus.', 'too', 'to', 'Aller à : go to. Too veut dire trop ou aussi.')
  ], 3: [
    REPARE('The cat is eating it’s fish.', 'it’s', 'its', 'Le poisson du chat : its. « It is fish » n’a pas de sens ici.'),
    REPARE('Your my best friend.', 'Your', 'You’re', 'You are my best friend : you’re.'),
    Q('Quel mot est bien écrit ?', 'because', ['becose', 'becaus', 'beacause'], 'Because : parce que. Il contient le mot « use ».'),
    REPARE('I no the answer.', 'no', 'know', 'Know, savoir, avec un k et un w muets. No veut dire non.')
  ], 4: [
    REPARE('There house is bigger than our house.', 'There', 'Their', 'Leur maison : their.'),
    Q(`Complète : ${EN('My dog is bigger … my cat.')}`, 'than', ['then', 'that', 'as'], 'Pour comparer : than. Then veut dire ensuite.')
  ] } },
{ id: 'questions', titre: 'Poser des questions', indice: 'Le mot de question d’abord, puis do, does, is ou can, puis la personne.',
  lecon: [
    ['Les mots pour demander', 'Chacun cherche une réponse différente.', D.tableau([['who', 'qui'], ['what', 'quoi'], ['where', 'où'], ['when', 'quand'], ['why', 'pourquoi'], ['how', 'comment']])],
    ['L’ordre des mots', '<b>Do</b> you like music? <b>Does</b> she like music? Avec be et can, on échange : ' + EN('You are ready') + ', ' + EN('Are you ready?'), ''],
    ['How en équipe', '<b>How old</b> : quel âge. <b>How many</b> : combien. <b>How often</b> : tous les combien.', '']
  ],
  autre: ['Une recette', 'Quatre ingrédients, toujours dans le même ordre : mot de question, aide, personne, verbe. ' + EN('Where + do + you + live?') + ' S’il manque do, le gâteau retombe.', ''],
  q: { 1: [
    h => { const [p, r, x] = h.parmi([['… is your name?', 'What', ['Who', 'Where', 'When']], ['… are you from?', 'Where', ['Who', 'What', 'When']], ['… old are you?', 'How', ['What', 'Who', 'When']]]); return qcm(h, `Complète : ${EN(p)}`, r, x, `On dit : ${p.replace('…', r)}`); },
    Q(`Que répond-on à ${EN('Where is the cat?')}`, 'Under the bed.', ['It is black.', 'At six o’clock.', 'Because it is tired.'], 'Where demande un lieu.')
  ], 2: [
    Q(`Complète : ${EN('… does the film start?')} Réponse : at eight.`, 'When', ['Where', 'Who', 'Why'], 'La réponse est une heure : when.'),
    Q(`Complète : ${EN('… she like chocolate?')}`, 'Does', ['Do', 'Is', 'Has'], 'Avec she : does. Et like reste sans s.'),
    Q('Comment demande-t-on « Combien de frères as-tu ? »', 'How many brothers do you have?', ['How old brothers do you have?', 'How brothers you have?', 'How many do you have brothers?'], 'How many se colle au nom : how many brothers.'),
    Q('Quelle question est juste ?', 'Can you swim?', ['Do you can swim?', 'You can to swim?', 'Can swim you?'], 'Avec can, on échange simplement : you can, can you.')
  ], 3: [
    REPARE('Where do your brother live?', 'do', 'does', 'Your brother, he : does.'),
    REPARE('Does he plays chess?', 'plays', 'play', 'Does a déjà pris le s.'),
    Q(`La réponse est ${EN('Because I was tired.')} Quelle était la question ?`, 'Why did you go to bed early?', ['When did you go to bed?', 'Where did you sleep?', 'Who went to bed?'], 'Because répond à why.')
  ], 4: [
    Q(`La réponse est ${EN('Twice a week.')} Quelle était la question ?`, 'How often do you play tennis?', ['How long is the match?', 'How many players are there?', 'Who plays tennis?'], 'Twice a week : deux fois par semaine. C’est une fréquence.'),
    Q('Quelle question est juste ?', 'Who made this cake?', ['Who did made this cake?', 'Who this cake made?', 'Who does made this cake?'], 'Ici, who est le sujet : pas besoin de did. C’est l’exception !')
  ] } },
{ id: 'mainidea', titre: 'L’idée principale d’un texte', indice: 'De quoi parlent toutes les phrases ? C’est l’idée principale. Une phrase qui donne un seul petit fait est un détail.',
  lecon: [
    ['Main idea', 'L’<b>idée principale</b> (' + EN('main idea') + ') dit de quoi parle tout le texte. Les <b>détails</b> (' + EN('details') + ') la prouvent.', D.tableau([['main idea', 'Bees help plants.'], ['detail', 'They carry pollen.'], ['detail', 'They visit many flowers.']])],
    ['Le test du parapluie', 'L’idée principale est un parapluie : tous les détails doivent tenir dessous. Si une phrase ne couvre qu’un détail, le parapluie est trop petit.', ''],
    ['Theme : la leçon de l’histoire', 'Dans une histoire, le <b>thème</b> (' + EN('theme') + ') est ce que l’histoire nous apprend : ' + EN('Never give up') + ', n’abandonne jamais. Ce n’est pas le résumé.', ''],
    ['Remettre dans l’ordre', EN('First') + ', ' + EN('then') + ', ' + EN('after that') + ', ' + EN('finally') + ' : d’abord, puis, ensuite, enfin. Ces mots rangent l’histoire.', '']
  ],
  autre: ['Choisis un titre', 'Imagine que tu donnes un titre au texte. « The blue hat » convient-il si le chapeau n’apparaît qu’une fois ? Non. Un bon titre va avec toutes les phrases : c’est l’idée principale.', ''],
  q: { 1: [
    Q(EXTRAIT('Cats sleep a lot. They sleep in the morning. They sleep in the afternoon. They even sleep on the computer.') + 'What is the main idea?', 'Cats sleep a lot.', ['Cats like computers.', 'It is the afternoon.', 'Cats are hungry.'], 'Toutes les phrases parlent du sommeil des chats.'),
    Q(EXTRAIT('Our garden is full of colour. The roses are red. The tulips are yellow. The gate is green.') + 'Which sentence is the main idea?', 'Our garden is full of colour.', ['The roses are red.', 'The tulips are yellow.', 'The gate is green.'], 'Les trois autres phrases sont des détails : chacune donne une couleur.'),
    h => ordre(h, 'Remets l’histoire dans l’ordre.', [['First, Tom wakes up.', 1], ['Then he has breakfast.', 2], ['Finally, he goes to school.', 3]], 'First : d’abord. Then : puis. Finally : enfin.')
  ], 2: [
    Q(EXTRAIT('Camels can live in very dry places. They can go many days without water. Their long eyelashes keep the sand out. Their wide feet do not sink.') + 'What is the main idea?', 'Camels are made for the desert.', ['Camels have long eyelashes.', 'Sand is dangerous.', 'Camels drink every day.'], 'Les cils et les pieds sont des détails. Ils prouvent tous que le chameau est fait pour le désert.'),
    Q(EXTRAIT('Recycling helps the planet. Old paper becomes new paper. Glass can be used again and again.') + 'Which sentence is a detail?', 'Glass can be used again and again.', ['Recycling helps the planet.', 'The text is about recycling.', 'The planet needs help.'], 'Cette phrase donne un exemple précis : c’est un détail.'),
    Q(EXTRAIT('Mia falls off her bike ten times. Her knees hurt, but she tries again. The next day, she rides all the way to the park.') + 'What is the theme of the story?', 'Keep trying.', ['Bikes are expensive.', 'Parks are fun.', 'Always tell the truth.'], 'Mia essaie encore et encore, et elle réussit. L’histoire nous apprend à persévérer.'),
    h => ordre(h, 'Remets l’histoire dans l’ordre.', [['First, we mix the flour and eggs.', 1], ['Next, we put the cake in the oven.', 2], ['After that, it cools down.', 3], ['Finally, we eat it!', 4]], 'First, next, after that, finally : ces mots donnent l’ordre.')
  ], 3: [
    Q(EXTRAIT('Penguins cannot fly. However, they are amazing swimmers. Their wings work like paddles. Some can stay under water for many minutes.') + 'What is the best title?', 'Birds that swim', ['How to fly', 'Long minutes', 'Paddles for sale'], 'Le premier fait ne sert qu’à annoncer la suite : However, they are amazing swimmers.'),
    Q(EXTRAIT('A lion laughs at a tiny mouse. The next week, the lion is trapped in a net. The mouse cuts the net with its teeth.') + 'What is the theme?', 'Small friends can be a big help.', ['Lions are strong.', 'Nets are useful.', 'Mice like to laugh.'], 'La petite souris sauve le lion. Le thème est la leçon, pas un fait du texte.'),
    Q(EXTRAIT('The Nile is very long. It gave water to the Egyptian farmers. Boats carried stone on it. Every year, its floods left rich soil.') + 'Which sentence does NOT support the idea “The Nile helped the Egyptians”?', 'The Nile is very long.', ['It gave water to the farmers.', 'Boats carried stone on it.', 'Its floods left rich soil.'], 'La longueur est un fait, mais elle ne dit pas en quoi le fleuve aidait les habitants.')
  ], 4: [
    Q(EXTRAIT('Leo had the best boots in the team. He never came to practice. On Sunday, he sat on the bench and watched Sara score with her old shoes.') + 'What is the theme?', 'Hard work matters more than equipment.', ['Old shoes are comfortable.', 'Sundays are for football.', 'Boots should be clean.'], 'Leo a le matériel, Sara a le travail. C’est elle qui marque.'),
    Q(EXTRAIT('Many people think sharks love to hunt humans. In fact, attacks are very rare. Most sharks eat fish. Humans are far more dangerous to sharks.') + 'What is the writer’s main idea?', 'Sharks are less dangerous than people think.', ['Sharks eat fish.', 'People should never swim.', 'Sharks are not real.'], '« In fact » annonce l’idée que l’auteur veut défendre.')
  ] } },
{ id: 'sentences', titre: 'Construire de vraies phrases', indice: 'Une phrase complète dit qui (subject) et ce qu’il fait (predicate). Deux phrases ne se collent pas sans mot de liaison.',
  lecon: [
    ['Subject et predicate', 'Le <b>sujet</b> (' + EN('subject') + ') dit de qui on parle. Le <b>prédicat</b> (' + EN('predicate') + ') dit ce qu’il fait ou comment il est, avec le verbe.', D.tableau([['subject', 'predicate'], ['My little brother', 'eats an apple.'], ['The old bridge', 'is broken.']])],
    ['Trop court, trop long', EN('The big dog') + ' : il manque le verbe, c’est un morceau (' + EN('fragment') + '). ' + EN('I was late I ran') + ' : deux phrases collées (' + EN('run-on') + ').', ''],
    ['Réparer avec une virgule et un petit mot', EN('I was late, so I ran') + '. Une <b>virgule</b>, puis ' + EN('and, but, or, so') + ' : et, mais, ou, donc.', D.tableau([['and', 'et'], ['but', 'mais'], ['or', 'ou'], ['so', 'donc']])],
    ['Seule ou pas ?', 'Une proposition <b>indépendante</b> tient debout toute seule : ' + EN('I stayed at home') + '. Une <b>dépendante</b> attend la suite : ' + EN('because it was raining') + '…', '']
  ],
  autre: ['Dis-le à un ami', 'Entre dans une pièce et dis seulement : « because I was tired ». Ton ami attend la suite ! La phrase n’est pas complète. Dis : « I went to bed because I was tired ». Là, il a tout compris.', ''],
  q: { 1: [
    Q('Which one is a complete sentence?', 'The bird sings.', ['The little bird.', 'In the tree.', 'Singing loudly.'], 'The bird : qui. Sings : ce qu’il fait. Les autres sont des morceaux.'),
    h => { const [a, b] = h.parmi([['My sister', 'plays the drums.'], ['The red car', 'stops at the light.'], ['Two dogs', 'sleep under the table.'], ['Our teacher', 'tells funny stories.']]); return qcm(h, `What is the <b>subject</b>? ${EN(a + ' ' + b)}`, a, [b.replace('.', ''), b.split(' ')[0], b.replace('.', '').split(' ').slice(-1)[0]], `On parle de qui ? ${a}. Le reste est le prédicat.`); },
    Q(`Complète : ${EN('I like apples, … I don’t like bananas.')}`, 'but', ['so', 'or', 'because'], 'But annonce un contraire : mais.')
  ], 2: [
    h => { const [a, b, x] = h.parmi([['The tall boy', 'opened the window', ['The tall', 'the window', 'boy']], ['My best friend', 'lives near the sea', ['My best', 'the sea', 'friend lives']], ['The hungry cat', 'jumped on the table', ['The hungry', 'the table', 'cat']]]); return qcm(h, `What is the <b>predicate</b>? ${EN(a + ' ' + b + '.')}`, b, [a, ...x.slice(0, 2)], `Le prédicat commence avec le verbe : ${b}.`); },
    Q('Which one is a run-on sentence?', 'It was dark we went home.', ['It was dark, so we went home.', 'We went home.', 'It was dark and cold.'], 'Deux phrases complètes sont collées sans rien entre elles.'),
    Q(`Complète : ${EN('It was raining, … we took our umbrellas.')}`, 'so', ['but', 'or', 'because'], 'So : donc. La pluie est la cause, le parapluie est le résultat.'),
    Q('Where does the comma go?', 'I called him, but he didn’t answer.', ['I called, him but he didn’t answer.', 'I called him but, he didn’t answer.', 'I, called him but he didn’t answer.'], 'La virgule se place juste avant but, quand il relie deux phrases complètes.')
  ], 3: [
    Q('Which part can stand alone?', 'We stayed inside', ['because it was cold', 'when the bell rang', 'if you are ready'], 'Because, when, if : ces mots attendent une suite. We stayed inside est complet.'),
    Q(`${EN('When the film ended, we clapped.')} Which part is the <b>dependent</b> clause?`, 'When the film ended', ['we clapped', 'the film', 'clapped'], 'When the film ended… et alors ? Elle ne tient pas seule.'),
    Q('Fix the run-on: “Sara was hungry she made a sandwich.”', 'Sara was hungry, so she made a sandwich.', ['Sara was hungry, she made a sandwich.', 'Sara was hungry so, she made a sandwich.', 'Sara was hungry or she made a sandwich.'], 'Une virgule toute seule ne suffit pas : il faut la virgule et le petit mot.'),
    Q('Which one is a fragment?', 'After the long journey home.', ['We were tired.', 'Everyone slept.', 'The train stopped.'], 'Après le long voyage… que s’est-il passé ? Il manque le sujet et le verbe.')
  ], 4: [
    Q('Which sentence is punctuated correctly?', 'If it snows, we will build a fort.', ['If it snows we, will build a fort.', 'If, it snows we will build a fort.', 'If it snows. We will build a fort.'], 'Quand la partie dépendante vient en premier, on met une virgule juste après elle.'),
    Q(`${EN('You can have soup, or you can have salad.')} How many independent clauses are there?`, 'two', ['none', 'one', 'three'], 'You can have soup. You can have salad. Chacune tient debout seule.')
  ] } },
{ id: 'wordplay', titre: 'Homophones, racines et idiomes', indice: 'Lis toute la phrase : elle te dit quel mot choisir, et si l’expression est une image.',
  lecon: [
    ['Même son, sens différent', EN('see') + ' (voir) et ' + EN('sea') + ' (la mer) se prononcent pareil. Seule la phrase te dit lequel écrire.', D.tableau([['see', 'voir', 'sea', 'la mer'], ['right', 'juste, droite', 'write', 'écrire'], ['hear', 'entendre', 'here', 'ici']])],
    ['Les racines', 'Beaucoup de mots cachent une racine : ' + EN('tele') + ' (loin), ' + EN('port') + ' (porter), ' + EN('graph') + ' (écrire), ' + EN('bi') + ' (deux). ' + EN('Transport') + ' : porter d’un lieu à un autre.', D.tableau([['tele', 'loin'], ['port', 'porter'], ['graph', 'écrire'], ['bi', 'deux']])],
    ['Les idiomes', 'Un <b>idiome</b> est une image : ' + EN('a piece of cake') + ' ne parle pas de gâteau. Cela veut dire : très facile.', '']
  ],
  autre: ['Tu le fais déjà en français', 'Mer, mère et maire : même son, trois sens. « Donner sa langue au chat » : personne ne perd sa langue ! L’anglais joue exactement aux mêmes jeux.', ''],
  q: { 1: [
    h => { const [p, r, x, e] = h.parmi([['I can … the boat.', 'see', ['sea', 'she', 'so'], 'See : voir.'], ['We swim in the …', 'sea', ['see', 'say', 'she'], 'Sea : la mer.'], ['Come …!', 'here', ['hear', 'hair', 'her'], 'Here : ici.'], ['Please … your name.', 'write', ['right', 'white', 'rate'], 'Write : écrire.'], ['I can … music.', 'hear', ['here', 'hair', 'heart'], 'Hear : entendre. Il y a ear, l’oreille, dedans.']]); return qcm(h, `Complète : ${EN(p)}`, r, x, e); },
    Q(`« This test is a piece of cake! » Que veut dire cette expression ?`, 'C’est très facile.', ['On mange un gâteau.', 'C’est très long.', 'C’est interdit.'], 'A piece of cake : facile comme bonjour.')
  ], 2: [
    h => { const [p, r, x, e] = h.parmi([['The wind … my hat away.', 'blew', ['blue', 'blow', 'below'], 'Blew : le passé de blow, souffler. Blue, c’est la couleur.'], ['I have … apples.', 'eight', ['ate', 'eat', 'height'], 'Eight : huit. Ate : le passé de eat.'], ['The … is shining.', 'sun', ['son', 'soon', 'sum'], 'Sun : le soleil. Son : le fils.'], ['I … the answer.', 'know', ['no', 'now', 'not'], 'Know : savoir. Le k ne s’entend pas.']]); return qcm(h, `Complète : ${EN(p)}`, r, x, e); },
    Q(`« Bi » veut dire deux. Un ${EN('bicycle')} a donc…`, 'deux roues', ['trois roues', 'une roue', 'deux places'], 'Bi + cycle : deux cercles. Un tricycle en a trois.'),
    Q(`« Tele » veut dire loin et « scope » vient de regarder. Un ${EN('telescope')} sert à…`, 'voir loin', ['parler de loin', 'écrire vite', 'peser lourd'], 'Regarder loin : les étoiles, par exemple.'),
    Q(`« I’m feeling under the weather today. » Que veut dire la phrase ?`, 'Je ne me sens pas très bien.', ['Je suis sous la pluie.', 'J’aime la météo.', 'Je suis au rez-de-chaussée.'], 'C’est un idiome : under the weather veut dire un peu malade.')
  ], 3: [
    REPARE('We walked threw the forest.', 'threw', 'through', 'Through : à travers. Threw : le passé de throw, lancer.'),
    REPARE('The night wore a shiny helmet.', 'night', 'knight', 'Knight : le chevalier. Night : la nuit. Le k ne s’entend pas.'),
    Q(`« Port » veut dire porter. Que veut dire ${EN('portable')} en anglais ?`, 'facile à transporter', ['un port de mer', 'qui a une porte', 'très cher'], 'Port + able : qu’on peut porter.'),
    Q(`« Break the ice » : quand utilise-t-on cet idiome ?`, 'quand on met les gens à l’aise', ['quand on casse un verre', 'quand il fait très froid', 'quand on est en colère'], 'On casse la glace entre des personnes qui ne se connaissent pas. Le français a la même image !')
  ], 4: [
    Q(`« Auto » veut dire soi-même et « graph » écrire. Un ${EN('autograph')}, c’est…`, 'une signature écrite par la personne elle-même', ['une voiture dessinée', 'une photo', 'une machine à écrire'], 'Auto + graph : écrit par soi-même.'),
    Q(`« Don’t spill the beans! » Que demande-t-on ?`, 'de garder le secret', ['de ranger la cuisine', 'de manger ses haricots', 'de parler plus fort'], 'Spill the beans : renverser les haricots, donc révéler un secret.')
  ] } },
{ id: 'longvowels', titre: 'Les voyelles longues : rain, day, cake', indice: 'Dis le mot dans ta tête. Le son long « ay » s’écrit souvent ai au milieu, ay à la fin, ou a… e.',
  lecon: [
    ['Le a long, trois habits', 'Le même son s’écrit <b>ai</b> au milieu (' + EN('rain') + '), <b>ay</b> à la fin (' + EN('day') + ') ou <b>a… e</b> (' + EN('cake') + ').', D.tableau([['ai', 'rain, train'], ['ay', 'day, play'], ['a… e', 'cake, name']])],
    ['Le e magique', 'Un e à la fin ne s’entend pas, mais il change la voyelle : ' + EN('hat') + ' devient ' + EN('hate') + ', ' + EN('kit') + ' devient ' + EN('kite') + '.', D.tableau([['hat', 'hate'], ['kit', 'kite'], ['tap', 'tape']])],
    ['Le e long et le i long', 'E long : <b>ee</b> (' + EN('tree') + '), <b>ea</b> (' + EN('sea') + '). I long : <b>i… e</b> (' + EN('bike') + '), <b>igh</b> (' + EN('night') + '), <b>y</b> (' + EN('sky') + ').', '']
  ],
  autre: ['La voyelle dit son nom', 'Récite l’alphabet en anglais : A, E, I. Une voyelle longue dit exactement son nom. Dans ' + EN('cake') + ', tu entends A. Dans ' + EN('tree') + ', tu entends E. Dans ' + EN('bike') + ', tu entends I.', ''],
  q: { 1: [
    h => { const [r, x, f] = h.parmi([['rain', ['rayn', 'rane', 'ran'], 'la pluie'], ['day', ['dai', 'dae', 'da'], 'le jour'], ['cake', ['caik', 'cayk', 'cak'], 'le gâteau'], ['train', ['trayn', 'trane', 'tran'], 'le train'], ['play', ['plai', 'plae', 'pla'], 'jouer']]); return qcm(h, `Comment écrit-on « ${f} » en anglais ?`, r, x, `${r} : ai au milieu, ay à la fin, ou a… e.`); },
    Q('Quel mot a un <b>a long</b>, comme dans day ?', 'name', ['cat', 'bag', 'hand'], 'Name : le e magique allonge le a.')
  ], 2: [
    h => { const [a, b, f] = h.parmi([['hat', 'hate', 'détester'], ['kit', 'kite', 'un cerf-volant'], ['tap', 'tape', 'du ruban adhésif'], ['plan', 'plane', 'un avion'], ['pin', 'pine', 'un pin']]); return txt(`Ajoute le e magique à ${EN(a)}. Tu obtiens un mot qui veut dire « ${f} ».`, b, `${a} devient ${b}. Le e ne s’entend pas, mais il allonge la voyelle.`); },
    h => { const [r, x, f] = h.parmi([['tree', ['trea', 'trie', 'tre'], 'un arbre'], ['green', ['grean', 'grene', 'gren'], 'vert'], ['clean', ['cleen', 'clene', 'clen'], 'propre'], ['teacher', ['teecher', 'techer', 'tiecher'], 'le professeur']]); return qcm(h, `Comment écrit-on « ${f} » en anglais ?`, r, x, `${r} : le e long s’écrit ee ou ea. Il faut mémoriser chaque mot.`); },
    Q('Quel mot a un <b>i long</b>, comme dans bike ?', 'night', ['sit', 'big', 'milk'], 'Night : igh se prononce comme le nom de la lettre I.'),
    Q('Quel mot ne rime pas avec <b>rain</b> ?', 'ran', ['train', 'plane', 'Spain'], 'Ran a un a court. Plane rime avec rain, même s’il s’écrit autrement.')
  ], 3: [
    REPARE('We waited for the trane.', 'trane', 'train', 'Le a long au milieu du mot s’écrit souvent ai.'),
    REPARE('The stars lite up the sky.', 'lite', 'light', 'Le i long s’écrit igh dans light, night et right.'),
    Q('Quels mots ont le même son long ?', 'eight et late', ['said et rain', 'cat et cake', 'bread et read a book'], 'Eight se prononce comme ate : a long. Said est un piège, il rime avec bed.')
  ], 4: [
    Q('Quel mot est l’intrus, celui qui n’a <b>pas</b> de e long ?', 'bread', ['dream', 'sheep', 'these'], 'Bread rime avec bed. Ea n’est pas toujours long !'),
    REPARE('My nayber has a grey horse.', 'nayber', 'neighbour', 'Le a long se cache parfois dans eigh : eight, neighbour. En américain : neighbor.')
  ] } }
];

/* The newsroom : 3 ou 4 erreurs par article. [faux|juste|notion|explication] */
const REDAC = { 1: [
  'LOST CAT! Her name is Plum. She [have|has|be|She has : avec she, have devient has.] green eyes and a long tail. She [like|likes|present|She likes : il faut un s.] fish and warm beds. [Its|It’s|spelling|It is a very clever cat : it’s.] a very clever cat. Please call us!',
  'Our school has a new garden. There [is|are|be|Plusieurs arbres : there are.] ten trees and a pond. The [childrens|children|nouns|Children est déjà au pluriel.] water the plants every morning. A frog [live|lives|present|A frog, it : lives.] in the pond. It is the teacher’s favourite!',
  'Meet Oscar, a very big dog. He [are|is|be|He is.] six years old. He [sleep|sleeps|present|He sleeps : il faut un s.] on the sofa all day. He has [to|two|spelling|Le nombre 2 : two.] best friends, a duck and a pony.',
  'The cook at school [make|makes|present|The cook, he ou she : makes.] soup every Monday. Today, the soup [are|is|be|The soup, it : is.] blue! The cook says it is delicious, but nobody wants [a|an|nouns|Devant une voyelle : an.] extra bowl.',
  'Big snow in our town! All the [bus|buses|nouns|All the buses : pluriel, es après s.] are late. A tall boy [play|plays|present|A tall boy, he : plays.] in the park with a snowman. The snowman [have|has|be|He has.] a banana for a nose.',
  'A new book is in the library. [Their|There|spelling|Il y a : there are.] are dragons in it, but they are afraid of mice. My brother [read|reads|present|My brother, he : reads.] it every night. He [am|is|be|He is.] very happy.'
 ], 2: [
  'A monkey [goed|went|past|Go est un verbe rebelle : went.] into a supermarket on Friday. It didn’t [took|take|past|Après didn’t, le verbe reste simple : take.] any bananas. It opened three [boxs|boxes|nouns|Après x, on ajoute es : boxes.] of biscuits and sat on a chair to eat.',
  'Lily is nine and she [love|loves|present|She loves.] the sea. Last summer, she [finded|found|past|Find est un verbe rebelle : found.] a bottle with a letter inside. “Wow, [your|you’re|spelling|You are very lucky : you’re.] very lucky,” said the letter.',
  'The night train is [to|too|spelling|Trop lent : too slow.] slow, but everyone loves it. The driver [don’t|doesn’t|present|The driver, he ou she : doesn’t.] like to hurry. He always stops for the [sheeps|sheep|nouns|Un pluriel rebelle : one sheep, two sheep.] on the line.',
  'Two [mouses|mice|nouns|Un pluriel rebelle : mice.] live behind the piano. At night, they dance. Last week, the music teacher [seed|saw|past|See est un verbe rebelle : saw.] them. Now she [play|plays|present|She plays.] for them every evening.',
  'The boys lost [there|their|spelling|Leur ballon : their.] ball in the old house. Nobody [want|wants|present|Nobody compte comme he : wants.] to go inside. Then the door opened, and the ball [come|came|past|Dans l’histoire, tout est au passé : came.] out alone.',
  'My grandmother is a pilot. She [have|has|be|She has.] a small yellow plane. She [fly|flies|present|She flies : fly devient flies.] over our house every Sunday. Last Sunday, she [throwed|threw|past|Throw est un verbe rebelle : threw.] a cake to us.'
 ], 3: [
  'The museum has a new [dinosaurs|dinosaur|nouns|A new dinosaur : un seul.]. Every night, it [move|moves|present|It moves.] a little. The guard says he didn’t [touched|touch|past|Après didn’t, le verbe reste simple.] it. This morning, it was wearing [he’s|his|nouns|Le chapeau du garde : his hat.] hat.',
  'Our team [winned|won|past|Win est un verbe rebelle : won.] the match, but nobody is happy. The other players forgot [they’re|their|spelling|Leurs chaussures : their boots.] boots and played in socks. Our captain [think|thinks|present|Our captain, he ou she : thinks.] we must play again.',
  'Sam, the youngest boy in the village, [have|has|be|Sam, he : has.] a strange job. He [count|counts|present|He counts : il faut un s.] the stars. Last night, he [see|saw|past|Last night : au passé, saw.] one fall behind the school. He [don’t|didn’t|past|Cela s’est passé hier : didn’t.] tell anyone, but he wrote it in his notebook.',
  'The baker’s parrot [speak|speaks|present|The parrot, it : speaks.] four languages. Yesterday, it [buyed|bought|past|Buy est un verbe rebelle : bought.] a hundred croissants on the phone. The baker wasn’t angry. “Well, [its|it’s|spelling|It is a good idea : it’s.] a good idea,” she said.',
  'How [do|does|questions|The postman, he : does.] the postman climb our hill in the snow? He has two [donkey|donkeys|nouns|Two donkeys : pluriel.] and a red sledge. Last winter, he [bringed|brought|past|Bring est un verbe rebelle : brought.] us forty letters in one day.'
 ], 4: [
  'One of the astronauts [were|was|past|Le sujet est one : un seul, was.] hungry, so he opened the last box. There [was|were|past|Plusieurs carottes : there were.] only carrots inside. “I don’t like [they|them|nouns|Je ne les aime pas : them.],” he said. Nobody [know|knows|present|Nobody compte comme he : knows.] what happened to the chocolate.',
  'Where [does|do|questions|Old robots, they : do.] old robots go? My uncle [repair|repairs|present|My uncle, he : repairs.] them in his garage. One robot is taller [then|than|spelling|Pour comparer : than.] the door. It [growed|grew|past|Grow est un verbe rebelle : grew.] a lot last year, he says. I am not sure I believe him.',
  'The twins share everything, even [there|their|spelling|Leur anniversaire : their.] birthday cake. Last year, they [cutted|cut|past|Cut ne change pas au passé.] it into two perfect halves. Their mother [don’t|doesn’t|present|Their mother, she : doesn’t.] understand who ate the cherry. The [dog|dog’s|nouns|La moustache du chien : the dog’s.] whiskers were red.',
  'A small island has just one shop, and it [open|opens|present|It opens.] when the owner wakes up. Yesterday, he [sleeped|slept|past|Sleep est un verbe rebelle : slept.] until four. Six [person|people|nouns|Un pluriel rebelle : one person, six people.] waited outside with [there|their|spelling|Leurs paniers : their baskets.] baskets.'
 ] };
const TRUC_EN = {
  be: ['Be et have', 'He, she, it : <b>is</b> et <b>has</b>. Plusieurs : <b>are</b> et <b>have</b>.', 'She <s>have</s> <b>has</b> a dog.'],
  present: ['Le s qui se sauve', 'Avec he, she, it, le verbe prend un <b>s</b>. Avec doesn’t, il n’en prend plus.', 'He <s>play</s> <b>plays</b> tennis.'],
  past: ['Le passé', 'Cherche yesterday, last week… puis vérifie le verbe. Après <b>didn’t</b>, il reste simple.', 'Yesterday, I <s>goed</s> <b>went</b> home.'],
  nouns: ['Les noms', 'Un ou plusieurs ? À qui est-ce ? Pense aux pluriels rebelles.', 'Two <s>mouses</s> <b>mice</b>.'],
  spelling: ['Même son, autre mot', 'Dis la forme longue : it is, you are, they are. Si elle marche, il faut l’apostrophe.', 'The cat eats <s>it’s</s> <b>its</b> fish.'],
  questions: ['Do ou does ?', 'Dans une question, <b>does</b> va avec he, she, it. <b>Do</b> va avec les autres.', 'Where <s>do</s> <b>does</b> she live?']
};
