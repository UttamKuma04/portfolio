// ============================================================
// Button: hairline edge, no fill, no shadow, no lift.
//
// One filled variant (`primary`) for the single primary action
// per view, which is the only place a button carries the accent.
// Hover is a 120ms colour change and nothing else moves.
// ============================================================
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "default" | "primary";
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
  download?: boolean;
  target?: string;
  rel?: string;
  disabled?: boolean;
  "aria-pressed"?: boolean;
  "aria-label"?: string;
}

export default function Button({
  children,
  variant = "default",
  href,
  type = "button",
  onClick,
  className = "",
  download,
  target,
  rel,
  disabled,
  ...rest
}: ButtonProps) {
  const classes = ["btn", variant === "primary" ? "btn-primary" : "", className]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        download={download}
        target={target}
        rel={rel}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...rest}
    >
      {children}
    </button>
  );
}
