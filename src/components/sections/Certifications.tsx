// ============================================================
// Certifications — compact card grid.
// ============================================================
import { certifications } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import Reveal from "../ui/Reveal";
import SketchCard from "../ui/SketchCard";
import { Icon } from "../ui/IconMap";

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <SectionHeader
        title="Credentials"
        subtitle="Verified coursework across Python, Django, cloud and containers."
      />

      <div className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((cert, i) => (
          <Reveal key={cert.title} delay={i * 0.06} className="h-full">
            <SketchCard seed={cert.title} className="flex h-full flex-col p-5" hachure>
              <div className="flex items-center justify-between gap-2">
                <span className="flex h-10 w-10 items-center justify-center sketch-badge border-2 border-ink bg-page text-ink dark:text-white">
                  <Icon iconKey={cert.iconKey} className="h-4 w-4" />
                </span>
                <span className="font-mono text-xs text-ink/65 dark:text-white/65">
                  {cert.year}
                </span>
              </div>
              <h3 className="mt-4 font-mono text-sm leading-snug text-ink dark:text-white">
                {cert.title}
              </h3>
              <p className="mt-2 font-mono text-xs text-ink/70 dark:text-white/70">
                {cert.issuer}
              </p>
            </SketchCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
