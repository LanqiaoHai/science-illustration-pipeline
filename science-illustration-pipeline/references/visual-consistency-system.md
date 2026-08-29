# Visual consistency system

## Build a visual bible

Freeze a compact specification before generation:

| Layer | Required definition | Typical evidence |
|---|---|---|
| Style | medium, flatness, geometry, edge and line behavior | 2–4 reference crops |
| Character | silhouette, proportions, clothing, gear, face/hood, hands | turnaround or approved hero image |
| Palette | exact swatches plus semantic roles | HEX/RGB table |
| World | background density, recurring motifs, scale rules | scene examples |
| Composition | aspect ratio, negative space, subject size, viewpoints | contact sheet |
| Exclusions | realism, gradients, clutter, anatomy defects, copied poses | negative list |

### Example from the diver project

- Flat vector-like editorial illustration; bold geometric blocks; smooth clean edges; almost no texture.
- White background with generous negative space; a few isolated bubbles, plants, animals, or instruments.
- Core palette: indigo `#2538A8`, cyan `#3AC0E6`, yellow `#FBC53B`, near-black navy `#13162B`, peach `#FAAF70`, and white.
- Diver: elongated readable anatomy, indigo wetsuit, cyan panels, yellow fins/tank accents, navy mask and hose.
- Sparse white seam lines and navy accents; no gradients, 3D rendering, painterly shading, or dense realistic seascape.

These swatches describe this case, not a universal palette. A new project must derive its own roles.

Apply the palette to the entire image world, not only the recurring character. Sky, foliage, architecture, animals, instruments, shadows, and decorative marks can all cause drift. A reference image improves consistency but never counts as proof that a new output passed; review every asset independently against the written bible.

## Character lock

Write identity as a checklist rather than adjectives:

- body proportions and silhouette;
- hair/hood and visible skin areas;
- mask shape and color;
- tank count, placement, and accent color;
- regulator path from mouth to first stage;
- suit panel map;
- glove/boot/fin design;
- permitted props;
- hand and limb count.

When the tool supports image references, include the smallest approved reference set that carries both character identity and palette. Reference images are style/identity evidence, not edit targets unless the user asks for an edit.

## Viewpoint quota

Prevent a side-view monoculture by assigning views before generation. For a 10-image batch, a useful default is:

- 2 side or three-quarter views;
- 2 top-down views;
- 2 low-angle/upward views;
- 1 front or near-front view;
- 1 over-shoulder/POV view;
- 1 wide establishing view;
- 1 close equipment or organism detail.

Adjust to the story. Record the chosen view in the scene matrix.

## Consistency review

Compare each candidate against one approved anchor and the batch contact sheet. Score identity, palette, style grammar, theme, and novelty separately. A visually attractive image can still fail the series if it drifts toward realism, repeats a pose, or changes the gear design.
