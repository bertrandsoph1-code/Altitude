'use strict';
/* Anglais avancé, pour un élève déjà à l'aise (section internationale). Repères : fin de l'école primaire et début du secondaire en Angleterre.
   Niveau 1 = bases à consolider, 2 = solide, 3 = au-dessus. Orthographe britannique. Textes originaux. Ne pas changer les id ni l'ordre des questions. */
const EXTRAIT = t => `<p class="extrait" lang="en">${t}</p>`;
const ANGLAIS_6E = [
{ id: 'inference', titre: 'Reading between the lines', indice: 'Find the clue first: an action, a detail, a word. Then ask: what does it suggest?',
  lecon: [
    ['Show, don’t tell', 'Good writers do not explain everything. They leave clues. “Her hands shook as she opened the letter” never says she is nervous, but you know it.', ''],
    ['Clue + what you know', 'An <b>inference</b> is a good guess built on evidence. Take a clue from the text, add what you know about life, and draw a conclusion.', D.temps([['Clue', 'wet coat, dripping umbrella'], ['I know', 'rain makes things wet'], ['Inference', 'it is raining outside', 1]])],
    ['Prove it', 'If you cannot point to a word in the text, it is a wild guess. Always ask: <b>which words made me think so?</b>', '']
  ],
  autre: ['Think like a detective', 'You find muddy footprints, a missing cake and a guilty dog under the table. Nobody saw anything, yet you know what happened. Reading works the same way: collect the clues, then decide.', ''],
  q: { 1: [
    Q(EXTRAIT('Tom pulled his scarf tighter and watched his breath turn into little clouds.') + 'What is the weather like?', 'It is cold.', ['It is hot.', 'It is foggy and warm.', 'We cannot tell at all.'], 'Two clues: the scarf, and the breath you can see. Both mean cold air.'),
    Q(EXTRAIT('Mia checked the clock again. Only two minutes had passed. She tapped her foot and sighed.') + 'How does Mia feel?', 'impatient', ['delighted', 'terrified', 'sleepy'], 'She checks the time again, taps her foot and sighs: she wants time to go faster.'),
    Q(EXTRAIT('The seats were filling up. Somewhere behind the curtain, a violin was being tuned.') + 'Where are we?', 'in a theatre or concert hall', ['on a train', 'in a library', 'in a hospital'], 'Seats, a curtain and a violin: a show is about to start.')
  ], 2: [
    Q(EXTRAIT('“Lovely painting,” said Grandad, turning it one way, then the other. “Is this… the top?”') + 'What can we infer?', 'Grandad does not understand what the painting shows.', ['Grandad painted it himself.', 'Grandad thinks it is a masterpiece.', 'Grandad is angry.'], 'He turns it around and asks which side is the top. He is polite, but lost.'),
    Q(EXTRAIT('When the teacher asked who had broken the window, Sam suddenly became very interested in his shoelaces.') + 'What does the writer suggest?', 'Sam knows something and avoids looking at the teacher.', ['Sam’s shoelaces are undone.', 'Sam wants new shoes.', 'Sam did not hear the question.'], '“Suddenly” is the clue. He looks down at exactly the wrong moment.'),
    Q(EXTRAIT('The house had not been empty for long. A cup of tea stood on the table, still steaming.') + 'Which words prove that someone left recently?', 'still steaming', ['on the table', 'The house', 'A cup'], 'If the tea is still hot, it was made only minutes ago.'),
    Q(EXTRAIT('Nadia smiled at the other team, shook every hand, and only cried once the bus door had closed.') + 'What sort of person is Nadia?', 'a good loser who hides her disappointment', ['someone who never cares about the result', 'a bad loser', 'someone who has just won'], 'She is polite in public, but she cries in private. Both actions matter.')
  ], 3: [
    Q(EXTRAIT('“Of course you can borrow my bike,” said Leila. “You took such good care of the last one.” Jack looked at the twisted wheel in the corner and said nothing.') + 'What is the tone of Leila’s words?', 'ironic', ['grateful', 'frightened', 'neutral'], 'The twisted wheel shows that Jack broke the last bike. She says the opposite of what she means: that is irony.'),
    Q(EXTRAIT('The villagers said the lake was perfectly safe. They also said, rather quickly, that nobody ever swam there.') + 'What effect does “rather quickly” create?', 'It makes us suspect they are hiding something.', ['It shows they speak good English.', 'It proves they swim very fast.', 'It tells us the lake is small.'], 'Two little words change everything. Fast answers often hide a secret.'),
    Q(EXTRAIT('I was not lost. I simply did not know where I was, or how to get home, or why the trees had started to look the same.') + 'What do we learn about the narrator?', 'The narrator will not admit the truth.', ['The narrator knows the forest well.', 'The narrator is not in a forest.', 'The narrator is a tree expert.'], 'Everything described means “lost”. This is an unreliable narrator: we should not trust every word.'),
    Q(EXTRAIT('By spring, the old boat had new paint, a new sail and, for the first time in ten years, a name.') + 'What does the name suggest?', 'Someone cares about the boat again.', ['The boat has been sold for scrap.', 'The boat is about to sink.', 'The paint is the wrong colour.'], 'We name what matters to us. After ten years of neglect, the boat has a future.')
  ] } },

{ id: 'spelling', titre: 'Tricky words', indice: 'Say the long form: it’s = it is, they’re = they are, who’s = who is. If the long form works, you need the apostrophe.',
  lecon: [
    ['Same sound, different job', '<b>Their</b> owns something. <b>There</b> is a place. <b>They’re</b> means “they are”. Your ears cannot help you here: only the meaning can.', ''],
    ['Its or it’s?', '<b>It’s</b> always means “it is” or “it has”. <b>Its</b> shows who owns something, like <b>his</b> or <b>her</b>, which have no apostrophe either.', D.temps([['it’s', 'it’s raining = it is raining', 1], ['its', 'the cat licked its paw']])],
    ['Noun or verb?', 'In British English, <b>advice</b> and <b>practice</b> are nouns. <b>Advise</b> and <b>practise</b> are verbs. Usually, you <b>affect</b> something (verb) and it has an <b>effect</b> (noun).', '']
  ],
  autre: ['The swap trick', 'Not sure? Swap the word. “The dog wagged it is tail” sounds silly, so write <b>its</b>. “I think it is broken” works, so write <b>it’s</b>. The same test works for your and you’re, whose and who’s.', ''],
  q: { 1: [
    h => { const [p, r, a, e] = h.parmi([['The players forgot ___ boots.', 'their', ['there', 'they’re'], 'The boots belong to the players: their.'], ['Look over ___ !', 'there', ['their', 'they’re'], 'A place: there.'], ['I think ___ late again.', 'they’re', ['their', 'there'], 'They are late: they’re.']]); return qcm(h, `Which word fits? <b>${p}</b>`, r, [...a, 'thier'], e); },
    Q('Which sentence is correct?', 'The dog wagged its tail.', ['The dog wagged it’s tail.', 'The dog wagged its’ tail.', 'The dog wagged it is tail.'], '“It is tail” makes no sense. Its shows who owns the tail.'),
    Q('Which word fits? <b>You are ___ kind.</b>', 'too', ['to', 'two', 'tow'], 'Too means “more than enough” or “also”. Two is the number.')
  ], 2: [
    Q('Which word fits? <b>___ jacket is this?</b>', 'Whose', ['Who’s', 'Whos', 'Who'], 'We ask who owns it: whose. “Who is jacket” makes no sense.'),
    Q('Which sentence is correct?', 'The storm affected the whole town.', ['The storm effected the whole town.', 'The storm had a huge affect.', 'The affect was terrible.'], 'To affect is the verb here. An effect is the result.'),
    Q('Which word fits? <b>My coach gave me some good ___.</b>', 'advice', ['advise', 'advises', 'advices'], 'Advice is the noun, and it has no plural. To advise is the verb.'),
    W('Write the missing word: <b>We were all ready e_cept Tom.</b>', 'except', 'Except means “but not”. To accept means to say yes.'),
    Q('Which word is spelt correctly?', 'necessary', ['neccessary', 'necesary', 'neccesary'], 'One collar, two sleeves: one c, two s’s.'),
    Q('Which word is spelt correctly?', 'definitely', ['definately', 'definitly', 'defiantly'], 'Look for “finite” inside: de-finite-ly. “Defiantly” is a real word, but it means “refusing to obey”.')
  ], 3: [
    Q('British English: which sentence is correct?', 'I practise the piano every day.', ['I practice the piano every day.', 'I have piano practise today.', 'I am practicing the piano.'], 'In British English, practise with an s is the verb. Practice with a c is the noun.'),
    Q('Which word fits? <b>The head teacher’s main ___ is “be kind”.</b>', 'principle', ['principal', 'princely', 'princess'], 'A principle is a rule or an idea. Principal means “most important”, or the head of a school.'),
    Q('Which word fits? <b>The red scarf ___ her coat perfectly.</b>', 'complements', ['compliments', 'completes to', 'complains'], 'Complement: goes well with, like “complete”. Compliment with an i: a nice thing you say.'),
    W('Write the missing word, which means “made of several different kinds”: <b>a var_ous group</b>', 'various', 'From “vary”: the y becomes i, then ous. Various.'),
    Q('Which word is spelt correctly?', 'embarrassed', ['embarassed', 'embarrased', 'embarased'], 'Two r’s and two s’s: you go really red and smile shyly. In French, “embarrassé” also has two r’s and two s’s.')
  ] } },

{ id: 'tenses', titre: 'Telling a story: past tenses', indice: 'Is the action finished? Past simple. Was it in progress? was or were + ing. Did it happen even earlier? had + past participle.',
  lecon: [
    ['The story moves forward', 'The <b>past simple</b> carries the action: he <b>opened</b> the door, <b>saw</b> the light and <b>ran</b>. Many common verbs are irregular: see, saw, seen.', ''],
    ['The background', 'The <b>past continuous</b> paints what was already happening: it <b>was raining</b> when the phone <b>rang</b>.', D.temps([['it was raining', 'background, already going on'], ['the phone rang', 'sudden action', 1]])],
    ['One step further back', 'The <b>past perfect</b> tells what happened <b>before</b>: when we arrived, the train <b>had left</b>. Without “had”, the order changes.', D.temps([['had left', 'first', 1], ['arrived', 'second']])]
  ],
  autre: ['Think of a film', 'Past simple: what the hero does now on screen. Past continuous: what is going on behind the hero. Past perfect: a flashback. Ask yourself which part of the film you are writing.', ''],
  q: { 1: [
    h => { const [v, r] = h.parmi([['write', 'wrote'], ['teach', 'taught'], ['bring', 'brought'], ['catch', 'caught'], ['choose', 'chose'], ['begin', 'began'], ['throw', 'threw'], ['fly', 'flew'], ['break', 'broke'], ['forget', 'forgot']]); return txt(`Write the <b>past simple</b> of “to ${v}”: yesterday, he…`, r, `To ${v}: yesterday, he ${r}.`, { avant: 'he' }); },
    Q('Which word fits? <b>I ___ my homework when the lights went out.</b>', 'was doing', ['did be', 'am doing', 'have done'], 'The homework was in progress. Then the lights went out.'),
    Q('Which sentence is correct?', 'She didn’t see the sign.', ['She didn’t saw the sign.', 'She not saw the sign.', 'She don’t saw the sign.'], 'Did already shows the past. The verb after it goes back to its base form: see.')
  ], 2: [
    h => { const [v, r] = h.parmi([['write', 'written'], ['take', 'taken'], ['swim', 'swum'], ['go', 'gone'], ['speak', 'spoken'], ['begin', 'begun'], ['wear', 'worn'], ['drink', 'drunk'], ['hide', 'hidden'], ['steal', 'stolen']]); return txt(`Complete with the right form of “to ${v}”: she has never ___ before. Write one word.`, r, `After has or had, use the past participle: she has never ${r} before.`); },
    Q('Which words fit? <b>When we reached the cinema, the film ___.</b> We missed the first ten minutes.', 'had started', ['has started', 'starts', 'was start'], 'It started before we reached the cinema: one step further back, so had + participle.'),
    Q('Which sentence mixes its tenses by mistake?', 'He opened the box and finds a map.', ['He opened the box and found a map.', 'He opens the box and finds a map.', 'He had opened the box and found a map.'], 'Opened is past, finds is present. Choose one tense and keep it.'),
    Q('Which words fit? <b>I ___ this film three times, and I still love it.</b>', 'have seen', ['saw', 'am seeing', 'had see'], 'There is no finished date, and it matters now: present perfect.')
  ], 3: [
    Q('What is the difference? <b>A. When Mum came home, we ate. B. When Mum came home, we had eaten.</b>', 'In A, we ate after she arrived. In B, we ate before.', ['There is no difference.', 'In A, we ate before she arrived. In B, after.', 'In B, we never ate.'], '“Had eaten” takes us one step back: the meal was already over.'),
    Q('Which words fit? <b>By the time the police arrived, the thief ___ for an hour.</b>', 'had been running', ['has been running', 'is running', 'was ran'], 'An action in progress up to another past moment: had been + ing.'),
    Q('Which sentence uses “used to” correctly?', 'I used to live near the sea.', ['I use to live near the sea.', 'I didn’t used to live near the sea.', 'I was used to live near the sea.'], 'Used to + verb: a past habit or situation that is over. After didn’t, write “use to”.'),
    Q('Which pair fits? <b>She ___ on the sofa all afternoon. She ___ her keys on the table.</b>', 'lay, laid', ['laid, lay', 'lied, laid', 'laid, lied'], 'To lie, she lay: to be stretched out. To lay something, she laid it: to put it down. Even adults mix them up.')
  ] } },

{ id: 'disguise', titre: 'French in disguise', indice: 'Ask: would an English child say this, or am I translating word for word?',
  lecon: [
    ['False friends', 'Some words look French but mean something else. A <b>library</b> is not a shop: you borrow books there. <b>Actually</b> means “in fact”, not “right now”.', D.temps([['library', 'bibliothèque'], ['bookshop', 'librairie'], ['actually', 'en fait'], ['currently', 'actuellement']])],
    ['French grammar in English words', '“I have 12 years” is French in disguise. English says <b>I am 12</b>. We also say I <b>am</b> hungry, I <b>am</b> right, and I <b>agree</b>.', ''],
    ['For and since', 'For + a length of time: <b>for</b> three years. Since + a starting point: <b>since</b> 2023. Both often go with the present perfect: I <b>have lived</b> here for three years.', '']
  ],
  autre: ['Two maps, one town', 'French and English describe the same things with different maps. Do not translate the words: translate the idea. Before writing, hear the whole sentence in English in your head.', ''],
  q: { 1: [
    Q('How do you say « J’ai 12 ans » ?', 'I am 12.', ['I have 12 years.', 'I have 12.', 'I am 12 years.'], 'English uses to be for age. You can also say “I am 12 years old”.'),
    Q('Where do you <b>borrow</b> books?', 'in a library', ['in a bookshop', 'in a librairie', 'in a stationery'], 'Library: bibliothèque. Bookshop: librairie.'),
    Q('Which sentence is correct?', 'I agree with you.', ['I am agree with you.', 'I am agreed with you.', 'I agree you.'], 'Agree is already a verb. It does not need “am”.')
  ], 2: [
    Q('What does “actually” mean in “Actually, I hate mushrooms”?', 'en fait', ['actuellement', 'activement', 'parfois'], 'Actually: in fact. For « actuellement », say “currently”.'),
    Q('Which word fits? <b>We have lived here ___ 2023.</b>', 'since', ['for', 'from', 'during'], '2023 is a starting point: since. We would say “for three years”.'),
    Q('Which sentence is correct?', 'I have known her for years.', ['I know her since years.', 'I know her for years.', 'I have known her since years.'], 'It started in the past and is still true: present perfect, then for + a length of time.'),
    Q('Which sentence is natural English?', 'She has brown hair.', ['She has the brown hairs.', 'She has brown hairs.', 'Her hairs are brown.'], 'Hair on your head has no plural and no “the” here.'),
    Q('A “sensible” friend is…', 'someone who makes good decisions', ['someone who cries easily', 'someone you can see', 'someone who smells nice'], 'Sensible: raisonnable. For « sensible », say “sensitive”.')
  ], 3: [
    Q('« Il m’a demandé si j’assistais au concert. » Which translation is right?', 'He asked me if I was attending the concert.', ['He demanded me if I assisted the concert.', 'He asked to me if I assisted to the concert.', 'He demanded if I was assisting at the concert.'], 'To ask: demander. To attend: assister à. To demand means « exiger », and to assist means « aider ».'),
    Q('Which word fits? <b>The information ___ correct.</b>', 'is', ['are', 'were', 'have been'], 'Information has no plural in English, like advice, homework and furniture.'),
    Q('Which sentence is correct?', 'I look forward to seeing you.', ['I look forward to see you.', 'I look forward seeing you.', 'I am looking forward to see you.'], 'Here “to” is a preposition, so the verb takes -ing.'),
    Q('What does “eventually” mean?', 'finalement, au bout d’un moment', ['éventuellement', 'immédiatement', 'rarement'], 'Eventually: in the end. For « éventuellement », say “possibly”.')
  ] } },

{ id: 'punctuation', titre: 'Punctuation with power', indice: 'Read it aloud. A comma is a short breath. If both halves could be full sentences, a comma alone is not enough.',
  lecon: [
    ['The apostrophe has two jobs', 'It shows <b>missing letters</b>: do not, don’t. It also shows <b>who owns something</b>: the girl’s bag (one girl), the girls’ bags (several girls). It never makes a plural.', ''],
    ['Speech', 'Put the exact words between speech marks, and the punctuation <b>inside</b>: “Run<b>!</b>” she shouted. New speaker, new line.', ''],
    ['Semicolon and colon', 'A <b>semicolon</b> joins two sentences that are close: I was tired; I kept going. A <b>colon</b> opens the door to an explanation or a list: he had one rule: never give up.', D.temps([[',', 'short pause'], [';', 'two linked sentences', 1], [':', 'here comes the explanation']])]
  ],
  autre: ['Road signs', 'Punctuation guides your reader like road signs. Comma: slow down. Semicolon: nearly stop, the road continues. Colon: look ahead. Full stop: stop. Missing signs cause crashes: “Let’s eat, Grandma!” is not “Let’s eat Grandma!”', ''],
  q: { 1: [
    Q('Which one is correct for a bike that belongs to <b>one</b> boy?', 'the boy’s bike', ['the boys bike', 'the boys’ bike', 'the boy bike’s'], 'One boy: add ’s.'),
    Q('Which sentence is correct?', 'I bought three apples.', ['I bought three apple’s.', 'I bought three apples’.', 'I bought three apple.'], 'An apostrophe never makes a plural.'),
    Q('Where does the comma save someone’s life?', 'Let’s eat, Grandma!', ['Let’s, eat Grandma!', 'Let’s eat Grandma,!', ', Let’s eat Grandma!'], 'The comma shows that we are talking to Grandma, not eating her.')
  ], 2: [
    Q('Which one is correct for a changing room used by <b>several</b> players?', 'the players’ changing room', ['the player’s changing room', 'the players changing room’s', 'the players’s changing room'], 'Several players: the word already ends with s, so the apostrophe goes after it.'),
    Q('Which one is correct?', 'the children’s books', ['the childrens’ books', 'the childrens books', 'the children books’'], 'Children is already plural and does not end with s: add ’s.'),
    Q('Which sentence is punctuated correctly?', '“Where are you going?” asked Zoe.', ['“Where are you going” asked Zoe?', '“Where are you going”? asked Zoe.', 'Where are you going? “asked Zoe.”'], 'The question mark belongs to her words, so it stays inside the speech marks.'),
    Q('Which sentence is correct?', 'It was late, so we went home.', ['It was late we went home.', 'It was late, we went home.', 'It was, late so we went home.'], 'Two full sentences need more than a comma. Here, “so” joins them.')
  ], 3: [
    Q('Which sentence uses the semicolon correctly?', 'The sun was setting; the birds fell silent.', ['The sun; was setting the birds fell silent.', 'When the sun set; the birds fell silent.', 'I like: cats; dogs.'], 'Each half could be a full sentence. “When the sun set” could not.'),
    Q('Which sentence uses the colon correctly?', 'She had one fear: spiders.', ['She had: one fear spiders.', 'Her fear was: of spiders.', 'She: had one fear, spiders.'], 'Before the colon, a full sentence. After it, the explanation.'),
    Q('<b>A. My brother who lives in Rome is a chef. B. My brother, who lives in Rome, is a chef.</b> What do the commas in B tell us?', 'The information is extra: I probably have only one brother.', ['I have many brothers.', 'Rome is not important to him.', 'Nothing: commas are decoration.'], 'Between commas, it is extra information. In A, we need it to know which brother.'),
    Q('Why does the hyphen matter in “a man-eating shark”?', 'Without it, a man could be eating a shark.', ['It makes the word look longer.', 'It shows that the shark is a man.', 'It replaces the word “and”.'], 'Man-eating shark: the shark eats people. Man eating shark: dinner at a fish restaurant.')
  ] } },

{ id: 'vocabulary', titre: 'Words that open doors', indice: 'Break the word up: prefix, root, suffix. Then test your guess in the sentence.',
  lecon: [
    ['Build it, break it', '<b>Un-believ-able</b>: not, believe, can be. Many long words are short words with pieces added at the start and at the end.', ''],
    ['Roots travel', 'English borrowed thousands of words from Latin and Greek. <b>Port</b> means “carry”: transport, export, portable. <b>Spect</b> means “look”: inspect, spectator.', D.temps([['tele', 'far'], ['bio', 'life'], ['graph', 'write'], ['port', 'carry']])],
    ['Your secret weapon', 'You know French, so formal English words look familiar: commence, liberty, descend. Everyday words are often shorter: start, freedom, go down. Pick the one that suits your reader.', '']
  ],
  autre: ['Building bricks', 'Think of a word as a toy made of bricks. Take “disappear”: appear is the big brick, dis turns it round. If you know 20 small bricks, you can read hundreds of words you have never seen.', ''],
  q: { 1: [
    Q('What does “un” do in “unfair”?', 'It makes the word mean the opposite.', ['It makes it stronger.', 'It makes it plural.', 'It means “again”.'], 'Unfair: not fair. Like unhappy, unlucky, unlock.'),
    Q('What does “rewrite” mean?', 'to write again', ['to write badly', 'to stop writing', 'to write before'], 'Re means “again”: redo, replay, rebuild.'),
    Q('Which word is a stronger way to say “very tired”?', 'exhausted', ['sleepyish', 'relaxed', 'awake'], 'One strong word beats “very” + a weak word.')
  ], 2: [
    Q('<b>“The path was so narrow that we had to walk in single file.”</b> What does “narrow” mean?', 'not wide', ['very long', 'very dark', 'dangerous'], 'They walk one behind the other, so there is no room: not wide.'),
    Q('“Tele” means “far” and “scope” means “look at”. What is a telescope for?', 'seeing things that are far away', ['speaking to people far away', 'writing at night', 'measuring the temperature'], 'Far + look: to see far away.'),
    Q('Which word means “impossible to see”?', 'invisible', ['unvisible', 'disvisible', 'invisual'], 'In + vis (see) + ible (can be).'),
    Q('Which word is the most <b>formal</b>?', 'to assist', ['to help', 'to give a hand', 'to help out'], 'Assist comes from French. It sounds official. With friends, say “help”.'),
    Q('<b>“He was reluctant to jump: he stood on the edge for ten minutes.”</b> What does “reluctant” mean?', 'not willing', ['excited', 'too heavy', 'very fast'], 'Ten minutes on the edge: he does not really want to jump.')
  ], 3: [
    Q('“Bene” means “well” and “vol” comes from “to want”. What is a benevolent king like?', 'kind, he wants good things for others', ['cruel', 'very rich', 'good at flying'], 'He wishes others well. The opposite is malevolent.'),
    Q('Which word is closest to “meticulous”?', 'very careful about details', ['very small', 'rather lazy', 'slightly ill'], 'A meticulous person checks every detail.'),
    Q('<b>“Slim”, “skinny” and “slender” all mean thin.</b> Which one usually sounds negative?', 'skinny', ['slim', 'slender', 'none of them'], 'Words carry a feeling, called a connotation. Skinny suggests “too thin”.'),
    Q('<b>“The evidence was ambiguous: both sides claimed it proved them right.”</b> What does “ambiguous” mean?', 'having more than one possible meaning', ['completely false', 'very old', 'easy to understand'], 'Both sides read it differently, so it can mean two things.'),
    Q('Which sentence uses “literally” correctly?', 'The word “telephone” literally means “far sound”.', ['I literally died laughing.', 'My bag literally weighs a million tonnes.', 'He literally exploded with anger.'], 'Literally: in the exact sense of the words. In the other three, nobody died or exploded.')
  ] } },

{ id: 'figurative', titre: 'Painting with words', indice: 'Like or as: simile. It is something else: metaphor. An object acts like a person: personification.',
  lecon: [
    ['Simile or metaphor?', 'A <b>simile</b> compares with <b>like</b> or <b>as</b>: he ran like the wind. A <b>metaphor</b> goes further: the classroom <b>was</b> a zoo.', D.temps([['Simile', 'as cold as ice, like ice'], ['Metaphor', 'his heart was ice', 1]])],
    ['Things that come alive', '<b>Personification</b> gives human actions to things: the wind whispered, the alarm clock screamed at me.', ''],
    ['Sounds', '<b>Alliteration</b> repeats the same first sound: seven silent snakes. <b>Onomatopoeia</b> is a word that sounds like the noise: buzz, crash, hiss. Always ask: what <b>effect</b> does it have on me?', '']
  ],
  autre: ['Take a photo, then paint it', '“The sea was rough” is a photo. “The sea chewed the boat” is a painting: you feel the danger. When you meet an image, ask what the two things share. The sea and a mouth? Both can destroy.', ''],
  q: { 1: [
    Q('<b>“Her smile was as bright as the sun.”</b> What is this?', 'a simile', ['a metaphor', 'an onomatopoeia', 'an alliteration'], 'As… as: a comparison, so a simile.'),
    Q('Which word is an onomatopoeia?', 'splash', ['water', 'quietly', 'wet'], 'Say it aloud: splash sounds like the noise.'),
    Q('<b>“The wind whispered through the trees.”</b> What does the wind do here?', 'It acts like a person.', ['It stops.', 'It talks about trees.', 'It gets colder.'], 'Only people whisper. This is personification.')
  ], 2: [
    Q('<b>“The exam was a mountain, and I had no rope.”</b> What does this metaphor suggest?', 'The exam felt very hard, and I was not ready.', ['The exam took place outdoors.', 'I like climbing.', 'The exam was very short.'], 'Mountain: big and hard to climb. No rope: no preparation.'),
    Q('Which sentence contains an alliteration?', 'Silver snakes slid silently.', ['The snake was long.', 'The snake hissed.', 'It moved like a river.'], 'The same sound at the start of each word. Here the s’s also sound like a snake.'),
    Q('Which one is a metaphor?', 'His bedroom was a battlefield.', ['His bedroom was like a battlefield.', 'His bedroom was as messy as mine.', 'His bedroom was untidy.'], 'No like, no as: the bedroom <b>is</b> the battlefield.'),
    Q('<b>“I have told you a million times!”</b> What is this?', 'hyperbole, a huge exaggeration', ['a simile', 'a precise number', 'personification'], 'Nobody counted to a million. The exaggeration shows how annoyed the speaker is.')
  ], 3: [
    Q('<b>“The city never sleeps; it only blinks.”</b> What does “blinks” suggest?', 'The quiet moments are very short.', ['The city has eyes.', 'The lights are broken.', 'People are always asleep.'], 'A blink lasts less than a second. The city rests for no longer than that.'),
    Q('<b>“Clouds the colour of bruises gathered over the house.”</b> What mood does this create?', 'threatening, something bad may happen', ['joyful', 'sleepy and safe', 'funny'], 'Bruises make us think of pain and violence. Weather often announces events: that is foreshadowing.'),
    Q('Why might a writer use very short sentences in a chase? <b>“He ran. He fell. Footsteps.”</b>', 'to speed up the rhythm and build tension', ['to save paper', 'to describe the landscape', 'to show that he is bored'], 'Short sentences sound like quick breaths. Form and meaning work together.'),
    Q('What is the best way to improve <b>“The old door was scary”</b>?', 'The door groaned, as if it knew what was behind it.', ['The old door was very, very scary.', 'The door was an old and scary old door.', 'The door was scary, in my opinion.'], 'It shows the fear instead of naming it. The door seems alive.')
  ] } },

{ id: 'sentences', titre: 'Stronger sentences', indice: 'Find the main idea of the sentence, then see what the rest adds: who, when, why, on what condition.',
  lecon: [
    ['Join your ideas', 'Three short sentences can become one strong one. <b>Although</b> shows a contrast, <b>because</b> a reason, <b>unless</b> a condition, <b>while</b> two actions at once.', ''],
    ['Relative clauses', '<b>Who</b> for people, <b>which</b> for things, <b>whose</b> for owners, <b>where</b> for places: the girl <b>whose</b> dog won the prize lives next door.', ''],
    ['Active or passive', 'Active: the storm <b>destroyed</b> the bridge. Passive: the bridge <b>was destroyed</b>. Use the passive when the victim matters more, or when nobody knows who did it.', D.temps([['Active', 'someone stole the map'], ['Passive', 'the map was stolen', 1]])]
  ],
  autre: ['Camera angles', 'A sentence is a camera. Active: film the thief stealing the map. Passive: film the empty table, where the map was. Same event, different angle. Decide what your reader should look at.', ''],
  q: { 1: [
    Q('Which word fits? <b>I stayed inside ___ it was raining.</b>', 'because', ['although', 'unless', 'but'], 'The rain is the reason: because.'),
    Q('Which word fits? <b>That is the boy ___ lives next door.</b>', 'who', ['which', 'whose', 'where'], 'A person who does something: who.'),
    Q('Which sentence is correct?', 'Everyone is ready.', ['Everyone are ready.', 'Everyone be ready.', 'Everyones are ready.'], 'Everyone means many people, but the verb is singular: is.')
  ], 2: [
    Q('Which word fits? <b>___ he was afraid, he opened the door.</b>', 'Although', ['Because', 'Unless', 'So'], 'We expect him to run away. Although shows the contrast.'),
    Q('Which one is the passive form of “Someone has stolen my bike”?', 'My bike has been stolen.', ['My bike has stolen.', 'My bike was stealing.', 'My bike is been stolen.'], 'Keep the tense of has stolen: has been + stolen.'),
    Q('Which word fits? <b>The player ___ shirt was torn scored twice.</b>', 'whose', ['who', 'who’s', 'which'], 'The shirt belongs to the player: whose.'),
    Q('Which word fits? <b>You can’t come in ___ you have a ticket.</b>', 'unless', ['if', 'because', 'so that'], 'Unless means “if… not”: if you do not have a ticket, you can’t come in.'),
    Q('Which word shows that the speaker is <b>almost sure</b>? <b>The lights are off. They ___ be asleep.</b>', 'must', ['might', 'could', 'can’t'], 'Must: I am nearly certain. Might and could: it is possible. Can’t: I am nearly sure it is false.')
  ], 3: [
    Q('Which sentence is correct?', 'If I had known, I would have come.', ['If I would have known, I would have come.', 'If I knew, I would have came.', 'If I had known, I would came.'], 'An imaginary past: if + had + participle, then would have + participle.'),
    Q('In formal English, which word fits? <b>If I ___ you, I would apologise.</b>', 'were', ['am', 'be', 'will be'], 'I am not you: it is imaginary. This is the subjunctive, used even with I, he and she.'),
    Q('What is wrong with this sentence? <b>“Running for the bus, my hat fell off.”</b>', 'It sounds as if the hat was running.', ['There is no verb.', 'Hat should be plural.', 'Nothing is wrong.'], 'The person who runs must be the subject: “Running for the bus, I lost my hat.”'),
    Q('Why would a company write <b>“Mistakes were made”</b>?', 'to avoid saying who made them', ['to show who is guilty', 'because the active voice does not exist', 'to make the sentence longer'], 'The passive can hide who did it. Good readers ask: by whom?'),
    Q('Which word fits in formal English? <b>Neither of the answers ___ correct.</b>', 'is', ['are', 'were', 'have been'], 'Neither means “not one and not the other”: one at a time, so singular.')
  ] } }
];
Object.assign(BD, {
  'anglais.inference': ['Il dit qu’il adore mon dessin. Trop content !', 'Il l’a regardé à l’envers. Read the clues.'], 'anglais.spelling': ['There, their, they’re : c’est le même mot, non ?', 'Same sound. Three completely different jobs.'],
  'anglais.tenses': ['When I arrived, they ate the cake !', 'They <b>had eaten</b> it. Il ne reste que des miettes.'], 'anglais.disguise': ['I have 12 years and I am agree !', 'I can hear the French under the disguise.'],
  'anglais.punctuation': ['Let’s eat Grandma !', 'Avec une virgule. Vite. Pour elle.'], 'anglais.vocabulary': ['Ce mot fait 14 lettres. J’abandonne.', 'Coupe-le en trois. Tu connais déjà les morceaux.'],
  'anglais.figurative': ['My room is a jungle !', 'Une métaphore. Enfin, j’espère.'], 'anglais.sentences': ['The biscuits were eaten.', 'Nice passive. Eaten by whom?']
});
Object.assign(PLUS, {
  'anglais.inference': ['<b>Nobody says it. You know it anyway.</b> How?', 'In very short stories, readers imagine most of the plot themselves. The fewer words there are, the more each one must work.'], 'anglais.spelling': ['<b>Your ears can’t save you here.</b> Your brain can.', 'The k in “knight” used to be pronounced. The sound disappeared, but the spelling stayed.'],
  'anglais.tenses': ['<b>Time travel, without a machine.</b> Just verbs.', '“Went” was first the past of another verb, “to wend”. Go borrowed it and never gave it back.'], 'anglais.disguise': ['<b>Some words wear a mask.</b> Can you spot them?', 'After 1066, the rulers of England spoke French. That is why English says cow in the field, but beef on the plate.'],
  'anglais.punctuation': ['<b>One comma can save a life.</b> Ask Grandma.', 'The semicolon appeared in a book printed in Venice in the 1490s. Writers still argue about it.'], 'anglais.vocabulary': ['<b>Big words are small words in a long coat.</b>', 'Shakespeare’s plays contain the first written record we have of many words and expressions. Some were probably already used in the street.'],
  'anglais.figurative': ['<b>Words can paint.</b> Pick up your brush.', 'You use metaphors all day: time flies, you break the ice, you catch a cold. Nobody actually catches anything.'], 'anglais.sentences': ['<b>Same idea, better sentence.</b> Change the angle.', 'You can put “only” in several places in “She told him that she loved him”. Each place changes the meaning. Try it!']
});
PARCOURS[0].matieres.push({ id: 'anglais', nom: 'Anglais', skills: ANGLAIS_6E });
MI_ANNEE.anglais = ['inference', 'spelling', 'tenses', 'disguise', 'punctuation', 'vocabulary'];
Object.assign(AVANT, { 'anglais.punctuation': 'anglais.spelling', 'anglais.sentences': 'anglais.tenses', 'anglais.figurative': 'anglais.inference' });

