"use client";
import { useEffect, useState } from "react";

type Mode = "system" | "light" | "dark";
const next: Record<Mode, Mode> = { system: "light", light: "dark", dark: "system" };
const label: Record<Mode, string> = { system: "Theme: match system", light: "Theme: light", dark: "Theme: dark" };

/** Follows the OS by default; the manual choice sets data-theme on <html> and is saved (try/catch'd). */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const [mode, setMode] = useState<Mode>("system");

  useEffect(() => {
    const t = document.documentElement.getAttribute("data-theme");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with the pre-paint script
    if (t === "light" || t === "dark") setMode(t);
  }, []);

  function cycle() {
    const n = next[mode];
    setMode(n);
    const html = document.documentElement;
    if (n === "system") html.removeAttribute("data-theme");
    else html.setAttribute("data-theme", n);
    try {
      if (n === "system") localStorage.removeItem("theme");
      else localStorage.setItem("theme", n);
    } catch {
      /* storage unavailable: the choice lasts for this page view */
    }
  }

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`${label[mode]}. Change theme`}
      title={label[mode]}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-content transition-colors hover:text-accent ${className}`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        {mode === "light" ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : mode === "dark" ? (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="8" />
            <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" />
          </>
        )}
      </svg>
    </button>
  );
}
