/* PHASE 2 — L'ANNÉE CINQ, JOUR PAR JOUR */
(window.CHAPTERS = window.CHAPTERS || []).push(

{
  id: 'ch17', phase: 2, phaseName: 'Le plan B', title: 'Jour 1 826 — Le gaz',
  nodes: [
    ['bg', 'room'], ['gas'],
    ['A', "*Le gaz entre par la grille avec un sifflement doux. Naia le reconnaît avant de le sentir : le linge propre et le métal froid.*"],
    ['N', 'Naia', "— ...Pas ce soir."],
    ['A', "*Elle compte. Un. Deux. Trois. À quatre, le plafond perd ses angles.*"],
    ['A', "*Cette fois, la porte s'ouvre avant qu'elle ne perde connaissance. Une silhouette entre, et reste sur le seuil comme si elle avait oublié pourquoi elle venait.*"],
    ['W', 'Woo-jin', "— ...Tu dors pas encore."],
    ['N', 'Naia', "— Je dors jamais vraiment."],
    ['A', "*Il s'approche. Le parquet ne craque pas. Quelque chose de froid touche son avant-bras : le canon d'une seringue, ou le dos d'un couteau.*"],
    ['W', 'Woo-jin', "— Cinq ans. Tu devrais être morte depuis longtemps."],
    ['N', 'Naia', "— Je sais."],
    ['W', 'Woo-jin', "— Pourquoi t'es pas morte?"],
    ['N', 'Naia', "— Parce que vous avez jamais fini le travail."],
    ['A', "*Il rit, une fois, sans joie. Le froid quitte son bras. Le métal se pose sur la tablette, et un homme s'assoit par terre, tout près, dos au lit.*"],
    ['W', 'Woo-jin', "— Demain, je te tue."],
    ['N', 'Naia', "— Vous dites ça depuis deux ans."],
    ['W', 'Woo-jin', "— Demain, c'est vrai."],
    ['A', "*Elle ouvre les yeux. Elle ne voit pas le visage. Elle voit la ligne d'une épaule et une main posée sur un genou, et cette main tremble.*"],
    ['choice', [
      { t: 'Ouvrir les yeux. Voir son visage, enfin.', flag: { lucidite: 2 } },
      { t: 'Garder les yeux fermés. Il croit que tu dors, laisse-le croire.', flag: { calcul: 2 } },
      { t: 'Dire : « Faites-le. Ou sortez. »', flag: { haine: 2, choix_vie: 1 } }
    ]],
    ['A', "*Le gaz fait son travail. Le plafond se penche. La dernière chose qu'elle entend, c'est une chaise qu'on tire et un homme qui s'assoit près d'elle pour attendre que son courage revienne.*"],
    ['A', "*Il ne revient pas. Quand elle se réveille, il y a un verre d'eau et une plaquette blanche sur la table. Un seul comprimé manque, et ce n'est pas un somnifère.*"],
    ['N', 'Naia', "— Vous avez eu peur."],
    ['W', 'Woo-jin', "— Oui."],
    ['N', 'Naia', "— De quoi?"],
    ['W', 'Woo-jin', "— De trouver ça facile."],
    ['flag', 'planB', 1]
  ]
},

{
  id: 'ch18', phase: 2, phaseName: 'Le plan B', title: 'Jour 1 827 — Ce qu\'il n\'a pas fait',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Elle se réveille avec la couverture remontée jusqu'au menton. Le couteau a disparu. Les pilules aussi.*"],
    ['W', 'Woo-jin', "— Tu as dormi quatorze heures."],
    ['N', 'Naia', "— Vous êtes entré."],
    ['W', 'Woo-jin', "— Oui."],
    ['N', 'Naia', "— Vous aviez quoi dans la main?"],
    ['W', 'Woo-jin', "— Un truc qui aurait réglé mon problème."],
    ['N', 'Naia', "— Alors pourquoi?"],
    ['W', 'Woo-jin', "— Parce que t'avais l'air con avec tes yeux fermés."],
    ['A', "*Elle rit. Il ne rit pas. Le verre d'eau tremble dans sa main à elle, pas dans la sienne.*"],
    ['W', 'Woo-jin', "— J'ai un nouveau plan."],
    ['N', 'Naia', "— Encore."],
    ['W', 'Woo-jin', "— Celui-là, tu vas l'aimer. Je vais te sortir d'ici."],
    ['N', 'Naia', "— Pourquoi?"],
    ['W', 'Woo-jin', "— Parce que te tuer, c'est trop facile."],
    ['A', "*Les jours suivants, il devient presque gentil. Un miroir. De la lumière douce. Il ne parle plus de la mort du tout, et c'est cette absence qui réveille Naia la nuit.*"],
    ['N', 'Naia', "— Vous préparez quoi?"],
    ['W', 'Woo-jin', "— Rien. Je prépare toi."],
    ['choice', [
      { t: 'Demander ce qu\'il attend en échange.', flag: { calcul: 2, lucidite: 1 } },
      { t: 'Le croire. Juste une fois.', flag: { lien: 2 } },
      { t: 'Lui dire que tu ne le croiras pas avant d\'être dehors.', flag: { lucidite: 2 } }
    ]],
    ['A', "*Il reprend le dossier de son rapport. Il le lit à voix haute, page par page, comme un homme qui se soigne avec du poison.*"],
    ['W', 'Woo-jin', "— Page douze. « Le bénéficiaire effectif n'a pas pu être identifié. » T'as écrit ça en sachant que c'était faux?"],
    ['N', 'Naia', "— Je l'ai écrit parce qu'on me l'a demandé."],
    ['W', 'Woo-jin', "— Et t'as pas demandé pourquoi."],
    ['N', 'Naia', "— J'avais vingt-deux ans et un loyer."],
    ['flag', 'planAmour', 1]
  ]
},

