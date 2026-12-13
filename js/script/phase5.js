/* PHASE 5 — LA GROSSESSE ET LA RÉVÉLATION */
(window.CHAPTERS = window.CHAPTERS || []).push(

{
  id: 'ch28', phase: 5, phaseName: 'La vérité', title: 'Deux lignes',
  nodes: [
    ['bg', 'apartment'],
    ['A', "*Elle a mal au cœur depuis dix jours. Elle met ça sur le compte du café, du tabac, de l\'homme qui fume à la fenêtre.*"],
    ['A', "*Le test coûte trois mille wons et donne sa réponse en quatre-vingt-dix secondes.*"],
    ['A', "*Deux lignes.*"],
    ['N', 'Naia', "— ...Non."],
    ['A', "*Elle s\'assoit sur le rebord de la baignoire et reste là jusqu\'à ce que l\'eau chaude devienne froide.*"],
    ['A', "*Le calcul est simple. Elle est sortie de la chambre il y a cinq mois. Il n\'y a eu personne d\'autre. Il n\'y a eu qu\'une nuit, dans le noir, avec l\'odeur du gaz et un homme qui tremblait.*"],
    ['choice', [
      { t: 'Le lui dire. Ce soir. Tout de suite.', flag: { lien: 2, lucidite: 1 } },
      { t: 'Le garder pour toi. Décider seule. C\'est ton corps.', flag: { calcul: 3, lucidite: 2 } },
      { t: 'Ne rien décider pendant trois jours. Tu as le droit à trois jours.', flag: { calme: 2 } }
    ]],
    ['A', "*Il rentre à neuf heures avec du pain et deux bouteilles d\'eau, et il s\'arrête au milieu du couloir parce qu\'elle est assise dans le noir.*"],
    ['W', 'Woo-jin', "— Qu\'est-ce qu\'il y a?"],
    ['N', 'Naia', "— Rien. J\'ai mal au cœur."],
    ['A', "*Il pose les courses. Il s\'accroupit devant elle, prend son pouls comme un homme qui a appris ça dans une autre vie, et il ne comprend pas encore. Il va comprendre dans deux secondes.*"],
    ['W', 'Woo-jin', "— ...Depuis quand?"],
    ['N', 'Naia', "— Dix jours."],
    ['A', "*Il ne dit rien. Sa main reste sur son poignet. Pour la première fois depuis cinq ans, Lee Woo-jin a l\'air d\'un homme qui ne sait pas quoi faire de ses mains.*"],
    ['N', 'Naia', "— Je vais pas te demander ce que tu veux. Tu dirais rien."],
    ['W', 'Woo-jin', "— Je dirais la vérité. C'est pire."],
    ['A', "*Il reste accroupi devant elle, la main sur son poignet, et la ville continue de faire du bruit derrière la vitre.*"],
    ['W', 'Woo-jin', "— J'ai passé cinq ans à décider de ta vie. Là, je décide plus. Dis-moi juste quand tu décides."],
    ['flag', 'enceinte', 3]
  ]
},

{
  id: 'ch29', phase: 5, phaseName: 'La vérité', title: 'Le nom',
  nodes: [
    ['bg', 'office'],
    ['A', "*Le dossier de Ji-eun fait trois cents pages. Naia le lit en trois nuits, avec un surligneur et une règle, comme elle lisait avant.*"],
    ['A', "*Page deux cent un : un versement mensuel. Bénéficiaire : une clinique privée de la province de Gangwon. Compte bloqué, deux signatures, paiement depuis une fondation au nom de Lee Ha-eun.*"],
    ['N', 'Naia', "— Une fondation au nom d\'une morte qui paie une clinique tous les mois."],
    ['A', "*Elle appelle la clinique. Elle se fait passer pour la secrétaire du conseil. Elle demande une confirmation d\'adresse pour un envoi.*"],
    ['W', 'Une voix', "— Service de long séjour. Vous avez le numéro de dossier?"],
    ['A', "*Elle l\'a. Il est à la page deux cent deux.*"],
    ['W', 'Une voix', "— Ah, oui. Madame Lee. Elle va bien. Elle a eu une visite la semaine dernière."],
    ['A', "*Naia pose le téléphone. La pièce tourne. Elle met vingt minutes à retrouver ses jambes et deux heures à décider de ne pas crier.*"],
    ['choice', [
      { t: 'Y aller seule. Voir de tes yeux.', flag: { preuve: 3, lucidite: 2 } },
      { t: 'Le confronter d\'abord. Lui montrer la page deux cent un.', flag: { haine: 2, lucidite: 1 } },
      { t: 'Appeler M. Han. Il conduit. Il saura où c\'est.', flag: { calcul: 2 } }
    ]],
    ['A', "*Le train part à six heures du matin. Naia s\'assoit côté fenêtre, la main sur le dossier, et regarde Séoul s\'éloigner comme une chose qu\'elle n\'a jamais vraiment habitée.*"],
    ['A', "*Trois heures plus tard, une femme en fauteuil roulant lève les yeux d\'un livre espagnol de poche et dit, en souriant :*"],
    ['W', 'Ha-eun', "— Vous êtes la fille qui a écrit le rapport?"],
    ['flag', 'ha_eun', 4]
  ]
},

{
  id: 'ch30', phase: 5, phaseName: 'La vérité', title: 'Ce qu\'elle savait',
  nodes: [
    ['bg', 'hospital'], ['warm', false],
    ['A', "*La chambre sent le savon et les fleurs séchées. Une chaise. Une table. Des dessins d\'enfants qu\'on lui a offerts.*"],
    ['W', 'Ha-eun', "— Cinq ans que mon frère paie cet endroit. Il croit que je suis morte. Il croit que c\'est moi, dans la voiture."],
    ['N', 'Naia', "— Il y avait un corps."],
    ['W', 'Ha-eun', "— Le corps d\'une femme qui a accepté de l\'argent pour ne plus jamais rien dire. Mon père a organisé ça. Moi, j\'ai laissé faire."],
    ['N', 'Naia', "— Pourquoi?"],
    ['A', "*La femme pose son livre. Elle a le même visage fermé que son frère, et la même façon de choisir ses mots.*"],
    ['W', 'Ha-eun', "— Parce que mon frère est dangereux quand il aime. Il aurait brûlé la moitié du conglomérat pour me récupérer. J\'ai préféré être morte pour lui."],
    ['A', "*Naia s\'assoit. Lentement. Le sol de cette chambre ressemble brutalement à celui de l\'autre.*"],
    ['W', 'Ha-eun', "— Mon rapport, c\'était ça : un rapport de couverture. Pour justifier le gel de mes comptes. Vous avez signé la page douze sans savoir ce qu\'il y avait derrière."],
    ['N', 'Naia', "— Cinq ans de ma vie."],
    ['W', 'Ha-eun', "— Oui."],
    ['N', 'Naia', "— Pour un tableur."],
    ['W', 'Ha-eun', "— Oui."],
    ['choice', [
      { t: 'Lui dire ce qu\'il t\'a fait. Tout. Sans rien adoucir.', flag: { haine: 2, preuve: 2 } },
      { t: 'Ne rien dire. Elle est innocente, elle aussi. C\'est tout le problème.', flag: { calme: 2 } },
      { t: 'Lui demander de rentrer à Séoul avec toi. Maintenant.', flag: { calcul: 2, lucidite: 1 } }
    ]],
    ['A', "*Le soir, dans le train du retour, son téléphone sonne quatre fois. Le même numéro. Elle regarde les murs de la gare et décide de répondre à la cinquième.*"],
    ['W', 'Woo-jin', "— Où t\'es?"],
    ['N', 'Naia', "— Je sais où elle est. Ta sœur."],
    ['A', "*Silence. Puis un souffle qu\'elle connaît, ce souffle de machine qui n\'arrive plus à suivre. Le gaz, la seringue, la chambre : tout devient soudain très petit.*"],
    ['W', 'Woo-jin', "— ...Quoi?"],
    ['flag', 'revele', 4]
  ]
},

{
  id: 'ch30b', phase: 5, phaseName: 'La vérité', title: "L'héritier",
  nodes: [
    ['bg', 'father_office'],
    ['spr', 'father'],
    ['A', "*Le père la reçoit debout. Il n'y a pas de chaise pour elle. Le bureau sent le cigare éteint et le papier neuf.*"],
    ['W', 'Lee Jae-hyun', "— Vous portez mon nom sur un dossier médical. Ça se corrige."],
    ['N', 'Naia', "— Je ne porte pas votre nom."],
    ['W', 'Lee Jae-hyun', "— Vous portez mon petit-fils. C'est plus durable qu'une bague."],
    ['A', "*Il pousse une enveloppe sur le bois. Épaisse. Deux doigts, pas plus.*"],
    ['W', 'Lee Jae-hyun', "— Une clinique en Suisse, une rente, un visa. Vous disparaissez. L'enfant reste."],
    ['N', 'Naia', "— Je reste."],
    ['W', 'Lee Jae-hyun', "— Alors vous signez ceci. Vous renoncez à tout ce que vous savez, y compris ce que vous croyez savoir sur ma fille."],
    ['A', "*Sur la table, il y a un stylo. Le même stylo que le père a utilisé pour signer la mort de sa propre fille, il y a six ans, dans cette pièce.*"],
    ['choice', [
      { t: "Signer. Sauver l'enfant. Le reste est déjà perdu.", flag: { calcul: 3, haine: 1 } },
      { t: "Refuser, et partir avec l'enveloppe. Elle est à toi maintenant.", flag: { lucidite: 2, preuve: 2 } },
      { t: "Lui dire : « Votre fille est vivante. Et elle vous attend. »", flag: { haine: 2, lien: 1 } }
    ]],
    ['A', "*Le père range le stylo. Il ne dit pas un mot de plus. Il regarde la ville comme si elle lui appartenait encore, et il attend qu'elle sorte.*"],
    ['pov', 'Lee Woo-jin'],
    ['bg', 'corridor'],
    ['A', "*Woo-jin attend dans le couloir du quarantième étage, dos au mur de marbre, comme un enfant qu'on a oublié de faire entrer.*"],
    ['A', "*Il sait ce que son père va dire. Il l'a entendu dire la même chose à sa sœur, il y a six ans, dans la même pièce, avec les mêmes mots et la même enveloppe.*"],
    ['W', 'Woo-jin', "— Elle a signé, non?"],
    ['A', "*Personne ne répond.*"],
    ['W', 'Woo-jin', "— Pour une fois, j'aurais voulu qu'elle signe pas."],
    ['pov', null],
    ['flag', 'heritier', 3]
  ]
},

{
  id: 'ch31', phase: 5, phaseName: 'La vérité', title: 'Le choix',
  nodes: [
    ['bg', 'office'], ['warm', false],
    ['A', "*Il est debout au milieu du bureau, sans manteau, une cigarette éteinte entre les doigts depuis vingt minutes. Il a vieilli de dix ans en une journée.*"],
    ['W', 'Woo-jin', "— Dis-le encore."],
    ['N', 'Naia', "— Elle est vivante. Elle a monté sa mort avec ton père. Mon rapport, c\'était sa couverture."],
    ['W', 'Woo-jin', "— ...Cinq ans."],
    ['N', 'Naia', "— Cinq ans."],
    ['A', "*Il rit. Un seul son, très bas, et il s\'arrête net, la main sur la poitrine. Il sort le flacon, en prend deux, sans eau.*"],
    ['W', 'Woo-jin', "— Tu peux tout envoyer à la presse. Le dossier, la laisse, la chambre. Tout."],
    ['N', 'Naia', "— Je sais."],
    ['W', 'Woo-jin', "— Alors pourquoi t\'es encore là?"],
    ['A', "*Parce qu\'il n\'y a pas de bonne réponse. Parce que tout ce qu\'elle a de propre en elle, il l\'a fabriqué à sa main, et tout ce qu\'elle a de vivant, il l\'a essayé deux fois de le supprimer.*"],
    ['choice', [
      { t: '« Je reste. Mais je te regarde. Chaque jour. »', flag: { lien: 2 }, end: 'deux_verres' },
      { t: 'Envoyer le dossier. Le faire tomber. Partir avec ce qui reste.', flag: { lucidite: 2 }, end: 'porte_ouverte' },
      { t: 'Lui prendre tout. Argent, dossier, conglomérat. Et qu\'il vive avec.', flag: { calcul: 2 }, end: 'le_prix' },
      { t: 'Le laisser seul avec la vérité. Ton taxi attend en bas.', flag: { haine: 2 }, end: 'sans_visage' },
      { t: '« Tu voulais une preuve. La voilà : je ne suis pas morte. »', flag: { preuve: 2 }, end: 'troisieme_nuit' },
      { t: 'Retourner là-bas. Une dernière fois. Avec lui.', flag: { lien: 1, haine: 1 }, req: (f) => (f.lien || 0) >= 5 && (f.haine || 0) >= 4, end: 'mensonge' }
    ]]
  ]
}

);
