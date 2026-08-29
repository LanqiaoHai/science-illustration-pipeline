# 前向测试完整提示词

本文件保存实际提交给图像生成工具的核心内容。第 2、3 张使用此前生成图作为人物、色板与风格参考；修复版以第 3 张初稿为编辑目标。

## UHI-01 人物锚点

```text
Use case: scientific-educational
Asset type: benchmark image 1 of a cohesive popular-science illustration series, vertical 4:5.
Primary request: Create an original editorial illustration about a young woman field researcher measuring urban heat at street level. This is the approved hero/character anchor for a three-image validation series.

STYLE ANCHOR:
Crisp flat vector-like editorial illustration, bold rounded geometric color blocks, simplified but anatomically readable human figure, smooth hard edges, sparse dark-navy accent lines, no texture, no gradients, no realistic material rendering. Warm cream background with generous negative space and only a few diagram-like environmental elements.

PALETTE ANCHOR:
Deep teal #176B72 dominant clothing, coral #F26B5B accents, warm yellow #F4C44E equipment highlights, near-black navy #15233B line/dark areas, warm cream #F7F1E3 background, medium brown skin #A96548. Do not add unrelated hues.

CHARACTER ANCHOR:
One adult female field researcher with medium-brown skin, oval face, dark navy hair in one low bun, coral baseball cap, deep-teal short-sleeve field shirt with one coral chest pocket, cream cargo trousers, coral-and-navy walking shoes, small yellow cross-body sensor bag. Exactly two arms, two hands, two legs; five readable fingers where visible.

SCIENCE SCENE:
Street-level mobile heat survey. She walks slowly beside a shaded sidewalk while holding a compact shielded air-temperature and humidity sensor at chest height, connected by a short cable to a small data logger in her yellow bag. Show a sunlit asphalt patch, one street tree casting shade, and three small flat heat-wave marks above the asphalt. The sensor must not be an infrared thermometer aimed at a person.

CAMERA AND COMPOSITION:
Three-quarter side view at eye level, full body visible, researcher slightly left of center, sensor clearly visible, large crop-safe negative space in upper right. Clear walking balance, no floating objects.

SCIENTIFIC CONSTRAINTS:
Distinguish air measurement from surface temperature: the shielded probe samples surrounding air; do not show a laser beam or claim a body-temperature reading. Equipment is compact, coherent, and physically connected.

AVOID:
photorealism, 3D, gradients, heavy shadow, dense city background, illegible pseudo-text, labels, numbers, logo, watermark, extra limbs or fingers, disconnected cable, impossible instrument, copied underwater palette or diver character.
```

## UHI-02 俯视地表测量

```text
Use the most recent approved image as the exact character, palette, line, and flat-vector style reference. Preserve the same woman and clothing. Exactly two arms, two hands, two legs.

Scene: top-down view of the researcher comparing two urban surfaces in a small plaza. She kneels beside, not on top of, a boundary between dark pavement and a shaded planted strip. Her right hand points a compact handheld infrared thermometer toward the pavement surface; her left hand steadies a blank field slate. The infrared instrument measures the surface only.

Keep the same six-color palette and crisp flat style. Vertical 4:5, clear top-down geometry, no text. Avoid using the infrared thermometer on a person, confusing it with air temperature, extra limbs, duplicated tools, side-view repetition, labels, logos, watermark, gradients or dense background.
```

## UHI-03 仰拍绿色屋顶

```text
Use the two approved images only as character, palette, and flat-vector style references. Preserve the same researcher and clothing. Exactly two arms, two hands, two legs.

Scene: low-angle upward view from a green-roof planting bed. The researcher stands safely on a rooftop walkway behind a waist-high railing and reads a blank data logger with both hands. A shielded air-temperature sensor sits on a short yellow mast, visibly separated from an HVAC exhaust.

Use only #176B72, #F26B5B, #F4C44E, #15233B, #F7F1E3 and #A96548. No gradients or realistic rendering. Vertical 4:5, generous negative space. Do not imply one reading proves that all green roofs cool the whole city. Avoid side-view repetition, unsafe posture, extra limbs, duplicated sensor, labels, logos, watermark, blue sky or naturalistic green plants.
```

## UHI-03 定向修复

```text
Edit this benchmark illustration only. Restore the strict six-color palette and flat visual language while preserving the same character identity, pose, rooftop scene, low-angle composition, sensor mast, railing, HVAC unit, buildings, and planted foreground.

Recolor the blue sky to flat warm cream. Simplify plants into flat deep-teal, coral, and warm-yellow geometric leaves. Convert buildings and HVAC to flat cream/navy/teal blocks. Remove gradients, atmospheric fade, realistic shadows, and extra green or blue hues.

Change only palette, shading, and simplification. Keep the researcher, hands, clothing, equipment, safe railing position, sensor/HVAC separation, and viewpoint unchanged.
```

