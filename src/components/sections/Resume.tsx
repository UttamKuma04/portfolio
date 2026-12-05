// ============================================================
// Resume: a hairline-bordered viewer with a mono toolbar.
//
// The feature-detect is unchanged: a HEAD request confirms the
// file really is a PDF before an <object> is mounted, so a 404
// or an HTML error page does not render as a broken grey box.
// ============================================================
import { useEffect, useState } from "react";
import { FiDownload, FiExternalLink } from "react-icons/fi";
import { personalInfo } from "../../data/resumeData";
import Button from "../ui/Button";
import { SectionLabel } from "../docs";

export default function Resume() {
  const [canPreviewPdf, setCanPreviewPdf] = useState(false);

  useEffect(() => {
    let active = true;

    fetch(personalInfo.resumeUrl, { method: "HEAD" })
      .then((response) => {
        const contentType = response.headers.get("content-type") ?? "";
        if (active) {
          setCanPreviewPdf(response.ok && contentType.includes("application/pdf"));
        }
      })
      .catch(() => {
        if (active) setCanPreviewPdf(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const unavailable = (
    <div className="px-6 py-16 text-center">
      <p className="text-14 text-ink-secondary">
        Inline preview is not available here.
      </p>
      <p className="mt-1 text-13 text-ink-muted">Use Open or Download above.</p>
    </div>
  );

  return (
    <section id="resume" className="section">
      <SectionLabel>07 / Resume</SectionLabel>
      <h2 className="mt-4 text-24">Resume</h2>

      <p className="prose mt-6 text-16">The full document, one page.</p>

      <div className="mt-12 overflow-hidden rounded-6 border">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
          {/* A file path is exactly what mono is for. */}
          <code className="font-mono text-13 text-ink-secondary">
            uttam-kumar-resume.pdf
          </code>
          <div className="flex items-center gap-2">
            <Button
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiExternalLink className="h-4 w-4" aria-hidden="true" />
              Open
            </Button>
            <Button href={personalInfo.resumeUrl} download variant="primary">
              <FiDownload className="h-4 w-4" aria-hidden="true" />
              Download
            </Button>
          </div>
        </div>

        {canPreviewPdf ? (
          <>
            <object
              data={personalInfo.resumeUrl}
              type="application/pdf"
              width="100%"
              height="760"
              className="hidden bg-surface-inset md:block"
              aria-label="Resume PDF preview"
            />
            <div className="md:hidden">{unavailable}</div>
          </>
        ) : (
          unavailable
        )}
      </div>
    </section>
  );
}
