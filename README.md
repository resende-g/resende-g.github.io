# Gabriel Almeida Resende — Portfolio

Bilingual (English / Português-BR) professional portfolio: digital CV, technical projects, and academic presentation at the intersection of law, information security, AI evaluation, data quality, and research. The page sustains one pitch: *Brazilian justice has become a data system; I audit legal data and systems against official sources and security controls, with evidence and traceability*, organized in three pillars, always in this order: legal data quality → legal AI evaluation → security, GRC and privacy (LGPD). Black, white and silver (#B4BAC5) with red #DF0202 as the accent, Archivo Black for headings, Space Mono for labels and Poppins for body text; frosted glass over a grainy gray photograph is kept, with the owner's photo, cut in a circle, inside the hero frame.

Static site, hosted for free on GitHub Pages, designed for incremental evolution.

## Stack

| Concern | Choice | Why |
| --- | --- | --- |
| Build | [Vite](https://vite.dev) 8 | Static output, fast dev server, trivial base-path configuration for GitHub Pages. |
| UI | React 19 + TypeScript 5.9 | Typed dictionaries and content: the compiler reports any missing translation or field. |
| Styling | Plain CSS with custom properties | No CSS framework; the glass effect is a few rules with a `@supports` fallback. |
| Tests | Vitest | Checks translation parity, non-empty strings, and link hygiene. |
| Deploy | GitHub Actions → GitHub Pages | Free static hosting; no backend, database, tracking, or external runtime services. |

No analytics, telemetry, fonts, or scripts are loaded from third parties. Fonts (Archivo Black, Space Mono, Poppins) are self-hosted through the `@fontsource` packages, imported in `src/main.tsx`.

## Directory structure

```
.
├── .github/workflows/deploy.yml   # Build + publish to GitHub Pages
├── index.html                     # HTML shell, English meta tags, Open Graph
├── public/
│   ├── favicon.png, apple-touch-icon.png   # Generated from the brand mark
│   ├── cv/                        # Put public CV PDFs here (see below)
│   └── projects/                  # Local marks shown on project cards
├── src/
│   ├── assets/                    # Bundled: Lattes mask, profile.webp / profile-small.webp (owner's photo), background.webp (page background)
│   ├── main.tsx                   # Entry point
│   ├── App.tsx                    # Page composition (panel order)
│   ├── config/site.ts             # Panel ids, navigation order, CV files, repository URL, base-path helper
│   ├── i18n/
│   │   ├── locales.ts             # Supported locales, default locale, `Localized` type
│   │   ├── locales/en.ts          # English UI strings (defines the dictionary shape)
│   │   ├── locales/pt-BR.ts       # Portuguese UI strings
│   │   ├── LanguageProvider.tsx   # Context, persistence, <html lang>, title/meta updates
│   │   └── index.ts               # Public i18n API
│   ├── content/                   # Professional content (no UI logic)
│   │   ├── profile.ts             # Name, tagline, summary, profile links
│   │   ├── experience.ts
│   │   ├── projects.ts
│   │   ├── education.ts           # Degrees and certifications
│   │   ├── research.ts            # Interests, groups, publications, identifiers
│   │   ├── skills.ts
│   │   ├── contact.ts
│   │   ├── services.ts            # Services, one per pillar (Services panel)
│   │   ├── pillars.ts             # The three pillars, in canonical order
│   │   └── impact/                # Context section: context.ts (four blocks + sources), justice.ts (2024 comparison), sources.ts, brazilOutline.ts (generated)
│   ├── hooks/                     # useReducedMotion, useInView
│   ├── components/                # Header, Hero, ProofStrip, PillarChip, Panel, impact/*, sections/*
│   └── styles/                    # tokens.css, base.css, glass.css, layout.css, context.css
├── scripts/build-brazil-outline.mjs # Regenerates src/content/impact/brazilOutline.ts from Natural Earth polygons
└── tests/                         # i18n.test.ts, impact.test.ts
```

Content, translations, and components are deliberately separated: edit `src/content` to change what is said, `src/i18n/locales` to change interface labels, and `src/components` only to change how things are rendered.

## Running locally

Requires Node.js 22+.

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

```bash
npm run typecheck  # tsc -b
npm test           # vitest
npm run build      # typecheck + production build into dist/
npm run preview    # serve dist/ locally
npm run check      # typecheck + test + build
```

## Editing content and translations

### Interface strings

`src/i18n/locales/en.ts` is the source of truth for the dictionary shape. `pt-BR.ts` must provide every key; if a key is missing or extra, `npm run typecheck` fails and `npm test` reports the path.

### Professional content

Every user-facing text in `src/content/*.ts` is a `Localized` object:

```ts
{ en: 'Legal Data Quality', 'pt-BR': 'Qualidade de Dados Jurídicos' }
```

Names of organizations, technologies, and URLs are plain strings. Keep content aligned with verifiable sources (CV, repositories); do not add metrics, titles, or results that are not documented. Employer-related text stays generic: role, employer and period only where already public, activities described as transferable skills, no internal team or system names, metrics, volumes or process details.

### Adding a project

Append an entry to `src/content/projects.ts`:

```ts
{
  id: 'my-project',
  name: 'My Project',
  description: { en: '…', 'pt-BR': '…' },
  technologies: ['TypeScript'],
  status: 'prototype',          // 'planning' | 'experimental' | 'prototype' | 'preMvp' | 'mvp' | 'firstRelease' | 'released' | 'professional'
  pillars: ['aiEvaluation'],     // 'legalData' | 'aiEvaluation' | 'securityGrc', in that order; may be empty
  connection: { en: '…', 'pt-BR': '…' },    // optional "Connection with my work", shown highlighted
  contribution: { en: '…', 'pt-BR': '…' },  // optional
  repositoryUrl: 'https://github.com/…',     // optional only for professional work (status 'professional') and closed-source projects
  demoUrl: 'https://…',         // optional; a running prototype, only if documented in the project's README
  siteUrl: 'https://…',         // optional; the project's own website, already online
  closedSource: true,           // optional; proprietary project, shown with a "Closed source" note and no repository link
  icon: 'projects/my-project.png', // local image copied to public/projects/; add iconTone: 'dark' for light marks
  screenshot: { src: 'projects/screens/my-project.webp', alt: { en: '…', 'pt-BR': '…' } }, // optional; 1280×800 WebP of the opening screen
  wide: true,                    // optional; for long entries: the card takes the whole row, with a second column for the modules or the screenshot (one or the other)
  modules: [],                   // optional architecture displayed within the parent card
}
```

The first entry is an anonymized case study (`caseStudy`: method, what was automated, transferable skills) with status `professional` and no repository; it follows the same confidentiality rule as `experience.ts`. Project icons live in `public/projects/` so the portfolio does not depend on expiring external image URLs. A `modules` array renders component responsibilities and statuses inside the parent project card, keeping one system as one portfolio project. Modules with a planned status are collapsed in a `<details>` ("Planned modules", `projects.plannedModulesToggle`).

Order matters for the grid: a `wide` card (and the case study) takes a whole row, and the others are shown in pairs, so keep an even number of regular cards between two wide ones. The skills grid in the Curriculum is laid out for exactly seven groups (three pillars, then four supporting groups); see `.skills-grid` in `src/styles/layout.css` before adding or removing one.

To add a status value, extend `ProjectStatus` and add its label under `projects.statusValues` in both dictionaries.

### Services and availability

`src/content/services.ts` lists what clients and recruiters can hire for, one card per pillar (title, description, deliverables, optional evidence note); each card has the anchor `#service-<id>`. Only offer what the curriculum or projects on the site support. The Services panel ends with an e-mail/LinkedIn call to action. The availability badge above the name in the hero comes from `profile.availability` in `src/content/profile.ts`; set it to `null` to hide it.

### Adding a publication

Append to `publications` in `src/content/research.ts` (title, venue, year, optional `url` and `identifier` such as a DOI). The Publications block appears in the Research section once the list has at least one entry; while it is empty the block is hidden.

### Photograph in the hero

`src/assets/profile.webp` (800×800) and `profile-small.webp` (400×400) are a square head-and-shoulders crop of the owner's photo (sent as a cutout on 2026-12-24 and placed on a neutral gray background), without metadata. `Hero.tsx` serves them with `srcset`, and CSS cuts them in a circle with a white rim (`.hero__photo`): beside the identity text from 860px, a smaller circle above it on narrower screens. The alt text is `hero.photoAlt` in the dictionaries (glasses, white shirt, red tie, gray background). Under the pitch, `profile.credentials` renders one line of credentials, and `profile.proofs` feeds the proof strip right below the hero. To change the photo, replace both files with square crops.

### Search and link previews

`index.html` carries the canonical URL, Open Graph and Twitter tags with `public/og-image.jpg` (1200×630, a capture of the hero: name, roles and the photo), a schema.org `Person` block (JSON-LD) with the profile links, and a `<noscript>` summary. `public/robots.txt` points to `public/sitemap.xml`. Update the sitemap's `lastmod` and regenerate the preview image when the photo or the headline changes.

### CV downloads

1. Place PDFs approved for public release under `public/cv/`.
2. In `src/config/site.ts`, set the path per language, e.g. `en: 'cv/Gabriel_Resende_CV_EN.pdf'`.

The published PDFs (`public/cv/Gabriel_Resende_CV_PT.pdf`, `…_EN.pdf`) are generated from `scripts/cv/build.py` (content for both languages) and `scripts/cv/pdf.cjs` (headless Chromium, A4): `python3 scripts/cv/build.py scripts/cv && (cd scripts/cv && node pdf.cjs)`, then copy the PDFs into `public/cv/`. Keep the CV generic about former employers' internal systems and teams.

A "Download CV" action appears in the hero, next to the other actions, for each language that has a file. Review every document before adding it: the repository and the site are public.

### Adding a language

1. Add the BCP 47 tag to `SUPPORTED_LOCALES` and `LOCALE_LABELS` in `src/i18n/locales.ts`.
2. Create `src/i18n/locales/<tag>.ts` typed as `Dictionary` and register it in `src/i18n/index.ts`.
3. Run `npm run typecheck`: it lists every `Localized` content field that still lacks the new language.
4. Add a `CV_FILES` entry (may be `null`).

## Layout

Page order (all widths): hero → proof strip → curriculum → projects → services → research → context. The header navigation follows `NAV_IDS` in `src/config/site.ts` (curriculum, projects, services, research, context). Recruiters reach the experience and the projects first; the Context section, condensed, closes the page.

Header: one floating glass capsule on the right with the section links (small uppercase) and the language switch; there is no brand block. Below 768px it becomes a menu behind a toggle button (`aria-expanded`, `aria-controls`); a link, Escape (focus returns to the toggle) or a press outside the header closes it.

Hero: one large glass frame, after the reference design, that starts behind the sticky header so the header's capsules sit inside its top edge. On wide screens (≥860px) the identity text (name, roles, summary, actions, profile links, location) is on the left and the photo on the right, and the frame fills the first screen. Below 860px: a smaller circle above the text. The DOM follows the reading order in both cases.

```
┌──────────────────────────┬───────────────────────┐
│ Hero frame: identity     │ Photo (circle)        │
├──────────────────────────┴───────────────────────┤
│ Proof strip (four short items)                   │
├──────────────────────────────────────────────────┤
│ Curriculum: experience (role | text from 1024px), │
│ education, certifications, skills                │
├──────────────────────────────────────────────────┤
│ Projects: case study (full width), then cards    │
│ in two columns from ~1000px                      │
├──────────────────────────────────────────────────┤
│ Services: three cards, one per pillar (≥900px)   │
├──────────────────────────────────────────────────┤
│ Research: groups | interests, identifiers        │
├──────────────────────────────────────────────────┤
│ Context: strip with four numbers + "See more"    │
└──────────────────────────────────────────────────┘
```

Grids are defined in `src/styles/layout.css` and `src/styles/context.css`. Anchors land below the sticky header through `scroll-padding-top`, using the header height that `Header.tsx` measures into `--header-offset`; the hero frame uses the same value to start behind the header.

## Context section (`src/components/impact`)

At the end of the page, the Context section bridges the problem and the profile. It shows a strip with the four numbers (`value` plus `valueNote`) and a `<details>` "See more" that holds the statue and the full blocks. The four blocks come from `src/content/impact/context.ts` (`ContextBlock`: pillar, figure, what the figure counts, problem, "where I come in", in-page proof links, optional note, sources) and follow the pattern figure → problem → where I come in → proof on this site. Blocks are ordered by pillar, and `tests/impact.test.ts` checks that order, the localized fields, https sources and the headline figures; `tests/i18n.test.ts` checks that every proof link points at an anchor that exists (`#exp-<id>`, `#service-<id>`, `#project-<id>`).

The comment at the top of `context.ts` records, for each figure, the date it was checked, what was read and where, what did not open, and what was discarded. In short (2026-12-13): CNJ *Justiça em Números 2026* figures were checked in two secondary sources because cnj.jus.br refused automated reading; the IBPT count was read on ibpt.org.br; each of the four court fines was read on its own page; Resolution CNJ 615/2025 was confirmed through a TJDFT analysis; "157 AI projects in 43 courts" and "13 attacks in 18 months" were discarded because their sources could not be read.

- **Statue.** `JusticeStatue.tsx` is a geometric SVG illustration of Ceschiatti's *A Justiça* in front of the STF, in the section header: its silhouette and shade planes are traced from a cut-out photograph with `scripts/trace-statue.py` (numpy + Pillow; the photograph is not in the repository), and the blindfold and sword are drawn on top.
- **International comparison, 2024.** A collapsible detail of the first block (`JusticeComparison.tsx`, data in `justice.ts`): new cases per 100 inhabitants and per judge, Brazil vs. EU, from *Justiça em Números 2025* (base year 2024) with CEPEJ data. Rates are **per 100 inhabitants** (the ConJur report prints "per 100 thousand", which the arithmetic rules out: 39.4 M new cases over ~212 M inhabitants ≈ 18.5 per 100). The 2026 coverage gives no matching EU figures, so the comparison stays on 2024 and says so. Bars grow when the opened chart enters the viewport (complete from the start with `prefers-reduced-motion`); the real values are always in the DOM.
- **Brazil outline.** The security block shows Brazil's outline (`brazilOutline.ts`, Natural Earth 1:50m, simplified) as a small static glass slab (`BrazilOutline.tsx`). It is decorative and hidden from assistive technology; it carries no data and no simulated events. The former animated map of synthetic events was removed on 2026-12-13.
- **Brasscom.** The headline figure of the security block and its secondary note come from the executive summary of Brasscom's *Relatório de Cibersegurança 2025: Panorama e Insights* (July 2025), verified through search excerpts on 2026-10-27.

### Regenerating the Brazil outline

```bash
mkdir /tmp/geo && cd /tmp/geo && npm i world-atlas@2 topojson-client@3 && cd -
NODE_PATH=/tmp/geo/node_modules node scripts/build-brazil-outline.mjs > src/content/impact/brazilOutline.ts
```

The packages are used only by the script and are not project dependencies. Data: Natural Earth 1:50m countries (public domain) via `world-atlas`.

### Brand mark and icons

- `public/favicon.png` is the black mark centered on a transparent square (256 px); `apple-touch-icon.png` keeps the white mark on a dark tile, because iOS fills transparent icons with black.
- Profile links are icon pills in the hero's identity card (`src/components/Icons.tsx`). GitHub and ORCID paths come from simple-icons (CC0, inline SVG); the Lattes button uses the supplied mark (`src/assets/lattes-mask.png`) as a CSS mask so it takes the current color; the LinkedIn, e-mail, pause and play glyphs are simplified in-house drawings. Swap any of them by editing its small component.
- The theme is light-first (frosted glass over a grainy gray photograph, black text, red #DF0202 accent, silver #B4BAC5, the photo in the hero frame). A dark token set is kept under `:root[data-theme="dark"]` in `src/styles/tokens.css` for a future toggle; it is not active.

## Language behavior

- The language is chosen by `pickLocale` (`src/i18n/locales.ts`): the saved preference (`localStorage`, `portfolio.locale`) first, then the browser language (`en*` → English, `pt*` → Português-BR), otherwise the fallback, Português-BR. The static HTML (`index.html`, meta tags, `<noscript>`) stays in English. No geolocation is used.
- Switching updates `<html lang>`, the document title, the meta description, and Open Graph tags without reloading. The reading position is preserved.
- The switch is a button group with `aria-pressed` and accessible names, operable by keyboard.

## Publishing on GitHub Pages (free)

The workflow in `.github/workflows/deploy.yml` builds and deploys on every push to `main` (and on manual dispatch).

One-time setup, done manually in the repository settings:

1. **Settings → General:** repository name `resende-g.github.io`; default branch `main`.
2. **Settings → Pages → Build and deployment → Source:** select **GitHub Actions**.
3. Push to `main`. The "Deploy to GitHub Pages" workflow runs and publishes `dist/`.

### Base path

The repository is published as a *user site*: it must be named exactly `resende-g.github.io` (the GitHub account followed by `.github.io`), and GitHub then serves it at:

```
https://resende-g.github.io/
```

The workflow detects that name and builds with the base path `/`. If the repository ever carries another name, GitHub serves it as a *project site* at `https://resende-g.github.io/<repo>/` and the workflow switches to `VITE_BASE_PATH=/<repo>/` automatically. For a custom domain, add a `CNAME` file under `public/`.

To reproduce the production build locally:

```bash
npm run build && npm run preview
```

## Design notes (provisional)

- Visual direction: frosted glass over a grainy gray photograph (`src/assets/background.webp`, on a fixed layer), after the "Clarity Engine" reference design: one large glass frame for the hero with the header's capsules inside its top edge, then glass panels and modules. The grain outside the glass and its smooth blur inside are what make the surfaces read as glass; a bright rim, a top highlight and a corner sheen mark their edges. The photo sits inside the frame and never behind text; `backdrop-filter` with a near-opaque fallback when unsupported.
- Every block of text sits on glass: the photograph runs from dark gray to near white and is never read on directly. Glass opacities in `tokens.css` are set against the darkest blurred pixel of the photograph that each surface can pass over.
- `prefers-reduced-motion` disables transitions, smooth scrolling and the map animation.
- Colors are defined as tokens in `src/styles/tokens.css`.
- Fonts: Archivo Black (headings), Space Mono (labels), Poppins (text), self-hosted via `@fontsource`; the system font stack is the fallback in `--font-sans`, `--font-display` and `--font-mono`.

## Verification performed

- `npm run check` (typecheck, 22 unit tests, production build) passes.
- Text contrast measured per pixel on rendered frames (text made transparent, same WebGL frame) at 320, 390 and 1440px, top to bottom, and with reduced motion: no line below 4.5:1 (3:1 for large text). Re-measured after the glass redesign at 1440×900 with the hero at the top and with the Cybersecurity module over the darkest corner of the background: lowest line 4.86:1 (hero lowest 6.2:1); the worst case for every surface is also computed from the darkest blurred pixel of the background (comments in `tokens.css`).
- Header after the glass redesign: capsules align (40 px wide screens, 44 px narrow); the menu opens and closes by its toggle, a link, Escape (focus back on the toggle) and a press outside the header, and anchors land below the header; no horizontal overflow at 320, 390, 768, 1024 and 1440px in both languages.
- Headless Chromium checks (desktop 1440px and 1280px, iPhone-sized 390px, in both languages): no horizontal overflow; single `h1`; every `<img>` has `alt`; no reference to a profile photo; `rel="noopener noreferrer"` on every new-tab link; the five profile links point to the expected URLs.
- 2026-12-13, after the repositioning (Context after the hero, pillars, case study, services by pillar): headless Chrome at 1440×900 and 390×844 in both languages: no horizontal overflow, single `h1`, every `<img>` has `alt`, every in-page anchor resolves. Contrast was not re-measured; new text uses the existing tokens (`--text`, `--text-muted`, `--text-subtle`, `--accent`) on the same glass surfaces.

## Known limitations and pending tasks

- **Context figures from CNJ were checked in secondary sources** (Projuris, Judit, TJDFT), because cnj.jus.br and atos.cnj.jus.br refused automated reading (HTTP 403). Open the *Justiça em Números 2026* report and Resolution 615/2025 once in a browser and confirm the values in `src/content/impact/context.ts`; the CNJ AI mapping (Nov 2025) could then bring back a figure on AI projects in the courts. The Brasscom figures still rest on search excerpts.
- **Dark theme:** not active; tokens are kept for a future toggle.
- **CV downloads:** no PDF is included. The bilingual CV used as the content source was not added because publication was not explicitly authorized; add approved files under `public/cv/` and reference them in `src/config/site.ts`.
- **External links:** GitHub repository links were verified. LinkedIn, ORCID, Lattes, and the CARB demo URL are taken from the CV and the project READMEs; they could not be opened from the build environment and should be checked once in a browser.
- **Open Graph in Portuguese:** OG tags are updated client-side when the language changes, but crawlers read the static English tags in `index.html`. Per-language share previews would require separate pre-rendered pages.
- **Publications:** the list is empty by design until there are published works to cite; the block stays hidden until then.
- **Favicon on dark browser themes:** the black mark on a transparent background has little contrast on dark tab strips.
- **Statue illustration:** a simplified geometric SVG; a modelled or photographed version would need a licensed source.
- **Pages setup:** the GitHub Pages source must be set to "GitHub Actions" manually before the first deployment works.
- **Palette, iconography, animations:** provisional; to be refined in later iterations.
