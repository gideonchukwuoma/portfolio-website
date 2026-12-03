"use client";
import { useSyncExternalStore, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { matches, reducedMotionNow } from "@/lib/a11y";

type Mode = "system" | "light" | "dark";
const next: Record<Mode, Mode> = { system: "light", light: "dark", dark: "system" };
const label: Record<Mode, string> = { system: "Theme: match system", light: "Theme: light", dark: "Theme: dark" };

function readMode(): Mode {
  const theme = document.documentElement.dataset.theme;
  return theme === "light" || theme === "dark" ? theme : "system";
}

function subscribe(listener: () => void) {
  window.addEventListener("portfolio:theme-change", listener);
  return () => window.removeEventListener("portfolio:theme-change", listener);
}

function saveMode(mode: Mode) {
  const html = document.documentElement;
  if (mode === "system") html.removeAttribute("data-theme");
  else html.dataset.theme = mode;
  try {
    if (mode === "system") localStorage.removeItem("theme");
    else localStorage.setItem("theme", mode);
  } catch {
    /* The current document still keeps the selection. */
  }
  window.dispatchEvent(new Event("portfolio:theme-change"));
}

let activeTransition: ViewTransition | undefined;

export function ThemeToggle({ className = "" }: { className?: string }) {
  const mode = useSyncExternalStore<Mode>(subscribe, readMode, () => "system");

  function cycle(event: MouseEvent<HTMLButtonElement>) {
    const current = readMode();
    const modeAfter = next[current];
    const systemTheme = matches("(prefers-color-scheme: dark)") ? "dark" : "light";
    const before = current === "system" ? systemTheme : current;
    const after = modeAfter === "system" ? systemTheme : modeAfter;

    if (activeTransition) {
      activeTransition.skipTransition();
      saveMode(modeAfter);
      return;
    }
    if (before === after || reducedMotionNow() || !document.startViewTransition) {
      saveMode(modeAfter);
      return;
    }

    const html = document.documentElement;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.detail === 0 ? rect.left + rect.width / 2 : event.clientX;
    const y = event.detail === 0 ? rect.top + rect.height / 2 : event.clientY;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    html.style.setProperty("--theme-reveal-origin", `${x}px ${y}px`);
    html.style.setProperty("--theme-reveal-radius", `${radius}px`);
    html.setAttribute("data-theme-reveal", "");

    const transition = document.startViewTransition(() => {
      if (readMode() === current) flushSync(() => saveMode(modeAfter));
    });
    activeTransition = transition;
    const cleanup = () => {
      if (activeTransition !== transition) return;
      activeTransition = undefined;
      html.removeAttribute("data-theme-reveal");
      html.style.removeProperty("--theme-reveal-origin");
      html.style.removeProperty("--theme-reveal-radius");
    };
    void transition.finished.then(cleanup, cleanup);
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
