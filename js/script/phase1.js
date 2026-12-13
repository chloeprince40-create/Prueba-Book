/* PHASE 1 — LA PIÈCE (années 1 à 4, jour par jour) */
(window.CHAPTERS = window.CHAPTERS || []).push(

{
  id: 'ch01', phase: 1, phaseName: 'La pièce', title: 'Jour 1 — Chambre sans fenêtre',
  nodes: [
    ['bg', 'room'], ['gas'],
    ['A', "*Le froid d'abord. Puis la lumière, blanche, sans ombre, tombée d'un seul point au plafond.*"],
    ['A', "*Pas de fenêtre. Un lit, une table, une porte d'acier sans poignée de ce côté-ci. Le sol est lisse et tiède sous la paume.*"],
    ['N', 'Naia', "— ...Hola. Hola?"],
    ['A', "*Sa voix tombe à plat contre les murs. Elle compte jusqu'à cent. Rien.*"],
    ['A', "*Elle se lève. Le corps répond. Neuf pas sur cinq. Une trappe à hauteur de genou. Une grille carrée en haut du mur, grillagée deux fois.*"],
    ['A', "*Elle essaie la porte avec l'épaule, puis avec le pied, puis avec le dos, jusqu'à ce que le blanc lui donne mal aux yeux.*"],
    ['W', 'La voix', "— Tu es réveillée plus vite que prévu. C'est bien. Ça m'évite une deuxième dose."],
    ['A', "*La voix vient de la grille. Elle est passée dans un filtre : on n'entend ni l'âge, ni l'heure, ni l'alcool.*"],
    ['N', 'Naia', "— Qui c'est? Qu'est-ce que... où je suis?"],
    ['W', 'La voix', "— Ta chambre. Tu vas y rester un moment. Je te donne le protocole une fois. Après, je m'en tiens à ça."],
    ['A', "*Un silence. De l'eau coule quelque part, derrière le mur.*"],
    ['W', 'La voix', "— Trois repas. Une heure de lumière en moins chaque semaine. Pas de couteau, pas de lacet, pas de verre. Tu ne cries pas : j'entends mal les cris."],
    ['N', 'Naia', "— Vous êtes fou. Vous vous rendez compte de ce que vous faites?"],
    ['W', 'La voix', "— Oui. Parfaitement compte."],
    ['A', "*Un déclic. La grille se coupe. La lumière baisse d'un cran, comme une phrase qu'on termine.*"],
    ['choice', [
      { t: "Frapper la porte jusqu'à ce que quelqu'un vienne.", flag: { haine: 1 } },
      { t: 'Chercher une caméra. Une seule, ça suffit.', flag: { lucidite: 1 } },
      { t: 'Te taire et compter les minutes.', flag: { calme: 1 } }
    ]],
    ['A', "*La caméra est dans l'angle, au-dessus de la grille. Son point rouge clignote comme une insomnie. Naia la regarde. Elle a l'impression que la caméra la regarde aussi, et qu'elle est déçue.*"],
    ['A', "*Elle s'assoit sur le lit. Le drap est propre, tendu, avec un pli au milieu. Quelqu'un a fait ce lit. Quelqu'un a plié ce drap.*"],
    ['A', "*Elle tire le drap. Elle le remet. Elle ne sait pas pourquoi elle le remet.*"],
    ['flag', 'chambre', 1]
  ]
},

{
  id: 'ch01b', phase: 1, phaseName: 'La pièce', title: 'Jour 2 — Le protocole',
  nodes: [
    ['bg', 'room'],
    ['A', "*La lumière s'allume à six heures. Naia le sait parce qu'elle a décidé de le savoir : elle note tout avec l'ongle sur le mur, à hauteur de hanche, là où la caméra ne descend pas.*"],
    ['A', "*Sept heures : le plateau. Riz froid, eau, une cuillère en bois. Le riz est collant, sans sel.*"],
    ['N', 'Naia', "— Il y a pas de fourchette."],
    ['W', 'La voix', "— Pas de couteau, pas de fourchette. Les dents, ça suffit."],
    ['N', 'Naia', "— Et si je m'étouffe?"],
    ['W', 'La voix', "— Alors je te regarderai m'étouffer."],
    ['A', "*Elle mange avec les doigts. Elle déteste la facilité avec laquelle elle mange. Elle se lèche le pouce et elle a honte.*"],
    ['N', 'Naia', "— Vous êtes où, là?"],
    ['W', 'La voix', "— En haut."],
    ['N', 'Naia', "— Vous voyez quoi?"],
    ['A', "*Un silence. Puis le bruit d'une chaise qu'on tourne.*"],
    ['W', 'La voix', "— Je vois une femme qui pose des questions au lieu de dormir."],
    ['N', 'Naia', "— Je dors pas."],
    ['W', 'La voix', "— Je sais. Ça fait vingt-deux heures que tu marches en rond."],
    ['A', "*Naia s'arrête au milieu de la pièce, une main sur le mur. Elle avait oublié qu'on pouvait la compter.*"],
    ['N', 'Naia', "— Vous comptez mes pas?"],
    ['W', 'La voix', "— Je compte tout. C'est mon métier."],
    ['N', 'Naia', "— C'est quoi, votre métier?"],
    ['W', 'La voix', "— Des chiffres. Des gens. La même chose, au fond."],
    ['choice', [
      { t: 'Lui demander son nom. Un prénom. Juste ça.', flag: { lien: 1, lucidite: 1 } },
      { t: 'Lui dire que tu retiendras tout. Chaque mot. Chaque heure.', flag: { preuve: 2 } },
      { t: 'Arrêter de parler. Le silence aussi est une arme.', flag: { calcul: 2 } }
    ]],
    ['A', "*La lumière s'éteint à vingt-deux heures. Naia reste assise dans le noir, les genoux contre la poitrine, et elle écoute la maison.*"],
    ['A', "*Un ascenseur. Une porte. Un pas qui passe, qui s'arrête, qui repart. Toujours la même hésitation devant sa porte.*"],
    ['flag', 'protocole', 1]
  ]
},

{
  id: 'ch01c', phase: 1, phaseName: 'La pièce', title: 'Jour 3 — Le calendrier',
  nodes: [
    ['bg', 'room'],
    ['A', "*Naia trouve le calendrier en faisant le lit. Une feuille punaisée derrière la tête de lit, des cases, des croix au crayon.*"],
    ['A', "*Huit cent quatre-vingt-douze cases. Quelqu'un a coché les jours avant elle.*"],
    ['N', 'Naia', "— Il y a quelqu'un d'autre?"],
    ['A', "*Le silence, derrière la grille, dure assez longtemps pour tenir lieu de réponse.*"],
    ['W', 'La voix', "— Range la feuille où elle était."],
    ['N', 'Naia', "— Vous comptez les jours de qui?"],
    ['W', 'La voix', "— De personne. Range-la."],
    ['A', "*Elle la range. Très soigneusement. Elle a déjà décidé qu'elle reviendrait la voir chaque matin.*"],
    ['N', 'Naia', "— Huit cent quatre-vingt-douze. Ça fait deux ans et demi."],
    ['W', 'La voix', "— Ça fait ce que je décide que ça fait."],
    ['N', 'Naia', "— Vous avez menti sur les jours?"],
    ['W', 'La voix', "— J'ai menti sur rien. J'ai rangé les jours dans un ordre qui me plaît."],
    ['A', "*Naia passe le doigt sur les croix. Certaines sont appuyées, d'autres légères. Quelqu'un a compté ici avec de la colère, puis avec de la fatigue, puis avec rien du tout.*"],
    ['choice', [
      { t: 'Ajouter ta propre croix. Aujourd\'hui. En bas de la feuille.', flag: { choix_vie: 2 } },
      { t: 'Arracher la feuille. Tu ne veux pas être le jour suivant de quelqu\'un.', flag: { haine: 2 } },
      { t: 'Compter les croix par mois, en silence, et retenir le total.', flag: { preuve: 2, lucidite: 1 } }
    ]],
    ['A', "*Elle ajoute une croix. Elle appuie fort. Le crayon laisse un trait profond dans le papier.*"],
    ['W', 'La voix', "— ...T'as ajouté un jour."],
    ['N', 'Naia', "— Oui."],
    ['W', 'La voix', "— C'est pas ton calendrier."],
    ['N', 'Naia', "— C'est ma vie."],
    ['A', "*Un long silence. Puis, très bas, presque avalé par le filtre :*"],
    ['W', 'La voix', "— Ouais."],
    ['flag', 'calendrier', 2]
  ]
},

{
  id: 'ch02', phase: 1, phaseName: 'La pièce', title: 'Jour 5 — La douche',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Il y a une douche derrière une cloison, dans l'angle. Pas de pommeau : un tuyau, un jet fixe, un minuteur de six minutes.*"],
    ['A', "*Naia pousse le rideau. L'eau est tiède. Le minuteur claque. Elle compte.*"],
    ['W', 'La voix', "— Six minutes. Après, ça coupe."],
    ['N', 'Naia', "— Vous regardez?"],
    ['W', 'La voix', "— La caméra est au-dessus de la grille. Elle voit la pièce. Pas la cloison."],
    ['N', 'Naia', "— Ça veut pas dire que vous regardez pas."],
    ['A', "*Un silence. L'eau coule. Naia reste sous le jet, la tête baissée, les cheveux devant les yeux, et elle attend la réponse qui ne vient pas.*"],
    ['W', 'La voix', "— Je regarde le minuteur."],
    ['N', 'Naia', "— Vous êtes un saint, alors."],
    ['A', "*Elle rit toute seule. Sans joie. Le rire résonne contre les murs carrelés et revient, un peu plus laid.*"],
    ['A', "*Elle se lave les cheveux avec le savon dur. Elle frotte ses bras jusqu'à ce que la peau tire. Elle ne se souvient pas de la dernière fois où on l'a touchée sans lui faire mal.*"],
    ['choice', [
      { t: 'Rester sous l\'eau jusqu\'à ce que ça coupe. Six minutes de rien.', flag: { calme: 2 } },
      { t: 'Sortir avant la fin. Ne lui donne pas la satisfaction de te voir attendre.', flag: { haine: 1, calcul: 1 } },
      { t: 'Lui demander une serviette propre. Une seule. Et un peigne.', flag: { lien: 2 } }
    ]],
    ['A', "*Elle sort avant la fin. Le minuteur n'a pas le temps de claquer. Elle se sèche avec le drap, parce qu'il n'y a pas de serviette.*"],
    ['A', "*Vingt minutes plus tard, la trappe livre une serviette, un peigne et un miroir de poche. Pas un grand miroir. Un miroir de poche, avec une charnière dure.*"],
    ['N', 'Naia', "— Pourquoi un miroir?"],
    ['W', 'La voix', "— Parce que tu vas pas passer quatre ans sans te voir."],
    ['A', "*Naia ouvre le miroir. Elle a vingt-deux ans. Elle a l'air d'en avoir trente. Elle referme le miroir d'un coup, et le claquement lui fait du bien.*"],
    ['flag', 'douche', 1]
  ]
},

