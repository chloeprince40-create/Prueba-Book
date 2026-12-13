/* PHASE 1 — LA PIÈCE (années 1 à 4) */
(window.CHAPTERS = window.CHAPTERS || []).push(

{
  id: 'ch01', phase: 1, phaseName: 'La pièce', title: 'Chambre sans fenêtre',
  nodes: [
    ['bg', 'room'], ['gas'],
    ['A', "*Le froid d'abord. Puis la lumière, blanche, sans ombre, tombée d'un seul point au plafond.*"],
    ['A', "*Pas de fenêtre. Pas d'angle. Un lit, une table, une porte d'acier sans poignée de ce côté-ci. Le sol est lisse et tiède sous la paume, comme une bête qui vient de respirer.*"],
    ['A', "*Naia est allongée sur le dos, les mains ouvertes. Ses chaussures ont disparu. Ses cheveux sentent le désinfectant.*"],
    ['N', 'Naia', "— ...Hola. Hola?"],
    ['A', "*Sa voix tombe à plat contre les murs. Personne ne répond. Elle compte les secondes jusqu'à vingt, puis jusqu'à cent, puis elle comprend qu'elle n'a aucun moyen de savoir si cent secondes font un vrai temps.*"],
    ['A', "*Elle se lève. Le corps répond, donc elle n'est pas blessée. Elle fait le tour de la pièce : neuf pas sur cinq. Une trappe à hauteur de genou dans la porte. Une grille carrée en haut du mur, grillagée deux fois.*"],
    ['A', "*Elle essaie la porte. Elle ne bouge pas d'un millimètre. Elle essaie encore, avec l'épaule, avec le pied, avec le dos, jusqu'à ce que le blanc du mur lui donne mal aux yeux.*"],
    ['W', 'La voix', "— Tu es réveillée plus vite que prévu. C'est bien. Ça m'évite une deuxième dose."],
    ['A', "*La voix vient de la grille. Elle est passée dans un filtre : on n'entend ni l'âge, ni l'heure, ni l'alcool.*"],
    ['N', 'Naia', "— Qui c'est? Qu'est-ce que... où je suis?"],
    ['W', 'La voix', "— Ta chambre. Tu vas y rester un moment. Je te donne le protocole une fois. Après, je m'en tiens à ça."],
    ['A', "*Un silence. De l'eau coule quelque part, derrière le mur.*"],
    ['W', 'La voix', "— Trois repas. Une heure de lumière en moins chaque semaine. Pas de couteau, pas de lacet, pas de verre. Tu ne cries pas : j'entends mal les cris."],
    ['N', 'Naia', "— Vous êtes fou. Vous vous rendez compte de ce que vous faites?"],
    ['W', 'La voix', "— Oui. Parfaitement compte."],
    ['A', "*Un déclic. La grille se coupe. La lumière baisse d'un seul cran, comme une phrase qu'on termine.*"],
    ['A', "*Naia reste debout au milieu de la pièce, les bras le long du corps. Elle a vingt-deux ans. Elle est analyste de données dans un cabinet de conseil à Séoul depuis huit mois. Elle a un appartement, un cactus, une mère qui l'appelle le dimanche. Rien de tout ça n'explique une porte d'acier.*"],
    ['choice', [
      { t: "Frapper la porte jusqu'à ce que quelqu'un vienne.", flag: { haine: 1 } },
      { t: 'Chercher une caméra. Une seule, ça suffit.', flag: { lucidite: 1 } },
      { t: 'Te taire et compter les minutes.', flag: { calme: 1 } }
    ]],
    ['A', "*Le premier jour, Naia apprend trois choses. La porte ne bouge pas. La caméra est dans l'angle, au-dessus de la grille, et son point rouge clignote comme une insomnie. Et elle a soif.*"],
    ['A', "*Le deuxième jour, une trappe au bas de la porte livre un plateau : riz froid, eau, une cuillère en bois. Le riz est collant, sans sel. Elle le mange avec les doigts, puis elle s'en veut de l'avoir trouvé bon.*"],
    ['N', 'Naia', "— ...Merci."],
    ['W', 'La voix', "— Ne me remercie pas. Ça fait partie du protocole."],
    ['A', "*Elle mange. Elle déteste la facilité avec laquelle elle mange.*"],
    ['W', 'La voix', "— Un détail. Ton nom. Sur les papiers, il est faux. Ici, tu t'appelles comme tu voudras."],
    ['N', 'Naia', "— Naia. Je m'appelle Naia."],
    ['A', "*Le silence, de l'autre côté, dure une seconde de trop. Un fauteuil qui craque. Une main posée sur un bureau.*"],
    ['W', 'La voix', "— D'accord. Naia."],
    ['A', "*Il prononce son nom comme on range une arme : correctement, et pas encore.*"],
    ['A', "*Le troisième jour, elle trouve le calendrier. Une feuille punaisée derrière la tête de lit, des cases, des croix au crayon. Quelqu'un a coché les jours avant elle.*"],
    ['A', "*Huit cent quatre-vingt-douze cases. Naia reste assise par terre, la feuille sur les genoux, une heure entière.*"],
    ['N', 'Naia', "— Il y a quelqu'un d'autre?"],
    ['A', "*Le silence, derrière la grille, dure assez longtemps pour tenir lieu de réponse.*"],
    ['A', "*Le soir, elle compte les croix par mois. Vingt-huit, trente, trente et un. Un vrai calendrier, tenu par une main propre. Les six derniers jours sont vides. Ce sont les siens.*"],
    ['W', 'La voix', "— Range la feuille où elle était."],
    ['N', 'Naia', "— Vous comptez les jours de qui?"],
    ['W', 'La voix', "— De personne. Range-la."],
    ['A', "*Elle la range. Elle la range très soigneusement. Elle a déjà décidé qu'elle reviendrait la voir chaque matin, et que ce serait sa première victoire.*"],
    ['flag', 'chambre', 1]
  ]
},

{
  id: 'ch02', phase: 1, phaseName: 'La pièce', title: 'Six heures',
  nodes: [
    ['bg', 'room'],
    ['A', "*La lumière s'allume à six heures et s'éteint à vingt-deux. Naia le sait parce qu'elle a décidé de le savoir : elle note tout sur le mur avec l'ongle, à hauteur de hanche, là où la caméra ne descend pas.*"],
    ['A', "*Elle note l'heure du plateau, la durée du silence, le nombre de pas de l'homme qui passe dans le couloir. Deux fois par jour. Toujours la même cadence, toujours la même hésitation devant sa porte.*"],
    ['A', "*La deuxième semaine, le filtre de la grille grésille à trois heures du matin.*"],
    ['W', 'La voix', "— Tu dors?"],
    ['A', "*Elle ne répond pas. Elle a appris que le silence fait parler les hommes plus que les questions.*"],
    ['W', 'La voix', "— Ça fait vingt-deux jours. Tu as pas demandé à sortir depuis six."],
    ['N', 'Naia', "— Vous diriez non."],
    ['W', 'La voix', "— Oui."],
    ['N', 'Naia', "— Alors je demande autre chose. Pourquoi moi?"],
    ['A', "*Un long silence. Puis le bruit d'un briquet, et l'odeur du tabac arrive par la grille, faible, presque polie.*"],
    ['W', 'La voix', "— T'as écrit un rapport. Page douze. Sur les comptes d'une fondation. Tu savais même pas ce que tu signais."],
    ['N', 'Naia', "— Un rapport? C'était un travail. J'ai fait des tableaux croisés, j'ai vérifié des soldes, j'ai..."],
    ['A', "*Elle s'arrête. Elle se souvient des nuits blanches, du dossier de deux mille pages, de la signature en bas, de la prime qui lui avait permis de changer de quartier.*"],
    ['N', 'Naia', "— C'était juste un rapport."],
    ['W', 'La voix', "— Ouais. C'est ce qu'on dit tous."],
    ['choice', [
      { t: 'Lui demander le nom de la fondation. Tout de suite, à voix haute.', flag: { lucidite: 2, preuve: 1 } },
      { t: 'Le laisser parler. Ne pas l\'interrompre.', flag: { calme: 2 } },
      { t: 'Lui dire que tu ne te souviens de rien. Même si c\'est faux.', flag: { calcul: 2 } }
    ]],
    ['A', "*Le lendemain, la lumière ne s'allume qu'à sept heures. Une heure de moins. Le protocole, appliqué à la lettre, comme une promesse tenue par un homme qui n'en fait aucune.*"],
    ['A', "*Naia passe la matinée dans le noir à écouter son propre cœur. Elle trouve ça intéressant, puis elle trouve ça humiliant, puis elle ne trouve plus rien du tout.*"],
    ['A', "*Le troisième mois, elle a un rythme. Elle fait cent flexions, elle boit son eau en trois fois, elle parle à voix haute pour ne pas perdre sa langue. Elle récite les rues de Séville, les noms des stations de métro, les prix du marché.*"],
    ['A', "*Un soir, la voix arrive avant le plateau.*"],
    ['W', 'La voix', "— Tu parles toute seule."],
    ['N', 'Naia', "— Il faut bien."],
    ['W', 'La voix', "— Tu pourrais arrêter. C'est pas bon pour toi."],
    ['N', 'Naia', "— Qu'est-ce que vous en savez? Vous parlez à un mur depuis deux ans et demi."],
    ['A', "*Le plateau arrive. Sur le riz, cette fois, il y a un sachet de sauce pimentée. Ce n'est pas dans le protocole. Naia le mange lentement, et elle ne remercie pas.*"],
    ['flag', 'semaines', 1]
  ]
},

{
  id: 'ch03', phase: 1, phaseName: 'La pièce', title: 'Le faux calendrier',
  nodes: [
    ['bg', 'room'],
    ['A', "*Un matin, Naia compte les croix de la feuille et trouve un mois de trente et un jours où il n'y en a que vingt-neuf. Elle recompte. Elle vérifie trois fois. Elle a raison.*"],
    ['A', "*Le calendrier est faux. Pas entier : par morceaux. Quelqu'un a ajouté des jours, ou en a retiré, pour que le temps colle à une histoire plus courte qu'il ne l'est.*"],
    ['N', 'Naia', "— C'est vous qui l'avez fait."],
    ['A', "*Silence. Puis, très loin dans la maison, un moteur d'ascenseur.*"],
    ['W', 'La voix', "— Fait quoi?"],
    ['N', 'Naia', "— Le calendrier. Vous avez triché. Vous avez coupé des jours."],
    ['W', 'La voix', "— Et alors?"],
    ['N', 'Naia', "— Alors dites-moi combien de temps je suis là."],
    ['A', "*Le silence dure si longtemps qu'elle croit qu'il est parti. Puis la grille crache un souffle, et une voix plus basse que d'habitude, comme si le filtre avait cédé.*"],
    ['W', 'La voix', "— Trois ans et quatre mois. À peu près. J'ai arrêté de compter au bon endroit."],
    ['A', "*Naia s'assoit par terre. Trois ans. Elle en avait calculé deux. Deux ans de sa vie viennent de lui être rendus d'un coup, et ce n'est pas un cadeau.*"],
    ['choice', [
      { t: 'Hurler. Tout ce que tu as gardé depuis six mois, sors-le maintenant.', flag: { haine: 2 } },
      { t: 'Demander pourquoi il a menti. La vraie raison, pas la version propre.', flag: { lucidite: 2, calcul: 1 } },
      { t: 'Arracher la feuille et la déchirer en petits morceaux.', flag: { haine: 1, lucidite: 1 } }
    ]],
    ['A', "*Elle déchire la feuille en huit. Puis en trente-deux. Puis en confettis qu'elle laisse tomber autour d'elle comme une neige sale.*"],
    ['A', "*La grille ne dit rien. Le lendemain, il y a une feuille neuve derrière la tête de lit, sans une seule croix.*"],
    ['W', 'La voix', "— Tu la remplis toi-même. Comme ça, tu pourras plus dire que je triche."],
    ['N', 'Naia', "— Vous avez peur que je perde la tête?"],
    ['W', 'La voix', "— J'ai peur que tu la gardes."],
    ['A', "*C'est la première fois qu'il dit une chose qui sonne comme un aveu. Naia la note, dans sa tête, à la bonne date.*"],
    ['flag', 'calendrier', 2]
  ]
},

{
  id: 'ch04', phase: 1, phaseName: 'La pièce', title: 'La porte ouverte',
  nodes: [
    ['bg', 'room'],
    ['A', "*Le jour de ses vingt-trois ans — elle le décide, parce qu'aucune autre date ne tient debout — la porte est entrouverte de trois centimètres.*"],
    ['A', "*Pas déverrouillée. Entrouverte. Une ligne de lumière de couloir sur le sol, plus jaune que la sienne, et l'odeur du bois ciré.*"],
    ['N', 'Naia', "— ...C'est une blague?"],
    ['A', "*Personne ne répond. Le point rouge de la caméra clignote.*"],
    ['A', "*Elle pousse la porte du plat de la main. Elle s'ouvre en silence. Le couloir est long, bas, tapissé de gris, avec des portes identiques de chaque côté et, au bout, une fenêtre.*"],
    ['A', "*Une vraie fenêtre. De la pluie dessus. Naia fait quatre pas, et ses jambes tremblent comme si elle apprenait à marcher.*"],
    ['W', 'M. Han', "— Je vous conseille de rentrer."],
    ['A', "*L'homme est debout au milieu du couloir. Costume sombre, mains croisées devant lui, visage large et calme. Il n'a pas l'air méchant. Il a l'air d'un homme qui a déjà fait ça.*"],
    ['N', 'Naia', "— Laissez-moi sortir."],
    ['W', 'M. Han', "— Je ne peux pas."],
    ['N', 'Naia', "— Vous êtes qui?"],
    ['W', 'M. Han', "— Quelqu'un qui conduit. Rentrez, s'il vous plaît. Il n'aime pas quand on touche à ses portes."],
    ['A', "*Elle regarde la fenêtre au bout du couloir. Douze pas. M. Han ne bouge pas. Il n'a même pas l'air inquiet.*"],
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
    ['A', "*La porte se referme. Trois minutes plus tard, la lumière baisse d'un cran, et Naia comprend que la promenade était un test, et qu'elle a échoué aux deux épreuves à la fois.*"],
    ['flag', 'couloir', 1]
  ]
},

{
  id: 'ch05', phase: 1, phaseName: 'La pièce', title: 'La couverture',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Quatre ans. La chambre a changé trois fois de température, deux fois de literie, et une fois de couleur de lumière.*"],
    ['A', "*Le protocole, lui, n'a pas changé. Trois repas. Une heure de lumière en moins chaque semaine. Pas de couteau, pas de lacet, pas de verre.*"],
    ['A', "*Mais il y a des choses qui ne sont pas dans le protocole.*"],
    ['A', "*La couverture de laine, arrivée un soir d'octobre sans explication. Le deuxième oreiller. Les chaussettes épaisses. Le miel dans le thé.*"],
    ['A', "*Chaque amélioration arrive après une rétraction. Il retire le livre, puis il le rend avec trois autres. Il coupe la lumière plus tôt, puis il laisse la veilleuse.*"],
    ['N', 'Naia', "— Vous faites quoi, là? Vous vous entraînez?"],
    ['W', 'Woo-jin', "— À quoi?"],
    ['N', 'Naia', "— À être gentil."],
    ['A', "*Le silence a un goût de tabac froid.*"],
    ['W', 'Woo-jin', "— Ça s'appelle de l'espoir calibré. Tu donnes un peu, tu reprends, et l'autre apprend à attendre le peu."],
    ['N', 'Naia', "— C'est écrit dans un livre?"],
    ['W', 'Woo-jin', "— C'est écrit nulle part. C'est moi qui l'ai trouvé."],
    ['A', "*Il parle sans filtre depuis deux mois. Elle a fini par comprendre que le filtre de la grille tombe quand il est seul dans la maison, et qu'il est seul dans la maison presque toutes les nuits.*"],
    ['choice', [
      { t: 'Lui dire : « Vous êtes en train de me garder en vie. Ce n\'est plus une punition. »', flag: { lucidite: 2, lien: 1 } },
      { t: 'Ne rien dire et remonter la couverture. Le silence est une monnaie.', flag: { calcul: 1, calme: 2 } },
      { t: 'Demander une fenêtre. Une seule. Dix centimètres.', flag: { lien: 1, preuve: 1 } }
    ]],
    ['A', "*La nuit, elle fait semblant de dormir. C'est devenu son sport. Il entre vers trois heures, il ne fait pas de bruit, il remonte la couverture, il vérifie la température de la pièce, et il reste.*"],
    ['A', "*Certaines nuits, il parle. Des phrases sans début : « t'as raison, c'est une maison de fou » ; « mon père disait que le marbre, ça se lave » ; « elle aimait le froid, elle disait que ça empêche de mentir ».*"],
    ['A', "*Naia ne bouge pas. Elle garde les yeux fermés et elle apprend un homme comme on apprend une langue : par ce qu'il laisse échapper quand il croit que personne n'écoute.*"],
    ['A', "*Une fois, il s'assoit au bord du lit. Il sent le whisky et le savon cher. Il ne la touche pas. Il reste vingt minutes, puis il se lève et il dit, très bas :*"],
    ['W', 'Woo-jin', "— J'sais pas comment on sort de là. Ni toi ni moi."],
    ['A', "*La porte se referme. Naia ouvre les yeux. Le plafond est blanc, immobile, et son cœur va trop vite.*"],
    ['flag', 'espoir', 2]
  ]
},

