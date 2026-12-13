/* PHASE 1 — LA PIÈCE (années 1 à 4) */
(window.CHAPTERS = window.CHAPTERS || []).push(

{
  id: 'ch01', phase: 1, phaseName: 'La pièce', title: 'Chambre sans fenêtre',
  nodes: [
    ['bg', 'room'], ['gas'],
    ['A', "*Le froid d\'abord. Puis la lumière, blanche, sans ombre, tombée d\'un seul point au plafond.*"],
    ['A', "*Pas de fenêtre. Pas d\'angle. Un lit, une table, une porte d\'acier sans poignée de ce côté-ci.*"],
    ['A', "*Naia est allongée sur le dos, les mains ouvertes. Ses chaussures ont disparu. Ses cheveux sentent le désinfectant.*"],
    ['N', 'Naia', "— ...Hola. Hola?"],
    ['A', "*Sa voix tombe à plat contre les murs. Personne ne répond.*"],
    ['W', 'La voix', "— Tu es réveillée plus vite que prévu. C\'est bien. Ça m\'évite une deuxième dose."],
    ['A', "*La voix vient d\'une grille, en haut du mur. Elle est passée dans un filtre : on n\'entend ni l\'âge, ni l\'heure, ni l\'alcool.*"],
    ['N', 'Naia', "— Qui c\'est? Qu\'est-ce que... où je suis?"],
    ['W', 'La voix', "— Ta chambre. Tu vas y rester un moment. Je te donne le protocole une fois. Après, je m\'en tiens à ça."],
    ['A', "*Un silence. De l\'eau coule quelque part, derrière le mur.*"],
    ['W', 'La voix', "— Trois repas. Une heure de lumière en moins chaque semaine. Pas de couteau, pas de lacet, pas de verre. Tu ne cries pas : j\'entends mal les cris."],
    ['N', 'Naia', "— Vous êtes fou. Vous vous rendez compte de ce que vous faites?"],
    ['W', 'La voix', "— Oui. Parfaitement compte."],
    ['A', "*Un déclic. La grille se coupe. La lumière baisse d\'un seul cran, comme une phrase qu\'on termine.*"],
    ['choice', [
      { t: "Frapper la porte jusqu\'à ce que quelqu\'un vienne.", flag: { haine: 1 } },
      { t: 'Chercher une caméra. Une seule, ça suffit.', flag: { lucidite: 1 } },
      { t: "Te taire et compter les minutes.", flag: { calme: 1 } }
    ]],
    ['A', "*Le premier jour, Naia apprend trois choses. La porte ne bouge pas. La caméra est dans l\'angle, au-dessus de la grille, et son point rouge clignote comme une insomnie. Et elle a soif.*"],
    ['A', "*Le deuxième jour, une trappe au bas de la porte livre un plateau : riz froid, eau, une cuillère en bois.*"],
    ['N', 'Naia', "— ...Merci."],
    ['W', 'La voix', "— Ne me remercie pas. Ça fait partie du protocole."],
    ['A', "*Elle mange. Elle déteste la facilité avec laquelle elle mange.*"],
    ['W', 'La voix', "— Un détail. Ton nom. Sur les papiers, il est faux. Ici, tu t\'appelles comme tu voudras."],
    ['N', 'Naia', "— Naia. Je m\'appelle Naia."],
    ['A', "*Le silence, de l\'autre côté, dure une seconde de trop.*"],
    ['W', 'La voix', "— D\'accord. Naia."],
    ['A', "*Il prononce son nom comme on range une arme : correctement, et pas encore.*"],
    ['A', "*Le troisième jour, elle trouve le calendrier. Une feuille punaisée derrière la tête de lit, des cases, des croix au crayon. Quelqu'un a coché les jours avant elle.*"],
    ['A', "*Huit cent quatre-vingt-douze cases. Naia reste assise par terre, la feuille sur les genoux, une heure entière.*"],
    ['N', 'Naia', "— Il y a quelqu'un d'autre?"],
    ['A', "*Le silence, derrière la grille, dure assez longtemps pour tenir lieu de réponse.*"],
    ['W', 'La voix', "— Non. Plus maintenant."],
    ['A', "*Elle plie la feuille en quatre et la range dans sa chaussure. C'est la première chose qui lui appartient ici.*"],
    ['flag', 'proto', 1]
  ]
},

{
  id: 'ch02', phase: 1, phaseName: 'La pièce', title: 'Six heures',
  nodes: [
    ['bg', 'room'],
    ['A', "*Il n\'y a pas de montre. Mais la lumière s\'allume, la lumière s\'éteint, et le plateau arrive trois fois. Le corps finit par trouver l\'heure tout seul.*"],
    ['A', "*Naia compte. Six heures de sommeil. Trois repas. Une heure de froid le soir.*"],
    ['W', 'La voix', "— Debout. Tu as vingt minutes avant que je coupe l\'eau."],
    ['N', 'Naia', "— Vous pourriez dire bonjour."],
    ['W', 'La voix', "— Bonjour. Vingt minutes."],
    ['A', "*Elle rit, une fois, sans joie. C\'est le premier bruit qu\'elle produit depuis trois jours qui ne ressemble pas à une plainte.*"],
    ['A', "*Dans le kit médical, il y a des compresses, un thermomètre, deux pansements. Et un miroir de la taille d\'une main.*"],
    ['A', "*Elle passe une heure devant. Elle a maigri. Elle a l\'air d\'une étrangère qui aurait volé son visage.*"],
    ['N', 'Naia', "— Vous me regardez? Là, maintenant?"],
    ['W', 'La voix', "— Le point rouge, c\'est la caméra. Je ne te réponds pas là-dessus."],
    ['N', 'Naia', "— Pourquoi moi?"],
    ['A', "*Le silence, encore. Il a un poids, ce silence. Comme s\'il choisissait ses mots dans une langue qu\'il ne parle plus.*"],
    ['W', 'La voix', "— Tu as écrit un rapport. Il y a deux ans. Sur les comptes de mon père."],
    ['N', 'Naia', "— Je suis analyste. J\'écris des rapports toute la journée. Je sais même pas de quoi vous parlez."],
    ['W', 'La voix', "— Non. Tu sais pas. C\'est ça, le pire."],
    ['A', "*Le déclic. La grille se coupe.*"],
    ['choice', [
      { t: 'Relire ta mémoire. Chaque ligne. Trouver ce rapport.', flag: { lucidite: 1 } },
      { t: "Crier son nom jusqu\'à ce qu\'il revienne.", flag: { haine: 1 } },
      { t: 'Écrire sur le mur, avec le doigt, la date supposée.', flag: { calme: 1 } }
    ]],
    ['A', "*Le soir, le plateau arrive avec une couverture en plus. Grise, lourde, propre.*"],
    ['A', "*Elle n\'a rien demandé. Ça arrive avant les mots, comme une erreur de calcul.*"],
    ['W', 'La voix', "— L\'humidité monte la nuit. C\'est pas pour toi."],
    ['N', 'Naia', "— J\'ai rien dit."],
    ['W', 'La voix', "— Je sais. Tais-toi et dors."],
    ['A', "*Elle dort. Pour la première fois, elle dort.*"]
  ]
},

{
  id: 'ch03', phase: 1, phaseName: 'La pièce', title: 'Le faux calendrier',
  nodes: [
    ['bg', 'room'],
    ['A', "*La lumière s\'allume. La lumière s\'éteint. Puis un matin, un carré de papier est collé au mur, à hauteur d\'yeux.*"],
    ['A', "*Un calendrier. Les jours sont imprimés en petits carrés. Un jour est coché au stylo.*"],
    ['N', 'Naia', "— Vous m\'avez donné un calendrier."],
    ['W', 'La voix', "— Pour que tu arrêtes de compter les minutes. Ça te rendait folle, ça aussi."],
    ['A', "*Elle compte les cases vides. Trois semaines. Elle se souvient de six semaines. Elle ne dit rien.*"],
    ['A', "*Elle décide de tenir son propre calendrier dans sa tête, et de comparer. C\'est la première chose qu\'elle vole à ce lieu.*"],
    ['A', "*Une semaine plus tard, le kit médical revient, plus complet. Compresses, thermomètre. Et un rasoir jetable, neuf, dans son emballage.*"],
    ['N', 'Naia', "— Il y a un rasoir."],
    ['W', 'La voix', "— Tu as besoin de te raser. Ou pas. Fais ce que tu veux."],
    ['A', "*La voix n\'a pas un seul tremblement. C\'est ça, le plus dérangeant. Il sait ce qu\'il a mis dans la boîte.*"],
    ['A', "*Naia s\'assoit par terre, le rasoir dans la paume. Elle le tourne. Elle pense à la baignoire de l\'appartement de sa mère, à Séville, au carrelage bleu. Elle pense à tout sauf à ce que le rasoir veut dire.*"],
    ['choice', [
      { t: 'Le laisser dans la boîte et te raser les jambes devant la caméra.', flag: { lucidite: 1, choix_vie: 1 } },
      { t: 'Le casser en deux et pousser les morceaux sous la porte.', flag: { haine: 2 } },
      { t: "L\'ouvrir. Le poser contre ton poignet. Juste pour voir s\'il vient.", flag: { calme: 1 } }
    ]],
    ['W', 'La voix', "— Tu l\'as gardé."],
    ['N', 'Naia', "— J\'ai des jambes. J\'ai des cheveux. J\'ai un corps à entretenir, il paraît."],
    ['A', "*Un bruit. Court. Il rit. Un vrai rire, sans filtre, et il le coupe tout de suite comme on éteint une cigarette.*"],
    ['W', 'La voix', "— Bien."],
    ['A', "*Le lendemain, le rasoir a disparu. À la place, une crème à raser, sans lame.*"],
    ['N', 'Naia', "— Vous m\'enlevez ce que je gère bien et vous me laissez le reste?"],
    ['W', 'La voix', "— Je récompense pas la sagesse. Je retire les objets tranchants."],
    ['A', "*Elle touche le calendrier du doigt. Le jour coché n\'est pas le bon. Elle le sait maintenant.*"],
    ['flag', 'test1', 1]
  ]
},

{
  id: 'ch04', phase: 1, phaseName: 'La pièce', title: 'La porte ouverte',
  nodes: [
    ['bg', 'room'], ['warm', false],
    ['A', "*Cette nuit-là, la lumière reste allumée. Et la porte est entrouverte. Deux centimètres. Le genre d\'écart qu\'on ne peut pas ne pas voir.*"],
    ['A', "*Derrière, un couloir de marbre. Du noir. De l\'air qui ne sent pas le désinfectant.*"],
    ['N', 'Naia', "— ...C\'est une erreur."],
    ['W', 'La voix', "— Bonne nuit, Naia."],
    ['A', "*Le déclic. Rien d\'autre.*"],
    ['A', "*Elle pousse la porte. Elle s\'ouvre sur le couloir, sur des portes fermées, sur une rampe en bois ciré, sur une maison qui sent la cire et le tabac froid.*"],
    ['A', "*Pas de bruit. Pas de chien. Pas d\'alarme. Le silence est si propre qu\'il ressemble à une mise en scène.*"],
    ['choice', [
      { t: "Descendre l\'escalier. Tu as une fenêtre à trouver.", flag: { lucidite: 1 } },
      { t: "Rester dans l\'embrasure. Compter jusqu\'à cent et rentrer.", flag: { calme: 2 } },
      { t: 'Remonter et hurler son nom dans la cage d\'escalier.', flag: { haine: 2 } }
    ]],
    ['A', "*La porte d\'entrée est à trente mètres. Elle est en chêne massif, avec trois serrures, et M. Han est assis devant sur une chaise, les mains sur les genoux, immobile comme un meuble qu\'on a oublié là.*"],
    ['A', "*Il ne se lève pas. Il ne dit rien. Il tient une cigarette éteinte entre deux doigts et il regarde Naia comme on regarde la pluie.*"],
    ['N', 'Naia', "— Aidez-moi. *Elle recule d\'un pas.* Vous m\'entendez? Aidez-moi."],
    ['A', "*M. Han sort un briquet, allume sa cigarette, tire une fois. Puis il montre du menton le haut de l\'escalier.*"],
    ['A', "*Pas un mot. Le message est d\'une clarté obscène : la porte reste ouverte, personne ne la retient, et personne ne la laisse sortir.*"],
    ['N', 'Naia', "— Je pourrais casser une vitre."],
    ['A', "*M. Han souffle la fumée vers le plafond et pose deux doigts sur sa propre gorge, très calmement. Puis il désigne le couloir du haut.*"],
    ['A', "*Elle rentre. La porte de la chambre se referme derrière elle sans qu\'on la touche.*"],
    ['W', 'La voix', "— Tu es rentrée toute seule."],
    ['N', 'Naia', "— Vous avez laissé la porte ouverte exprès."],
    ['W', 'La voix', "— Oui. Je voulais savoir si tu es du genre à croire que tout est un cadeau."],
    ['N', 'Naia', "— Et alors?"],
    ['W', 'La voix', "— Alors tu es encore vivante. Ça me complique la journée."],
    ['A', "*Il raccroche. Naia reste debout, les pieds froids, et comprend qu\'elle vient de passer un test dont la note ne lui sera jamais donnée.*"],
    ['flag', 'test_porte', 1]
  ]
},

{
  id: 'ch05', phase: 1, phaseName: 'La pièce', title: 'La couverture',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Le protocole ne change pas. La lumière, les plateaux, la grille. Sauf qu\'un matin, le plateau arrive avec une soupe chaude et du pain.*"],
    ['N', 'Naia', "— Il y a du pain."],
    ['W', 'La voix', "— Le fournisseur a changé."],
    ['N', 'Naia', "— Vous mentez très mal pour quelqu\'un qui me tient enfermée."],
    ['A', "*Un temps. Puis le bruit sec d\'un briquet, très proche du micro. Il fume en lui parlant, maintenant.*"],
    ['W', 'La voix', "— Mange. Et dis-moi ce que tu faisais, le 14 mars."],
    ['N', 'Naia', "— Pourquoi?"],
    ['W', 'La voix', "— Parce que je veux savoir si tu t\'en souviens."],
    ['A', "*Le 14 mars. Elle s\'en souvient. Un serveur, une nuit blanche, un rapport de quarante pages, un nom qu\'elle n\'a pas vérifié.*"],
    ['choice', [
      { t: 'Lui dire la vérité, tout de suite, en entier.', flag: { loyaute: 1 } },
      { t: 'Mentir. Tu ne sais pas encore à qui tu parles.', flag: { lucidite: 1, mensonge: 1 } },
      { t: "Lui demander d\'abord qui il est.", flag: { lucidite: 1 } }
    ]],
    ['W', 'La voix', "— Bien. Tu apprends vite. C\'est dommage."],
    ['A', "*La nuit tombe et la lumière ne s\'éteint qu\'à moitié. Ils ont remplacé l\'ampoule par une plus faible. Ça fait une lueur jaune, presque douce.*"],
    ['N', 'Naia', "— C\'est quoi, ça?"],
    ['W', 'La voix', "— Rien. Une erreur de stock."],
    ['A', "*Il ment encore. Elle le sait, et pour la première fois, elle se surprend à ne pas vouloir le lui dire.*"],
    ['A', "*La semaine d\'après, la lumière redevient blanche. Puis la couverture épaisse disparaît du lit. Puis le pain. Puis la soupe.*"],
    ['N', 'Naia', "— Vous m\'enlevez tout. Pourquoi?"],
    ['W', 'La voix', "— Parce que tu commençais à croire que c\'était normal."],
    ['A', "*Elle rit. Il ne rit pas.*"],
    ['N', 'Naia', "— Vous êtes un sale type."],
    ['W', 'La voix', "— Oui. Mais tu m\'as parlé pendant six heures cette semaine. C\'est plus que ce que ma famille a fait en deux ans."],
    ['A', "*Le déclic. Naia reste seule avec la phrase, et elle met trois jours à décider si c\'était une cruauté ou une confession.*"]
  ]
},