{
  id: 'ch02b', phase: 1, phaseName: 'La pièce', title: 'Jour 6 — Le nom',
  nodes: [
    ['bg', 'room'],
    ['A', "*Elle a mal à la tête. Elle le dit. Le plateau arrive avec un verre d'eau et deux cachets.*"],
    ['N', 'Naia', "— Vous pourriez mettre quelque chose dans ces cachets."],
    ['W', 'La voix', "— Je pourrais."],
    ['N', 'Naia', "— Vous l'avez pas fait."],
    ['W', 'La voix', "— Non."],
    ['N', 'Naia', "— Pourquoi?"],
    ['A', "*Un silence, un briquet, l'odeur du tabac par la grille.*"],
    ['W', 'La voix', "— Parce que je veux que tu restes lucide. Si je te drogue, je parle tout seul."],
    ['N', 'Naia', "— Vous parlez tout seul?"],
    ['W', 'La voix', "— Tout le temps."],
    ['A', "*Naia avale les cachets. Elle pose le verre très doucement sur la tablette, pour qu'il ne fasse pas de bruit, et elle attend.*"],
    ['W', 'La voix', "— Un détail. Ton nom. Sur les papiers, il est faux. Ici, tu t'appelles comme tu voudras."],
    ['N', 'Naia', "— Naia. Je m'appelle Naia."],
    ['A', "*Le silence, de l'autre côté, dure une seconde de trop. Un fauteuil qui craque. Une main posée sur un bureau.*"],
    ['W', 'La voix', "— D'accord. Naia."],
    ['A', "*Il prononce son nom comme on range une arme : correctement, et pas encore.*"],
    ['N', 'Naia', "— Et vous?"],
    ['W', 'La voix', "— Moi, j'ai pas de nom ici."],
    ['N', 'Naia', "— Tout le monde a un nom."],
    ['W', 'La voix', "— Alors disons que je suis la voix. Ça ira."],
    ['choice', [
      { t: '« La voix. D\'accord. Je vous trouverai un autre nom. »', flag: { lien: 2 } },
      { t: 'Lui dire que la voix, ça se reconnaît. Un jour, tu la reconnaîtras.', flag: { haine: 1, preuve: 1 } },
      { t: 'L\'appeler « monsieur ». Le traiter comme un domestique.', flag: { calcul: 2 } }
    ]],
    ['A', "*Elle l'appelle monsieur toute la soirée. Il répond à chaque fois, sans ironie, comme un homme qui a déjà entendu pire.*"],
    ['flag', 'nom', 1]
  ]
},

{
  id: 'ch02c', phase: 1, phaseName: 'La pièce', title: 'Jour 4 — La caméra',
  nodes: [
    ['bg', 'room'],
    ['A', "*Naia passe la matinée à chercher un angle mort. Il n'y en a pas. La caméra tourne sur un axe, lentement, et revient toujours sur elle.*"],
    ['N', 'Naia', "— Vous me regardez manger."],
    ['W', 'La voix', "— Oui."],
    ['N', 'Naia', "— Vous me regardez dormir."],
    ['W', 'La voix', "— Oui."],
    ['N', 'Naia', "— Vous dormez, vous?"],
    ['A', "*Un silence. Puis le bruit d'une tasse posée.*"],
    ['W', 'La voix', "— Trois heures. Quatre, les mauvaises nuits."],
    ['N', 'Naia', "— Pourquoi si peu?"],
    ['W', 'La voix', "— Parce que quand je dors, je rêve que je suis toi."],
    ['A', "*Naia reste immobile, la cuillère en bois à mi-chemin de sa bouche. Elle repose la cuillère. Elle n'a plus faim.*"],
    ['N', 'Naia', "— C'est pas un rêve. C'est une blague."],
    ['W', 'La voix', "— Ouais. Une blague."],
    ['choice', [
      { t: 'Lui dire que ses blagues sont pires que ses menaces.', flag: { haine: 1, lucidite: 1 } },
      { t: 'Lui demander de quoi il rêve exactement.', flag: { lucidite: 2 } },
      { t: 'Fixer la caméra et ne plus cligner des yeux.', flag: { calcul: 2 } }
    ]],
    ['A', "*Elle fixe l'objectif. Dix secondes. Vingt. Le point rouge continue de clignoter.*"],
    ['W', 'La voix', "— Tu vas avoir mal aux yeux."],
    ['N', 'Naia', "— J'ai l'habitude."],
    ['A', "*La caméra s'arrête de tourner. Ce n'est pas une panne. Naia met trois jours à comprendre que quelqu'un a coupé le moteur pour ne plus l'entendre.*"],
    ['flag', 'camera', 1]
  ]
},

