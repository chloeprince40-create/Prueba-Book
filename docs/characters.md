# Character bible — La Chambre Blanche

Text basis: `js/script/phase1.js` to `phase6.js` and `endings.js`, plus the author's notes.
Each anchor below is 50+ words. Use the anchor together with the style lock in `docs/art-style.md`.
All characters must look handsome or beautiful, and clearly different from each other in silhouette and hair.

Main cast (portraits): Woo-jin, Lee father, Seo-yeon, Seo-Ah.
Text only, never painted: Naia (the point of view) and M. Han, Yuna, Ji-eun, Carmen, Lucía, Hana, Tae.

Full-body cutouts: transparent PNGs at `assets/char/<name>_<expr>_full.png` (neutral: `<name>_full.png`), 736 × 1824, used by the engine in the story. Portrait busts stay in `assets/char/` for other screens. Each full-body cutout carries the exact approved bust face for that character and expression; only the expression changes between a character's cutouts, the body, pose and clothing stay identical.

---

## Naia (point of view — text only, never painted)

**No portrait.** Naia is the player character and the point of view. She is never shown painted:
no sprite, no close-up, no candidate, no image in the game or on any page. This entry stays text only.
**Expressions:** none. She has no portrait and no expression set.

**Anchor.** A Spanish woman of twenty-four, medium height, slim and a little worn by the years, standing straight with her chin level. Warm sun-touched skin, a soft oval face with full lips and something stubborn set in the jaw. Long dark chestnut-brown hair in loose waves, grown untidy and falling over one shoulder. Warm brown eyes, straight brows. A small beauty mark beside the right corner of her mouth. Default outfit: a loose grey knit sweatshirt, soft worn cotton. Calm, guarded, quietly defiant look.

**Story facts.** Born in Bilbao; mother Carmen, friend Lucía. Captive in a white room for five years (bordeaux velvet dress given to her; white robe). In the room her hair has grown out of shape and her cheeks are hollow.

**Palette.**
- Hair: `#3b241c` (mid `#5a382a`, light `#7a513e`)
- Eyes: `#6b4226` (highlight `#9a6a3f`)
- Skin: `#d9a57f` (shadow `#b97f5d`, light `#efc7a4`)
- Clothes: `#9aa0a8` (shadow `#7d838b`), grey knit

**Keywords.** Spanish, mid-twenties, warm skin, dark wavy hair, brown eyes, soft face, stubborn, grey knit sweatshirt.

---

## Lee Woo-jin (main cast, lead — face locked: candidate B)

**Canonical face (locked).** Candidate B: `assets/candidates/woojin-B.png`. Live portraits:
`assets/char/woojin.png` (calm) and `assets/char/woojin_close.png` (colder, narrowed eyes).
Front-facing, dark near-black tousled hair with a soft fringe over the forehead, narrow dark eyes,
pale cool skin, tiny mole under the left eye, black turtleneck. These are the canonical colours:
hair `#16171b` (mid `#24262c`, light `#3a3d45`), eyes `#25211f` (highlight `#4a403a`),
skin `#dcc7b6` (shadow `#b59e8d`, light `#f2e2d4`), turtleneck `#15161a`, coat `#23262c`.
This portrait is the style anchor for every other character.

**Expressions (live portraits, 880 × 1184):**
- neutral — `assets/char/woojin.png`
- cold / angry — `assets/char/woojin_close.png` (narrowed eyes, hard face)
- soft / tender — `assets/char/woojin_soft.png` (a small aloof smirk, mouth nearly flat, half-lidded eyes looking away, for the confession and the quiet moments with Tae)
- broken / vulnerable — `assets/char/woojin_broken.png` (eyes lowered, brows gently drawn, mouth tight, when the truth comes out)
- fear / panic — `assets/char/woojin_fear.png` (eyes a little wider, brows tense, mouth set tight, when he is cornered)

Every expression uses the locked neutral portrait as its only image reference. Only the expression changes;
the hair, hairline, face shape, jaw, nose, eyes, eyebrows, skin, mole and black turtleneck stay the same.

