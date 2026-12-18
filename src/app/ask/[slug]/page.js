import { notFound } from "next/navigation";
import Link from "next/link";
import { topics, getTopic } from "@/content/index.js";
import AskShell from "@/components/ask/AskShell";
import AnswerView from "@/components/ask/AnswerView";
import { QuestionBubble, AnswerGutter } from "@/components/ask/Turn";
import ContinueComposer from "@/components/ask/ContinueComposer";
import OpenDetailsFromHash from "@/components/ask/OpenDetailsFromHash";
import { og } from "@/components/site/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const t = getTopic(slug);
  if (!t) return {};
  const description = t.summary.join(" ").slice(0, 200).replace(/\s+\S*$/, "") + "…";
  return {
    title: t.title,
    description,
    alternates: { canonical: `/ask/${t.id}/` },
    openGraph: og({ title: `${t.title} · Christoffer Tan`, description, url: `/ask/${t.id}/`, type: "article" }),
    twitter: { title: `${t.title} · Christoffer Tan`, description },
  };
}

export default async function AskPage({ params }) {
  const { slug } = await params;
  const t = getTopic(slug);
  if (!t) notFound();
  return (
    <AskShell>
      <article className="mx-auto w-full max-w-column px-5 pb-16 pt-6">
        <nav aria-label="Breadcrumb" className="mb-6 text-[14px] text-ink-muted">
          <Link href="/" className="inline-flex min-h-[44px] items-center hover:text-ink">
            Ask
          </Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span aria-current="page">{t.title}</span>
        </nav>
        <QuestionBubble>{t.question}</QuestionBubble>
        <AnswerGutter>
          <AnswerView topicId={t.id} mode="link" headingLevel={1} />
        </AnswerGutter>
        <div className="mt-12 rounded-[10px] border-[1.5px] border-ink bg-white px-4 py-4 shadow-[4px_4px_0_#16181D] sm:px-6">
          <ContinueComposer topicId={t.id} />
        </div>
      </article>
      <OpenDetailsFromHash />
    </AskShell>
  );
}
