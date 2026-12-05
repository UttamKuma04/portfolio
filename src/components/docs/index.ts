// ============================================================
// The documentation primitives. Every section is built from
// these; nothing below this layer names a colour or a size.
//
//   SectionLabel     12px mono uppercase eyebrow
//   HairlineRule     1px ink at 5/8/14%. Not a grey box
//   MonoToken        a tech name, path or identifier
//   MetricStrip      2-4 tiles; renders nothing without real data
//   MetricTile       one mono value + 12px label
//   StatusDot        6px semantic dot, never colour alone
//   DefinitionTable  a real <dl>; reflows to stacked pairs
//   SidebarNav       sticky docs TOC, active state tracks scroll
//
// See THEME.md for the tokens each one reads.
// ============================================================
export { default as SectionLabel } from "./SectionLabel";
export { default as HairlineRule } from "./HairlineRule";
export { default as MonoToken } from "./MonoToken";
export { default as MetricStrip, MetricTile } from "./MetricTile";
export type { Metric } from "./MetricTile";
export { default as StatusDot } from "./StatusDot";
export type { Status } from "./StatusDot";
export { default as DefinitionTable } from "./DefinitionTable";
export type { DefinitionRow } from "./DefinitionTable";
export { default as SidebarNav } from "./SidebarNav";
export { NAV_SECTIONS, SCROLL_OFFSET } from "./navSections";
export type { NavSection } from "./navSections";
