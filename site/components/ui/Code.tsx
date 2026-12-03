import type { ReactNode } from "react";
import { isProd } from "@/lib/todo";

/**
 * A styled code block. `approved: false` snippets render in development only (with a flag) and are omitted
 * from production builds (CONTRACT rule 6).
 */
export function Code({
  children,
  code,
  lang,
  approved = false,
  className = "",
  compact = false,
}: {
  children?: ReactNode;
  code?: string;
  lang?: string;
  approved?: boolean;
  className?: string;
  compact?: boolean;
}) {
  if (!approved && isProd) return null;
  return (
    <figure
      className={`code-block not-prose overflow-hidden rounded-[var(--radius-card)] border border-hairline bg-surface-raised ${
        compact ? "text-[0.8125rem]" : ""
      } ${className}`}
    >
      <figcaption className="flex items-center justify-between gap-3 border-b border-hairline px-5 py-2.5">
        <span className="t-mono text-content-2">{lang ?? "code"}</span>
        {!approved ? (
          <span className="t-mono rounded-full bg-[#b45309] px-2 py-0.5 text-white" title="Hidden in production until Gideon approves it">
            Dev only · pending approval
          </span>
        ) : null}
      </figcaption>
      {code !== undefined ? (
        <pre>
          <code>{code}</code>
        </pre>
      ) : (
        children
      )}
    </figure>
  );
}
