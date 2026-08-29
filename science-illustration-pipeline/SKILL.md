---
name: science-illustration-pipeline
description: Build, audit, revise, or package a coherent popular-science illustration series from references or a visual brief. Use for multi-image science communication where character, style, palette, factual accuracy, scene coverage, or editable publication handoff must remain consistent. Do not use for one-off decorative images with no series or science requirement.
license: MIT
metadata:
  version: "1.0.0"
---

# Science Illustration Pipeline

Create a traceable illustrated-science project in which visual consistency, scientific accuracy, narrative clarity, and delivery status are managed as separate but linked systems.

## Select the operating mode

Choose the smallest mode that satisfies the request. Do not silently expand a review into production.

- **Plan:** produce the brief, visual bible, science architecture, scene matrix, prompt system, and validation plan; do not generate images unless requested.
- **Produce:** plan, generate or commission assets, review them, write sourced content, and package the requested editable deliverables.
- **Audit:** inspect supplied prompts, images, content tables, or layouts and report evidence-backed defects; do not modify unless the user asks for fixes.
- **Repair:** make only the approved corrections, preserve named invariants, and rerun the affected gates.
- **Adapt:** resize or restructure an already approved master for named platforms; do not reopen science or visual decisions without cause.

## Establish the input and output contract

At minimum, identify audience, subject, desired number of images, intended use, source/reference availability, output format, and who will perform final edits. When one is missing but a reversible assumption is safe, record the assumption and proceed. Stop for user direction when the choice would materially change rights, scientific scope, budget, or publication format.

For every run, return or record:

- selected mode and scope;
- visual-bible version and prompt-ledger version;
- scene/asset/page IDs with traceable mappings;
- sources supporting consequential claims;
- gate results and unresolved defects;
- files created or changed;
- user-only decisions and explicit out-of-scope items.

## Start by fixing scope

Record these decisions before producing assets:

- audience and reading level;
- scientific theme and central narrative;
- number of chapters, scenes, and target images;
- reference images and what may be borrowed: visual grammar only, never exact composition or protected characters;
- output formats and editing handoff;
- whether platform adaptations are required now or only planned;
- source, copyright, AI-label, and safety requirements.

If the user has reference images, inspect them and build the visual bible before generating. If exact matching assets cannot be licensed or found, say so and switch to an original, reference-informed visual system.

Do not publish supplied references, private transcripts, personal links, or generated assets unless the user has authorized that publication and the rights/status have been checked. AI generation does not itself settle copyright, personality, trademark, font, dataset, or platform-label requirements.

## Run the workflow in gates

1. **Research and visual diagnosis.** Describe palette, shape language, anatomy, line behavior, negative space, composition, texture, and exclusions. See [visual-consistency-system.md](references/visual-consistency-system.md).
2. **Story and science architecture.** Create chapters, scientific questions, scene functions, and a scene matrix. Every image needs a narrative purpose and a fact-checkable science hook.
3. **Prompt construction.** Keep immutable style and character anchors fixed; vary only scene, viewpoint, and scientific action. See [prompt-system.md](references/prompt-system.md).
4. **Pilot before batch.** Generate one or two representative scenes, audit them, then proceed in batches of at most five. Do not spend a full batch discovering a preventable prompt defect.
5. **Image QA.** Apply anatomy, equipment, physics, science, style, composition, diversity, and crop checks. Reject or repair before layout. See [image-review-rubric.md](references/image-review-rubric.md).
6. **Science writing and sourcing.** Draft for the chosen audience, keep claims bounded, and attach sources at item level. See [science-fact-checking.md](references/science-fact-checking.md).
7. **Content master and layout.** Treat the content master as the single source of truth. Map one approved image to each intended page before placing assets. See [content-master-schema.md](references/content-master-schema.md).
8. **Publication adaptation.** Build the editable master first. Adapt crops and copy only for requested platforms. See [publishing-adaptation.md](references/publishing-adaptation.md).
9. **Final audit and package.** Mark what is confirmed, what is user judgment, and what is not applicable. Never hand the user a long unchecked list containing items already verified.

## Enforce invariants

Do not call a series consistent unless all four are controlled:

- **Character:** same silhouette, proportions, face/hood treatment, suit-panel logic, mask, tank, regulator, fins, and anatomy rules.
- **Style:** same flatness, edge quality, line vocabulary, geometric simplification, negative-space behavior, and detail density.
- **Color:** fixed swatches and role assignment, not merely “mostly blue and yellow.”
- **Theme:** every scene supports the declared scientific narrative; decorative wildlife cannot replace story function.

For underwater scenes also enforce neutral buoyancy, plausible fin and limb behavior, correct hose/equipment connections, upward bubbles, no invisible floor, and water-compatible tools.

## Use explicit status language

Use only these audit labels:

- `已确认-来源` — claim checked against a cited authoritative or primary source;
- `已确认-视觉` — image inspected at useful resolution;
- `已确认-自动` — deterministic check passed, such as file existence or slide overflow;
- `待用户确认` — taste, rights ownership, or a decision only the user can make;
- `待修正` — known defect with an owner and next action;
- `不适用` — intentionally outside scope.

Never write `已核验` without recording what was checked and by which method.

## Efficiency rules

- Separate generation approval from layout approval.
- Maintain a prompt ledger and asset-usage map.
- Fix prompts before generating another batch.
- Repair a local defect when possible; regenerate only when the composition or identity is fundamentally wrong.
- Use high reasoning for visual-system design, scientific synthesis, and ambiguous QA; use ordinary settings for file renaming, layout mapping, and deterministic checks.
- Do not generate optional platform variants until the master content and image set are locked.

## Deliverables

Produce only requested folders. A robust minimum is:

```text
01_content-and-audit/
02_selected-illustrations/
03_editable-master/
delivery-notes.md
```

Include the content master, source table, change log, image index, and audit summary. Add platform, video, Canva, or Figma outputs only when explicitly in scope.

For the originating case, failure lessons, and the distinction between historical practice and improved practice, read [project-case-study.md](references/project-case-study.md).

For behavioral validation and release readiness, use [evaluation-and-release.md](references/evaluation-and-release.md). A public release should include at least one cross-domain forward test, not only the originating case.
