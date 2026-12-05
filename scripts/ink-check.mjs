// ============================================================
// ink-check.mjs — the press proof.
//
// Reads the three inks and the stock out of src/styles/ink.css,
// recomputes every derived value from first principles, and checks
// every text/ground pair the design actually uses against WCAG AA.
//
//   node scripts/ink-check.mjs
//
// Run this after changing --ink-1 / --ink-2 / --ink-3 / --stock.
// It prints the hexes to paste back into the "as printed" and
// "overprint" blocks, and it exits non-zero if any pairing the
// site relies on has dropped below AA — which is easy to do,
// because the overprints move when the inks move.
// ============================================================
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const CSS = resolve(here, "../src/styles/ink.css");

// ── colour maths ────────────────────────────────────────────
const parse = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c) =>
  "#" +
  c
    .map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0"))
    .join("");

/** Subtractive: ink on absorbent stock. This is `multiply`. */
const multiply = (a, b) => a.map((v, i) => (v * b[i]) / 255);
/** Additive: light ink on black stock. This is `screen`. */
const screen = (a, b) => a.map((v, i) => 255 - ((255 - v) * (255 - b[i])) / 255);
/** Ink laid down at less than full drum coverage. */
const coverage = (ink, stock, a) => ink.map((v, i) => v * a + stock[i] * (1 - a));

const toLinear = (v) => {
  v /= 255;
  return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
};
const luminance = (c) =>
  0.2126 * toLinear(c[0]) + 0.7152 * toLinear(c[1]) + 0.0722 * toLinear(c[2]);
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// ── read the press out of the token file ────────────────────
const css = readFileSync(CSS, "utf8");

/** Pull a custom property's value from a given selector block. */
function token(selector, name) {
  const block = css.slice(css.indexOf(selector));
  const m = block.match(new RegExp(`${name}:\\s*(#[0-9a-fA-F]{6})`));
  if (!m) throw new Error(`could not read ${name} from ${selector} in ink.css`);
  return parse(m[1]);
}

const light = {
  label: "LIGHT — cream newsprint",
  stock: token(":root", "--stock"),
  inks: [token(":root", "--ink-1"), token(":root", "--ink-2"), token(":root", "--ink-3")],
  // On cream the ink subtracts; full drum coverage.
  print: (ink, stock) => multiply(ink, stock),
  mix: multiply,
  mixName: "multiply",
};

const dark = {
  label: "DARK — black newsprint",
  stock: token(".dark", "--stock"),
  inks: [token(".dark", "--ink-1"), token(".dark", "--ink-2"), token(".dark", "--ink-3")],
  // On black stock the ink adds, knocked back to 85% coverage.
  print: (ink, stock) => coverage(ink, stock, 0.85),
  mix: screen,
  mixName: "screen",
};

let failures = 0;

function check(label, fg, bg, need) {
  const ratio = contrast(fg, bg);
  const pass = ratio >= need;
  if (!pass) failures += 1;
  console.log(
    `  ${pass ? "PASS" : "FAIL"}  ${ratio.toFixed(2).padStart(6)}:1  (needs ${need})  ${label}`
  );
}

for (const theme of [light, dark]) {
  const { stock, inks, print, mix, mixName } = theme;
  const [i1, i2, i3] = inks;
  const p = inks.map((i) => print(i, stock));

  // Overprints. On cream these multiply down through the stock; on
  // black they screen up from it.
  const op = (a, b) =>
    mixName === "multiply" ? multiply(multiply(a, b), stock) : mix(print(a, stock), print(b, stock));
  const op12 = op(i1, i2);
  const op23 = op(i2, i3);
  const op13 = op(i1, i3);
  const op123 =
    mixName === "multiply"
      ? multiply(multiply(multiply(i1, i2), i3), stock)
      : screen(screen(p[0], p[1]), p[2]);

  console.log(`\n${"═".repeat(62)}\n${theme.label}  (crossing inks ${mixName})\n${"═".repeat(62)}`);
  console.log("\nPaste these into ink.css:");
  console.log(`  --ink-1-p: ${hex(p[0])};  /* ${contrast(p[0], stock).toFixed(2)}:1 on stock */`);
  console.log(`  --ink-2-p: ${hex(p[1])};  /* ${contrast(p[1], stock).toFixed(2)}:1 on stock */`);
  console.log(`  --ink-3-p: ${hex(p[2])};  /* ${contrast(p[2], stock).toFixed(2)}:1 on stock */`);
  console.log(`  --op-12:   ${hex(op12)};  /* ${contrast(op12, stock).toFixed(2)}:1 */`);
  console.log(`  --op-23:   ${hex(op23)};  /* ${contrast(op23, stock).toFixed(2)}:1 */`);
  console.log(`  --op-13:   ${hex(op13)};  /* ${contrast(op13, stock).toFixed(2)}:1 */`);
  console.log(`  --op-123:  ${hex(op123)};  /* ${contrast(op123, stock).toFixed(2)}:1 */`);

  // The type colour the theme actually uses for body copy. On cream
  // that is the darkest overprint; on black, the lightest.
  const type = op123;
  // Chip and button labels knock out to the stock colour on black,
  // and are set in the darkest overprint on cream.
  const onInk = mixName === "multiply" ? op123 : stock;

  console.log("\nPairings the design relies on:");
  check("body copy on bare stock", type, stock, 4.5);
  check("secondary / labels: ink-2 on stock", p[1], stock, 4.5);
  check("links: op-12 on stock", mixName === "multiply" ? op12 : op13, stock, 4.5);
  check("chip-1 label on flat pink", onInk, p[0], 4.5);
  check("chip-2 label on flat blue", mixName === "multiply" ? stock : stock, p[1], 4.5);
  check("chip-3 label on flat yellow", onInk, p[2], 4.5);
  check("title plate: type on flat pink", onInk, p[0], 4.5);
  check("title plate: type on flat yellow", onInk, p[2], 4.5);
  check("selection run on yellow", onInk, p[2], 4.5);
  // Meaningful graphics (3:1). Every one of these is set in op-13,
  // because bare pink is 2.98:1 on cream and misses by a hair.
  check("numeral / scroll bar / spine node / active nav (op-13)", op13, stock, 3);

  // Informational, not a gate: ink-1 as a bare plate is decorative
  // (aria-hidden blobs and washes), which WCAG 1.4.11 exempts. It is
  // listed so nobody promotes it to an indicator by accident.
  console.log(
    `  note  ${contrast(p[0], stock).toFixed(2).padStart(6)}:1  ` +
      `ink-1 plate on stock — DECORATIVE ONLY, never an indicator`
  );

  console.log("\nWhy text never sits on a halftone screen:");
  for (const [n, dot] of [["ink-1", p[0]], ["ink-2", p[1]], ["ink-3", p[2]]]) {
    const r = contrast(type, dot);
    console.log(
      `  ${r >= 4.5 ? "    " : "  ->"}  ${r.toFixed(2).padStart(6)}:1  body copy over a single ${n} dot${
        r >= 4.5 ? "" : "   <-- would FAIL"
      }`
    );
  }
}

console.log(`\n${"─".repeat(62)}`);
if (failures) {
  console.log(`${failures} required pairing(s) below AA. The palette is not safe to ship.`);
  process.exit(1);
}
console.log("All required pairings clear WCAG AA in both themes.");
