# Prompt system

## Eight-block prompt architecture

Keep blocks 1–5 and 8 stable across a series. Change blocks 6–7 deliberately.

1. **Use and asset:** series purpose, aspect ratio, one image versus contact sheet.
2. **Reference role:** style/identity reference only or edit target.
3. **Style anchor:** medium, shapes, texture, line, edge, detail density.
4. **Palette anchor:** exact swatches and their roles.
5. **Character anchor:** anatomy, clothing, gear, recurring identifiers.
6. **Scene:** subject, scientific action, environment, narrative beat.
7. **Camera and composition:** viewpoint, framing, movement, negative space, crop-safe area.
8. **Constraints:** scientific/physical conditions, forbidden defects, text/logo policy.

## Reusable master template

```text
Use case: [popular-science illustration / story card / chapter opener]
Asset type: one image in a cohesive [portrait/square/landscape] series, [aspect ratio].
Reference role: supplied images define visual grammar and character identity only; do not copy their exact pose, composition, or protected design details.

STYLE ANCHOR — KEEP UNCHANGED:
[flat/vector/editorial description]; [shape language]; [edge and line behavior]; [texture/shading rule]; [background density and negative-space rule].

PALETTE ANCHOR — KEEP UNCHANGED:
[HEX swatches] with roles: [dominant], [secondary], [accent], [line], [skin/background]. No unlisted hues except when scientifically necessary and explicitly approved.

CHARACTER ANCHOR — KEEP UNCHANGED:
[body proportions]; [face/hair/hood]; [clothing]; [gear map]; [recurring identifiers]. Exactly two arms, two hands, two legs, and anatomically readable joints unless the subject species requires otherwise.

SCIENCE SCENE:
[who] performs [water/environment-compatible action] using [correct instrument] to observe/measure/restore [target]. Show [one or two evidence cues] so the action is readable without text.

CAMERA AND COMPOSITION:
[top-down/low-angle/POV/front/wide/macro], [subject placement], [movement path], [negative space], [crop-safe zone].

PHYSICAL AND EQUIPMENT CONSTRAINTS:
[buoyancy/gravity/light/scale]; [tool behavior]; [connections]; [animal-safe distance]; [do not touch habitat if relevant].

AVOID:
photorealism, 3D, gradients, painterly texture, excess detail, palette drift, copied reference pose, extra limbs or fingers, disconnected equipment, impossible physics, illegible tools, text, logo, watermark.
```

## Diver-project style anchor recovered from actual calls

The first generation batch used this concrete core:

```text
Style/medium: crisp vector-like flat editorial illustration; bold geometric color blocks; elongated simplified human anatomy; playful dynamic pose; sparse thin white and very dark navy accent lines; smooth clean edges; no visible texture.
Scene/backdrop: pure white background with generous negative space and only a few floating marine elements.
Color palette: strictly dominated by indigo #2538A8, bright cyan #3AC0E6, sunny yellow #FBC53B, near-black navy #13162B, and peach skin #FAAF70.
Character design: full-body scuba diver in an indigo wetsuit with cyan panels, yellow fins and tank details, navy mask and hoses; stylized but anatomically readable hands and limbs.
Composition/framing: vertical 3:4 poster-like composition, entire main subject visible, strong asymmetrical balance.
Avoid: photorealism, 3D rendering, gradients, heavy shading, painterly effects, noisy texture, detailed underwater background, muted pastel palette, extra limbs or fingers.
```

The second batch added a necessary underwater-physics block after the first batch produced a running-like pose and an implausible high-five:

```text
Underwater physics: the diver must clearly be neutrally buoyant. Use a plausible relaxed swimming or hovering posture, with torso and hips flowing in one direction, knees softly bent, fins trailing naturally, no weight on the feet, and no gesture that looks like running, jumping, dancing, kneeling on invisible ground, or posing for a social photo.
```

The full recovered prompts are stored in the repository’s `conversation-archive/历史生图提示词_公开脱敏版.md`. They are historical evidence, not all recommended examples: Prompt 004’s high-five was later rejected by the user.

## Underwater tool vocabulary

Use tools that can plausibly operate underwater:

- waterproof slate with grease pencil;
- underwater tablet in a rated housing;
- camera housing with strobes or scale bar;
- transect tape and quadrat;
- temperature, salinity, oxygen, pH, turbidity, or light logger appropriate to the claim;
- hydrophone;
- specimen container only when collection is permitted and scientifically necessary;
- lift bag, line reel, marker buoy, or hand tools only in a trained operational context.

Do not show an ordinary paper notebook or wooden pencil being used as if dry. If a pencil-like object appears, name it as a grease pencil on a waterproof slate and draw the slate clearly.

## Prompt ledger

For every attempt record: scene ID, prompt version, immutable-anchor version, references, seed if available, date, result IDs, review outcome, defects, and repair decision. Never overwrite a failed prompt; it is evidence for the next revision.