{
  id: 'ch03', phase: 1, phaseName: 'La pièce', title: 'Jour 8 — La porte ouverte',
  nodes: [
    ['bg', 'room'],
    ['A', "*La porte est entrouverte de trois centimètres. Une ligne de lumière de couloir sur le sol, plus jaune que la sienne, et l'odeur du bois ciré.*"],
    ['N', 'Naia', "— ...C'est une blague?"],
    ['A', "*Personne ne répond. Le point rouge de la caméra clignote.*"],
    ['A', "*Elle pousse la porte du plat de la main. Elle s'ouvre en silence. Le couloir est long, bas, tapissé de gris, avec des portes identiques et, au bout, une fenêtre.*"],
    ['A', "*Une vraie fenêtre. De la pluie dessus. Naia fait quatre pas, et ses jambes tremblent comme si elle apprenait à marcher.*"],
    ['W', 'M. Han', "— Je vous conseille de rentrer."],
    ['A', "*L'homme est debout au milieu du couloir. Costume sombre, mains croisées devant lui, visage large et calme.*"],
    ['N', 'Naia', "— Laissez-moi sortir."],
    ['W', 'M. Han', "— Je ne peux pas."],
    ['N', 'Naia', "— Vous êtes qui?"],
    ['W', 'M. Han', "— Quelqu'un qui conduit. Rentrez, s'il vous plaît. Il n'aime pas quand on touche à ses portes."],
    ['N', 'Naia', "— Il vous paie combien?"],
    ['W', 'M. Han', "— Assez pour que je ne réponde pas à cette question."],
    ['A', "*Naia regarde la fenêtre au bout du couloir. Douze pas. M. Han ne bouge pas. Il n'a même pas l'air inquiet.*"],
    ['choice', [
      { t: 'Courir vers la fenêtre. Casser le carreau. N\'importe quoi.', flag: { haine: 2, choix_vie: 1 } },
      { t: 'Rentrer. Tu as vu un couloir et une fenêtre : c\'est déjà plus que ce que tu avais.', flag: { calcul: 2, lucidite: 1 } },
      { t: 'Demander à M. Han son nom, et à qui appartient cette maison.', flag: { lucidite: 1, preuve: 1 } }
    ]],
    ['A', "*Elle court. M. Han la rattrape en trois enjambées, sans violence, en la prenant par le coude comme on retient un enfant au bord d'un quai.*"],
    ['A', "*Le carreau ne casse pas. Il est épais, doublé, et derrière lui il y a un jardin, un mur, et trois caméras.*"],
    ['W', 'M. Han', "— Vous avez vu. Maintenant, rentrez."],
    ['A', "*Il la ramène à la porte. Naia se retourne une dernière fois. M. Han a déjà repris sa place au milieu du couloir, mains croisées, et il regarde le sol.*"],
    ['W', 'La voix', "— Alors? Elle est belle, ma maison?"],
    ['N', 'Naia', "— Elle est vide."],
    ['W', 'La voix', "— Ouais. C'est ce que je me dis aussi."],
    ['flag', 'couloir', 1]
  ]
},

{
  id: 'ch03b', phase: 1, phaseName: 'La pièce', title: 'Jour 9 — La faim',
  nodes: [
    ['bg', 'room'],
    ['A', "*Le plateau n'arrive pas. À midi, rien. À trois heures, Naia frappe la porte deux fois.*"],
    ['N', 'Naia', "— Il y a quelqu'un?"],
    ['A', "*Rien. Elle boit le fond de sa bouteille. Elle s'assoit. Elle se relève. Elle recommence.*"],
    ['W', 'La voix', "— Tu as frappé deux fois."],
    ['N', 'Naia', "— J'ai faim."],
    ['W', 'La voix', "— Hier, tu as laissé la moitié du riz."],
    ['N', 'Naia', "— Parce qu'il était mauvais."],
    ['W', 'La voix', "— Aujourd'hui, il est meilleur."],
    ['A', "*La trappe claque. Le plateau est là, avec du riz chaud, du bouillon et une tranche de poisson.*"],
    ['N', 'Naia', "— Vous m'avez privée de repas parce que j'ai pas fini mon assiette?"],
    ['W', 'La voix', "— Je t'ai privée d'un repas pour te rappeler que c'est moi qui décide quand tu manges."],
    ['N', 'Naia', "— C'est petit."],
    ['W', 'La voix', "— C'est efficace."],
    ['A', "*Naia mange tout. Elle déteste la vitesse à laquelle elle mange. Elle déteste le bruit que fait sa gorge. Elle déteste le fait qu'elle finit par dire :*"],
    ['N', 'Naia', "— C'était bon."],
    ['W', 'La voix', "— Je sais."],
    ['choice', [
      { t: 'Lui demander de ne plus jamais toucher à tes repas. Même pour te punir.', flag: { haine: 2 } },
      { t: 'Le remercier. Ça te coûte, et tu le fais quand même.', flag: { lien: 1, calcul: 1 } },
      { t: 'Manger lentement, exprès, pour qu\'il attende.', flag: { calme: 2, haine: 1 } }
    ]],
    ['A', "*Elle mange lentement. Trois quarts d'heure. Le plateau reste, la lumière baisse, la nuit tombe, et il ne dit rien du tout.*"],
    ['flag', 'faim', 1]
  ]
},

{
  id: 'ch04', phase: 1, phaseName: 'La pièce', title: 'Jour 12 — Le miroir et la couverture',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Le miroir de poche ne suffit plus. Elle l'a cassé en le refermant trop fort, et elle a caché les morceaux sous le matelas.*"],
    ['A', "*Le lendemain, il y a un miroir mural. Petit, vissé, à hauteur de visage.*"],
    ['N', 'Naia', "— Vous l'avez mis vous-même?"],
    ['W', 'La voix', "— Oui."],
    ['N', 'Naia', "— Vous êtes entré pendant que je dormais."],
    ['W', 'La voix', "— Oui."],
    ['N', 'Naia', "— Ça vous arrive souvent?"],
    ['A', "*Un silence. Puis, très bas :*"],
    ['W', 'La voix', "— Plus que tu crois."],
    ['A', "*Naia se regarde. Elle a les joues creuses, les yeux cernés, les cheveux qui ont poussé de travers. Elle se regarde jusqu'à ce que le visage devienne un objet.*"],
    ['A', "*Le soir, il y a une couverture de laine sur le lit. Épaisse, grise, qui sent la laine neuve.*"],
    ['N', 'Naia', "— C'est pour quoi?"],
    ['W', 'La voix', "— Il fait froid."],
    ['N', 'Naia', "— C'est pas dans le protocole."],
    ['W', 'La voix', "— Le protocole, je l'écris."],
    ['choice', [
      { t: 'Demander pourquoi il change le protocole. La vraie raison.', flag: { lucidite: 2 } },
      { t: 'Enrouler la couverture autour de toi sans un mot. Le froid d\'abord.', flag: { calme: 2 } },
      { t: 'Refuser la couverture. Tu ne veux rien de lui.', flag: { haine: 2, choix_vie: 1 } }
    ]],
    ['A', "*Elle la refuse. Elle la laisse au pied du lit, pliée, et elle dort en grelottant, les bras croisés sur la poitrine.*"],
    ['A', "*À trois heures, elle se réveille. La couverture est remontée jusqu'à son menton.*"],
    ['A', "*Elle ne l'a pas remontée. Elle ouvre les yeux dans le noir, et elle écoute un homme respirer de l'autre côté de la porte.*"],
    ['flag', 'couverture', 2]
  ]
},