/* Mini-jeu « The newsroom » : mêmes règles que le message piraté. Ne pas changer l'ordre des messages. */
const REDAC = { 1: [
  'BREAKING NEWS: a penguin has escaped from the zoo. The keepers say [their|they’re|spelling|They are looking: they’re.] looking everywhere. Yesterday, it [swimmed|swam|tenses|To swim, it swam.] across the lake and stole three [fish’s|fish|punctuation|An apostrophe never makes a plural.] from a picnic.',
  'Our school team [winned|won|tenses|To win, they won.] the final on Saturday. The fans shouted so loudly that they lost [there|their|spelling|Their own voices: their.] voices. “I am [to|too|spelling|Too means “more than enough”.] tired to speak,” said the captain.',
  'Lost: one grey cat. [Its|It’s|spelling|It is very shy: it’s.] very shy, but it loves cheese. Last night, it [runned|ran|tenses|To run, it ran.] into the park and did not [came|come|tenses|After did not, use the base form: come.] back. Please call us!',
  'A boy from our town has built a robot. He [have|is|disguise|English uses to be for age: he is 12.] only 12 years old. The robot can open [it’s|its|spelling|Its own eyes: no apostrophe.] eyes and make pancakes. Last week, it [maked|made|tenses|To make, it made.] forty of them.',
  'The old lighthouse is for sale. Nobody [live|lives|sentences|Nobody is singular: lives.] there now, but people say that [theirs|there’s|spelling|There is a ghost: there’s.] a ghost on the stairs. A visitor [hear|heard|tenses|Last week is in the past: heard.] it laugh last week.',
  'Snow has closed the road. Everyone [are|is|sentences|Everyone takes a singular verb: is.] stuck in the village. [Your|You’re|spelling|You are welcome: you’re.] welcome to sleep in the school hall. Bring warm [sock’s|socks|punctuation|An apostrophe never makes a plural.] and a torch.'
 ], 2: [
  'The guard whispered: “Tell me [whose|who’s|spelling|Who is there: who’s.] there!” Nobody answered. The door, which he had locked an hour before, [stand|stood|tenses|The story is in the past: stood.] wide open. Someone had [stole|stolen|tenses|After had, use the past participle: stolen.] the golden mask.',
  'We have lived on this island [since|for|disguise|Three years is a length of time: for.] three years. My sister found a job at the [librairie|library|disguise|Where you borrow books: library.]. She loves it, although the [informations|information|disguise|Information has no plural.] on the website is always wrong.',
  'The coach gave me some [advise|advice|spelling|Advice is the noun.] before the match. “Keep [you’re|your|spelling|Your own eyes: your.] eyes on the ball,” he said. I did, and I [catched|caught|tenses|To catch, I caught.] it with my nose.',
  'Three [student’s|students|punctuation|An apostrophe never makes a plural.] discovered a secret room behind the stage. Inside, they [find|found|tenses|The story is in the past: found.] a dusty piano [who|that|sentences|Who is for people. For a thing, use that.] still worked.',
  'Good news for the village: the bakery [were|was|sentences|One bakery: was.] saved by a group of children. They sold so many cakes that [there|they’re|spelling|They are rich: they’re.] almost rich. [Its|It’s|spelling|It is a sweet story: it’s.] a sweet story!',
  'The storm had a terrible [affect|effect|spelling|An effect is the result: the noun.] on the harbour. Two boats were [broke|broken|tenses|After were, use the past participle: broken.], and one was [throwed|thrown|tenses|To throw, threw, thrown.] onto a roof.'
 ], 3: [
  'By the time the firefighters arrived, the cat had already [went|gone|tenses|After had, use the past participle: gone.] home. “Nobody [have|has|sentences|Nobody is singular: has.] thanked us,” said the chief, looking up at the empty tree. The [cats|cat’s|punctuation|The owner of the cat: cat’s.] owner sent them a cake instead.',
  'The scientist [who’s|whose|spelling|The robot belongs to the scientist: whose.] robot escaped last night is asking for help. It is not dangerous, but it [lie|lies|sentences|It is singular: lies.] about everything, including [it’s|its|spelling|Its own name: no apostrophe.] own name.',
  'I am looking forward to [meet|meeting|disguise|After look forward to, the verb takes ing.] the author of this book. She has been writing [since|for|disguise|Twenty years is a length of time: for.] twenty years, yet every new story [feel|feels|sentences|Every story is singular: feels.] different.',
  'If the mayor had [knew|known|tenses|After had, use the past participle: known.] about the hole, he would not have [fell|fallen|tenses|After have, use the past participle: fallen.] into it. The photograph has already been seen by more [then|than|spelling|To compare, use than.] a million people.',
  'The [childrens’|children’s|punctuation|Children is already plural: add ’s.] choir sang in the square last night. Although it was freezing, nobody [leaved|left|tenses|To leave, left.] before the last song. Even the statues seemed [quiet|quite|spelling|Quite means “rather”. Quiet means “silent”.] moved.',
  'Each of the explorers [were|was|sentences|Each is singular: was.] given a map, a torch and a whistle. They walked [passed|past|spelling|Past shows a movement beyond something.] the ruins and [begun|began|tenses|Without have or had, use the past simple: began.] to climb.'
 ], 4: [
  'Neither of the witnesses [were|was|sentences|Neither is singular in formal English: was.] able to describe the thief. One of them, [who’s|whose|spelling|The glasses belong to the witness: whose.] glasses had been broken, remembered only a smell of oranges. The police [has|have|sentences|In English, the police is plural: have.] asked every fruit seller in town to come forward.',
  'The head teacher, a woman of firm [principals|principles|spelling|Principles are rules. A principal runs a school.], refused to cancel the trip. “If I [was|were|sentences|Imaginary situation: if I were, in formal English.] you, I would pack a raincoat,” she said. We should have [took|taken|tenses|After have, use the past participle: taken.] her advice.',
  'The critics agree that the sequel is not [quiet|quite|spelling|Quite means “completely” here. Quiet means “silent”.] as good as the original. The plot hardly [make|makes|sentences|The plot is singular: makes.] sense, and the hero spends half the film [laying|lying|tenses|To lie: to be stretched out. To lay needs an object.] on a beach.',
  'She had [swam|swum|tenses|After had, use the past participle: swum.] across the bay before anyone else was awake. Her two [brother’s|brothers’|punctuation|Two brothers own the records: the apostrophe goes after the s.] records were broken in a single morning. Neither of them [have|has|sentences|Neither is singular in formal English: has.] spoken to her since.',
  'Anyone who [want|wants|sentences|Anyone is singular: wants.] to join the expedition must know how to read a map. Last year, two climbers ignored the guide and [loosed|lost|tenses|To lose, they lost.] their way. They had [drank|drunk|tenses|After had, use the past participle: drunk.] all their water by noon, and only a [shepherds|shepherd’s|punctuation|One shepherd owns the whistle: ’s.] whistle saved them.',
  'The results of the experiment [was|were|sentences|The subject is results, plural: were.] surprising. The plants that had been [spoke|spoken|tenses|After been, use the past participle: spoken.] to every day grew faster [then|than|spelling|To compare, use than.] the others. The scientists now [practice|practise|spelling|British English: the verb takes an s.] their jokes in the greenhouse.'
 ] };
const TRUC_EN = {
  spelling: ['Same sound, wrong word', 'Say the long form. If “it is” works, write <b>it’s</b>. If “they are” works, write <b>they’re</b>. If “who is” works, write <b>who’s</b>.', 'The cat licked <s>it’s</s> <b>its</b> paw. “It is paw” makes no sense.'],
  tenses: ['Irregular verbs', 'Look at the time words, then at the helper. After <b>have</b>, <b>had</b>, <b>was</b> or <b>been</b>, use the past participle.', 'She has <s>broke</s> <b>broken</b> it. Break, broke, broken.'],
  punctuation: ['The apostrophe', 'It shows an owner or missing letters. It never makes a plural.', 'Two <s>dog’s</s> <b>dogs</b>, but the <b>dog’s</b> bowl.'],
  disguise: ['French in disguise', 'Would an English child say it? Do not translate word for word.', 'I <s>have</s> <b>am</b> 12 years old.'],
  sentences: ['The boss of the verb', 'Find the subject. <b>Everyone</b>, <b>nobody</b>, <b>each</b> and <b>neither</b> take a singular verb.', 'Everyone <s>are</s> <b>is</b> here.']
};
