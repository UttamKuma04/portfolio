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
      <h2 className="mb-7 font-mono text-4xl font-normal text-secondary dark:text-white sm:text-5xl">
        <span className="sketch-underline">{title}</span>
      </h2>
      {subtitle && (
        <p className="mx-auto max-w-2xl font-mono text-secondary-light dark:text-white/85">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
