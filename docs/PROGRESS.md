# Project progress

## Current status

**Phase 2 — Design System and Phase 3 — AI Development Workflow are complete. Phase 4 — Real Website Development is next.** This starter has 16 shared components, 68 Storybook stories, and 21 documentation pages. LandingPage demonstrates Container and Section with existing cards, an Accordion FAQ, and the local ContactForm demo. See the [roadmap](ROADMAP.md) for the full sequence.

**Stack** — React, TypeScript, Vite, Tailwind CSS v4, and Storybook. ESLint checks source, and Vitest runs Storybook tests in Chromium through Playwright with V8 coverage.

**Phase 3.5 — Workflow Validation is complete as of 2026-11-28.** FORM & FIELD and AFTER SIGNAL passed their website trials. Independent automatic skill selection was verified in AFTER SIGNAL, and the user approved both designs. The [completion record](#completed-workflow-validation--2026-11-28) separates reported technical results, human acceptance and remaining limitations. Earlier pending statements below describe historical checkpoints.

## Shared components

The [public entry point](../src/components/index.ts) exports 16 components.

- Actions and display — Button, Card, Badge, Alert
- Form controls — Input, FormField, Checkbox, Textarea, Select, RadioGroup, Switch
- Interactive components — Dialog, Tabs, Accordion
- Layout — Container, Section

Use the [component guide](component-guide.md) and Storybook Docs for selection rules and supported props.

## Architecture decisions

- Compose shared primitives in feature code or `src/examples/`. Keep page layout and form submission logic outside shared components.
- Keep native form behaviour. FormField wraps Input. Textarea and Select use explicit labels and descriptions, RadioGroup uses native radios, and Switch uses a checkbox with switch semantics.
- Resolve colours through [semantic tokens](../README.md#design-tokens). Light and dark themes are scoped with `data-theme`. Storybook can preview either theme.
- Keep stories, component documentation, and interaction checks next to their component. The [README](../README.md#testing) lists the verification commands.
- Use `react-aria-components@1.22.1` for modal focus, tab selection, and stable disclosures. Its React and React DOM peer ranges include the installed 19.3.1 versions. Style its unstyled primitives with existing Tailwind v4 utilities. Dialog applies the trigger's theme scope to its portal. See the [component guide](component-guide.md#interactive-primitives).
- Compose Section for vertical spacing and themed backgrounds with an explicit Container for width and side gutters. Keep the page grid and links in the example.

## Latest verified tests

The user supplied these Phase 2.6 results for the design system baseline. FORM & FIELD and AFTER SIGNAL trial results are recorded separately below; they do not replace this starter's baseline.

| Check | Result |
| --- | ---: |
| Passing test files | 26 |
| Passing tests | 68 |
| Duration | 9.23 seconds |
| Statement coverage | 96.99% |
| Branch coverage | 92.24% |
| Function coverage | 97.61% |
| Line coverage | 98.30% |

## Phase 2.5C checks

- The user confirmed 25 passing files and 67 passing tests in 8.87 seconds, with 90.97% statement, 87.93% branch, 88.09% function, and 93.22% line coverage.
- ESLint passed before and after the successful production and Storybook builds during implementation. Lint passed again at final review. A fresh production build was blocked by sandbox write permissions for the Vite cache.
- The static Storybook build contains 67 stories and 21 documentation pages. The user confirmed that LandingPage displayed correctly without horizontal overflow at 320, 375, 768, 1,024, and 1,440px in both light and dark themes.

## Vite config verification

The Vite config now uses `import.meta.dirname` to locate `.storybook`. On Node.js 24.22.1, lint, the production build, and the Storybook build passed. The production build also passed with Vite's native config loader.

## Phase 2.5B verification

The user confirmed 22 passing files and 55 passing tests in 8.21 seconds, with 89.83% statement, 87.15% branch, 86.84% function, and 92.30% line coverage. The user also confirmed visual and interaction checks for Dialog, Tabs, and Accordion, including Dialog focus restoration.

## Phase 2.6 verification

- A clean `npm ci` passed in an isolated macOS directory. Node.js 24.22.1 passed lint before and after the builds, the TypeScript project check, the production build, and the Storybook build. The CI YAML was checked locally. The user confirmed that the GitHub Actions CI workflow passed.
- The user confirmed that local browser verification passed. The earlier sandbox attempt was blocked when macOS denied `bootstrap_check_in org.chromium.Chromium.MachPortRendezvousServer.<pid>` with `Permission denied (1100)`.
- `npm audit` reported four moderate entries, all on the development path `@storybook/react-vite → @joshwooding/vite-plugin-react-docgen-typescript → glob → minimatch`. The production-only audit reported zero. npm reported no automatic fix. Update Storybook when its docgen dependency supports patched versions, then repeat both audits and rebuild Storybook. See the [glob advisory](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) and [minimatch advisory](https://github.com/advisories/GHSA-g3hv-75wg-m249).

## Phase 3.1 and 3.2

- Phase 3.1 is complete. The audit verified the Storybook 10.6.8 MCP server and four read-only calls over local HTTP. It also identified incorrect package-name imports in generated examples.
- Phase 3.2 adds project-local Codex configuration for `docs-list`, `docs-show`, and `docs-show-story`. The Storybook startup script binds to loopback, and the manifest uses repository paths for component and example imports.
- Lint, the manifest preset type check, and the Storybook build passed. The build contains 26 manifest entries with no imports from the unpublished package name. Four documentation calls passed over direct HTTP against a fresh local Storybook process. Codex 0.170.0 accepted the server URL and tool allowlist as explicit configuration values.
- An earlier sandboxed app-server check could not open its SQLite state and reported the checkout as untrusted when started with temporary SQLite state.
- The user confirmed that native Storybook MCP connected after restarting Codex while Storybook was running. All three documentation tools were available, and native component discovery and documentation checks passed. The cause of the initial connection failure is unconfirmed.

### Storybook MCP startup and troubleshooting

1. Start Storybook with `npm run storybook` and leave it running.
2. Start a fresh Codex session from the repository root.
3. Run `/mcp` and check that `storybook` is connected and lists `docs-list`, `docs-show`, and `docs-show-story`.

If Storybook is running and its tools are missing, restart Codex and check `/mcp` again. See the [connection steps](../README.md#storybook-mcp).

## Phase 3.3 verification

The [website-builder skill](../.agents/skills/website-builder/SKILL.md) covers requirements, component discovery with an offline fallback, design, implementation, review, and verification. See the [README prompts](../README.md#website-builder-skill) for plan-only checks. The skill location, YAML front matter, and documentation links were checked locally against the Codex 0.172.0 setup and official guidance. An earlier fresh Codex app-server process exited with `Operation not permitted (os error 1)`; discovery and invocation were pending at that point. This earlier limitation is retained as a historical record.

### Completed verification — 2026-11-27

Phase 3.3 is complete based on the following user-confirmed results. These are recorded results, not fresh test runs during this documentation update.

| Check | Result |
| --- | --- |
| Repository-scoped website-builder skill created | Complete |
| YAML front matter and skill location validated | Passed |
| Skill discovery in a fresh Codex session | Passed |
| Explicit skill invocation | Passed |
| Automatic skill selection | Passed — tested in an existing session |
| Native Storybook MCP integration | Passed |
| Local documentation and source fallback | Passed — MCP unavailability simulated by instruction |
| Out-of-scope task correctly avoided the skill | Passed |

### Verification limitations

- The tests were planning-only; they did not create or modify application files.
- Automatic selection was tested in an existing session, so automatic selection in a fresh session remains unverified.
- MCP unavailability was simulated by instruction; recovery from an actual MCP outage remains unverified.
- Actual website implementation and visual quality remain unverified.
- End-to-end workflow validation is planned for Phase 3.5.
- No application tests, builds, or CI checks were rerun for this documentation-only update. Earlier verification records remain unchanged.

## Phase 3.4 Project Starter

### Preparation and audit — 2026-11-27

- Added [project-starter.md](project-starter.md) with template creation, GitHub Desktop cloning, setup, local MCP/skill discovery, branding, content boundaries, verification, troubleshooting, and independent project history instructions. Added a concise README Quick Start and `.nvmrc` for Node 24.
- Removed the fixed package name from `.storybook/manifest-imports.ts`: the adapter reads the current package name relative to its own file. Temporary-fixture assertion checks passed for both the original name and a renamed scoped package, covering shared components, Dialog imports, examples, tokens, unrelated imports and absent data. No shared component API or UI changed.
- Audited AGENTS, README, roadmap, progress, component guide, package/lock files, ignore rules, project Codex settings, the website-builder skill, all GitHub Actions workflows (one CI file), application entry, Storybook, TypeScript and Vite configuration.
- Tracked-file scans found no machine-specific home paths, absolute local imports, local dependency references or common credential patterns. Lockfile HTTP dependency URLs use the public npm registry. This was a source/pattern audit, not a full Git-history secret scan. Example email addresses are demo data; no secret values were printed.
- Existing package/title/showcase names are intentional customisation points. The manifest's fixed-name coupling was the portability defect corrected. Unused starter CSS and assets are documented and retained; the showcase and all examples remain independent references for future website content.
- Documented `src/website/` as the future feature boundary, created only when content exists. New websites should switch `src/main.tsx` to their own page while preserving the showcase and its regression story. Documented that current coverage excludes future website files and must be expanded when those are implemented.
- MCP remains loopback-only with an exact port; alternate-port instructions update the clone's script and project-local URL together. CI uses Node 24, public dependencies, read-only permissions and `main` branch filters; new projects must review the branch filters. No dependencies, user-level settings, repository settings, commits, pushes or deployments were added or changed.
- No root LICENSE file exists; the guide records the need to review redistribution and asset rights without choosing a licence on the owner's behalf.

### Fresh local verification — 2026-11-27

Environment: Node.js 24.22.1, npm 11.19.1. These results are fresh runs in this checkout, distinct from the earlier user-reported baseline.

| Check | Result |
| --- | --- |
| `npm run lint` before and after builds | Passed |
| `npm exec --no -- tsc -b` | Passed |
| Manifest preset standalone TypeScript check | Passed with `--ignoreConfig`; the initial direct-file command required this TypeScript 6 flag |
| `npm test` | Passed: 26 files, 68 tests, 8.88 seconds |
| `npm run test:coverage` | Passed: 26 files, 68 tests, 9.65 seconds |
| Statement / branch / function / line coverage | 96.99% / 92.24% / 97.61% / 98.30% — unchanged from Phase 2.6 |
| `npm run build` | Passed |
| `npm run build-storybook` | Passed; existing large-chunk and empty MDX-glob warnings remain |
| Built Storybook index and manifests | Passed: 16 shared component Docs, 68 stories, 21 Docs pages, 26 manifest entries; no unpublished-package imports |
| Native Storybook MCP discovery | Passed in this session; existing shared components and token/example entries were exposed |
| `git diff --check` | Passed |

The first sandboxed test and coverage attempts were blocked by `listen EPERM` on the test server's loopback port. Tests did not execute in those attempts; their empty/zero coverage output is not a valid coverage result. After approved execution outside the sandbox, both commands passed with the results above. Tests were not weakened.

### User-reported template verification

The user created a separate repository, `website-starter-demo`, using the GitHub template. **Local starter portability is verified.**

| Check | Result |
| --- | --- |
| GitHub template creation and clone | Passed |
| `npm ci` and browser setup | Passed |
| Storybook startup | Passed |
| `website-builder` discovery and invocation | Passed |
| Native Storybook MCP | `docs-list`, `docs-show`, and `docs-show-story` all worked |
| ESLint and TypeScript | Passed |
| Browser tests and line coverage | 68 tests passed across 26 files; 98.30% line coverage |
| Production and Storybook builds | Passed |
| Design system and Storybook inventory | 16 shared components, 68 stories, 21 documentation pages |
| Development server | Verified on port 5174 |
| Git working tree and baseline comparison | Clean working tree; the user reported no differences from the original baseline |
| GitHub Actions | Passed in `website-starter-demo`, as confirmed by the user |

### Verification limitations

- Sandbox port restrictions required approved execution. Existing Storybook large-chunk and empty MDX-glob warnings remain.
- Visual and end-to-end website quality remain unverified. Those checks belong to Phase 3.5.

## Phase 3.5 Workflow Validation

### FORM & FIELD trial in website-starter-demo

These results were supplied by the user for the separate website checkout.

| Check | Reported result |
| --- | --- |
| Additional implementation instructions | None |
| Permission requests | Six |
| Shared components | Four reused; names and newly created components were not recorded |
| Dependencies and shared component APIs | No new dependencies or shared API changes |
| Browser tests and line coverage | 69 tests passed across 27 files; 98.40% line coverage |
| Native Storybook MCP | Used |
| Responsive and automated accessibility checks | Passed |
| Start, finish, and total development time | Not recorded |
| Failed checks and retries | Not recorded |

At this checkpoint, independent automatic skill selection remained unverified and human design approval was pending. Both requirements were subsequently satisfied as recorded in the completion record below.

### Starter refinements

The [starter guide](project-starter.md#customise-the-website) now includes scoped brand colours and a repeatable [browser review](project-starter.md#browser-review). The website-builder skill prefers focused tests before full verification, reuses relevant MCP results, and records approvals, retries, and verification limits. Future TypeScript under `src/website/` is included in V8 coverage.

The starter checks ran from 22:45:08 to 22:45:23 AEDT on 2026-11-27. Lint passed before and after the builds, TypeScript passed, and both builds passed. The coverage configuration check confirmed that website source is eligible and stories remain excluded. The brand contrast calculation passed for the sample button, hover, background, and surface pairs in both themes after correcting the check's token parser to handle digits.

One permission request covered starter edits and local test networking. Both Vitest commands discovered 26 files, but Chromium stopped at startup with `bootstrap_check_in org.chromium.Chromium.MachPortRendezvousServer.<pid>: Permission denied (1100)`. No tests ran or produced fresh coverage. The verified design system baseline above remains the comparison point. This refinement adapted the existing Container and Section guidance without introducing components.

### Browser verification retry

On 2026-11-27, the initial attempts at `npm test` and `npm run test:coverage` ran from 22:48:24 to 22:48:28 AEDT. Both stopped at `listen EPERM: operation not permitted ::1:23315`. A one-time network permission grant allowed a retry from 22:48:42 to 22:48:46 AEDT. Both commands then discovered 26 files, but macOS denied Chromium startup with `bootstrap_check_in org.chromium.Chromium.MachPortRendezvousServer.<pid>: Permission denied (1100)`. The request to run only these two commands outside the sandbox was rejected by the session's approval policy (`sandbox_approval: false`).

Zero tests ran on the retry. Its zero-filled coverage output is unusable as a coverage measurement. The 26 discovered files match the original baseline's file count. At that point, the original 68 passing tests and coverage (96.99% statements, 92.24% branches, 97.61% functions, 98.30% lines) were the latest verified starter baseline.

The configuration diff only adds `src/website/` to the include glob. The V8 provider and story exclusions are unchanged. A file-matching check covered all 45 tracked TypeScript paths in the original scope and confirmed expected inclusion or exclusion. It also verified that future website TypeScript is included and website stories are excluded.

### User-confirmed workflow refinement verification

The user successfully ran the browser tests and coverage from a normal VS Code terminal. The file count, test count, and all four coverage metrics match the original starter baseline.

| Check | Result |
| --- | ---: |
| Test files passed | 26 |
| Tests passed | 68 |
| Test duration | 8.59 seconds |
| Statement coverage | 96.99% |
| Branch coverage | 92.24% |
| Function coverage | 97.61% |
| Line coverage | 98.30% |

**Workflow refinement checks passed.** At this checkpoint, Phase 3.5 remained pending independent automatic skill selection and human design approval. See the subsequent completion record below for the current status.

### Completed workflow validation — 2026-11-28

**Phase 3.5 and Phase 3 are complete.** The user supplied the following successful trial results and acceptance confirmations. These record verification performed in the website trials; no tests were rerun and no trial checkout was independently inspected during this documentation update. Earlier verification records and blocked attempts remain historical evidence.

#### Verified trial results — supplied by the user

| Measure | FORM & FIELD | AFTER SIGNAL |
| --- | --- | --- |
| Website | Architecture and interior design | Electronic music festival |
| Sections | 6 | 8 |
| Shared components reused | 4 | 5 |
| Passing tests | 69 | 69 |
| Line coverage | 98.40% | 98.44% |
| Additional dependencies | None | None |
| Permission requests | 6 | 7 |

AFTER SIGNAL also verified independent automatic selection of `website-builder`, loading of its `SKILL.md`, native Storybook MCP usage, and focused testing before full testing. These results close the earlier automatic-selection gap; they do not retroactively change the planning-only conditions of the Phase 3.3 checks. FORM & FIELD's earlier detailed trial record remains above.

#### User-reported human acceptance

- The user approved both website designs.
- Mobile layouts were manually confirmed for both trials.
- AFTER SIGNAL stage filtering was confirmed.
- FAQ interaction and demo ticket interaction were confirmed.

These are human acceptance confirmations supplied by the user, separate from automated test and coverage results.

#### Remaining limitations

- Total development duration was not recorded; test execution durations elsewhere in this log are not total development time.
- No controlled comparison was performed against traditional development or unstructured AI coding. These trials do not establish measured time or productivity savings.
- Full cross-browser and screen reader verification remains incomplete.
- Forms and ticket transactions are demo-only; real message delivery and ticket purchasing were not validated.

This documentation-only finalisation changes no application source and reruns no tests, builds or CI. Phase 4 — Real Website Development is the next task.

## Phase 4 — VOID & FORM implementation — 2026-11-28

### Scope, approval and execution record

- Phase 4.1 plan approved by the user. Explicit approval covers staged implementation and `react-router` as the only new direct runtime dependency after compatibility checks. Additional instructions: editorial visual quality, coherent licensed photos, explicit fiction labels, unchanged shared APIs/tests, meaningful new tests, complete checks, elapsed time/correction tracking, separate design-system observations, no deployment/commit/push, human design approval before committing.
- Recorded implementation start: **2026-11-28 21:20:55 AEDT**. **Recorded finish: 2026-11-28 21:40:55 AEDT; elapsed implementation and verification window: 20 minutes.** This window includes tools and approval waits; active coding time and approval-wait duration were not separately measured. Time before the first captured timestamp is unrecorded. Phase 4.1 planning duration remains unrecorded.
- Human correction rounds: **0** at the initial implementation handoff. Plan approval and the accompanying scope instructions were the baseline. Subsequent Correction Round 1 and final approval are recorded below.
- **21 outside-sandbox command invocations** were requested for registry/image access, browser execution, local servers and test retries. Actual human approval-dialog count is unrecorded: approved prefix rules can allow later invocations automatically. No shared-component refactor or extra dependency approval was requested.
- Initial checkout was clean with `be58645 Initial commit` only. Earlier roadmap/history references and user-reported checks describe starter history, not independently available commits in this checkout.
- Skills used: website-builder (primary), frontend-design, ponytail and vercel-react-best-practices. Native Storybook docs-list, relevant component docs and the ContactForm story were read; existing task results were reused and Button documentation was refreshed. Native preview/test tools are not exposed by the configured documentation-only MCP allowlist.

### Delivered

- Home, Projects, dynamic project details, Studio, Services, Contact and Not Found. URL-backed category filters support reload and browser history; unknown slugs and categories have recovery paths. Mobile navigation supports keyboard activation/Escape; page changes focus main and scroll to top.
- Four fictional concepts with one licensed reference photograph per concept, including explicitly labelled detail crops of that same photo. Rights/source/author/real-location records are in [VOID-AND-FORM-ASSETS.md](VOID-AND-FORM-ASSETS.md). One artwork/signage-heavy candidate was rejected before inclusion. Local JPEG/WebP assets have 480/960/1800px variants, dimensions and loading priorities.
- Local enquiry validation, associated errors, first-invalid focus, clear demo feedback and reset. Browser verification observed no submission requests, URL values, cookies, localStorage or sessionStorage.
- Scoped editorial grids, oversized system typography and warm white/charcoal/stone roles. Reused **7 shared components**: Container, Section, Button, FormField, Select, Textarea and Alert. New website-only layout/navigation, project/image composition, metadata and enquiry form. No shared API, source, story, existing test or showcase changed.
- `react-router` **8.5.3** is the only new direct runtime dependency. Registry engine/peer requirements match Node 24.22.1, React/React DOM 19.3.1 and types 19.3.0. Router's two transitive dependencies are recorded in the lockfile.
- Ten new Storybook interaction stories and a repeatable Playwright route/viewport/history/privacy review script. Usage, architecture, limitations and potential shared improvements are documented separately in [VOID-AND-FORM.md](VOID-AND-FORM.md). No speculative shared-library improvements were implemented.

### Fresh verification in this checkout

| Check | Result |
| --- | --- |
| Stage 4.2 types and focused routing tests | Passed; 2 tests, 3.64s |
| Stage 4.3 types and focused listing/detail/filter tests | Passed; 7 tests, 3.27s |
| Stage 4.4 corrected types/lint and focused page/form tests | Passed; 10 tests, 4.17s |
| Final `npm run lint` and `npm exec --no -- tsc -b` | Passed |
| Final `npm test` | Passed; 27 files, 78 tests, 9.89s; original 68 tests preserved |
| Final `npm run test:coverage` | Passed; 27 files, 78 tests, 12.77s |
| Coverage: statements / branches / functions / lines | 95.88% / 89.05% / 94.80% / 98.04% |
| Website-only line coverage | 97.70%; standalone browser script coverage is not merged into Vitest |
| Production build and Storybook build | Passed; final app JS 289.23kB, gzip 90.63kB; CSS 33.92kB, gzip 7.40kB |
| Lint after builds; `git diff --check` | Passed |
| Dev and production-preview browser review | Passed on both: 11 routes × 5 widths (320/375/768/1024/1440), loaded images, single h1, unique page title/description and OG metadata; keyboard/menu/skip/focus, filter reload/back/forward, detail reload, local form, 200% text at 375px, reduced-motion setting |
| Screenshot inspection | Agent inspected desktop/mobile Home, desktop Projects, mobile Contact and mobile Stone House. Full capture required image decode/paint synchronisation; final captures contain the images. Human visual acceptance is pending. |
| Contrast calculations | Foreground/background 13.87:1; muted/background 5.74:1; muted/surface 4.94:1; input/background 4.36:1; focus/background 7.79:1; footer text 9.52:1 |
| Actual CI workflow inspection | Passed source review: Node 24, install, lint/types, coverage, app/Storybook builds, coverage artifact. GitHub Actions was **not run**; no remote CI success is claimed. |

### Failures, retries and limits

- Two sandboxed npm metadata attempts failed with ENOTFOUND; approved registry access succeeded. Initial image curl failed DNS resolution; approved downloads succeeded. A Pillow capability probe found it unavailable; existing Chromium produced image variants without another dependency.
- Initial dev-server attempt failed with listen EPERM. Approved retry used 5174 because 5173 was occupied. Initial targeted tests failed with listen EPERM and executed zero tests; approved retry passed. A separate sandboxed Chromium capability probe failed macOS MachPort permissions; approved browser/image/test runs succeeded.
- Stage 4.4 TypeScript found an incorrect form-event cast and unsupported test query options. Both were corrected; types and lint passed afterward.
- Standalone browser review first caught an empty title caused by multiple React title children; corrected to one string. A later assertion ran before route focus settled; fixed test synchronisation. The next run caught 200% text overflow; fixed scoped text wrapping. Subsequent dev and production runs passed. These failed runs were not reported as completed passes.
- The computer-use preview host was unavailable. Existing Playwright supplied browser verification and screenshots instead. Final JSON/screenshots are local temporary artifacts in `/tmp/void-form-review`, not published deliverables.
- Existing empty-MDX-glob and large Storybook chunk warnings remain. Website stories opt into failing accessibility checks, but this does not establish complete WCAG compliance.
- Production canonical/absolute share URLs await an approved `VITE_SITE_URL`; client metadata needs prerender evaluation for non-JS crawlers. Demo is noindex/nofollow. Static-host deep-link rewrites and real HTTP 404 responses are unverified outside Vite.
- Safari/Firefox, physical devices, forced colours, full screen-reader review, field Core Web Vitals and throttled performance remain unverified. Human design approval is pending. No commits, pushes or deployments were made.

### Human Design Review — Correction Round 1 — 2026-11-28

- **Human correction count at correction handoff: 1.** Revised visual approval was pending at that point; the subsequent final approval is recorded below. The user reported that all reviewed pages, mobile layouts and interactions passed functional review, but rejected the initial visual direction as too similar to FORM & FIELD. This is user-supplied acceptance of the earlier functionality, separate from fresh checks below.
- Requested direction: sculptural brutalism, monumental architecture, bold geometry, dramatic light/shadow and stronger editorial contrast. Replace the hero; do not repeat it in selected projects; verify rights; retain routes, interactions, accessibility and shared APIs; no new unnecessary dependencies; no commit/deployment.
- Recorded start: **2026-11-28 22:02:21 AEDT**. **Finish: 2026-11-28 22:15:12 AEDT; elapsed window: 12 minutes 51 seconds.** Cumulative recorded implementation/correction windows: **32 minutes 51 seconds** (initial 20 minutes plus this round). Final verification is recorded below. Active coding time and approval-wait time are not measured separately.
- Reused website-builder and frontend-design, with the existing ponytail/React performance guidance. Native Storybook discovery, Section Docs, Website Docs and the updated Home story were inspected. Container/Section still compose layouts; Button/FormField/Select/Textarea/Alert remain in the preserved interactive flows. No shared source/API/stories/tests changed. No dependencies added.
- Rebuilt Home around an ink-coloured opening, condensed two-line Impact/system-fallback wordmark, independent low-angle concrete photo, contrasting manifesto slab and a new geometric three-project composition. Strengthened site-wide heading weights, cool concrete/ink semantic roles, monochrome photography, header/footer and selected-filter contrast. Consolidated superseded website CSS rules rather than adding shared abstractions.
- Verified three new source pages and the Unsplash licence before inclusion. Replaced two project references; retained the other two and their provenance. The hero is a fifth, independent editorial reference, absent from project data and the selected-project section. Fiction and non-authorship labels remain explicit. See [asset record](VOID-AND-FORM-ASSETS.md). Removed superseded image variants; no mixed-building galleries.
- Extracted the existing website image rendering into website-only ResponsiveImage with an explicit Photo type and source dimensions in photography.ts. This supports the actual editorial-photo use without inventing a fictional project for it. The ten existing website stories remain; Home now checks eager hero loading, reference disclosure and non-repetition, and project credit assertions reflect the replacement source. The standalone browser script now also verifies source aspect ratios and hero separation.
- Focused check: first run **9 passed / 1 failed** because the new selected-section heading's line break joined words in its accessible name. Added a real whitespace boundary, also to the footer invitation. Retry: **10 passed**, 4.73s. An accidentally doubled website scope selector was caught in source review and corrected before final verification. Initial hero dimensions were corrected from decoded source data before the dimension checks.
- Dev browser review passed 55 route/viewport combinations and existing keyboard/history/privacy/200%-text/reduced-motion checks, plus image dimensions and hero non-repetition. Agent inspected desktop/mobile Home, desktop Projects and mobile Stone House. Some long headless captures omitted an offscreen filtered photo; a separate normal-viewport and image capture confirmed correct rendering. This capture limit is documented rather than treated as an image-loading failure or complete visual proof.
- Contrast rechecked: foreground/background **13.83:1**, muted/background **5.67:1**, muted/surface **4.75:1**, input boundary **4.15:1**, focus/background **7.13:1**, dark caption/background **8.99:1**.
- Design-system limitations/potential improvements remain separately documented in [the implementation guide](VOID-AND-FORM.md#design-system-limits-and-possible-future-improvements); no speculative shared changes were implemented.

| Correction Round 1 final check | Fresh result |
| --- | --- |
| Lint, TypeScript, app build, Storybook build, lint after builds | Passed |
| `npm test` | Passed; 27 files, 78 tests, 11.09s |
| `npm run test:coverage` | Passed; 27 files, 78 tests, 14.17s |
| Statements / branches / functions / lines | 95.91% / 88.94% / 94.80% / 98.06%; website lines 97.75% |
| App output | JS 290.33kB, gzip 90.92kB; CSS 37.33kB, gzip 7.94kB |
| `git diff --check`; shared source/example/showcase diff | Passed; shared files remain unchanged |
| Final production-preview review | Passed; 55 route/viewport combinations plus source dimensions, hero non-repetition, keyboard/history/privacy and 200% text checks |
| CI | Actual workflow source rechecked; GitHub Actions not executed |

**16 outside-sandbox command invocations** were requested in this round for downloads, existing Chromium image processing, local servers and browser checks. Actual human approval-dialog count is unrecorded because prefix rules may auto-approve commands. No approval was requested for extra dependencies or shared refactoring. Owned dev/preview servers were stopped after verification; no other running servers were stopped.

Existing MDX-glob and large Storybook-chunk warnings remain; one intermediate Storybook build also reported non-fatal plugin timing diagnostics. All final checks above were actually executed. No packages were installed in this round. Cross-browser, screen-reader, field-performance and hosting/SEO limitations from the initial record remain. Human visual acceptance was not yet available at that handoff; see the subsequent final approval record. Native Website documentation still suggests an unpublished package import; actual source uses verified local imports and no workflow adapter change was made.


### Final human design approval and pre-commit audit — 2026-11-28

- **Human design approval received.** The user confirmed all five human visual review criteria were satisfied and explicitly accepted differentiation from FORM & FIELD through sculptural photography, bold typography, geometric composition and stronger visual contrast. The exact wording of the five individual criteria was not resupplied; no invented per-criterion checklist is claimed. Earlier human functional acceptance remains recorded separately.
- **Final human correction count: 1.** Recorded development windows remain **32m 51s**: initial 20m plus Correction Round 1 12m 51s. Planning time remains unrecorded. This final audit/documentation window began **22:20:42 AEDT**; **finished 22:27:53 AEDT (7m 11s)**. Recorded development plus final audit totals **40m 02s**, excluding unrecorded planning and between-turn human review time. Active work and tool/approval waits are not separately measured.
- Verified repository root and both origin URLs: `/Users/ymckay/Documents/Yuki Projects/void-and-form`, `https://github.com/yukicode26/void-and-form.git`. All writes stayed in this checkout or temporary audit artifacts. No writes to the original my-design-system repository or its skill. Shared component/example/showcase and local website-builder skill diffs remain empty.
- Confirmed every required quality command passed **after the final redesign source changes**: lint, TypeScript, 78 tests in 27 files, coverage, app build, Storybook build and lint after builds. The fresh results are in the Correction Round 1 table above (98.06% line coverage). This acceptance turn changes documentation only; those still-valid full test/build results were not relabelled as fresh runs in this turn.
- **Fresh acceptance audit:** production browser script passed 55 route/viewport combinations plus filter/deep-link/reload/back/forward, skip link, mobile menu/Escape, route focus, source dimensions, hero separation, 200% text, reduced-motion setting and demo-form no-transmission/storage checks. This verifies the existing routes and accessible interaction features, not complete WCAG compliance.
- **Fresh small-text audit:** 33 screens/states (10 routes plus contact errors at 320/375/1440px), zero font-size/contrast failures. Smallest rendered ordinary text **12px**, used for metadata/captions; main navigation/field labels 14px and base body text 16px, with some secondary explanatory copy at 14–15.2px. Minimum measured normal-text contrast **4.75:1**. Main/background 13.83:1, muted/background 5.67:1, dark captions 8.99:1. Control-boundary and focus calculations remain 4.15:1 and 7.13:1 respectively. Source review found wrapping rather than text ellipsis/truncation. The approved UI needed no change.
- **Asset reconciliation:** all 5 current sources and 4 photographers match the licence/provenance ledger and rendered credit composition; all 30 JPEG/WebP variants exist and superseded variants are absent. Individual-page licence verification was performed before inclusion during development; this turn reconciled those existing records rather than claiming new ownership clearance. Reference/non-authorship and fictional-project labels remain explicit. No new downloads or assets were introduced.
- Documented reuse, timing, lessons and proposed art-direction/differentiation improvements in [WORKFLOW-LESSONS.md](WORKFLOW-LESSONS.md). Recommendations were not applied to any skill or starter repository. The seven reused components and separate design-system limitations remain documented.
- Three outside-sandbox invocations requested for the local preview and browser audits; human dialog count unrecorded because prefix approvals may apply. All audits passed without retry or failure. No dependencies installed. CI workflow source is unchanged and inspected; GitHub Actions itself remains unexecuted. Cross-browser/assistive technology, field-performance and hosting/SEO limits remain as previously recorded.
- **No commit, staging, push or deployment.** Recommended commit: `feat: build VOID & FORM architecture portfolio`. Final Git state: 7 modified tracked files, 46 untracked files (including 30 image variants), nothing staged. The user retains control of when to commit.

### Cloudflare Workers preparation — 2026-12-25

Started 19:28:31 AEDT; finish time unrecorded. No design, component or dependency changes. The user approved the commit and force-push; not deployed. See the [deployment settings](VOID-AND-FORM.md#cloudflare-workers-deployment).

- Added `wrangler.jsonc`, `public/_headers` and Wrangler ignore rules.
- Fresh local results: lint before and after builds, TypeScript, 78 tests in 27 files, coverage (98.06% lines), production build and Storybook build passed.
- The production build passed 55 route/viewport checks, plus project page, filter, history, contact validation and no-transmission checks, with the new headers applied by a temporary local server. No console or Content Security Policy errors.
- One temporary filter check read counts before React updated. It passed after waiting for the update; the website was not at fault.
- `npm audit --omit=dev` found 0 vulnerabilities. The full audit found 3 development-only entries; see [dependency maintenance](#dependency-maintenance).
- With approval, the two existing commits were rewritten to replace a personal email with the GitHub noreply address: `be58645` became `2734182` and `8cda18f` became `ccd4774`. Contents, messages, names and dates are unchanged. GitHub's signature on the initial commit could not be kept. This clone uses the noreply address for future commits.
- Wrangler 4.177.0, installed only in a temporary folder, passed `wrangler deploy --dry-run`. In its local runtime, the security headers, deep links and all 55 route/viewport checks passed.
- Not verified: the live Cloudflare deployment and browsers other than Chromium. GitHub Actions passed for the original `8cda18f`; check the Actions tab for results after this commit.

## Dependency maintenance

Recorded 2026-12-25. All entries are development-only; none reach the production bundle. Dependency updates need approval.

- **`cross-spawn` 7.0.6 (critical, through ESLint):** command and argument injection on Windows only. It does not affect the Linux build or the site. Update to 7.1.1 or later; 7.1.0 leaves [GHSA-w3gc-668g-rf8f](https://github.com/advisories/GHSA-w3gc-668g-rf8f) open.
- **`glob` 13.0.7 and `minimatch` 10.2.6 / 11.0.9 (moderate, through Storybook docgen and ESLint tooling):** npm now reports a fix through `npm audit fix`.
- After updating, rerun both audits and the full verification commands.

## Known issues and limits

- Storybook defaults to reporting accessibility violations without failing. Selected stories opt in to failing on violations, so a green suite alone is not a full accessibility audit.
- Dialog's default backdrop dismissal behaviour, the form's built-in demo login, and the showcase checkbox now have targeted checks. Existing Tabs stories cover automatic and manual selection, focus, and skipping disabled tabs. Its remaining key-type guard has no public numeric ID input.
- Source review found labelled controls, visible focus styles, and no active component animations. Select restores the native arrow in forced colours. Windows forced-colours focus and selection and cross-browser assistive technology behaviour still need runtime verification. The showcase also includes demo-only buttons without actions.
- Storybook still reports large generated chunks. The unused starter stylesheet and assets are retained as source files.

## Next task

Connect the repository to Cloudflare Workers and deploy after approval. Check headers, deep links and filters on the live URL.
