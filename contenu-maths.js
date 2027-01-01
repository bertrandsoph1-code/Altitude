/* Maths, parcours 6e. Chaque compétence : lecon (cartes), autre (explication différente), indice, q[niveau] = gabarits.
   Niveau 1 = CM1-CM2, niveau 2 = attendus de 6e, niveau 3 = 6e solide ou défi.
   Ne pas changer les "id" ni l'ordre des gabarits : la progression enregistrée s'y réfère. */
const MATHS = [
{ id: 'grands', titre: 'Grands nombres', indice: 'Sépare les chiffres par paquets de 3 en partant de la droite : unités, mille, millions, milliards.',
  lecon: [
    ['Des paquets de trois', 'Un grand nombre se lit par <b>classes</b> de trois chiffres. Dans chaque classe, on retrouve toujours centaines, dizaines, unités.', D.tableau([['Classe', 'millions', 'mille', 'unités'], ['4\u202f082\u202f315', '4', '082', '315']])],
    ['« Chiffre des » ou « nombre de » ?', 'Dans 4\u202f582, le <b>chiffre</b> des centaines est 5. Mais le <b>nombre</b> de centaines est 45, car 4\u202f582 = 45 × 100 + 82.', D.tableau([['4\u202f582', '45 centaines', 'et 82']])],
    ['Le zéro garde la place', 'Trois millions quarante-cinq mille vingt s’écrit 3\u202f045\u202f020. Sans les zéros, les autres chiffres glisseraient et le nombre changerait.', '']
  ],
  autre: ['Pense à des billets', 'Avec 4\u202f582 €, combien de billets de 100 € peux-tu avoir ? 45, et il reste 82 €. C’est exactement le nombre de centaines.', D.modele([['4 582 €', [['45 billets de 100', 230, 1], ['82 €', 70]]]])],
  q: { 1: [
    h => { const r = [['unités', 1], ['dizaines', 10], ['centaines', 100], ['unités de mille', 1000], ['dizaines de mille', 1e4], ['centaines de mille', 1e5]], [n, v] = h.parmi(r), x = h.melange([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6).join(''); return num(`Dans ${fr(+x)}, quel est le <b>chiffre</b> des ${n} ?`, Math.floor(x / v) % 10, `On compte les rangs depuis la droite : unités, dizaines, centaines, puis mille. Le chiffre des ${n} est ${Math.floor(x / v) % 10}.`); },
    h => { const a = h.n(2, 8), b = h.n(1, 8), x = a * 1e5 + b * 1e4 + h.n(1, 9) * 100, l = [x, a * 1e5 + (b + 1) * 1e4, a * 1e5 + b * 1e3 + 999, a * 1e4 + 9999], m = Math.max(...l); return qcm(h, 'Quel est le plus grand nombre ?', fr(m), l.filter(v => v !== m).map(fr), 'D’abord, on compare le nombre de chiffres. S’il est égal, on compare chiffre par chiffre en partant de la <b>gauche</b>.'); }
  ], 2: [
    h => { const c = h.n(112, 989), r = h.n(10, 99), x = c * 100 + r; return num(`Combien y a-t-il de centaines <b>en tout</b> dans ${fr(x)} ?`, c, `${fr(x)} = ${c} × 100 + ${r}. Il y a donc ${c} centaines en tout, et pas seulement ${c % 10}.`); },
    h => { const a = h.n(2, 9), b = h.parmi([[20, 'vingt'], [45, 'quarante-cinq'], [60, 'soixante'], [7, 'sept']]), c = h.parmi([[8, 'huit'], [30, 'trente'], [15, 'quinze']]), n = ['', '', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf'][a]; return num(`Écris en chiffres : <b>${n} millions ${b[1]} mille ${c[1]}</b>`, a * 1e6 + b[0] * 1e3 + c[0], `Trois classes : ${a} | ${String(b[0]).padStart(3, '0')} | ${String(c[0]).padStart(3, '0')}. Chaque classe après la première a toujours trois chiffres, donc ${fr(a * 1e6 + b[0] * 1e3 + c[0])}.`); }
  ], 3: [
    h => { const a = h.n(2, 9), b = h.n(1, 9) * 100; return num(`Combien y a-t-il de <b>millions</b> dans ${a} milliards ${b} millions ?`, a * 1000 + b, `1 milliard = 1\u202f000 millions. Donc ${a} milliards = ${fr(a * 1000)} millions, et on ajoute ${b} : ${fr(a * 1000 + b)}.`); },
    h => { const a = h.n(2, 9), x = a * 1e9; return num(`Quel nombre vient <b>juste avant</b> ${fr(x)} ?`, x - 1, `${fr(x)} − 1 = ${fr(x - 1)}. Tous les rangs à zéro deviennent des 9.`); }
  ] } },

{ id: 'fractions', titre: 'Comprendre les fractions', indice: 'Le nombre du bas dit en combien de parts égales on coupe UNE unité. Celui du haut dit combien de parts on prend.',
  lecon: [
    ['Couper puis prendre', `Dans ${frac(3, 4)}, le <b>dénominateur</b> 4 dit qu’on coupe l’unité en 4 parts égales. Le <b>numérateur</b> 3 dit qu’on en prend 3.`, D.barre(3, 4)],
    ['Plus grand que 1', `${frac(7, 4)}, c’est 7 quarts. Avec 4 quarts on fait une unité entière, et il reste 3 quarts : ${frac(7, 4)} = 1 + ${frac(3, 4)}.`, D.barre(7, 4)],
    ['Une fraction est un nombre', `${frac(7, 4)} a sa place sur la droite graduée, entre 1 et 2. C’est aussi le résultat <b>exact</b> de 7 ÷ 4 : le nombre qui, multiplié par 4, donne 7.`, D.ligne(0, 3, 4, 1.75, '7/4')]
  ],
  autre: ['Pense à des pizzas', `7 parts de pizza, quand chaque pizza est coupée en 4 : tu as 1 pizza entière et 3 parts. Tu as donc mangé ${frac(7, 4)} de pizza, plus d’une pizza !`, D.barre(7, 4)],
  q: { 1: [
    h => { const b = h.n(3, 8), a = h.n(1, b - 1); return qcmFrac(h, 'Quelle fraction de la barre est colorée ?', [a, b], [[b - a, b], [a, b + 1], [a + 1, b], [a, b - a], [b, a]], `La barre est coupée en ${b} parts égales et ${a} ${a > 1 ? 'sont colorées' : 'est colorée'}.`, { vis: D.barre(a, b) }); },
    h => { const b = h.n(3, 9), d = h.n(0, 2), a = b + d - 1 || 1; const r = a < b ? 'plus petite que 1' : a === b ? 'égale à 1' : 'plus grande que 1'; return qcm(h, `La fraction ${frac(a, b)} est :`, r, ['plus petite que 1', 'égale à 1', 'plus grande que 1'], `${b} parts de taille ${frac(1, b)} font exactement 1. Ici, on a ${a} ${a > 1 ? 'parts' : 'part'}.`, { vis: D.barre(a, b) }); }
  ], 2: [
    h => { const b = h.n(3, 6), a = h.n(b + 1, 3 * b - 1); return qcmFrac(h, 'Quelle fraction repère la flèche ?', [a, b], [[a - 1, b], [a + 1, b], [b, a], [a, b + 1], [a - b, b]], `Chaque unité est coupée en ${b}. De 0 à la flèche, on compte ${a} petits pas : ${frac(a, b)}.`, { vis: D.ligne(0, 3, b, a / b) }); },
    h => { const b = h.n(3, 8), e = h.n(1, 4), r = h.n(1, b - 1); return num(`Complète : ${frac(e * b + r, b)} = ${e} + ${frac('?', b)}`, r, `${e} ${e > 1 ? 'unités' : 'unité'} = ${frac(e * b, b)}. Il reste ${e * b + r} − ${e * b} = ${r} ${r > 1 ? 'parts' : 'part'}.`, { vis: e < 4 ? D.barre(e * b + r, b) : '' }); }
  ], 3: [
    h => { const [a, b] = h.parmi([[3, 7], [5, 8], [2, 9], [4, 7], [5, 6], [8, 3], [7, 5]]); return qcmFrac(h, `Quel nombre, multiplié par ${b}, donne exactement ${a} ?`, [a, b], [[b, a], [a + b, b], [1, b], [a, a + b]], `Le quotient exact de ${a} par ${b} s’écrit ${frac(a, b)}. Par définition, ${b} × ${frac(a, b)} = ${a}.`); },
    h => { const b = h.n(3, 9), e = h.n(2, 7), a = e * b + h.n(1, b - 1); return qcm(h, `Entre quels nombres entiers se trouve ${frac(a, b)} ?`, `entre ${e} et ${e + 1}`, [`entre ${e - 1} et ${e}`, `entre ${e + 1} et ${e + 2}`, `entre ${b} et ${a}`], `${e} = ${frac(e * b, b)} et ${e + 1} = ${frac((e + 1) * b, b)}. Or ${a} est entre ${e * b} et ${(e + 1) * b}.`); }
  ] } },

{ id: 'decimaux', titre: 'Nombres décimaux', indice: 'Écris les nombres avec le même nombre de chiffres après la virgule : 3,7 = 3,70.',
  lecon: [
    ['Après la virgule', 'Le premier chiffre après la virgule compte des <b>dixièmes</b>, le deuxième des <b>centièmes</b>, le troisième des <b>millièmes</b>.', D.tableau([['', 'unités', 'dixièmes', 'centièmes'], ['3,75', '3', '7', '5']])],
    ['Le piège', 'Qui est le plus grand, 3,7 ou 3,45 ? Attention, on ne compare pas 7 et 45 ! 3,7 = 3,70, c’est-à-dire 70 centièmes après la virgule. Donc <b>3,7 &gt; 3,45</b>.', D.ligne(3, 4, 10, 3.7, '3,7')],
    ['Arrondir', 'Pour arrondir au dixième, regarde le chiffre des centièmes. De 0 à 4, le dixième ne change pas. De 5 à 9, il augmente de 1. Exemple : 6,38 ≈ 6,4.', '']
  ],
  autre: ['Pense à de la monnaie', '3,7 €, c’est 3 € et 70 centimes. 3,45 €, c’est 3 € et 45 centimes. Tu préfères avoir lequel ?', D.modele([['3,70 €', [['3 €', 180], ['70 c', 105, 1]]], ['3,45 €', [['3 €', 180], ['45 c', 68, 1]]]])],
  q: { 1: [
    h => { const e = h.n(1, 9), d = h.n(3, 9), c = (d - h.n(1, 2)) * 10 + h.n(1, 9), A = e + d / 10, B = e + c / 100; return qcm(h, 'Quel est le plus grand nombre ?', fr(A), [fr(B), 'Ils sont égaux'], `${fr(A)} = ${fr(A)}0, soit ${d * 10} centièmes après la virgule, contre ${c} centièmes pour ${fr(B)}.`); },
    h => { const c = h.melange([1, 2, 3, 4, 5, 6, 7, 8, 9]), i = h.n(0, 1), x = +(`${c[0]}${c[1]}.${c[2]}${c[3]}`); return num(`Quel est le chiffre des <b>${['dixièmes', 'centièmes'][i]}</b> dans ${fr(x)} ?`, c[2 + i], `Juste après la virgule : les dixièmes (${c[2]}), puis les centièmes (${c[3]}).`); }
  ], 2: [
    h => { const e = h.n(2, 9), d = h.n(2, 8), l = [e + d / 10, e + (d * 10 - 4) / 100, e + (d * 100 - 1) / 1000, e + (d + 1) / 100]; return qcm(h, 'Quel est le plus grand nombre ?', fr(l[0]), l.slice(1).map(fr), `Avec trois chiffres après la virgule : ${l.map(v => v.toFixed(3).replace('.', ',')).join(' ; ')}. Le plus grand est ${fr(l[0])}.`); },
    h => { const e = h.n(1, 30), d = h.n(0, 8), c = h.parmi([1, 2, 3, 4, 6, 7, 8, 9]), x = e + d / 10 + c / 100; return num(`Arrondis ${fr(x)} <b>au dixième</b>.`, e + (d + (c > 4 ? 1 : 0)) / 10, `Le chiffre des centièmes est ${c}. Il est ${c > 4 ? 'au moins 5, donc le dixième augmente de 1' : 'plus petit que 5, donc le dixième ne change pas'}. Résultat : ${fr(e + (d + (c > 4 ? 1 : 0)) / 10)}.`); }
  ], 3: [
    h => { const [a, b, k] = h.parmi([[3, 4, 25], [1, 4, 25], [7, 20, 5], [9, 25, 4], [3, 5, 20], [11, 50, 2], [13, 20, 5], [7, 4, 25]]); return num(`Écris ${frac(a, b)} sous forme décimale.`, a / b, `${frac(a, b)} = ${frac(a * k, 100)} (on multiplie en haut et en bas par ${k}), donc ${fr(a / b)}.`); },
    h => { const e = h.n(1, 9), d = h.n(1, 8), x = e + d / 10 + h.n(1, 9) / 100; return qcm(h, `Quel nombre est compris entre ${fr(e + d / 10)} et ${fr(e + (d + 1) / 10)} ?`, fr(x), [fr(e + d / 100), fr(e + (d + 1) / 10 + .01), fr(e + d / 10 - .01), 'Il n’y en a aucun'], `${fr(e + d / 10)} = ${fr(e + d / 10)}0 et ${fr(e + (d + 1) / 10)} = ${fr(e + (d + 1) / 10)}0. Entre les deux, il y a ${fr(x)}, et même une infinité d’autres nombres.`); }
  ] } },

{ id: 'calcul', titre: 'Calculer avec des décimaux', indice: 'Estime d’abord : le résultat doit-il être plus grand ou plus petit que le nombre de départ ?',
  lecon: [
    ['Multiplier par 10, 100, 1\u202f000', 'Chaque chiffre prend une valeur 10 fois plus grande : les dixièmes deviennent des unités. 2,45 × 10 = 24,5. Ajouter un zéro à la fin ne marche pas : 2,450 = 2,45 !', D.tableau([['', 'dizaines', 'unités', 'dixièmes', 'centièmes'], ['2,45', '', '2', '4', '5'], ['× 10', '2', '4', '5', '']])],
    ['Multiplier par 0,1', 'Multiplier par 0,1, c’est prendre <b>un dixième</b>, donc diviser par 10. 36 × 0,1 = 3,6. Multiplier ne rend pas toujours plus grand !', ''],
    ['Deux décimaux', 'Pour 1,2 × 0,4 : calcule 12 × 4 = 48. Il s’agissait de dixièmes × dixièmes, donc de <b>centièmes</b> : 0,48. Vérifie : environ 1 × 0,4 = 0,4. C’est cohérent.', '']
  ],
  autre: ['Pense à un rectangle', '1,2 m sur 0,4 m, c’est 12 dm sur 4 dm : 48 petits carrés de 1 dm². Il en faut 100 pour faire 1 m², donc l’aire est 0,48 m².', D.rect(1.2, .4, 'm')],
  q: { 1: [
    h => { const x = h.n(101, 989) / 100, k = h.parmi([10, 100, 1000]); return num(`${fr(x)} × ${fr(k)} = ?`, x * k, `Chaque chiffre prend une valeur ${fr(k)} fois plus grande : ${fr(x)} × ${fr(k)} = ${fr(x * k)}.`); },
    h => { const a = h.n(21, 98) / 10, b = h.n(111, 789) / 100; return num(`${fr(a)} + ${fr(b)} = ?`, a + b, `On aligne les virgules, avec ${a.toFixed(2).replace('.', ',')} sous ${b.toFixed(2).replace('.', ',')}. On ajoute centièmes, dixièmes, puis unités : ${fr(a + b)}.`); }
  ], 2: [
    h => { const x = h.n(12, 97) * h.parmi([1, 10]), k = h.parmi([.1, .01, .001]); return num(`${fr(x)} × ${fr(k)} = ?`, x * k, `Multiplier par ${fr(k)}, c’est diviser par ${fr(propre(1 / k))}. Le résultat est donc plus petit que ${x} : ${fr(x * k)}.`); },
    h => { const a = h.parmi([12, 13, 21, 15, 24, 31]), b = h.n(3, 8); return num(`${fr(a / 10)} × ${fr(b / 10)} = ?`, a * b / 100, `${a} × ${b} = ${a * b}, et des dixièmes fois des dixièmes donnent des centièmes : ${fr(a * b / 100)}.`); }
  ], 3: [
    h => { const x = h.n(11, 39); return num(`Calcule astucieusement, de tête : 4 × ${x} × 25`, x * 100, `On peut changer l’ordre d’une multiplication : 4 × 25 = 100, puis 100 × ${x} = ${fr(x * 100)}.`); },
    h => { const a = h.n(21, 39), b = h.n(12, 19), p = a * b, r = fr(p / 100); return qcm(h, `On sait que ${a} × ${b} = ${p}. Combien vaut ${fr(a / 10)} × ${fr(b / 10)} ?`, r, [fr(p), fr(p / 10), fr(p / 1000)], `On estime : environ ${Math.round(a / 10)} × ${Math.round(b / 10)} = ${Math.round(a / 10) * Math.round(b / 10)}. Chaque nombre est divisé par 10, donc le résultat est divisé par 100 : ${r}.`); }
  ] } },

{ id: 'priorites', titre: 'Priorités de calcul', indice: 'D’abord les parenthèses, puis × et ÷, et seulement à la fin + et −.',
  lecon: [
    ['Qui passe en premier ?', 'Dans 3 + 4 × 5, la <b>multiplication est prioritaire</b> : 4 × 5 = 20, puis 3 + 20 = 23. On ne calcule pas juste de gauche à droite.', D.modele([['3 + 4 × 5', [['3', 30, 1], ['5', 50], ['5', 50], ['5', 50], ['5', 50]]]])],
    ['Les parenthèses commandent', '(3 + 4) × 5 = 7 × 5 = 35. Les parenthèses changent tout : ici, on a 7 groupes de 5.', ''],
  ],
  autre: ['Pense à des courses', 'Un stylo à 3 € et 4 cahiers à 5 €. Tu paies 3 + 4 × 5 = 23 €. Si tu faisais 7 × 5, tu paierais le stylo au prix d’un cahier, et deux cahiers de trop !', D.modele([['Total', [['stylo 3', 60, 1], ['5 €', 60], ['5 €', 60], ['5 €', 60], ['5 €', 60]]]])],
  q: { 1: [
    h => { const a = h.n(2, 9), b = h.n(2, 9), c = h.n(3, 9); return num(`(${a} + ${b}) × ${c} = ?`, (a + b) * c, `Parenthèses d’abord : ${a} + ${b} = ${a + b}. Puis ${a + b} × ${c} = ${(a + b) * c}.`); },
    h => { const c = h.n(2, 9), b = h.n(2, 9), a = h.n(b + c + 2, 40); return num(`${a} − (${b} + ${c}) = ?`, a - b - c, `Parenthèses d’abord : ${b} + ${c} = ${b + c}. Puis ${a} − ${b + c} = ${a - b - c}.`); }
  ], 2: [
    h => { const a = h.n(3, 20), b = h.n(3, 9), c = h.n(3, 9); return num(`${a} + ${b} × ${c} = ?`, a + b * c, `La multiplication est prioritaire : ${b} × ${c} = ${b * c}. Puis ${a} + ${b * c} = ${a + b * c}.`); },
    h => { const c = h.n(2, 8), q = h.n(2, 9), a = h.n(q + 3, 40); return num(`${a} − ${c * q} ÷ ${c} = ?`, a - q, `La division est prioritaire : ${c * q} ÷ ${c} = ${q}. Puis ${a} − ${q} = ${a - q}.`); }
  ], 3: [
    h => { const a = h.n(6, 9), b = h.n(5, 9), c = h.n(2, 5), d = h.n(2, 5); return num(`${a} × ${b} − ${c} × ${d} = ?`, a * b - c * d, `Les deux multiplications d’abord : ${a * b} et ${c * d}. Puis ${a * b} − ${c * d} = ${a * b - c * d}.`); },
    h => { const n = h.n(3, 5), p = h.n(4, 7), b = h.n(11, 14), s = `50 − ${n} × ${p} − ${b}`; return qcm(h, `Avec un billet de 50 €, j’achète ${n} livres à ${p} € et un jeu à ${b} €. Quel calcul donne ce qu’il me reste ?`, s, [`(50 − ${n}) × ${p} − ${b}`, `50 − ${n} × (${p} + ${b})`, `50 − ${n} × ${p} + ${b}`], `Les livres coûtent ${n} × ${p}. On enlève les livres, puis le jeu : ${s}.`); }
  ] } },

{ id: 'division', titre: 'Division et multiples', indice: 'Cherche le plus grand multiple du diviseur qui ne dépasse pas le nombre. Ce qui manque, c’est le reste.',
  lecon: [
    ['Partager avec un reste', '47 = 6 × 7 + 5. Le quotient est 7, le reste est 5. Le reste est toujours <b>plus petit que le diviseur</b>.', D.modele([['47', [['6', 42], ['6', 42], ['6', 42], ['6', 42], ['6', 42], ['6', 42], ['6', 42], ['5', 32, 1]]]])],
    ['Reconnaître un multiple', 'Par 2 : le nombre finit par 0, 2, 4, 6 ou 8. Par 5 : il finit par 0 ou 5. Par 10 : il finit par 0.', ''],
    ['Défi : par 3 et par 9', 'Additionne les chiffres. Pour 471 : 4 + 7 + 1 = 12. 12 est dans la table de 3, donc 471 est divisible par 3. 12 n’est pas dans la table de 9, donc 471 n’est pas divisible par 9.', '']
  ],
  autre: ['Pense à des minibus', '47 élèves, 6 places par minibus. 7 minibus pleins transportent 42 élèves. Il reste 5 élèves : il faut donc un <b>8e</b> minibus. Le calcul donne 7 reste 5, mais c’est la question qui décide de la réponse.', ''],
  q: { 1: [
    h => { const d = h.n(3, 9), q = h.n(5, 12), r = h.n(1, d - 1); return num(`Quel est le <b>reste</b> de la division de ${d * q + r} par ${d} ?`, r, `${d} × ${q} = ${d * q}, et ${d * q + r} − ${d * q} = ${r}.`); },
    h => { const k = h.parmi([2, 5, 10]), x = { 2: h.n(11, 90) * 10 + h.parmi([2, 4, 6, 8]), 5: h.n(11, 90) * 10 + 5, 10: h.n(11, 90) * 10 }[k], f = [h.n(11, 90) * 10 + 1, h.n(11, 90) * 10 + 3, h.n(11, 90) * 10 + 7]; return qcm(h, `Quel nombre est un multiple de ${k} ?`, fr(x), f.map(fr), `On regarde le chiffre des unités. ${{ 2: 'Multiple de 2 : 0, 2, 4, 6 ou 8.', 5: 'Multiple de 5 : 0 ou 5.', 10: 'Multiple de 10 : 0.' }[k]}`); }
  ], 2: [
    h => { const d = h.n(12, 25), q = h.n(6, 19), r = h.n(1, d - 1); return num(`Quel est le <b>quotient entier</b> de ${d * q + r} divisé par ${d} ?`, q, `${d} × ${q} = ${d * q} et ${d} × ${q + 1} = ${d * (q + 1)}, ce qui dépasse. Le quotient est ${q}, le reste ${r}.`); },
    h => { const d = h.n(4, 9), q = h.n(11, 49); return num(`${fr(d * q / 10)} ÷ ${d} = ?`, q / 10, `${fr(d * q / 10)}, c’est ${d * q} dixièmes. ${d * q} ÷ ${d} = ${q} dixièmes, soit ${fr(q / 10)}.`); }
  ], 3: [
    h => { const d = h.parmi([45, 48, 52]), q = h.n(4, 9), r = h.n(5, 40); return num(`${d * q + r} élèves partent en sortie. Chaque bus a ${d} places. Combien de bus faut-il <b>au minimum</b> ?`, q + 1, `${d} × ${q} = ${d * q} : il reste ${r} élèves sans place. Il faut donc ${q} + 1 = ${q + 1} bus.`); },
    h => { const k = h.parmi([3, 9]), B = []; while (B.length < 3) { const v = h.n(111, 989); if (v % 3 && !B.includes(v)) B.push(v); } const x = k * h.n(Math.ceil(112 / k), Math.floor(980 / k)), s = String(x).split('').reduce((a, b) => a + +b, 0); return qcm(h, `Défi : lequel de ces nombres est divisible par ${k} ?`, String(x), B.map(String), `On additionne les chiffres de ${x} : ${String(x).split('').join(' + ')} = ${s}, qui est dans la table de ${k}.`); }
  ] } },

{ id: 'fracalc', titre: 'Comparer et ajouter des fractions', indice: 'Mets les deux fractions sur le même dénominateur, pour avoir des parts de même taille.',
  lecon: [
    ['La même quantité', `Si on coupe chaque part en deux, il y a 2 fois plus de parts, 2 fois plus petites : ${frac(2, 3)} = ${frac(4, 6)}. On multiplie <b>en haut et en bas</b> par le même nombre.`, D.barre(2, 3) + D.barre(4, 6)],
    ['Ajouter', `${frac(2, 7)} + ${frac(3, 7)} = ${frac(5, 7)}. On ajoute les parts. Leur taille ne change pas, donc le dénominateur reste 7.`, D.barre(5, 7)],
    ['Dénominateurs différents', `${frac(1, 2)} + ${frac(1, 4)} : on transforme d’abord ${frac(1, 2)} en ${frac(2, 4)}. Maintenant on peut ajouter : ${frac(3, 4)}.`, D.barre(3, 4)]
  ],
  autre: ['Pense à des unités', `2 pommes + 3 pommes = 5 pommes. De même, 2 septièmes + 3 septièmes = 5 <b>septièmes</b>. Le dénominateur, c’est le nom de ce qu’on compte.`, D.barre(5, 7)],
  q: { 1: [
    h => { const b = h.n(5, 11), a = h.n(1, b - 3), c = h.n(1, b - a - 1); return qcmFrac(h, `${frac(a, b)} + ${frac(c, b)} = ?`, [a + c, b], [[a + c, 2 * b], [a * c, b], [a + c + 1, b], [a + c, b + 1]], `${a} ${a > 1 ? 'parts' : 'part'} + ${c} ${c > 1 ? 'parts' : 'part'} = ${a + c} parts. La taille des parts ne change pas : ${frac(a + c, b)}.`, { vis: D.barre(a + c, b) }); },
    h => { const b = h.n(7, 12), [a, c, d] = h.melange([1, 2, 3, 4, 5, 6]), m = Math.max(a, c, d); return qcmFrac(h, 'Quelle est la plus grande fraction ?', [m, b], [a, c, d].filter(x => x !== m).map(x => [x, b]), 'Les parts ont toutes la même taille, donc il suffit de comparer le nombre de parts.'); }
  ], 2: [
    h => { const [a, b] = h.parmi([[2, 3], [3, 4], [2, 5], [5, 6], [3, 7], [4, 9]]), k = h.n(2, 6); return num(`Complète : ${frac(a, b)} = ${frac('?', b * k)}`, a * k, `De ${b} à ${b * k}, on multiplie par ${k}. On fait pareil en haut : ${a} × ${k} = ${a * k}.`); },
    h => { const b = h.n(3, 6), k = h.parmi([2, 3]), a = h.n(1, b - 1), c = h.parmi([1, k + 1]); return qcmFrac(h, `${frac(a, b)} + ${frac(c, b * k)} = ?`, [a * k + c, b * k], [[a + c, b + b * k], [a + c, b * k], [a * k + c + 1, b * k], [a * k + c, b]], `${frac(a, b)} = ${frac(a * k, b * k)}. Ensuite ${a * k} + ${c} = ${a * k + c}, donc ${frac(a * k + c, b * k)}.`); }
  ], 3: [
    h => { const b = h.n(3, 7), a = h.n(1, b - 1), k = h.n(2, 4), c = a * k + h.parmi([-1, 1]); const g = c > a * k; return qcm(h, `Compare ${frac(a, b)} et ${frac(c, b * k)}.`, g ? 'La deuxième est plus grande' : 'La première est plus grande', ['La première est plus grande', 'La deuxième est plus grande', 'Elles sont égales'], `${frac(a, b)} = ${frac(a * k, b * k)}. Les parts ont la même taille, il reste à comparer les numérateurs ${a * k} et ${c}.`); },
    h => { const [a, b] = h.parmi([[2, 7], [3, 8], [2, 9], [4, 9], [3, 10]]), k = h.parmi([4, 5, 7]); return qcmFrac(h, `${k} × ${frac(a, b)} = ?`, [k * a, b], [[k * a, k * b], [a, k * b], [k + a, b], [k * a + 1, b]], `${k} fois ${a} parts de ${frac(1, b)}, cela fait ${k * a} parts : ${frac(k * a, b)}.`); }
  ] } },

{ id: 'pourcent', titre: 'Fractions et pourcentages d’une quantité', indice: 'Cherche d’abord la valeur d’UNE part. Pour un pourcentage, cherche 10 % en divisant par 10.',
  lecon: [
    ['Une part, puis plusieurs', `${frac(3, 4)} de 20 : on partage 20 en 4 parts, 20 ÷ 4 = 5. On en prend 3 : 3 × 5 = <b>15</b>.`, D.modele([['20', [['5', 75, 1], ['5', 75, 1], ['5', 75, 1], ['5', 75]]]])],
    ['Pour cent', `25 % veut dire 25 <b>pour</b> 100, soit ${frac(25, 100)} = ${frac(1, 4)}. Les repères : 50 % c’est la moitié, 25 % le quart, 10 % le dixième.`, D.barre(1, 4)],
    ['Construire un pourcentage', '30 % de 60 : 10 % de 60 = 6, donc 30 % = 3 × 6 = <b>18</b>.', D.modele([['60', [['6', 30, 1], ['6', 30, 1], ['6', 30, 1], ['6', 30], ['6', 30], ['6', 30], ['6', 30], ['6', 30], ['6', 30], ['6', 30]]]])]
  ],
  autre: ['Pense à une batterie', 'Un téléphone plein tient 20 heures. À 50 %, il reste 10 h. À 10 %, il reste 2 h. À 30 %, 3 fois plus qu’à 10 % : 6 h.', D.modele([['20 h', [['2', 30, 1], ['2', 30, 1], ['2', 30, 1], ['14', 210]]]])],
  q: { 1: [
    h => { const [n, k] = h.parmi([['La moitié', 2], ['Le tiers', 3], ['Le quart', 4], ['Le dixième', 10]]), q = h.n(4, 15); return num(`${n} de ${k * q}, c’est combien ?`, q, `On partage en ${k} : ${k * q} ÷ ${k} = ${q}.`); },
    h => { const b = h.n(3, 6), q = h.n(3, 9); return num(`${frac(1, b)} de ${b * q} billes, cela fait combien de billes ?`, q, `${b * q} ÷ ${b} = ${q}.`); }
  ], 2: [
    h => { const b = h.n(3, 8), a = h.n(2, b - 1), q = h.n(3, 12); return num(`${frac(a, b)} de ${b * q} € = ? €`, a * q, `Une part : ${b * q} ÷ ${b} = ${q}. On en prend ${a} : ${a} × ${q} = ${a * q} €.`); },
    h => { const [p, k, n] = h.parmi([[50, 2, 'la moitié'], [25, 4, 'le quart'], [10, 10, 'le dixième']]), q = h.n(3, 16); return num(`${p} % de ${k * q} = ?`, q, `${p} %, c’est ${n} : ${k * q} ÷ ${k} = ${q}.`); }
  ], 3: [
    h => { const p = h.parmi([20, 30, 40, 60, 70]), q = h.n(3, 12), x = q * 10; return num(`Un jeu coûte ${x} €. Il est soldé à −${p} %. Quel est son <b>nouveau prix</b>, en euros ?`, x - q * p / 10, `10 % de ${x} = ${q}, donc ${p} % = ${q * p / 10} €. C’est la réduction ! Nouveau prix : ${x} − ${q * p / 10} = ${x - q * p / 10} €.`); },
    h => { const [t, k] = h.parmi([[20, 5], [25, 4], [50, 2], [10, 10]]), a = h.n(2, t - 2); return num(`Dans un groupe de ${t} élèves, ${a} jouent au foot. Quel <b>pourcentage</b> du groupe cela fait-il ?`, a * k, `${frac(a, t)} = ${frac(a * k, 100)} en multipliant par ${k}, donc ${a * k} %.`); }
  ] } },

{ id: 'proportion', titre: 'Proportionnalité', indice: 'Cherche le prix, la masse ou la distance pour UN seul, puis multiplie.',
  lecon: [
    ['Ça grandit ensemble', 'Deux grandeurs sont <b>proportionnelles</b> si, quand l’une double, l’autre double aussi. Le prix des pommes au kilo : oui. Ta taille et ton âge : non !', D.tableau([['Cahiers', '1', '2', '4'], ['Prix', '3 €', '6 €', '12 €']])],
    ['Passer par 1', '5 cahiers coûtent 15 €. Un cahier coûte 15 ÷ 5 = 3 €. Donc 7 cahiers coûtent 7 × 3 = 21 €.', D.tableau([['Cahiers', '5', '1', '7'], ['Prix', '15 €', '3 €', '21 €']])],
    ['Les échelles', 'Sur une carte où 1 cm représente 5 km, 4 cm représentent 4 × 5 = 20 km.', D.tableau([['Carte', '1 cm', '4 cm'], ['Réalité', '5 km', '20 km']])]
  ],
  autre: ['Pense à une recette', 'Pour 4 personnes, 200 g de farine. Pour 2 personnes, la moitié : 100 g. Pour 6 personnes, c’est 4 + 2 : 200 + 100 = 300 g. Tu peux additionner les colonnes !', D.tableau([['Personnes', '4', '2', '6'], ['Farine', '200 g', '100 g', '300 g']])],
  q: { 1: [
    h => { const p = h.n(2, 9), a = h.n(2, 5), b = h.n(6, 10); return num(`${a} cahiers coûtent ${a * p} €. Combien coûtent ${b} cahiers, en euros ?`, b * p, `Un cahier : ${a * p} ÷ ${a} = ${p} €. Puis ${b} × ${p} = ${b * p} €.`); },
    h => { const a = h.n(2, 6), p = h.n(3, 9) * 10, k = h.n(2, 4); return num(`${a} paquets pèsent ${a * p} g. Combien pèsent ${a * k} paquets, en grammes ?`, a * p * k, `${a * k}, c’est ${k} fois ${a}. La masse est aussi ${k} fois plus grande : ${fr(a * p)} × ${k} = ${fr(a * p * k)} g.`); }
  ], 2: [
    h => { const u = h.n(3, 9) * 10, a = h.parmi([4, 6, 8]), b = a + a / 2; return num(`Pour ${a} personnes, il faut ${fr(a * u)} g de riz. Combien en faut-il pour ${b} personnes, en grammes ?`, b * u, `${b} = ${a} + ${a / 2}. La moitié de ${fr(a * u)} est ${a * u / 2}, donc ${fr(a * u)} + ${fr(a * u / 2)} = ${fr(b * u)} g.`); },
    h => { const o = ['Le prix payé et le nombre de kilos de pommes, à prix fixe au kilo', 'Le nombre de tours de roue et la distance parcourue à vélo', 'Le nombre de tickets identiques achetés et le prix total'], n = ['L’âge et la taille d’une personne', 'L’âge d’un enfant et sa pointure', 'Le nombre de buts et la durée d’un match', 'La température et l’heure de la journée', 'Le nombre de pages d’un livre et son prix']; return qcm(h, 'Quelle situation est proportionnelle ?', h.parmi(o), h.melange(n).slice(0, 3), 'On se demande : si l’un double, l’autre double-t-il <b>à coup sûr</b> ? Dans les autres cas, non.'); }
  ], 3: [
    h => { const e = h.parmi([2, 3, 4, 5, 8]), c = h.n(3, 14) + .5; return num(`Sur une carte, 1 cm représente ${e} km. Deux villes sont à ${fr(c)} cm sur la carte. Quelle est la distance réelle, en km ?`, c * e, `${fr(c)} × ${e} = ${fr(c * e)} km.`); },
    h => { const v = h.n(8, 24) * 2, m = h.parmi([30, 90, 150]); return num(`Un cycliste roule toujours à la même allure : ${v} km en 1 heure. Quelle distance fait-il en ${m} minutes, en km ?`, v * m / 60, `${m} minutes = ${fr(m / 60)} h. En 30 minutes, il fait ${v / 2} km. Donc ${m / 30} × ${v / 2} = ${v * m / 60} km.`); }
  ] } },

{ id: 'aires', titre: 'Périmètres et aires', indice: 'Périmètre : le tour, en cm. Aire : la surface à peindre, en cm².',
  lecon: [
    ['Le tour ou la surface', 'Le <b>périmètre</b>, c’est la longueur de la clôture autour du jardin. L’<b>aire</b>, c’est la quantité de gazon à l’intérieur.', D.rect(8, 5, 'm')],
    ['Les formules du rectangle', 'Périmètre = 2 × (longueur + largeur) = 2 × 13 = 26 m. Aire = longueur × largeur = 8 × 5 = 40 m².', ''],
    ['Le cercle', 'Le tour d’un cercle mesure un peu plus de 3 fois son diamètre. Ce nombre s’appelle π (pi), environ 3,14. Longueur = π × diamètre, ou 2 × π × rayon.', D.cercle('diamètre', 1)],
    ['Défi : le triangle', 'Un triangle, c’est la moitié d’un rectangle de même base et de même hauteur. Aire = base × hauteur ÷ 2.', D.triangle(6, 4)]
  ],
  autre: ['Pense à des carreaux', 'L’aire, c’est le nombre de carreaux de 1 m sur 1 m qui recouvrent le sol : 5 rangées de 8 carreaux, donc 40. Dans 1 m, il y a 10 dm. Dans 1 m², il y a 10 rangées de 10, donc 100 dm².', D.rect(8, 5, 'm')],
  q: { 1: [
    h => { const l = h.n(3, 8), L = h.n(l + 1, 14); return num('Quel est le <b>périmètre</b> de ce rectangle, en cm ?', 2 * (L + l), `On fait le tour : 2 × (${L} + ${l}) = ${2 * (L + l)} cm.`, { vis: D.rect(L, l) }); },
    h => { const l = h.n(3, 8), L = h.n(l + 1, 12); return num('Quelle est l’<b>aire</b> de ce rectangle, en cm² ?', L * l, `${L} × ${l} = ${L * l} cm².`, { vis: D.rect(L, l) }); }
  ], 2: [
    h => { const a = h.n(2, 19), [u, v, k] = h.parmi([['m²', 'dm²', 100], ['cm²', 'mm²', 100], ['dm²', 'cm²', 100]]); return num(`${a} ${u} = ? ${v}`, a * k, `Dans 1 ${u}, il y a 10 rangées de 10 ${v}, donc 100. ${a} × 100 = ${fr(a * k)} ${v}.`); },
    h => { const d = h.parmi([10, 5, 20, 2, 3, 4]); return num(`Quelle est la longueur de ce cercle, en cm ? (prends π ≈ 3,14)`, 3.14 * d, `Longueur = π × diamètre ≈ 3,14 × ${d} = ${fr(3.14 * d)} cm.`, { vis: D.cercle(`${d} cm`, 1) }); }
  ], 3: [
    h => { const b = h.n(3, 9) * 2, t = h.n(3, 11); return num('Défi : quelle est l’aire de ce triangle, en cm² ?', b * t / 2, `La moitié du rectangle : ${b} × ${t} ÷ 2 = ${b * t / 2} cm².`, { vis: D.triangle(b, t) }); },
    h => { const l = h.n(3, 9), L = h.n(l + 1, 15); return num(`Un rectangle a un périmètre de ${2 * (L + l)} cm et une largeur de ${l} cm. Quelle est sa longueur, en cm ?`, L, `Longueur + largeur = la moitié du périmètre = ${L + l}. Donc ${L + l} − ${l} = ${L} cm.`); }
  ] } },

{ id: 'angles', titre: 'Angles et triangles', indice: 'Les trois angles d’un triangle font toujours 180°. Un angle plat aussi.',
  lecon: [
    ['Les sortes d’angles', 'Aigu : moins de 90°. Droit : 90°. Obtus : entre 90° et 180°. Plat : 180°.', D.angle(50) + D.angle(125)],
    ['Le triangle', 'La somme des trois angles d’un triangle est toujours <b>180°</b>. Si tu en connais deux, tu trouves le troisième.', D.anglesTri('60°', '40°', '80°')],
    ['Deux droites qui se coupent', 'Les angles <b>opposés par le sommet</b> sont égaux. Deux angles côte à côte sur une droite sont <b>supplémentaires</b> : ils font 180° ensemble.', D.anglesX('40°', '40°')]
  ],
  autre: ['Fais l’expérience', 'Dessine un triangle sur une feuille, découpe ses trois coins et colle-les côte à côte, pointes ensemble. Ils forment toujours une ligne droite : 180° !', D.anglesPlat('3 coins', '= 180°')],
  q: { 1: [
    h => { const [d, r] = h.parmi([[h.n(20, 75), 'aigu'], [90, 'droit'], [h.n(105, 160), 'obtus']]); return qcm(h, 'Cet angle est :', r, ['aigu', 'droit', 'obtus', 'plat'], `Un angle aigu est plus petit qu’un angle droit (90°), un angle obtus est plus grand.`, { vis: D.angle(d) }); },
    h => { const d = h.parmi([h.n(12, 84), h.n(96, 172)]); return qcm(h, `Un angle de ${d}° est :`, d < 90 ? 'aigu' : 'obtus', ['aigu', 'droit', 'obtus', 'plat'], `${d}° est ${d < 90 ? 'plus petit que 90° : aigu' : 'entre 90° et 180° : obtus'}.`); }
  ], 2: [
    h => { const a = h.n(30, 80), b = h.n(30, 80); return num('Combien mesure le troisième angle, en degrés ?', 180 - a - b, `${a} + ${b} = ${a + b}. Puis 180 − ${a + b} = ${180 - a - b}°.`, { vis: D.anglesTri(a + '°', b + '°', '?') + '<p class="note">Le dessin n’est pas à l’échelle.</p>' }); },
    h => { const a = h.n(95, 150); return num('Combien mesure l’angle marqué « ? », en degrés ?', 180 - a, `Ensemble, les deux angles forment un angle plat : 180 − ${a} = ${180 - a}°.`, { vis: D.anglesPlat(a + '°', '?') + '<p class="note">Le dessin n’est pas à l’échelle.</p>' }); }
  ], 3: [
    h => { const a = h.n(10, 60) * 2; return num(`Un triangle isocèle a un angle au sommet de ${a}°. Combien mesure <b>chacun</b> des deux autres angles, en degrés ?`, (180 - a) / 2, `Il reste 180 − ${a} = ${180 - a}° pour deux angles égaux : ${180 - a} ÷ 2 = ${(180 - a) / 2}°.`); },
    h => { const a = h.n(25, 65); return num(`Un triangle est rectangle. Un de ses angles aigus mesure ${a}°. Combien mesure l’autre angle aigu, en degrés ?`, 90 - a, `L’angle droit prend 90°, il reste 90° pour les deux autres : 90 − ${a} = ${90 - a}°.`); }
  ] } },

{ id: 'durees', titre: 'Durées', indice: 'Dans une heure, il y a 60 minutes, pas 100 !',
  lecon: [
    ['Base 60', '2 h 15 min = 2 × 60 + 15 = 135 minutes.', D.modele([['2 h 15', [['60 min', 120], ['60 min', 120], ['15', 30, 1]]]])],
    ['Le piège de la virgule', '1,5 h ne veut pas dire 1 h 50 ! C’est 1 heure et <b>la moitié</b> d’une heure : 1 h 30 min.', D.modele([['1,5 h', [['60 min', 120], ['30 min', 60, 1]]]])],
    ['Avancer par étapes', 'De 10 h 45 à 12 h 20 : 15 min jusqu’à 11 h, puis 1 h jusqu’à 12 h, puis 20 min. Total : 1 h 35 min.', D.temps([['10 h 45', 'départ'], ['11 h', '+ 15 min'], ['12 h', '+ 1 h'], ['12 h 20', '+ 20 min', 1]])]
  ],
  autre: ['Regarde une horloge', 'Un quart de tour de la grande aiguille fait 15 minutes, soit 0,25 h. Un demi-tour fait 30 minutes, soit 0,5 h. Trois quarts de tour font 45 minutes, soit 0,75 h.', D.barre(3, 4)],
  q: { 1: [
    h => { const a = h.n(1, 4), m = h.n(1, 11) * 5; return num(`${a} h ${m} min = ? minutes`, a * 60 + m, `${a} × 60 = ${a * 60}, puis ${a * 60} + ${m} = ${a * 60 + m} minutes.`); },
    h => { const a = h.n(2, 9); return num(`${a} minutes = ? secondes`, a * 60, `1 minute = 60 secondes : ${a} × 60 = ${a * 60}.`); }
  ], 2: [
    h => { const x = h.n(1, 4) + h.parmi([.5, .25, .75]); return num(`${fr(x)} h = ? minutes`, x * 60, `${Math.floor(x)} h = ${Math.floor(x) * 60} min, et ${fr(x % 1)} h = ${x % 1 * 60} min. Total : ${x * 60} minutes.`); },
    h => { const H = h.n(8, 17), m = h.n(7, 11) * 5, d = h.n(5, 11) * 5 + 30, f = H * 60 + m + d; return num(`Un film commence à ${H} h ${m} et finit à ${Math.floor(f / 60)} h ${String(f % 60).padStart(2, '0')}. Combien de <b>minutes</b> dure-t-il ?`, d, `De ${H} h ${m} à ${H + 1} h : ${60 - m} min. Puis encore ${d - 60 + m} min. Total : ${d} minutes.`); }
  ], 3: [
    h => { const H = h.n(8, 15), m = h.n(31, 58), a = h.n(1, 3), b = h.n(31, 58), f = m + b, r = (x, y) => `${x} h ${String(y).padStart(2, '0')}`; return qcm(h, `Un train part à ${r(H, m)} et roule pendant ${a} h ${b} min. À quelle heure arrive-t-il ?`, r(H + a + 1, f - 60), [r(H + a, f - 60), r(H + a + 1, f - 60 + (f - 60 < 50 ? 10 : -10)), r(H + a + 2, f - 60)], `${m} + ${b} = ${f} min = 1 h ${f - 60} min. Il faut ajouter cette heure : ${H} + ${a} + 1 = ${H + a + 1} h.`); },
    h => { const s = h.parmi([20, 30, 40]), n = h.n(2, 8) * (s === 30 ? 2 : 3); return num(`Un tour de piste dure ${s} secondes. Combien de <b>minutes</b> faut-il pour ${n} tours ?`, n * s / 60, `${n} × ${s} = ${n * s} secondes, et ${n * s} ÷ 60 = ${n * s / 60} minutes.`); }
  ] } },

{ id: 'hasard', titre: 'Probabilités', indice: 'Compte les cas qui t’intéressent, puis compte TOUS les cas possibles.',
  lecon: [
    ['Les mots du hasard', 'Impossible, peu probable, probable, certain. Avec un dé à 6 faces : obtenir 7 est impossible, obtenir moins de 7 est certain.', ''],
    ['Compter les chances', `Dans ce sac, 3 billes sur 8 sont rouges. On a 3 chances sur 8 de tirer une rouge. La probabilité est ${frac(3, 8)}.`, D.sac([['rouge', 3], ['bleue', 5]])],
    ['Toujours entre 0 et 1', `0 veut dire impossible, 1 veut dire certain. Une chance sur deux, c’est ${frac(1, 2)} = 0,5 = 50 %.`, D.ligne(0, 1, 2, .5, '1/2')]
  ],
  autre: ['Le hasard n’a pas de mémoire', 'Tu lances une pièce et tu obtiens 5 fois pile. Au lancer suivant, pile a toujours 1 chance sur 2 : la pièce ne se souvient de rien !', ''],
  q: { 1: [
    h => { const [q, r] = h.parmi([['obtenir 7', 'impossible'], ['obtenir un nombre plus petit que 7', 'certain'], ['obtenir 4', 'possible mais pas certain'], ['obtenir 0', 'impossible'], ['obtenir un nombre pair', 'possible mais pas certain']]); return qcm(h, `On lance un dé à 6 faces, numérotées de 1 à 6. « ${q[0].toUpperCase() + q.slice(1)} », c’est :`, r, ['impossible', 'certain', 'possible mais pas certain'], 'Les seuls résultats possibles sont 1, 2, 3, 4, 5 et 6.'); },
    h => { const [a, b] = h.parmi([[5, 2], [2, 6], [4, 1], [3, 5], [6, 3]]); return qcm(h, 'On tire une bille au hasard dans ce sac. Quelle couleur a le plus de chances de sortir ?', a > b ? 'rouge' : 'bleu', ['rouge', 'bleu', 'les deux ont les mêmes chances'], `Il y a ${a} billes rouges et ${b} ${b > 1 ? 'billes bleues' : 'bille bleue'}.`, { vis: D.sac([['rouge', a], ['bleue', b]]) }); }
  ], 2: [
    h => { const a = h.n(1, 5), b = h.parmi([2, 3, 4, 5, 6].filter(x => x !== a)); return qcmFrac(h, 'On tire une bille au hasard. Quelle est la probabilité qu’elle soit <b>rouge</b> ?', [a, a + b], [[a, b], [b, a + b], [1, a + b], [1, 2], [a + 1, a + b]], `${a} ${a > 1 ? 'rouges' : 'rouge'} sur ${a + b} billes <b>en tout</b> (et non sur ${b}) : ${frac(a, a + b)}.`, { vis: D.sac([['rouge', a], ['bleue', b]]) }); },
    h => { const [q, a, l] = h.parmi([['un nombre pair', 3, '2, 4, 6'], ['un nombre plus grand que 4', 2, '5, 6'], ['un multiple de 3', 2, '3, 6'], ['un nombre plus petit que 6', 5, '1, 2, 3, 4, 5']]); return num(`On lance un dé à 6 faces. Combien de chances <b>sur 6</b> a-t-on d’obtenir ${q} ?`, a, `Les cas qui conviennent : ${l}. Cela fait ${a} chances sur 6.`); }
  ], 3: [
    h => { const [a, t] = h.parmi([[3, 10], [1, 4], [2, 5], [7, 10], [1, 5]]); return num(`La probabilité de gagner est ${frac(a, t)}. Quelle est la probabilité de gagner, <b>en pourcentage</b> ?`, a * 100 / t, `${frac(a, t)} = ${frac(a * 100 / t, 100)} = ${a * 100 / t} %.`); },
    h => { const c = h.parmi(['pile', 'face']), n = h.n(4, 9); return qcm(h, `On a lancé une pièce équilibrée ${n} fois : ${n} fois « ${c} ». Au prochain lancer, quelle est la probabilité d’obtenir « ${c} » ?`, '1 chance sur 2', ['presque nulle', `1 chance sur ${n + 1}`, 'plus de 1 chance sur 2'], 'Une pièce n’a pas de mémoire. Chaque lancer est indépendant : toujours 1 chance sur 2.'); }
  ] } },

{ id: 'mystere', titre: 'Nombres mystères', indice: 'Fais un dessin en barres, ou remonte les étapes à l’envers avec l’opération contraire.',
  lecon: [
    ['La balance', 'Trois boîtes identiques et 4 kg équilibrent 19 kg. On enlève 4 des deux côtés : 3 boîtes = 15. Donc une boîte = 5 kg.', D.balance('3 ■ + 4', '19')],
    ['Remonter le temps', 'Je pense à un nombre, je multiplie par 3, j’ajoute 2, j’obtiens 20. À l’envers : 20 − 2 = 18, puis 18 ÷ 3 = <b>6</b>.', D.temps([['?', 'départ', 1], ['× 3', 'étape 1'], ['+ 2', 'étape 2'], ['20', 'arrivée']])],
    ['Le schéma en barres', 'Léa et Tom ont 30 billes à eux deux. Léa en a 6 de plus. On enlève les 6 : 24, puis on partage en 2 : Tom en a 12, et Léa 18.', D.modele([['Tom', [['?', 120]]], ['Léa', [['?', 120], ['+ 6', 60, 1]]]])]
  ],
  autre: ['Pense à des cadeaux emballés', '■ est une boîte fermée. Toutes les boîtes ■ contiennent le même nombre. Tu dois deviner ce nombre sans ouvrir, juste avec les indices. Puis vérifie en le remettant dans le calcul !', D.balance('■ + 7', '12')],
  q: { 1: [
    h => { const a = h.n(12, 48), x = h.n(13, 49); return num(`■ + ${a} = ${a + x}. Combien vaut ■ ?`, x, `On enlève ${a} : ${a + x} − ${a} = ${x}.`, { vis: D.balance(`■ + ${a}`, a + x) }); },
    h => { const a = h.n(3, 9), d = h.n(3, 9), l = [0, 1, 2, 3].map(i => a + i * d); return num(`Quel nombre continue la suite ? ${l.join(' ; ')} ; …`, a + 4 * d, `On ajoute ${d} à chaque fois : ${l[3]} + ${d} = ${a + 4 * d}.`); }
  ], 2: [
    h => { const k = h.n(2, 5), x = h.n(3, 12), b = h.n(2, 15); return num(`${k} × ■ + ${b} = ${k * x + b}. Combien vaut ■ ?`, x, `On enlève ${b} : ${k} × ■ = ${k * x}. Puis ${k * x} ÷ ${k} = ${x}. Vérifie : ${k} × ${x} + ${b} = ${k * x + b}.`, { vis: D.balance(`${k} ■ + ${b}`, k * x + b) }); },
    h => { const k = h.n(2, 6), b = h.n(1, 9), x = h.n(3, 12); return num(`Je pense à un nombre. Je le multiplie par ${k}, puis j’enlève ${b}. J’obtiens ${k * x - b}. Quel est ce nombre ?`, x, `À l’envers : ${k * x - b} + ${b} = ${k * x}, puis ${k * x} ÷ ${k} = ${x}.`); }
  ], 3: [
    h => { const t = h.n(6, 25), d = h.n(2, 9) * 2; return num(`Inès et Hugo ont ${2 * t + d} cartes à eux deux. Inès en a ${d} de plus que Hugo. Combien <b>Hugo</b> en a-t-il ?`, t, `On enlève les ${d} cartes en plus : ${2 * t}. On partage en deux parts égales : ${t}.`, { vis: D.modele([['Hugo', [['?', 120]]], ['Inès', [['?', 120], ['+ ' + d, 60, 1]]]]) }); },
    h => { const k = h.n(2, 4), n = h.n(10, 30), s = h.n(1, 3); return num(`Motif 1 : ${k + s} carrés. Motif 2 : ${2 * k + s} carrés. Motif 3 : ${3 * k + s} carrés. Combien de carrés au motif <b>${n}</b> ?`, k * n + s, `On ajoute ${k} carrés à chaque motif. Au motif n, il y a ${k} × n + ${s} carrés : ${k} × ${n} + ${s} = ${k * n + s}.`); }
  ] } }
];