{
  id: 'ch06', phase: 1, phaseName: 'La pièce', title: 'Deux verres',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Le rituel du whisky commence sans qu'aucun des deux ne le décide. Il entre avec une bouteille et deux verres. Il s'assoit sur la seule chaise. Il pose un verre sur la tablette, à côté d'elle, et il boit le sien.*"],
    ['W', 'Woo-jin', "— J'ai eu une journée de merde."],
    ['N', 'Naia', "— Vous voulez que je compatisse?"],
    ['W', 'Woo-jin', "— J'veux que tu boives. Ça me dérange pas que tu m'haïsses, mais j'veux pas boire seul."],
    ['A', "*Elle prend le verre. Le whisky est bon. Elle le sait maintenant : c'est un single malt qui coûte plus que son ancien loyer. Elle le boit cul sec, exprès, pour voir sa tête.*"],
    ['W', 'Woo-jin', "— ...T'es pas obligée de le finir comme une gourde."],
    ['N', 'Naia', "— Vous êtes pas obligé de me donner à boire."],
    ['A', "*Il rit. Un seul son, du nez, presque rien. Il y a cinq ans que Naia n'a pas entendu un rire dans une pièce où elle se trouve.*"],
    ['A', "*Le deuxième verre dure plus longtemps. La bouteille descend. Il parle de sa journée : un conseil d'administration, un homme qui a touché ses cheveux, un chiffre qui ne tombe pas juste.*"],
    ['A', "*Il ne parle jamais d'elle, jamais de la chambre, jamais de pourquoi. Il parle comme un homme qui n'a personne à qui parler d'autre.*"],
    ['choice', [
      { t: 'Lui demander comment il s\'appelle. Vraiment.', flag: { lien: 2, lucidite: 1 } },
      { t: 'Boire avec lui. Cette nuit, tu n\'es pas une prisonnière. Tu es quelqu\'un qui boit.', flag: { lien: 1, calme: 1 } },
      { t: 'Vider ton verre et poser une question qu\'il ne pourra pas éviter.', flag: { haine: 1, preuve: 2 } }
    ]],
    ['A', "*Il se lève au troisième verre pour aller chercher de l'eau. Il s'arrête au milieu de la pièce, une main sur la poitrine, et il attend.*"],
    ['N', 'Naia', "— Vous avez mal?"],
    ['A', "*Il ne répond pas. Il sort un flacon orange de sa poche, en avale deux sans eau, et la douleur passe. Son visage reprend sa forme de marbre.*"],
    ['W', 'Woo-jin', "— Un cœur fatigué. Rien de grave. Ça fait dix ans que ça dure."],
    ['N', 'Naia', "— Et vous êtes en train de mourir avec."],
    ['W', 'Woo-jin', "— Dans un ordre ou dans l'autre."],
    ['A', "*Naia ne sait pas encore à quel point c'est vrai. Elle ne sait pas encore qu'elle comptera ces pilules, un jour, et qu'elle aura sa vie dans la main.*"],
    ['flag', 'whisky', 2]
  ]
},

