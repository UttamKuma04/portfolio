// ============================================================
// Resume — the document, mounted on the page like a plate.
//
// The feature-detect for inline PDF preview is unchanged: a HEAD
// request confirms the file is really a PDF before an <object> is
// mounted, so a 404 or an HTML error page does not render as a
// broken grey box.
// ============================================================
import { useEffect, useState } from "react";
import { FiDownload, FiExternalLink } from "react-icons/fi";
import { personalInfo } from "../../data/resumeData";
import SectionHeader from "../ui/SectionHeader";
import Button from "../ui/Button";
import { Halftone, InkReveal, InkShape, SpotIllustration } from "../ink";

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

  const fallback = (
    <div className="px-6 py-16 text-center">
      <SpotIllustration name="page" className="mx-auto h-20 w-20" />
      <p className="mt-5 font-display text-xl font-semibold text-strong">
        Inline preview is not available here.
      </p>
      <p className="caption mx-auto mt-2">Use Open or Download above.</p>
    </div>
  );

  return (
    <section id="resume" className="section plate-group">
      <Halftone
        ink={3}
        pitch="coarse"
        className="hidden sm:block left-[-13%] top-[10%] h-64 w-64 rounded-blob"
      />

      <div className="above-plate">
        <SectionHeader
          kicker="chapter seven"
          title="Resume"
          subtitle="The full document, one page."
          spot="page"
        />

        <InkReveal layer={0} className="mx-auto max-w-5xl">
          <InkShape seed="resume-sheet" ink={2} edgeInk={1} pitch="fine" className="p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <SpotIllustration name="page" className="h-10 w-10" />
                <span className="font-display text-lg font-semibold text-strong">
                  uttam-kumar-resume.pdf
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="sm"
                  seed="open-resume"
                >
                  <FiExternalLink className="h-3.5 w-3.5" />
                  Open
                </Button>
                <Button
                  href={personalInfo.resumeUrl}
                  download
                  variant="ink"
                  size="sm"
                  seed="download-resume"
                >
                  <FiDownload className="h-3.5 w-3.5" />
                  Download
                </Button>
              </div>
            </div>

            <div className="rule-dots mt-6" aria-hidden="true" />

            <div className="mt-6">
              {canPreviewPdf ? (
                <>
                  <object
                    data={personalInfo.resumeUrl}
                    type="application/pdf"
                    width="100%"
                    height="760"
                    className="hidden rounded-cut-b bg-stock md:block"
                    aria-label="Resume PDF preview"
                  />
                  <div className="md:hidden">{fallback}</div>
                </>
              ) : (
                fallback
              )}
            </div>
          </InkShape>
        </InkReveal>
      </div>
    </section>
  );
}
