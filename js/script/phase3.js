/* PHASE 3 — LA LIBÉRATION */
(window.CHAPTERS = window.CHAPTERS || []).push(

{
  id: 'ch17', phase: 3, phaseName: 'La libération', title: 'Le 14',
  nodes: [
    ['bg', 'corridor'],
    ['A', "*La porte d'entrée s'ouvre sur une rue de Séoul à sept heures du matin. Le ciel est blanc. Naia s'arrête sur le seuil, aveuglée par un truc aussi banal que le jour.*"],
    ['A', "*Cinq ans. Cinq hivers, cinq étés, et le monde n'a pas changé de place. Les voitures sont plus silencieuses. Les affiches sont neuves. Un chien aboie deux rues plus loin, exactement comme avant.*"],
    ['W', 'M. Han', "— Le taxi est payé. Il vous déposera où vous voulez."],
    ['N', 'Naia', "— Où il est?"],
    ['W', 'M. Han', "— Il est là-haut."],
    ['N', 'Naia', "— Je peux le voir?"],
    ['A', "*M. Han ne répond pas. Il lui tend une enveloppe, puis se retire et referme la porte derrière elle.*"],
    ['A', "*Dans l'enveloppe : un contrat de bail à son nom, trois cent mille wons, et un numéro de téléphone avec un nom — Ji-eun — et l'heure d'un rendez-vous.*"],
    ['A', "*Elle se retourne. Derrière elle, une grille de fer, un jardin, une maison qui a coûté plus cher que tout son quartier. Aucun visage à la fenêtre.*"],
    ['N', 'Naia', "— ...Cinq ans."],
    ['A', "*Elle dit ça au trottoir. Le trottoir ne réagit pas. Un livreur passe à vélo et la regarde une seconde, comme on regarde une femme en pyjama dans une rue de Séoul. Elle n'est même pas en pyjama. Elle est en manteau de cachemire.*"],
    ['choice', [
      { t: 'Appeler le numéro tout de suite. Savoir ce qu\'il veut encore.', flag: { calcul: 2 } },
      { t: 'Rentrer chez toi, fermer la porte, et ne plus jamais prononcer son nom.', flag: { lucidite: 2 } },
      { t: 'Rester devant la grille jusqu\'à ce qu\'il apparaisse.', flag: { lien: 2, haine: 1 } }
    ]],
    ['A', "*Le taxi l'emmène dans un appartement de deux pièces, propre, vide, avec un lit et pas de rideaux. Sur la table de la cuisine, une bouteille d'eau et un portable neuf.*"],
    ['A', "*Un message attend déjà sur l'écran : « Bienvenue à la maison. »*"],
    ['A', "*Elle s'assoit par terre, dos au mur, le téléphone dans la main, et elle reste comme ça jusqu'à ce que la lumière de la fenêtre passe du blanc au orange.*"],
    ['A', "*À dix-neuf heures, elle se lève, elle ouvre tous les robinets, elle boit de l'eau au goulot, et elle pleure une fois, très fort, dans une pièce où personne ne peut l'entendre.*"],
    ['flag', 'libre', 1]
  ]
},

{
  id: 'ch18', phase: 3, phaseName: 'La libération', title: 'Les papiers',
  nodes: [
    ['bg', 'apartment'],
    ['A', "*Le deuxième jour, Naia découvre que son passeport n'est pas valide. Le troisième, que son visa est marqué « annulé ».*"],
    ['A', "*Le quatrième, que son ancienne boîte dit ne jamais l'avoir employée. Cinq ans d'absence, et la trace de son passage en Corée a été effacée comme une ligne de tableur.*"],
    ['A', "*Elle essaie la banque. Le compte existe, il est vide. Elle essaie la poste. On lui demande une pièce d'identité qu'elle n'a pas. Elle essaie sa mère, à Séville, et tombe sur un numéro qui n'est plus attribué.*"],
    ['N', 'Naia', "— C'est pas possible. J'ai un numéro de sécurité sociale. J'ai payé des impôts."],
    ['W', 'Ji-eun', "— Les impôts, ça se perd. Les contrats aussi."],
    ['A', "*Ji-eun est assise en face d'elle dans un café, son agenda ouvert, une montre trop grosse à son poignet.*"],
    ['N', 'Naia', "— Vous m'avez fait ça."],
    ['W', 'Ji-eun', "— Moi? Je suis assistante. J'exécute."],
    ['N', 'Naia', "— Alors qui?"],
    ['A', "*Ji-eun lève les yeux. Elle sourit, très légèrement, et ça ressemble à une porte qui s'ouvre sur un paysage qu'on déteste.*"],
    ['W', 'Ji-eun', "— Vous avez tout ce qu'il faut pour recommencer. Un logement payé, de l'argent, du temps. Vous devriez être reconnaissante."],
    ['N', 'Naia', "— Je devrais être morte, aussi. Vous voulez que je vous remercie pour ça?"],
    ['A', "*Ji-eun referme son agenda. Elle a les ongles courts et une bague qu'elle tourne sans arrêt.*"],
    ['W', 'Ji-eun', "— Un conseil gratuit. Ne cherchez pas à redevenir ce que vous étiez. Ce que vous étiez n'existe plus. Personne ne vous attend, et personne ne vous croira."],
    ['choice', [
      { t: 'Demander à Ji-eun où trouver les preuves de ce qu\'on t\'a fait.', flag: { preuve: 2, calcul: 1 } },
      { t: 'Accepter. Manger. Dormir. Reconstruire, proprement.', flag: { calme: 2 } },
      { t: 'Sortir du café et marcher jusqu\'à la maison de Woo-jin.', flag: { haine: 2 } }
    ]],
    ['A', "*Le soir, en triant une boîte laissée devant sa porte, Naia trouve une copie de son rapport et une note : « tu l'as écrit. C'est à toi. »*"],
    ['A', "*Aucune signature. L'écriture est penchée, rapide, et elle a déjà vu cette main poser un verre sur une tablette.*"],
    ['A', "*Elle range la copie sous le matelas. Elle sait déjà qu'elle ne dormira pas dessus.*"],
    ['flag', 'papiers', 1]
  ]
},

{
  id: 'ch19', phase: 3, phaseName: 'La libération', title: 'La laisse',
  nodes: [
    ['bg', 'apartment'],
    ['A', "*La misère ne crie pas. Elle arrive par petites choses : un compte refusé à dix mille wons près, un entretien annulé, un propriétaire qui change d'avis.*"],
    ['A', "*Et les indices. Toujours au même endroit : sous la porte, dans le courrier, dans une poche de manteau remis par Ji-eun.*"],
    ['A', "*Un badge d'entrée. Un mot de passe partiel. Le nom d'un cabinet d'avocats. Et, une fois, une clé USB avec des virements détournés — la moitié de la preuve qu'il faut, mais pas toute.*"],
    ['N', 'Naia', "— Il veut que je fouille."],
    ['A', "*Elle le dit à voix haute dans l'appartement vide. C'est la première fois qu'elle se parle seule. Ça ne fait pas peur.*"],
    ['A', "*Elle passe une nuit à ouvrir les fichiers. Les dates concordent avec les cinq ans de la chambre. Les montants sont propres. Les signatures sont des femmes qui n'existent pas.*"],
    ['A', "*Puis elle trouve un nom qu'elle n'attendait pas : Lee Yuna. Une ligne, une seule, dans un tableau de bénéficiaires. Une ligne morte au milieu de chiffres vivants.*"],
    ['choice', [
      { t: 'Falsifier une signature pour obtenir le reste des dossiers.', flag: { calcul: 3, faute: 2 } },
      { t: 'Voler le badge et copier les fichiers du cabinet.', flag: { calcul: 2, faute: 2 } },
      { t: 'Tout garder sans rien commettre. Attendre.', flag: { lucidite: 2, calme: 1 } }
    ]],
    ['A', "*Ça marche. Elle entre. Elle copie. Elle sort. Sur le trottoir, ses mains tremblent comme celles d'une femme qui vient de devenir quelqu'un d'autre.*"],
    ['A', "*Le lendemain, la preuve manquante est arrivée, et avec elle le prix : une photo d'elle, de dos, à la porte du cabinet, heure et date imprimées en bas.*"],
    ['W', 'Woo-jin', "— Tu vois le problème?"],
    ['N', 'Naia', "— Vous m'avez fait entrer là-dedans."],
    ['W', 'Woo-jin', "— Je t'ai laissé choisir. C'est pas pareil."],
    ['N', 'Naia', "— Vous appelez ça un choix?"],
    ['W', 'Woo-jin', "— Tout ce que tu fais pour me trouver, maintenant, ça m'appartient aussi. C'est ça, le choix."],
    ['A', "*Il pose la photo sur la table, entre eux. Il ne la menace pas. Il ne dit pas le mot police. C'est elle qui le pense, et c'est elle qui a mal.*"],
    ['A', "*Elle se souvient d'une phrase de Ji-eun : « ne cherchez pas à redevenir ce que vous étiez ». Elle comprend enfin que c'était une instruction, et pas une consolation.*"],
    ['flag', 'laisse', 2]
  ]
},

{
  id: 'ch20', phase: 3, phaseName: 'La libération', title: 'Sous la pluie',
  nodes: [
    ['bg', 'street'],
    ['A', "*Il pleut comme Séoul sait pleuvoir : par seaux, à l'oblique, avec le bruit d'un règlement de comptes.*"],
    ['A', "*Naia court vers l'arrêt de bus. Les portes du dernier bus se ferment devant elle. Le quai est vide.*"],
    ['A', "*Une berline noire s'arrête. La vitre arrière descend de cinq centimètres. L'intérieur sent le cuir chaud et le café.*"],
    ['W', 'Woo-jin', "— Monte."],
    ['N', 'Naia', "— Non."],
    ['W', 'Woo-jin', "— Tu vas prendre froid et t'as pas de médecin. Monte."],
    ['A', "*Elle reste debout dans la pluie. L'eau lui coule dans le cou. Elle est à deux secondes de pleurer et elle ne sait pas si c'est la fatigue ou le visage qu'elle ne voit toujours pas.*"],
    ['choice', [
      { t: 'Monter. Tu as froid. Ça ne veut pas dire que tu lui obéis.', flag: { lien: 2 } },
      { t: 'Traverser la rue sous la pluie, à pied, sans te retourner.', flag: { haine: 2, lucidite: 1 } },
      { t: 'Lui demander d\'abord où il compte t\'emporter.', flag: { calcul: 2, lucidite: 1 } }
    ]],
    ['A', "*La voiture sent le cuir et le tabac. Il y a une serviette pliée sur le siège, et un café chaud dans un gobelet fermé, et il regarde par la fenêtre de son côté comme si tout ça n'était pas de lui.*"],
    ['W', 'Woo-jin', "— Ce soir, t'as rien mangé."],
    ['N', 'Naia', "— Vous savez ce que je mange."],
    ['W', 'Woo-jin', "— Oui."],
    ['N', 'Naia', "— C'est pas normal."],
    ['W', 'Woo-jin', "— J'ai jamais dit que c'était normal."],
    ['A', "*Ils roulent. Naia regarde la ville par la vitre. Elle attend une question, une menace, un plan. Il ne dit rien d'autre pendant vingt minutes, et c'est ça, le pire : il n'a pas besoin de remplir le silence.*"],
    ['A', "*Il la dépose devant son immeuble et ne descend pas. La voiture reste là jusqu'à ce que la lumière du deuxième étage s'allume. Puis elle part.*"],
    ['A', "*Dans l'appartement, Naia se déshabille, se sèche, et trouve, dans la poche du manteau qu'il lui a acheté, un petit carton avec une adresse à Busan et un nom au crayon. Elle ne comprend pas encore.*"],
    ['flag', 'pluie', 2]
  ]
},

{
  id: 'ch21', phase: 3, phaseName: 'La libération', title: 'Le sauveur',
  nodes: [
    ['bg', 'street'],
    ['A', "*La troisième semaine, deux hommes la suivent jusqu'à son immeuble. Ce ne sont pas des professionnels : l'un porte des chaussures de bureau et l'autre sent la bière.*"],
    ['A', "*Ils veulent de l'argent, un téléphone, et son nom sur un papier qu'elle n'a pas lu. Elle se souvient, très nettement, qu'on ne lui a jamais appris à se battre.*"],
    ['A', "*Ils sont encore là quand une portière claque derrière eux.*"],
    ['A', "*Woo-jin ne crie pas. Il parle. Un ordre court, deux noms et une phrase sur un jugement en cours, et les deux hommes s'en vont comme s'ils s'étaient trompés d'étage.*"],
    ['W', 'Woo-jin', "— Tu trembles."],
    ['N', 'Naia', "— Vous avez de bons avocats."],
    ['W', 'Woo-jin', "— La corrompue de la rue d'à côté est à moi. Les gens l'oublient toujours."],
    ['N', 'Naia', "— Ouais. Les grands hommes oublient toujours des gens."],
    ['A', "*Il encaisse. Il ne sourit pas, mais le coin de sa bouche bouge une seconde, et c'est pire que s'il avait souri.*"],
    ['choice', [
      { t: 'Le remercier. Même à contrecœur. Même en le détestant.', flag: { lien: 2 } },
      { t: 'Lui demander combien de fois il a organisé ça.', flag: { lucidite: 3, haine: 1 } },
      { t: 'Partir sans dire un mot. Il ne mérite pas de te voir remercier.', flag: { haine: 2 } }
    ]],
    ['W', 'Woo-jin', "— Un conseil. Change de rue pour rentrer. Ils savent où tu habites."],
    ['N', 'Naia', "— Vous connaissez les gens qui me suivent."],
    ['W', 'Woo-jin', "— Bien sûr. Je suis la raison pour laquelle ils te suivent."],
    ['A', "*Il remonte dans la voiture. Naia reste sur le trottoir, vivante, sauvée, et parfaitement certaine d'une chose : le monde est mal fait, et il est le seul à savoir comment.*"],
    ['A', "*Le soir, elle vérifie l'adresse de Busan. Une maison de repos, un nom de famille, et un numéro de chambre. Elle le recopie sur un papier qu'elle cache dans la doublure de son manteau.*"],
    ['flag', 'sauveur', 2]
  ]
},

{
  id: 'ch22', phase: 3, phaseName: 'La libération', title: "Ce qu'elle a fait",
  nodes: [
    ['bg', 'office'],
    ['A', "*Le bureau est grand et presque vide. Une lampe. Un dossier. Un cendrier en cristal. Pas de fauteuil pour elle.*"],
    ['W', 'Woo-jin', "— La police peut recevoir tout ça demain matin. Faux badge, entrée par effraction, signature falsifiée. Avec ton profil, ça fait dix ans."],
    ['N', 'Naia', "— Vous me faites chanter avec des crimes que vous m'avez fait commettre."],
    ['W', 'Woo-jin', "— Je te fais pas chanter. Je te dis ce que t'as dans les mains."],
    ['A', "*Il pousse le dossier vers elle du bout des doigts. Sur la première page, la photo d'une femme qui ressemble à Naia en plus vieux : c'est sa mère, prise à Séville, un jour de marché.*"],
    ['N', 'Naia', "— Ça, c'est de l'intimidation."],
    ['W', 'Woo-jin', "— Ça, c'est une photo de ta mère. La prochaine fois, c'est un dossier."],
    ['A', "*Naia regarde la photo longtemps. Sa mère a un sac de courses dans une main et l'autre levée pour arrêter un taxi. Elle a l'air vivante. Elle a l'air de ne rien savoir.*"],
    ['choice', [
      { t: 'Signer ce qu\'il demande. Tu protèges ta mère.', flag: { faute: 2, lien: 1 } },
      { t: 'Refuser et voir lequel de vous deux blufe.', flag: { lucidite: 2, haine: 2 } },
      { t: 'Lui demander ce qu\'il veut, vraiment. Pas le papier. Le reste.', flag: { lucidite: 2, lien: 2 } }
    ]],
    ['W', 'Woo-jin', "— Tu me hais?"],
    ['N', 'Naia', "— Vous voulez la réponse comment? Vraie ou polie?"],
    ['W', 'Woo-jin', "— Vraie."],
    ['N', 'Naia', "— Je vous hais assez pour rester en vie juste pour vous voir crever."],
    ['A', "*Il y a un silence. Puis il se lève, va à la fenêtre, et pose son front contre la vitre froide.*"],
    ['W', 'Woo-jin', "— Bien. C'est bien."],
    ['A', "*Elle sort du bureau avec le dossier sous le bras et une question dans la gorge : pourquoi un homme qui a tout décidé d'elle a besoin qu'elle le haïsse aussi fort?*"],
    ['flag', 'chantage', 2]
  ]
},

{
  id: 'ch23', phase: 3, phaseName: 'La libération', title: 'Le bord',
  nodes: [
    ['bg', 'apartment'],
    ['A', "*L'hiver arrive. L'argent finit. Le travail ne vient pas. À l'agence, la directrice lui explique qu'il y a « un problème de références ».*"],
    ['A', "*Naia rentre à pied sous le givre. Elle s'assoit par terre, dans l'appartement sans rideaux, et regarde la bouteille d'eau sur la table.*"],
    ['A', "*Elle compte ce qui lui reste : une mère qui la croit folle, un rapport à son nom, un homme qu'elle ne peut pas décrire à un juge parce qu'elle ne l'a jamais vu.*"],
    ['A', "*Et une adresse à Busan qu'elle n'ose pas appeler. Un nom qu'elle n'ose pas prononcer : Lee Yuna.*"],
    ['N', 'Naia', "— Cinq ans pour ça."],
    ['A', "*Elle ne bouge pas. Trois heures. Le téléphone sonne deux fois. Elle ne répond pas.*"],
    ['choice', [
      { t: 'Prendre le téléphone et appeler le seul numéro qu\'il te reste.', flag: { lien: 3 } },
      { t: 'Dormir. Demain, tu essuies les vitres et tu recommences.', flag: { choix_vie: 3, lucidite: 1 } },
      { t: 'Sortir. Marcher jusqu\'à sa grille. En finir, d\'une manière ou d\'une autre.', flag: { haine: 3 } }
    ]],
    ['A', "*La porte s'ouvre sans qu'on ait frappé. Il a une clé. Il a toujours eu une clé.*"],
    ['W', 'Woo-jin', "— Tu réponds plus."],
    ['N', 'Naia', "— J'ai rien à dire."],
    ['A', "*Il s'assoit en face d'elle, par terre, dans un costume qui coûte le loyer de la pièce. Il ne la relève pas. Il ne la sauve pas. Il attend.*"],
    ['W', 'Woo-jin', "— Tu veux savoir un truc? J'ai passé cinq ans à préparer ta chute, et maintenant que je la regarde, ça me plaît pas."],
    ['N', 'Naia', "— Fallait y penser avant."],
    ['W', 'Woo-jin', "— Oui."],
    ['A', "*Il dit ça simplement, comme on reconnaît une évidence, et ça fait plus de mal que tout le reste. Il reste assis là jusqu'à ce que ses jambes s'engourdissent. Il ne demande rien. Il ne part pas non plus.*"],
    ['A', "*À deux heures du matin, il se lève, il va dans la cuisine, il fait chauffer de l'eau, et il pose un bol de nouilles devant elle.*"],
    ['W', 'Woo-jin', "— Mange. Après, tu pourras me détester proprement."],
    ['flag', 'bord', 2]
  ]
},

{
  id: 'ch23b', phase: 3, phaseName: 'La sortie', title: 'Le gala',
  nodes: [
    ['bg', 'gala'],
    ['A', "*Le gala de la fondation Lee a lieu chaque hiver, salle des Glaces, deux mille personnes, un orchestre, et un père qui arrive toujours le dernier.*"],
    ['A', "*Naia est sortie depuis quatre mois. Le dossier est incomplet, le passeport est chez M. Han, et ce soir elle porte une robe noire qui coûte un an de sa vie d'avant.*"],
    ['spr', 'woojin'],
    ['W', 'Woo-jin', "— Tu restes à ma droite. Tu parles à personne. Si on te demande qui tu es, tu réponds : consultante."],
    ['N', 'Naia', "— Et si on me demande depuis quand?"],
    ['W', 'Woo-jin', "— Tu regardes ta montre."],
    ['A', "*La salle est un piège à lumière. Les gens ne la regardent pas : ils la photographient mentalement pour aller la décrire ailleurs.*"],
    ['spr', 'seoyeon'],
    ['W', 'Seo-yeon', "— Naia. Deux ans que je me demandais ce que tu devenais."],
    ['N', 'Naia', "— Vous m'avez vue il y a trois mois, derrière une grille."],
    ['W', 'Seo-yeon', "— J'ai vu une silhouette. Ce soir, je vois une femme. C'est différent. Et beaucoup plus dangereux pour toi."],
    ['A', "*Elle s'approche, ajuste une mèche imaginaire sur l'épaule de Naia, et parle tout bas, sans bouger les lèvres.*"],
    ['W', 'Seo-yeon', "— Le père te regarde depuis dix minutes. Il déteste les inconnues. Fais quelque chose qu'il comprenne."],
    ['choice', [
      { t: 'Aller le saluer. Lui baiser la main. Le vaincre avec ses propres manières.', flag: { calcul: 2, lien: 1 } },
      { t: "Rester près de Woo-jin. Tu n'es pas une arme, ce soir.", flag: { lien: 2 } },
      { t: 'Prendre un verre, le finir, puis sortir seule sur la terrasse.', flag: { haine: 2, lucidite: 1 } }
    ]],
    ['spr', 'father'],
    ['W', 'Lee Jae-hyun', "— Vous êtes la femme de la chambre."],
    ['A', "*Il le dit sans méchanceté. C'est pire. Il le dit comme on cite un inventaire.*"],
    ['N', 'Naia', "— Je suis la femme qui a écrit votre rapport, monsieur. La page douze."],
    ['A', "*Le père ne sourit pas. Il incline la tête d'un centimètre, exactement comme son fils, et s'éloigne.*"],
    ['A', "*Mais avant de s'éloigner, il dit une chose à voix basse, pour elle seule :*"],
    ['W', 'Lee Jae-hyun', "— Il n'y a pas de chambre dans cette maison. Il n'y a que des portes qu'on n'ouvre pas."],
    ['bg', 'street'],
    ['A', "*Dans la voiture, il ne dit rien pendant onze minutes. Puis il prend son poignet, retourne sa main, et lit les marques de la grille comme un médecin lit une radio.*"],
    ['W', 'Woo-jin', "— Il t'a parlé."],
    ['N', 'Naia', "— Il m'a reconnue."],
    ['W', 'Woo-jin', "— Alors il faudra que tu sois plus utile qu'il ne le croit."],
    ['A', "*Elle retire sa main. Elle ne la retire pas loin.*"],
    ['pov', 'Lee Woo-jin'],
    ['A', "*Woo-jin regarde la nuque de Naia et comprend une chose simple et mortelle : il n'a plus envie de la cacher. Il a envie qu'on la voie.*"],
    ['pov', null],
    ['flag', 'gala', 3]
  ]
}

);