{
  id: 'ch07', phase: 1, phaseName: 'La pièce', title: 'Le livre',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Les livres arrivent sans un mot. Trois, puis dix, puis une étagère qu'il visse lui-même au mur en s'écorchant le pouce.*"],
    ['A', "*Naia les lit dans l'ordre où ils arrivent, comme une femme qui décide de faire de l'ordre avec ce qu'on lui donne. Des polars en coréen qu'elle déchiffre lentement. Un guide de Séoul. Un roman espagnol de poche, usé, avec un prénom féminin écrit au crayon sur la première page.*"],
    ['N', 'Naia', "— Il est à qui, ce livre?"],
    ['W', 'Woo-jin', "— À ma sœur."],
    ['A', "*Le silence. Naia ne repose pas le livre. Elle tourne la page, tranquillement, et elle attend qu'il continue.*"],
    ['W', 'Woo-jin', "— Elle est morte. Accident de voiture. Il y a sept ans."],
    ['N', 'Naia', "— Comment elle s'appelait?"],
    ['A', "*Il regarde la pièce autour de lui comme s'il la voyait pour la première fois : le lit, la table, la caméra, la porte d'acier.*"],
    ['W', 'Woo-jin', "— Yuna. Lee Yuna."],
    ['N', 'Naia', "— Et vous me racontez ça parce que...?"],
    ['W', 'Woo-jin', "— Parce que t'as lu son livre sans me demander la permission. J'aime pas qu'on touche à ses affaires. Mais j'aime bien que quelqu'un les lise."],
    ['A', "*Il est debout, les mains dans les poches, et il a l'air d'un homme de trente-cinq ans qui a oublié de vieillir.*"],
    ['choice', [
      { t: 'Lui demander comment elle est morte. Les détails, pas la version polie.', flag: { preuve: 2, lucidite: 1 } },
      { t: 'Parler de Yuna comme d\'une vivante. Continuer à la faire exister.', flag: { lien: 3 } },
      { t: 'Refermer le livre et le lui rendre. La gentillesse est une laisse.', flag: { calcul: 2, haine: 1 } }
    ]],
    ['A', "*Il ne répond pas aux questions. Il répond par des phrases de côté : elle aimait le froid, elle lisait dans le bain, elle avait un rire qu'on entendait du jardin.*"],
    ['A', "*Chaque phrase ajoute une pièce à un portrait que Naia commence, malgré elle, à trouver plus réel que le sien.*"],
    ['W', 'Woo-jin', "— Ce que j'ai construit, ici, c'est aussi pour elle. Ou à cause d'elle. Chais pas."],
    ['N', 'Naia', "— Vous confondez les deux depuis longtemps?"],
    ['W', 'Woo-jin', "— Depuis qu'elle est morte."],
    ['A', "*Le soir, elle reprend le livre et le lit jusqu'au matin. Au matin, il y a une tasse de café devant la porte et un mot sur un papier plié : « t'as bien dormi? ».*"],
    ['flag', 'yuna_nom', 2]
  ]
},

