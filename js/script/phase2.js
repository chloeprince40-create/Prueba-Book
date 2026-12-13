/* PHASE 2 — L'ANNÉE CINQ */
(window.CHAPTERS = window.CHAPTERS || []).push(

{
  id: 'ch13', phase: 2, phaseName: 'Le plan B', title: 'Le gaz',
  nodes: [
    ['bg', 'room'], ['gas'],
    ['A', "*Le gaz entre par la grille avec un sifflement doux, presque un soupir de gorge. Naia le reconnaît avant de le sentir : ça sent le linge propre et le métal froid.*"],
    ['A', "*Elle compte. Un. Deux. Trois. À quatre, le plafond commence à perdre ses angles.*"],
    ['A', "*Cette fois, la porte s'ouvre avant qu'elle ne perde connaissance. Une silhouette entre, grande, en noir, et reste immobile sur le seuil comme si elle avait oublié pourquoi elle venait.*"],
    ['W', 'Woo-jin', "— ...Tu dors pas encore."],
    ['A', "*Sa voix n'est plus filtrée. Elle est basse, rauque, et elle vient de la pièce, pas du mur. Naia garde les yeux fermés.*"],
    ['N', 'Naia', "— Je dors jamais vraiment."],
    ['A', "*Il s'approche. Le parquet ne craque pas. Il a marché comme ça toute sa vie : sans laisser de trace.*"],
    ['A', "*Quelque chose de froid touche son avant-bras. Le canon d'une seringue, ou le dos d'un couteau. Elle ne sait pas. Elle ne veut pas savoir.*"],
    ['W', 'Woo-jin', "— Quatre ans et demi. Tu devrais être morte depuis longtemps."],
    ['N', 'Naia', "— Je sais."],
    ['W', 'Woo-jin', "— Pourquoi t'es pas morte?"],
    ['N', 'Naia', "— Parce que vous avez jamais fini le travail."],
    ['A', "*Il rit, une fois, sans joie. Puis le froid quitte son bras. Elle entend le métal se poser sur la tablette, et le bruit d'un homme qui s'assoit par terre, tout près, dos au lit.*"],
    ['W', 'Woo-jin', "— Demain, je te tue."],
    ['N', 'Naia', "— Vous dites ça depuis deux ans."],
    ['W', 'Woo-jin', "— Demain, c'est vrai."],
    ['A', "*Elle ouvre les yeux. La silhouette est là, dans le noir, à un mètre. Elle ne voit pas le visage. Elle voit la ligne d'une épaule et la main posée sur un genou, et cette main tremble.*"],
    ['choice', [
      { t: 'Ouvrir les yeux. Voir son visage, enfin.', flag: { lucidite: 2 } },
      { t: 'Garder les yeux fermés. Il croit que tu dors, laisse-le croire.', flag: { calcul: 2 } },
      { t: 'Dire : « Faites-le. Ou sortez. »', flag: { haine: 2, choix_vie: 1 } }
    ]],
    ['A', "*Le gaz fait son travail. Le plafond se penche. La dernière chose que Naia entend, c'est une chaise qu'on tire et le bruit d'un homme qui s'assoit près d'elle pour attendre que son propre courage revienne.*"],
    ['A', "*Il ne revient pas.*"],
    ['A', "*Quand elle revient, il y a un verre d'eau et une plaquette blanche sur la table. Pas de seringue. Pas de couteau.*"],
    ['A', "*Sur le verre, l'empreinte d'un pouce. Grande, propre, posée deux fois au même endroit. Sur la plaquette, un seul comprimé manque, et ce n'est pas un somnifère : c'est un anxiolytique.*"],
    ['N', 'Naia', "— Vous avez eu peur."],
    ['W', 'Woo-jin', "— Oui."],
    ['N', 'Naia', "— De quoi?"],
    ['W', 'Woo-jin', "— De trouver ça facile."],
    ['A', "*Il est assis dans le couloir, la porte entrouverte, et il ne la regarde pas. Il tient le couteau dans la main, la lame vers le bas, comme un objet qu'il a oublié de reposer.*"],
    ['N', 'Naia', "— Vous l'avez tenu combien de temps?"],
    ['W', 'Woo-jin', "— Quatre heures."],
    ['N', 'Naia', "— Et vous avez fait quoi?"],
    ['W', 'Woo-jin', "— J'ai regardé ta nuque."],
    ['A', "*Il dit ça sans y mettre de poids, comme un homme qui avoue un crime plus petit que le vrai.*"],
    ['flag', 'planB', 1]
  ]
},

{
  id: 'ch14', phase: 2, phaseName: 'Le plan B', title: "Ce qu'il n'a pas fait",
  nodes: [
    ['bg', 'room'], ['warm', true],
    ['A', "*Elle se réveille avec la couverture remontée jusqu'au menton et un verre d'eau sur la tablette. Le couteau a disparu. Les pilules aussi.*"],
    ['W', 'Woo-jin', "— Tu as dormi quatorze heures."],
    ['N', 'Naia', "— Vous êtes entré."],
    ['W', 'Woo-jin', "— Oui."],
    ['N', 'Naia', "— Vous aviez quoi dans la main?"],
    ['A', "*Un silence qui dure trop. À la grille, la fumée sort plus vite qu'elle ne monte : il souffle vers le plafond, la tête renversée.*"],
    ['W', 'Woo-jin', "— Un truc qui aurait réglé mon problème."],
    ['N', 'Naia', "— Alors pourquoi?"],
    ['W', 'Woo-jin', "— Parce que t'avais l'air con avec tes yeux fermés."],
    ['A', "*Elle rit. Il ne rit pas. Le verre d'eau tremble légèrement dans sa main à elle, pas dans la sienne.*"],
    ['W', 'Woo-jin', "— J'ai un nouveau plan."],
    ['N', 'Naia', "— Encore."],
    ['W', 'Woo-jin', "— Celui-là, tu vas l'aimer. Je vais te sortir d'ici."],
    ['A', "*Elle se redresse si vite que le sang lui manque. Elle attend la suite. La condition. Le prix. Il n'y a pas de prix, et c'est ça qui est pire.*"],
    ['N', 'Naia', "— Pourquoi?"],
    ['W', 'Woo-jin', "— Parce que te tuer, c'est trop facile. Et j'ai jamais aimé les choses faciles."],
    ['A', "*C'est un mensonge. Elle ne sait pas encore de quel côté : du plan, ou de la phrase.*"],
    ['A', "*Les jours suivants, il devient presque gentil. Il apporte un miroir. Il apporte de la lumière douce. Il ne parle plus de la mort du tout, et c'est cette absence qui réveille Naia la nuit.*"],
    ['N', 'Naia', "— Vous préparez quoi?"],
    ['W', 'Woo-jin', "— Rien. Je prépare toi."],
    ['choice', [
      { t: 'Demander ce qu\'il attend en échange.', flag: { calcul: 2, lucidite: 1 } },
      { t: 'Le croire. Juste une fois.', flag: { lien: 2 } },
      { t: 'Lui dire que tu ne le croiras pas avant d\'être dehors.', flag: { lucidite: 2 } }
    ]],
    ['A', "*Il reprend le dossier de son rapport. Il le lit à voix haute, page par page, comme un homme qui se soigne avec du poison.*"],
    ['W', 'Woo-jin', "— Page douze. « Le bénéficiaire effectif n'a pas pu être identifié. » T'as écrit ça. En sachant que c'était faux?"],
    ['N', 'Naia', "— Je l'ai écrit parce qu'on me l'a demandé."],
    ['W', 'Woo-jin', "— Et t'as pas demandé pourquoi."],
    ['N', 'Naia', "— J'avais vingt-deux ans et un loyer."],
    ['A', "*Il referme le dossier. Il le pose sur la tablette, bien droit, et pour la première fois depuis cinq ans il la regarde en face, dans les yeux, sans filtre et sans caméra entre eux.*"],
    ['W', 'Woo-jin', "— Moi aussi j'avais vingt-cinq ans et un nom. Ça excuse rien."],
    ['A', "*Le soir, le plateau arrive avec deux verres. Il n'en touche qu'un. L'autre reste plein, à côté du lit, jusqu'au matin.*"],
    ['flag', 'planAmour', 1]
  ]
},

{
  id: 'ch15', phase: 2, phaseName: 'Le plan B', title: 'La dernière nuit',
  nodes: [
    ['bg', 'room'], ['warm', true], ['gas'],
    ['A', "*La dernière nuit commence comme les autres : le gaz, la lumière qui baisse, la porte qui s'ouvre.*"],
    ['A', "*Il entre sans masque. Naia a les yeux fermés — elle les a fermés depuis quatre ans, chaque fois, comme on ferme un livre. Mais cette fois elle les ouvre à moitié, et elle voit une chose qu'elle n'oubliera jamais : un homme debout dans le noir, qui n'ose pas avancer.*"],
    ['W', 'Woo-jin', "— Demain, tu pars."],
    ['N', 'Naia', "— Je sais."],
    ['W', 'Woo-jin', "— Tu sais rien."],
    ['A', "*Le lit s'enfonce. Il s'est assis au bord. Il sent le tabac, l'alcool cher et le savon. Il tremble — pas les mains : la respiration.*"],
    ['W', 'Woo-jin', "— J'ai apporté quelque chose."],
    ['N', 'Naia', "— Une arme?"],
    ['W', 'Woo-jin', "— Oui."],
    ['A', "*Le métal se pose sur la tablette, à côté du verre. Puis il ne bouge plus pendant très longtemps. Le gaz est à mi-dose. La pièce est tiède et lointaine.*"],
    ['N', 'Naia', "— Alors faites-le."],
    ['W', 'Woo-jin', "— ...Non."],
    ['A', "*Elle entend un homme se pencher, et sa main se pose sur son visage, sur sa joue, avec une maladresse d'adolescent. Comme s'il touchait une chose qu'il n'a pas le droit de casser.*"],
    ['W', 'Woo-jin', "— Ouvre pas les yeux."],
    ['N', 'Naia', "— Pourquoi?"],
    ['W', 'Woo-jin', "— Parce que si tu me vois, après, je pourrai plus te sortir d'ici."],
    ['A', "*Elle garde les yeux fermés. Elle pourrait le repousser. Elle pourrait crier. Elle ne fait ni l'un ni l'autre, et elle ne saura jamais, plus tard, si c'était la peur, la fatigue, ou cette chose plus laide qu'elle refuse de nommer.*"],
    ['A', "*Le reste de la nuit ne laisse pas de mots propres. Il laisse une main qui ne se retire pas, une respiration qui se casse, un homme qui dit son nom une seule fois, très bas, comme une excuse qu'il n'ose pas prononcer en entier.*"],
    ['A', "*Le gaz revient avant l'aube. Elle ne sent pas le moment où elle perd pied. Elle sent seulement qu'on la recouvre, qu'on remonte le drap, et qu'une bouche se pose sur son front, très vite, comme une chose volée.*"],
    ['choice', [
      { t: 'Te réveiller avant lui. Le regarder partir. Voir son dos.', flag: { lucidite: 2, haine: 1 } },
      { t: 'Ne pas bouger. Laisser la nuit finir sans lui donner un visage.', flag: { calcul: 2, calme: 1 } },
      { t: 'Lui prendre le poignet, dans le noir, et le tenir jusqu\'au gaz.', flag: { lien: 3 } }
    ]],
    ['A', "*Quand elle se réveille, il y a une valise au pied du lit, des vêtements à sa taille, et un passeport à son nom. Le passeport est vrai. C'est ça, le plus étrange.*"],
    ['N', 'Naia', "— ...Vous êtes sérieux."],
    ['W', 'Woo-jin', "— Je te l'avais dit. Te tuer, c'est trop facile."],
    ['A', "*Elle se lève. Ses jambes la portent. Elle fait le tour de la pièce, neuf pas sur cinq, et elle s'arrête devant la tablette où il n'y a plus rien : ni couteau, ni verre, ni cendre.*"],
    ['N', 'Naia', "— Hier soir. Vous avez..."],
    ['W', 'Woo-jin', "— Oui."],
    ['N', 'Naia', "— Pourquoi?"],
    ['W', 'Woo-jin', "— Parce que j'ai voulu. Et parce que j'ai pas le droit."],
    ['A', "*Le silence est si épais qu'il en devient une troisième personne dans la pièce. Naia prend la valise. Elle ne dit pas au revoir. Elle ne sait pas encore qu'elle le reverra.*"],
    ['flag', 'nuit', 3]
  ]
},

{
  id: 'ch16', phase: 2, phaseName: 'Le plan B', title: 'Vengeance',
  nodes: [
    ['bg', 'office'],
    ['A', "*Il pleut sur Séoul. Woo-jin est debout devant la baie, une cigarette éteinte entre deux doigts, et M. Han attend derrière lui sans bouger.*"],
    ['W', 'Woo-jin', "— Elle sera libre. Vraiment libre. Papiers propres, compte à son nom, appartement."],
    ['W', 'M. Han', "— Et ensuite?"],
    ['W', 'Woo-jin', "— Ensuite, le monde s'occupe d'elle. Le monde est pas gentil avec les gens qui reviennent de nulle part."],
    ['A', "*Il allume enfin la cigarette. La flamme éclaire son visage une seconde : les traits sont ceux d'un homme qui n'a pas dormi depuis des semaines.*"],
    ['W', 'Woo-jin', "— Elle va tomber. Elle tombera plusieurs fois. Et moi, je serai là pour la ramasser."],
    ['W', 'M. Han', "— Vous appelez ça comment?"],
    ['W', 'Woo-jin', "— Une vengeance. Elle m'a pris ma sœur. Je lui prends sa vie, et je la lui rends quand elle est à genoux."],
    ['A', "*M. Han ne répond pas. Il regarde la pluie. Il a travaillé vingt ans pour cette famille et il sait reconnaître un homme qui se raconte une histoire.*"],
    ['W', 'M. Han', "— Mademoiselle Yuna est morte dans un accident. Cette femme a signé un papier."],
    ['W', 'Woo-jin', "— Ouais."],
    ['W', 'M. Han', "— Ce n'est pas la même chose."],
    ['A', "*Woo-jin ne se retourne pas. Il fume. Derrière la vitre, la ville brille comme une chose qu'on peut acheter.*"],
    ['W', 'Woo-jin', "— Prépare la voiture. Le 14. Elle sortira par la porte d'entrée, pas par le garage."],
    ['W', 'M. Han', "— Et Ji-eun?"],
    ['W', 'Woo-jin', "— Ji-eun va l'aider. Elle va même y prendre du plaisir."],
    ['A', "*Quand la porte se referme, Woo-jin reste seul. Il sort de sa poche un flacon de comprimés, en prend deux, et boit au goulot d'un whisky qui coûte plus que le loyer d'un homme normal.*"],
    ['A', "*Sur le bureau, un dossier. Sur le dossier, une photo de Yuna. Il la retourne face contre bois.*"],
    ['W', 'Woo-jin', "— ...Je sais. Je sais ce que je fais."],
    ['A', "*Il le dit à personne. C'est la première fois qu'il parle tout seul depuis la mort de sa sœur.*"],
    ['choice', [
      { t: 'Confier le dossier à M. Han. Qu\'il le lise. Qu\'il sache.', flag: { preuve: 2 } },
      { t: 'Brûler la photo. En finir avec le visage.', flag: { haine: 1, lucidite: 1 } },
      { t: 'Prendre une troisième pilule. Juste une. Pour dormir.', flag: { calme: 1 } }
    ]],
    ['A', "*Il ne dort pas. À cinq heures, il est encore habillé, assis dans le noir, la main à plat sur la poitrine, et il écoute son propre cœur comme un locataire écoute les voisins du dessus.*"],
    ['A', "*Le matin, il appelle son cardiologue. Il demande combien de temps il lui reste. Le cardiologue refuse de répondre. Il paie six mois d'avance.*"],
    ['flag', 'mensonge_plan', 1]
  ]
},

{
  id: 'ch16b', phase: 2, phaseName: 'Le plan B', title: 'Seo-yeon',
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
    ['A', "*Naia compte les secondes. Trois ans de chambre lui ont appris que le silence est un endroit où l'on peut cacher une arme.*"],
    ['W', 'Seo-yeon', "— Il m'a eue deux ans. Même chambre. Même protocole. Sauf que moi, je lui parlais. Toi, tu le laisses parler. C'est pour ça que tu dures."],
    ['N', 'Naia', "— Vous êtes venue me dire quoi?"],
    ['W', 'Seo-yeon', "— Rien. Je passais. Je remonte dans une heure. Je peux sortir une lettre. Une. Pas deux."],
    ['choice', [
      { t: 'Écrire à ta mère. Trois lignes. Rien qui puisse la compromettre.', flag: { lien: 2, calme: 1 } },
      { t: "Écrire à l'équipe qui a reçu ton rapport. Un nom, une date.", flag: { calcul: 2, preuve: 2 } },
      { t: 'Refuser. Cette femme travaille pour quelqu\'un.', flag: { lucidite: 2 } }
    ]],
    ['A', "*Seo-yeon prend le papier sans le lire. À la porte, elle s'arrête, la main sur le chambranle, et dit une chose que Naia n'oubliera pas.*"],
    ['W', 'Seo-yeon', "— Un détail. Il ne t'a jamais frappée, hein? Moi non plus. Cherche pas pourquoi tu restes : c'est parce qu'il te parle."],
    ['A', "*Elle remonte. La porte du bureau s'ouvre et met longtemps à se refermer. Naia entend une voix de femme qui dit son nom à lui. Puis un silence plus long qu'une phrase.*"],
    ['A', "*Le lendemain, il y a du rouge sur le col d'une chemise dans la panière, et Ji-eun détourne les yeux quand elle la prend.*"],
    ['A', "*Trois jours plus tard, Seo-yeon revient. Elle a les yeux secs et la main qui tremble.*"],
    ['W', 'Seo-yeon', "— J'ai lu ta lettre. Je ne l'ai pas envoyée."],
    ['N', 'Naia', "— Pourquoi?"],
    ['W', 'Seo-yeon', "— Parce que si tu sors, je rentre chez moi. Et chez moi, il n'y a personne qui m'attende depuis deux ans."],
    ['A', "*Elle repart. Naia reste avec le papier dans la main et une chose nouvelle dans la poitrine : la pitié pour une femme qui n'en mérite pas.*"],
    ['flag', 'seoyeon', 3]
  ]
}

);
