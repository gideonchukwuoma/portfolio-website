"use client";
/**
 * Site-wide behaviour that has no UI: the pointer light, Lenis smooth scrolling,
 * float pausing (off-screen / hidden tab) and reveal-once.
 */
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { PointerRoot } from "@/lib/pointer";
import { matches } from "@/lib/a11y";
import { useScrollRestoration } from "@/lib/scroll-fx";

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

function useLenis() {
  useEffect(() => {
    if (matches("(prefers-reduced-motion: reduce)") || matches("(pointer: coarse)")) return;
    let destroyed = false;
    let cleanup = () => {};
    import("lenis").then(({ default: Lenis }) => {
      if (destroyed) return;
      const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -96 }, autoRaf: true });
      cleanup = () => lenis.destroy();
    });
    return () => {
      destroyed = true;
      cleanup();
    };
  }, []);
}

export function ClientRuntime() {
  const pathname = usePathname();
  useScrollRestoration(pathname);
  useVisibilityFlag();
  useObservers(pathname);
  useLenis();
  return <PointerRoot />;
}
