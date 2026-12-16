# Art direction — La Chambre Blanche

All character art is original. It is made from the texts in `docs/characters.md` only.
No photo, upload or old sprite is used as a reference, a crop or a prompt source.
The files in `assets/refs/` stay as history and are not used by the game or by any prompt.

## Style lock (use this paragraph word for word in every prompt)

Korean manhwa webtoon style, clean thin lineart, soft cel shading with gentle gradients, muted cold palette of greys and steel blue with warm natural skin, soft rim light, bust portrait from the head to the shoulders, body turned three-quarters to one side, facing slightly to the left or right, calm neutral expression, plain soft grey background, no text, no logo, no watermark, no frame, no collage.

Keep the style simple and painterly. Simple lineart, flat skin and soft gradients hide small differences
between images. Do not add texture, cross-hatching, heavy shadows or busy backgrounds.

## Framing

- Portrait 3:4, 880 × 1184 px.
- Head and shoulders, body turned three-quarters to one side, eyes to the viewer or just past the camera.
- Plain soft grey background (around `#b9bcc0`, slightly darker at the edges).
- One character per image. No props, no second face, no panel border.

## Style keywords

Korean webtoon, manhwa, clean thin lineart, soft cel shading, gentle gradient, muted cold palette,
steel blue, soft grey, warm skin, soft rim light, bust portrait, three-quarter view, soft grey backdrop,
calm expression, elegant, handsome, beautiful, high quality illustration.

## Negative prompt

photo, photograph, 3D render, CGI, plastic skin, airbrushed, waxy, doll, extra fingers, deformed hands,
extra limbs, bad anatomy, crossed eyes, lazy eye, asymmetric eyes, blurry, low resolution, jpeg artifacts,
text, letters, signature, logo, watermark, frame, border, panel, comic panels, collage, multiple views,
multiple people, busy background, scenery, harsh lighting, heavy shadows, cross-hatching, gritty texture,
cartoon mascot, chibi, exaggerated anime mouth, big shiny eyes, grinning, old, child, androgynous.

## Locked faces (approved by the author)

- **Woo-jin = candidate B.** `assets/candidates/woojin-B.png` is the canonical face and colour reference.
  Front-facing, dark tousled hair with a soft fringe, narrow dark eyes, pale cool skin, tiny mole under
  the left eye, black turtleneck. Live portrait: `assets/char/woojin.png`. The close variant
  `assets/char/woojin_close.png` keeps the same face with a colder, more intense expression.
  This portrait is the style anchor for the rest of the cast.
- **The father**, **Seo-yeon** and **Seo-Ah** are locked to `assets/char/father.png`,
  `assets/char/seoyeon.png` and `assets/char/seoah.png`. Each one was made with the locked Woo-jin B
  as its only image reference, plus the character's anchor text and this style lock.
- **Naia is the point of view.** She is never shown painted: no portrait, no sprite, no candidate.
  Her entry in `docs/characters.md` is text only. The game never displays a Naia portrait.

## Workflow

1. One approved portrait per character is kept in `assets/char/` as the face lock.
2. Every new image of that character is made with that approved portrait as the only image reference
   (image-to-image / character reference), plus the character's anchor text and this style lock.
3. Never generate a face from a photo or from an old sprite. Never edit a face with a filter.
4. A candidate that looks generic, stiff, plastic or ugly is rejected, not kept.
5. Before a new face is approved by the author, the live sprite stays as it is.
6. Old live sprites are kept in `assets/char/_backup_<date>/`; the previous room image is kept in
   `assets/bg/_backup_<date>/`.
