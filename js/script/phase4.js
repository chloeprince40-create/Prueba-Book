/* PHASE 4 — LA RELATION */
(window.CHAPTERS = window.CHAPTERS || []).push(

{
  id: 'ch24', phase: 4, phaseName: 'La relation', title: 'Le pistolet',
  nodes: [
    ['bg', 'hospital'],
    ['A', "*Elle est tombée dans l\'escalier du métro, à sept heures du soir, sous les yeux de quarante personnes qui ont toutes regardé ailleurs.*"],
    ['A', "*Hypothermie, déshydratation, deux côtes. Le dossier dit « femme, 27 ans, sans antécédents connus ». Le dossier ne sait rien.*"],
    ['A', "*À trois heures du matin, un homme entre dans la chambre. Il porte un manteau noir et il a une main dans la poche.*"],
    ['W', 'Woo-jin', "— T\'es réveillée."],
    ['N', 'Naia', "— ...Vous avez une clé pour tout."],
    ['W', 'Woo-jin', "— Oui."],
    ['A', "*Il s\'assoit. Il sort la main de sa poche. Il y a quelque chose dedans, et ce n\'est pas un téléphone.*"],
    ['A', "*Il regarde son propre poignet, puis la machine qui compte les battements de Naia, puis de nouveau le poignet.*"],
    ['W', 'Woo-jin', "— Trois fois. J\'ai eu trois fois l\'occasion de finir ça proprement."],
    ['N', 'Naia', "— Alors finissez."],
    ['W', 'Woo-jin', "— Non."],
    ['N', 'Naia', "— Pourquoi?"],
    ['A', "*Il pose l\'arme sur la table de nuit, à côté du verre d\'eau, comme un objet dont il ne sait plus quoi faire.*"],
    ['W', 'Woo-jin', "— Parce que je peux pas. Voilà. C\'est tout. Je peux plus."],
    ['A', "*C\'est la première fois qu\'elle l\'entend dire une chose qu\'il n\'a pas préparée.*"],
    ['choice', [
      { t: 'Lui demander de rester jusqu\'au matin.', flag: { lien: 3 } },
      { t: 'Lui demander de sortir. Tu veux dormir sans témoin.', flag: { lucidite: 2, calme: 1 } },
      { t: 'Prendre l\'arme. La poser dans ta main. Voir sa tête.', flag: { haine: 3, calcul: 1 } }
    ]],
    ['A', "*Il reste. Il reste jusqu\'à ce que l\'infirmière de nuit le mette dehors à six heures, et il laisse son manteau sur la chaise.*"],
    ['A', "*À cinq heures, une infirmière entre, voit le manteau sur la chaise et demande à Naia si elle veut qu'on appelle quelqu'un.*"],
    ['A', "*Naia regarde le plafond. L'infirmière attend. Le silence dure exactement le temps d'une vie qu'on pourrait encore choisir.*"],
    ['N', 'Naia', "— Non. Il dort."],
    ['A', "*L'infirmière note quelque chose, sort, et laisse la porte entrouverte. Naia la laisse comme ça jusqu'au matin.*"],
    ['flag', 'hopital', 2]
  ]
},

{
  id: 'ch25', phase: 4, phaseName: 'La relation', title: 'Ce qu\'il dit quand il ment plus',
  nodes: [
    ['bg', 'apartment'], ['warm', true],
    ['A', "*Elle sort au bout de six jours. Il y a des rideaux aux fenêtres. Il y a de la nourriture dans le frigo et une couverture sur le canapé.*"],
    ['A', "*Il est là, debout dans la cuisine, en chemise, sans cravate, et il fait chauffer de l\'eau comme un homme normal.*"],
    ['W', 'Woo-jin', "— Assieds-toi."],
    ['N', 'Naia', "— Vous êtes entré comment?"],
    ['W', 'Woo-jin', "— Tu m\'as laissé le manteau. Les clés étaient dedans."],
    ['N', 'Naia', "— Je vous ai rien laissé du tout."],
    ['W', 'Woo-jin', "— Non. C\'est vrai."],
    ['A', "*Il pose une tasse devant elle. Ses mains tremblent un peu. Il les met dans son dos.*"],
    ['W', 'Woo-jin', "— Je vais te dire un truc et après tu me jettes dehors si tu veux. La chambre, le protocole, les tests. Je te tuais pas. Je te gardais."],
    ['N', 'Naia', "— C\'est quoi la différence?"],
    ['W', 'Woo-jin', "— Que j\'ai menti à tout le monde, y compris à moi. Je disais que je te haïssais. Je descendais à trois heures du matin pour te regarder respirer."],
    ['A', "*Naia repose la tasse. Le claquement du verre sur le bois est la seule chose vivante dans la pièce.*"],
    ['choice', [
      { t: '« Vous m\'avez pris cinq ans. Vous croyez qu\'un aveu répare cinq ans? »', flag: { haine: 2, lucidite: 2 } },
      { t: 'Ne rien dire. Le laisser continuer à se noyer.', flag: { calcul: 2 } },
      { t: '« Vous m\'avez pris cinq ans, et vous êtes la seule personne qui soit restée. »', flag: { lien: 3 } }
    ]],
    ['W', 'Woo-jin', "— Je sais ce que je suis. Je cherche pas à ce que tu me pardonnes. Je veux juste que tu le saches."],
    ['A', "*Il prend son manteau. À la porte, il s\'arrête, la main sur la poignée, sans se retourner.*"],
    ['W', 'Woo-jin', "— Si je pars maintenant, je reviens plus. Dis-moi de rester."],
    ['flag', 'aveu', 2]
  ]
},

{
  id: 'ch26', phase: 4, phaseName: 'La relation', title: 'Ce qui commence',
  nodes: [
    ['bg', 'apartment'], ['warm', true],
    ['A', "*Elle ne dit rien. Il reste quand même.*"],
    ['A', "*La première semaine, ils ne se touchent pas. Ils se croisent dans une cuisine de deux mètres carrés et chacun s\'excuse comme si le sol appartenait à l\'autre.*"],
    ['A', "*La deuxième semaine, il dort sur le canapé et se réveille avec le dos bloqué. Elle rit. Il la regarde rire comme on regarde un feu qu\'on n\'a pas allumé.*"],
    ['A', "*La troisième semaine, elle lui prend une cigarette des mains et tire une taffe. Il ne dit rien. Sa main reste en l\'air une seconde de trop.*"],
    ['W', 'Woo-jin', "— Tu vas me détester encore longtemps?"],
    ['N', 'Naia', "— Jusqu\'à ce que je comprenne pourquoi vous êtes resté."],
    ['W', 'Woo-jin', "— Tu le sais déjà."],
    ['N', 'Naia', "— Dites-le quand même."],
    ['A', "*Il s\'approche. Il ne l\'embrasse pas. Il pose son front contre le sien et il respire, lentement, comme un homme qui remonte d\'une apnée de cinq ans.*"],
    ['W', 'Woo-jin', "— Parce que t\'es la seule personne qui m\'ait jamais demandé si j\'avais mal."],
    ['choice', [
      { t: 'L\'embrasser. Tu choisis. Pour une fois, c\'est toi.', flag: { lien: 3, choix_vie: 1 } },
      { t: 'Le repousser. Pas encore. Peut-être jamais.', flag: { lucidite: 2, calme: 1 } },
      { t: 'Lui prendre la main et ne rien dire.', flag: { lien: 2 } }
    ]],
    ['A', "*Ce qui se passe après ne se raconte pas. Ça se passe dans le noir, avec des mains qui demandent la permission, et un homme qui dit « dis-moi si » et qui attend la réponse.*"],
    ['A', "*Au matin, il est réveillé avant elle, assis au bord du lit, et il la regarde comme un homme qui vient de signer un papier qu\'il ne peut plus déchirer.*"],
    ['N', 'Naia', "— Vous regrettez?"],
    ['W', 'Woo-jin', "— Non. C\'est ça, le problème."],
    ['flag', 'relation', 3]
  ]
},

{
  id: 'ch27', phase: 4, phaseName: 'La relation', title: 'Deux mois',
  nodes: [
    ['bg', 'office'], ['warm', true],
    ['A', "*Deux mois. Un homme qui dort dans un appartement de deux pièces et qui conduit une berline noire le matin comme s\'il allait au bureau.*"],
    ['A', "*Il ne parle plus de la chambre. Elle non plus. Ils ont mis une couverture sur le sujet et ils s\'assoient dessus tous les deux.*"],
    ['W', 'Woo-jin', "— Ji-eun a démissionné."],
    ['N', 'Naia', "— Elle a bien fait."],
    ['W', 'Woo-jin', "— Elle a laissé un dossier en partant. Sur mon père, sur le conseil, sur ce qu\'on a fait à ta carrière."],
    ['N', 'Naia', "— Et sur Ha-eun?"],
    ['A', "*Un silence. Le briquet reste fermé dans sa main.*"],
    ['W', 'Woo-jin', "— Sur Ha-eun, il y a rien. C\'est ça qui est bizarre. La femme qui a lu ce dossier est morte depuis cinq ans et personne n\'a jamais relu une seule ligne."],
    ['A', "*Naia se souvient d\'une phrase, au début, prononcée dans le filtre : « elle s\'est détruite elle-même ». Elle ne l\'a jamais crue. Elle n\'a jamais eu le loisir de ne pas la croire non plus.*"],
    ['choice', [
      { t: 'Lui demander de te montrer le dossier. Tout le dossier.', flag: { preuve: 3, lucidite: 2 } },
      { t: 'Ne pas remuer. Tu as enfin quelque chose à perdre.', flag: { lien: 2, calme: 1 } },
      { t: 'Appeler Ji-eun. Seule. Sans lui dire.', flag: { calcul: 2, preuve: 2 } }
    ]],
    ['A', "*Il lui donne le dossier. Il le pose sur la table, ouvre la chemise, et s\'écarte. Il ne reste pas dans la pièce. C\'est la première fois qu\'il la laisse seule avec quelque chose qu\'il ne contrôle pas.*"],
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
}

);
