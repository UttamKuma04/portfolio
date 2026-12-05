// ============================================================
// MonoToken: a tech name, file path or identifier.
//
// This is what replaced the pill badges. The difference is not
// cosmetic: a pill is a decorative container that happens to
// hold a word, whereas this is a typographic token. 12px mono,
// 4px radius, hairline edge. That reads as a literal value
// quoted inside prose. Mono is reserved for exactly this kind of
// content (code, paths, tech names, metric values, labels).
//
// Renders as <code> when it names something a machine would
// recognise, which is the honest element for a tech name.
// ============================================================
import type { ReactNode } from "react";

interface MonoTokenProps {
  children: ReactNode;
  /** `code` for tech/paths/identifiers, `span` for plain labels. */
  as?: "code" | "span";
  className?: string;
}

export default function MonoToken({
  children,
  as: Tag = "code",
  className = "",
}: MonoTokenProps) {
  return <Tag className={`mono-token ${className}`}>{children}</Tag>;
}