{
  id: 'ch04b', phase: 1, phaseName: 'La pièce', title: 'Jour 11 — Le peignoir',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Le peignoir est posé sur la chaise, plié, blanc, épais. Il n'y a pas de mot.*"],
    ['N', 'Naia', "— C'est pour quoi?"],
    ['W', 'Woo-jin', "— Pour après la douche."],
    ['N', 'Naia', "— J'ai un drap."],
    ['W', 'Woo-jin', "— T'as un peignoir maintenant."],
    ['A', "*Naia le prend. Le tissu est doux, presque chaud. Elle le porte contre son visage une seconde, et elle s'en veut.*"],
    ['A', "*Elle s'habille derrière la cloison. Le peignoir sent la lessive et quelque chose de plus cher, une eau de toilette qui n'est pas la sienne.*"],
    ['N', 'Naia', "— Il sent votre lessive."],
    ['W', 'Woo-jin', "— Toutes mes affaires sentent ma lessive."],
    ['N', 'Naia', "— Alors je sens comme vous."],
    ['A', "*Un silence. Puis, très bas :*"],
    ['W', 'Woo-jin', "— ...Ouais."],
    ['N', 'Naia', "— Ça vous plaît?"],
    ['W', 'Woo-jin', "— Ça me dérange."],
    ['N', 'Naia', "— C'est pas la même chose."],
    ['W', 'Woo-jin', "— Non."],
    ['choice', [
      { t: 'Le retirer et le laisser sur la chaise. Rien de lui sur ta peau.', flag: { haine: 2, choix_vie: 1 } },
      { t: 'Le garder. Tu crèves de froid, et le froid, c\'est lui.', flag: { calme: 2 } },
      { t: 'Lui demander de le reprendre et de te donner un drap. Tu préfères le froid.', flag: { lien: 1, lucidite: 2 } }
    ]],
    ['A', "*Elle le garde. Elle le garde trois nuits. Puis elle le lave elle-même dans l'évier, et elle le remet sur la chaise, plié." ],
    ['W', 'Woo-jin', "— Tu l'as lavé."],
    ['N', 'Naia', "— Il sentait trop vous."],
    ['A', "*Le lendemain, le peignoir est retourné dans le placard. Un autre est sur la chaise. Il ne sent rien du tout.*"],
    ['flag', 'peignoir', 1]
  ]
},

{
  id: 'ch05', phase: 1, phaseName: 'La pièce', title: 'Jour 15 — Deux verres',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Le rituel du whisky commence sans qu'aucun des deux ne le décide. Il entre avec une bouteille et deux verres. Il s'assoit sur la seule chaise. Il pose un verre sur la tablette.*"],
    ['W', 'Woo-jin', "— J'ai eu une journée de merde."],
    ['N', 'Naia', "— Vous voulez que je compatisse?"],
    ['W', 'Woo-jin', "— J'veux que tu boives. Ça me dérange pas que tu m'haïsses, mais j'veux pas boire seul."],
    ['A', "*Elle prend le verre. C'est un single malt qui coûte plus que son ancien loyer. Elle le boit cul sec, exprès, pour voir sa tête.*"],
    ['W', 'Woo-jin', "— ...T'es pas obligée de le finir comme une gourde."],
    ['N', 'Naia', "— Vous êtes pas obligé de me donner à boire."],
    ['A', "*Il rit. Un seul son, du nez, presque rien.*"],
    ['A', "*Le deuxième verre dure plus longtemps. Il parle de sa journée : un conseil d'administration, un homme qui a touché ses cheveux, un chiffre qui ne tombe pas juste.*"],
    ['N', 'Naia', "— Vous parlez comme si je connaissais vos gens."],
    ['W', 'Woo-jin', "— Tu connais personne. C'est reposant."],
    ['N', 'Naia', "— Pour qui?"],
    ['A', "*Il ne répond pas. Il fait tourner le whisky dans son verre. Le verre cogne deux fois contre la table, puis il s'arrête.*"],
    ['choice', [
      { t: 'Lui demander comment il s\'appelle. Vraiment.', flag: { lien: 2, lucidite: 1 } },
      { t: 'Boire avec lui. Cette nuit, tu n\'es pas une prisonnière. Tu es quelqu\'un qui boit.', flag: { lien: 1, calme: 1 } },
      { t: 'Vider ton verre et poser une question qu\'il ne pourra pas éviter.', flag: { haine: 1, preuve: 2 } }
    ]],
    ['A', "*Il se lève au troisième verre pour aller chercher de l'eau. Il s'arrête au milieu de la pièce, une main sur la poitrine, et il attend.*"],
    ['N', 'Naia', "— Vous avez mal?"],
    ['A', "*Il ne répond pas. Il sort un flacon orange de sa poche, en avale deux sans eau. Son visage reprend sa forme de marbre.*"],
    ['W', 'Woo-jin', "— Un cœur fatigué. Rien de grave."],
    ['N', 'Naia', "— Vous mentez mal."],
    ['W', 'Woo-jin', "— Je m'entraîne depuis dix ans."],
    ['flag', 'whisky', 2]
  ]
},

{
  id: 'ch06', phase: 1, phaseName: 'La pièce', title: 'Jour 18 — Le livre',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Les livres arrivent sans un mot. Trois, puis dix, puis une étagère qu'il visse lui-même au mur en s'écorchant le pouce.*"],
    ['N', 'Naia', "— Vous saignez."],
    ['W', 'Woo-jin', "— C'est rien."],
    ['N', 'Naia', "— Il y a du sang sur le mur."],
    ['A', "*Il regarde le mur. Il regarde son pouce. Il essuie le mur avec sa manche de costume, et il laisse une traînée plus longue que la tache.*"],
    ['N', 'Naia', "— Vous êtes pas doué pour ça."],
    ['W', 'Woo-jin', "— Pour quoi?"],
    ['N', 'Naia', "— Pour être normal."],
    ['A', "*Il ne répond pas. Il serre la vis. L'étagère tient.*"],
    ['A', "*Naia lit dans l'ordre où les livres arrivent. Des polars en coréen qu'elle déchiffre lentement. Un guide de Séoul. Un roman espagnol de poche, usé, avec un prénom écrit au crayon.*"],
    ['N', 'Naia', "— Il est à qui, ce livre?"],
    ['W', 'Woo-jin', "— À ma sœur."],
    ['N', 'Naia', "— Elle s'appelle comment?"],
    ['A', "*Il regarde la pièce autour de lui comme s'il la voyait pour la première fois.*"],
    ['W', 'Woo-jin', "— Yuna. Lee Yuna."],
    ['N', 'Naia', "— Elle est où?"],
    ['W', 'Woo-jin', "— Morte. Accident de voiture. Il y a sept ans."],
    ['N', 'Naia', "— Et vous me racontez ça pourquoi?"],
    ['W', 'Woo-jin', "— Parce que t'as lu son livre sans me demander la permission. J'aime pas qu'on touche à ses affaires. Mais j'aime bien que quelqu'un les lise."],
    ['choice', [
      { t: 'Lui demander comment elle est morte. Les détails, pas la version polie.', flag: { preuve: 2, lucidite: 1 } },
      { t: 'Parler de Yuna comme d\'une vivante. Continuer à la faire exister.', flag: { lien: 3 } },
      { t: 'Refermer le livre et le lui rendre. La gentillesse est une laisse.', flag: { calcul: 2, haine: 1 } }
    ]],
    ['A', "*Il répond par des phrases de côté : elle aimait le froid, elle lisait dans le bain, elle avait un rire qu'on entendait du jardin.*"],
    ['A', "*Le soir, Naia reprend le livre. Au matin, il y a une tasse de café devant la porte et un papier plié : « t'as bien dormi? »*"],
    ['flag', 'yuna_nom', 2]
  ]
},

