// ============================================================
// SectionLabel: 12px mono, uppercase, +0.08em, muted grey.
//
// The recurring signal that this page is documentation. It sits
// above a section heading as an eyebrow, or above a sub-block as
// a column header.
//
// Rendered as a <p> by default rather than a heading: it is a
// label, not a level in the document outline, and putting it in
// the heading hierarchy would mean every section announced two
// titles. Pass `as="span"` for inline use.
// ============================================================
import type { ReactNode } from "react";

interface SectionLabelProps {
  children: ReactNode;
  as?: "p" | "span" | "div" | "dt" | "figcaption";
  className?: string;
  id?: string;
}

export default function SectionLabel({
  children,
  as: Tag = "p",
  className = "",
  id,
}: SectionLabelProps) {
  return (
    <Tag id={id} className={`section-label ${className}`}>
      {children}
    </Tag>
  );
}