{
  id: 'ch08', phase: 1, phaseName: 'La pièce', title: 'La robe',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*La robe arrive dans une housse, sur un cintre de bois. Velours bordeaux, manches longues, col haut, taille étroite. Une robe faite pour quelqu'un qui ne doit pas oublier qu'elle a un corps.*"],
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
    ['A', "*Naia regarde la robe, puis la caméra, puis la porte d'acier. Elle pense aux neuf pas sur cinq de la pièce, aux huit cent quatre-vingt-douze cases, à la fenêtre du couloir.*"],
    ['choice', [
      { t: 'Refuser. Ce n\'est pas une invitation, c\'est un collier.', flag: { haine: 2, lucidite: 1 } },
      { t: 'Accepter, mais mettre la robe seule, dans la salle de bain, porte fermée.', flag: { calcul: 2, lien: 1 } },
      { t: 'Lui demander de sortir pendant que tu te changes. Sa tête, à ce moment-là.', flag: { lien: 2, lucidite: 1 } }
    ]],
    ['A', "*Il sort. Il attend dans le couloir, dos à la porte, et Naia s'habille devant la caméra en s'en fichant. La robe est à sa taille. Évidemment.*"],
    ['A', "*Quand elle ouvre, il ne dit rien. Il regarde, une seconde de trop, puis il ajuste sa manchette et il prend le couloir.*"],
    ['W', 'Woo-jin', "— Tu montes. Tu manges. Tu parles à personne. Si on te demande, t'es de la famille d'un associé."],
    ['N', 'Naia', "— Et si je dis la vérité?"],
    ['W', 'Woo-jin', "— Y'a douze personnes à table. Y'en a aucune qui te croira."],
    ['A', "*La salle à manger est au-dessus d'elle depuis cinq ans. Il faut quatre minutes d'ascenseur, un couloir de marbre, et une porte. Toujours la même porte.*"],
    ['A', "*La table est longue, les visages sont polis, et la conversation glisse sur les taux d'intérêt comme sur de l'huile. Naia est assise à la droite de l'héritier, en velours bordeaux, et elle joue son rôle avec un calme qui lui fait peur.*"],
    ['A', "*Au dessert, un homme âgé la regarde plus longtemps que les autres. Il a le visage du fils en plus vieux et en plus sec. Ce n'est pas une ressemblance : c'est une répétition.*"],
    ['W', 'Lee Jae-hyun', "— Vous êtes nouvelle."],
    ['N', 'Naia', "— Je suis très nouvelle, monsieur."],
    ['A', "*Le père sourit sans ouvrir la bouche. Puis il regarde son fils, et son fils regarde son assiette, et Naia comprend qu'elle vient d'entrer dans une guerre qu'elle n'a pas commencée.*"],
    ['flag', 'robe', 3]
  ]
},