{
  id: 'ch06', phase: 1, phaseName: 'La pièce', title: 'Deux verres',
  nodes: [
    ['bg', 'room'],
    ['A', "*La cinquième semaine de cette année-là, ou peut-être la neuvième, Naia s\'endort à l\'heure où la lumière faiblit.*"],
    ['A', "*Elle se réveille à moitié. La grille est ouverte. Pas la porte. La grille.*"],
    ['A', "*Le bruit d\'un verre posé sur du bois. Puis un second.*"],
    ['W', 'La voix', "— Le conseil a voté contre moi aujourd\'hui. Sept voix contre quatre. Mon père aurait souri."],
    ['A', "*Il n\'attend pas de réponse. Elle ne dort pas vraiment, mais elle ne bouge pas.*"],
    ['W', 'La voix', "— Ils veulent la branche logistique. Ma sœur l\'aurait gardée. Elle savait faire ça, elle : tenir une salle sans que personne ne s\'en aperçoive."],
    ['A', "*Le verre remonte. Le liquide tourne.*"],
    ['W', 'La voix', "— Tu sais ce qu\'elle m\'a écrit, la dernière fois? « Ne t\'inquiète pas, c\'est des chiffres. » Des chiffres. Et deux mois après, on repêchait une voiture."],
    ['A', "*Naia garde les yeux fermés. Le mot « sœur » vient de tomber entre eux comme une bague au fond d\'un lavabo.*"],
    ['choice', [
      { t: 'Ouvrir les yeux et lui demander de continuer.', flag: { lien: 2, lucidite: 1 } },
      { t: 'Faire semblant de dormir. Tout ce qu\'il dit est une preuve.', flag: { preuve: 1, lucidite: 1 } },
      { t: 'Bouger. Le forcer à s\'arrêter.', flag: { haine: 1 } }
    ]],
    ['W', 'La voix', "— Bref. Tu dors. C\'est mieux comme ça."],
    ['A', "*Deux verres. Un pour lui, un qu\'il ne touche pas. Il repart en laissant le sien sur la tablette, à moitié plein.*"],
    ['A', "*Le lendemain, le verre n\'est plus là. Ni la tablette. Ni la trace.*"],
    ['N', 'Naia', "— Vous buvez quoi, le soir?"],
    ['W', 'La voix', "— Je bois pas le soir."],
    ['N', 'Naia', "— D\'accord."],
    ['A', "*Il y a un silence, très long, du côté de la grille. Le genre de silence où un homme choisit de ne pas corriger une chose qu\'il a déjà dite.*"],
    ['flag', 'rituel', 1]
  ]
},

