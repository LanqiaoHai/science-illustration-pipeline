# Evaluation and release

## Three validation layers

1. **Static conformance:** validate frontmatter, required files, local links, templates, UI metadata, unfinished placeholders, and privacy patterns. Run `node scripts/validate_skill.mjs`.
2. **Behavioral forward test:** apply the Skill to a realistic topic that differs from the originating case. Inspect actual prompts, images, sources, status records, and repair behavior; do not accept a prose-only simulation as full evidence.
3. **Regression test:** confirm the original case can still be explained without turning its local preferences into universal rules.

## What a forward test should stress

- a new character or recurring subject;
- a new palette and world;
- at least three distinct scientific actions or instruments;
- viewpoint variation;
- at least one consequential factual distinction;
- a deliberate failure or naturally observed defect that exercises the reject/repair loop;
- an asset/source/status mapping.

The test does not need to build every optional publication format. Choose outputs that exercise the behavior under review and state omissions.

## Maturity scale

| Level | Evidence |
|---|---|
| Draft | coherent instructions and valid frontmatter |
| Usable | static validator passes; templates and references are discoverable |
| Tested | at least one independent forward test produces inspectable artifacts and a defect log |
| Release candidate | privacy/rights review, license, README, version, CI, and regression notes are present |
| Mature | repeated external uses across domains, documented issue history, and versioned improvements |

A first public release with one originating case and one forward test is a **tested release candidate**, not evidence of universal maturity. Use precise language.

## Release checklist

- run static validator in a clean checkout;
- inspect every public file for personal data, secrets, private links, and local paths;
- verify that reference image binaries and unlicensed fonts/assets are absent;
- verify all claims in public examples have direct sources;
- ensure failed candidates are labeled as failed, not presented as approved work;
- check README image rendering and internal links on GitHub;
- tag a semantic version and record known limitations;
- leave only user-authorized publication material in the repository.

