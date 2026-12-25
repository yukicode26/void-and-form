# VOID & FORM

A fictional Melbourne architecture and interiors portfolio. All project briefs, names and proposed Melbourne settings are invented. Real buildings in licensed reference photographs are not attributed to the fictional studio. See [asset provenance](VOID-AND-FORM-ASSETS.md).

## Local review

1. Run `npm run dev`. Open the Local URL printed by Vite (usually http://localhost:5173; another process may use that port).
2. Review Home, Projects, all four project details, Studio, Services, Contact and an unknown URL.
3. On Projects, try each category, reload, and use browser Back/Forward. Filter state belongs to `?category=`. Unknown categories show an empty state with a reset action.
4. At 320px and 375px, open Menu with the keyboard, follow a link and try Escape. Check focus and the skip link. Also review 768px, 1024px, 1440px and 200% text enlargement.
5. Try the contact form with sample details only. Check empty fields, whitespace-only text, an invalid email, then a valid demo. The success message says no message was sent; fields reset. Values never enter a request, URL, console, storage or cookies through application code.
6. For Correction Round 1 visual approval, focus on the dark opening, type/image balance, geometric project composition and the same monochrome direction across pages. Confirm the hero does not reappear in selected projects. The user passed the functional review and has now approved the revised design with all five visual criteria satisfied; automated results are recorded separately.
7. Run `npm run storybook`; open **Website / VOID & FORM** for page and interaction stories. The original showcase and example stories remain available.

For repeatable route/viewport, image, metadata, keyboard/history and no-transmission checks, keep the dev server running and run:

```bash
node scripts/verify-website.mjs http://localhost:5173
```

Use the exact server origin. The script uses installed Playwright and writes screenshots and JSON results to `/tmp/void-form-review` by default (`VF_REVIEW_DIR` overrides this). It does not install packages. It tests Chromium, not every browser. It also works against `npm run preview` after a production build. The unknown-URL HTTP 200 assertion deliberately describes Vite's SPA fallback, not a proper server 404.

The script also verifies image source dimensions and the absence of the homepage hero from selected projects. Long headless full-page screenshots can omit an offscreen filtered image despite successful load/decode checks; review normal viewport captures or the live site as well.

Focused Storybook checks:

```bash
npm test -- src/website/Website.stories.tsx
```

Run the complete checks in AGENTS.md before handoff. Browser checks may need local networking and Chromium permissions. Never interpret a blocked run or zero-filled coverage report as a pass.

## Architecture

- `src/main.tsx` mounts BrowserRouter and Website. The original `src/App.tsx` showcase is retained.
- `src/website/Website.tsx` owns routes and shared site layout. Navigation links use React Router; actions use the shared Button.
- `projects.ts` is the typed source for four project pages and filters. Every project points to one reference photo; detail crops reuse that exact source.
- `ProjectViews.tsx` composes previews, listing and project detail pages. `ResponsiveImage.tsx` handles responsive image loading; `photography.ts` holds the five licensed sources and their actual dimensions. The editorial hero is separate from project data.
- `pages.tsx`, `StudioPages.tsx` and `EnquiryForm.tsx` contain website content and local form behaviour.
- `Metadata.tsx` uses React 19's metadata support. No SEO package is needed.
- `website.css` scopes all brand styles and semantic role overrides to `.vf-site`. Layout uses Tailwind alongside the custom editorial grids and type scale.
- `Website.stories.tsx` documents rendered routes and interaction/error states. Existing coverage configuration already includes `src/website/`.

Routes: `/`, `/projects`, `/projects/:slug`, `/studio`, `/services`, `/contact`, and a catch-all. Unknown project slugs render the same Not Found view. Route changes focus main and scroll to the top. Category-only changes retain filter focus.

## Design and reuse

Human Correction Round 1 replaces soft minimalism with sculptural brutalism. Concrete `#E6E6DF`, ink `#191B18`, stone `#D3D4CB`, muted `#545A50`, decorative border `#B9BCB1`, input boundary `#686F60`, focus `#424D38`. Dark areas use light text and a light focus ring. Existing success/error roles are preserved. The fixed brand direction combines a dark header/home opening/footer with light content sections inside either global Storybook theme.

The signature is a two-line, monumental condensed wordmark beside a low-angle concrete reference photograph, followed by a sharply contrasting manifesto slab and a new geometric selected-project composition. The homepage hero is never repeated in selected projects. All five photos use a consistent monochrome treatment. Impact/Arial Narrow display fallbacks, Helvetica/Arial body text and Courier utility labels use system fonts without third-party requests. Exact system-font rendering can vary by OS and still needs human review. No gradients, card shadows, animation library, carousel or icon package.

Reused public components: Container, Section, Button, FormField, Select, Textarea and Alert. No shared API, implementation, story or test changed. Local image, project preview, navigation, page layouts, metadata and enquiry composition fill the actual website gaps.

### Design system limits and possible future improvements

These are observations only, not a shared-library backlog commitment:

- Controls have fixed rounded styling. Scoped website CSS flattens only this site's controls. A reusable shape token might help if several future brands need it.
- FormField puts native attributes/classes on its input, with a fixed wrapper and label. Local descendant styling is sufficient here; a richer slot API would need a proven reuse case.
- Dialog is a centred modal without custom layout/trigger styling. The site uses a simpler non-modal disclosure navigation instead. No Dialog extension is needed.
- Container/Section default widths and spacing are useful foundations; editorial composition remains in parent layouts.

No speculative shared improvements were implemented.

Workflow observation: native MCP currently renders the website-only Website example with an unpublished package-name import. Use the verified local `./Website` import in its colocated stories; shared components still use the public entry point. The manifest adapter was not extended during this visual correction.

## Dependency decision

Only `react-router` 8.5.3 was added as a direct runtime dependency. npm metadata requires Node >=22.22.0, React/React DOM >=19.2.7 and optional React types >=19.2.0. This checkout has Node 24.22.1, React/React DOM 19.3.1 and types 19.3.0. The lockfile also records Router's transitive route-pattern and cookie-es dependencies. No other direct dependency changed.

The native Storybook documentation tools were used; their current allowlist exposes docs-list, docs-show and docs-show-story. stories-preview/test-run tools are not exposed here, so repository Storybook/Vitest checks and local browser verification supply the previews/tests.

## Cloudflare Workers deployment

The site is an assets-only Worker with no server code. `wrangler.jsonc` serves `dist/` and returns `index.html` for unknown paths. `public/_headers` sets the security headers. In Workers Builds, use:

| Setting | Value |
| --- | --- |
| Worker name | `void-and-form` |
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx wrangler@4 deploy` |
| Root directory | Leave empty (repository root) |
| Node.js | Read from `.nvmrc` (24) |
| Build variables | None required. Optionally set `VITE_SITE_URL` to the final HTTPS origin, then rebuild |
| Runtime variables, secrets and bindings | None |

- Unknown URLs show the Not Found page with HTTP 200, because the fallback serves `index.html`.
- The Content Security Policy allows same-origin resources only. Update it before adding analytics, external fonts or a real form endpoint.
- Hashed assets keep Cloudflare's default revalidation. A long-lived cache rule could also cache the HTML fallback for a missing asset.
- Only `dist/` is uploaded. Storybook is not part of this deployment.

## SEO, performance and publication boundaries

Each route has a unique title and description plus Open Graph title, description, type and locale. If a real public origin is approved, set `VITE_SITE_URL` to a valid absolute URL before building to enable absolute canonical, Open Graph URL and share-image URLs. No made-up production domain is emitted. Development and this fictional demo default to `noindex, nofollow` in index.html.

Metadata is client-rendered. Social crawlers that do not run JavaScript may see only the static fallback. Assess prerendering before a search-indexed production launch. Do not remove noindex before agreeing the public portfolio policy. No fake LocalBusiness credentials, team profiles, awards or real contact details are emitted.

A production static host needs an index.html fallback for valid deep links. Catch-all client rendering alone does not provide an HTTP 404; configure and test host responses separately. Hosting, deployment, commits and pushes are outside this implementation.

Images are local JPEG/WebP in 480/960/1800px variants with srcset, sizes and dimensions. Above-fold lead images have eager/high priority; others load lazily. No external requests occur during the verified runtime flow. AVIF was omitted to avoid adding an image-processing dependency; WebP plus JPEG meets responsive-format needs. Field Core Web Vitals, throttled performance, Safari/Firefox, physical devices, forced colours and full screen-reader checks remain separate release checks.

Human visual approval was received on 2026-11-28 after Correction Round 1, with all five human review criteria satisfied. Commit, push and deployment remain outside current authorisation. See [workflow lessons and proposed skill improvements](WORKFLOW-LESSONS.md).
