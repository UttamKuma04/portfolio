// ============================================================
// The ink primitives. Everything visual on this site is built
// from these five plus InkReveal; nothing below the primitives
// layer should ever name a colour of its own.
//
//   GrainOverlay      the paper's tooth, once per page
//   Halftone          dot screens — tints that are dots, not alpha
//   Misregister       text printed a hair out of register
//   InkShape          hand-cut gouache shapes (containers + plates)
//   SpotIllustration  naive flat spot art, 2-3 inks
//   InkReveal         scroll reveal, one ink layer per pass
//
// See INK-SYSTEM.md for the token each one reads from.
// ============================================================
export { default as GrainOverlay } from "./GrainOverlay";
export { default as Halftone, HalftoneDefs } from "./Halftone";
// Screen vocabulary lives in lib/ so the component modules export
// only components, which is what keeps fast refresh working.
export { htId, htVar, GEOMETRY } from "../../lib/halftone";
export { htClass, regClass, CHIP_CLASS } from "../../lib/inkClass";
export type { Ink, Pitch } from "../../lib/halftone";
export { default as Misregister } from "./Misregister";
export { default as InkShape } from "./InkShape";
export { default as SpotIllustration } from "./SpotIllustration";
export type { SpotName } from "./SpotIllustration";
export { default as InkReveal } from "./InkReveal";
