import type { ReactNode } from "react";

/** `[ 01 — INTERFACE ]` (SPEC §6): brackets and dash in --content-2, number and word in --content. */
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
    <Tag className={`t-mono ${className}`}>
      <span className="text-content-2" aria-hidden="true">
        [{" "}
      </span>
      {n ? (
        <>
          <span className="text-content">{n}</span>
          <span className="text-content-2" aria-hidden="true">
            {" "}—{" "}
          </span>
        </>
      ) : null}
      <span className="text-content">{children}</span>
      <span className="text-content-2" aria-hidden="true">
        {" "}]
      </span>
    </Tag>
  );
}
