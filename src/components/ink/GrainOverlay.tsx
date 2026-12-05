// ============================================================
// GrainOverlay — the paper's tooth.
//
// One fixed, coarse feTurbulence plate over the entire page. Fixed
// rather than scrolling so it reads as the stock's own surface and
// not as a texture glued to the content. The noise is deliberately
// COARSER and blotchier than a fine paper grain (baseFrequency 0.32,
// 2 octaves): riso ink sits unevenly on absorbent newsprint, and a
// fine even grain reads as a screen-door artefact instead.
//
// Never interactive, never announced, and one node for the whole
// page — the alternative (grain per section) multiplies the
// composite cost for no visual gain.
// ============================================================
export default function GrainOverlay() {
  return <div className="grain-overlay" aria-hidden="true" />;
}
