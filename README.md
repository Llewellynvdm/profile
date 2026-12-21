# Llewellyn van der Merwe — professional profile

An evidence-backed, progressively enhanced professional profile for a senior software and systems
architect. The site is designed as an interactive technical dossier rather than a conventional
résumé template: visitors can move from an executive overview to capabilities, project evidence,
architectural decisions, and direct public sources.

Expected production URL:
[https://llewellyn.vdm.io/](https://llewellyn.vdm.io/)

Production publication is limited to the `main` branch. Run the checks locally on feature branches.
Pull requests run the same validation without publishing the live site.

## Evidence review of 21 December 2026

The [evidence index](src/data/repositories.json) covers **191 distinct public repository histories**
with 22 flagship, 47 major, 83 supporting and 39 historical or foundation records. The home page
highlights 13 of the [32 engineering briefs](src/data/projects.json). All 22 flagship briefs and
10 supporting briefs are available from the project index and keyboard search. Every previous
brief keeps its original URL.

The earlier 108 entries include one duplicate history. All 20 commits of
`Llewellynvdm/Joomla-Daily-Scripture` are present in `trueChristian/Joomla-Daily-Scripture`.
Counting it once and adding 84 histories gives 191. Search still accepts the earlier repository
names, including `Kumwe/cms` for `kumwe/app` and `getbible/flutter` for `getbible/app`.

| Area                    | Added histories | Coverage                                                                           |
| ----------------------- | --------------: | ---------------------------------------------------------------------------------- |
| Kumwe                   |              38 | Studio, native Engine, business services, SDKs and clients                         |
| JoomEngine              |              14 | Playground, PHP-WASM, JCB, skills and MCP integrations                             |
| OctoLeo                 |              14 | Vault recovery, Victron energy control, Joomla package checks and Linux operations |
| Vast Development Method |               7 | Ductor, ERP specifications and documentation                                       |
| True Christian          |               7 | Editorial, translation, publishing and teaching systems                            |
| GetBible                |               4 | Publication, Scripture data and client delivery                                    |

The Playground brief covers 11 configured demonstration forks together. They do not increase the
repository count. ERP documentation establishes the published business rules and design work.
Delivery status is specific to each system.

## Architecture

- **Astro 7 + TypeScript** for fully static, component-based output.
- **Structured JSON content** in `src/data/` separates evidence and professional content from page
  presentation.
- **Progressive enhancement** keeps the complete narrative readable without JavaScript. TypeScript
  adds capability filtering, keyboard navigation, a command palette, system-aware theme controls,
  mobile navigation, and print controls.
- **Native HTML disclosure** provides technical depth without hiding the primary narrative.
- **Centralized design tokens** in `src/styles/global.css` provide a restrained technical colour,
  geometry, layering, and motion language in both light and dark themes.
- **No backend, database, tracking, runtime secrets, web-font request, or required SaaS.**

Astro builds all internal routes and public assets from `/`, matching the custom domain root. The
`public/CNAME` file keeps the deployed Pages artifact aligned with `llewellyn.vdm.io`.

## Prerequisites

- Node.js `24.16.0` (see `.nvmrc`)
- npm 11 or a compatible npm release
- PDF regeneration only: Pandoc, XeLaTeX with the standard extra LaTeX packages, DejaVu fonts, and
  Poppler's `pdfinfo` and `pdftotext`

## Local development

```bash
npm ci
npm run dev
```

Astro prints the local preview URL. The production site is served from the domain root.

## CV and PDF regeneration

Edit the narrative in `sources/Executive_CV.md` and `sources/Exhaustive_CV.md`. The repository
catalogue between the two `catalogue` markers in the exhaustive CV comes from
`src/data/repositories.json`. Edit that JSON to change an entry. The sync command regenerates
the catalogue and both web editions, preserving the route front matter. The check runs with
`npm test` and reports drift without modifying files.

After updating the evidence or CV narrative, run these commands in order.

```bash
npm run sync:cvs
node scripts/sync-cvs.mjs --check
npm run build:pdfs
npm run validate
```

The build uses the tracked Pandoc template, explicit page-break filter, and portrait in
`scripts/pdf/`. It validates both generated files before replacing the committed downloads in
`public/documents/`.

## Validated commands

```bash
npm run format:check  # Prettier check
npm run lint          # ESLint, including Astro and TypeScript
npm run typecheck     # Astro and TypeScript diagnostics
npm test              # Data integrity and interaction-logic tests
npm run build         # Fully static production build in dist/
npm run test:dist     # Production-output assertions
npm run check:links   # Internal route, asset, and anchor validation
npm run preview       # Preview the built site
npm run validate      # Run the complete quality gate
```

`npm run validate` is the command used by both continuous integration and the production Pages
workflow.

## Content updates

The professional source model is intentionally small:

- `src/data/profile.json` — identity, differentiators, evidence metrics, capabilities, languages,
  career record, education, and service.
- `src/data/projects.json` — project summaries and deep-dive architecture, interfaces, decisions,
  validation, and evidence links.
- `src/data/repositories.json` — the curated public repository estate, including evidence tier,
  canonical rank, ecosystem, attributable date span, technology signals, verified role,
  professional significance, dated metrics, interpretation note, and optional project-brief
  relationship.
- `sources/Executive_CV.md`, `sources/Exhaustive_CV.md`, and `sources/Evidence_Ledger.xlsx` — the
  current professional and evidentiary authority from which the public content is derived.

To add a project:

1. Add a unique `id` and URL-safe `slug` to `src/data/projects.json`.
2. Include purpose, role, architecture, interfaces, decisions, quality/maintenance evidence, stack,
   and at least one direct HTTPS source.
3. Reference the project `id` from relevant capabilities or technology domains.
4. Keep existing slugs stable. For a flagship, match its rank to exactly one lead repository.
5. Run `npm run validate`.

The generated project route comes from `src/pages/projects/[slug].astro`; no page component is
required for each additional project.

### Maintaining the evidence index

1. Review the default branch, dated releases, source files, and individual commit attribution.
   Check transfers and shared history before assigning one canonical `owner/name` and URL.
   Add former names to `aliases` and retain older work under its appropriate tier.
2. Use `flagship` for the lead repository of a flagship brief, `major` for substantial systems,
   `supporting` for related tools and libraries, and `historical / foundation` for earlier work.
   Keep ranks contiguous and link `projectId` only to an existing brief.
3. Record purpose, technologies, specific contributions, significance, dates, status and a
   public source. Keep the review date distinct from the most recent contribution.
4. Reconcile the source register, tier summaries, formulas, evidence links and dated notes in
   [Evidence_Ledger.xlsx](sources/Evidence_Ledger.xlsx). This is an independent workbook.
   The Markdown synchronisation command does not edit it.
5. Check the overview totals, capability links, featured systems and narrative in both CVs.
   Update the expected inventory in the tests and this review summary. Regenerate the CVs
   and validate as described above.

The complete index is generated by `src/pages/evidence/index.astro`. All records and disclosures
remain accessible without JavaScript. Search, ecosystem, tier and technology filters can be
combined and shared as a URL.

## Evidence discipline

- **Attribution.** 187 entries identify direct contributions. Four credit team work explicitly.
  These are `octoleo/octoapate`, `octoleo/octork`, `getbible/sword-modules` and
  `vast-development-method/dolibarr-doc`. Their role descriptions explain the division of work.
  They carry no personal implementation totals.
- **Metrics.** `metricBasis` distinguishes earlier identity-matched audits from GitHub account
  activity. The latter counts default-branch commits attributed to `Llewellynvdm`, including
  merges. Where both exist, `accountActivity` keeps the newer observation separate from the
  earlier `metrics`. Retain the original measurement dates and leave unknown values empty.
  Do not add these measurements together.
- **Scope.** Distinguish releases, previews, architecture specifications, generated distributions
  and team contributions. Exclude confidential implementations and standalone fork counts.
  Keep Joomla engineering since 2008 separate from official volunteer service beginning in 2016.
  Identify incomplete study explicitly. Publish only substantiated outcomes.

## Design system and theme behaviour

The homepage engineering overview is compact semantic HTML backed by the same structured profile
data as the rest of the site. It has no overview-image dependency, remains readable without
JavaScript, and adapts directly to the responsive layout and print presentation.

The colour theme follows the live operating-system preference by default. The header control offers
explicit light and dark overrides as well as a **System** option that returns control to the
operating system. An explicit choice is persisted locally; while **System** is selected, changes to
the operating-system theme are reflected immediately. Motion is disabled or shortened under
`prefers-reduced-motion`.

## GitHub Pages deployment

Two workflows are provided:

- `.github/workflows/ci.yml` validates pull requests and pushes to `main`.
- `.github/workflows/deploy-pages.yml` builds and deploys only from `main`, using GitHub’s official
  Pages artifact and OpenID Connect deployment flow.

The deployment workflow uses no personal access token or custom secret. Its build job has
`contents: read`; the deployment job adds only `pages: write` and `id-token: write`. Production
deployments are serialized to prevent overlap.

After review and merge, configure **Settings → Pages → Build and deployment → Source** to
**GitHub Actions** if the repository has not already been configured.

## Repository structure

```text
.
├── .github/workflows/       CI and production-only Pages deployment
├── public/
│   ├── assets/              Portraits, icon SVGs, favicon, social preview
│   └── documents/           Official executive and exhaustive CV downloads
├── sources/                 Current CV source text and canonical evidence authority
├── scripts/                 Built-output validation and reproducible CV PDF tooling
├── src/
│   ├── components/          Shared site components
│   ├── data/                Profile, project briefs, and repository evidence
│   ├── layouts/             Metadata, navigation, JSON-LD, and global shell
│   ├── pages/               Home, executive CV, exhaustive record, evidence, briefs, sitemap, 404
│   ├── scripts/             Progressive-enhancement TypeScript
│   └── styles/              Design tokens, responsive layout, print CSS
└── tests/                   Data, interaction logic, and output assertions
```

## Accessibility, performance, and privacy

- Semantic landmarks, heading order, skip link, keyboard navigation, visible focus, touch targets,
  accessible disclosures, and labelled controls.
- Automatic system light/dark mode with explicit overrides, high-contrast resilience,
  reduced-motion support, and a responsive mobile layout designed independently from the desktop
  composition.
- System fonts, one small browser script, no client framework, no tracking, and no runtime
  dependency on third-party services.
- No direct telephone number or email address in visible content, links, metadata, structured data,
  accessibility text, or image overlays. Telegram is the primary public contact route.
- A print-specific CV presentation removes navigation and dark treatments, preserves evidence, and
  avoids hiding core content.
- The internal link checker verifies custom-domain root routes, generated pages, assets, and anchors
  after every build.

The portrait is the real image embedded in the supplied executive CV. No generated representation
of Llewellyn is used.
