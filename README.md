# Uttam Kumar — Portfolio

A backend-engineer portfolio built with **React + Vite + TypeScript + Tailwind
CSS**, designed as technical documentation: precise, quiet, information-dense.
One accent colour, a strict eight-step type scale, hairline rules instead of
borders, and no decoration that is not carrying information.

The design system is documented in **[THEME.md](./THEME.md)** — read that before
changing any colour or size.

## Design

- **One accent, and it is load-bearing.** A restrained blue, used for links,
  active nav state, metric values and focus rings. Nothing else gets colour.
- **A true 10-step cool grey ramp.** Surfaces are near-white `#FCFCFD` and
  near-black `#0C0D0E`, never pure. Both themes are first-class.
- **Hairlines, not boxes.** 1px of ink at 8% opacity. No elevation anywhere —
  `boxShadow` is reduced to `none` in the Tailwind config, so it is unreachable.
- **A strict type scale.** 12/13/14/16/20/24/32/44 and nothing else; Tailwind's
  default scales are *replaced*, not extended, so off-scale sizes do not
  compile. Headings tighten to −0.02em and stop at weight 600.
- **Mono is reserved.** JetBrains Mono for code, file paths, tech names, metric
  values and 12px uppercase labels. Never for body copy.
- **Near-zero motion.** 120ms hover colour changes, an active nav state that
  tracks scroll, and nothing else. No `@keyframes` in the build, no entrance
  animations, no scroll reveals, no parallax.
- **Numbers are real or absent.** See the metric rule in THEME.md.
- **WCAG AA in both themes**, verified by a script rather than by eye.

## Sections

Overview · About · Tech stack · Experience · Projects · Credentials ·
Highlights · Resume · Contact

A sticky left sidebar carries the section list on desktop (a docs table of
contents, with the active item tracking scroll position) and collapses to a
sticky top bar on mobile.

## Tech stack

| Category | Tech |
|---|---|
| Framework | React 19 + Vite 8 |
| Language | TypeScript |
| Styling | Tailwind CSS v3 + CSS custom properties |
| Body font | Inter (self-hosted, latin subset) |
| Mono font | JetBrains Mono (self-hosted, latin subset) |
| Icons | React Icons |
| Scroll spy | React Scroll |
| Contact backend | AWS Lambda (Function URL) → SES |

No animation library: `framer-motion` and `roughjs` were removed, since the
design permits no animation beyond a 120ms hover transition. Runtime
dependencies are four packages.

Both fonts are self-hosted from `src/styles/fonts/` — five latin-subset woff2
files, 120KB total, `font-display: swap`, same-origin. There is no Google Fonts
request, so no third-party connection has to be set up before text can paint.

## Getting started

```bash
npm install
npm run dev          # http://localhost:5173
```

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Typecheck (`tsc -b`) then production build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint |
| `npm run contrast` | **The accessibility proof.** Resolves the token graph in `src/styles/theme.css`, checks every text/surface pairing the design uses against WCAG AA, and exits non-zero on a regression. Run after changing any colour. |

## Changing the accent

Set `--accent`, `--accent-strong` and `--accent-quiet` in both the `:root` and
`.dark` blocks of `src/styles/theme.css`, then:

```bash
npm run contrast
```

Nothing else needs to change — links, active nav state, metric values and focus
rings all read from those three tokens. See [THEME.md](./THEME.md) for what
every token group controls.

## Content

All copy lives in `src/data/resumeData.ts` — personal info, skills, experience,
projects, certifications, achievements, stats. The resume PDF goes in `public/`.

## Project structure

```
src/
├── components/
│   ├── docs/          # the design-system primitives (SectionLabel,
│   │                  #   HairlineRule, MonoToken, MetricTile, StatusDot,
│   │                  #   DefinitionTable, SidebarNav)
│   ├── layout/        # Footer
│   ├── sections/      # the nine page sections
│   └── ui/            # Button, ScrollProgress, BackToTop
├── styles/
│   ├── theme.css      # THE TOKEN FILE — the only file that names a value
│   ├── fonts.css      # self-hosted @font-face declarations
│   └── fonts/         # five latin-subset woff2 files
├── context/           # ThemeContext
├── data/              # resumeData.ts — all copy lives here
├── hooks/
└── index.css          # mechanics only; names no colour or size literal
infra/
└── contact-lambda/    # the SES-backed contact endpoint
scripts/
└── contrast-check.mjs # npm run contrast
```

## Deployment (AWS)

The site is a static build on **S3 behind CloudFront**, in account
`564580818691` / `ap-south-1`.

| Resource | Value |
|---|---|
| S3 bucket | `uttamkumar-portfolio-564580818691` |
| CloudFront distribution | `EFFIUOEIEKKIC` |
| URL | https://d2jm8e9ct81nzm.cloudfront.net |
| Contact Lambda | `portfolio-contact` (Function URL → SES) |

CloudFront serves `index.html` as the root object and maps 403/404 to
`/index.html` with a 200, which is what makes the single-page app's anchors work
on a direct hit. The bucket is private; access is via an Origin Access Control.

### Deploy

```bash
# credentials (SSO)
aws sso login --profile pingbeat-credits
export AWS_PROFILE=pingbeat-credits

npm run build

# everything except index.html is content-hashed or static -> cache forever
aws s3 sync dist/ s3://uttamkumar-portfolio-564580818691/ \
  --delete --exclude desktop.ini --exclude index.html \
  --cache-control "public,max-age=31536000,immutable"

# index.html must never be cached, or a deploy is invisible
aws s3 cp dist/index.html s3://uttamkumar-portfolio-564580818691/index.html \
  --cache-control "no-cache,no-store,must-revalidate" \
  --content-type "text/html"

aws cloudfront create-invalidation --distribution-id EFFIUOEIEKKIC --paths '/*'
```

`desktop.ini` is excluded because Windows Explorer drops one into `public/` and
Vite copies everything there into `dist/`.

## Contact

- Email: Uttamraj5050@gmail.com
- GitHub: [github.com/UttamKuma04](https://github.com/UttamKuma04)
- LinkedIn: [linkedin.com/in/uttam-kumar-ab5b78235](https://linkedin.com/in/uttam-kumar-ab5b78235/)
