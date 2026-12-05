# The ink system

A picture book printed on a Risograph. Three spot inks, one stock, and
nothing else. Every colour on the site is one of those four things or a
**measured** product of inks overprinting.

Colour lives in exactly one file: **`src/styles/ink.css`**. Nothing else
in the codebase names a colour — `index.css` is mechanics only, and
`tailwind.config.js` is a naming layer of `var()` references over the
token file.

---

## Re-inking the site

```bash
# 1. edit --ink-1 / --ink-2 / --ink-3 / --stock in src/styles/ink.css
# 2. recompute everything derived from them:
npm run ink
```

`npm run ink` (`scripts/ink-check.mjs`) reads the four source values out
of the CSS, recomputes the printed and overprint values from first
principles, prints the hexes to paste back in, and **exits non-zero if
any pairing the design relies on has dropped below WCAG AA**. Run it
whenever you touch an ink — the overprints move when the inks move, and
two of them are load-bearing for text contrast.

Those are the only four values you choose. Everything below is derived.

---

## What each token controls

### The press — the four values you pick

| Token | Controls |
|---|---|
| `--ink-1` | Drum 1, fluorescent pink. Shapes, plates, accents, chips. **Never body copy** — see the warning below. |
| `--ink-2` | Drum 2, medium blue. The workhorse text ink: all secondary copy, labels, rules, outlines. |
| `--ink-3` | Drum 3, yellow. Shapes and halftone washes. Never text — 1.59:1 on cream. |
| `--stock` | The paper. Also the "knockout" colour: labels on a flat ink in dark mode are set in this. |

### As printed — ink × stock

`--ink-1-p`, `--ink-2-p`, `--ink-3-p`. What the eye actually gets once
the ink is on absorbent stock, which is never the raw swatch. **Use
these, not the raw inks**, anywhere a colour is applied. In dark mode
these are the same inks knocked back to 85% drum coverage.

### Overprints — the measured results of inks crossing

`--op-12` (pink×blue, plum), `--op-23` (blue×yellow, green),
`--op-13` (pink×yellow, vermilion), `--op-123` (all three, the darkest).

These are tokens *as well as* blend results, which is the trick that
makes the palette usable: type can be **set in** an overprint colour
without having to physically sit underneath two ink layers.

### Type roles — the only tokens a section should reach for

| Token | Controls | Light | Dark |
|---|---|---|---|
| `--text-strong` | Headings | 15.03:1 | 16.40:1 |
| `--text-body` | Paragraph copy | 15.03:1 | 16.40:1 |
| `--text-soft` | Secondary copy, captions | 6.18:1 | 5.78:1 |
| `--text-label` | Letterspaced caps | 6.18:1 | 5.78:1 |
| `--text-accent` | Links, emphasis | 13.47:1 | 13.50:1 |

Text is never `#000` and never a reduced-alpha grey. On cream it is the
darkest overprint; on black stock it is the lightest.

### Press behaviour

| Token | Controls |
|---|---|
| `--overprint` | **How crossing inks combine.** `multiply` on cream (subtractive — ink absorbs light). `screen` on black stock (additive — light ink adds). This is the one real difference between the themes; multiply on a black ground would turn every overlap to mud. |
| `--coverage` | Drum ink coverage. `1` on cream, `0.85` on black. Applied as the opacity of every ink plate. |
| `--ht-pitch` | Nominal halftone pitch. Reference value; the screens themselves are below. |
| `--pass` | **80ms** — the gap between drum passes, which sets the scroll-reveal stagger. |

### Halftone screens — tints that are dots, not alpha

`--ht-{1,2,3}` (6px), `--ht-{1,2,3}-fine` (4px), `--ht-{1,2,3}-coarse`
(10px). A lighter value of an ink is a **dot screen** of that ink at full
strength, because a Riso has no 50% pink — it has pink dots with paper
between them.

Used for section washes, shading, rules, spot illustrations, and
label-free hover plates.

### Texture

| Token | Controls |
|---|---|
| `--grain` | The coarse `feTurbulence` plate over the whole page. Deliberately blotchier than a fine paper grain (`baseFrequency: 0.32`, 2 octaves) — fine even noise reads as a screen-door artefact. |
| `--grain-opacity` / `--grain-blend` | Grain strength and how it sits on the stock. Multiply on cream (grain darkens), screen on black (grain reads as ink dust). |
| `--speckle` | Sparse stock-coloured speckle knocked out of a fill, so an ink block sits at ~90–95% coverage like a tired drum. Applied by `.uneven-ink`. |

