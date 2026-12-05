// ============================================================
// Certifications — a sheet of stamps.
//
// Each credential is a hand-cut shape with the seal illustration
// and the year set as a small painted numeral. The grid cycles
// through the three drums so a row is never one colour.
// ============================================================
import { certifications } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import { Halftone, InkReveal, InkShape, SpotIllustration } from "../ink";

export default function Certifications() {
  return (
    <section id="certifications" className="section plate-group">
      <Halftone
        ink={2}
        pitch="coarse"
        className="hidden sm:block left-[-14%] bottom-[8%] h-72 w-72 rounded-blob-c"
      />

      <div className="above-plate">
        <SectionHeader
          kicker="chapter five"
          title="Credentials"
          subtitle="Verified coursework across Python, Django, cloud and containers."
          spot="stamp"
        />

        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, i) => (
            <li key={cert.title} className="h-full">
              <InkReveal layer={i % 3} className="h-full">
                <InkShape
                  seed={cert.title}
                  ink={((i % 3) + 1) as 1 | 2 | 3}
                  edgeInk={(((i + 1) % 3) + 1) as 1 | 2 | 3}
                  pitch="fine"
                  interactive
                  uneven
                  className="flex h-full flex-col p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <SpotIllustration name="stamp" className="h-12 w-12" />
                    <span
                      className="font-display text-2xl font-extrabold leading-none text-op13"
                      aria-hidden="true"
                    >
                      {cert.year}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg leading-snug">{cert.title}</h3>
                  <p className="mt-2 text-sm text-soft">{cert.issuer}</p>
                  {/* The year is decorative above; it still has to be
                      readable by a screen reader, so it is announced
                      here once, out of sight. */}
                  <span className="sr-only">Issued {cert.year}</span>
                </InkShape>
              </InkReveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
