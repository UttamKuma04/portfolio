// ============================================================
// Button — ink border + hard offset shadow. On hover it drops 2px
// and the shadow halves; on press it drops the full 4px and the
// shadow collapses, so the control reads as physically pushed.
// ============================================================
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "outline" | "solid";
  size?: "sm" | "md";
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
  download?: boolean;
  target?: string;
  rel?: string;
  disabled?: boolean;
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
  ...rest
}: ButtonProps) {
  const classes = [
    "btn-outline",
    variant === "solid" ? "btn-solid" : "",
    size === "sm" ? "btn-sm" : "",
    "font-mono",
    className,
  ]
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
