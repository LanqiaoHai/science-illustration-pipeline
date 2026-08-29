---
name: science-illustration-pipeline
description: Build, audit, revise, or package a coherent popular-science illustration series from references or a visual brief. Use for multi-image science communication where character, style, palette, factual accuracy, scene coverage, content-master traceability, or editable publication handoff must remain consistent. Do not use for one-off decorative images with no series or science requirement.
license: MIT
metadata:
  version: "1.1.0"
---

# Science Illustration Pipeline

Build a traceable science-illustration publication, not merely a batch of images. Keep visual consistency, scientific evidence, narrative coverage, content status, and platform delivery as separate but linked systems.

## Choose the smallest operating mode

- **Plan:** define scope, visual bible, science architecture, scene matrix, prompt system, audit plan, content-master structure, and publication route. Do not generate unless asked.
- **Produce:** plan, pilot, generate in small batches, run visual and scientific audits, maintain the content master, and build only requested deliverables.
- **Audit:** inspect supplied images, prompts, content tables, or layouts and report evidence-backed defects. Do not modify without authorization.
- **Repair:** preserve named invariants, correct only approved defects, and rerun every affected gate.
- **Adapt:** convert an approved master into named platform formats without silently changing scientific meaning.

## Establish the contract

Record audience, scientific subject, narrative goal, number of images, references, intended channels, editable format, rights status, and who will perform final manual edits. A publication route must be planned early even when platform outputs are out of scope.

If a reversible assumption is safe, record it and proceed. Stop for user direction when a choice changes rights, scientific scope, budget, or publication format.

For every run, return or record:

- selected mode, scope, assumptions, and out-of-scope items;
- visual-bible and prompt-ledger versions;
- scene, asset, source, and page IDs;
- visual-gate and scientific-audit results;
- content-master status and publication route;
- files created or changed and decisions reserved for the user.

## Run one seven-stage pipeline

### 1. Define scope and publication route

Specify audience, reading level, scientific question, chapters, intended images, source expectations, copyright/AI-label boundaries, editable master, and possible channels. Draft platform routes now; do not produce them yet. See [platform-delivery-plan.md](references/platform-delivery-plan.md).

**Exit gate:** scope, authorization, success criteria, and planned outputs are traceable.

### 2. Build the visual and narrative system

Inspect reference images when supplied. Extract palette, shape language, anatomy, line behavior, negative space, composition, texture, detail density, and exclusions. Define chapters, scene functions, scientific hooks, viewpoints, and reuse limits. See [visual-consistency-system.md](references/visual-consistency-system.md).

**Exit gate:** character, style, color, and theme invariants are written as checkable rules; every planned image has a narrative and scientific purpose.

### 3. Construct prompts and pilot

Use the eight-part prompt structure in [prompt-system.md](references/prompt-system.md). Keep immutable style and character anchors fixed; vary only scene, camera, action, and allowed props. Generate one or two representative scenes before a batch. Default batch size is at most five.

**Exit gate:** the pilot passes the hard visual and scientific checks. Fix the prompt before paying for a larger batch.

### 4. Run two independent audits

First run the G0–G7 visual gate in [image-review-rubric.md](references/image-review-rubric.md): readability, anatomy, identity, equipment, physics, palette/style, composition, and crop/use readiness.

Then inventory every consequential claim implied by the image: tool, action, environment, mechanism, comparison, safety boundary, or causal suggestion. Match each claim to visual evidence and a source ID using [scientific-image-audit.md](references/scientific-image-audit.md). Science writing and source selection follow [science-fact-checking.md](references/science-fact-checking.md).

**Exit gate:** no hard visual failure remains; each consequential claim is supported, bounded, corrected, or explicitly removed. After a repair, rerun all affected gates, not just the reported symptom.

### 5. Maintain the content master