**Anchor.** A tall Korean man of thirty, slim and broad in the shoulders, perfectly upright. A lean sharp jaw, a long straight nose, a small mouth held tight. Pale cool skin. Dark near-black hair, tousled and soft, falling in loose strands over the forehead and around the ears. Dark eyes, narrow and deep, with a cold, restrained gaze. A tiny mole under the left eye. Default outfit: a black turtleneck, or a dark wool coat over black. Handsome, cold, composed, barely holding something in.

**Story facts.** Son of Lee father. Sister Yuna. CEO of the family group; spent five years keeping Naia in the room, talking to her through the intercom. Speaks little, holds himself still.

**Palette.**
- Hair: `#16171b` (mid `#24262c`, light `#3a3d45`)
- Eyes: `#25211f` (highlight `#4a403a`)
- Skin: `#dcc7b6` (shadow `#b59e8d`, light `#f2e2d4`)
- Clothes: `#15161a` (turtleneck), coat `#23262c`

**Keywords.** Korean, thirty, tall, sharp jaw, dark tousled hair, dark eyes, pale skin, black turtleneck, cold, restrained, handsome.

---

## Lee father (main cast)

**Canonical face (locked).** `assets/char/father.png`. Made from Woo-jin B as the only reference:
the same long sharp jaw, the same narrow dark eye shape, older, heavier-set and colder, deep lines
around the mouth, short swept-back dark hair with steel-grey at the temples, weathered pale skin,
charcoal three-piece suit, white shirt, dark tie.

**Anchor.** A Korean man of about sixty-five, tall and heavy-set with a straight back and broad chest. An older, harder version of his son: the same long sharp jaw and straight nose, thicker and set in stone, with deep lines around the mouth. Short swept-back dark hair with steel-grey at the temples (nearly steel-grey all over). Dark, flat, exact eyes under strong brows. Weathered pale skin, a faint grey shadow on the jaw. Default outfit: a dark charcoal three-piece suit, white shirt, dark tie. Cold, composed, imposing, never soft.

**Story facts.** Head of the Lee group. Sent M. Han to guard the room, paid for Seo-yeon's engagement, sees Naia as an intruder. Must still read as Woo-jin's father.

**Expressions (live portraits, 880 × 1184):**
- neutral — `assets/char/father.png`
- stern / disgusted — `assets/char/father_stern.png`
- cold thin smile — `assets/char/father_smile.png`
- angry — `assets/char/father_angry.png`

Every expression uses the locked neutral portrait as its only image reference. Only the expression changes;
the hair, face, suit and tie stay the same.

**Palette.**
- Hair: `#8a8d92` (light `#aeb2b8`, dark `#6a6d72`)
- Eyes: `#2f2a28` (highlight `#554d49`)
- Skin: `#c9b6a5` (shadow `#a08d7d`, light `#e0d0c2`)
- Clothes: `#23262b` suit, shirt `#e8e6e1`, tie `#3a3f48`

**Keywords.** Korean, mid-sixties, tall, heavy-set, steel-grey hair combed back, sharp jaw, dark eyes, charcoal suit, hard, cold, imposing.

---

## Seo-yeon (main cast)

**Anchor.** A Korean woman of thirty, tall and slender with a long neck and narrow shoulders. A cool oval face, high cheekbones, a pointed chin, thin straight brows, brown almond eyes with a cool, appraising look, lips closed in a fine line. Glossy jet-black hair, straight and sharp, cut to the collarbone or pinned back. Porcelain pale skin. A slim silver earring. Default outfit: a deep red fitted dress, or a dark open coat over it. Elegant, cold, refined, expensive.

**Story facts.** Engaged to the Lee family before Naia; was kept in the room and let out. Wore a red dress and a wood-smoke perfume. Later in a plain grey pull, with no dress and no perfume.

**Expressions (live portraits, 880 × 1184):**
- neutral — `assets/char/seoyeon.png`
- soft smile — `assets/char/seoyeon_smile.png`
- cold / distant — `assets/char/seoyeon_cold.png`
- worried / hurt — `assets/char/seoyeon_worried.png`

All four expressions share the same dark brown eyes. Every expression uses the locked neutral portrait as its only image reference. Only the expression changes;
the hair, face, silver earring and red dress stay the same.