{
  id: 'ch06b', phase: 1, phaseName: 'La pièce', title: 'Jour 21 — La photo',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Il laisse une photo sur la tablette. Une seule. Deux adolescents devant une piscine, un garçon qui ne sourit pas, une fille qui rit trop fort.*"],
    ['N', 'Naia', "— C'est vous?"],
    ['W', 'Woo-jin', "— Ouais."],
    ['N', 'Naia', "— Vous aviez l'air en colère."],
    ['W', 'Woo-jin', "— J'étais toujours en colère. Elle trouvait ça drôle."],
    ['N', 'Naia', "— C'est Yuna."],
    ['W', 'Woo-jin', "— Oui."],
    ['A', "*Naia retourne la photo. Au dos, une écriture d'adolescente : « on efface et on recommence ». *"],
    ['N', 'Naia', "— Qu'est-ce qu'elle voulait effacer?"],
    ['W', 'Woo-jin', "— La famille. Le nom. Moi, peut-être."],
    ['N', 'Naia', "— Pourquoi vous me montrez ça?"],
    ['A', "*Il met longtemps à répondre. Quand il parle, il regarde la photo, pas elle.*"],
    ['W', 'Woo-jin', "— Parce que dans cette maison, personne connaît son visage. Toi, maintenant, oui."],
    ['choice', [
      { t: 'Lui dire que tu ne le montreras à personne. Jamais.', flag: { lien: 2 } },
      { t: 'Lui demander où est la tombe. Tu veux la voir, un jour.', flag: { preuve: 2, lien: 1 } },
      { t: 'Lui rendre la photo. Ce n\'est pas un cadeau, c\'est une clé.', flag: { calcul: 2, lucidite: 1 } }
    ]],
    ['A', "*Elle glisse la photo dans le livre de Yuna, page trente, et elle referme le livre. Il ne dit rien. Il a vu.*"],
    ['flag', 'photo_yuna1', 2]
  ]
},

{
  id: 'ch07', phase: 1, phaseName: 'La pièce', title: 'Jour 25 — La robe',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*La robe arrive dans une housse, sur un cintre de bois. Velours bordeaux, manches longues, col haut.*"],
    ['W', 'Woo-jin', "— Mets-la."],
    ['N', 'Naia', "— Non."],
    ['W', 'Woo-jin', "— C'est une robe, pas une seringue."],
    ['N', 'Naia', "— C'est vous qui la donnez."],
    ['A', "*Il s'assoit sur le bord du lit. Il ne crie pas. Il n'a jamais crié. Il attend, ce qui est pire.*"],
    ['W', 'Woo-jin', "— J'ai un dîner jeudi. En haut. Des gens. Une table. J'ai pas envie d'y aller seul, et j'ai encore moins envie d'y aller avec quelqu'un qu'on m'a choisi."],
    ['N', 'Naia', "— Vous voulez que je dîne avec vous?"],
    ['W', 'Woo-jin', "— Ouais."],
    ['N', 'Naia', "— En haut?"],
    ['W', 'Woo-jin', "— Ouais."],
    ['A', "*Naia regarde la robe, puis la caméra, puis la porte d'acier. Elle pense aux neuf pas sur cinq, aux huit cent quatre-vingt-douze cases, à la fenêtre du couloir.*"],
    ['choice', [
      { t: 'Refuser. Ce n\'est pas une invitation, c\'est un collier.', flag: { haine: 2, lucidite: 1 } },
      { t: 'Accepter, mais mettre la robe seule, dans la salle de bain, porte fermée.', flag: { calcul: 2, lien: 1 } },
      { t: 'Lui demander de sortir pendant que tu te changes. Sa tête, à ce moment-là.', flag: { lien: 2, lucidite: 1 } }
    ]],
    ['A', "*Il sort. Il attend dans le couloir, dos à la porte. Naia s'habille devant la caméra en s'en fichant. La robe est à sa taille. Évidemment.*"],
    ['A', "*Quand elle ouvre, il ne dit rien. Il regarde, une seconde de trop, puis il ajuste sa manchette et il prend le couloir.*"],
    ['W', 'Woo-jin', "— Tu montes. Tu manges. Tu parles à personne."],
    ['N', 'Naia', "— Et si je dis la vérité?"],
    ['W', 'Woo-jin', "— Y'a douze personnes à table. Y'en a aucune qui te croira."],
    ['A', "*La fermeture éclair dans le dos est restée ouverte de trois centimètres. Il s'arrête, hésite, et il la remonte. Ses doigts sont froids. Il fait ça vite et mal.*"],
    ['N', 'Naia', "— Vous pourriez demander."],
    ['W', 'Woo-jin', "— ...Je peux?"],
    ['A', "*Elle ne répond pas. Il ne recommence pas.*"],
    ['flag', 'robe', 2]
  ]
},

{
  id: 'ch08', phase: 1, phaseName: 'La pièce', title: 'Jour 30 — Le dîner en haut',
  nodes: [
    ['bg', 'dining'],
    ['A', "*La salle à manger est au-dessus d'elle depuis huit mois. Il faut quatre minutes d'ascenseur, un couloir de marbre, et une porte.*"],
    ['A', "*La table est longue, les visages sont polis, et la conversation glisse sur les taux d'intérêt comme sur de l'huile.*"],
    ['W', 'Woo-jin', "— À ma droite. Tu souris. Tu manges. Tu bois de l'eau."],
    ['N', 'Naia', "— Pourquoi de l'eau?"],
    ['W', 'Woo-jin', "— Parce que le vin te rend bavarde, et ce soir je peux pas me permettre."],
    ['N', 'Naia', "— Vous avez peur de moi?"],
    ['W', 'Woo-jin', "— J'ai peur de ma table."],
    ['A', "*Une femme en tailleur gris lui tend la main sans la regarder. Naia la serre. La main est sèche, ferme, et se retire une seconde trop tôt.*"],
    ['A', "*Un homme âgé la regarde plus longtemps que les autres. Visage du fils en plus vieux et en plus sec. Ce n'est pas une ressemblance : c'est une répétition.*"],
    ['W', 'Lee Jae-hyun', "— Vous êtes nouvelle."],
    ['N', 'Naia', "— Je suis très nouvelle, monsieur."],
    ['W', 'Lee Jae-hyun', "— Et vous faites quoi, dans la vie?"],
    ['A', "*Naia pose son verre d'eau. Le verre fait un bruit très léger sur la nappe, et tout le monde l'entend.*"],
    ['N', 'Naia', "— Des tableaux. Des chiffres. Le genre de travail dont personne ne veut parler à table."],
    ['A', "*Le père sourit sans ouvrir la bouche. Puis il regarde son fils, et son fils regarde son assiette.*"],
    ['choice', [
      { t: 'Continuer. Parler chiffres. Les ennuyer exprès.', flag: { calcul: 2 } },
      { t: 'Te taire et laisser Woo-jin mentir pour toi.', flag: { lien: 2 } },
      { t: 'Demander au père ce qu\'il fait, lui, exactement.', flag: { haine: 2, preuve: 1 } }
    ]],
    ['A', "*Au dessert, le père pose sa cuillère et dit, à personne en particulier :*"],
    ['W', 'Lee Jae-hyun', "— Les maisons neuves ont toujours une pièce qu'on n'utilise pas. C'est ce qui les rend solides."],
    ['A', "*Personne ne rit. Naia comprend qu'elle vient d'entrer dans une guerre qu'elle n'a pas commencée.*"],
    ['flag', 'diner', 3]
  ]
},