{
  id: 'ch09', phase: 1, phaseName: 'La pièce', title: 'Les pilules oubliées',
  nodes: [
    ['bg', 'room'],
    ['A', "*Il entre à quatre heures du matin. Il ne remonte pas la couverture. Il ne vérifie pas la température. Il s'assoit contre le mur, à trois pas du lit, et il respire mal.*"],
    ['A', "*Naia le sait avant de le voir : la respiration, ce bruit de machine qui n'arrive pas à suivre. Puis un corps qui glisse le long du mur.*"],
    ['N', 'Naia', "— ...Vous êtes là?"],
    ['W', 'Woo-jin', "— ...Ouais."],
    ['A', "*Elle se lève. Elle avance de trois pas. Il est par terre, une main à plat sur le sol, l'autre sur sa poitrine. Le flacon orange est tombé à côté de lui. Il est vide.*"],
    ['A', "*La pièce est sombre. La veilleuse fait une tache jaune sur le mur. Naia s'accroupit. Elle pourrait sortir. La porte est ouverte derrière lui. Le couloir, la fenêtre, la rue.*"],
    ['A', "*Elle regarde la porte. Elle regarde l'homme. Elle a cinq ans de haine dans la poitrine et un cœur qui bat comme celui d'une idiote.*"],
    ['choice', [
      { t: 'Sortir. Maintenant. Ne te retourne pas.', flag: { choix_vie: 2, haine: 1 } },
      { t: 'Lui prendre la tête, le mettre sur le côté, et appeler M. Han.', flag: { lien: 2, calme: 1 } },
      { t: 'Lui tenir la main jusqu\'à ce que ça passe. Sans rien dire.', flag: { lien: 3 } }
    ]],
    ['A', "*Elle sort dans le couloir. Ses mains tremblent. Elle court, pieds nus, jusqu'à l'interphone du hall. Une voix décroche avant qu'elle ait fini d'appuyer.*"],
    ['W', 'M. Han', "— Oui."],
    ['N', 'Naia', "— Il est par terre. En bas. Il respire mal. Ses pilules sont finies."],
    ['A', "*Elle ne se souvient pas d'avoir décidé de revenir. Elle est déjà dans l'ascenseur avec M. Han quand elle le comprend.*"],
    ['A', "*Une ambulance à trois heures du matin, deux hommes en bleu, un brancard dans un couloir de marbre. Le père est là, en robe de chambre, et il regarde Naia comme il regarderait une plante déplacée.*"],
    ['W', 'Lee Jae-hyun', "— Vous êtes de la maison?"],
    ['N', 'Naia', "— Non."],
    ['W', 'Lee Jae-hyun', "— Alors ne dites rien à personne."],
    ['A', "*Woo-jin revient le lendemain. Il ne parle pas de l'hôpital, ni du couloir, ni du fait qu'elle l'a sauvé. Il pose un flacon neuf sur la tablette et un livre à côté.*"],
    ['W', 'Woo-jin', "— Tu m'as pas laissé crever."],
    ['N', 'Naia', "— J'ai hésité."],
    ['W', 'Woo-jin', "— Combien de temps?"],
    ['N', 'Naia', "— Deux secondes."],
    ['W', 'Woo-jin', "— C'est deux secondes de plus que ce que j'aurais eu si t'avais pas été là."],
    ['A', "*Il sort. Naia reste avec le flacon dans la main. Elle le pèse. Elle le cache sous le matelas. Elle ne sait pas encore pourquoi, mais elle le cache.*"],
    ['flag', 'pilules', 3]
  ]
},