The content master is the single source of truth for approved copy and status. Use [content-master-workbook-template.xlsx](assets/templates/content-master-workbook-template.xlsx) or the lighter CSV templates. Map content ID, page ID, asset ID, prompt version, source ID, science status, visual status, layout status, owner, version, change reason, and platform status. See [content-master-schema.md](references/content-master-schema.md).

Do not edit the only copy of text directly inside PPT, Canva, Figma, or video software. Synchronize approved changes back to the content master.

**Exit gate:** every intended page points to one approved asset and sourced content; confirmed items are distinguished from user decisions and unresolved defects.

### 6. Build the editable master

Create the requested PPT, PDF, document, or other editable master only after content and assets are locked. Establish page types, hierarchy, image frames, source treatment, accessibility, and crop rules. Preserve page IDs so imports and later variants can be reconciled.

**Exit gate:** master pages map back to the content master, and import/export checks cover font substitution, line breaks, cropping, overflow, and links.

### 7. Adapt, verify, and package

Produce only the named platform versions. Recheck current platform specifications before export. A carousel, long image, short video, teaching deck, Canva import, and Figma import are different deliverables, not interchangeable file extensions. See [platform-delivery-plan.md](references/platform-delivery-plan.md) and [publishing-adaptation.md](references/publishing-adaptation.md).

**Exit gate:** each planned item is marked completed, pending user decision, needs correction, not applicable, or deliberately out of scope. Never imply a planned artifact was produced.

## Enforce four visual invariants

Do not call a series consistent unless all four are controlled:

- **Character:** silhouette, proportions, face/hood treatment, clothing panels, equipment, and anatomy rules.
- **Style:** flatness, edge quality, line vocabulary, geometric simplification, negative space, and detail density.
- **Color:** fixed swatches and role assignments, including backgrounds, plants, tools, and accents.
- **Theme:** every scene advances the declared scientific narrative; decorative variety does not replace story function.

For underwater work, also check neutral buoyancy, plausible fin and limb behavior, hose/equipment connections, upward bubbles, absence of an invisible floor, and water-compatible tools.

## Use explicit status language

- `已确认-来源` — a claim is checked against a recorded source;
- `已确认-视觉` — an image is inspected at useful resolution;
- `已确认-自动` — a deterministic check passed;
- `已确认-编辑` — structure or copy was editorially reviewed;
- `待用户确认` — taste, rights, platform, or another user-owned decision;
- `待修正` — a known defect has an owner and next action;
- `不适用` — intentionally outside scope.

Never write `已核验` without recording what was checked, by what method, and against which version.

## Split work by judgment and repetition

Before costly batches, classify tasks on two axes: judgment complexity and interaction/repetition.

- The agent should handle visual-system design, scene coverage, claim extraction, source matching, scientific boundaries, failure diagnosis, schema design, page architecture, and deterministic QA.
- The user should normally handle high-interaction, low-judgment work when they prefer: Canva/Figma dragging, bulk approved-image replacement, repeated exports, platform upload/settings, brand micro-adjustments, and subjective final selection.
- Confirm before full image batches, complete layout production, video production, or multi-platform export. A small approved sample precedes each high-cost phase.

Use high reasoning for scientific synthesis and ambiguous visual diagnosis. Use ordinary settings or user-side manual work for renaming, mapping, mechanical layout, and repeated exports.

## Minimum production deliverables

Unless the user narrows the request, a Produce run should include:

```text
01_content-and-audit/
  content-master.xlsx
  source-table
  scientific-image-audit
  visual-image-audit
  change-log
02_selected-illustrations/
03_editable-master/
delivery-notes.md
```

The content master and audit trail are core deliverables, not optional administration. Platform, video, Canva, or Figma outputs are produced only when requested, but their route and current status should still be recorded.

For the originating case and failure lessons, read [project-case-study.md](references/project-case-study.md). For behavioral validation and release readiness, use [evaluation-and-release.md](references/evaluation-and-release.md). A public release should include at least one cross-domain forward test, not only the originating case.