{
  id: 'ch18b', phase: 2, phaseName: 'Le plan B', title: 'Jour 1 828 — La fièvre',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Naia a quarante de fièvre. Elle le sait parce qu'il lui a laissé un thermomètre. Elle tremble sous deux couvertures, et elle a froid comme dans un pays qu'elle n'a jamais visité.*"],
    ['W', 'Woo-jin', "— Tu trembles depuis hier soir."],
    ['N', 'Naia', "— C'est rien."],
    ['W', 'Woo-jin', "— C'est pas rien, tu claques des dents."],
    ['A', "*Il entre. Pas de masque, pas de gants. Il s'accroupit à côté du lit avec une bassine d'eau froide et un linge.*"],
    ['N', 'Naia', "— Vous allez me tuer demain. Pourquoi vous me soignez?"],
    ['W', 'Woo-jin', "— Parce que demain, c'est demain."],
    ['A', "*Il lui pose le linge sur le front. Ses mains sont fraîches. Naia ferme les yeux malgré elle.*"],
    ['N', 'Naia', "— Vous avez déjà fait ça pour quelqu'un?"],
    ['W', 'Woo-jin', "— Pour ma sœur. Elle tombait malade chaque hiver."],
    ['N', 'Naia', "— Et elle vous remerciait?"],
    ['W', 'Woo-jin', "— Elle me disait que je mettais toujours trop d'eau sur le linge."],
    ['A', "*Naia ouvre les yeux. Il a le visage à trente centimètres du sien, et pour la première fois, elle voit quelque chose de net : des cernes, une cicatrice au sourcil, une barbe de deux jours.*"],
    ['N', 'Naia', "— Vous avez une cicatrice."],
    ['A', "*Il recule. Le linge tombe dans la bassine. L'eau éclabousse sa chemise.*"],
    ['W', 'Woo-jin', "— Tu délires."],
    ['N', 'Naia', "— Je brûle, c'est pas pareil."],
    ['choice', [
      { t: 'Le regarder en face. Mémoriser tout. La cicatrice, la barbe, les yeux.', flag: { preuve: 2, lucidite: 2 } },
      { t: 'Fermer les yeux et le laisser faire. Tu es trop fatiguée pour haïr.', flag: { calme: 2 } },
      { t: 'Lui demander de rester. Juste jusqu\'au matin.', flag: { lien: 3 } }
    ]],
    ['A', "*Il reste. Il change le linge six fois. À l'aube, la fièvre tombe, et il est assis par terre, la tête contre le lit, endormi pour la première fois depuis des semaines.*"],
    ['A', "*Naia aurait pu le tuer avec la bassine. Elle ne le fait pas. Elle ne saura jamais pourquoi.*"],
    ['flag', 'fievre', 2]
  ]
},

