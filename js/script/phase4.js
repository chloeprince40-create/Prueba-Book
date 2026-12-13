/* PHASE 4 — LA RELATION, JOUR PAR JOUR */
(window.CHAPTERS = window.CHAPTERS || []).push(

{
  id: 'ch33', phase: 4, phaseName: 'La relation', title: 'Jour 1 — L\'escalier du métro',
  nodes: [
    ['bg', 'hospital'],
    ['A', "*Elle est tombée dans l'escalier du métro, à sept heures du soir, sous les yeux de quarante personnes qui ont toutes regardé ailleurs.*"],
    ['A', "*Hypothermie, déshydratation, deux côtes. Le dossier dit « femme, 27 ans, sans antécédents connus ». Le dossier ne sait rien.*"],
    ['A', "*À trois heures du matin, un homme entre. Manteau noir, une main dans la poche. L'infirmière ne l'arrête pas.*"],
    ['W', 'Woo-jin', "— T'es réveillée."],
    ['N', 'Naia', "— ...Vous avez une clé pour tout."],
    ['W', 'Woo-jin', "— Oui."],
    ['A', "*Il s'assoit. Il sort la main de sa poche. Il y a quelque chose dedans, et ce n'est pas un téléphone.*"],
    ['W', 'Woo-jin', "— Trois fois. J'ai eu trois fois l'occasion de finir ça proprement."],
    ['N', 'Naia', "— Alors finissez."],
    ['W', 'Woo-jin', "— Non."],
    ['N', 'Naia', "— Pourquoi?"],
    ['A', "*Il pose l'arme sur la table de nuit, à côté du verre d'eau, comme un objet dont il ne sait plus quoi faire.*"],
    ['W', 'Woo-jin', "— Parce que je peux pas. Voilà. C'est tout. Je peux plus."],
    ['N', 'Naia', "— Vous êtes qui, pour moi?"],
    ['W', 'Woo-jin', "— Quelqu'un qui va pas te lâcher."],
    ['choice', [
      { t: 'Lui demander de rester jusqu\'au matin.', flag: { lien: 3 } },
      { t: 'Lui demander de sortir. Tu veux dormir sans témoin.', flag: { lucidite: 2, calme: 1 } },
      { t: 'Prendre l\'arme. La poser dans ta main. Voir sa tête.', flag: { haine: 3, calcul: 1 } }
    ]],
    ['A', "*Il reste jusqu'à ce que l'infirmière le mette dehors à six heures. Il laisse son manteau sur la chaise.*"],
    ['N', 'Naia', "— Non. Il dort. Il peut rester."],
    ['A', "*L'infirmière note quelque chose, sort, et laisse la porte entrouverte. Dans la poche du manteau : un flacon orange, un briquet, et un papier plié avec une adresse à Busan.*"],
    ['flag', 'hopital', 2]
  ]
},

{
  id: 'ch34', phase: 4, phaseName: 'La relation', title: 'Jour 7 — La cuisine',
  nodes: [
    ['bg', 'apartment'], ['warm', true],
    ['A', "*Des rideaux aux fenêtres. De la nourriture dans le frigo. Une couverture sur le canapé.*"],
    ['A', "*Il est dans la cuisine, en chemise, sans cravate, et il fait chauffer de l'eau comme un homme normal.*"],
    ['W', 'Woo-jin', "— Assieds-toi."],
    ['N', 'Naia', "— Vous êtes entré comment?"],
    ['W', 'Woo-jin', "— Tu m'as laissé le manteau. Les clés étaient dedans."],
    ['N', 'Naia', "— Je vous ai rien laissé du tout."],
    ['W', 'Woo-jin', "— Non. C'est vrai."],
    ['A', "*Il pose une tasse devant elle. Ses mains tremblent un peu. Il les met dans son dos.*"],
    ['W', 'Woo-jin', "— Avant toi, j'ai fait des choses. Des choses que je regrette pas encore assez pour arrêter."],
    ['N', 'Naia', "— Quelles choses?"],
    ['W', 'Woo-jin', "— Si je te le dis, tu me regardes plus jamais comme maintenant."],
    ['N', 'Naia', "— Et comment je vous regarde?"],
    ['W', 'Woo-jin', "— Comme quelqu'un qui pourrait être quelqu'un."],
    ['choice', [
      { t: '« Vous m\'avez repris ma vie. Vous croyez qu\'un aveu répare une vie? »', flag: { haine: 2, lucidite: 2 } },
      { t: 'Ne rien dire. Le laisser continuer à se noyer.', flag: { calcul: 2 } },
      { t: '« Vous êtes la seule personne qui soit restée. Ça compte, même si ça devrait pas. »', flag: { lien: 3 } }
    ]],
    ['W', 'Woo-jin', "— Le jour où tu voudras la vérité, je te la donnerai. Pas avant. Tu choisis le jour."],
    ['N', 'Naia', "— C'est lâche."],
    ['W', 'Woo-jin', "— Ouais."],
    ['A', "*Il prend son manteau. À la porte, il s'arrête, la main sur la poignée.*"],
    ['W', 'Woo-jin', "— Si je pars maintenant, je reviens plus. Dis-moi de rester."],
    ['A', "*Elle ne le dit pas. Il reste quand même. Il dort sur le canapé, dans le manteau, sans couverture.*"],
    ['flag', 'aveu', 2]
  ]
},

{
  id: 'ch35', phase: 4, phaseName: 'La relation', title: 'Jour 14 — Le canapé',
  nodes: [
    ['bg', 'apartment'], ['warm', true],
    ['A', "*Ils se croisent dans une cuisine de deux mètres carrés et chacun s'excuse comme si le sol appartenait à l'autre.*"],
    ['W', 'Woo-jin', "— Tu prends le café?"],
    ['N', 'Naia', "— Je prends le café."],
    ['W', 'Woo-jin', "— J'ai fait du café."],
    ['N', 'Naia', "— Je vois."],
    ['A', "*Il pousse la tasse de deux centimètres. Elle la prend. Leurs doigts se touchent une seconde. Aucun des deux ne retire sa main tout de suite.*"],
    ['A', "*Il dort sur le canapé et se réveille avec le dos bloqué. Elle rit. Il la regarde rire comme on regarde un feu qu'on n'a pas allumé.*"],
    ['N', 'Naia', "— Vous avez mal?"],
    ['W', 'Woo-jin', "— Non."],
    ['N', 'Naia', "— Vous mentez."],
    ['W', 'Woo-jin', "— Un peu."],
    ['A', "*Elle lui prend une cigarette des mains et tire une taffe. Il ne dit rien. Sa main reste en l'air une seconde de trop.*"],
    ['choice', [
      { t: 'Lui dire de dormir dans le lit. Le canapé, c\'est fini.', flag: { lien: 3 } },
      { t: 'Fumer ta cigarette et le laisser sur le canapé. Une semaine de plus.', flag: { calcul: 2, lucidite: 1 } },
      { t: 'Lui demander de partir. Tu as besoin de la pièce vide.', flag: { haine: 2, calme: 1 } }
    ]],
    ['W', 'Woo-jin', "— Tu vas me détester encore longtemps?"],
    ['N', 'Naia', "— Jusqu'à ce que je comprenne pourquoi vous êtes resté."],
    ['W', 'Woo-jin', "— Tu le sais déjà."],
    ['N', 'Naia', "— Dites-le quand même."],
    ['W', 'Woo-jin', "— Parce que t'es la seule personne qui m'ait jamais demandé si j'avais mal."],
    ['flag', 'canape', 2]
  ]
},

{
  id: 'ch36', phase: 4, phaseName: 'La relation', title: 'Jour 21 — Le front',
  nodes: [
    ['bg', 'apartment'], ['warm', true],
    ['A', "*Il s'approche. Il ne l'embrasse pas. Il pose son front contre le sien et il respire lentement, comme un homme qui remonte d'une apnée de cinq ans.*"],
    ['N', 'Naia', "— ...Vous sentez le tabac."],
    ['W', 'Woo-jin', "— Désolé."],
    ['N', 'Naia', "— J'ai pas dit que c'était mauvais."],
    ['A', "*Il recule d'un centimètre. Il attend. Elle voit sa pomme d'Adam monter et descendre deux fois.*"],
    ['N', 'Naia', "— Vous attendez quoi?"],
    ['W', 'Woo-jin', "— Que tu me dises oui."],
    ['N', 'Naia', "— À quoi?"],
    ['W', 'Woo-jin', "— À tout."],
    ['A', "*Elle pose la main sur sa poitrine, à plat, et elle sent le cœur qui bat trop vite et trop mal.*"],
    ['N', 'Naia', "— Votre cœur."],
    ['W', 'Woo-jin', "— Il fait ça quand t'es près."],
    ['N', 'Naia', "— Ça devrait m'inquiéter?"],
    ['W', 'Woo-jin', "— Ça devrait te faire partir."],
    ['choice', [
      { t: "L'embrasser. Tu choisis. Pour une fois, c'est toi.", flag: { lien: 3, choix_vie: 1 } },
      { t: 'Le repousser. Pas encore. Peut-être jamais.', flag: { lucidite: 2, calme: 1 } },
      { t: 'Lui prendre la main et ne rien dire.', flag: { lien: 2 } }
    ]],
    ['A', "*Ce qui se passe après ne se raconte pas. Ça se passe dans le noir, avec des mains qui demandent la permission, et un homme qui dit « tu me dis si » et qui attend la réponse comme si elle décidait du monde.*"],
    ['A', "*Au matin, il est réveillé avant elle, assis au bord du lit, et il la regarde comme un homme qui vient de signer un papier qu'il ne peut plus déchirer.*"],
    ['N', 'Naia', "— Vous regrettez?"],
    ['W', 'Woo-jin', "— Non. C'est ça, le problème."],
    ['flag', 'relation', 3]
  ]
},

{
  id: 'ch37', phase: 4, phaseName: 'La relation', title: 'Jour 30 — Le dossier',
  nodes: [
    ['bg', 'office'], ['warm', true],
    ['A', "*Deux mois. Un homme qui dort dans un appartement de deux pièces et qui conduit une berline noire le matin comme s'il allait au bureau.*"],
    ['A', "*Il y a des signes. La poignée qu'il vérifie deux fois. La façon de compter les tasses. Une phrase, une nuit : « quatorze minutes, c'est long ».*"],
    ['W', 'Woo-jin', "— Ji-eun a démissionné."],
    ['N', 'Naia', "— Elle a bien fait."],
    ['W', 'Woo-jin', "— Elle a laissé un dossier. Sur mon père, sur le conseil, sur ce qu'on a fait à ta carrière."],
    ['N', 'Naia', "— Et sur Yuna?"],
    ['A', "*Un silence. Le briquet reste fermé dans sa main.*"],
    ['W', 'Woo-jin', "— Sur Yuna, il y a rien. C'est ça qui est bizarre. La femme qui a lu ce dossier est morte depuis cinq ans et personne n'a relu une seule ligne."],
    ['N', 'Naia', "— Vous l'avez relu?"],
    ['W', 'Woo-jin', "— J'ai pas pu."],
    ['choice', [
      { t: 'Lui demander de te montrer le dossier entier. Tout.', flag: { preuve: 3, lucidite: 2 } },
      { t: 'Ne pas remuer. Tu as enfin quelque chose à perdre.', flag: { lien: 2, calme: 1 } },
      { t: 'Appeler Ji-eun. Seule. Sans lui dire.', flag: { calcul: 2, preuve: 2 } }
    ]],
    ['A', "*Il lui donne le dossier. Il le pose sur la table, ouvre la chemise, et s'écarte. C'est la première fois qu'il la laisse seule avec quelque chose qu'il ne contrôle pas.*"],
    ['A', "*En haut de la pile : un rapport médical au nom de Lee Yuna. Date de décès : il y a sept ans. Et une ligne qui ne devrait pas exister : un versement mensuel, toujours actif.*"],
    ['flag', 'dossier2', 2]
  ]
},

{
  id: 'ch38', phase: 4, phaseName: 'La relation', title: 'Jour 45 — Deux nuits',
  nodes: [
    ['bg', 'suite'],
    ['A', "*Il y a des nuits qui ne se racontent pas et des matins qui racontent tout.*"],
    ['A', "*À quatre heures, Naia dort sur le ventre, un bras hors du drap, et la ville continue de briller.*"],
    ['pov', 'Lee Woo-jin'],
    ['A', "*Woo-jin ne dort pas. Il regarde le dos de Naia et il pense à la chambre avec une honte qui n'a plus rien à voir avec le remords.*"],
    ['A', "*Elle respire. Il compte. Il s'arrête à quarante : après, c'est encore le protocole.*"],
    ['N', 'Naia', "— Tu comptes encore."],
    ['W', 'Woo-jin', "— Non."],
    ['N', 'Naia', "— Tu comptais."],
    ['A', "*Il pose la main sur le drap, à un doigt de sa hanche. Il ne la touche pas. Il demande la permission avec un silence, et elle répond en reculant d'un centimètre dans sa main.*"],
    ['A', "*Ce qui suit appartient à la nuit : une bouche sur une épaule, un prénom dit trop bas, deux corps qui ne cherchent plus de traduction.*"],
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
    ['A', "*Il reste assis sur le bord du lit, une cigarette éteinte entre les doigts, et il attend qu'elle ait fini de décider du monde.*"],
    ['flag', 'nuits', 3]
  ]
},

{
  id: 'ch38b', phase: 4, phaseName: 'La relation', title: 'Jour 44 — La main',
  nodes: [
    ['bg', 'apartment'], ['warm', true],
    ['A', "*Il rentre avec un sac de pharmacie et le pose sur la table sans un mot. Dedans : des cachets contre les nausées, des biscuits secs, une eau minérale.*"],
    ['N', 'Naia', "— Qui t'a dit?"],
    ['W', 'Woo-jin', "— Personne. Je regarde."],
    ['N', 'Naia', "— Tu regardes quoi?"],
    ['W', 'Woo-jin', "— Que tu manges plus le matin. Que tu bois de l'eau au lieu du café. Que tu t'assois quand tu crois que je vois pas."],
    ['A', "*Naia regarde le sac. Elle devrait avoir peur. Elle a honte, et c'est pire.*"],
    ['N', 'Naia', "— Tu sais ce que ça veut dire?"],
    ['W', 'Woo-jin', "— Je sais compter."],
    ['A', "*Il sort un sachet de biscuits, l'ouvre, en pose un devant elle. Puis il s'assoit en face, les mains à plat sur la table.*"],
    ['W', 'Woo-jin', "— Mange un biscuit."],
    ['N', 'Naia', "— Tu me donnes des ordres?"],
    ['W', 'Woo-jin', "— Je te donne un biscuit. C'est différent."],
    ['N', 'Naia', "— C'est différent depuis quand?"],
    ['W', 'Woo-jin', "— Depuis que j'ai plus envie de te voir mourir."],
    ['choice', [
      { t: 'Manger le biscuit. Lentement. En le regardant.', flag: { lien: 2, calme: 1 } },
      { t: 'Lui demander ce qu\'il fera quand l\'enfant sera là.', flag: { lucidite: 2, lien: 1 } },
      { t: 'Pousser le biscuit vers lui. « Mange-le toi-même. »', flag: { haine: 2, calcul: 1 } }
    ]],
    ['A', "*Elle en mange trois. Il ne dit rien. Il range le sac dans le placard, à hauteur de ses yeux pour qu'elle n'ait pas à se baisser.*"],
    ['N', 'Naia', "— Tu as pensé à tout."],
    ['W', 'Woo-jin', "— J'ai pensé à ça. Le reste, je sais pas."],
    ['A', "*Le soir, elle le trouve endormi sur le canapé, la main ouverte sur le ventre d'un coussin, comme s'il apprenait un geste.*"],
    ['flag', 'pharmacie', 2]
  ]
},

{
  id: 'ch39', phase: 4, phaseName: 'La relation', title: 'Jour 46 — Deux lignes',
  nodes: [
    ['bg', 'apartment'],
    ['A', "*Elle a mal au cœur depuis dix jours. Elle met ça sur le compte du café, du tabac, de l'homme qui fume à la fenêtre.*"],
    ['A', "*Le test coûte trois mille wons et donne sa réponse en quatre-vingt-dix secondes. Elle le fait dans les toilettes d'une pharmacie, avec la porte qui ne ferme pas.*"],
    ['A', "*Deux lignes.*"],
    ['N', 'Naia', "— ...Non."],
    ['A', "*Elle s'assoit sur le rebord de la baignoire et reste là jusqu'à ce que l'eau chaude devienne froide.*"],
    ['A', "*Le calcul est simple et il ne donne rien. Deux mois avec lui. Une nuit, avant, dans le noir, avec l'odeur du gaz et un homme qui tremblait. Elle ne connaît pas le visage de cet homme.*"],
    ['N', 'Naia', "— Je sais pas qui est le père."],
    ['A', "*Elle le dit à voix haute, une fois, dans la salle de bain vide, et la phrase reste accrochée au carrelage.*"],
    ['choice', [
      { t: 'Le lui dire. Ce soir. Tout de suite.', flag: { lien: 2, lucidite: 1 } },
      { t: 'Le garder pour toi. Décider seule. C\'est ton corps.', flag: { calcul: 3, lucidite: 2 } },
      { t: 'Ne rien décider pendant trois jours. Tu as le droit à trois jours.', flag: { calme: 2 } }
    ]],
    ['A', "*Il rentre à neuf heures avec du pain et deux bouteilles d'eau, et il s'arrête au milieu du couloir parce qu'elle est assise dans le noir.*"],
    ['W', 'Woo-jin', "— Qu'est-ce qu'il y a?"],
    ['N', 'Naia', "— Rien. J'ai mal au cœur."],
    ['A', "*Il s'accroupit, prend son pouls comme un homme qui a appris ça dans une autre vie, et il ne comprend pas encore. Il va comprendre dans deux secondes.*"],
    ['W', 'Woo-jin', "— ...Depuis quand?"],
    ['N', 'Naia', "— Dix jours."],
    ['N', 'Naia', "— Et si je décidais de savoir qui c'est?"],
    ['A', "*Il la regarde. Il ne répond pas. Il a la réponse dans la gorge, et Naia voit, pour la première fois, quelque chose qu'elle n'a jamais vu chez lui : la peur.*"],
    ['flag', 'enceinte', 3]
  ]
}

);
