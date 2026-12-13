/* PHASE 5 — LA VÉRITÉ, JOUR PAR JOUR */
(window.CHAPTERS = window.CHAPTERS || []).push(

{
  id: 'ch40', phase: 5, phaseName: 'La vérité', title: 'Jour 1 — La photo',
  nodes: [
    ['bg', 'office'],
    ['A', "*M. Han pose l'enveloppe sur le bureau à huit heures du matin, comme il pose tout : sans un mot, avec deux doigts.*"],
    ['W', 'Woo-jin', "— C'est quoi?"],
    ['W', 'M. Han', "— Busan. Un marché de poisson. Hier."],
    ['A', "*La photo est mauvaise. Prise au téléphone, de loin, entre deux étals. Une femme en manteau gris qui rit avec un vendeur.*"],
    ['A', "*Woo-jin ne bouge pas pendant onze secondes. Puis il met les deux mains à plat sur la photo, comme si elle allait s'envoler.*"],
    ['W', 'Woo-jin', "— C'est pas elle."],
    ['W', 'M. Han', "— C'est elle. J'ai vérifié trois fois."],
    ['W', 'Woo-jin', "— Elle est morte. Il y a un corps. Il y a une tombe avec son nom."],
    ['W', 'M. Han', "— Il y a une tombe avec un nom. Ça fait pas la même chose."],
    ['W', 'Woo-jin', "— Six ans. Six ans que je paie une tombe."],
    ['W', 'M. Han', "— Six ans que votre père paie une femme à Busan pour se taire."],
    ['choice', [
      { t: 'Lui ordonner de la faire venir. Ici. Ce soir.', flag: { preuve: 2, haine: 1 } },
      { t: 'Lui demander de ne rien faire. Pas encore. Pas comme ça.', flag: { calme: 2, lucidite: 1 } },
      { t: 'Prendre la voiture et descendre à Busan seul. Tout de suite.', flag: { lien: 2, calcul: 1 } }
    ]],
    ['A', "*Il ne descend pas. Il envoie M. Han avec une phrase que Naia n'entendra jamais : « tu la ramènes. Si elle veut pas venir, tu me le dis, et tu restes avec elle. »*"],
    ['W', 'Woo-jin', "— ...Elle a ri. Sur la photo. Elle a ri."],
    ['A', "*Il le dit à la pièce, comme il parlait aux murs de la chambre, sans attendre de réponse.*"],
    ['flag', 'photo_yuna', 4]
  ]
},

{
  id: 'ch41', phase: 5, phaseName: 'La vérité', title: 'Jour 2 — La page 201',
  nodes: [
    ['bg', 'apartment'],
    ['A', "*Le dossier de Ji-eun fait trois cents pages. Naia le lit en trois nuits, avec un surligneur et une règle.*"],
    ['A', "*Page deux cent un : un versement mensuel. Bénéficiaire : une adresse à Busan. Paiement depuis une fondation au nom de Lee Yuna.*"],
    ['N', 'Naia', "— Une fondation au nom d'une morte qui paie quelqu'un tous les mois."],
    ['W', 'Woo-jin', "— T'as trouvé quoi?"],
    ['N', 'Naia', "— Rien. Des comptes."],
    ['A', "*Elle referme le dossier. Elle ment pour la première fois depuis qu'elle le connaît, et le mensonge passe tout seul.*"],
    ['N', 'Naia', "— Tu savais que Ji-eun gardait des copies?"],
    ['W', 'Woo-jin', "— Non."],
    ['N', 'Naia', "— Tu sais ce qu'il y a dedans?"],
    ['W', 'Woo-jin', "— J'ai jamais voulu lire la fin."],
    ['N', 'Naia', "— Pourquoi?"],
    ['W', 'Woo-jin', "— Parce que les fins, dans ma famille, on les signe."],
    ['choice', [
      { t: 'Lui dire ce qu\'il y a à la page deux cent un. Maintenant.', flag: { haine: 2, lucidite: 1 } },
      { t: 'Garder la page. Aller à Busan seule.', flag: { preuve: 3, calcul: 1 } },
      { t: 'Appeler le numéro de Busan depuis la cuisine, à voix basse.', flag: { calcul: 2 } }
    ]],
    ['A', "*Elle appelle depuis la cuisine, la porte fermée, le robinet ouvert. Une voix de femme, prudente.*"],
    ['W', 'Une voix', "— Oui?"],
    ['N', 'Naia', "— Je cherche Lee Yuna."],
    ['W', 'Une voix', "— Qui la demande?"],
    ['N', 'Naia', "— Naia. J'ai signé un rapport, il y a longtemps. Un rapport qui a servi à la faire passer pour morte."],
    ['A', "*Un silence si long qu'elle croit que la ligne est coupée.*"],
    ['W', 'Une voix', "— Le rapport de la page douze. Je sais. Donnez-moi l'adresse. Je viens."],
    ['flag', 'yuna_vivante', 4]
  ]
},

{
  id: 'ch42', phase: 5, phaseName: 'La vérité', title: 'Jour 3 — Le train',
  nodes: [
    ['bg', 'street'],
    ['A', "*Le train part à six heures. Naia s'assoit côté fenêtre, la main sur le dossier, et regarde Séoul s'éloigner.*"],
    ['A', "*Elle a le ventre qui tire depuis une semaine. Elle a arrêté le café.*"],
    ['W', 'Une voix', "— Vous allez bien?"],
    ['N', 'Naia', "— Oui. Merci."],
    ['W', 'Une voix', "— Vous avez l'air..."],
    ['N', 'Naia', "— J'ai l'air d'une femme qui sort de cinq ans de silence."],
    ['A', "*La femme hoche la tête et retourne à son téléphone. Personne ne demande de détails. C'est ce que Naia préfère dans les trains.*"],
    ['A', "*Trois heures plus tard, une femme en manteau gris l'attend sur le quai, seule, un sac de courses à la main, avec le même visage fermé que son frère.*"],
    ['W', 'Yuna', "— Vous êtes la fille qui a écrit le rapport?"],
    ['N', 'Naia', "— Oui."],
    ['W', 'Yuna', "— Vous avez l'air d'une femme qui a marché longtemps."],
    ['N', 'Naia', "— Cinq ans."],
    ['W', 'Yuna', "— Moi, six."],
    ['flag', 'yuna_vivante2', 4]
  ]
},

{
  id: 'ch43', phase: 5, phaseName: 'La vérité', title: 'Jour 3 — Busan, la cuisine',
  nodes: [
    ['bg', 'street'],
    ['A', "*Elles marchent. Le port sent le sel et le gasoil. Yuna connaît les raccourcis, les chiens, les vendeurs.*"],
    ['W', 'Yuna', "— Vous voulez du thé? J'ai que du thé."],
    ['N', 'Naia', "— Je prends le thé."],
    ['A', "*L'appartement est petit, propre, avec des livres espagnols empilés par terre et une fenêtre qui donne sur les grues.*"],
    ['W', 'Yuna', "— Six ans que mon frère paie une tombe. Il croit que c'est moi, dans la voiture."],
    ['N', 'Naia', "— Il y avait un corps."],
    ['W', 'Yuna', "— Le corps d'une femme qui a accepté de l'argent pour ne plus jamais rien dire. Mon père a organisé ça. Moi, j'ai laissé faire."],
    ['N', 'Naia', "— Pourquoi?"],
    ['W', 'Yuna', "— Parce que j'avais dix-huit ans et que je l'aimais d'une façon qui n'était pas une façon de sœur."],
    ['A', "*Naia pose sa tasse. Elle la pose très doucement, pour ne pas faire de bruit, parce que le bruit voudrait dire quelque chose.*"],
    ['W', 'Yuna', "— Dix ans de ça. Dix ans à me réveiller avec son nom dans la bouche."],
    ['W', 'Yuna', "— Le jour où je lui ai dit, il s'est levé et il est sorti. Il est revenu trois heures plus tard avec un verre et il m'a parlé de chiffres."],
    ['W', 'Yuna', "— Trois mois après, mon père m'a proposé la voiture, le corps, et Busan. J'ai dit oui. Pas pour l'oublier : pour qu'il puisse vivre."],
    ['N', 'Naia', "— Je comprends pas la différence."],
    ['W', 'Yuna', "— Moi non plus, certains jours."],
    ['choice', [
      { t: 'Lui dire ce qu\'il t\'a fait. Tout. Sans rien adoucir.', flag: { haine: 2, preuve: 2 } },
      { t: 'Ne rien dire. Elle est innocente, elle aussi. C\'est tout le problème.', flag: { calme: 2 } },
      { t: 'Lui demander de rentrer à Séoul avec toi. Maintenant.', flag: { calcul: 2, lucidite: 1 } }
    ]],
    ['A', "*Naia parle. Une heure. La chambre, le gaz, le protocole, la nuit dans le noir, le calendrier faux, les deux verres de whisky.*"],
    ['A', "*Yuna écoute sans l'interrompre. Puis elle dit, la tasse en l'air :*"],
    ['W', 'Yuna', "— Il m'a eue, moi aussi. Pas comme ça. Mais il m'a eue. Il aime les gens qui restent malgré lui."],
    ['flag', 'yuna_rencontre', 4]
  ]
},

{
  id: 'ch44', phase: 5, phaseName: 'La vérité', title: 'Jour 4 — L\'héritier',
  nodes: [
    ['bg', 'father_office'],
    ['spr', 'father'],
    ['A', "*Le père la reçoit debout. Pas de chaise pour elle. Le bureau sent le cigare éteint et le papier neuf.*"],
    ['W', 'Lee Jae-hyun', "— Vous portez mon nom sur un dossier médical. Ça se corrige."],
    ['N', 'Naia', "— Je ne porte pas votre nom."],
    ['W', 'Lee Jae-hyun', "— Vous portez mon petit-fils. C'est plus durable qu'une bague."],
    ['A', "*Il pousse une enveloppe sur le bois. Épaisse. Deux doigts, pas plus.*"],
    ['W', 'Lee Jae-hyun', "— Une clinique en Suisse, une rente, un visa. Vous disparaissez. L'enfant reste."],
    ['N', 'Naia', "— Je reste."],
    ['W', 'Lee Jae-hyun', "— Alors vous signez ceci. Vous renoncez à tout ce que vous savez, y compris ce que vous croyez savoir sur ma fille."],
    ['N', 'Naia', "— Votre fille est vivante. Vous le savez mieux que moi."],
    ['A', "*Le père ne cille pas. Il range le stylo et regarde la ville.*"],
    ['W', 'Lee Jae-hyun', "— Ma fille est morte à dix-huit ans. Ce qui vit à Busan est une employée que je paie pour être discrète."],
    ['choice', [
      { t: "Signer. Sauver l'enfant. Le reste est déjà perdu.", flag: { calcul: 3, haine: 1 } },
      { t: "Refuser, et partir avec l'enveloppe. Elle est à toi maintenant.", flag: { lucidite: 2, preuve: 2 } },
      { t: "Lui dire : « Votre fille est vivante. Et elle vous attend. »", flag: { haine: 2, lien: 1 } }
    ]],
    ['pov', 'Lee Woo-jin'],
    ['bg', 'corridor'],
    ['A', "*Woo-jin attend dans le couloir du quarantième étage, dos au mur de marbre, comme un enfant qu'on a oublié de faire entrer.*"],
    ['W', 'Woo-jin', "— Elle a signé, non?"],
    ['A', "*Personne ne répond.*"],
    ['W', 'Woo-jin', "— Pour une fois, j'aurais voulu qu'elle signe pas."],
    ['pov', null],
    ['flag', 'heritier', 3]
  ]
},

{
  id: 'ch45', phase: 5, phaseName: 'La vérité', title: 'Jour 4 — Le penthouse',
  nodes: [
    ['bg', 'suite'],
    ['A', "*Le penthouse sent le neuf. M. Han a fait monter deux valises et une femme en manteau gris, et il est redescendu sans un mot.*"],
    ['spr', 'woojin'],
    ['W', 'Woo-jin', "— Six ans."],
    ['W', 'Yuna', "— Six ans."],
    ['W', 'Woo-jin', "— Tu es entrée dans ce bureau et tu m'as dit que tu m'aimais. Et je suis sorti."],
    ['W', 'Yuna', "— Oui."],
    ['W', 'Woo-jin', "— J'ai rien trouvé à te répondre pendant six ans. Et quand j'ai enfin trouvé quelque chose, c'était une chambre au sous-sol."],
    ['W', 'Yuna', "— M. Han m'a raconté. Pas tout, mais assez."],
    ['A', "*Elle s'approche de la baie. Elle ne le touche pas. Elle regarde la ville comme une chose qu'elle a le droit de regarder.*"],
    ['W', 'Yuna', "— Je suis partie pour eux. Pour papa, pour le nom, pour que tu puisses être l'héritier sans avoir à répondre à ça. Pas pour t'oublier."],
    ['W', 'Woo-jin', "— Tu veux quoi, maintenant?"],
    ['W', 'Yuna', "— Recommencer. Pas la famille. Pas le nom. Nous deux, dans une pièce où il n'y a personne d'autre."],
    ['W', 'Woo-jin', "— Il y a une femme en bas. Elle est enceinte. Elle porte mon enfant et elle sait pas qui je suis."],
    ['W', 'Yuna', "— Alors dis-lui."],
    ['W', 'Woo-jin', "— Si je lui dis, je la perds."],
    ['W', 'Yuna', "— Si tu lui dis pas, tu la perds pareil, et tu le sauras jamais."],
    ['bg', 'corridor'],
    ['A', "*On frappe. Trois coups, fermes, avec le plat de la main.*"],
    ['N', 'Naia', "— Ouvre."],
    ['A', "*La porte s'ouvre. Yuna est debout derrière lui, avec le même visage fermé, et Naia comprend tout en une seconde : le versement, la tombe, le silence, la nuit dans le noir.*"],
    ['N', 'Naia', "— ...C'est elle."],
    ['W', 'Woo-jin', "— Naia."],
    ['N', 'Naia', "— C'est elle. Et toi, t'es qui, exactement? Le type qui m'a sauvée, ou celui qui m'a eue à la fin?"],
    ['A', "*Le silence du penthouse est le même que celui de la chambre, à un étage près.*"],
    ['flag', 'penthouse', 4]
  ]
},

{
  id: 'ch46', phase: 5, phaseName: 'La vérité', title: 'Jour 4 — Minuit',
  nodes: [
    ['bg', 'office'], ['warm', false],
    ['A', "*Il est debout au milieu du bureau, sans manteau, une cigarette éteinte entre les doigts depuis vingt minutes. Il a vieilli de dix ans en une journée.*"],
    ['W', 'Woo-jin', "— Dis-le encore."],
    ['N', 'Naia', "— Elle est vivante. Elle a monté sa mort avec ton père. Mon rapport, c'était sa couverture."],
    ['W', 'Woo-jin', "— ...Cinq ans."],
    ['N', 'Naia', "— Cinq ans."],
    ['A', "*Il rit. Un seul son, très bas, et il s'arrête net, la main sur la poitrine. Il sort le flacon, en prend deux, sans eau.*"],
    ['W', 'Woo-jin', "— Tu peux tout envoyer à la presse. Le dossier, la laisse, la chambre. Tout."],
    ['N', 'Naia', "— Je sais."],
    ['W', 'Woo-jin', "— Alors pourquoi t'es encore là?"],
    ['A', "*Parce qu'il n'y a pas de bonne réponse. Parce que tout ce qu'elle a de propre en elle, il l'a fabriqué à sa main.*"],
    ['W', 'Woo-jin', "— Une chose, avant que tu décides. La nuit, dans la chambre. Sous le gaz. J'ai..."],
    ['N', 'Naia', "— Je sais. C'est moi qui ai gardé les yeux fermés."],
    ['A', "*Il la regarde. Il a l'air d'un homme à qui on vient de retirer une balle sans anesthésie.*"],
    ['W', 'Woo-jin', "— L'enfant."],
    ['N', 'Naia', "— Je sais pas. Et toi non plus. C'est ça, le pire."],
    ['A', "*Yuna attend dans le couloir. Elle n'entre pas. Elle a posé sa valise contre le mur de marbre et elle regarde ses propres mains.*"],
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
