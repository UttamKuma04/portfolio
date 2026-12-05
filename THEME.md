# The theme

Technical-documentation aesthetic: precise, quiet, information-dense. One
accent colour, a strict eight-step type scale, hairline rules instead of
borders, and no decoration that is not carrying information.

Every value lives in **`src/styles/theme.css`**. Components reference tokens and
never hardcode, so changing the accent or retuning the scale is a one-file edit.

```bash
npm run contrast   # verify any change to the palette
```

`npm run contrast` resolves the token graph out of `theme.css`, checks every
text/surface pairing the design actually uses, and **exits non-zero** on a
regression. Run it after touching any colour — the pairings that break when you
lighten an accent are rarely the ones you were looking at.

---

## Changing the accent

Set `--accent`, `--accent-strong` and `--accent-quiet` in both the `:root` and
`.dark` blocks, then run `npm run contrast`. Nothing else needs to change —
links, active nav state, metric values and focus rings all read from these three.

| Token | Controls | Must clear |
|---|---|---|
| `--accent` | Links, active nav row, metric values, focus rings | 4.5:1 on all three surfaces |
| `--accent-strong` | 12–13px accent text, primary-button hover | 4.5:1 on `--surface` |
| `--accent-quiet` | The *only* accent fill — the active nav row | `--accent` must clear 4.5:1 **on** it |

The accent is deliberately the only colour in the design. If something needs
emphasis and is not a link, active state, metric, or focus ring, it gets weight
or space — not colour.

---

## What each token group controls

### 1. Neutrals — `--grey-0` … `--grey-10`

One 10-step ramp, slightly cool (hue ~215, low saturation). Surfaces are
near-white `#FCFCFD` and near-black `#0C0D0E`, never pure.

Components should use the **semantic aliases**, not `--grey-N` directly — that
is what makes dark mode a re-point of eleven values instead of a rewrite.

Two steps are not round numbers on purpose:

- `--grey-6` is `#616A77`, not `#6A7380`, so muted text clears AA on the *inset*
  surface (4.17 → 4.88), not just on the page.
- `--grey-2` is `#F0F2F5`, not `#EDEFF2`, so the accent clears AA when it lands
  on the inset surface (4.49 → 4.61).

Rounding either back reintroduces a sub-4.5 pairing. The contrast script
catches it.

### 2. Surfaces and text

| Token | Controls |
|---|---|
| `--surface` | The page |
| `--surface-raised` | Blocks needing separation; table zebra |
| `--surface-inset` | Code, mono tokens, inset panels |
| `--text` | Body copy |
| `--text-strong` | Headings |
| `--text-secondary` | Supporting copy, bullets, table cells |
| `--text-muted` | 12px labels, captions, metadata |

All four text roles are verified against all three surfaces — twelve pairings
per theme.

### 3. Status — `--status-ok` / `--status-warn` / `--status-down`

Desaturated, and used **only inside `StatusDot`**. Never an accent, never a
decoration, never the colour of text that is not reporting state. A status is
always accompanied by words (visible or `sr-only`), so it never depends on hue
alone.

### 4. Hairlines — `--hairline` / `--hairline-strong` / `--hairline-faint`

1px of ink at 8% / 14% / 5%, expressed as an alpha so one rule sits correctly on
any surface in the ramp. Dark mode raises these to 12% / 18% / 7%, because white
ink needs more alpha than black to read at the same weight.

These sit around 1.5:1 **on purpose**. They are decorative separators, which
WCAG 1.4.11 exempts; pushing them to 3:1 would make them grey boxes, which is
the thing this design is avoiding. Anything that must actually be *seen* — focus
ring, status dot, control edge — uses `--accent` or `--grey-6`.

### 5. Type — the eight-step scale

`--fs-12` `--fs-13` `--fs-14` `--fs-16` `--fs-20` `--fs-24` `--fs-32` `--fs-44`

**Tailwind's default `fontSize`, `spacing`, `borderRadius` and `boxShadow`
scales are replaced, not extended.** That is deliberate: leaving the defaults in
would make `text-3xl` and `rounded-2xl` silently available, and a strict scale
that is merely documented lasts about a week. `text-16` works; `text-lg` does
not compile.

