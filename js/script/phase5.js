/* PHASE 5 — LA VÉRITÉ, JOUR PAR JOUR */
(window.CHAPTERS = window.CHAPTERS || []).push(

{
  id: 'ch46b', phase: 5, phaseName: 'Le voisin', title: 'Jour 5 — Lucía et l\'inspectrice',
  nodes: [
    ['bg', 'office'],
    ['A', "*Lucía revient à Séoul avec une femme en manteau beige et un carnet. L'inspectrice Baek ne ressemble pas à un personnage de roman : elle ressemble à un dossier qu'on ouvre. Elle pose son stylo bien droit sur la table.*"],
    ['W', 'Baek', "*la voix plate, le stylo déjà en main* — Je reprends le dossier de la chambre. On m'a parlé d'un voisin qui vous a trouvée. Il est où, ce voisin?"],
    ['N', 'Naia', "*les mains sur la table, la voix prudente* — En haut. Il s'occupe de moi depuis le gaz."],
    ['W', 'Baek', "*sans lever les yeux de son carnet* — Il n'y a pas de bail à son nom. Pas de nom dans le registre. Le garagiste dit qu'il a payé la réparation en espèces, avec un faux nom."],
    ['A', "*Naia regarde Lucía. Lucía la regarde aussi, et pour la première fois, elle ne lui sourit pas. Son carnet reste fermé sur ses genoux.*"],
    ['W', 'Lucía', "*très basse, les yeux sur Naia* — Il y a une photo de lui devant la grille de la maison Lee, il y a six ans. Un voisin, non."],
    ['A', "*Woo-jin attend dehors, sur le trottoir, en manteau. Il est resté « le voisin » pendant cinq mois, et le mensonge a commencé à tenir tout seul comme une mauvaise charpente.*"],
    ['pov', 'Lee Woo-jin'],
    ['A', "*Dans la rue, Woo-jin compte les voitures, et il sait déjà que l'inspectrice a trouvé le garagiste. Il se dit qu'il peut encore faire tenir la version blanche. Il se dit que c'est pour l'enfant. Il ne croit pas le mot.*"],
    ['pov', null],
    ['choice', [
      { t: 'Lui montrer les notes. Sans rien affirmer.', flag: { preuve: 2, lucidite: 2, plainte: 1 }, to: 'verite' },
      { t: 'Ne rien affirmer. Tu as des notes, pas des preuves.', flag: { lien: 2, couvrir: 1 }, to: 'couvrir' },
      { t: 'Ne rien dire et regarder l\'inspectrice travailler. La laisser trouver.', flag: { calcul: 2, enquete: 1 }, to: 'rien' }
    ]],
    ['label', 'verite'],
    ['N', 'Naia', "*la voix posée, le carnet poussé sur la table* — Je ne sais pas qui il est. Mais j'ai des notes de ma main qui me disent de ne pas le croire."],
    ['A', "*Elle pose le carnet sur la table, ouvert à une page qu'elle ne se rappelle pas avoir écrite. L'inspectrice ne sourit pas. Elle note. Lucía ferme les yeux, une seconde, et les rouvre.*"],
    ['W', 'Baek', "*très calme, l'ongle sur une ligne du carnet* — Des notes de votre main, et vous ne savez pas qui il est. D'accord. Nous allons avoir besoin de beaucoup de pages."],
    ['goto', 'apres'],
    ['label', 'couvrir'],
    ['N', 'Naia', "*le regard qui fuit, la voix trop lisse* — Je ne sais rien de lui. Il a été gentil. C'est tout."],
    ['A', "*L'inspectrice la regarde comme on regarde une femme qui protège un homme qui pourrait être deux hommes.*"],
    ['W', 'Baek', "*sans se fâcher, le stylo posé* — Vous savez que je reviendrai."],
    ['N', 'Naia', "*très basse, le menton baissé* — Oui."],
    ['goto', 'apres'],
    ['label', 'rien'],
    ['A', "*Elle ne dit rien. Elle laisse l'inspectrice poser ses questions, ranger ses papiers, repartir. Le silence est une stratégie, et elle est bonne.*"],
    ['W', 'Baek', "*sur le pas de la porte, presque amusée* — Dans ce dossier, personne ne me dit jamais la vérité. C'est comme ça que je la trouve."],
    ['goto', 'apres'],
    ['label', 'apres'],
    ['A', "*Le soir, elle attend Woo-jin sur le palier. Il porte des courses. Il ne fait pas de bruit en montant, jamais.*"],
    ['N', 'Naia', "*la voix basse, les bras croisés* — L'inspectrice a trouvé le garagiste."],
    ['W', 'Woo-jin', "*posant les sacs, sans se défendre* — Je sais.", 'broken'],
    ['N', 'Naia', "*le regard droit dans le sien* — Tu restes le voisin jusqu'à quand?"],
    ['W', 'Woo-jin', "*très calme, les clés encore à la main* — Jusqu'à la naissance. Après, je m'en vais."],
    ['A', "*Elle ne répond pas. Il ne sait pas qu'elle doute de lui. Elle ne sait pas qu'il vient de lui promettre encore une chose pour la garder.*"],
    ['flag', 'inspectrice', 3]
  ]
},

{
  id: 'ch46c', phase: 5, phaseName: 'Le voisin', title: 'Jour 6 — La sœur et l\'homme de main',
  nodes: [
    ['bg', 'street'],
    ['A', "*Yuna l'attend au bas de l'immeuble, manteau gris, cigarette éteinte. M. Han est deux mètres derrière, comme toujours, et la fumée monte dans le froid. La neige s'accroche aux rampes.*"],
    ['W', 'Yuna', "*la voix basse, le regard vers les fenêtres* — Il ne peut pas rester le voisin jusqu'à la naissance. Mon père a envoyé quelqu'un à la maternité réserver une chambre."],
    ['N', 'Naia', "*les mains dans les poches, la voix prudente* — Il s'occupe de moi."],
    ['W', 'Yuna', "*un demi-sourire triste, les yeux sur elle* — Il s'occupe de toi depuis bien plus longtemps que le gaz. Ça s'appelle d'une autre façon."],
    ['A', "*M. Han ne dit rien. Il tient une cigarette qu'il n'allume pas, et sa main est mouillée de neige.*"],
    ['W', 'M. Han', "*très calme, la cigarette qui tremble à peine* — Elle a raison. J'ai reçu l'ordre de te suivre. J'ai répondu que je ne te trouvais pas."],
    ['N', 'Naia', "*les yeux sur lui, la voix nette* — Tu as déjà vu des comptes de maison? Les miens tiennent en deux colonnes, et ils tombent juste."],
    ['W', 'M. Han', "*sans se défendre, le regard baissé* — Non. Je sais seulement lire une adresse."],
    ['N', 'Naia', "*la voix dure, le carnet serré contre elle* — Alors retiens celle-ci : je ne sais pas encore qui il est. Et laisse-moi mes notes tranquilles."],
    ['A', "*M. Han regarde le carnet, puis la rue, et il ne répond pas. Ces pages pèsent plus lourd qu'un nom, et tout le monde l'a compris.*"],
    ['N', 'Naia', "*la voix plus douce, presque triste* — Et si tu me trouvais?"],
    ['W', 'M. Han', "*très bas, la mâchoire serrée* — Ma fille a changé d'école trois fois cette année. Un jour, quelqu'un la trouvera pour moi."],
    ['A', "*Le silence tombe comme la neige : lentement, et partout.*"],
    ['W', 'Yuna', "*la voix qui se durcit, les yeux sur Naia* — Décide, Naia. Parce que si mon père lit le dossier avant nous, c'est lui qui raconte l'histoire."],
    ['choice', [
      { t: 'Faire publier le dossier avec Lucía avant le père. Tout sort.', flag: { preuve: 3, publier_tot: 1 }, to: 'publier' },
      { t: 'Protéger Han et son enfant. Ta vie contre la sienne, ça se négocie.', flag: { lien: 2, han_promesse: 1 }, to: 'han' },
      { t: 'Leur dire que Woo-jin ne sait pas que tu doutes. Garder l\'avantage.', flag: { calcul: 3, avantage: 1 }, to: 'avantage' }
    ]],
    ['label', 'publier'],
    ['N', 'Naia', "*la voix ferme, le menton levé* — On publie. Ce soir. Dossier complet, page deux cent un comprise."],
    ['W', 'Yuna', "*sans une seconde d'hésitation* — Mon nom sera dans le dossier."],
    ['N', 'Naia', "*très calme, le regard droit* — Oui. Ton nom, le sien, le mien. On ne cache plus personne."],
    ['goto', 'apres'],
    ['label', 'han'],
    ['N', 'Naia', "*doucement, la main sur le bras de M. Han* — Prends ta fille et pars. Je dirai que tu ne savais rien. Rien de plus."],
    ['W', 'M. Han', "*la voix qui se casse, la cigarette oubliée* — Et toi?"],
    ['N', 'Naia', "*un pâle sourire, la main qui retombe* — Moi, je reste. J'ai un enfant à pouponner."],
    ['A', "*Il hoche la tête. Avant de partir, il pose une clé sur le muret : celle de la porte de service.*"],
    ['goto', 'apres'],
    ['label', 'avantage'],
    ['N', 'Naia', "*la voix basse, presque un murmure* — Il croit que je ne doute pas. Je le laisserai croire jusqu'à la naissance. Après, on verra."],
    ['W', 'Yuna', "*les sourcils froncés, la voix prudente* — C'est dangereux."],
    ['N', 'Naia', "*sans ciller* — C'est la seule chose que je sais faire sans lui."],
    ['goto', 'apres'],
    ['label', 'apres'],
    ['A', "*Le lendemain, la maternité appelle : une chambre a été réservée et payée par une fondation. Naia note le nom de la fondation sur son carnet.*"],
    ['A', "*Woo-jin fait à manger ce soir-là. Il coupe tout en petits morceaux. Il ne sait pas qu'elle lit par-dessus son épaule, et qu'elle compte.*"],
    ['flag', 'sœur_han', 3],
    ['jump', 'ch47']
  ]
}

);