{
  id: 'ch19', phase: 2, phaseName: 'Le plan B', title: 'Jour 1 830 — Le miroir cassé',
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Elle casse le miroir de poche en le refermant trop fort. Elle ramasse les morceaux, se coupe le pouce, et suce le sang sans réfléchir.*"],
    ['W', 'Woo-jin', "— Tu saignes."],
    ['N', 'Naia', "— C'est rien."],
    ['W', 'Woo-jin', "— Montre."],
    ['A', "*Il prend sa main. Il regarde la coupure. Il ne la soigne pas tout de suite : il la regarde, comme s'il cherchait une autre cicatrice.*"],
    ['N', 'Naia', "— Vous avez fini?"],
    ['W', 'Woo-jin', "— ...Oui."],
    ['A', "*Il désinfecte la coupure. Il pose un pansement. Il fait ça lentement, avec une précision de chirurgien, et il ne lâche pas sa main après.*"],
    ['N', 'Naia', "— Vous pouvez lâcher."],
    ['W', 'Woo-jin', "— Je sais."],
    ['N', 'Naia', "— Alors lâchez."],
    ['A', "*Il la lâche. Il recule d'un pas. Il met les mains dans son dos, comme un enfant pris en faute.*"],
    ['choice', [
      { t: 'Lui tendre ta main. Voir s\'il la reprend.', flag: { lien: 2, lucidite: 1 } },
      { t: 'Lui dire de sortir. Tu ne veux pas qu\'il te soigne.', flag: { haine: 2 } },
      { t: 'Regarder la coupure et dire : « Vous auriez pu me laisser saigner. »', flag: { calcul: 1, preuve: 1 } }
    ]],
    ['A', "*Il sort. Dix minutes plus tard, la trappe livre un miroir neuf, plus grand, et une boîte de pansements qu'elle n'utilisera pas.*"],
    ['W', 'Woo-jin', "— Le miroir est vissé. Tu pourras pas le casser."],
    ['N', 'Naia', "— Vous avez peur que je me fasse du mal?"],
    ['W', 'Woo-jin', "— J'ai peur que tu prennes l'habitude."],
    ['flag', 'blessure', 2]
  ]
},

{
  id: 'ch20', phase: 2, phaseName: 'Le plan B', title: 'Jour 1 835 — La dernière nuit',
  nodes: [
    ['bg', 'room'], ['warm', true], ['gas'],
    ['A', "*La dernière nuit commence comme les autres : le gaz, la lumière qui baisse, la porte qui s'ouvre.*"],
    ['A', "*Il entre sans masque. Naia a les yeux fermés. Mais cette fois elle les ouvre à moitié, et elle voit un homme debout dans le noir, qui n'ose pas avancer.*"],
    ['W', 'Woo-jin', "— Demain, tu pars."],
    ['N', 'Naia', "— Je sais."],
    ['W', 'Woo-jin', "— Tu sais rien."],
    ['A', "*Le lit s'enfonce. Il sent le tabac, l'alcool cher et le savon. Il tremble — pas les mains : la respiration.*"],
    ['W', 'Woo-jin', "— J'ai apporté quelque chose."],
    ['N', 'Naia', "— Une arme?"],
    ['W', 'Woo-jin', "— Oui."],
    ['A', "*Le métal se pose sur la tablette. Puis il ne bouge plus pendant très longtemps. Le gaz est à mi-dose. La pièce est tiède et lointaine.*"],
    ['N', 'Naia', "— Alors faites-le."],
    ['W', 'Woo-jin', "— ...Non."],
    ['A', "*Il se penche. Sa main se pose sur sa joue avec une maladresse d'adolescent, comme s'il touchait une chose qu'il n'a pas le droit de casser.*"],
    ['W', 'Woo-jin', "— Ouvre pas les yeux."],
    ['N', 'Naia', "— Pourquoi?"],
    ['W', 'Woo-jin', "— Parce que si tu me vois, après, je pourrai plus te sortir d'ici."],
    ['A', "*Elle garde les yeux fermés. Elle pourrait le repousser. Elle ne fait rien, et elle ne saura jamais, plus tard, si c'était la peur, la fatigue, ou cette chose plus laide qu'elle refuse de nommer.*"],
    ['A', "*Le reste de la nuit ne laisse pas de mots propres. Une main qui ne se retire pas, une respiration qui se casse, un homme qui dit son nom une seule fois, très bas, comme une excuse qu'il n'ose pas prononcer en entier.*"],
    ['choice', [
      { t: 'Te réveiller avant lui. Le regarder partir. Voir son dos.', flag: { lucidite: 2, haine: 1 } },
      { t: 'Ne pas bouger. Laisser la nuit finir sans lui donner un visage.', flag: { calcul: 2, calme: 1 } },
      { t: 'Lui prendre le poignet, dans le noir, et le tenir jusqu\'au gaz.', flag: { lien: 3 } }
    ]],
    ['A', "*Le gaz revient avant l'aube. Elle sent qu'on la recouvre, qu'on remonte le drap, et qu'une bouche se pose sur son front, très vite, comme une chose volée.*"],
    ['A', "*Quand elle se réveille, il y a une valise au pied du lit, des vêtements à sa taille, et un passeport à son nom. Le passeport est vrai. C'est ça, le plus étrange.*"],
    ['N', 'Naia', "— Hier soir. Vous avez..."],
    ['W', 'Woo-jin', "— Oui."],
    ['N', 'Naia', "— Pourquoi?"],
    ['W', 'Woo-jin', "— Parce que j'ai voulu. Et parce que j'ai pas le droit."],
    ['flag', 'nuit', 3]
  ]
},

