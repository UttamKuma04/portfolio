// ============================================================
// Reveal — kept as the name every section already imports, but it
// is now a press pass rather than an eased rise. See
// components/ink/InkReveal.tsx for what actually happens.
//
// The old `delay` prop (seconds) is still accepted and snapped to
// the nearest 80ms drum pass, so existing call sites land on the
// press grid instead of somewhere between passes.
// ============================================================
export { default } from "../ink/InkReveal";
