// ============================================================
// SectionHeader — centred, large, monospace, normal weight.
// ============================================================
import Reveal from "./Reveal";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeader({ title, subtitle }: SectionHeaderProps) {
  return (
    <Reveal className="mb-12 text-center">
      <h2 className="mb-7 font-hand text-5xl font-normal text-secondary dark:text-white sm:text-6xl">
        <span className="sketch-underline">{title}</span>
      </h2>
      {subtitle && (
        <p className="mx-auto max-w-2xl font-mono text-sm text-secondary-light dark:text-white/85 sm:text-base">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
