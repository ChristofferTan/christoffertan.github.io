import { Download, ExternalLink } from "lucide-react";
import { profile } from "@/content/index.js";
import { og } from "@/components/site/seo";

export const metadata = {
  title: "Résumé",
  description: "Christoffer Tan’s résumé (PDF): MIT Sloan Master of Business Analytics candidate; U of T Computer Science and Data Science; Gordian, research, RBC and Bang Jamin.",
  alternates: { canonical: "/resume/" },
  openGraph: og({ title: "Résumé · Christoffer Tan", url: "/resume/" }),
};

/*
 * The résumé is my own PDF (public/Christoffer_Tan_Resume.pdf), shown as-is.
 * Phones often can't show a PDF inside a page, so there it's just the buttons.
 */
export default function ResumePage() {
  const pdf = profile.resumePdf;
  return (
    <main id="main" tabIndex={-1} className="graph flex-1 outline-none">
      <div className="mx-auto w-full max-w-[900px] px-5 pb-16 pt-8 sm:pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="kicker text-ink-muted">One page · PDF</p>
            <h1 className="mt-2 font-display text-[40px] leading-none text-ink sm:text-[52px]">Résumé</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={pdf} download className="btn-primary">
              <Download className="h-4 w-4" aria-hidden="true" /> Download PDF
            </a>
            <a href={pdf} target="_blank" rel="noopener" className="btn-quiet">
              <ExternalLink className="h-4 w-4" aria-hidden="true" /> Open in new tab
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="mt-8 hidden overflow-hidden rounded-[10px] border-[1.5px] border-ink bg-white shadow-[4px_4px_0_#16181D] md:block">
          <object data={`${pdf}#view=FitH&navpanes=0`} type="application/pdf" aria-label="Christoffer Tan’s résumé (PDF)" className="block h-[1100px] w-full">
            <p className="p-6 text-[16px] text-ink-soft">
              Your browser can’t show the PDF here.{" "}
              <a href={pdf} className="link">
                Open the résumé
              </a>{" "}
              instead.
            </p>
          </object>
        </div>

        <p className="mt-6 text-[15px] text-ink-soft md:hidden">Tap “Open in new tab” to read it, or download it to keep a copy.</p>
      </div>
    </main>
  );
}
