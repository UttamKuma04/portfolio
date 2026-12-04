// ============================================================
// TypeScript types for the portfolio
// ============================================================

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  type: string;
  iconKey: string;
  responsibilities: string[];
}

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  features: string[];
  github: string;
  liveDemo: string;
  category: string;
  iconKey: string;
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  iconKey: string;
}

export interface Achievement {
  title: string;
  description: string;
  iconKey: string;
  category: string;
}

export interface Stat {
  label: string;
  value: string;
}

export type Theme = "light" | "dark";
