import AnswerView from "./AnswerView";
import { getTopic, fallbackOptions } from "@/content/index.js";

/** Interview-transcript style: the visitor's line, set as text (never HTML). */
export function QuestionBubble({ children }) {
  return (
    <div className="grid grid-cols-[28px_1fr] items-baseline gap-x-2 border-t-[1.5px] border-ink pt-4 sm:grid-cols-[36px_1fr]">
      <span className="font-mono text-[13px] font-medium text-garnet" aria-hidden="true">
        Q.
      </span>
      <p className="whitespace-pre-wrap break-words text-[19px] font-medium leading-snug text-ink sm:text-[21px]">
        <span className="sr-only">You asked: </span>
        {children}
      </p>
    </div>
  );
}

export function AnswerGutter({ children }) {
  return (
    <div className="mt-5 grid grid-cols-[28px_1fr] gap-x-2 sm:grid-cols-[36px_1fr]">
      <span className="pt-1 font-mono text-[13px] font-medium text-cobalt" aria-hidden="true">
        A.
      </span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Options({ ids, onAsk }) {
  return (
    <ul className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
      {ids.map((id) => (
        <li key={id}>
          <button type="button" className="chip w-full sm:w-auto" onClick={() => onAsk(id)}>
            {getTopic(id).question}
          </button>
        </li>
      ))}
    </ul>
  );
}

/** One exchange in the in-memory conversation. The visitor's text is rendered as plain text. */
export default function Turn({ turn, seen, onAsk }) {
  const { result } = turn;
  const hid = `turn-${turn.id}-h`;
  return (
    <article id={`turn-${turn.id}`} className="rise scroll-mt-[calc(var(--header-h)+16px)]" aria-labelledby={hid}>
      <QuestionBubble>{turn.q}</QuestionBubble>
      <AnswerGutter>
        {result.type === "topic" && <AnswerView topicId={result.id} facet={result.facet} mode="button" onAsk={onAsk} seen={seen} headingLevel={2} headingId={hid} />}
        {result.type === "choice" && (
          <div>
            <h2 id={hid} tabIndex={-1} className="text-[17px] leading-relaxed text-ink outline-none">
              That could mean a couple of things. Which one?
            </h2>
            <Options ids={result.options} onAsk={onAsk} />
          </div>
        )}
        {result.type === "fallback" && (
          <div>
            <h2 id={hid} tabIndex={-1} className="text-[17px] leading-relaxed text-ink outline-none">
              I haven’t written about that here. Want to try one of these?
            </h2>
            <Options ids={fallbackOptions} onAsk={onAsk} />
          </div>
        )}
      </AnswerGutter>
    </article>
  );
}