- **Body**: Inter, 16px, 1.65 line-height, measure capped at `--measure` (68ch).
- **Mono**: JetBrains Mono, for code, file paths, tech names, metric values and
  12px uppercase labels. **Never body copy.**
- **Headings**: `--tracking-tight` (−0.02em), `--weight-semi` (600) maximum.
  There is no 700 or 800 — `font-bold` does not exist in this config.
- **Numerals**: `.tnum` turns on `tabular-nums` wherever numbers align in a
  column. Body prose keeps proportional figures.

### 6. Space — `--sp-1` … `--sp-30`

One 4px-based scale for everything. `--sp-20` (80px) and `--sp-30` (120px) are
the section gaps: 80px on mobile, 120px from 48rem up.

### 7. Geometry

`--r-2` / `--r-4` / `--r-6` — 6px is the ceiling. **There are no shadow
tokens**, and `boxShadow` is reduced to `none` in the Tailwind config, so
elevation is unreachable. Separation comes from hairlines and space.

`--content-w` (896px) is the content column; `--sidebar-w` (240px) the desktop
rail; `--topbar-h` (56px) the mobile bar.

### 8. Motion — `--t-hover`, `--ease`

120ms, linear. These exist only so hover does not strobe. There are **no
`@keyframes` in the build** and no entrance or scroll-reveal animations. The one
moving thing is the sidebar's active state tracking scroll, which reports
position rather than decorating.

`prefers-reduced-motion` disables the smooth scroll and the hover transitions.
Because react-scroll animates in JavaScript, `SidebarNav` also reads the media
query directly and sets its duration to 0 — the CSS override cannot reach it.

---

## The primitives

`src/components/docs/` — every section is built from these.

| Primitive | Notes |
|---|---|
| `SectionLabel` | 12px mono uppercase eyebrow. A `<p>`, not a heading — it is a label, not a level in the outline. |
| `HairlineRule` | 1px ink at three weights. `aria-hidden` by default; pass `semantic` for a real `<hr>`. |
| `MonoToken` | A tech name or path. Renders `<code>`. This is what replaced the pill badges. |
| `MetricTile` / `MetricStrip` | See the hard rule below. |
| `StatusDot` | 6px semantic dot. Requires a `label`; never colour alone. |
| `DefinitionTable` | A real `<dl>`. Reflows to stacked pairs below 40rem with no duplicate markup. |
| `SidebarNav` | Sticky docs TOC. Active state from react-scroll's `spy`. |

### The metric rule, enforced in code

`MetricTile` returns `null` for an absent value, and `MetricStrip` renders
nothing when no metric in its set has a real value — no empty frame, no "N/A",
no reserved gap. Each `Metric` also carries a `source` naming where the figure
came from; it is never rendered, and exists so a reviewer can confirm a number
is real without asking.

**As shipped, the only metric strips on the site are in the Experience
section**, because `resumeData.ts` contains exactly three real measurements:

| Value | Label | Source |
|---|---|---|
| `−15%` | Exec latency | `"reducing trade execution latency by 15%"` |
| `+30%` | ETL throughput | `"improving throughput by 30%"` |
| `10,000+` | Company datasets | `"datasets from 10,000+ companies"` |

**No project has a single measurable number**, so `PROJECT_METRICS` in
`Projects.tsx` is empty and no project renders a strip. To add one, put a figure
you can stand behind in that map with a `source`. There are also **no
sparklines**: a sparkline needs a time series, and there is no time-series data
here at all.

The project status dots report whether a **live URL exists** in the data
(`liveDemo !== "#"`). They are not uptime checks — nothing polls anything, and a
green dot implying "up right now" would be an invented instrument reading.

---

## Accessibility

- AA verified for all text in both themes by `npm run contrast`.
- Skip-to-content link is the first focusable element.
- 2px accent focus ring on every interactive element, offset off the glyphs.
- `h1` once (Overview), `h2` per section, `h3` per entry. No level is skipped.
- Experience and Credentials are real `<table>`s with `<caption>` and `scope`.
  Below 40rem they reflow to stacked label/value pairs via `data-label`, keeping
  one set of markup.
- Metric strips are `role="group"` with an accessible name.