{
  id: 'ch21', phase: 2, phaseName: 'Le plan B', title: 'Jour 1 836 — Le départ',
  nodes: [
    ['bg', 'corridor'],
    ['A', "*M. Han tient la valise. La porte d'entrée est ouverte sur le jardin, et au-delà du jardin, sur une rue normale.*"],
    ['N', 'Naia', "— Il est où?"],
    ['W', 'M. Han', "— Il ne descend pas."],
    ['N', 'Naia', "— Je veux le voir."],
    ['W', 'M. Han', "— Je sais. Il ne descendra pas."],
    ['N', 'Naia', "— Vous le protégez?"],
    ['W', 'M. Han', "— Je le sers. Ce n'est pas la même chose."],
    ['A', "*Il lui tend une enveloppe. Une avance sur une vie : un bail, un portable, de l'argent, un rendez-vous.*"],
    ['W', 'M. Han', "— En sortant, ne courez pas. Les voisins n'aiment pas les gens qui courent."],
    ['N', 'Naia', "— M. Han. Vous avez une femme? Des enfants?"],
    ['W', 'M. Han', "— Une fille. Elle a onze ans."],
    ['N', 'Naia', "— Qu'est-ce que vous lui dites, quand vous rentrez?"],
    ['A', "*M. Han regarde le jardin. Sa mâchoire bouge une fois.*"],
    ['W', 'M. Han', "— Rien. Je rentre, elle dort, je repars."],
    ['choice', [
      { t: 'Le remercier. Pour l\'ascenseur, pour l\'ambulance, pour maintenant.', flag: { lien: 2 } },
      { t: 'Lui demander si sa fille connaîtra cette maison un jour.', flag: { preuve: 2, haine: 1 } },
      { t: 'Partir sans un mot. Il n\'a rien fait pour mériter un merci.', flag: { calcul: 2 } }
    ]],
    ['A', "*Elle passe la grille. Le ciel est blanc. Un livreur à vélo la regarde une seconde, comme on regarde une femme en manteau de cachemire à sept heures du matin.*"],
    ['A', "*Derrière elle, la grille se referme. Pas d'un claquement. D'un bruit de ferraille douce, huilée, entretenue. Elle ne se retourne pas.*"],
    ['flag', 'libre', 2]
  ]
},

