import type { ReactNode } from "react";

/** `[ 01 — INTERFACE ]`. Numbers only where the content is a real sequence (brief §3). */
export function MonoLabel({
  n,
  children,
  className = "",
  as: Tag = "span",
}: {
  n?: string;
  children: ReactNode;
  className?: string;
  as?: "span" | "p" | "div";
}) {
  return (
    <Tag className={`t-mono text-content-2 ${className}`}>
      <span aria-hidden="true">[ </span>
      {n ? (
        <>
          <span className="text-accent">{n}</span>
          <span aria-hidden="true"> — </span>
        </>
      ) : null}
      {children}
      <span aria-hidden="true"> ]</span>
    </Tag>
  );
}
