"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Composer from "./Composer";
import { useSession } from "./SessionProvider";

/** On a shared /ask/<slug>/ page: keep asking, carrying this answer into the conversation on Ask. */
export default function ContinueComposer({ topicId }) {
  const { turns, continueFrom } = useSession();
  return (
    <div className="no-print">
      {turns.length > 0 && (
        <p className="mb-3">
          <Link href="/" className="inline-flex min-h-[44px] items-center gap-1.5 text-[15px] text-ink-muted hover:text-ink">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to your conversation
          </Link>
        </p>
      )}
      <Composer
        size="small"
        label="Ask a follow-up"
        placeholder="Ask a follow-up…"
        hint="Press Enter to send. Your question is matched on this page and continues on Ask."
        onSubmit={(text) => continueFrom(topicId, text)}
      />
    </div>
  );
}
