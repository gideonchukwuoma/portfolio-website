"use client";
import { useState } from "react";

/** SPEC §3: the address as a secondary button (mailto) plus a 44px copy icon button with a live status. */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    window.setTimeout(() => setState("idle"), 2000);
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      <a href={`mailto:${email}`} className="btn btn-secondary font-mono text-[0.9375rem]">
        <span className="btn-label break-all whitespace-normal">{email}</span>
      </a>
      <button type="button" onClick={copy} className="btn btn-secondary btn-icon" aria-label="Copy email address">
        {state === "copied" ? (
          <span className="btn-label text-[0.875rem]">Copied</span>
        ) : (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
            <rect x="9" y="9" width="11" height="11" rx="2" />
            <path d="M5 15V6a2 2 0 0 1 2-2h8" />
          </svg>
        )}
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "copied" ? "Email address copied" : state === "failed" ? "Couldn't copy. Select the address instead." : ""}
      </span>
    </div>
  );
}
