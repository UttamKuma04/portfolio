// ============================================================
// Resume — bordered viewer with a mono toolbar.
// ============================================================
import { useEffect, useState } from "react";
import { FiDownload, FiExternalLink, FiFileText } from "react-icons/fi";
import { personalInfo } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";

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

  return (
    <section id="resume" className="section">
      <SectionHeader title="Resume" subtitle="The full document, one page." />

      <Reveal className="mx-auto max-w-5xl">
        <div className="card-flat">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink px-4 py-3">
            <div className="flex items-center gap-2.5">
              <FiFileText className="h-4 w-4 text-ink dark:text-white" />
              <span className="font-mono text-xs text-ink dark:text-white">
                uttam-kumar-resume.pdf
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Button
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
              >
                <FiExternalLink className="h-3.5 w-3.5" />
                Open
              </Button>
              <Button
                href={personalInfo.resumeUrl}
                download
                variant="solid"
                size="sm"
              >
                <FiDownload className="h-3.5 w-3.5" />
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
                className="hidden bg-page md:block"
                aria-label="Resume PDF preview"
              />
              <div className="bg-page px-6 py-14 text-center md:hidden">
                <p className="font-mono text-sm text-ink dark:text-white">
                  Inline preview is not available on small screens.
                </p>
                <p className="mt-1 font-mono text-xs text-ink/70 dark:text-white/70">
                  Use Open or Download above.
                </p>
              </div>
            </>
          ) : (
            <div className="bg-page px-6 py-14 text-center">
              <p className="font-mono text-sm text-ink dark:text-white">
                Preview unavailable in this browser.
              </p>
              <p className="mt-1 font-mono text-xs text-ink/70 dark:text-white/70">
                Use Open or Download above.
              </p>
            </div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