{
  id: 'ch09', phase: 1, phaseName: 'La pièce', title: 'Jour 40 — Les pilules',
  nodes: [
    ['bg', 'room'],
    ['A', "*Il entre à quatre heures du matin. Il ne remonte pas la couverture. Il ne vérifie pas la température. Il s'assoit contre le mur et il respire mal.*"],
    ['N', 'Naia', "— ...Vous êtes là?"],
    ['W', 'Woo-jin', "— ...Ouais."],
    ['A', "*Elle se lève. Trois pas. Il est par terre, une main à plat sur le sol, l'autre sur sa poitrine. Le flacon orange est tombé. Il est vide.*"],
    ['A', "*La porte est ouverte derrière lui. Le couloir, la fenêtre, la rue.*"],
    ['choice', [
      { t: 'Sortir. Maintenant. Ne te retourne pas.', flag: { choix_vie: 2, haine: 1 } },
      { t: 'Lui prendre la tête, le mettre sur le côté, et appeler M. Han.', flag: { lien: 2, calme: 1 } },
      { t: 'Lui tenir la main jusqu\'à ce que ça passe. Sans rien dire.', flag: { lien: 3 } }
    ]],
    ['A', "*Elle sort dans le couloir. Ses mains tremblent. Elle court, pieds nus, jusqu'à l'interphone du hall.*"],
    ['W', 'M. Han', "— Oui."],
    ['N', 'Naia', "— Il est par terre. En bas. Il respire mal. Ses pilules sont finies."],
    ['A', "*Elle ne se souvient pas d'avoir décidé de revenir. Elle est déjà dans l'ascenseur avec M. Han quand elle le comprend.*"],
    ['A', "*Une ambulance à trois heures du matin, deux hommes en bleu, un brancard dans un couloir de marbre.*"],
    ['W', 'Lee Jae-hyun', "— Vous êtes de la maison?"],
    ['N', 'Naia', "— Non."],
    ['W', 'Lee Jae-hyun', "— Alors ne dites rien à personne."],
    ['A', "*Woo-jin revient le lendemain. Il pose un flacon neuf sur la tablette et un livre à côté.*"],
    ['W', 'Woo-jin', "— Tu m'as pas laissé crever."],
    ['N', 'Naia', "— J'ai hésité."],
    ['W', 'Woo-jin', "— Combien de temps?"],
    ['N', 'Naia', "— Deux secondes."],
    ['W', 'Woo-jin', "— C'est deux secondes de plus que ce que j'aurais eu si t'avais pas été là."],
    ['flag', 'pilules', 3]
  ]
},

{
  id: 'ch10', phase: 1, phaseName: 'La pièce', title: 'Jour 45 — Ji-eun',
  nodes: [
    ['bg', 'corridor'],
    ['A', "*Elle apparaît un mardi, avec un plateau et des talons qui claquent. Cheveux tirés, montre trop grosse.*"],
    ['W', 'Ji-eun', "— Vous êtes plus propre que ce qu'on m'avait dit."],
    ['N', 'Naia', "— Vous m'avez dit quoi, sur moi?"],
    ['W', 'Ji-eun', "— Rien. C'est mon travail."],
    ['A', "*Elle pose le plateau. Elle regarde la chambre, la robe pliée, la couverture, les livres.*"],
    ['W', 'Ji-eun', "— Les livres, c'est lui qui les donne?"],
    ['N', 'Naia', "— Pourquoi?"],
    ['W', 'Ji-eun', "— Parce que je suis son assistante depuis six ans et qu'il m'a jamais offert un livre."],
    ['A', "*Elle sourit en le disant, très légèrement, et ça ressemble à une porte qui s'ouvre sur un paysage qu'on déteste.*"],
    ['N', 'Naia', "— Vous savez ce qu'il fait ici?"],
    ['W', 'Ji-eun', "— Je sais ce que je vois. Il y a une pièce au sous-sol. Je ne descends pas au sous-sol."],
    ['N', 'Naia', "— Pourquoi?"],
    ['W', 'Ji-eun', "— Parce qu'à mon salaire, on ne me paie pas pour descendre."],
    ['choice', [
      { t: 'Lui demander de t\'aider. Une lettre, un numéro, un nom.', flag: { preuve: 2, calcul: 1 } },
      { t: 'Lui parler de Yuna. Voir la tête qu\'elle fera.', flag: { lucidite: 2 } },
      { t: 'Ne rien dire. La regarder repartir et retenir son nom.', flag: { calme: 2 } }
    ]],
    ['A', "*Elle repart en laissant son nom : Ji-eun. Et en laissant la porte ouverte trois secondes de trop.*"],
    ['A', "*Le lendemain, le plateau arrive avec deux parts de tarte. Pas une. Deux.*"],
    ['W', 'Woo-jin', "— Ji-eun a dit que t'avais maigri."],
    ['N', 'Naia', "— Ji-eun devrait pas me regarder."],
    ['W', 'Woo-jin', "— Elle te regarde. C'est comme ça qu'elle gagne."],
    ['flag', 'jieun', 1]
  ]
},

{
  id: 'ch11', phase: 1, phaseName: 'La pièce', title: 'Jour 52 — Le rapport',
  nodes: [
    ['bg', 'room'],
    ['A', "*Il lui donne le dossier par la trappe, un matin, sans explication. Deux cents pages, une chemise bleue, et son propre nom en bas de la page douze.*"],
    ['N', 'Naia', "— Vous avez gardé une copie."],
    ['W', 'Woo-jin', "— J'ai gardé l'original."],
    ['A', "*Elle lit. Elle se souvient du cabinet, des écrans, du café à trois heures, du jour où un associé lui a mis le dossier sur le bureau en disant « c'est du travail comptable, rien de plus ».*"],
    ['N', 'Naia', "— C'est pour ça. Vous m'avez prise parce que j'ai signé un papier."],
    ['W', 'Woo-jin', "— Non. Je t'ai prise parce que ce papier, c'est ce qui a servi à mettre ma sœur en terre."],
    ['N', 'Naia', "— Expliquez-moi."],
    ['W', 'Woo-jin', "— Le rapport a gelé ses comptes. Deux mois plus tard, elle avait un accident. Bien net. Ton cabinet a fourni la couverture, mon père a fourni la voiture."],
    ['N', 'Naia', "— Et vous, vous avez fait quoi? Rien?"],
    ['A', "*Un silence. Le silence le plus long de l'année.*"],
    ['W', 'Woo-jin', "— J'ai rien fait. J'ai signé d'autres papiers. Je me suis occupé des chiffres, comme tout le monde."],
    ['choice', [
      { t: '« Vous me punissez pour ce que vous n\'avez pas eu le courage de faire. »', flag: { lucidite: 3, haine: 1 } },
      { t: 'Lui demander où est le corps. Ce qui reste. Les papiers de l\'accident.', flag: { preuve: 2 } },
      { t: 'Ne rien dire. Fermer le dossier. Le poser entre vous comme une table.', flag: { calme: 2, calcul: 1 } }
    ]],
    ['A', "*Il ne répond rien. Il regarde la page douze, la signature, et il a l'air d'un homme qui lit son propre nom sur un acte de décès.*"],
    ['W', 'Woo-jin', "— C'est facile de tenir quelqu'un en cage. C'est plus dur de sortir de la sienne."],
    ['N', 'Naia', "— Vous y êtes, dans une cage. Vous me l'avez collée sur le dos."],
    ['A', "*Il rit, et le rire s'arrête sur une main posée à la poitrine.*"],
    ['flag', 'rapport', 2]
  ]
},