{
  id: 'ch07', phase: 1, phaseName: 'La pièce', title: 'Le livre',
  nodes: [
    ['bg', 'room'],
    ['A', "*Le plateau du soir n\'arrive pas à l\'heure. Il arrive avec un livre : un roman espagnol, édition de poche, dos cassé.*"],
    ['N', 'Naia', "— ...C\'est en espagnol."],
    ['W', 'La voix', "— Je sais."],
    ['N', 'Naia', "— Vous l\'avez acheté pour moi."],
    ['W', 'La voix', "— Je l\'ai pas acheté. Il traînait."],
    ['A', "*Il ment. La quatrième de couverture est corné à la page où le libraire met son tampon. La date est de cette semaine.*"],
    ['choice', [
      { t: 'Le lire à voix haute, le soir, pour lui.', flag: { lien: 2, calme: 1 } },
      { t: 'Le lire en silence, et ne rien dire pendant des jours.', flag: { preuve: 1, calme: 1 } },
      { t: "Le laisser fermé sur la table. Tu n\'acceptes pas les cadeaux d\'un geôlier.", flag: { haine: 2 } }
    ]],
    ['A', "*Trois jours passent. Puis le livre disparaît du plateau, comme tout le reste.*"],
    ['N', 'Naia', "— Il est où?"],
    ['W', 'La voix', "— Tu l\'as pas ouvert."],
    ['N', 'Naia', "— Donc c\'était un test."],
    ['W', 'La voix', "— Tout est un test. La question, c\'est ce que je fais du résultat."],
    ['A', "*Le lendemain, le livre est de retour. Et il y a un crayon, taillé, avec. Un crayon et pas une plume : rien qui puisse ouvrir une veine.*"],
    ['A', "*Naia écrit son nom sur la première page. Puis la date. Puis, en tout petit, dans la marge : « je suis encore là ».*"],
    ['A', "*Le soir, la voix dit, sans prévenir :*"],
    ['W', 'La voix', "— Page neuf. Le passage où elle dit qu\'elle préfère la peur à l\'attente. Tu l\'as souligné?"],
    ['N', 'Naia', "— ...Vous lisez par-dessus mon épaule?"],
    ['W', 'La voix', "— Je lis ce que tu écris dans les marges. C\'est plus intéressant."],
    ['flag', 'livre', 1]
  ]
},

