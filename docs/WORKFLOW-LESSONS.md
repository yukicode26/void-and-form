# VOID & FORM workflow lessons

## Approved result and evidence

On 2026-11-28 the user approved the redesigned visual direction and confirmed that all five human visual review criteria were satisfied. They specifically accepted the differentiation from FORM & FIELD through sculptural photography, bold typography, geometric composition and stronger contrast. This is human-supplied design acceptance, separate from automated verification. The earlier functional review also passed according to the user.

One human correction round was needed. The initial version was polished and functional, but its soft architecture minimalism felt too close to FORM & FIELD. Correction Round 1 changed the composition, type, tonal structure and photographic direction together. No further visual correction was requested at final approval.

| Recorded work | Elapsed window |
| --- | --- |
| Initial implementation and verification | 20m 00s |
| Human Correction Round 1 implementation and verification | 12m 51s |
| Recorded development total | **32m 51s** |
| Planning | Unrecorded |
| Final acceptance audit and documentation | 7m 11s |
| Development plus final audit | **40m 02s** |

These are elapsed work windows including tools and approval waits, not isolated active coding time. Human review/waiting between turns is excluded. No controlled comparison was made with conventional development, so no productivity or time-saving claim follows from these numbers.

## Component reuse and scope

Seven public shared components were reused: Container, Section, Button, FormField, Select, Textarea and Alert. Routing, project composition, photography, metadata, branding and the enquiry form composition stay in `src/website/`. The original shared components, examples, showcase and APIs are unchanged. React Router 8.5.3 is the only additional direct runtime dependency across the implementation; the correction added none.

The work belongs to the independent `void-and-form` checkout and its `yukicode26/void-and-form` remote. The original my-design-system repository and its website-builder skill were not edited. All suggestions below are proposals, not applied skill changes.

## Lessons learned

- Functional correctness and visual distinction need separate acceptance. Passing interaction tests did not reveal that the first design resembled a prior project.
- Broad words such as “architectural minimalism” leave too much room for a familiar default. A concrete visual thesis is more useful: a heavy two-line wordmark beside a low-angle concrete form, followed by a contrasting slab and a geometric project composition.
- Changing photography alone would have preserved the old design's character. Type weight, scale, grid, light/dark areas and image placement needed to change together.
- Select rights-verified images early. Compose around the actual image, including its aspect ratio, negative space and subject position. A coherent small selection is better than unrelated gallery fillers.
- Reuse behaviour and semantics without forcing one brand's appearance into another. Scoped tokens and page composition supplied the new identity without shared API changes.
- Automated checks and human judgement complement each other. Source dimensions and hero non-repetition can be asserted; whether the experience feels memorable still needs a person.
- A long screenshot is not complete visual evidence. Headless capture occasionally omitted a decoded, offscreen filtered image; normal viewport captures confirmed it rendered correctly.
- Keep failures and corrections visible. The joined accessible heading name was fixed before successful final checks; earlier failed runs remain in the record.

## Proposed website-builder skill improvements

These suggestions should be reviewed in a separate, explicitly authorised starter/skill task. Do not copy edits into the original design-system repository during this project.

| Skill stage | Proposed guidance | Observable output |
| --- | --- | --- |
| Scope | Identify relevant earlier projects and the visual traits this site should avoid repeating. Use references already provided; do not invent knowledge of unavailable sites. | A short distinction brief covering typography, composition, photography and tonal structure. |
| Art direction | Describe one concrete visual thesis before implementation. Select a small palette, type roles, image mood and signature composition together. | A specific description or compact wireframe, not only style adjectives. |
| Image selection | Verify provenance before inclusion; plan the layout around actual frames. Keep reference work separate from fictional studio claims and avoid repeating the hero in selected projects unless explicitly intended. | Asset ledger, deliberate crops, coherent gallery and clear credits. |
| Early visual feedback | Offer a representative hero/first-screen preview when it will reduce uncertainty. This should not introduce a mandatory approval gate or stop work the user already authorised. | A useful preview while independent authorised work continues. |
| Visual review | Compare the result against the distinction brief and any available prior reference. A palette swap alone does not establish a different identity. | Evidence of intentional differences in type, grid, image treatment and hierarchy. |
| Accessibility review | Inspect actual small-text sizes and contrast, including dark areas, controls and form errors. Keep body text readable and use small captions sparingly. Preserve zoom, focus and keyboard behaviour. | Computed checks plus normal viewport inspection; explicit unverified environments. |
| Capture and verification | Review normal viewport screenshots as well as full-page captures. Validate loaded images and source dimensions so capture artefacts can be investigated. | Credible screenshots and separately recorded functional results. |
| Acceptance and handoff | Record functional acceptance, visual acceptance, correction count, elapsed windows and limitations separately. Reuse still-valid checks when only documentation changes; rerun affected checks after source changes. | A concise, auditable final handoff without invented test or timing success. |

Existing design-system limitations and the website MCP snippet-import limitation are recorded separately in [the implementation guide](VOID-AND-FORM.md#design-system-limits-and-possible-future-improvements). They were not turned into speculative shared-library work.

## Final handoff

Post-redesign required checks passed: lint, TypeScript, 78 tests, coverage, application build, Storybook build and lint after builds. Final line coverage is 98.06%. The final acceptance audit additionally rechecked 55 production route/viewport combinations and 33 small-text/contrast screens or states; see PROGRESS.md for timing and limits.

Recommended commit message:

```text
feat: build VOID & FORM architecture portfolio
```

The working tree is intentionally uncommitted and unstaged. Design approval does not authorise commit, push or deployment: the user explicitly requested none of those actions yet.