{
  id: 'ch11b', phase: 1, phaseName: 'La pièce', title: 'Jour 60 — La neige',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*La pièce n'a pas de fenêtre, mais elle a une aération qui siffle, et ce matin le sifflement est sec. Il gèle dehors. Naia le devine au froid du sol.*"],
    ['N', 'Naia', "— Il neige?"],
    ['W', 'Woo-jin', "— Ça fait deux jours."],
    ['N', 'Naia', "— Vous pouvez me décrire?"],
    ['A', "*Un long silence. Naia attend. Elle attend comme on attend une goutte au bord d'un robinet.*"],
    ['W', 'Woo-jin', "— Le ciel est bas. Les toits sont blancs. Les voitures passent lentement, à cause des gens qui ont oublié comment on conduit."],
    ['N', 'Naia', "— En Espagne, il neige jamais à Séville."],
    ['W', 'Woo-jin', "— Tu es née où?"],
    ['N', 'Naia', "— À Séville. Dans une rue qui sent le jasmin et les gaz d'échappement."],
    ['W', 'Woo-jin', "— Décris."],
    ['A', "*Naia enlève ses chaussettes et les chauffe entre ses mains. Elle décrit. La rue, le porche, la voisine qui criait par la fenêtre, le jasmin qui tombait sur les voitures.*"],
    ['W', 'Woo-jin', "— Ça a l'air mieux que ici."],
    ['N', 'Naia', "— C'est le même ciel."],
    ['W', 'Woo-jin', "— Ouais. Mais il tombe sur autre chose."],
    ['choice', [
      { t: 'Lui dire que vous êtes deux personnes dans la même pièce et que ça ne suffit pas.', flag: { lien: 2, lucidite: 1 } },
      { t: 'Lui demander de descendre. Juste pour voir la neige de la fenêtre du couloir.', flag: { lien: 3 } },
      { t: 'Ne plus rien décrire. Il n\'a pas le droit de voyager avec toi.', flag: { calcul: 2, haine: 1 } }
    ]],
    ['A', "*Il ne descend pas. Mais le soir, il y a sur la tablette un bol de neige, fondu à moitié, avec une feuille et un mot : « ça fond vite ».*"],
    ['N', 'Naia', "— Vous êtes monté sur le toit?"],
    ['W', 'Woo-jin', "— Le toit est à moi."],
    ['A', "*Elle met la feuille dans le livre de Yuna. Elle garde tout. Elle ne sait plus si c'est pour les preuves ou pour autre chose.*"],
    ['flag', 'neige', 2]
  ]
},

{
  id: 'ch12', phase: 1, phaseName: 'La pièce', title: 'Jour 70 — L\'année quatrième',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*La quatrième année commence dans le noir, à cause d'une coupure de courant. Six heures sans lumière blanche, sans heure, sans rien.*"],
    ['A', "*Naia ne compte plus les jours. Elle a arrêté de remplir la feuille au bout du troisième mois. Le temps ne se rattrape pas : il se traverse.*"],
    ['A', "*Elle a maigri. Elle a des cernes. Elle parle parfois à un endroit du mur où la peinture s'est fendue.*"],
    ['W', 'Woo-jin', "— Tu parles toute seule."],
    ['N', 'Naia', "— Il faut bien."],
    ['W', 'Woo-jin', "— Tu pourrais arrêter. C'est pas bon pour toi."],
    ['N', 'Naia', "— Qu'est-ce que vous en savez? Vous parlez à un mur depuis quatre ans."],
    ['A', "*Le plateau arrive. Sur le riz, cette fois, il y a un sachet de sauce pimentée. Ce n'est pas dans le protocole.*"],
    ['W', 'Woo-jin', "— Tu manges pas assez. T'as les mains qui tremblent."],
    ['N', 'Naia', "— Vous regardez mes mains?"],
    ['W', 'Woo-jin', "— Je regarde tout. Je t'ai dit."],
    ['N', 'Naia', "— Vous devriez arrêter. Ça vous rend bizarre."],
    ['A', "*Il rit. Elle ne l'a pas fait exprès, et le rire la surprend. Elle rit une seconde aussi, et puis elle s'arrête, honteuse.*"],
    ['choice', [
      { t: 'Lui demander de descendre et de manger avec toi. Une fois.', flag: { lien: 2 } },
      { t: 'Lui dire que tu refuses de mourir. Que tu tiendras plus longtemps que lui.', flag: { choix_vie: 3 } },
      { t: 'Lui rendre le sachet de sauce. Tu ne veux pas de ses cadeaux.', flag: { haine: 2 } }
    ]],
    ['A', "*Il descend. Il mange avec elle, par terre, dos au lit, dans un costume qui coûte le loyer de la pièce. Ils ne parlent pas. Le riz est chaud.*"],
    ['A', "*Quand il remonte, il laisse la boîte de sauce sur la tablette. Elle la met dans le tiroir, avec les piles de journaux et les cachets. Elle garde tout.*"],
    ['flag', 'refus_mourir', 3]
  ]
},

{
  id: 'ch13', phase: 1, phaseName: 'La pièce', title: 'Jour 90 — L\'homme de la maison',
  nodes: [
    ['bg', 'corridor'],
    ['A', "*Ce soir-là, la grille s'ouvre sur une voix qui n'est pas la bonne.*"],
    ['W', 'Une voix', "— ...C'est là? C'est dans cette pièce que tu l'as mise?"],
    ['A', "*L'intercom a été enclenché par erreur. Le filtre mange les mots, pas la hiérarchie.*"],
    ['W', 'Woo-jin', "— Coupe ça."],
    ['W', 'Une voix', "— Tu me donnes un ordre, dans ma maison?"],
    ['A', "*Un bruit sec. Une main posée sur un bureau, ou le pommeau d'une canne.*"],
    ['W', 'Une voix', "— Descends. Et laisse la porte ouverte. Je veux voir ce que tu as construit."],
    ['W', 'Woo-jin', "— Non."],
    ['W', 'Une voix', "— Alors je fais monter Han avec la clé. Tu choisiras entre ta dignité et ta serrure."],
    ['A', "*La porte s'ouvre quarante secondes plus tard. Deux hommes entrent. Naia reste assise sur le lit, les mains à plat sur le drap.*"],
    ['A', "*Le père est en manteau, sans cravate. Il fait le tour de la pièce comme un expert qui évalue une salle de vente : la couverture, les livres, la robe pliée.*"],
    ['W', 'Lee Jae-hyun', "— Quatre ans et tu lui as donné des livres. Une télé, la prochaine fois?"],
    ['W', 'Woo-jin', "— Elle sortira."],
    ['W', 'Lee Jae-hyun', "— Non. Ça, c'est une histoire pour toi. Mais tu la racontes bien."],
    ['A', "*Le père s'arrête devant Naia. Il la regarde comme on regarde un meuble qui a coûté cher et qui ne va avec rien.*"],
    ['W', 'Lee Jae-hyun', "— Vous avez signé notre dossier. Vous savez ce qu'il y a dedans?"],
    ['N', 'Naia', "— Non."],
    ['W', 'Lee Jae-hyun', "— Tant mieux. Vous avez signé sans lire. C'est ce qu'on demande à votre âge."],
    ['choice', [
      { t: 'Lui dire qu\'elle lira désormais tout. Tout, deux fois.', flag: { preuve: 2, lucidite: 1 } },
      { t: 'Demander au père s\'il a le nom de sa fille dans le dossier.', flag: { haine: 2, preuve: 1 } },
      { t: 'Ne rien dire et compter les secondes jusqu\'au départ.', flag: { calme: 2 } }
    ]],
    ['A', "*Le père repart. Dans le couloir, il s'arrête et dit, sans se retourner :*"],
    ['W', 'Lee Jae-hyun', "— Un jour, tu comprendras que je t'ai offert une sortie. Tu la prendras. Ça aussi, c'est dans le dossier."],
    ['A', "*La porte de l'ascenseur se ferme. Woo-jin reste dans la chambre, les poings fermés, et Naia voit pour la première fois un homme qui a peur de son père.*"],
    ['flag', 'pere', 2]
  ]
},