{
  id: 'ch08', phase: 1, phaseName: 'La pièce', title: 'La robe',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Elle dort mal. Le froid, la lumière, l\'air sec : elle dort d\'un sommeil qui ne répare rien.*"],
    ['A', "*Une nuit, elle sent ses cheveux qu\'on déplace. Une main sous sa nuque, très douce, qui soulève la masse et la pose ailleurs, sur l\'oreiller, sans un bruit.*"],
    ['A', "*Elle ne bouge pas. Elle ne sait pas encore si c\'est un rêve.*"],
    ['W', 'La voix', "— Tu vas avoir mal au cou. Voilà."],
    ['A', "*Un tissu. Quelque chose de lourd et de doux qu\'on fait glisser sur ses jambes, avec une lenteur d\'infirmier et une précision de couturier.*"],
    ['A', "*Une robe. Noire, en laine fine, coupée pour une autre qu\'elle. On ajuste la ceinture. On défait la ceinture. On la refait d\'un cran plus lâche.*"],
    ['N', 'Naia', "— ...Qu\'est-ce que vous faites?"],
    ['A', "*Le bruit d\'un homme qui s\'arrête au milieu d\'un geste, et qui ne respire plus.*"],
    ['W', 'La voix', "— Tu dors pas."],
    ['N', 'Naia', "— Non."],
    ['A', "*Un long silence. Puis, très calme :*"],
    ['W', 'La voix', "— Ce que je fais, c\'est pas ce que tu crois."],
    ['N', 'Naia', "— Alors quoi?"],
    ['W', 'La voix', "— Tu prends de la place. Ici. Ça m\'emmerde."],
    ['A', "*La porte se referme. Elle reste allongée, vêtue pour un dîner qui n\'aura pas lieu, et elle ne dort plus de la nuit.*"],
    ['choice', [
      { t: 'Dormir avec la robe. Il reviendra peut-être.', flag: { lien: 2 } },
      { t: "L\'enlever et la plier dans un coin. Tu n\'es pas une poupée.", flag: { lucidite: 1, haine: 1 } },
      { t: 'La garder et lui demander, demain, pourquoi celle-là.', flag: { lucidite: 1, lien: 1 } }
    ]],
    ['A', "*Le lendemain, la robe a disparu. Il n\'en parle jamais. Elle mettra des années à comprendre que ce silence était la première chose qu\'il n\'avait pas prévue.*"],
    ['flag', 'robe', 1]
  ]
},

