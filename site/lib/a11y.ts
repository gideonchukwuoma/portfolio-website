"use client";
import { useSyncExternalStore } from "react";

function mq(query: string) {
  const subscribe = (cb: () => void) => {
    if (typeof window === "undefined" || !window.matchMedia) return () => {};
    const m = window.matchMedia(query);
    m.addEventListener("change", cb);
    return () => m.removeEventListener("change", cb);
  };
  const get = () => (typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(query).matches);
  return { subscribe, get };
}

/** SSR-safe media query hook. `serverValue` is used during SSR and hydration. */
export function useMediaQuery(query: string, serverValue = false): boolean {
  const { subscribe, get } = mq(query);
  return useSyncExternalStore(subscribe, get, () => serverValue);
}

/** Defaults to `true` on the server: render the calm version first. */
export const usePrefersReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)", true);
export const usePrefersReducedTransparency = () => useMediaQuery("(prefers-reduced-transparency: reduce)", false);
export const useCoarsePointer = () => useMediaQuery("(pointer: coarse)", false);
/** "more" | "less" | "no-preference" */
export function usePrefersContrast(): "more" | "less" | "no-preference" {
  const more = useMediaQuery("(prefers-contrast: more)");
  const less = useMediaQuery("(prefers-contrast: less)");
  return more ? "more" : less ? "less" : "no-preference";
}

/** Non-hook checks for event handlers and effects. */
export const matches = (q: string) => typeof window !== "undefined" && !!window.matchMedia && window.matchMedia(q).matches;
export const reducedMotionNow = () => matches("(prefers-reduced-motion: reduce)");
export const coarseNow = () => matches("(pointer: coarse)");
