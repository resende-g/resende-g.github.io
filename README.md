# Gabriel Almeida Resende — Portfolio

Bilingual (English / Português-BR) professional portfolio: digital CV, technical projects, and academic presentation at the intersection of law, information security, AI evaluation, data quality, and research. Follows the owner's design standard (github.com/resende-g/design): black and white with red #DF0202, Archivo Black / Space Mono / Poppins; a flat dark layout after a "portfolio on a design canvas" reference, with the owner's cut-out photo on a red square.

Static site, hosted for free on GitHub Pages, designed for incremental evolution.

## Stack

| Concern | Choice | Why |
| --- | --- | --- |
| Build | [Vite](https://vite.dev) 8 | Static output, fast dev server, trivial base-path configuration for GitHub Pages. |
| UI | React 19 + TypeScript 5.9 | Typed dictionaries and content: the compiler reports any missing translation or field. |
| Styling | Plain CSS with custom properties | No CSS framework. |
| Tests | Vitest | Checks translation parity, non-empty strings, and link hygiene. |
| Deploy | GitHub Actions → GitHub Pages | Free static hosting; no backend, database, tracking, or external runtime services. |

No analytics, telemetry, fonts, or scripts are loaded from third parties. Fonts are self-hosted subsets of Archivo Black, Space Mono and Poppins (`src/assets/fonts`, SIL OFL 1.1).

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
│   ├── assets/                    # Bundled: brand mark (white/black), Lattes mask, profile.webp / profile-small.webp (owner's cut-out photo), fonts/ (self-hosted woff2, SIL OFL)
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
│   │   ├── services.ts            # Services offered to clients and recruiters (Services panel)
│   │   └── impact/                # Data modules: justice.ts, cyber.ts (figures + sources), brazilOutline.ts (generated)
│   ├── hooks/                     # useReducedMotion, useInView, useMediaQuery
│   ├── components/                # Header, Hero, Cursors, SectionMeta, RichText, Panel, Logo, impact/*, sections/*
│   └── styles/                    # tokens.css, base.css, glass.css, layout.css, impact.css, theme.css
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
  status: 'prototype',          // 'experimental' | 'prototype' | 'mvp' | 'firstRelease'
  contribution: { en: '…', 'pt-BR': '…' },  // optional
  repositoryUrl: 'https://github.com/…',
  demoUrl: 'https://…',         // optional; only if documented in the project's README
  icon: 'projects/my-project.png', // local image copied to public/projects/
  modules: [],                   // optional architecture displayed within the parent card
}
```

Project icons live in `public/projects/` so the portfolio does not depend on expiring external image URLs. A `modules` array renders component responsibilities and statuses inside the parent project card, keeping one system as one portfolio project.

To add a status value, extend `ProjectStatus` and add its label under `projects.statusValues` in both dictionaries.

### Services and availability

`src/content/services.ts` lists what clients and recruiters can hire for (title, description, deliverables, optional evidence note). Only offer what the curriculum or projects on the site support. The Services panel ends with an e-mail/LinkedIn call to action. The availability badge above the name in the hero comes from `profile.availability` in `src/content/profile.ts`; set it to `null` to hide it.

### Adding a publication

Append to `publications` in `src/content/research.ts` (title, venue, year, optional `url` and `identifier` such as a DOI). The Publications block appears in the Research section once the list has at least one entry; while it is empty the block is hidden.

### Photograph in the hero

`src/assets/profile.webp` (800×840) and `profile-small.webp` (400×420) are the owner's photo with the background removed (transparent WebP, no metadata). The background was cleaned of the light fringe left by the cut-out (matte shrunk by about 2 px, edge colors taken from inside the figure). `Hero.tsx` serves them with `srcset` inside a square filled with the paper-textured red of the design standard (`src/assets/textura-vermelha.webp`, from the design repo); the photo never passes the square's edges; the alt text is `hero.photoAlt` in the dictionaries. To change the photo, replace both files with a cut-out of the same proportions (flat bottom edge).

### Cover and canvas details

After the reference the owner chose (a flat dark portfolio shown as if on a design canvas):

- `Hero.tsx`: the outlined word "Portfolio" behind everything, greeting and the name on a red block, availability, roles, summary with **bold** highlights (`RichText.tsx` reads `**…**` in content strings), actions, a stats row (`profile.stats`, all factual), profile links; the photo in the middle; on the right the first three services as numbered cards with a tag (`services[].tag`) and the stack chips (`profile.stack`). Three columns from 1100px, stacked below in reading order.
- `SectionMeta.tsx`: the decorative "// 02.00 SEC_SERVICES … INDEX [02 / 06]" line on every section (`aria-hidden`).
- `Cursors.tsx`: the page is assembled by a crowd of labelled cursors ("Recruiter", "Client", "Designer"… in `cursors.names`, red, white or silver). As each block scrolls into view, a cursor drags it into place inside a selection box showing its size in pixels, then lets go and leaves. Blocks are hidden only once the script runs, so without JavaScript, when printing or with `prefers-reduced-motion` the page is simply there. Decorative layer (`aria-hidden`, no pointer events), Web Animations API and `IntersectionObserver`.

### Search and link previews

`index.html` carries the canonical URL, Open Graph and Twitter tags with `public/og-image.jpg` (1200×630, the dark cover: outlined "Portfolio", the name on red, the cut-out photo on a red square), a schema.org `Person` block (JSON-LD) with the profile links, and a `<noscript>` summary. `public/robots.txt` points to `public/sitemap.xml`. Update the sitemap's `lastmod` and regenerate the preview image when the photo or the headline changes.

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

Page order (all widths): hero → services → curriculum → projects → research → impact section (data modules). The header navigation follows the same order (`NAV_IDS` in `src/config/site.ts`).

Header: two floating glass capsules, the brand on the left and the section links (small uppercase) with the language switch on the right. Below 768px the right capsule becomes a menu behind a toggle button (`aria-expanded`, `aria-controls`); a link, Escape (focus returns to the toggle) or a press outside the header closes it.

Hero: see "Cover and canvas details" above.

```
┌──────────────────────────┬───────────────────────┐
│ Hero: identity │ photo │ service cards          │
├──────────────────────────┴───────────────────────┤
│ Curriculum: experience (role | text from 1024px), │
│ education, certifications, skills                │
├──────────────────────────────────────────────────┤
│ Projects (cards in two columns from ~1000px)     │
├──────────────────────────────────────────────────┤
│ Research: groups | interests, identifiers        │
├────────────────────────┬─────────────────────────┤
│ Justice (BR vs. EU)    │ Cybersecurity in Brazil │
└────────────────────────┴─────────────────────────┘
```

Grids are defined in `src/styles/layout.css` and `src/styles/impact.css`. Anchors land below the sticky header through `scroll-padding-top`, using the header height that `Header.tsx` measures into `--header-offset`; the hero frame uses the same value to start behind the header.

## Impact modules (`src/components/impact`)

Two short modules close the page, after Research. They give context for the CV; they are not a dashboard. Their figures live in `src/content/impact/*.ts`, each with unit, period, scope and source, and are covered by `tests/impact.test.ts`. The comments at the top of those files record how each number was verified and what could not be verified.

### Justice: Brazil and the European Union (`justice.ts`)

- Reference year **2024**, from CNJ's *Justiça em Números 2025* and its international comparison built on CEPEJ data; starting point was the ConJur report of 25 Sep 2025. Rates are **per 100 inhabitants** (the report prints "per 100 thousand", which the arithmetic rules out: 39.4 M new cases over ~212 M inhabitants ≈ 18.5 per 100).
- Two indicators are charted: new cases per 100 inhabitants and new cases per judge. The statue (`JusticeStatue.tsx`) is a geometric SVG illustration of Ceschiatti's *A Justiça* in front of the STF: its silhouette and shade planes are traced from a cut-out photograph with `scripts/trace-statue.py` (numpy + Pillow; the photograph is not in the repository), and the blindfold and sword are drawn on top.
- Bars grow when the chart enters the viewport (complete from the start with `prefers-reduced-motion`). The values are always the real figures in the DOM, so screen readers and reader modes never read a placeholder.
- A newer edition exists (*Justiça em Números 2026*, base year 2025). The module keeps 2024 on purpose; migrate figures and sources together.

### Cybersecurity in Brazil (`cyber.ts`, `BrazilMap.tsx`)

- **The map is a simulation.** `BrazilMap.tsx` draws Brazil's outline (`brazilOutline.ts`, Natural Earth 1:50m, simplified) as a glass slab on a 2D canvas and animates synthetic silver streaks "falling" onto random points inside it, generated by a seeded PRNG in `brazilMap.ts`. Nothing is fetched; no telemetry, no real-time data. The note under the map says so in the interface; keep it. Do not present it as monitoring.
- The animation is always running by default while the map is on screen and the tab is visible. A small icon-only control (28px, named "Pause animation"/"Resume animation") keeps it pausable, as WCAG 2.2.2 requires for automatic motion longer than five seconds; frames are capped at ~30/s and the pixel ratio at 2. With `prefers-reduced-motion`, or when a 2D context is unavailable, a static SVG version with a few fixed streaks is rendered with a one-line explanation.
- **Figures** come from the executive summary of Brasscom's *Relatório de Cibersegurança 2025: Panorama e Insights* (July 2025): attack attempts against Brazil in 2023, average data-breach cost in Brazil in 2024 (US dollars), projected investment 2025–2028 and the most common attack. Each tile states its period; the report compiles third-party data, and its underlying sources could not be read from the build environment.

### Regenerating the Brazil outline

```bash
mkdir /tmp/geo && cd /tmp/geo && npm i world-atlas@2 topojson-client@3 && cd -
NODE_PATH=/tmp/geo/node_modules node scripts/build-brazil-outline.mjs > src/content/impact/brazilOutline.ts
```

The packages are used only by the script and are not project dependencies. Data: Natural Earth 1:50m countries (public domain) via `world-atlas`.

### Brand mark and icons

- `src/assets/logo-white.png` / `logo-black.png` are the brand mark with transparent background. `public/favicon.png` is the black mark centered on a transparent square (256 px); `apple-touch-icon.png` keeps the white mark on a dark tile, because iOS fills transparent icons with black. The black mark appears in the header.
- Profile links are icon pills in the hero's identity card (`src/components/Icons.tsx`). GitHub and ORCID paths come from simple-icons (CC0, inline SVG); the Lattes button uses the supplied mark (`src/assets/lattes-mask.png`) as a CSS mask so it takes the current color; the LinkedIn, e-mail, pause and play glyphs are simplified in-house drawings. Swap any of them by editing its small component.
- The theme follows the design standard: black page, white reading panels, black cover in the hero, red #DF0202 accent. A dark token set is kept under `:root[data-theme="dark"]` in `src/styles/tokens.css` for a future toggle; it is not active.

## Language behavior

- English is always the initial render. A previously chosen language is restored right after mount from `localStorage` (`portfolio.locale`). No geolocation is used.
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

- Visual direction: the owner's design standard (github.com/resende-g/design), flat and dark. Black page with a faint drafting grid; panels are black blocks with a thin white rule and square corners; white text, #B4BAC5 for secondary text, red #DF0202 for fills, markers, big numbers and the main chart series (never for small text on black: 4.2:1), #7A7E86 for comparison. Links are white with a red underline. Titles in Archivo Black upper case, labels in Space Mono, text in Poppins, all self-hosted. No shadows; ornaments limited to the mesh, four-point stars, dashed lines and the red rule.
- `prefers-reduced-motion` disables transitions, smooth scrolling, the cursor assembly, the availability pulse and the map animation.
- Colors are defined as tokens in `src/styles/tokens.css`.
- System font stack (SF Pro on Apple devices, Segoe UI / Inter / Roboto elsewhere).

## Verification performed

- `npm run check` (typecheck, 22 unit tests, production build) passes.
- Text contrast measured per pixel on rendered frames (text made transparent, same WebGL frame) at 320, 390 and 1440px, top to bottom, and with reduced motion: no line below 4.5:1 (3:1 for large text). Re-measured after the glass redesign at 1440×900 with the hero at the top and with the Cybersecurity module over the darkest corner of the background: lowest line 4.86:1 (hero lowest 6.2:1); the worst case for every surface is also computed from the darkest blurred pixel of the background (comments in `tokens.css`).
- Header after the glass redesign: capsules align (40 px wide screens, 44 px narrow); the menu opens and closes by its toggle, a link, Escape (focus back on the toggle) and a press outside the header, and anchors land below the header; no horizontal overflow at 320, 390, 768, 1024 and 1440px in both languages.
- Headless Chromium checks (desktop 1440px and 1280px, iPhone-sized 390px, in both languages): no horizontal overflow; single `h1`; every `<img>` has `alt`; `rel="noopener noreferrer"` on every new-tab link; the five profile links point to the expected URLs; the Brazil map canvas has an accessible name and the simulation notice is present; the pause button works by keyboard and announces its state; the map loop issues no frames while it is off screen; with `prefers-reduced-motion` and when the 2D context is unavailable the static SVG map is rendered with its explanation.

## Known limitations and pending tasks

- **Impact figures were verified through search-engine excerpts** of the primary pages (CNJ, Brasscom) and the ConJur report, because those hosts were not reachable from the build environment; the reference year of the European (CEPEJ) figures inside the CNJ comparison is not stated in the module, and the third-party studies behind Brasscom's summary could not be read. Open the CNJ executive summary and the Brasscom report once and confirm the values in `src/content/impact/*.ts`.
- **The Brazil map has no data source by design.** Connecting it to a real feed would require a public, licensed, documented API (Kaspersky's map does not offer one) and a static-site-compatible way to fetch it; keep the simulation labelling until then.
- **CV downloads:** no PDF is included. The bilingual CV used as the content source was not added because publication was not explicitly authorized; add approved files under `public/cv/` and reference them in `src/config/site.ts`.
- **External links:** GitHub repository links were verified. LinkedIn, ORCID, Lattes, and the CARB demo URL are taken from the CV and the project READMEs; they could not be opened from the build environment and should be checked once in a browser.
- **Open Graph in Portuguese:** OG tags are updated client-side when the language changes, but crawlers read the static English tags in `index.html`. Per-language share previews would require separate pre-rendered pages.
- **Publications:** the list is empty by design until there are published works to cite; the block stays hidden until then.
- **Favicon on dark browser themes:** the black mark on a transparent background has little contrast on dark tab strips.
- **Statue illustration:** a simplified geometric SVG; a modelled or photographed version would need a licensed source.
- **Pages setup:** the GitHub Pages source must be set to "GitHub Actions" manually before the first deployment works.
- **Palette, iconography, animations:** provisional; to be refined in later iterations.
