import Link from "next/link";
import Squiggle from "@/components/site/Squiggle";
import { suggestions, getTopic } from "@/content/index.js";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main" className="mx-auto w-full max-w-column flex-1 px-5 py-20">
      <p className="kicker">404</p>
      <h1 className="mt-2 font-display text-[44px] leading-tight text-ink">This page took a different route.</h1>
      <Squiggle className="mt-3 h-3 w-36" />
      <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">
        It may have moved when the site was rebuilt. The old portfolio sections now live on <Link href="/" className="link">Ask</Link>, and travel lives in{" "}
        <Link href="/rewind/" className="link">Rewind</Link>.
      </p>
      <h2 className="kicker mt-10">Popular questions</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {suggestions.slice(0, 4).map((id) => (
          <li key={id}>
            <Link href={`/ask/${id}/`} className="chip">
              {getTopic(id).question}
            </Link>
          </li>
        ))}
        <li>
          <Link href="/resume/" className="chip">
            Résumé
          </Link>
        </li>
      </ul>
    </main>
  );
}
