import type { CSSProperties, ElementType, ReactNode } from "react";

/**
 * Reveal once: fade + 16px rise (crossfade only under reduced motion).
 * No client JS of its own: ClientRuntime observes [data-reveal]. Content is fully visible without JS.
 */
export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className,
  ...rest
}: {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
  id?: string;
}) {
  return (
    <Tag data-reveal="" className={className} style={{ "--reveal-delay": `${delay}ms` } as CSSProperties} {...rest}>
      {children}
    </Tag>
  );
}