**Palette.**
- Hair: `#191618` (light `#343032`)
- Eyes: `#332a27` (highlight `#5a4a42`)
- Skin: `#e6d2c4` (shadow `#c2a999`, light `#f7e9de`)
- Clothes: `#8e1f2a` dress (shadow `#6a1620`), grey pull `#8b8e93`

**Keywords.** Korean, thirty, tall, slender, jet-black sleek hair, porcelain skin, cold refined beauty, red dress, elegant, aloof.

---

## Seo-Ah (main cast)

**Anchor.** A Korean woman of twenty-two, small and slender with soft rounded shoulders. A soft heart-shaped face, round cheeks, a small nose, large light-brown eyes with a gentle, open look, soft full lips. Loose light-brown hair in a soft shoulder-length cut with a light fringe, a little wavy at the ends. Very pale creamy skin. A small freckle on the left cheek. Default outfit: a soft cream knit cardigan over a white collar. Younger, softer, paler than Seo-yeon, warm and a little shy.

**Story facts.** Named in the author's cast list. Younger, softer and paler counterpart to Seo-yeon. Her only scene so far is the visit in chapter `ch14` (phase 1), where she is calm and cold; the cold expression is used there.

**Expressions (live portraits, 880 × 1184):**
- neutral — `assets/char/seoah.png`
- cold / distant — `assets/char/seoah_cold.png`
- bright smile — `assets/char/seoah_smile.png`
- sad / tears — `assets/char/seoah_sad.png`
- afraid — `assets/char/seoah_afraid.png`
- angry — `assets/char/seoah_angry.png`

Every expression uses the locked neutral portrait as its only image reference. Only the expression changes;
the hair, face, freckles, cardigan and white collar stay the same.

**Palette.**
- Hair: `#5c4336` (light `#82624e`, dark `#3f2d25`)
- Eyes: `#8a6a4a` (highlight `#b28f6b`)
- Skin: `#efdccd` (shadow `#cbb2a1`, light `#fbf0e6`)
- Clothes: `#d8cfc2` cardigan (shadow `#b4aa9c`), collar `#f2efe9`

**Keywords.** Korean, early twenties, small, soft face, light-brown soft hair with fringe, light-brown eyes, pale creamy skin, cream cardigan, gentle, sweet, pretty.

---

## M. Han (text-only)

**Anchor.** A Korean man of about fifty-five, medium height, neat and plain, standing very still with his hands crossed in front of him. A wide calm face, flat cheeks, tired exact eyes like an accountant's, a thin mouth. Short iron-grey hair cut close, square at the sides. Dry light-tan skin. A plain dark grey suit, no tie, a single key on a steel ring. Quiet, careful, without cruelty and without warmth.

**Story facts.** Guard of the house. Opens the corridor door with his key; brings the trays; says the rules of the house.

**Palette.** Hair `#4a4c50` · Eyes `#3b3733` · Skin `#cbb39c` · Clothes `#2a2d33` (suit), `#d9d7d2` (shirt)

**Keywords.** Korean, fifties, medium height, close grey hair, tired exact eyes, wide calm face, plain dark grey suit, steel key, composed, grey, invisible.

---

## Yuna (text-only)

**Anchor.** A Korean woman of about twenty-eight, slim and elegant, with her brother's long jaw softened and his dark eyes worn tired. Long straight black hair with a side part. Pale skin, a mouth held shut, a grey wool coat with the collar up. A cigarette she does not light between two fingers. Looks like Woo-jin, but twenty years of silence sit on her face. Cold, guarded, sad.

**Story facts.** Woo-jin's sister. Died in a car accident years ago (photo kept in a book, page thirty); appears in later chapters, alive and silent. Signs for the marriage; speaks about the accident.

**Palette.** Hair `#1a181b` · Eyes `#2c2622` · Skin `#d9c5b4` · Clothes `#6e737a` (grey coat)

**Keywords.** Korean, late twenties, slim, long straight black hair, pale skin, grey coat, tired dark eyes, cold, guarded, sad.

---

## Ji-eun (text-only)

