"use client";

import { forwardRef, useId, useImperativeHandle, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import Squiggle from "@/components/site/Squiggle";

/**
 * A notebook line rather than a chat box: the site's cobalt squiggle is the line you write on.
 * Enter sends, Shift+Enter adds a newline, and IME composition is never interrupted.
 * The text is only passed to the local matcher.
 */
const Composer = forwardRef(function Composer({ onSubmit, label = "Ask a question", placeholder, hint, size = "large", autoFocus = false, showLabel = false }, ref) {
  const [value, setValue] = useState("");
  const [composing, setComposing] = useState(false);
  const taRef = useRef(null);
  const id = useId();
  useImperativeHandle(ref, () => ({ focus: () => taRef.current?.focus() }));

  const empty = !value.trim();
  const large = size === "large";
  const send = () => {
    if (empty) return;
    onSubmit(value.trim());
    setValue("");
    if (taRef.current) taRef.current.style.height = "";
  };

  const grow = (el) => {
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 180)}px`;
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        send();
      }}
      className="group"
    >
      <label htmlFor={id} className={showLabel ? "kicker mb-1 block text-cobalt-dark" : "sr-only"}>
        {label}
      </label>
      <div className="flex items-end gap-3">
        <div className="relative min-w-0 flex-1">
          <textarea
            id={id}
            ref={taRef}
            rows={1}
            value={value}
            autoFocus={autoFocus}
            placeholder={placeholder}
            aria-describedby={hint ? `${id}-hint` : undefined}
            enterKeyHint="send"
            onChange={(e) => {
              setValue(e.target.value);
              grow(e.target);
            }}
            onCompositionStart={() => setComposing(true)}
            onCompositionEnd={() => setComposing(false)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !composing && !e.nativeEvent.isComposing && e.keyCode !== 229) {
                e.preventDefault();
                send();
              }
            }}
            className={`block w-full resize-none rounded-[4px] bg-transparent px-1 text-ink placeholder:text-ink-muted/75 focus:outline-none focus-visible:bg-cobalt-wash/50 ${
              large ? "min-h-[106px] py-2 text-[20px] leading-[30px] sm:min-h-[46px] sm:text-[22px]" : "min-h-[44px] py-2 text-[17px] leading-[28px]"
            }`}
          />
          {/* the line you write on */}
          <Squiggle
            className="pointer-events-none absolute -bottom-1 left-0 h-[10px] w-full opacity-60 transition-opacity duration-200 group-focus-within:opacity-100"
            width={2.6}
          />
        </div>
        <button
          type="submit"
          disabled={empty}
          className="btn-primary h-11 shrink-0 px-4"
        >
          Ask <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      {hint && (
        <p id={`${id}-hint`} className="sr-only">
          {hint}
        </p>
      )}
    </form>
  );
});

export default Composer;