{
  id: 'ch22', phase: 2, phaseName: 'Le plan B', title: 'Jour 1 837 — Le nouveau plan',
  nodes: [
    ['bg', 'office'],
    ['A', "*Il pleut sur Séoul. Woo-jin est debout devant la baie, une cigarette éteinte entre deux doigts. M. Han attend derrière lui sans bouger.*"],
    ['W', 'Woo-jin', "— Elle est chez elle?"],
    ['W', 'M. Han', "— Oui. Elle a fermé la porte à clé."],
    ['W', 'Woo-jin', "— Bien. Elle devrait."],
    ['A', "*Il allume la cigarette. La flamme éclaire son visage une seconde : un homme qui n'a pas dormi depuis des semaines.*"],
    ['W', 'Woo-jin', "— Elle sera libre. Papiers propres, compte à son nom, appartement."],
    ['W', 'M. Han', "— Et ensuite?"],
    ['W', 'Woo-jin', "— Ensuite, le monde s'occupe d'elle. Le monde est pas gentil avec les gens qui reviennent de nulle part."],
    ['W', 'M. Han', "— Vous appelez ça comment?"],
    ['W', 'Woo-jin', "— Une vengeance. Elle m'a pris ma sœur. Je lui prends sa vie, et je la lui rends quand elle est à genoux."],
    ['A', "*M. Han regarde la pluie. Il a travaillé vingt ans pour cette famille et il sait reconnaître un homme qui se raconte une histoire.*"],
    ['W', 'M. Han', "— Mademoiselle Yuna est morte dans un accident. Cette femme a signé un papier."],
    ['W', 'Woo-jin', "— Ouais."],
    ['W', 'M. Han', "— Ce n'est pas la même chose."],
    ['choice', [
      { t: 'Confier le dossier à M. Han. Qu\'il le lise. Qu\'il sache.', flag: { preuve: 2 } },
      { t: 'Brûler la photo de Yuna. En finir avec le visage.', flag: { haine: 1, lucidite: 1 } },
      { t: 'Prendre une troisième pilule. Juste une. Pour dormir.', flag: { calme: 1 } }
    ]],
    ['A', "*Il sort le flacon, en prend deux, et boit au goulot d'un whisky qui coûte plus que le loyer d'un homme normal.*"],
    ['W', 'Woo-jin', "— Le 14. Elle sortira par la porte d'entrée, pas par le garage. Et Ji-eun va l'aider. Elle va même y prendre du plaisir."],
    ['A', "*Sur le bureau, un dossier. Sur le dossier, une photo de Yuna. Il la retourne face contre bois.*"],
    ['flag', 'mensonge_plan', 1]
  ]
},

{
  id: 'ch23', phase: 2, phaseName: 'Le plan B', title: 'Jour 1 840 — Seo-yeon',
  nodes: [
    ['bg', 'corridor'],
    ['A', "*Elle ne frappe pas. Elle entre comme si la serrure l'avait reconnue.*"],
    ['spr', 'seoyeon'],
    ['A', "*Robe rouge, manteau ouvert, un parfum qui sent le bois brûlé. Elle s'assoit sur le lit sans y être invitée et regarde Naia comme on regarde une photo déjà vue.*"],
    ['W', 'Seo-yeon', "— Je m'appelle Seo-yeon. Je l'ai eu avant toi. Il m'a laissée sortir."],
    ['N', 'Naia', "— Il vous a laissée?"],
    ['W', 'Seo-yeon', "— Il n'a pas eu à me sauver. J'étais d'accord avec lui. C'est ça qui l'a décidé."],
    ['N', 'Naia', "— Décidé à quoi?"],
    ['W', 'Seo-yeon', "— À me laisser partir. Il ne garde que celles qui essaient d'ouvrir la porte. Toi, tu as essayé trois fois en deux ans. Il t'aime comme on aime une dette."],
    ['N', 'Naia', "— Vous êtes venue me dire quoi?"],
    ['W', 'Seo-yeon', "— Rien. Je passais. Je peux sortir une lettre. Une. Pas deux."],
    ['choice', [
      { t: 'Écrire à ta mère. Trois lignes. Rien qui puisse la compromettre.', flag: { lien: 2, calme: 1 } },
      { t: "Écrire à l'équipe qui a reçu ton rapport. Un nom, une date.", flag: { calcul: 2, preuve: 2 } },
      { t: 'Refuser. Cette femme travaille pour quelqu\'un.', flag: { lucidite: 2 } }
    ]],
    ['A', "*Seo-yeon prend le papier sans le lire. À la porte, elle s'arrête, la main sur le chambranle.*"],
    ['W', 'Seo-yeon', "— Un détail. Il ne t'a jamais frappée, hein? Moi non plus. Cherche pas pourquoi tu restes : c'est parce qu'il te parle."],
    ['A', "*Elle remonte. Le lendemain, il y a du rouge sur le col d'une chemise dans la panière, et Ji-eun détourne les yeux quand elle la prend.*"],
    ['flag', 'seoyeon', 3]
  ]
}

);
