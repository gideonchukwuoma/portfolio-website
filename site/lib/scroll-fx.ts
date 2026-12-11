"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import type Lenis from "lenis";
import { coarseNow, reducedMotionNow } from "@/lib/a11y";

let lenis: Lenis | undefined;

export function useLenis() {
  useEffect(() => {
    if (reducedMotionNow()) return;
    let disposed = false;
    let instance: Lenis | undefined;
    import("lenis").then(({ default: Lenis }) => {
      if (disposed) return;
      const coarse = coarseNow();
      instance = new Lenis({
        lerp: 0.1,
        autoRaf: true,
        smoothWheel: !coarse,
        anchors: coarse ? false : { offset: -96 },
      });
      lenis = instance;
    });
    return () => {
      disposed = true;
      instance?.destroy();
      if (lenis === instance) lenis = undefined;
    };
  }, []);
}

export function scrollToAnchor(anchor: HTMLElement, hash: string) {
  if (location.hash !== hash) history.pushState(null, "", hash);
  const focusAnchor = () => {
    anchor.tabIndex = -1;
    anchor.focus({ preventScroll: true });
  };

  if (!lenis || reducedMotionNow()) {
    anchor.scrollIntoView({ behavior: "instant" });
    focusAnchor();
    return;
  }

  lenis.scrollTo(anchor, {
    duration: 2,
    easing: (progress) => (1 - Math.cos(Math.PI * progress)) / 2,
    onComplete: focusAnchor,
  });
}

const entryField = "__portfolioScrollEntry";
let entrySequence = 0;

function entryKey() {
  const state = window.history.state;
  const existing: string | undefined = state?.[entryField];
  if (existing) return existing;
  const key = crypto.randomUUID?.() ?? `${Date.now()}-${++entrySequence}`;
  window.history.replaceState({ ...state, [entryField]: key }, "");
  return key;
}

function scrollToDestination(position?: number) {
  // Stop any in-flight smooth scroll from the previous page before moving the viewport.
  lenis?.reset();
  if (position !== undefined) {
    window.scrollTo({ top: position, behavior: "instant" });
    return;
  }
  const hash = window.location.hash.slice(1);
  let id = hash;
  try {
    id = decodeURIComponent(hash);
  } catch {
    // A literal percent character can occur in a manually entered hash.
  }
  const anchor = hash ? document.getElementById(id) : null;
  if (anchor) anchor.scrollIntoView({ behavior: "instant" });
  else window.scrollTo({ top: 0, behavior: "instant" });
}

/** Keep a distinct position for each history entry, including repeated visits to the same route. */
export function useScrollRestoration(pathname: string) {
  const positions = useRef(new Map<string, number>());
  const renderedPath = useRef<string>(null);
  const activeEntry = useRef<string>(null);
  const popFrame = useRef(0);

  useLayoutEffect(() => {
    const mode = history.scrollRestoration;
    history.scrollRestoration = "manual";
    const remember = () => {
      if (location.pathname !== renderedPath.current) return;
      const key = entryKey();
      activeEntry.current = key;
      positions.current.set(key, window.scrollY);
    };
    const beforeNavigate = () => {
      if (activeEntry.current) positions.current.set(activeEntry.current, window.scrollY);
    };
    const onPopState = () => {
      beforeNavigate();
      cancelAnimationFrame(popFrame.current);
      if (location.pathname !== renderedPath.current) return;
      popFrame.current = requestAnimationFrame(() => {
        const key = entryKey();
        activeEntry.current = key;
        scrollToDestination(positions.current.get(key));
      });
    };
    window.addEventListener("scroll", remember, { passive: true });
    window.addEventListener("popstate", onPopState);
    window.addEventListener("pointerdown", remember, { capture: true, passive: true });
    window.addEventListener("keydown", remember, { capture: true });
    return () => {
      history.scrollRestoration = mode;
      cancelAnimationFrame(popFrame.current);
      window.removeEventListener("scroll", remember);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("pointerdown", remember, true);
      window.removeEventListener("keydown", remember, true);
    };
  }, []);

  useLayoutEffect(() => {
    if (renderedPath.current === pathname) return;
    const firstRender = renderedPath.current === null;
    const key = entryKey();
    renderedPath.current = pathname;
    activeEntry.current = key;
    if (!firstRender) scrollToDestination(positions.current.get(key));
    positions.current.set(key, window.scrollY);
  }, [pathname]);
}
