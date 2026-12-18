import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { topics } from "@/content/index.js";
import AskShell from "@/components/ask/AskShell";
import Illustration from "@/components/illustrations/Illustration";
import { og } from "@/components/site/seo";

export const metadata = {
  title: "Every answer",
  description: "Every answer Christoffer Tan has written for Ask, in one list.",
  alternates: { canonical: "/ask/" },
  openGraph: og({ title: "Every answer · Christoffer Tan", url: "/ask/" }),
};

export default function AskIndex() {
  return (
    <AskShell>
      <div className="mx-auto w-full max-w-column px-5 pb-16 pt-10">
        <h1 className="font-display text-[40px] leading-tight text-ink">Every answer</h1>
        <p className="mt-2 text-[17px] text-ink-soft">
          Everything Ask can tell you, without typing. Or <Link href="/" className="link">start a conversation</Link>.
        </p>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {topics.map((t) => (
            <li key={t.id}>
              <Link href={`/ask/${t.id}/`} className="group flex min-h-[56px] items-center gap-4 px-2 py-2 hover:bg-white/70">
                <span className="flex h-9 w-11 shrink-0 items-center justify-center">
                  {t.illustration && <Illustration id={t.illustration} decorative className="h-8 w-10 text-ink" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[16px] text-ink">{t.question}</span>
                  <span className="block text-[13px] text-ink-muted">{t.title}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-cobalt" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </AskShell>
  );
}
