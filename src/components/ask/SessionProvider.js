"use client";

/**
 * In-memory conversation for the current tab only. Nothing is written to storage, URLs or a server:
 * a reload or a shared link always starts fresh.
 */
import { createContext, useCallback, useContext, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { topics, getTopic, parseRef, refLabel } from "@/content/index.js";
import { buildIndex, resolve } from "@/lib/match.js";

const index = buildIndex(topics);
const Ctx = createContext(null);
let counter = 0;
const nextId = () => `t${++counter}`;

function typedTurn(q, context) {
  const result = resolve(q, { index, context });
  return { id: nextId(), q, typed: true, result: result.type === "empty" ? { type: "fallback" } : result };
}

export function contextOf(turns) {
  for (let i = turns.length - 1; i >= 0; i--) {
    const r = turns[i].result;
    if (r.type === "topic") return r.id;
  }
  return null;
}

export function SessionProvider({ children }) {
  const [turns, setTurnsState] = useState([]);
  const turnsRef = useRef([]);
  const scrollRef = useRef(0);
  const router = useRouter();

  const setTurns = useCallback((next) => {
    turnsRef.current = next;
    setTurnsState(next);
  }, []);

  /** Free text typed by the visitor. */
  const ask = useCallback(
    (text) => {
      const q = String(text).trim();
      if (!q) return null;
      const turn = typedTurn(q, contextOf(turnsRef.current));
      setTurns([...turnsRef.current, turn]);
      return turn;
    },
    [setTurns],
  );

  /** A suggestion, follow-up or choice: resolved by id, never by text matching. */
  const askRef = useCallback(
    (ref) => {
      const { id, facet } = parseRef(ref);
      if (!getTopic(id)) return null;
      const turn = { id: nextId(), q: refLabel(ref), typed: false, result: { type: "topic", id, ...(facet ? { facet } : {}) } };
      setTurns([...turnsRef.current, turn]);
      return turn;
    },
    [setTurns],
  );

  /** Used by /ask/<slug>/ pages: carry the current page into the conversation, then continue on Ask. */
  const continueFrom = useCallback(
    (topicId, text) => {
      const prev = turnsRef.current;
      const last = prev[prev.length - 1];
      let next =
        last?.result.type === "topic" && last.result.id === topicId && !last.result.facet
          ? prev
          : [...prev, { id: nextId(), q: getTopic(topicId).question, typed: false, result: { type: "topic", id: topicId } }];
      const q = String(text || "").trim();
      if (q) next = [...next, typedTurn(q, topicId)];
      setTurns(next);
      scrollRef.current = -1; // signal: jump to the latest turn
      router.push("/");
    },
    [router, setTurns],
  );

  const startOver = useCallback(() => {
    setTurns([]);
    scrollRef.current = 0;
    router.push("/");
    if (typeof window !== "undefined") window.scrollTo({ top: 0 });
  }, [router, setTurns]);

  const value = useMemo(() => ({ turns, ask, askRef, continueFrom, startOver, scrollRef }), [turns, ask, askRef, continueFrom, startOver]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSession() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useSession must be used inside SessionProvider");
  return v;
}
