"use client";

import { useEffect, useRef, useState } from "react";

const INTRO_MS = 38; // per character, first pass of the intro
const TYPE_MS = 55; // per character, rotating word
const ERASE_MS = 30;
const HOLD_MS = 1900; // a finished word stays up this long
const GAP_MS = 350; // pause on the empty word before the next

/**
 * Hero headline: the intro types out once, then the last words cycle (type, hold, erase, next).
 * - Server/no-JS: the full intro and first word render as plain text.
 * - The h1 is one static, visually hidden sentence (for screen readers and search engines);
 *   the animated copy and the ghost sit beside it, aria-hidden, so crawlers don't read the text three times.
 * - A hidden "ghost" copy of the longest line reserves the space, so nothing below jumps.
 * - Reduced motion: static first word, no caret. Pauses off-screen and in a hidden tab.
 */
export function TypewriterHeadline({ id, intro, words }: { id?: string; intro: string; words: string[] }) {
  const [text, setText] = useState({ intro, word: words[0] ?? "" });
  const [ready, setReady] = useState(false);
  const [typing, setTyping] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const longest = words.reduce((a, b) => (b.length > a.length ? b : a), "");

  useEffect(() => {
    const el = root.current;
    if (!el || !words.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true);
      return;
    }

    let cancelled = false;
    let visible = true;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => (visible = e?.isIntersecting ?? true));
    io.observe(el);

    // Resolves after `ms`, but holds while the hero is off-screen or the tab is hidden.
    const sleep = (ms: number) =>
      new Promise<void>((resolve) => {
        const tick = () => {
          if (cancelled) return;
          if (!visible || document.hidden) timer = window.setTimeout(tick, 250);
          else resolve();
        };
        timer = window.setTimeout(tick, ms);
      });

    async function run() {
      setText({ intro: "", word: "" });
      setReady(true);
      setTyping(true);
      for (let i = 1; i <= intro.length; i++) {
        await sleep(INTRO_MS);
        setText({ intro: intro.slice(0, i), word: "" });
      }
      for (let w = 0; !cancelled; w = (w + 1) % words.length) {
        const word = words[w] ?? "";
        for (let i = 1; i <= word.length; i++) {
          await sleep(TYPE_MS);
          setText({ intro, word: word.slice(0, i) });
        }
        setTyping(false);
        await sleep(HOLD_MS);
        setTyping(true);
        for (let i = word.length - 1; i >= 0; i--) {
          await sleep(ERASE_MS);
          setText({ intro, word: word.slice(0, i) });
        }
        await sleep(GAP_MS);
      }
    }

    void run();

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, [intro, words]);

  return (
    <div ref={root} className="tw">
      <h1 id={id} className="sr-only">
        {intro}
        {words.join(", ")}
      </h1>
      <span className="tw-ghost" aria-hidden="true">
        {intro}
        <span className="em-serif">{longest}</span>
      </span>
      <span className="tw-live" aria-hidden="true" data-ready={ready || undefined}>
        {text.intro}
        <span className="em-serif">{text.word}</span>
        <span className="tw-caret" data-typing={typing || undefined} />
      </span>
    </div>
  );
}
