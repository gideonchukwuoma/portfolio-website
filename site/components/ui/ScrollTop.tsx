"use client";

import { useEffect, useRef } from "react";
import { reducedMotionNow } from "@/lib/a11y";

export function ScrollTop() {
  const control = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = control.current;
    if (!button) return;

    let frame = 0;
    function update() {
      frame = 0;
      if (!button) return;
      const range = document.documentElement.scrollHeight - window.innerHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
      const nearTop = window.scrollY < window.innerHeight;
      if (nearTop && document.activeElement === button) {
        document.getElementById("main")?.focus({ preventScroll: true });
      }
      button.hidden = nearTop;
      button.style.setProperty("--scroll-progress", String(progress));
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <button
      ref={control}
      type="button"
      hidden
      aria-label="Back to top"
      className="glass back-to-top"
      onClick={() => {
        document.getElementById("main")?.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: reducedMotionNow() ? "instant" : "smooth" });
      }}
    >
      <svg viewBox="0 0 48 48" width="48" height="48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="21" pathLength="1" stroke="currentColor" strokeWidth="2" className="back-to-top-track" />
        <circle cx="24" cy="24" r="21" pathLength="1" stroke="currentColor" strokeWidth="2" className="back-to-top-progress" />
        <path d="M18 25l6-6 6 6m-6-6v13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
