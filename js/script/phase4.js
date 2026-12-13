/* PHASE 4 — LA RELATION */
(window.CHAPTERS = window.CHAPTERS || []).push(

{
  id: 'ch24', phase: 4, phaseName: 'La relation', title: 'Le pistolet',
  nodes: [
    ['bg', 'hospital'],
    ['A', "*Elle est tombée dans l'escalier du métro, à sept heures du soir, sous les yeux de quarante personnes qui ont toutes regardé ailleurs.*"],
    ['A', "*Hypothermie, déshydratation, deux côtes. Le dossier dit « femme, 27 ans, sans antécédents connus ». Le dossier ne sait rien.*"],
    ['A', "*À trois heures du matin, un homme entre dans la chambre. Il porte un manteau noir et il a une main dans la poche. L'infirmière de nuit ne l'arrête pas. Il doit avoir un nom qui ouvre les portes.*"],
    ['W', 'Woo-jin', "— T'es réveillée."],
    ['N', 'Naia', "— ...Vous avez une clé pour tout."],
    ['W', 'Woo-jin', "— Oui."],
    ['A', "*Il s'assoit. Il sort la main de sa poche. Il y a quelque chose dedans, et ce n'est pas un téléphone.*"],
    ['A', "*Il regarde son propre poignet, puis la machine qui compte les battements de Naia, puis de nouveau le poignet.*"],
    ['W', 'Woo-jin', "— Trois fois. J'ai eu trois fois l'occasion de finir ça proprement."],
    ['N', 'Naia', "— Alors finissez."],
    ['W', 'Woo-jin', "— Non."],
    ['N', 'Naia', "— Pourquoi?"],
    ['A', "*Il pose l'arme sur la table de nuit, à côté du verre d'eau, comme un objet dont il ne sait plus quoi faire.*"],
    ['W', 'Woo-jin', "— Parce que je peux pas. Voilà. C'est tout. Je peux plus."],
    ['A', "*C'est la première fois qu'elle l'entend dire une chose qu'il n'a pas préparée.*"],
    ['N', 'Naia', "— Vous êtes qui, pour moi?"],
    ['W', 'Woo-jin', "— Quelqu'un qui va pas te lâcher."],
    ['N', 'Naia', "— Ça veut rien dire."],
    ['W', 'Woo-jin', "— Je sais."],
    ['choice', [
      { t: 'Lui demander de rester jusqu\'au matin.', flag: { lien: 3 } },
      { t: 'Lui demander de sortir. Tu veux dormir sans témoin.', flag: { lucidite: 2, calme: 1 } },
      { t: 'Prendre l\'arme. La poser dans ta main. Voir sa tête.', flag: { haine: 3, calcul: 1 } }
    ]],
    ['A', "*Il reste. Il reste jusqu'à ce que l'infirmière de nuit le mette dehors à six heures, et il laisse son manteau sur la chaise.*"],
    ['A', "*À cinq heures, une infirmière entre, voit le manteau sur la chaise et demande à Naia si elle veut qu'on appelle quelqu'un.*"],
    ['A', "*Naia regarde le plafond. L'infirmière attend. Le silence dure exactement le temps d'une vie qu'on pourrait encore choisir.*"],
    ['N', 'Naia', "— Non. Il dort."],
    ['A', "*L'infirmière note quelque chose, sort, et laisse la porte entrouverte. Naia la laisse comme ça jusqu'au matin.*"],
    ['A', "*Dans la poche du manteau, il y a un flacon orange, un briquet, et un papier plié avec une adresse à Busan. Elle ne le regarde pas. Elle n'est pas encore prête à savoir qu'il garde des adresses comme d'autres gardent des armes.*"],
    ['flag', 'hopital', 2]
  ]
},

{
  id: 'ch25', phase: 4, phaseName: 'La relation', title: "Ce qu'il dit quand il ment plus",
  nodes: [
    ['bg', 'apartment'], ['warm', true],
    ['A', "*Elle sort au bout de six jours. Il y a des rideaux aux fenêtres. Il y a de la nourriture dans le frigo et une couverture sur le canapé.*"],
    ['A', "*Il est là, debout dans la cuisine, en chemise, sans cravate, et il fait chauffer de l'eau comme un homme normal.*"],
    ['W', 'Woo-jin', "— Assieds-toi."],
    ['N', 'Naia', "— Vous êtes entré comment?"],
    ['W', 'Woo-jin', "— Tu m'as laissé le manteau. Les clés étaient dedans."],
    ['N', 'Naia', "— Je vous ai rien laissé du tout."],
    ['W', 'Woo-jin', "— Non. C'est vrai."],
    ['A', "*Il pose une tasse devant elle. Ses mains tremblent un peu. Il les met dans son dos.*"],
    ['W', 'Woo-jin', "— Je vais te dire un truc et après tu me jettes dehors si tu veux. Avant toi, j'ai fait des choses. Des choses que je regrette pas encore assez pour arrêter."],
    ['N', 'Naia', "— Quelles choses?"],
    ['A', "*Il y a un silence. La bouilloire siffle, et il ne l'entend pas tout de suite.*"],
    ['W', 'Woo-jin', "— Si je te le dis, tu me regardes plus jamais comme maintenant."],
    ['N', 'Naia', "— Et comment je vous regarde?"],
    ['W', 'Woo-jin', "— Comme quelqu'un qui pourrait être quelqu'un."],
    ['A', "*Naia repose la tasse. Le claquement du verre sur le bois est la seule chose vivante dans la pièce.*"],
    ['choice', [
      { t: '« Vous m\'avez repris ma vie. Vous croyez qu\'un aveu répare une vie? »', flag: { haine: 2, lucidite: 2 } },
      { t: 'Ne rien dire. Le laisser continuer à se noyer.', flag: { calcul: 2 } },
      { t: '« Vous êtes la seule personne qui soit restée. Ça compte, même si ça devrait pas. »', flag: { lien: 3 } }
    ]],
    ['W', 'Woo-jin', "— Je sais ce que je suis. Je cherche pas à ce que tu me pardonnes. Je veux juste que tu le saches : le jour où tu voudras la vérité, je te la donnerai. Pas avant. Tu choisis le jour."],
    ['N', 'Naia', "— C'est lâche."],
    ['W', 'Woo-jin', "— Ouais."],
    ['A', "*Il prend son manteau. À la porte, il s'arrête, la main sur la poignée, sans se retourner.*"],
    ['W', 'Woo-jin', "— Si je pars maintenant, je reviens plus. Dis-moi de rester."],
    ['A', "*Elle ne le dit pas. Il reste quand même. Il dort sur le canapé, dans le manteau, et il ne demande pas de couverture.*"],
    ['flag', 'aveu', 2]
  ]
},

{
  id: 'ch26', phase: 4, phaseName: 'La relation', title: 'Ce qui commence',
  nodes: [
    ['bg', 'apartment'], ['warm', true],
    ['A', "*La première semaine, ils ne se touchent pas. Ils se croisent dans une cuisine de deux mètres carrés et chacun s'excuse comme si le sol appartenait à l'autre.*"],
    ['A', "*La deuxième semaine, il dort sur le canapé et se réveille avec le dos bloqué. Elle rit. Il la regarde rire comme on regarde un feu qu'on n'a pas allumé.*"],
    ['A', "*La troisième semaine, elle lui prend une cigarette des mains et tire une taffe. Il ne dit rien. Sa main reste en l'air une seconde de trop.*"],
    ['W', 'Woo-jin', "— Tu vas me détester encore longtemps?"],
    ['N', 'Naia', "— Jusqu'à ce que je comprenne pourquoi vous êtes resté."],
    ['W', 'Woo-jin', "— Tu le sais déjà."],
    ['N', 'Naia', "— Dites-le quand même."],
    ['A', "*Il s'approche. Il ne l'embrasse pas. Il pose son front contre le sien et il respire, lentement, comme un homme qui remonte d'une apnée de cinq ans.*"],
    ['W', 'Woo-jin', "— Parce que t'es la seule personne qui m'ait jamais demandé si j'avais mal."],
    ['A', "*Elle ne bouge pas. Elle entend son propre cœur et elle déteste ce qu'il fait. Elle voudrait que ce soit de la peur. Ce n'est pas de la peur.*"],
    ['choice', [
      { t: "L'embrasser. Tu choisis. Pour une fois, c'est toi.", flag: { lien: 3, choix_vie: 1 } },
      { t: 'Le repousser. Pas encore. Peut-être jamais.', flag: { lucidite: 2, calme: 1 } },
      { t: 'Lui prendre la main et ne rien dire.', flag: { lien: 2 } }
    ]],
    ['A', "*Ce qui se passe après ne se raconte pas. Ça se passe dans le noir, avec des mains qui demandent la permission, et un homme qui dit « tu me dis si » et qui attend la réponse comme si elle venait de décider du monde.*"],
    ['A', "*Au matin, il est réveillé avant elle, assis au bord du lit, et il la regarde comme un homme qui vient de signer un papier qu'il ne peut plus déchirer.*"],
    ['N', 'Naia', "— Vous regrettez?"],
    ['W', 'Woo-jin', "— Non. C'est ça, le problème."],
    ['A', "*Il lui prend le poignet. Il regarde les marques de la grille, celles qu'elle cache depuis cinq ans, et il les embrasse, une par une, comme un homme qui demande pardon sans le dire.*"],
    ['A', "*Naia retire sa main. Puis elle la remet. C'est la chose la plus courageuse et la plus idiote qu'elle fera de sa vie.*"],
    ['flag', 'relation', 3]
  ]
},

{
  id: 'ch27', phase: 4, phaseName: 'La relation', title: 'Deux mois',
  nodes: [
    ['bg', 'office'], ['warm', true],
    ['A', "*Deux mois. Un homme qui dort dans un appartement de deux pièces et qui conduit une berline noire le matin comme s'il allait au bureau.*"],
    ['A', "*Il ne parle plus de son passé. Elle non plus. Ils ont mis une couverture sur le sujet et ils s'assoient dessus tous les deux.*"],
    ['A', "*Il y a des signes. Toujours. La poignée de porte qu'il vérifie deux fois. La façon de compter les tasses. Une phrase, une nuit, entre deux respirations : « quatorze minutes, c'est long ».*"],
    ['A', "*Naia met ça sur le compte des hommes riches. Elle a tort.*"],
    ['W', 'Woo-jin', "— Ji-eun a démissionné."],
    ['N', 'Naia', "— Elle a bien fait."],
    ['W', 'Woo-jin', "— Elle a laissé un dossier en partant. Sur mon père, sur le conseil, sur ce qu'on a fait à ta carrière."],
    ['N', 'Naia', "— Et sur Yuna?"],
    ['A', "*Un silence. Le briquet reste fermé dans sa main.*"],
    ['W', 'Woo-jin', "— Sur Yuna, il y a rien. C'est ça qui est bizarre. La femme qui a lu ce dossier est morte depuis cinq ans et personne n'a jamais relu une seule ligne."],
    ['A', "*Naia se souvient d'une phrase, au début, prononcée dans le filtre : « elle s'est détruite elle-même ». Elle ne l'a jamais crue. Elle n'a jamais eu le loisir de ne pas la croire non plus.*"],
    ['choice', [
      { t: 'Lui demander de te montrer le dossier entier. Tout. Sans retirer les pages.', flag: { preuve: 3, lucidite: 2 } },
      { t: 'Ne pas remuer. Tu as enfin quelque chose à perdre.', flag: { lien: 2, calme: 1 } },
      { t: 'Appeler Ji-eun. Seule. Sans lui dire.', flag: { calcul: 2, preuve: 2 } }
    ]],
    ['A', "*Il lui donne le dossier. Il le pose sur la table, ouvre la chemise, et s'écarte. Il ne reste pas dans la pièce. C'est la première fois qu'il la laisse seule avec quelque chose qu'il ne contrôle pas.*"],
    ['A', "*En haut de la pile, il y a un rapport médical au nom de Lee Yuna. Date de décès : il y a sept ans. Une ligne pour le corps, une ligne pour la voiture, et une ligne qui ne devrait pas exister : un versement mensuel, toujours actif, depuis six ans.*"],
    ['flag', 'dossier2', 2]
  ]
},

{
  id: 'ch27b', phase: 4, phaseName: 'La relation', title: 'Deux nuits',
  nodes: [
    ['bg', 'suite'],
    ['A', "*Il y a des nuits qui ne se racontent pas et des matins qui racontent tout.*"],
    ['A', "*À quatre heures, Naia dort sur le ventre, un bras hors du drap, et la ville continue de briller derrière la vitre comme si rien n'avait été décidé.*"],
    ['pov', 'Lee Woo-jin'],
    ['A', "*Woo-jin ne dort pas. Il regarde le dos de Naia et il pense à la chambre blanche avec une honte qui n'a plus rien à voir avec le remords.*"],
    ['A', "*Elle respire. Il compte. Il s'arrête à quarante : après, c'est encore le protocole.*"],
    ['N', 'Naia', "— Tu comptes encore."],
    ['W', 'Woo-jin', "— Non."],
    ['N', 'Naia', "— Tu comptais."],
    ['A', "*Il pose la main sur le drap, à un doigt de sa hanche. Il ne la touche pas. Il demande la permission avec un silence, et elle répond en reculant d'un centimètre dans sa main.*"],
    ['A', "*Ce qui suit appartient à la nuit : une bouche sur une épaule, un prénom dit trop bas, deux corps qui ne cherchent plus de traduction. Le reste, la ville s'en occupe.*"],
    ['A', "*Plus tard, elle dort, et il reste éveillé, la main à plat sur la poitrine, à écouter son propre cœur comme un truc emprunté.*"],
    ['pov', null],
    ['choice', [
      { t: "Lui dire : « Si tu me trompes, je le saurai avant toi. »", flag: { haine: 1, lucidite: 2 } },
      { t: "« Il faudra que tu choisisses entre moi et la maison. »", flag: { lien: 2, calcul: 1 } },
      { t: 'Ne rien promettre. Prendre son bras et te rendormir.', flag: { calme: 2 } }
    ]],
    ['bg', 'apartment'],
    ['A', "*À sept heures, son téléphone sonne. Seo-yeon. Trois appels, puis deux lignes : « Ton père sait. Il veut la voir seule. »*"],
    ['N', 'Naia', "— Seo-yeon dit que ton père veut me voir."],
    ['W', 'Woo-jin', "— Elle dit ça depuis dix ans. Elle a toujours raison. C'est le problème."],
    ['W', 'Woo-jin', "— Tu y vas pas seule."],
    ['N', 'Naia', "— J'irai quand j'aurai de quoi parler. Pas avant."],
    ['A', "*Il s'habille sans un mot. Il ne la suit pas. Il reste assis sur le bord du lit, une cigarette éteinte entre les doigts, et il attend qu'elle ait fini de décider du monde.*"],
    ['pov', 'Lee Woo-jin'],
    ['A', "*Six cigarettes. Il écrase chacune sous son talon. À la septième, il ne l'allume pas : il la garde entre ses doigts comme une chose qu'il peut encore choisir de ne pas faire.*"],
    ['W', 'Woo-jin', "— Une semaine. Après, j'y vais avec toi, que tu veuilles ou non."],
    ['pov', null],
    ['flag', 'nuits', 3]
  ]
},

{
  id: 'ch27c', phase: 4, phaseName: 'La relation', title: 'Deux lignes',
  nodes: [
    ['bg', 'apartment'],
    ['A', "*Elle a mal au cœur depuis dix jours. Elle met ça sur le compte du café, du tabac, de l'homme qui fume à la fenêtre.*"],
    ['A', "*Le test coûte trois mille wons et donne sa réponse en quatre-vingt-dix secondes. Elle le fait dans les toilettes d'une pharmacie, assise sur un siège en plastique, avec la porte qui ne ferme pas.*"],
    ['A', "*Deux lignes.*"],
    ['N', 'Naia', "— ...Non."],
    ['A', "*Elle s'assoit sur le rebord de la baignoire de l'appartement et reste là jusqu'à ce que l'eau chaude devienne froide.*"],
    ['A', "*Le calcul est simple et il ne donne rien. Deux mois avec lui. Une nuit, avant, dans le noir, avec l'odeur du gaz et un homme qui tremblait. Elle ne connaît pas le visage de cet homme. Elle ne sait pas s'il vit encore, s'il l'a oubliée, s'il pense à elle le soir.*"],
    ['A', "*Elle ne sait pas qui est le père. C'est une phrase qu'elle n'arrive pas à penser en entier, alors elle la dit à voix haute, une fois, dans la salle de bain vide.*"],
    ['choice', [
      { t: 'Le lui dire. Ce soir. Tout de suite.', flag: { lien: 2, lucidite: 1 } },
      { t: 'Le garder pour toi. Décider seule. C\'est ton corps.', flag: { calcul: 3, lucidite: 2 } },
      { t: 'Ne rien décider pendant trois jours. Tu as le droit à trois jours.', flag: { calme: 2 } }
    ]],
    ['A', "*Il rentre à neuf heures avec du pain et deux bouteilles d'eau, et il s'arrête au milieu du couloir parce qu'elle est assise dans le noir.*"],
    ['W', 'Woo-jin', "— Qu'est-ce qu'il y a?"],
    ['N', 'Naia', "— Rien. J'ai mal au cœur."],
    ['A', "*Il pose les courses. Il s'accroupit devant elle, prend son pouls comme un homme qui a appris ça dans une autre vie, et il ne comprend pas encore. Il va comprendre dans deux secondes.*"],
    ['W', 'Woo-jin', "— ...Depuis quand?"],
    ['N', 'Naia', "— Dix jours."],
    ['A', "*Il ne dit rien. Sa main reste sur son poignet. Pour la première fois depuis cinq ans, Lee Woo-jin a l'air d'un homme qui ne sait pas quoi faire de ses mains.*"],
    ['N', 'Naia', "— Je vais pas te demander ce que tu veux. Tu dirais rien."],
    ['W', 'Woo-jin', "— Je dirais la vérité. C'est pire."],
    ['A', "*Il reste accroupi devant elle, la main sur son poignet, et la ville continue de faire du bruit derrière la vitre.*"],
    ['W', 'Woo-jin', "— J'ai passé des années à décider de la vie des gens. Là, je décide plus. Dis-moi juste quand tu décides."],
    ['N', 'Naia', "— Et si je décidais de savoir qui c'est?"],
    ['A', "*Il la regarde. Il ne répond pas. Il a la réponse dans la gorge et il ne la dit pas, et Naia voit, pour la première fois, quelque chose qu'elle n'a jamais vu chez lui : la peur.*"],
    ['flag', 'enceinte', 3]
  ]
}

);
