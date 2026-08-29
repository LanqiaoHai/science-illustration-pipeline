# Content master and audit structure

Start from the [nine-sheet content-master workbook template](../assets/templates/content-master-workbook-template.xlsx). It keeps approved copy, sources, asset indexing, claim-level scientific review, visual review, platform planning, and change history in one editable file. This page defines the fields and status rules.

The content master is the single source of truth. Slides, captions, long-form pages, and platform variants should derive from it rather than being edited independently.

## Recommended sheets

1. `使用说明`
2. `内容总表`
3. `资料来源`
4. `素材索引`
5. `修改记录`
6. `审核清单`
7. `逐页审核`
8. `核验总览`

## Recommended fields

| Group | Fields |
|---|---|
| Identity | page ID, sequence, chapter, title, asset ID |
| Story | today’s task, work log, science question, main text, fact box, boundary note |
| Evidence | source IDs, source links, supported claims, source status |
| Visual | scene brief, viewpoint, prompt version, image file, visual status, defects |
| Production | copy status, layout status, output file, version, owner, notes |
| Audit | review method, reviewer/date, conclusion, user decision needed |

Do not include video, Canva, Figma, or platform columns merely because a generic template has them. Add only in-scope production states; otherwise mark the whole category `不适用` once.

## Asset-use map

Create a separate table with `asset ID → page ID → crop/version → reuse reason`. Flag duplicate asset IDs. Reuse is allowed for deliberate motifs, recap pages, or thumbnails, but it must be explicit rather than accidental.

## Audit ownership

Pre-fill what the production team has already checked. Leave only genuine taste, rights ownership, and final approval to the user. A good handoff says “36/36 source rows checked; 2 claims need stronger sources; 3 images await user taste decision,” not “please check everything.”

## Minimal templates

Use the files under `assets/templates/` as starting points. They are intentionally tool-neutral CSV/Markdown files so they can be opened in Excel, Sheets, Notion, Airtable, or a script.