{
  id: 'ch14', phase: 1, phaseName: 'La pièce', title: 'Jour 120 — La fiancée',
  nodes: [
    ['bg', 'corridor'],
    ['A', "*L'alliance n'a jamais été une demande. La famille de Seo-ah possède trois terminaux portuaires ; Lee Jae-hyun possède la société qui les relie.*"],
    ['A', "*Elle vient visiter la maison une fois, en avril, un carnet à la main. Vingt-quatre ans, tailleur gris, une voix qui ne monte jamais.*"],
    ['spr', 'seoah'],
    ['W', 'Seo-ah', "— Vous chauffez ce couloir pour rien. Il y a une pièce derrière."],
    ['A', "*Derrière elle, Ji-eun serre son torchon et ne dit rien.*"],
    ['A', "*Seo-ah écrit une ligne dans son carnet. Elle a l'écriture d'une femme qui a déjà renvoyé deux domestiques.*"],
    ['W', 'Seo-ah', "— Vous direz à M. Lee que je ne suis pas jalouse. Je suis organisée."],
    ['A', "*Elle s'arrête devant la porte d'acier. Elle pose la main sur le métal froid. Naia la voit à travers la caméra et retient sa respiration.*"],
    ['W', 'Seo-ah', "— Celle-là, elle n'est pas sur le plan."],
    ['W', 'Ji-eun', "— C'est une cave."],
    ['A', "*Seo-ah regarde Ji-eun. Puis la caméra. Puis elle note quelque chose, et elle repart sans un mot de plus.*"],
    ['A', "*Naia apprend plus tard, par la voix, qu'aucune porte n'a été ouverte ce jour-là, et que le mariage a été repoussé d'un an.*"],
    ['choice', [
      { t: 'Espérer que Seo-ah revienne. Que quelqu\'un, en haut, sache compter.', flag: { preuve: 2 } },
      { t: 'Comprendre que la maison est un système, et que tu es une pièce du système.', flag: { lucidite: 2 } },
      { t: 'Ne rien espérer. Espérer coûte trop cher.', flag: { calme: 2 } }
    ]],
    ['W', 'Woo-jin', "— Elle a noté quelque chose sur toi. Je vais devoir mentir à mon père, et il est meilleur que moi."],
    ['N', 'Naia', "— Alors laissez-moi partir. Ça résoudra votre problème de mensonge."],
    ['W', 'Woo-jin', "— Ça résoudra rien du tout."],
    ['A', "*Il y a un bruit de verre posé trop fort. Puis le silence.*"],
    ['flag', 'seoah_vue', 2]
  ]
},

{
  id: 'ch15', phase: 1, phaseName: 'La pièce', title: 'Jour 150 — Ce qu\'il fait la nuit',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Elle fait semblant de dormir. C'est devenu son sport.*"],
    ['A', "*Il entre vers trois heures, il ne fait pas de bruit, il remonte la couverture, il vérifie la température de la pièce, et il reste.*"],
    ['A', "*Certaines nuits, il parle. Des phrases sans début : « t'as raison, c'est une maison de fou » ; « mon père disait que le marbre, ça se lave ».*"],
    ['W', 'Woo-jin', "— ...Elle aimait le froid. Elle disait que ça empêche de mentir."],
    ['A', "*Naia ne bouge pas. Elle garde les yeux fermés et elle apprend un homme comme on apprend une langue.*"],
    ['A', "*Une fois, il s'assoit au bord du lit. Il sent le whisky et le savon cher. Il ne la touche pas.*"],
    ['W', 'Woo-jin', "— J'sais pas comment on sort de là. Ni toi ni moi."],
    ['A', "*Il reste vingt minutes. Puis il se lève. Sa main frôle le drap, à hauteur de son épaule, et s'arrête à deux centimètres.*"],
    ['N', 'Naia', "— ...Vous pouvez."],
    ['A', "*Le silence tombe comme un verre.*"],
    ['W', 'Woo-jin', "— Tu dors pas."],
    ['N', 'Naia', "— Non."],
    ['W', 'Woo-jin', "— Depuis quand?"],
    ['N', 'Naia', "— Depuis le début."],
    ['A', "*Il ne la touche pas. Il se lève, il marche jusqu'à la porte, et il s'arrête, la main sur le cadre.*"],
    ['W', 'Woo-jin', "— Alors j'ai parlé tout seul pendant quatre ans."],
    ['N', 'Naia', "— Non. J'écoutais."],
    ['choice', [
      { t: 'Lui dire de revenir. Ce soir. T\'asseoir à côté de lui.', flag: { lien: 3 } },
      { t: 'Lui dire que ce qu\'il a dit sur sa sœur, tu le garderas. Toujours.', flag: { preuve: 2, lien: 1 } },
      { t: 'Ne rien ajouter. Le laisser sortir avec ça.', flag: { calcul: 2 } }
    ]],
    ['A', "*Il revient. Il s'assoit par terre, dos au lit, et il parle jusqu'à cinq heures. Naia ne voit que son dos et sa nuque. C'est la première fois qu'elle voit un homme fatigué, et pas un geôlier.*"],
    ['flag', 'nuit_parole', 2]
  ]
},

{
  id: 'ch16', phase: 1, phaseName: 'La pièce', title: 'Jour 180 — La robe du soir',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Il y a un second dîner, puis un troisième. À chaque fois, une robe. À chaque fois, il la remonte dans le dos, vite et mal, et à chaque fois elle ne dit rien.*"],
    ['A', "*Ce soir, la robe est noire, plus simple, avec des manches qui couvrent les poignets.*"],
    ['W', 'Woo-jin', "— Mets celle-là."],
    ['N', 'Naia', "— Pourquoi celle-là?"],
    ['W', 'Woo-jin', "— Parce qu'elle te couvre."],
    ['N', 'Naia', "— Vous voulez me cacher?"],
    ['W', 'Woo-jin', "— Je veux qu'on arrête de te regarder."],
    ['A', "*Naia s'arrête, la robe contre elle. C'est la première fois qu'il dit une chose qui pourrait passer pour de la jalousie, et c'est plus dérangeant que la haine.*"],
    ['N', 'Naia', "— Vous êtes jaloux d'une table?"],
    ['W', 'Woo-jin', "— Je suis jaloux de tout ce qui te voit et qui a le droit de rester."],
    ['choice', [
      { t: 'Lui dire que c\'est malade. Le dire clairement.', flag: { haine: 2, lucidite: 1 } },
      { t: 'Ne rien dire et le laisser remonter la fermeture éclair.', flag: { lien: 2, calcul: 1 } },
      { t: 'Lui demander de la laisser s\'habiller seule. Une fois.', flag: { lien: 1, choix_vie: 2 } }
    ]],
    ['A', "*Il remonte la fermeture. Cette fois, ses doigts ne tremblent pas. Il s'attarde une seconde en haut, à la naissance du cou, et il retire sa main comme si le tissu était chaud.*"],
    ['W', 'Woo-jin', "— ...Pardon."],
    ['N', 'Naia', "— De quoi?"],
    ['W', 'Woo-jin', "— De tout. Et de ça aussi."],
    ['A', "*Naia ne répond pas. Elle ajuste le col devant le miroir mural, et elle voit, derrière elle, un homme qui n'ose pas la regarder dans le reflet.*"],
    ['flag', 'robe2', 2]
  ]
}

);