**Anchor.** A Korean woman of about thirty-five, neat and sharp, walking fast on high heels. A thin angular face, sharp eyes, a small tight mouth. Black hair pulled back into a tight bun with no loose strand. Light tan skin. A grey fitted skirt suit and an oversized silver watch that slides on her wrist. A company badge on a lanyard. Quick, dry, a little tired, more human than she lets show.

**Story facts.** Woo-jin's assistant for six years. Visits the room with the tray; sent a photo of page 201; keeps a receipt with her name in the margin.

**Palette.** Hair `#2a1d1a` · Eyes `#332a24` · Skin `#d8b89c` · Clothes `#33373d` (suit), watch `#c9ccd1`

**Keywords.** Korean, mid-thirties, thin angular face, tight black bun, grey skirt suit, oversized watch, heels, dry, efficient, guarded.

---

## Carmen (text-only)

**Anchor.** A Spanish woman of about sixty, small and strong, with a round open face and laugh lines. Short wavy grey-brown hair. Warm deep-brown eyes behind thin gold glasses. Sun-burnt tan skin. A wide-brimmed straw hat that is too big for her, a light summer blouse, sandals. Quick, warm, stubborn; the same mouth as Naia, softened by age. She hugs hard and does not let go first.

**Story facts.** Naia's mother, lives in Bilbao (and later Seville). Believes Naia works in Seoul and is too busy to call. Arrives two days before the wedding with a hat too big and spring sandals.

**Palette.** Hair `#6b6660` · Eyes `#5a3d28` · Skin `#c99870` · Clothes `#d8c7a4` (blouse), hat `#b79a6a`

**Keywords.** Spanish, sixty, small, round warm face, short grey-brown hair, gold glasses, tan skin, big straw hat, summer blouse, warm, stubborn, motherly.

---

## Lucía (text-only)

**Anchor.** A Spanish woman of about thirty, medium height, firm and plain, with a straight back. A narrow lively face, dark quick eyes, dark brows, a wide straight mouth. Dark brown straight hair in a blunt bob to the jaw. Olive-warm skin. A rust terracotta scarf and a wool coat. A notebook in her coat pocket. Dry, direct, loyal; she asks questions and writes down the answers.

**Story facts.** Neighbour of Naia and Carmen in Bilbao; visits every Tuesday; flies to Seoul and later brings the inspector. Writes the book in one ending.

**Palette.** Hair `#2e1f19` · Eyes `#4a3728` · Skin `#cfa27f` · Clothes `#a3523c` (scarf), coat `#4a4d52`

**Keywords.** Spanish, thirty, narrow lively face, dark straight bob, olive skin, terracotta scarf, notebook, direct, loyal, journalist.

---

## Hana (text-only)

**Anchor.** A Korean woman of about twenty-eight, warm and practical, with a round friendly face and bright eyes. Shoulder-length wavy auburn-brown hair, loosely tied back with strands escaping. Light warm skin, a few freckles across the nose. A soft olive-green padded coat, a scarf, flat boots. A kettle in one hand, a towel over her shoulder. Calm, kind, steady; the friend who asks no questions when asked for no questions.

**Story facts.** Naia's friend outside Seoul. Keeps Tae for a week in one ending. Lives far from the city, near the sea.

**Palette.** Hair `#6e3f2a` · Eyes `#4a3c2a` · Skin `#d3a98a` · Clothes `#4f5d58` (green coat), scarf `#c7b299`

**Keywords.** Korean, late twenties, round friendly face, wavy auburn hair loosely tied, freckles, olive padded coat, warm, steady, kind.

---

## Tae (text-only, baby)

**Anchor.** A Korean baby boy of a few months, small and healthy, round cheeks, a little tuft of fine dark hair, dark eyes wide open, warm light skin. A plain white cotton onesie, soft and clean. Held against Naia's shoulder, head turned to one side, mouth open asleep. Soft, warm, the only light thing in the story.

**Story facts.** Naia and Woo-jin's son, born in a hospital. Learns to walk in the epilogue; stays with Hana; plays with a spoon on a floor in Seville.

**Palette.** Hair `#2a1d17` · Eyes `#3a2b22` · Skin `#e0b896` · Clothes `#f1ece4`

**Keywords.** Korean baby, few months old, round cheeks, fine dark hair, dark eyes, white cotton onesie, soft, warm, asleep, peaceful.
