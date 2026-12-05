// ============================================================
// HairlineRule: 1px of ink at ~8% opacity. Not a grey box.
//
// Three weights, all from the hairline tokens:
//   faint   ~5%  inside dense tables
//   default ~8%  between blocks
//   strong  ~14% between sections
//
// Decorative by default and therefore aria-hidden: a divider
// that is announced as "separator" on every section adds noise
// for screen-reader users without adding information. Pass
// `semantic` for the rare case where the rule is the only thing
// marking a real topic change.
// ============================================================
interface HairlineRuleProps {
  weight?: "faint" | "default" | "strong";
  className?: string;
  semantic?: boolean;
}

const COLOR = {
  faint: "var(--hairline-faint)",
  default: "var(--hairline)",
  strong: "var(--hairline-strong)",
} as const;

export default function HairlineRule({
  weight = "default",
  className = "",
  semantic = false,
}: HairlineRuleProps) {
  if (semantic) {
    return (
      <hr
        className={className}
        style={{ border: 0, borderTop: `1px solid ${COLOR[weight]}`, margin: 0 }}
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className={className}
      style={{ height: 1, backgroundColor: COLOR[weight] }}
    />
  );
}