{
  id: 'ch09', phase: 1, phaseName: 'La pièce', title: 'Les pilules oubliées',
  nodes: [
    ['bg', 'room'],
    ['A', "*La lumière ne s\'allume pas. L\'ampoule clignote, s\'éteint, revient. Le froid est anormal, même pour ici.*"],
    ['N', 'Naia', "— Il y a quelque chose qui va pas."],
    ['W', 'La voix', "— Le générateur. Une heure, peut-être deux."],
    ['A', "*Sur le plateau, deux boîtes de comprimés, et une note : « pour les maux de tête ».*"],
    ['A', "*Naia les ouvre. Elle ne les reconnaît pas. Elle a fait deux ans de pharmacie avant la data. Elle sait ce qu\'elle tient.*"],
    ['N', 'Naia', "— Ils sont pas dosés pour un mal de tête."],
    ['W', 'La voix', "— Lisons pas la même étiquette."],
    ['A', "*Elle les compte. Il y en a assez pour un mois. Il y en a assez pour autre chose.*"],
    ['choice', [
      { t: 'Les jeter dans les toilettes et le lui dire.', flag: { choix_vie: 2, lucidite: 1 } },
      { t: 'Les garder. Un jour, ils seront une monnaie.', flag: { preuve: 1, calcul: 2 } },
      { t: 'En prendre un. Juste un. Tu as mal à la tête pour de vrai.', flag: { calme: 1 } }
    ]],
    ['W', 'La voix', "— Tu les as jetées."],
    ['N', 'Naia', "— J\'ai des migraines. J\'ai aussi une mémoire. Devine laquelle je préfère."],
    ['A', "*Le bruit, à la grille, est presque un soupir. Puis :*"],
    ['W', 'La voix', "— Je devrais te laisser crever avec ça."],
    ['N', 'Naia', "— Vous le ferez pas."],
    ['W', 'La voix', "— T\'es sûre de ça, maintenant?"],
    ['N', 'Naia', "— Non."],
    ['A', "*La lumière revient d\'un coup, trop forte. Le générateur est réparé. Naia comprend qu\'il a attendu la fin de la conversation avant de le réparer.*"],
    ['flag', 'pilules', 1]
  ]
},

