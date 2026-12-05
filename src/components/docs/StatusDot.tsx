// ============================================================
// StatusDot: 6px semantic dot. The only coloured thing on the
// site that is not the accent.
//
// Two rules it follows:
//
//  1. NEVER COLOUR ALONE. Each dot carries a visually-hidden
//     text state, so the information survives for anyone who
//     cannot resolve the hue (WCAG 1.4.1). The adjacent label is
//     the real signal; the dot is the fast scan.
//  2. IT STATES ONLY WHAT IS KNOWN. These report whether a
//     project HAS a live deployment, which is a fact about the
//     data. They do not claim current uptime. Nothing here
//     polls anything, and a green dot that implied "up right
//     now" would be exactly the kind of invented instrument
//     reading the brief rules out.
// ============================================================

export type Status = "ok" | "warn" | "down";

const CLASS: Record<Status, string> = {
  ok: "status-dot-ok",
  warn: "status-dot-warn",
  down: "status-dot-down",
};

interface StatusDotProps {
  status: Status;
  /** The state in words. Required. The dot is never colour alone. */
  label: string;
  /** Show the label as visible text next to the dot. */
  showLabel?: boolean;
  className?: string;
}

export default function StatusDot({
  status,
  label,
  showLabel = false,
  className = "",
}: StatusDotProps) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className={`status-dot ${CLASS[status]}`} aria-hidden="true" />
      <span className={showLabel ? "section-label" : "sr-only"}>{label}</span>
    </span>
  );
}
