# Uttam Kumar — Portfolio

A backend-engineer portfolio built with **React + Vite + TypeScript + Tailwind CSS**,
designed as a picture book printed on a Risograph: three spot inks on cream
newsprint, flat gouache shapes, halftone shading, and registration that is
deliberately a pixel or two off.

The design system is documented in **[INK-SYSTEM.md](./INK-SYSTEM.md)** — read that
before changing any colour.

## Design

- **Three spot inks + stock, and nothing else.** Fluorescent pink, medium blue,
  yellow, on cream newsprint. Every other colour is a measured product of those
  inks overprinting (`mix-blend-mode: multiply`).
- **No gradients anywhere.** All fills are flat. Lighter values are halftone dot
  screens of a full-strength ink, never the ink at reduced alpha.
- **Dark mode is a different stock, not an inversion.** Black newsprint, the same
  three inks pushed brighter and knocked back to 85% drum coverage. Crossing inks
  switch from `multiply` to `screen`, because light ink on a black ground adds.
- **Hand-cut shapes.** Irregular border radii and seeded organic SVG paths; nothing
  sits on a perfect grid, and nothing is a rounded-rect card.
- **Printed motion.** Hover re-registers plates by a pixel; scroll reveals one ink
  layer per 80ms drum pass. No parallax, no easing theatre. Fully disabled under
  `prefers-reduced-motion`.
- **WCAG AA in both themes**, verified by a script rather than by eye — see below.

## Sections

Hero · About · Tech Stack · Experience · Projects · Credentials · Highlights ·
Resume · Contact

## Tech stack

| Category | Tech |
|---|---|
| Framework | React 19 + Vite 8 |
| Language | TypeScript |
| Styling | Tailwind CSS v3 + vanilla CSS/SVG |
| Display font | Baloo 2 |
| Body font | Nunito |
| Icons | React Icons |
| Scrolling | React Scroll |
| Contact backend | AWS Lambda (Function URL) → SES |

Scroll reveals and ink texture are vanilla CSS/SVG — no animation library is
involved in the design system. `framer-motion` remains only for the mobile nav
and back-to-top transitions.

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
| `npm run ink` | **The press proof.** Recomputes the whole palette from the three inks and the stock, prints the hexes to paste back into `src/styles/ink.css`, and exits non-zero if any text/ground pairing has dropped below WCAG AA. Run after changing any ink. |

## Changing the colours

Edit `--ink-1` / `--ink-2` / `--ink-3` / `--stock` in `src/styles/ink.css`, then:

```bash
npm run ink
```

Those four values are the only ones you pick; everything else is derived. The
script tells you what the new printed and overprint values are and whether the
result is still accessible. See [INK-SYSTEM.md](./INK-SYSTEM.md) for what each
token controls.

## Content

All copy lives in `src/data/resumeData.ts` — personal info, skills, experience,
projects, certifications, achievements, stats. The resume PDF goes in `public/`.

## Project structure

```
src/
├── components/
│   ├── ink/           # the design-system primitives (InkShape, Halftone,
│   │                  #   Misregister, GrainOverlay, SpotIllustration, InkReveal)
│   ├── layout/        # Navbar, Footer
│   ├── sections/      # the nine page sections
│   └── ui/            # Button, Badge, SectionHeader, ...
├── lib/               # press.ts (seeded irregularity), halftone.ts, inkClass.ts
├── styles/ink.css     # THE INK SYSTEM — the only file that names a colour
├── context/           # ThemeContext
├── data/              # resumeData.ts
├── hooks/
└── index.css          # printed-layer mechanics (no colours)
infra/
└── contact-lambda/    # the SES-backed contact endpoint
scripts/
└── ink-check.mjs      # npm run ink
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
