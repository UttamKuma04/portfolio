// ============================================================
// navSections.ts: the document outline.
//
// Separate from SidebarNav.tsx so that component module exports
// only components (which is what keeps fast refresh working).
//
// Order must match the DOM order of the sections in App.tsx:
// react-scroll's spy resolves the active item by comparing
// scroll position against each target in turn, so a list that
// disagrees with the DOM highlights the wrong row.
// ============================================================
export interface NavSection {
  id: string;
  label: string;
}

export const NAV_SECTIONS: NavSection[] = [
  { id: "overview", label: "Overview" },
  { id: "about", label: "About" },
  { id: "skills", label: "Tech stack" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Credentials" },
  { id: "achievements", label: "Highlights" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

/** Clears the mobile sticky top bar when jumping to a section. */
export const SCROLL_OFFSET = -72;