{
  id: 'ch10', phase: 1, phaseName: 'La pièce', title: 'Le second visage',
  nodes: [
    ['bg', 'corridor'],
    ['A', "*Elle apparaît un mardi, avec un plateau et des talons qui claquent. Cheveux tirés, montre trop grosse, visage d'une femme qui a décidé d'être mince et efficace.*"],
    ['W', 'Ji-eun', "— Vous êtes plus propre que ce qu'on m'avait dit."],
    ['N', 'Naia', "— Vous m'avez dit quoi, sur moi?"],
    ['W', 'Ji-eun', "— Rien. C'est mon travail."],
    ['A', "*Elle pose le plateau. Elle regarde la chambre. Elle regarde Naia. Elle s'attarde sur la robe pliée sur la chaise, sur la couverture de laine, sur les livres.*"],
    ['W', 'Ji-eun', "— Les livres, c'est lui qui les donne?"],
    ['N', 'Naia', "— Pourquoi?"],
    ['W', 'Ji-eun', "— Parce que je suis son assistante depuis six ans et qu'il m'a jamais offert un livre."],
    ['A', "*Elle sourit en le disant, très légèrement, et ça ressemble à une porte qui s'ouvre sur un paysage qu'on déteste.*"],
    ['N', 'Naia', "— Vous savez ce qu'il fait ici?"],
    ['W', 'Ji-eun', "— Je sais ce que je vois. Il y a une pièce au sous-sol. Je ne descends pas au sous-sol."],
    ['choice', [
      { t: 'Lui demander de t\'aider. Une lettre, un numéro, un nom.', flag: { preuve: 2, calcul: 1 } },
      { t: 'Lui parler de Yuna. Voir la tête qu\'elle fera.', flag: { lucidite: 2 } },
      { t: 'Ne rien dire. La regarder repartir et retenir son nom.', flag: { calme: 2 } }
    ]],
    ['A', "*Elle repart en laissant son nom : Ji-eun. Et en laissant la porte ouverte trois secondes de trop. Naia n'ose pas les compter. Elle les a comptées.*"],
    ['A', "*Le lendemain, le plateau arrive avec deux parts de tarte. Pas une. Deux. Il n'y a pas de mot, mais le dessin de la tarte est fait à la main sur le carton.*"],
    ['W', 'Woo-jin', "— Ji-eun a dit que t'avais maigri."],
    ['N', 'Naia', "— Ji-eun devrait pas me regarder."],
    ['W', 'Woo-jin', "— Elle te regarde. C'est comme ça qu'elle gagne."],
    ['A', "*Le soir, Naia entend des pas à l'étage. Deux personnes. Une voix de femme qui parle bas, et lui, une fois, qui répond plus fort. Puis le bruit d'une porte.*"],
    ['A', "*Le lendemain, Ji-eun descend avec le plateau et s'arrête devant la grille. Elle regarde le point rouge de la caméra, puis Naia, et elle dit une chose en souriant :*"],
    ['W', 'Ji-eun', "— Vous avez de la chance qu'il vous trouve intéressante. Ça ne dure jamais."],
    ['flag', 'jieun', 1]
  ]
},

