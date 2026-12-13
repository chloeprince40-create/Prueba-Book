/* PHASE 3 — LA LIBÉRATION, JOUR PAR JOUR */
(window.CHAPTERS = window.CHAPTERS || []).push(

{
  id: 'ch24', phase: 3, phaseName: 'La libération', title: 'Jour 1 — Le trottoir',
  nodes: [
    ['bg', 'street'],
    ['A', "*Sept heures. Le ciel est blanc. Le monde n'a pas changé de place : les voitures sont plus silencieuses, les affiches sont neuves, un chien aboie deux rues plus loin.*"],
    ['A', "*Naia reste sur le trottoir, l'enveloppe dans la main. Le trottoir ne réagit pas.*"],
    ['N', 'Naia', "— ...Cinq ans."],
    ['A', "*Un homme en costume passe. Il la regarde. Il regarde ses chaussures neuves et son manteau, et il décide que tout va bien.*"],
    ['N', 'Naia', "— Excusez-moi. Vous avez l'heure?"],
    ['W', 'Un passant', "— Neuf heures moins dix."],
    ['N', 'Naia', "— Oui. Merci."],
    ['A', "*Neuf heures moins dix. Elle n'avait pas l'heure depuis cinq ans. Elle pleure sans bruit, debout, en tenant l'enveloppe, et personne ne s'arrête.*"],
    ['choice', [
      { t: 'Appeler le numéro tout de suite. Savoir ce qu\'il veut encore.', flag: { calcul: 2 } },
      { t: 'Prendre un taxi et dormir. Le reste demain.', flag: { calme: 2 } },
      { t: 'Rentrer à pied. Regarder la ville. Rien d\'autre.', flag: { choix_vie: 2 } }
    ]],
    ['A', "*Le taxi l'emmène dans un appartement de deux pièces, propre, vide, avec un lit et pas de rideaux. Un portable neuf attend sur la table.*"],
    ['A', "*Un message : « Bienvenue à la maison. » Elle le lit trois fois, puis elle éteint l'écran et le pose face contre table.*"],
    ['A', "*Elle ouvre tous les robinets. Elle boit au goulot. Elle pleure une fois, très fort, dans une pièce où personne ne peut l'entendre.*"],
    ['flag', 'libre', 1]
  ]
},

{
  id: 'ch25', phase: 3, phaseName: 'La libération', title: 'Jour 2 — Les papiers',
  nodes: [
    ['bg', 'apartment'],
    ['A', "*Le passeport n'est pas valide. Le visa est marqué « annulé ». La banque dit que le compte existe et qu'il est vide.*"],
    ['N', 'Naia', "— Il doit y avoir une erreur. J'ai un numéro de sécurité sociale."],
    ['W', 'La banque', "— Je vois aucune trace de ce numéro, madame."],
    ['N', 'Naia', "— J'ai payé des impôts pendant deux ans."],
    ['W', 'La banque', "— Alors adressez-vous au service des impôts."],
    ['A', "*Elle y va. On lui demande une pièce d'identité qu'elle n'a pas. Elle propose son passeport. On lui dit que ce passeport n'existe pas.*"],
    ['N', 'Naia', "— Comment ça, il existe pas? Il est dans ma main."],
    ['W', 'Un employé', "— Madame, je vous crois. Le système, non."],
    ['choice', [
      { t: 'Demander le nom de la personne qui a annulé le dossier.', flag: { preuve: 2, calcul: 1 } },
      { t: 'Sortir et appeler ta mère. Entendre une voix qui te connaît.', flag: { lien: 2 } },
      { t: 'Rentrer. Manger. Dormir. Reconstruire proprement.', flag: { calme: 2 } }
    ]],
    ['A', "*Elle appelle Séville. Le numéro n'est plus attribué. Elle appelle la voisine. La voisine dit que sa mère a déménagé, il y a deux ans, sans laisser d'adresse.*"],
    ['A', "*Naia s'assoit sur le trottoir, entre la banque et une boutique de téléphones, et elle regarde ses propres mains.*"],
    ['flag', 'papiers', 1]
  ]
},

{
  id: 'ch26', phase: 3, phaseName: 'La libération', title: 'Jour 3 — Ji-eun au café',
  nodes: [
    ['bg', 'office'],
    ['A', "*Ji-eun est assise en face d'elle dans un café, agenda ouvert, montre trop grosse au poignet.*"],
    ['N', 'Naia', "— Vous m'avez fait ça."],
    ['W', 'Ji-eun', "— Moi? Je suis assistante. J'exécute."],
    ['N', 'Naia', "— Alors qui?"],
    ['A', "*Ji-eun lève les yeux. Elle sourit, très légèrement, et ça ressemble à une porte qui s'ouvre sur un paysage qu'on déteste.*"],
    ['W', 'Ji-eun', "— Vous avez un logement payé, de l'argent, du temps. Vous devriez être reconnaissante."],
    ['N', 'Naia', "— Je devrais être morte, aussi. Vous voulez que je vous remercie pour ça?"],
    ['A', "*Ji-eun referme son agenda. Elle tourne sa bague sans arrêt.*"],
    ['W', 'Ji-eun', "— Ne cherchez pas à redevenir ce que vous étiez. Ce que vous étiez n'existe plus. Personne ne vous attend, et personne ne vous croira."],
    ['N', 'Naia', "— Pourquoi vous me dites ça?"],
    ['W', 'Ji-eun', "— Parce que je suis la seule à vous le dire en face."],
    ['choice', [
      { t: 'Demander où sont les preuves. Les vrais dossiers, pas les copies.', flag: { preuve: 2, calcul: 1 } },
      { t: 'Lui demander pourquoi elle reste. Six ans, et elle n\'est jamais montée au dernier étage.', flag: { lucidite: 2, lien: 1 } },
      { t: 'Partir sans finir ton café. Elle ne mérite pas ton temps.', flag: { haine: 2 } }
    ]],
    ['A', "*Ji-eun paie les deux cafés. Elle laisse un pourboire trop gros, comme on laisse un pourboire à un endroit qu'on ne reverra pas.*"],
    ['W', 'Ji-eun', "— Un conseil gratuit. Ne cherchez pas à savoir qui il est. Vous serez plus heureuse."],
    ['A', "*Le soir, devant la porte de l'appartement, il y a une boîte avec une copie du rapport et un mot : « tu l'as écrit. C'est à toi. »*"],
    ['flag', 'rapport_copie', 2]
  ]
},

{
  id: 'ch27', phase: 3, phaseName: 'La libération', title: 'Jour 6 — La laisse',
  nodes: [
    ['bg', 'apartment'],
    ['A', "*La misère ne crie pas. Un compte refusé à dix mille wons près. Un entretien annulé. Un propriétaire qui change d'avis.*"],
    ['A', "*Et les indices. Toujours au même endroit : sous la porte, dans le courrier, dans la poche d'un manteau.*"],
    ['A', "*Un badge. Un mot de passe partiel. Le nom d'un cabinet d'avocats. Une clé USB avec des virements détournés.*"],
    ['N', 'Naia', "— Il veut que je fouille."],
    ['A', "*Elle le dit à voix haute dans l'appartement vide. C'est la première fois qu'elle se parle seule. Ça ne fait pas peur.*"],
    ['N', 'Naia', "— D'accord. On fouille."],
    ['A', "*Elle passe la nuit sur les fichiers. Les dates concordent avec la chambre. Les montants sont propres. Les signatures sont des femmes qui n'existent pas.*"],
    ['A', "*Puis un nom qu'elle n'attendait pas : Lee Yuna. Une ligne morte au milieu de chiffres vivants.*"],
    ['choice', [
      { t: 'Falsifier une signature pour obtenir le reste des dossiers.', flag: { calcul: 3, faute: 2 } },
      { t: 'Voler le badge et copier les fichiers du cabinet.', flag: { calcul: 2, faute: 2 } },
      { t: 'Tout garder sans rien commettre. Attendre.', flag: { lucidite: 2, calme: 1 } }
    ]],
    ['A', "*Ça marche. Elle entre. Elle copie. Elle sort. Sur le trottoir, ses mains tremblent comme celles d'une femme qui vient de devenir quelqu'un d'autre.*"],
    ['A', "*Le lendemain, la preuve manquante est arrivée, avec le prix : une photo d'elle, de dos, à la porte du cabinet, heure et date imprimées en bas.*"],
    ['W', 'Woo-jin', "— Tu vois le problème?"],
    ['N', 'Naia', "— Vous m'avez fait entrer là-dedans."],
    ['W', 'Woo-jin', "— Je t'ai laissé choisir. C'est pas pareil."],
    ['N', 'Naia', "— Tout ce que je fais pour vous trouver, maintenant, ça vous appartient aussi. C'est ça, le choix?"],
    ['W', 'Woo-jin', "— Ouais. C'est ça, le choix."],
    ['flag', 'laisse', 2]
  ]
},

{
  id: 'ch28', phase: 3, phaseName: 'La libération', title: 'Jour 12 — Sous la pluie',
  nodes: [
    ['bg', 'street'],
    ['A', "*Il pleut comme Séoul sait pleuvoir : par seaux, à l'oblique.*"],
    ['A', "*Naia court vers l'arrêt. Les portes du dernier bus se ferment devant elle. Le quai est vide.*"],
    ['A', "*Une berline noire s'arrête. La vitre descend de cinq centimètres.*"],
    ['W', 'Woo-jin', "— Monte."],
    ['N', 'Naia', "— Non."],
    ['W', 'Woo-jin', "— Tu vas prendre froid et t'as pas de médecin."],
    ['N', 'Naia', "— Vous savez que j'ai pas de médecin?"],
    ['W', 'Woo-jin', "— Je sais tout. Monte."],
    ['A', "*Elle reste dans la pluie. L'eau lui coule dans le cou. Elle est à deux secondes de pleurer et elle ne sait pas si c'est la fatigue ou le visage qu'elle ne voit toujours pas.*"],
    ['choice', [
      { t: 'Monter. Tu as froid. Ça ne veut pas dire que tu lui obéis.', flag: { lien: 2 } },
      { t: 'Traverser la rue sous la pluie, à pied, sans te retourner.', flag: { haine: 2, lucidite: 1 } },
      { t: 'Lui demander d\'abord où il compte t\'emporter.', flag: { calcul: 2, lucidite: 1 } }
    ]],
    ['A', "*La voiture sent le cuir et le tabac. Une serviette pliée sur le siège. Un café chaud dans un gobelet fermé.*"],
    ['W', 'Woo-jin', "— Ce soir, t'as rien mangé."],
    ['N', 'Naia', "— Vous écrivez tout?"],
    ['W', 'Woo-jin', "— Je retiens. C'est pas pareil."],
    ['N', 'Naia', "— C'est pire."],
    ['A', "*Il ne répond pas. Il augmente le chauffage de deux crans et regarde la vitre. La voiture reste devant son immeuble jusqu'à ce que la lumière du deuxième étage s'allume.*"],
    ['flag', 'pluie', 2]
  ]
},

{
  id: 'ch29', phase: 3, phaseName: 'La libération', title: 'Jour 20 — Les deux hommes',
  nodes: [
    ['bg', 'street'],
    ['A', "*Deux hommes la suivent jusqu'à son immeuble. L'un porte des chaussures de bureau, l'autre sent la bière.*"],
    ['W', 'Un homme', "— Ton téléphone."],
    ['N', 'Naia', "— Il est vieux."],
    ['W', 'Un homme', "— Ton téléphone et ton nom, sur ce papier."],
    ['A', "*Elle se souvient, très nettement, qu'on ne lui a jamais appris à se battre.*"],
    ['A', "*Une portière claque derrière eux.*"],
    ['W', 'Woo-jin', "— Elle vous a rien pris. Rentrez chez vous."],
    ['W', 'Un homme', "— On te connaît pas, toi."],
    ['W', 'Woo-jin', "— Non. Moi, je vous connais. Ton frère est en attente de jugement, et ton patron s'appelle Park."],
    ['A', "*Ils partent comme s'ils s'étaient trompés d'étage.*"],
    ['N', 'Naia', "— Vous avez de bons avocats."],
    ['W', 'Woo-jin', "— La corrompue de la rue d'à côté est à moi. Les gens l'oublient toujours."],
    ['N', 'Naia', "— Ouais. Les grands hommes oublient toujours des gens."],
    ['choice', [
      { t: 'Le remercier. Même à contrecœur. Même en le détestant.', flag: { lien: 2 } },
      { t: 'Lui demander combien de fois il a organisé ça.', flag: { lucidite: 3, haine: 1 } },
      { t: 'Partir sans dire un mot. Il ne mérite pas de te voir remercier.', flag: { haine: 2 } }
    ]],
    ['W', 'Woo-jin', "— Change de rue pour rentrer. Ils savent où tu habites."],
    ['N', 'Naia', "— Vous connaissez les gens qui me suivent."],
    ['W', 'Woo-jin', "— Bien sûr. Je suis la raison pour laquelle ils te suivent."],
    ['A', "*Il remonte dans la voiture. Naia reste sur le trottoir, vivante, sauvée, et parfaitement certaine d'une chose : le monde est mal fait.*"],
    ['flag', 'sauveur', 2]
  ]
},

{
  id: 'ch30', phase: 3, phaseName: 'La libération', title: 'Jour 35 — Le bureau',
  nodes: [
    ['bg', 'office'],
    ['A', "*Le bureau est grand et presque vide. Une lampe. Un dossier. Un cendrier en cristal. Pas de fauteuil pour elle.*"],
    ['W', 'Woo-jin', "— La police peut recevoir tout ça demain matin. Faux badge, effraction, signature falsifiée. Avec ton profil, ça fait dix ans."],
    ['N', 'Naia', "— Vous me faites chanter avec des crimes que vous m'avez fait commettre."],
    ['W', 'Woo-jin', "— Je te fais pas chanter. Je te dis ce que t'as dans les mains."],
    ['A', "*Il pousse le dossier. Sur la première page, sa mère à Séville, un jour de marché.*"],
    ['N', 'Naia', "— Ça, c'est de l'intimidation."],
    ['W', 'Woo-jin', "— Ça, c'est une photo de ta mère. La prochaine fois, c'est un dossier."],
    ['N', 'Naia', "— Vous l'avez fait surveiller?"],
    ['W', 'Woo-jin', "— J'ai fait vérifier qu'elle allait bien. C'est tout."],
    ['N', 'Naia', "— Vous mentez."],
    ['W', 'Woo-jin', "— Oui."],
    ['A', "*Il dit ça sans honte et sans plaisir. Un homme qui avoue un mensonge comme on avoue une taille de chaussures.*"],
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
    ['flag', 'chantage', 2]
  ]
},

{
  id: 'ch31', phase: 3, phaseName: 'La libération', title: 'Jour 40 — Le bord',
  nodes: [
    ['bg', 'apartment'],
    ['A', "*L'hiver arrive. L'argent finit. À l'agence, la directrice parle d'un « problème de références ».*"],
    ['A', "*Naia rentre à pied sous le givre. Elle s'assoit par terre et regarde la bouteille d'eau sur la table.*"],
    ['N', 'Naia', "— Une mère qui me croit folle. Un rapport à mon nom. Un homme que je peux pas décrire à un juge."],
    ['A', "*Elle ne bouge pas. Trois heures. Le téléphone sonne deux fois. Elle ne répond pas.*"],
    ['choice', [
      { t: 'Prendre le téléphone et appeler le seul numéro qu\'il te reste.', flag: { lien: 3 } },
      { t: 'Dormir. Demain, tu essuies les vitres et tu recommences.', flag: { choix_vie: 3, lucidite: 1 } },
      { t: 'Sortir. Marcher jusqu\'à sa grille. En finir, d\'une manière ou d\'une autre.', flag: { haine: 3 } }
    ]],
    ['A', "*La porte s'ouvre sans qu'on ait frappé. Il a une clé.*"],
    ['W', 'Woo-jin', "— Tu réponds plus."],
    ['N', 'Naia', "— J'ai rien à dire."],
    ['A', "*Il s'assoit en face d'elle, par terre, dans un costume qui coûte le loyer de la pièce. Il ne la relève pas. Il attend.*"],
    ['W', 'Woo-jin', "— J'ai passé cinq ans à préparer ta chute, et maintenant que je la regarde, ça me plaît pas."],
    ['N', 'Naia', "— Fallait y penser avant."],
    ['W', 'Woo-jin', "— Oui."],
    ['A', "*Il dit ça simplement, et ça fait plus de mal que tout le reste. Puis il se lève, va dans la cuisine, et fait chauffer de l'eau.*"],
    ['W', 'Woo-jin', "— Mange. Après, tu pourras me détester proprement."],
    ['flag', 'bord', 2]
  ]
},

{
  id: 'ch32', phase: 3, phaseName: 'La sortie', title: 'Jour 120 — Le gala',
  nodes: [
    ['bg', 'gala'],
    ['A', "*Le gala de la fondation Lee : salle des Glaces, deux mille personnes, un orchestre, et un père qui arrive toujours le dernier.*"],
    ['A', "*Naia est sortie depuis quatre mois. Elle porte une robe noire qui coûte un an de sa vie d'avant.*"],
    ['spr', 'woojin'],
    ['W', 'Woo-jin', "— Tu restes à ma droite. Tu parles à personne. Si on te demande qui tu es, tu réponds : consultante."],
    ['N', 'Naia', "— Et si on me demande depuis quand?"],
    ['W', 'Woo-jin', "— Tu regardes ta montre."],
    ['A', "*La salle est un piège à lumière. Les gens ne la regardent pas : ils la photographient mentalement.*"],
    ['spr', 'seoyeon'],
    ['W', 'Seo-yeon', "— Naia. Deux ans que je me demandais ce que tu devenais."],
    ['N', 'Naia', "— Vous m'avez vue il y a trois mois, derrière une grille."],
    ['W', 'Seo-yeon', "— J'ai vu une silhouette. Ce soir, je vois une femme. C'est différent. Et beaucoup plus dangereux pour toi."],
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
    ['W', 'Lee Jae-hyun', "— Il n'y a pas de chambre dans cette maison. Il n'y a que des portes qu'on n'ouvre pas."],
    ['bg', 'street'],
    ['A', "*Dans la voiture, il ne dit rien pendant onze minutes. Puis il prend son poignet et lit les marques de la grille comme un médecin lit une radio.*"],
    ['W', 'Woo-jin', "— Il t'a parlé."],
    ['N', 'Naia', "— Il m'a reconnue."],
    ['W', 'Woo-jin', "— Alors il faudra que tu sois plus utile qu'il ne le croit."],
    ['pov', 'Lee Woo-jin'],
    ['A', "*Woo-jin regarde la nuque de Naia et comprend une chose simple et mortelle : il n'a plus envie de la cacher. Il a envie qu'on la voie.*"],
    ['pov', null],
    ['flag', 'gala', 3]
  ]
}

);
