/* Situer les pays : contenu. Chaque repère = [id, nom avec article, moyen de s'en souvenir, moyen de retenir la capitale].
   Ne pas changer les id des lots ni des repères : la progression s'y réfère.
   genre : pays (silhouette à poser), groupe (ensemble de pays), zone (relief, océan), point (ville). */
const PAYS_LOTS = [
/* Repères du monde */
{ id: 'continents', titre: 'Les continents', vue: 'monde', genre: 'groupe', niv: 'base', items: [
  ['europe', 'l’Europe', 'Petite, en haut au milieu, juste au-dessus de l’Afrique. Elle touche l’Asie : pas de mer entre les deux.'],
  ['afrique', 'l’Afrique', 'En plein centre de la carte, sous l’Europe. Elle est large en haut et pointue en bas.'],
  ['asie', 'l’Asie', 'Le plus grand continent, tout à droite en haut. Il va de la Turquie jusqu’au Japon.'],
  ['amerique', 'l’Amérique', 'Tout à gauche, du haut jusqu’en bas : deux gros morceaux reliés par un fil très mince.'],
  ['oceanie', 'l’Océanie', 'En bas à droite : l’Australie et des milliers d’îles.'],
  ['antarctique', 'l’Antarctique', 'Tout en bas, blanc et glacé, autour du pôle Sud. Aucun habitant permanent.']] },
{ id: 'oceans', titre: 'Les océans', vue: 'monde', genre: 'zone', niv: 'base', items: [
  ['atlantique', 'l’océan Atlantique', 'Entre l’Amérique à gauche, et l’Europe et l’Afrique à droite. Il touche la France.'],
  ['pacifique', 'l’océan Pacifique', 'Le plus grand. Il est coupé en deux par le bord de la carte : il touche l’Amérique d’un côté et l’Asie de l’autre.'],
  ['indien', 'l’océan Indien', 'Son nom aide : il est sous l’Inde, entre l’Afrique et l’Australie.'],
  ['arctique', 'l’océan Arctique', 'Tout en haut, autour du pôle Nord, souvent couvert de glace.'],
  ['austral', 'l’océan Austral', 'Tout en bas, en anneau autour de l’Antarctique. « Austral » veut dire « du sud ».']] },
{ id: 'regions', titre: 'Les grandes régions du monde', vue: 'monde', genre: 'groupe', niv: 'cm1', items: [
  ['rMaghreb', 'le Maghreb', 'Le nord-ouest de l’Afrique, face à l’Espagne : Maroc, Algérie, Tunisie.'],
  ['rSubsah', 'l’Afrique subsaharienne', '« Sub » veut dire « sous » : c’est toute l’Afrique qui est sous le Sahara.'],
  ['rAmN', 'l’Amérique du Nord', 'Le morceau du haut : Canada, États-Unis, Mexique.'],
  ['rAmS', 'l’Amérique du Sud', 'Le morceau du bas, en forme de cornet de glace : le Brésil en prend la moitié.'],
  ['rAsieE', 'l’Asie de l’Est', 'À droite de l’Asie : Chine, Japon, Corées.'],
  ['rAsieSE', 'l’Asie du Sud-Est', 'En bas à droite de l’Asie, juste avant l’Australie : Thaïlande, Viêt Nam, Indonésie et beaucoup d’îles.']] },
{ id: 'villes1', titre: 'Cinq très grandes villes', vue: 'monde', genre: 'point', niv: '6e', items: [
  ['newyork', 'New York', 'Sur la côte est des États-Unis, au bord de l’Atlantique.'],
  ['londres', 'Londres', 'Dans le sud de la Grande-Bretagne, la grande île au nord-ouest de la France.'],
  ['lecaire', 'Le Caire', 'Au nord-est de l’Afrique, sur le Nil, tout près de la Méditerranée.'],
  ['mumbai', 'Mumbai', 'Sur la côte ouest de l’Inde. Son ancien nom est Bombay.'],
  ['tokyo', 'Tokyo', 'Au Japon, tout à droite de l’Asie. L’une des plus grandes villes du monde.']] },
{ id: 'villes2', titre: 'Cinq autres métropoles', vue: 'monde', genre: 'point', niv: '6e', items: [
  ['mexico', 'Mexico', 'Au centre du Mexique, loin de la mer, au sud des États-Unis.'],
  ['saopaulo', 'São Paulo', 'Au sud-est du Brésil, près de l’Atlantique.'],
  ['lagos', 'Lagos', 'Au Nigeria, dans le creux de l’Afrique de l’Ouest.'],
  ['delhi', 'Delhi', 'Au nord de l’Inde, dans les terres. Mumbai, elle, est au bord de la mer.'],
  ['shanghai', 'Shanghai', 'À l’est de la Chine, au bord du Pacifique.']] },
{ id: 'montagnes', titre: 'Les grandes montagnes', vue: 'monde', genre: 'zone', niv: '6e', items: [
  ['himalaya', 'l’Himalaya', 'Au nord de l’Inde, en arc. L’Everest y monte à plus de 8 800 m.'],
  ['andes', 'les Andes', 'Une longue ligne tout le long de l’ouest de l’Amérique du Sud.'],
  ['rocheuses', 'les Rocheuses', 'À l’ouest de l’Amérique du Nord, du Canada aux États-Unis.'],
  ['alpes', 'les Alpes', 'Petit arc entre la France, l’Italie, la Suisse et l’Autriche.'],
  ['atlas', 'l’Atlas', 'Au nord-ouest de l’Afrique, entre la mer et le Sahara.']] },
{ id: 'milieux', titre: 'Déserts et grandes forêts', vue: 'monde', genre: 'zone', niv: '6e', items: [
  ['sahara', 'le Sahara', 'Il barre tout le nord de l’Afrique, de l’Atlantique à la mer Rouge.'],
  ['gobi', 'le désert de Gobi', 'Entre la Chine et la Mongolie. Il y fait très froid l’hiver.'],
  ['atacama', 'le désert d’Atacama', 'Une bande étroite au nord du Chili, entre les Andes et le Pacifique.'],
  ['amazonie', 'l’Amazonie', 'La plus grande forêt tropicale, au nord de l’Amérique du Sud.'],
  ['congo', 'la forêt du bassin du Congo', 'En plein milieu de l’Afrique, sur l’équateur.'],
  ['indonesie', 'les forêts d’Indonésie', 'Sur les îles entre l’Asie et l’Australie, aussi sur l’équateur.']] },
{ id: 'foyers', titre: 'Là où vivent le plus d’humains', vue: 'monde', genre: 'zone', niv: '6e', items: [
  ['fAsieE', 'le foyer d’Asie de l’Est', 'Autour de la Chine, de la Corée et du Japon.'],
  ['fAsieS', 'le foyer d’Asie du Sud', 'Autour de l’Inde, du Pakistan et du Bangladesh.'],
  ['fEurope', 'le foyer d’Europe', 'Le troisième foyer : beaucoup de villes proches les unes des autres.']] },
{ id: 'ports', titre: 'Les grands ports', vue: 'monde', genre: 'point', niv: '6e', items: [
  ['rotterdam', 'Rotterdam', 'Aux Pays-Bas, sur la mer du Nord : la grande façade maritime de l’Europe.'],
  ['singapour', 'Singapour', 'Tout en bas de la Malaisie, entre l’océan Indien et le Pacifique.'],
  ['shanghai', 'Shanghai', 'À l’est de la Chine, sur la façade maritime d’Asie de l’Est.'],
  ['losangeles', 'Los Angeles', 'Sur la côte ouest des États-Unis, face au Pacifique.'],
  ['newyork', 'New York', 'Sur la côte est des États-Unis, face à l’Atlantique.']] },
/* Europe */
{ id: 'eu1', titre: 'La France et ses grands voisins', vue: 'europe', genre: 'pays', niv: 'pays', items: [
  ['FRA', 'la France', 'Elle ressemble à un hexagone, avec la Bretagne comme un nez qui pointe dans l’Atlantique.', 'Paris est au nord, sur la Seine.'],
  ['ESP', 'l’Espagne', 'Un gros carré sous la France. Les Pyrénées les séparent.', 'Madrid est pile au centre du pays.'],
  ['PRT', 'le Portugal', 'Un rectangle debout, collé à l’ouest de l’Espagne. Il n’a qu’un seul voisin.', 'Lisbonne est un port sur l’Atlantique.'],
  ['ITA', 'l’Italie', 'Au sud-est de la France, toute en longueur dans la Méditerranée.', 'Rome est au milieu de la botte : la ville des Romains.'],
  ['DEU', 'l’Allemagne', 'À l’est de la France, grosse et au centre de l’Europe. Le Rhin fait une partie de la frontière.', 'Berlin : la ville qui a longtemps été coupée en deux par un mur.'],
  ['GBR', 'le Royaume-Uni', 'La grande île au-dessus de la France, et un petit morceau de l’île d’à côté.', 'Londres est au sud de l’île, sur la Tamise.']] },
{ id: 'eu2', titre: 'Les petits voisins', vue: 'europe', genre: 'pays', niv: 'pays', items: [
  ['BEL', 'la Belgique', 'Juste au nord de la France : BD, frites et chocolat.', 'Bruxelles accueille aussi des institutions de l’Union européenne.'],
  ['NLD', 'les Pays-Bas', 'Au-dessus de la Belgique. « Bas », parce qu’une partie est sous le niveau de la mer.', 'Amsterdam, la ville des canaux et des vélos.'],
  ['LUX', 'le Luxembourg', 'Tout petit, coincé entre la France, la Belgique et l’Allemagne.', 'Facile : la capitale s’appelle aussi Luxembourg.'],
  ['CHE', 'la Suisse', 'Dans les Alpes, sans aucune mer, entre la France et l’Autriche.', 'Berne, et non Genève ni Zurich : c’est le piège classique.'],
  ['IRL', 'l’Irlande', 'L’île à gauche du Royaume-Uni, la plus à l’ouest des deux.', 'Dublin regarde vers le Royaume-Uni, sur la côte est.']] },
{ id: 'eu3', titre: 'L’Europe du Nord', vue: 'europe', genre: 'pays', niv: 'pays', items: [
  ['ISL', 'l’Islande', 'L’île toute seule en haut à gauche, pleine de volcans.', 'Reykjavik : son nom veut dire « baie des fumées ».'],
  ['NOR', 'la Norvège', 'Tout le bord gauche du nord, découpé par des fjords.', 'Oslo est au sud, au fond d’un fjord.'],
  ['SWE', 'la Suède', 'Au milieu, entre la Norvège et la mer Baltique.', 'Stockholm est bâtie sur des îles, sur la côte est.'],
  ['FIN', 'la Finlande', 'À droite des trois, voisine de la Russie. Des milliers de lacs.', 'Helsinki est tout au sud, au bord de la mer.'],
  ['DNK', 'le Danemark', 'Une petite presqu’île et des îles, posées sur l’Allemagne.', 'Copenhague est sur une île, tout près de la Suède.']] },
{ id: 'eu4', titre: 'L’Europe du milieu', vue: 'europe', genre: 'pays', niv: 'pays', items: [
  ['POL', 'la Pologne', 'Presque carrée, à l’est de l’Allemagne, avec la mer au nord.', 'Varsovie est sur la Vistule, le grand fleuve du pays.'],
  ['CZE', 'la Tchéquie', 'Comme un œil fermé entre l’Allemagne, la Pologne et l’Autriche. Pas de mer.', 'Prague, la ville aux cent clochers.'],
  ['AUT', 'l’Autriche', 'Allongée comme une raquette, juste au-dessus de l’Italie. Le pays de Mozart.', 'Vienne est tout à l’est, sur le Danube.'],
  ['HUN', 'la Hongrie', 'Entre l’Autriche et la Roumanie, sans mer.', 'Budapest réunit deux villes, Buda et Pest, de chaque côté du Danube.'],
  ['ROU', 'la Roumanie', 'Ronde comme un poisson, elle touche la mer Noire. Le pays de la légende de Dracula.', 'Bucarest, au sud. À ne pas confondre avec Budapest.']] },
{ id: 'eu5', titre: 'Le sud-est et l’est', vue: 'europe', genre: 'pays', niv: 'pays', items: [
  ['GRC', 'la Grèce', 'Tout au bout, au sud-est, en miettes dans la mer : des centaines d’îles.', 'Athènes, la cité de la déesse Athéna.'],
  ['HRV', 'la Croatie', 'En forme de croissant, face à l’Italie, de l’autre côté de la mer Adriatique.', 'Zagreb est au nord, loin de la mer.'],
  ['BGR', 'la Bulgarie', 'Sous la Roumanie, au bord de la mer Noire.', 'Sofia, comme le prénom.'],
  ['UKR', 'l’Ukraine', 'Très grande, au nord de la mer Noire.', 'Kiev (Kyiv en ukrainien) est au nord, sur le Dniepr.'],
  ['RUS', 'la Russie', 'Le plus grand pays du monde. Il commence en Europe et finit tout au bout de l’Asie.', 'Moscou est dans la partie européenne.']] },
/* Afrique */
{ id: 'af1', titre: 'L’Afrique du Nord', vue: 'afrique', genre: 'pays', niv: 'pays', items: [
  ['MAR', 'le Maroc', 'Tout en haut à gauche, face à l’Espagne.', 'Rabat est au bord de l’Atlantique. Ce n’est ni Casablanca ni Marrakech.'],
  ['DZA', 'l’Algérie', 'Le plus grand pays d’Afrique, au milieu du nord.', 'Alger : la capitale a presque le nom du pays.'],
  ['TUN', 'la Tunisie', 'La petite, serrée entre l’Algérie et la Libye, face à l’Italie.', 'Tunis : la capitale a presque le nom du pays.'],
  ['LBY', 'la Libye', 'Entre l’Algérie et l’Égypte, presque tout en désert.', 'Tripoli est au nord-ouest, sur la mer.'],
  ['EGY', 'l’Égypte', 'Le coin en haut à droite, presque carré. Le Nil le traverse.', 'Le Caire est tout près des pyramides de Gizeh.']] },
{ id: 'af2', titre: 'L’Afrique de l’Ouest', vue: 'afrique', genre: 'pays', niv: 'pays', items: [
  ['SEN', 'le Sénégal', 'Tout à l’ouest, comme une tête de profil. La Gambie fait sa bouche.', 'Dakar est la ville la plus à l’ouest du continent.'],
  ['MLI', 'le Mali', 'En forme de papillon de travers, sans mer.', 'Bamako est au sud, sur le fleuve Niger.'],
  ['CIV', 'la Côte d’Ivoire', 'Sous le Mali, au bord du golfe de Guinée. Premier producteur de cacao du monde.', 'Yamoussoukro, à l’intérieur. La plus grande ville, Abidjan, est sur la côte.'],
  ['NER', 'le Niger', 'Dans les terres, sous l’Algérie et la Libye, au-dessus du Nigeria.', 'Niamey : elle commence comme Niger, par « Ni ».'],
  ['NGA', 'le Nigeria', 'Dans le creux du golfe de Guinée. Le pays le plus peuplé d’Afrique.', 'Abuja est au centre. La plus grande ville est Lagos.']] },
{ id: 'af3', titre: 'Le centre et l’est', vue: 'afrique', genre: 'pays', niv: 'pays', items: [
  ['CMR', 'le Cameroun', 'Juste à droite du Nigeria, à l’angle du golfe de Guinée.', 'Yaoundé est dans les terres. Le grand port est Douala.'],
  ['COD', 'la RD Congo', 'L’énorme pays au cœur de l’Afrique, traversé par l’équateur.', 'Kinshasa est au bord du fleuve Congo.'],
  ['ETH', 'l’Éthiopie', 'À l’est, derrière la corne de l’Afrique. Hauts plateaux, pas de mer.', 'Addis-Abeba est à plus de 2 000 m d’altitude.'],
  ['KEN', 'le Kenya', 'Sous l’Éthiopie, sur l’équateur, au bord de l’océan Indien.', 'Nairobi a un parc avec des lions aux portes de la ville.'],
  ['TZA', 'la Tanzanie', 'Sous le Kenya. Le Kilimandjaro, plus haut sommet d’Afrique, est chez elle.', 'Dodoma est au centre. La plus grande ville, Dar es Salaam, est sur la côte.']] },
{ id: 'af4', titre: 'Le sud de l’Afrique', vue: 'afrique', genre: 'pays', niv: 'pays', items: [
  ['ZAF', 'l’Afrique du Sud', 'La pointe tout en bas. Son nom dit tout !', 'Pretoria est celle du gouvernement. Le pays partage ce rôle entre trois villes, avec Le Cap et Bloemfontein.'],
  ['NAM', 'la Namibie', 'Au-dessus de l’Afrique du Sud, côté Atlantique, avec de grandes dunes.', 'Windhoek est au milieu du pays.'],
  ['AGO', 'l’Angola', 'Au-dessus de la Namibie, côté Atlantique.', 'Luanda est un port sur l’Atlantique.'],
  ['MOZ', 'le Mozambique', 'De l’autre côté, le long de l’océan Indien, en forme de Y.', 'Maputo est tout au sud du pays.'],
  ['MDG', 'Madagascar', 'La très grande île à droite, face au Mozambique. Le pays des lémuriens.', 'Antananarivo est au centre de l’île. On dit souvent « Tana ».']] },
/* Amérique */
{ id: 'an1', titre: 'L’Amérique du Nord', vue: 'ameriqueN', genre: 'pays', niv: 'pays', items: [
  ['CAN', 'le Canada', 'Tout le haut, jusqu’aux glaces. Le deuxième plus grand pays du monde.', 'Ottawa, et non Montréal ni Toronto.'],
  ['USA', 'les États-Unis', 'La grande bande du milieu, plus l’Alaska en haut à gauche.', 'Washington est à l’est. New York n’est pas la capitale.'],
  ['MEX', 'le Mexique', 'Sous les États-Unis, en forme de corne qui s’affine.', 'Mexico : presque le nom du pays.'],
  ['CUB', 'Cuba', 'La plus grande île des Caraïbes, sous la Floride.', 'La Havane est au nord-ouest de l’île.'],
  ['PAN', 'le Panama', 'Le fil mince tout en bas, juste avant l’Amérique du Sud. Son canal relie deux océans.', 'Facile : la capitale s’appelle aussi Panama.']] },
{ id: 'as1', titre: 'Les grands d’Amérique du Sud', vue: 'ameriqueS', genre: 'pays', niv: 'pays', items: [
  ['BRA', 'le Brésil', 'Presque la moitié du continent, côté Atlantique.', 'Brasilia est dans les terres. Ce n’est pas Rio.'],
  ['ARG', 'l’Argentine', 'Le grand triangle du sud, côté Atlantique.', 'Buenos Aires : « bons airs » en espagnol.'],
  ['CHL', 'le Chili', 'Le long ruban tout à gauche du continent, au bord du Pacifique.', 'Santiago est au milieu du ruban.'],
  ['PER', 'le Pérou', 'À gauche du Brésil, sur le Pacifique. Le pays des Incas.', 'Lima est au bord du Pacifique.'],
  ['COL', 'la Colombie', 'En haut à gauche : elle touche les deux océans, Pacifique et Atlantique.', 'Bogota est dans les Andes, à plus de 2 600 m.']] },
{ id: 'as2', titre: 'Leurs voisins', vue: 'ameriqueS', genre: 'pays', niv: 'pays', items: [
  ['VEN', 'le Venezuela', 'Tout en haut, à droite de la Colombie, face aux Caraïbes.', 'Caracas est au nord, près de la mer.'],
  ['ECU', 'l’Équateur', 'Le petit pays à gauche, pile sur l’équateur.', 'Quito est presque sur la ligne de l’équateur.'],
  ['BOL', 'la Bolivie', 'Au milieu, sans mer, entre le Pérou et le Brésil.', 'Sucre est la capitale officielle. Le gouvernement est à La Paz.'],
  ['PRY', 'le Paraguay', 'Sous la Bolivie, sans mer non plus.', 'Asuncion est au bord du fleuve Paraguay.'],
  ['URY', 'l’Uruguay', 'Le petit sous le Brésil, au bord de l’Atlantique.', 'Montevideo est tout au sud, sur la côte.']] },
/* Asie */
{ id: 'ai1', titre: 'Les géants d’Asie et le Japon', vue: 'asie', genre: 'pays', niv: 'pays', items: [
  ['CHN', 'la Chine', 'L’immense pays à l’est, sous la Mongolie, face au Japon.', 'Pékin est au nord-est. Ce n’est pas Shanghai.'],
  ['IND', 'l’Inde', 'Le grand triangle qui pointe dans l’océan Indien.', 'New Delhi est au nord.'],
  ['JPN', 'le Japon', 'L’arc d’îles tout à droite, en face de la Corée.', 'Tokyo est sur la plus grande île, côté Pacifique.'],
  ['MNG', 'la Mongolie', 'Entre la Russie et la Chine, sans mer.', 'Oulan-Bator, l’une des capitales les plus froides du monde.'],
  ['KAZ', 'le Kazakhstan', 'Le plus grand d’Asie centrale, sous la Russie. Il touche la mer Caspienne.', 'Astana : ce mot veut dire « capitale » en kazakh.']] },
{ id: 'ai2', titre: 'Le Moyen-Orient', vue: 'asie', genre: 'pays', niv: 'pays', items: [
  ['ARE', 'les Émirats arabes unis', 'Petit, à l’est de l’Arabie saoudite, au bord du Golfe.', 'Abou Dhabi, et non Dubaï : beaucoup de gens se trompent.'],
  ['SAU', 'l’Arabie saoudite', 'Elle occupe presque toute la grande péninsule.', 'Riyad est au milieu du désert.'],
  ['OMN', 'Oman', 'Le coin en bas à droite de la péninsule, sur l’océan Indien.', 'Mascate est au nord, sur la mer.'],
  ['IRN', 'l’Iran', 'De l’autre côté du Golfe, entre l’Irak et le Pakistan. L’ancienne Perse.', 'Téhéran est au nord, au pied des montagnes.'],
  ['TUR', 'la Turquie', 'Un long rectangle entre la mer Noire et la Méditerranée, aux portes de l’Europe.', 'Ankara est au centre. Ce n’est pas Istanbul.'],
  ['LBN', 'le Liban', 'Tout petit, au bord de la Méditerranée, à côté de la Syrie.', 'Beyrouth est un port, au milieu de la côte.']] },
{ id: 'ai3', titre: 'De l’Afghanistan à la Corée', vue: 'asie', genre: 'pays', niv: 'pays', items: [
  ['AFG', 'l’Afghanistan', 'Entre l’Iran et le Pakistan, tout en montagnes, sans mer.', 'Kaboul est à l’est, entourée de montagnes.'],
  ['PAK', 'le Pakistan', 'À gauche de l’Inde.', 'Islamabad est au nord. La plus grande ville est Karachi.'],
  ['NPL', 'le Népal', 'Une petite bande penchée, posée sur la tête de l’Inde.', 'Katmandou, point de départ vers l’Everest.'],
  ['BGD', 'le Bangladesh', 'Presque entouré par l’Inde, là où le Gange se jette dans la mer.', 'Dacca est au centre, au milieu des fleuves.'],
  ['KOR', 'la Corée du Sud', 'Le bas de la presqu’île qui pointe vers le Japon.', 'Séoul est au nord-ouest, près de la Corée du Nord.']] },
{ id: 'ai4', titre: 'L’Asie du Sud-Est', vue: 'asie', genre: 'pays', niv: 'pays', items: [
  ['THA', 'la Thaïlande', 'À droite de la Birmanie, avec une longue bande qui descend vers le sud.', 'Bangkok est au bord du golfe de Thaïlande.'],
  ['VNM', 'le Viêt Nam', 'Un long S le long de la mer, à droite.', 'Hanoï est tout au nord.'],
  ['MYS', 'la Malaisie', 'En deux morceaux : le bout de la presqu’île, et le nord de la grande île de Bornéo.', 'Kuala Lumpur a deux tours jumelles célèbres.'],
  ['IDN', 'l’Indonésie', 'Des milliers d’îles en guirlande sur l’équateur, entre l’Asie et l’Australie.', 'Jakarta, sur l’île de Java. Une nouvelle capitale, Nusantara, est en construction.'],
  ['PHL', 'les Philippines', 'Les îles à droite du Viêt Nam, de l’autre côté de la mer.', 'Manille est sur Luçon, la grande île du nord.']] },
/* Océanie */
{ id: 'oc1', titre: 'L’Océanie', vue: 'oceanie', genre: 'pays', niv: 'pays', items: [
  ['AUS', 'l’Australie', 'L’île géante : un seul pays pour presque tout un continent.', 'Canberra, et non Sydney : c’est le piège le plus connu.'],
  ['NZL', 'la Nouvelle-Zélande', 'Deux grandes îles en bas à droite de l’Australie. Le pays des All Blacks.', 'Wellington est au bout de l’île du Nord.'],
  ['PNG', 'la Papouasie-Nouvelle-Guinée', 'La moitié droite de la grande île au-dessus de l’Australie.', 'Port Moresby est sur la côte sud, face à l’Australie.'],
  ['FJI', 'les Fidji', 'De petites îles perdues dans le Pacifique, tout à droite.', 'Suva est sur la plus grande des îles.']] }
];
/* Ordre conseillé. 6e : repères exigés d'abord, puis les pays. CM1 : continents, océans et grandes régions, puis l'Europe et le reste. */
const PAYS_ORDRE = {
  '6e': ['continents', 'oceans', 'eu1', 'montagnes', 'eu2', 'milieux', 'af1', 'foyers', 'an1', 'villes1', 'eu3', 'as1', 'villes2', 'ai1', 'ports', 'eu4', 'ai2', 'eu5', 'af2', 'ai4', 'af3', 'oc1', 'af4', 'as2', 'ai3'],
  'cm1': ['continents', 'oceans', 'regions', 'eu1', 'eu2', 'an1', 'af1', 'as1', 'ai1', 'oc1', 'ai2', 'eu3', 'eu4', 'eu5', 'af2', 'ai4', 'af3', 'af4', 'as2', 'ai3']
};