{
  id: 'ch11', phase: 1, phaseName: 'La pièce', title: 'Le rapport',
  nodes: [
    ['bg', 'room'],
    ['A', "*Il lui donne le dossier par la trappe, un matin, sans explication. Deux cents pages, une chemise bleue, et son propre nom en bas de la page douze.*"],
    ['N', 'Naia', "— Vous avez gardé une copie."],
    ['W', 'Woo-jin', "— J'ai gardé l'original."],
    ['A', "*Elle lit. Elle se souvient du cabinet, des écrans, du café à trois heures, du jour où un associé lui a mis le dossier sur le bureau en disant « c'est du travail comptable, rien de plus ».*"],
    ['A', "*Le rapport décrit une fondation qui achète des terres agricoles dans le sud. Des comptes propres. Des bénéficiaires fictifs. Une signature au bas : la sienne.*"],
    ['N', 'Naia', "— C'est pour ça. Vous m'avez prise parce que j'ai signé un papier."],
    ['W', 'Woo-jin', "— Non. Je t'ai prise parce que ce papier, c'est ce qui a servi à mettre ma sœur en terre."],
    ['A', "*Naia relève la tête. Le filtre est tombé depuis longtemps, mais elle n'a toujours pas vu son visage. Elle a vu ses mains, son dos, son ombre sur le mur.*"],
    ['N', 'Naia', "— Expliquez-moi."],
    ['W', 'Woo-jin', "— Le rapport a gelé ses comptes. Deux mois plus tard, elle avait un accident. Bien net. Ton cabinet a fourni la couverture, mon père a fourni la voiture. Tu peux pas savoir comment ça se passe dans ma famille."],
    ['N', 'Naia', "— Et vous, vous avez fait quoi? Rien?"],
    ['A', "*Un silence. Le silence le plus long de cinq ans.*"],
    ['W', 'Woo-jin', "— J'ai rien fait. J'ai signé d'autres papiers. Je me suis occupé des chiffres, comme tout le monde."],
    ['choice', [
      { t: '« Vous me punissez pour ce que vous n\'avez pas eu le courage de faire. »', flag: { lucidite: 3, haine: 1 } },
      { t: 'Lui demander où est le corps. Ce qui reste. Les papiers de l\'accident.', flag: { preuve: 2 } },
      { t: 'Ne rien dire. Fermer le dossier. Le poser entre vous comme une table.', flag: { calme: 2, calcul: 1 } }
    ]],
    ['A', "*Il ne répond rien. Il regarde le dossier, la page douze, la signature.*"],
    ['W', 'Woo-jin', "— C'est facile de tenir quelqu'un en cage. C'est plus dur de sortir de la sienne."],
    ['N', 'Naia', "— Vous y êtes, dans une cage. Vous me l'avez collée sur le dos."],
    ['A', "*Il rit. Pas du nez cette fois. Un vrai rire, bas, abîmé, qui s'arrête sur une main posée à la poitrine.*"],
    ['W', 'Woo-jin', "— Ouais."],
    ['A', "*Il sort. Naia met le dossier sous le matelas, avec les pilules.*"],
    ['flag', 'rapport', 2]
  ]
},

{
  id: 'ch12', phase: 1, phaseName: 'La pièce', title: "L'année quatrième",
  nodes: [
    ['bg', 'room'], ['warm', true], ['gas'],
    ['A', "*La quatrième année commence dans le noir, à cause d'une coupure de courant. Il faut six heures pour réparer. Six heures sans lumière blanche, sans heure, sans rien.*"],
    ['A', "*Naia ne compte plus les jours. Elle a arrêté de remplir la feuille au bout du troisième mois. Elle a compris que le temps ne se rattrape pas : il se traverse.*"],
    ['A', "*Elle a maigri. Elle a des cernes. Elle parle parfois à un endroit du mur où la peinture s'est fendue.*"],
    ['A', "*Et elle ne veut pas mourir. Ce n'est pas une idée. C'est une présence. Elle le découvre un soir, en regardant ses propres mains, avec la conviction tranquille d'une femme qui a décidé quelque chose sans se demander si c'était raisonnable.*"],
    ['W', 'Woo-jin', "— Tu peux encore appuyer. Sur la grille. Il y a un bouton pour le gaz, dans le couloir. Personne sait où il est. Toi, tu peux finir proprement."],
    ['N', 'Naia', "— Pourquoi vous me dites ça?"],
    ['W', 'Woo-jin', "— Parce que ça fait cinq ans que je te parle de la mort et tu dors quand même. Alors soit t'es plus intelligente que moi, soit t'es tellement détruite que tu vas pas tarder à prendre une décision."],
    ['A', "*Il pose le flacon sur la tablette. Deux comprimés dans la main, pas dans la bouche. Il attend.*"],
    ['N', 'Naia', "— Vous voulez que je me tue."],
    ['W', 'Woo-jin', "— Non. Je veux arrêter d'y penser."],
    ['N', 'Naia', "— Alors allez-vous-en."],
    ['choice', [
      { t: 'Prendre les deux comprimés dans la main. Faire durer le silence.', flag: { calcul: 2, haine: 1 } },
      { t: 'Lui dire que tu refuses de mourir. Haut et clair. Une fois.', flag: { choix_vie: 3, lucidite: 1 } },
      { t: 'Lui rendre le flacon et lui pardonner. Ce qu\'il vient de dire. Pas les cinq années.', flag: { lien: 3 } }
    ]],
    ['A', "*Elle ne prend rien. Elle regarde le flacon, puis l'homme, puis la porte, et elle dit :*"],
    ['N', 'Naia', "— Vous m'avez pris tous ceux à qui je parlais. Vous m'avez enlevé la lumière, les horloges, les couteaux, les fenêtres. Vous savez ce qu'il vous reste à faire? Me tuer vous-mêmes. Et ça, vous en êtes pas capables."],
    ['A', "*Le silence dure une éternité. Puis le bruit d'un homme qui s'assoit par terre, dos au mur, et qui pleure une fois, très court, en mettant sa main sur sa bouche.*"],
    ['A', "*Naia ne lui donne pas la satisfaction de regarder. Elle se retourne vers le mur. Elle ferme les yeux. Elle l'entend se relever, hésiter, et sortir.*"],
    ['W', 'Woo-jin', "— ...Je te tuerai jamais."],
    ['A', "*La porte se ferme. C'est la première fois qu'il dit une chose qui touche à sa promesse, et ni l'un ni l'autre n'ose mesurer ce que ça engage.*"],
    ['flag', 'refus_mourir', 3]
  ]
},

