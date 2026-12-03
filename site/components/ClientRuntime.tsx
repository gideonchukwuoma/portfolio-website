"use client";
/**
 * Site-wide behaviour that has no UI: the pointer light, Lenis smooth scrolling,
 * float pausing (off-screen / hidden tab) and reveal-once.
 */
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { PointerRoot } from "@/lib/pointer";
import { useLenis, useScrollRestoration } from "@/lib/scroll-fx";

const buttonSelector = 'button, input:is([type="button"], [type="submit"], [type="reset"], [type="image"]), [role="button"], a.btn[href], summary';

function useButtonHaptics() {
  useEffect(() => {
    if (typeof navigator.vibrate !== "function") return;

    function onClick(event: MouseEvent) {
      if (!event.isTrusted || event.button !== 0 || event.defaultPrevented || !(event.target instanceof Element)) return;
      const control = event.target.closest(buttonSelector);
      if (!control || control.matches(":disabled") || control.closest('[aria-disabled="true"], [inert]')) return;
      navigator.vibrate(12);
    }

    // Capture also sees controls that intercept their click for scripted scrolling.
    document.addEventListener("click", onClick, { capture: true, passive: true });
    return () => document.removeEventListener("click", onClick, true);
  }, []);
}

function useVisibilityFlag() {
  useEffect(() => {
    const html = document.documentElement;
    const sync = () => html.toggleAttribute("data-hidden", document.visibilityState === "hidden");
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
}

/** One IntersectionObserver for every [data-float-root] (pauses floats off-screen) and every [data-reveal] (reveals once). */
function useObservers(pathname: string) {
  useEffect(() => {
    const floatIO = new IntersectionObserver(
      (list) => list.forEach((e) => e.target.setAttribute("data-inview", String(e.isIntersecting))),
      { rootMargin: "80px" }
    );
    document.querySelectorAll("[data-float-root]").forEach((el) => floatIO.observe(el));

    const revealIO = new IntersectionObserver(
      (list) =>
        list.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute("data-shown", "");
            revealIO.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.01 }
    );
    document.querySelectorAll("[data-reveal]:not([data-shown])").forEach((el) => revealIO.observe(el));
    return () => {
      floatIO.disconnect();
      revealIO.disconnect();
    };
  }, [pathname]);
}

export function ClientRuntime() {
  const pathname = usePathname();
  useScrollRestoration(pathname);
  useVisibilityFlag();
  useButtonHaptics();
  useObservers(pathname);
  useLenis();
  return <PointerRoot />;
}