{
  id: 'ch10', phase: 1, phaseName: 'La pièce', title: 'Le second visage',
  nodes: [
    ['bg', 'room'],
    ['A', "*La porte s\'ouvre en plein jour. Pas la nuit. En plein jour.*"],
    ['A', "*Une femme entre avec un plateau, des cheveux tirés en arrière et des talons qui claquent. Elle pose le plateau. Elle regarde la chambre. Elle regarde Naia.*"],
    ['W', 'Ji-eun', "— Vous êtes plus propre que ce qu\'on m\'avait dit."],
    ['N', 'Naia', "— Vous m\'avez dit quoi, sur moi?"],
    ['W', 'Ji-eun', "— Rien. C\'est mon travail."],
    ['A', "*Elle repart en laissant son nom : Ji-eun. Et en laissant la porte ouverte trois secondes de trop.*"],
    ['W', 'La voix', "— Ji-eun. C\'est mon assistante. Elle gère les plannings."],
    ['N', 'Naia', "— Elle me hait."],
    ['W', 'La voix', "— Elle hait ce que je fais. C\'est pas pareil."],
    ['N', 'Naia', "— C\'est quoi, la différence?"],
    ['W', 'La voix', "— Elle continue de le faire."],
    ['A', "*Une semaine plus tard, le café du matin est sans sucre. La couverture est plus fine. L\'ampoule du miroir grille. Trois petites choses, jamais le même jour.*"],
    ['N', 'Naia', "— Ji-eun touche à mes affaires."],
    ['W', 'La voix', "— Tu tombes dans la paranoïa."],
    ['N', 'Naia', "— Vous seriez paranoïaque à ma place?"],
    ['A', "*Un temps. Puis le bouton de la grille, tourné deux fois : un signal qu\'elle ne connaît pas encore.*"],
    ['W', 'La voix', "— Non. Je ferais pire."],
    ['choice', [
      { t: 'Prendre Ji-eun à part la prochaine fois qu\'elle vient.', flag: { calcul: 2, lucidite: 1 } },
      { t: 'Le dire à la voix. Tester s\'il choisit son camp.', flag: { lien: 2 } },
      { t: 'Ne rien dire. Observer. Tu sais compter mieux qu\'elle.', flag: { preuve: 1 } }
    ]],
    ['flag', 'jieun', 1]
  ]
},

{
  id: 'ch11', phase: 1, phaseName: 'La pièce', title: 'Le rapport',
  nodes: [
    ['bg', 'corridor'],
    ['A', "*Ce jour-là, la porte reste ouverte et la voix dit : « Le couloir. Dix minutes. »*"],
    ['A', "*Une pièce au bout. Des classeurs. Un bureau. Et sur le bureau, un rapport relié, quarante pages, avec son nom d\'analyste en bas de la page douze.*"],
    ['A', "*Elle le lit debout, dans le noir, la main posée à plat sur la page pour l\'empêcher de trembler.*"],
    ['N', 'Naia', "— ...« Suspicion de détournement. Recommandation : gel des actifs. »  J\'ai écrit ça sur la base d\'un tableur qu\'on m\'a donné."],
    ['W', 'La voix', "— Oui."],
    ['N', 'Naia', "— On m\'a dit que c\'était une vérification interne. Un audit de routine."],
    ['W', 'La voix', "— C\'était une pièce montée. On s\'est servi de toi."],
    ['A', "*Une lampe s\'allume. Pas assez pour voir un visage, juste assez pour voir une main posée sur un dossier, et une alliance que personne ne porte.*"],
    ['N', 'Naia', "— La femme dans la voiture. C\'était votre sœur."],
    ['W', 'La voix', "— Elle s\'appelait Ha-eun."],
    ['N', 'Naia', "— Je suis désolée."],
    ['W', 'La voix', "— Ne dis pas ça. Pas toi."],
    ['A', "*Il prend le rapport, le referme, le pose au bord du bureau. Ses mains sont soignées, longues, et elles tremblent très légèrement.*"],
    ['W', 'La voix', "— Lee Woo-jin."],
    ['N', 'Naia', "— Quoi?"],
    ['W', 'Woo-jin', "— Mon nom. Comme ça, tu sais à qui tu parles."],
    ['A', "*Il éteint la lampe. Le noir revient si vite qu\'elle a l\'impression d\'avoir rêvé les dix minutes.*"],
    ['flag', 'dossier', 2]
  ]
},

