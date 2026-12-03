"use client";
import { useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { usePointerLight } from "@/lib/pointer";

/** Any element that receives local pointer-light coordinates (--lx/--ly/--lin). Pure CSS does the rest. */
export function PointerArea({
  as: Tag = "div",
  children,
  className,
  style,
  ...rest
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  id?: string;
  "aria-labelledby"?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  usePointerLight(ref);
  return (
    <Tag ref={ref} className={className} style={style} {...rest}>
      {children}
    </Tag>
  );
}