{
  id: 'ch12b', phase: 1, phaseName: 'La pièce', title: "L'homme de la maison",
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
    ['A', "*La porte s'ouvre quarante secondes plus tard. Deux hommes entrent. Naia reste assise sur le lit, les mains à plat sur le drap, parce que se lever serait déjà une supplique.*"],
    ['A', "*Le père est en manteau, sans cravate. Il fait le tour de la pièce comme un expert qui évalue une salle de vente : la couverture, les livres, la robe pliée.*"],
    ['W', 'Lee Jae-hyun', "— Quatre ans et tu lui as donné des livres. Une télé, la prochaine fois? Une carte postale?"],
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
    ['A', "*Le père repart. Dans le couloir, il s'arrête et dit, sans se retourner, une phrase que Naia n'oubliera pas :*"],
    ['W', 'Lee Jae-hyun', "— Un jour, tu comprendras que je t'ai offert une sortie. Tu la prendras. Ça aussi, c'est dans le dossier."],
    ['A', "*La porte de l'ascenseur se ferme. Woo-jin reste dans la chambre, immobile, les poings fermés, et Naia voit, pour la première fois, une chose étrange : un homme qui a peur de son père.*"],
    ['W', 'Woo-jin', "— Il reviendra pas. J'ai une clé, maintenant. Une clé à moi."],
    ['N', 'Naia', "— Vous avez une clé pour tout."],
    ['W', 'Woo-jin', "— Ouais. Et pour rien."],
    ['flag', 'pere', 2]
  ]
},

{
  id: 'ch12c', phase: 1, phaseName: 'La pièce', title: 'La fiancée',
  nodes: [
    ['bg', 'corridor'],
    ['A', "*L'alliance n'a jamais été une demande. La famille de Seo-ah possède trois terminaux portuaires; Lee Jae-hyun possède la société qui les relie. Le mariage est un contrat de logistique avec de la vaisselle.*"],
    ['A', "*Elle vient visiter la maison une fois, en avril, un carnet à la main. Vingt-quatre ans, un tailleur gris, une voix qui ne monte jamais.*"],
    ['spr', 'seoah'],
    ['W', 'Seo-ah', "— Vous chauffez ce couloir pour rien. Il y a une pièce derrière."],
    ['A', "*Derrière elle, Ji-eun serre son torchon et ne dit rien.*"],
    ['A', "*Seo-ah écrit une ligne dans son carnet. Elle a vingt-quatre ans et l'écriture d'une femme qui a déjà renvoyé deux domestiques.*"],
    ['A', "*Elle ouvre la porte du placard, puis celle d'à côté. Le couloir a une odeur que les maisons neuves n'ont pas : celle d'un homme qui descend la nuit.*"],
    ['W', 'Seo-ah', "— Vous direz à M. Lee que je ne suis pas jalouse. Je suis organisée."],
    ['A', "*Elle s'arrête devant la porte d'acier. Elle pose la main sur le métal froid. Naia la voit à travers la caméra et retient sa respiration.*"],
    ['W', 'Seo-ah', "— Celle-là, elle n'est pas sur le plan."],
    ['W', 'Ji-eun', "— C'est une cave."],
    ['A', "*Seo-ah regarde Ji-eun. Puis la caméra. Puis elle note quelque chose dans son carnet, et elle repart sans un mot de plus.*"],
    ['A', "*Naia apprend plus tard, par la voix, qu'aucune porte n'a été ouverte ce jour-là, et que le mariage a été repoussé d'un an. Elle ne sait pas si c'est elle qui l'a repoussé. Elle préfère ne pas le savoir.*"],
    ['choice', [
      { t: 'Espérer que Seo-ah revienne. Que quelqu\'un, en haut, sache compter.', flag: { preuve: 2 } },
      { t: 'Comprendre que la maison est un système, et que tu es une pièce du système.', flag: { lucidite: 2 } },
      { t: 'Ne rien espérer. Espérer coûte trop cher.', flag: { calme: 2 } }
    ]],
    ['A', "*Le soir, la voix a un ton nouveau. Plus sec. Plus prudent.*"],
    ['W', 'Woo-jin', "— Elle a noté quelque chose sur toi. Je vais devoir mentir à mon père, et il est meilleur que moi."],
    ['N', 'Naia', "— Alors laissez-moi partir. Ça résoudra votre problème de mensonge."],
    ['W', 'Woo-jin', "— Ça résoudra rien du tout."],
    ['A', "*Il y a un bruit de verre posé trop fort. Puis le silence.*"],
    ['flag', 'seoah_vue', 2]
  ]
}

);