### Misregistration

`--reg-a`/`--reg-a-y` … `--reg-e`/`--reg-e-y`. A **bank** of five 1–3px
offsets in different directions, not one value. Elements pick a slot by
seed (`regClass()` in `src/lib/inkClass.ts`), so drift varies across the
page. A uniform 2px everywhere reads as a CSS bug; varied offsets read
as a press.

### Edges

`--rule` (a single ink) and `--rule-soft` (that ink at ~22% coverage,
flattened for hairlines). Never a neutral grey.

---

## Two rules the palette enforces

### 1. Never put text over a halftone screen

A glyph pixel landing on a dot is judged against **the dot**, not against
the averaged tint. Measured worst cases:

| | |
|---|---|
| light: body copy over an ink-2 dot | **2.43:1** — fails |
| dark: body copy over an ink-3 dot | **1.70:1** — fails |

So screens are for washes, shading, rules, illustrations and label-free
hover plates. Anything carrying type sits on **bare stock** or on a
**flat ink** whose pairing is checked by `npm run ink`.

This is why `InkShape`'s `__ground` plate is opaque: it guarantees the
type above it is judged against the paper, which in turn lets the screen
plate be as heavy as the design wants.

### 2. Pink is a shape colour, not a text colour

`--ink-1-p` is **2.98:1** on cream. That fails AA for body copy and
misses the 3:1 non-text threshold by a hair. So pink is used for plates,
blobs, chips and washes — all decorative and `aria-hidden` — and anything
that *conveys something* (the scroll bar, the timeline node, the active
nav plate, the spread numerals) is set in `--op-13` instead, which is
still a hot pink-family ink and clears 3:1 at 3.33:1.

On a flat pink **ground**, pink is excellent: labels set in `--op-123`
measure 5.05:1, which is how the primary button and the pink chips work.

---

## The primitives

`src/components/ink/` — none of these name a colour; they all read tokens.

| Primitive | What it does |
|---|---|
| `GrainOverlay` | One fixed noise plate for the whole page. Mount once. |
| `Halftone` + `HalftoneDefs` | A positioned screened plate; the defs register the SVG `<pattern>`s inline illustrations fill from. One set of defs, re-inked by CSS variables in dark mode. |
| `Misregister` | Renders text twice — a ghost plate 1–3px off in one ink, the live text dead on register. Only the ghost moves, and it is `aria-hidden`. |
| `InkShape` | The card replacement. `mode="cut"` is a container: screen plate, opaque hand-cut stock shape, misregistered outline. `mode="blob"` is a free decorative plate meant to cross other plates. Silhouettes come from irregular `border-radius`, so there is no measurement and no layout shift. |
| `SpotIllustration` | Ten naive flat spot drawings, 2–3 inks, shapes positioned to overlap so they overprint each other. Fixed-ratio box, `aria-hidden`. |
| `InkReveal` | The scroll reveal. Staggers by **ink layer** (0/1/2, 80ms apart), not per item, so a grid assembles ink by ink. IntersectionObserver plus two CSS classes — no animation library. |

`src/lib/press.ts` holds the seeded randomness (everything irregular is
derived from a content string, so shapes repaint identically instead of
crawling). `src/lib/inkClass.ts` holds the literal class tables.

> **One trap worth knowing about.** Tailwind tree-shakes `@layer
> components` by scanning source text for class names, so a class
> assembled at runtime (`` `ht-${ink}` ``, `` `chip-${n}` ``,
> `` `reg-${slot}` ``) is invisible to it and the rule is **dropped from
> the production build** — silently, because the element still renders,
> just with no screen on it. That is what `src/lib/inkClass.ts` is for.
> If you add an ink, a pitch or a chip variant, add its literal string
> to the table there.

---

## Motion

Printed, not animated. Hover shifts which ink is on top or nudges
registration by a pixel or two; scroll reveals a layer per drum pass at
80ms; opacity moves in `steps()` rather than fading. There is no
parallax and no easing-heavy reveal anywhere.

`prefers-reduced-motion: reduce` disables all of it — every plate is
simply already down.

There are **no gradients on the site**. The only `linear-gradient` left
is the marquee's mask, and its stops are hard (each colour given the
same start and end position), so it interpolates nothing and reads as a
trim line rather than a fade.
