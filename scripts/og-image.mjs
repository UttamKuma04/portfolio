// ============================================================
// og-image.mjs: renders public/og-image.png.
//
//   npm run og
//
// Social scrapers do not run JavaScript and will not read the SPA, so
// the share card has to be a real raster file sitting in public/. This
// renders one with headless Chromium at exactly 1200x630, the size
// Facebook, LinkedIn and X all crop from.
//
// The card is built from the same ink tokens as the site (cream stock,
// three spot inks, halftone screens, grain) so the preview and the page
// look like the same object. Re-run it after changing the inks or the
// headline.
//
// Legibility at thumbnail size is the constraint that shapes it: a
// LinkedIn card renders about 200px wide, so the name is set very
// large and there are only three lines of text.
// ============================================================
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(here, "../public/og-image.png");

// Printed-on-cream values, copied from src/styles/ink.css.
const STOCK = "#f4eee1";
const INK1 = "#f44d69"; // fluorescent pink
const INK2 = "#285994"; // medium blue
const INK3 = "#f4b429"; // yellow
const OP123 = "#28160c"; // all three overprinted: the text colour

const dots = (hex, tile, r) =>
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${tile}' height='${tile}'%3E%3Ccircle cx='${tile / 4}' cy='${tile / 4}' r='${r}' fill='%23${hex.slice(1)}'/%3E%3Ccircle cx='${(tile * 3) / 4}' cy='${(tile * 3) / 4}' r='${r}' fill='%23${hex.slice(1)}'/%3E%3C/svg%3E")`;

const html = `<!doctype html>
<html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body {
    width:1200px; height:630px; overflow:hidden; position:relative;
    background:${STOCK}; font-family:Nunito, system-ui, sans-serif;
    color:${OP123}; isolation:isolate;
  }
  /* Decorative plates. They cross on purpose: the overlap is where
     multiply turns pink over blue into plum, same as the site. */
  .plate { position:absolute; mix-blend-mode:multiply; }
  .pink {
    width:460px; height:460px; right:-70px; top:-90px; background:${INK1};
    border-radius:62% 38% 55% 45% / 45% 58% 42% 55%; transform:rotate(-4deg);
  }
  .blue {
    width:380px; height:380px; right:40px; top:230px;
    background-color:${STOCK}; background-image:${dots(INK2, 10, 2.1)};
    border-radius:38% 62% 44% 56% / 56% 42% 58% 44%; transform:rotate(3deg);
  }
  .yellow {
    width:300px; height:300px; left:-120px; bottom:-130px;
    background-color:${STOCK}; background-image:${dots(INK3, 10, 2.1)};
    border-radius:55% 45% 63% 37% / 40% 60% 40% 60%;
  }
  /* Riso grain, same plate as the site. */
  .grain {
    position:absolute; inset:0; z-index:5; pointer-events:none;
    opacity:.16; mix-blend-mode:multiply;
    background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.32' numOctaves='2' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23g)'/%3E%3C/svg%3E");
  }
  .body { position:relative; z-index:2; padding:76px 80px; height:100%;
          display:flex; flex-direction:column; justify-content:center; max-width:760px; }
  .kicker { font-size:19px; font-weight:700; letter-spacing:.18em;
            text-transform:uppercase; color:${INK2}; }
  h1 { font-family:"Baloo 2", system-ui, sans-serif; font-weight:800;
       font-size:104px; line-height:.98; letter-spacing:-.02em; margin:18px 0 0; }
  .role { display:inline-block; margin-top:22px; padding:6px 20px 9px;
          font-family:"Baloo 2", system-ui, sans-serif; font-weight:700;
          font-size:40px; line-height:1.1; background:${INK3};
          border-radius:10px 22px 12px 18px / 16px 10px 20px 12px;
          transform:rotate(-1deg); mix-blend-mode:multiply; }
  .line { margin-top:30px; font-size:25px; line-height:1.45; max-width:620px; font-weight:600; }
  .foot { margin-top:34px; display:flex; align-items:center; gap:14px;
          font-size:21px; font-weight:700; color:${INK2}; }
  .dot { width:11px; height:11px; border-radius:99px; background:${INK1}; }
</style></head>
<body>
  <div class="plate pink"></div>
  <div class="plate blue"></div>
  <div class="plate yellow"></div>
  <div class="body">
    <div class="kicker">Backend Engineer &middot; New Delhi</div>
    <h1>Uttam&nbsp;Kumar</h1>
    <div><span class="role">Python &amp; Django</span></div>
    <div class="line">APIs, ETL pipelines and AI integrations. Cut trade
      execution latency 15% and raised throughput 30%.</div>
    <div class="foot"><span class="dot"></span>uttamkumar.online</div>
  </div>
  <div class="grain"></div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 1,
});
await page.setContent(html, { waitUntil: "networkidle" });
// Wait for the webfonts, or the card renders in the fallback face.
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
await page.screenshot({ path: OUT, type: "png" });
await browser.close();
console.log(`wrote ${OUT} (1200x630)`);
