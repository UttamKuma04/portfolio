// ============================================================
// Badge — a hand-stamped chip.
//
// Flat ink block, hand-cut silhouette, tilted a degree or so, with
// a second plate showing along two edges where the register slips.
// Which ink a chip gets is chosen from its own label, so a row of
// chips alternates inks without anyone having to assign them, and
// the same label always stamps the same colour.
//
// The label colour per ink is fixed in CSS and measured: op-123 on
// pink is 5.05:1, stock on blue 6.16:1, op-123 on yellow 9.43:1.
// Hover therefore never changes the fill — it only re-registers
// the plates, because any halftone under a label would drop to
// 2.4:1. See the rule at index.css §2.
// ============================================================
import type { ReactNode } from "react";
import { hashSeed, tilt } from "../../lib/press";
import { CHIP_CLASS } from "../../lib/inkClass";

interface BadgeProps {
  label: string;
  size?: "sm" | "md";
  /** Force an ink instead of deriving one from the label. */
  ink?: 1 | 2 | 3;
  /** Outline treatment: stock shows through a single-ink edge. */
  variant?: "ink" | "stock";
  icon?: ReactNode;
}

export default function Badge({
  label,
  size = "md",
  ink,
  variant = "ink",
  icon,
}: BadgeProps) {
  // 1, 2 or 3 — spread across the three drums by the label itself.
  const chosen = ink ?? (((hashSeed(label) % 3) + 1) as 1 | 2 | 3);

  const classes = [
    "chip",
    variant === "stock" ? "chip-stock" : CHIP_CLASS[chosen],
    size === "sm" ? "text-[11px] px-1.5 py-[1px]" : "",
  ].join(" ");

  return (
    <span
      className={classes}
      style={{ ["--chip-tilt" as string]: `${tilt(label, 1.4)}deg` }}
    >
      <span aria-hidden="true" className="chip__fill" />
      <span className="chip__label">
        {icon}
        {label}
      </span>
    </span>
  );
}
