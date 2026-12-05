// ============================================================
// Button — two ink plates, one slightly out of register.
//
// The element's own background is the UNDER-plate, painted in the
// overprint colour the two inks would actually make on press. The
// `__fill` span is the TOP plate, offset 2px, and the label rides
// on the top plate. Hover sends the top plate across to the other
// side of the register; press snaps the two into alignment.
//
// Why the extra spans instead of a pseudo-element: paint order.
// A z-index:-1 ::before cannot get behind its own parent's
// background once the parent is a stacking context (and the tilt
// transform makes it one), so the plate would land on top of the
// fill and change the label's ground out from under the contrast
// check. Three real nodes make the stacking order explicit.
// ============================================================
import type { ReactNode } from "react";
import { tilt } from "../../lib/press";

interface ButtonProps {
  children: ReactNode;
  /** `ink` is the one primary action per view: a solid pink plate. */
  variant?: "outline" | "solid" | "ink";
  size?: "sm" | "md";
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
  download?: boolean;
  target?: string;
  rel?: string;
  disabled?: boolean;
  /** Stable string; decides this button's tilt so no two match. */
  seed?: string;
  "aria-label"?: string;
}

export default function Button({
  children,
  variant = "outline",
  size = "md",
  href,
  type = "button",
  onClick,
  className = "",
  download,
  target,
  rel,
  disabled,
  seed,
  ...rest
}: ButtonProps) {
  const classes = [
    "press-btn",
    // "solid" is kept as an alias so older call sites still land on
    // the inked primary rather than silently falling back to outline.
    variant === "solid" || variant === "ink" ? "press-btn-ink" : "",
    size === "sm" ? "press-btn-sm" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const style = {
    ["--btn-tilt" as string]: `${tilt(seed ?? String(children))}deg`,
  };

  const inner = (
    <>
      <span aria-hidden="true" className="press-btn__fill" />
      <span className="press-btn__label">{children}</span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        style={style}
        download={download}
        target={target}
        rel={rel}
        {...rest}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      style={style}
      {...rest}
    >
      {inner}
    </button>
  );
}