{
  id: 'ch12', phase: 1, phaseName: 'La pièce', title: 'L\'année quatrième',
  nodes: [
    ['bg', 'room'], ['warm', false], ['gas'],
    ['A', "*Les années ne se ressemblent pas. Certaines passent comme un rhume. D\'autres s\'installent, s\'assoient, enlèvent leurs chaussures.*"],
    ['A', "*Naia a appris le protocole par cœur. Elle sait quand le plateau arrive au bruit du pas de M. Han sur le marbre.*"],
    ['A', "*Elle a écrit sur le mur, à l\'ongle, une phrase qu\'elle ne lit plus : « tu respires encore ».*"],
    ['W', 'Woo-jin', "— Tu as maigri."],
    ['N', 'Naia', "— Vous avez coupé le chauffage."],
    ['W', 'Woo-jin', "— Tu as maigri quand même."],
    ['A', "*Un long silence. Le briquet. La fumée qui monte vers la grille et se fait avaler.*"],
    ['W', 'Woo-jin', "— Explique-moi un truc. Tu pourrais te laisser partir. Un hiver, une nuit. C\'est pas compliqué."],
    ['N', 'Naia', "— J\'ai essayé de comprendre pourquoi vous me gardez."],
    ['W', 'Woo-jin', "— Et?"],
    ['N', 'Naia', "— Et j\'ai compris que ça vous arrange que je sois vivante. Donc je reste vivante. C\'est ma vengeance. Elle est lente, mais elle est à moi."],
    ['A', "*Il rit. Trop longtemps. Le rire s\'arrête sur une toux sèche, et la main qui écrase la cigarette contre le cendrier met trois essais à trouver le bord.*"],
    ['W', 'Woo-jin', "— Tu sais que t\'es la seule personne dans cette maison qui me parle encore comme à un homme?"],
    ['N', 'Naia', "— Vous êtes pas un homme. Vous êtes une voix."],
    ['A', "*Le déclic ne vient pas. La grille reste ouverte. Elle entend sa respiration, lente, fatiguée, et un bruit de flacon qu\'on ouvre : un comprimé, deux, avalés sans eau.*"],
    ['choice', [
      { t: 'Demander : « vous êtes malade? »', flag: { lien: 2 } },
      { t: 'Te taire et écouter. Mémoriser. Un cœur faible, ça s\'entend.', flag: { preuve: 2 } },
      { t: 'Dire : « Buvez de l\'eau, au moins. »', flag: { lien: 1, calme: 1 } }
    ]],
    ['A', "*La quatrième année se termine sur une nuit où la lumière reste allumée jusqu\'au matin, et où personne ne vient couper la grille.*"],
    ['flag', 'annee4', 1]
  ]
}
,

{
  id: 'ch12b', phase: 1, phaseName: 'La pièce', title: "L'homme de la maison",
  nodes: [
    ['bg', 'room'],
    ['A', "*Trois ans. La chambre a changé trois fois de lumière, deux fois de couverture, une fois de serrure. Naia, elle, n'a pas changé : elle compte.*"],
    ['A', "*Ce soir-là, la grille s'ouvre sur une voix qui n'est pas la bonne.*"],
    ['W', 'Une voix', "— ...C'est là? C'est dans cette pièce que tu l'as mise?"],
    ['A', "*L'intercom a été enclenché par erreur. Le filtre mange les mots, pas la hiérarchie.*"],
    ['W', 'Woo-jin', "— Coupe ça."],
    ['W', 'Une voix', "— Tu me donnes un ordre, dans ma maison?"],
    ['A', "*Un bruit sec. Une main posée sur un bureau, ou le pommeau d'une canne.*"],
    ['W', 'Une voix', "— Descends. Et laisse la porte ouverte. Je veux voir ce que tu as construit."],
    ['W', 'Woo-jin', "— Non."],
    ['W', 'Une voix', "— Alors je fais monter Han avec la clé. Tu choisiras entre ta dignité et ta serrure."],
    ['A', "*La porte s'ouvre quarante secondes plus tard. Deux hommes entrent. Naia reste assise sur le lit, les mains à plat sur le drap, parce que se lever serait déjà une supplique.*"],
    ['spr', 'father'],
    ['W', 'Lee Jae-hyun', "— Une chambre d'hôtes. Presque propre."],
    ['N', 'Naia', "— Vous êtes qui, vous?"],
    ['W', 'Lee Jae-hyun', "— Le propriétaire des murs. Le père. Le reste, tu le devineras."],
    ['A', "*Il ne la touche pas. Il tourne autour d'elle comme un expert autour d'un appartement qu'il va vendre.*"],
    ['W', 'Lee Jae-hyun', "— Trois ans. Tu l'as pas tuée. Tu l'as gardée. C'est un choix d'enfant."],
    ['W', 'Woo-jin', "— C'est mon choix."],
    ['W', 'Lee Jae-hyun', "— C'est une dépense. Le gaz, les médicaments, Han, la femme du troisième qui pose pas de questions. Ton conseil verra ça comment, dans dix ans?"],
    ['A', "*Woo-jin ne répond pas. Le père sort son téléphone, prend une photo du mur blanc, et la range comme on range un ticket.*"],
    ['W', 'Lee Jae-hyun', "— Une année. Tu la sors vivante, ou tu la sors pas du tout. Après, je reprends la clé."],
    ['choice', [
      { t: "Demander : « Vous saviez depuis quand? »", flag: { lucidite: 2 } },
      { t: 'Ne rien dire. Regarder le fils choisir son camp.', flag: { calcul: 2 } },
      { t: "Dire au père : « Votre fils est plus humain que vous. »", flag: { haine: 1, lien: 2 } }
    ]],
    ['A', "*Les deux hommes sortent. La serrure se referme deux fois : la première pour elle, la seconde pour lui.*"],
    ['pov', 'Lee Woo-jin'],
    ['bg', 'father_office'],
    ['A', "*Le bureau du père sent le cigare éteint et le papier neuf. Woo-jin a dix-sept ans chaque fois qu'il pousse cette porte.*"],
    ['W', 'Lee Jae-hyun', "— Tu sais pourquoi je te laisse faire? Parce qu'un homme avec une pièce fermée est un homme qu'on tient. J'ai besoin de te tenir."],
    ['W', 'Woo-jin', "— T'as jamais eu besoin de ça."],
    ['W', 'Lee Jae-hyun', "— J'ai eu besoin de tout. Un jour tu prendras la maison, et ce jour-là tu auras une femme dans une cave et un dossier dans un tiroir. Et tu feras exactement ce que je fais."],
    ['A', "*Woo-jin regarde la ville. Quatre-vingt mille fenêtres allumées et une seule éteinte : la sienne, celle qu'il a payée pour ne pas dormir.*"],
    ['W', 'Woo-jin', "— Je suis pas toi."],
    ['W', 'Lee Jae-hyun', "— Pas encore."],
    ['pov', null],
    ['flag', 'pere', 2]
  ]
},

