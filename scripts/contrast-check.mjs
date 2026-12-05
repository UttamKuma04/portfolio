// ============================================================
// contrast-check.mjs: the accessibility proof.
//
//   npm run contrast
//
// Reads src/styles/theme.css, resolves the token graph (aliases
// like --text: var(--grey-9) are followed), and checks every
// text/surface pairing the design actually uses against WCAG AA.
// Exits non-zero on a regression.
//
// Run this after changing the accent, the grey ramp, or any
// --text-* / --surface-* assignment. It is cheap insurance: the
// pairings that break when you lighten an accent are rarely the
// ones you were looking at.
//
// WHAT THRESHOLD APPLIES WHERE
//   4.5:1  body copy, labels, links, any text under 18.66px bold
//          / 24px regular. Which is everything on this site,
//          because the largest text (44px) is still only used for
//          the page title and we hold it to the stricter bar.
//   3:1    status dots and the focus ring: meaningful non-text
//          graphics and UI component boundaries (WCAG 1.4.11).
//   none   hairlines. They are decorative separators, explicitly
//          exempt, and deliberately sit around 1.5:1. A "fixed"
//          3:1 hairline would be a grey box, which is the thing
//          this design is avoiding.
// ============================================================
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const css = readFileSync(resolve(here, "../src/styles/theme.css"), "utf8");

// ── token resolution ────────────────────────────────────────
/** Parse `--name: value;` pairs out of one selector block. */
function block(selector) {
  const start = css.indexOf(selector + " {");
  if (start === -1) throw new Error(`no ${selector} block in theme.css`);
  const open = css.indexOf("{", start);
  let depth = 0;
  let i = open;
  for (; i < css.length; i += 1) {
    if (css[i] === "{") depth += 1;
    else if (css[i] === "}") {
      depth -= 1;
      if (depth === 0) break;
    }
  }
  const body = css.slice(open + 1, i);
  const out = {};
  for (const m of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    out[m[1]] = m[2].trim();
  }
  return out;
}

const root = block(":root");
const darkOverrides = block(".dark");
// Dark mode is an override layer over :root, exactly as the cascade
// applies it. So unspecified tokens must fall through.
const dark = { ...root, ...darkOverrides };

/** Follow var() aliases down to a literal hex. */
function hexOf(vars, name, seen = new Set()) {
  let v = vars[name];
  if (v === undefined) throw new Error(`undefined token ${name}`);
  let guard = 0;
  while (v && v.startsWith("var(")) {
    const next = v.slice(4, v.indexOf(")")).trim();
    if (seen.has(next) || guard++ > 20) throw new Error(`token cycle at ${name}`);
    seen.add(next);
    v = vars[next];
  }
  const m = v && v.match(/#([0-9a-fA-F]{6})/);
  if (!m) throw new Error(`token ${name} is not a hex colour: ${v}`);
  return "#" + m[1];
}

// ── colour maths ────────────────────────────────────────────
const parse = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toLinear = (v) => {
  v /= 255;
  return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
};
const luminance = (c) =>
  0.2126 * toLinear(c[0]) + 0.7152 * toLinear(c[1]) + 0.0722 * toLinear(c[2]);
const contrast = (a, b) => {
  const [hi, lo] = [luminance(parse(a)), luminance(parse(b))].sort(
    (x, y) => y - x
  );
  return (hi + 0.05) / (lo + 0.05);
};

let failures = 0;

function check(vars, label, fgToken, bgToken, need) {
  const fg = hexOf(vars, fgToken);
  const bg = hexOf(vars, bgToken);
  const ratio = contrast(fg, bg);
  const pass = ratio >= need;
  if (!pass) failures += 1;
  console.log(
    `  ${pass ? "PASS" : "FAIL"} ${ratio.toFixed(2).padStart(6)}:1 (${need})  ` +
      `${label.padEnd(42)} ${fg} on ${bg}`
  );
}

// Every surface a given text colour can land on. The design keeps
// text on --surface, --surface-raised and --surface-inset only.
const SURFACES = ["--surface", "--surface-raised", "--surface-inset"];

for (const [name, vars] of [
  ["LIGHT", root],
  ["DARK", dark],
]) {
  console.log(`\n${"=".repeat(78)}\n${name}\n${"=".repeat(78)}`);

  console.log("\nText on every surface it can sit on (4.5:1):");
  for (const text of [
    "--text",
    "--text-strong",
    "--text-secondary",
    "--text-muted",
  ]) {
    for (const surface of SURFACES) {
      check(vars, `${text} on ${surface}`, text, surface, 4.5);
    }
  }

  console.log("\nAccent, links, active nav, metric values (4.5:1):");
  check(vars, "--accent on --surface", "--accent", "--surface", 4.5);
  check(vars, "--accent on --surface-raised", "--accent", "--surface-raised", 4.5);
  check(vars, "--accent on --surface-inset", "--accent", "--surface-inset", 4.5);
  check(vars, "--accent on --accent-quiet (active nav)", "--accent", "--accent-quiet", 4.5);
  check(vars, "--accent-strong on --surface", "--accent-strong", "--surface", 4.5);

  console.log("\nPrimary button, surface colour on the accent fill (4.5:1):");
  // .btn-primary sets color to --grey-0 in light, --grey-10 in dark.
  check(
    vars,
    "button label on --accent",
    name === "LIGHT" ? "--grey-0" : "--grey-10",
    "--accent",
    4.5
  );
  check(
    vars,
    "button label on --accent-strong (hover)",
    name === "LIGHT" ? "--grey-0" : "--grey-10",
    "--accent-strong",
    4.5
  );

  console.log("\nNon-text UI, status dots and the focus ring (3:1):");
  for (const status of ["--status-ok", "--status-warn", "--status-down"]) {
    check(vars, `${status} on --surface`, status, "--surface", 3);
  }
  check(vars, "focus ring (--accent) on --surface", "--accent", "--surface", 3);

  // Informational: hairlines are exempt decorative separators.
  const hairRatio = contrast(
    hexOf(vars, "--grey-5"),
    hexOf(vars, "--surface")
  );
  console.log(
    `\n  note ${hairRatio.toFixed(2).padStart(6)}:1       ` +
      `--grey-5 on --surface, the doc-list dash. Decorative, exempt`
  );
}

console.log(`\n${"-".repeat(78)}`);
if (failures) {
  console.log(
    `${failures} pairing(s) below threshold. Do not ship this palette.`
  );
  process.exit(1);
}
console.log("All text and UI pairings clear WCAG AA in both themes.");