{
  id: 'ch12c', phase: 1, phaseName: 'La pièce', title: 'La fiancée',
  nodes: [
    ['bg', 'corridor'],
    ['A', "*L'alliance n'a jamais été une demande. La famille de Seo-ah possède trois terminaux portuaires; Lee Jae-hyun possède la société qui les relie. Le mariage est un contrat de logistique avec de la vaisselle.*"],
    ['A', "*Elle vient visiter la maison une fois, en avril, un carnet à la main.*"],
    ['spr', 'seoah'],
    ['W', 'Seo-ah', "— Vous chauffez ce couloir pour rien. Il y a une pièce derrière."],
    ['A', "*Derrière elle, Ji-eun serre son torchon et ne dit rien.*"],
    ['A', "*Seo-ah écrit une ligne dans son carnet. Elle a vingt-quatre ans et l'écriture d'une femme qui a déjà renvoyé deux domestiques.*"],
    ['A', "*Elle ouvre la porte du placard, puis celle d'à côté. Le couloir a une odeur que les maisons neuves n'ont pas : celle d'un homme qui descend la nuit.*"],
    ['W', 'Seo-ah', "— Vous direz à M. Lee que je ne suis pas jalouse. Je suis organisée."],
    ['A', "*Elle pose la main sur la grille. Le métal est froid. Elle ne retire pas ses doigts.*"],
    ['W', 'Seo-ah', "— Il y a quelqu'un là-dedans?"],
    ['A', "*Naia pourrait se taire. Elle a trois ans d'habitude.*"],
    ['N', 'Naia', "— Oui."],
    ['A', "*Un silence. Puis la voix de Seo-ah, très calme, presque douce.*"],
    ['W', 'Seo-ah', "— ...Bien. Alors il faudra deux verrous, pas un."],
    ['A', "*C'est tout. Elle repart en talons, sans un tremblement, et laisse Naia avec une phrase qui va lui tenir compagnie quatre nuits.*"],
    ['choice', [
      { t: "Dire : « Aidez-moi. »", flag: { haine: 1, lien: 1 } },
      { t: 'Te taire. Cette femme est plus dangereuse que lui.', flag: { calcul: 2 } },
      { t: 'Mémoriser sa voix et son parfum. Un jour, tu sauras quoi en faire.', flag: { lucidite: 2 } }
    ]],
    ['pov', 'Lee Woo-jin'],
    ['bg', 'dining'],
    ['A', "*Au dîner, Seo-ah coupe sa viande en huit parts égales et parle des taxes portuaires. Le père sourit pour la première fois depuis six semaines.*"],
    ['W', 'Seo-ah', "— Votre couloir du deuxième a une serrure que je ne connais pas. C'est très bien. Les maris sans pièce fermée finissent par compter leurs verres."],
    ['W', 'Woo-jin', "— Vous avez peur de quoi?"],
    ['W', 'Seo-ah', "— De rien. Je préfère savoir combien de personnes respirent sous mon toit."],
    ['A', "*Woo-jin pense à la femme derrière la grille et comprend qu'il vient d'épouser quelqu'un de plus froid que lui. Il ne sait pas encore si ça le soulage ou si ça le punit.*"],
    ['pov', null],
    ['flag', 'fiancee', 2]
  ]
}

);
/*END_PHASE1*/
