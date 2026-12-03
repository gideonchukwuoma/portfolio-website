import type { CSSProperties, ReactNode } from "react";
import type { Shot } from "@/lib/content";
import { resolveImage, shotKey } from "@/lib/shots";

type Props = {
  shot: Shot;
  /** "auto" swaps to `darkId` under OS dark mode via <picture> media queries. */
  theme?: "light" | "dark" | "auto";
  float?: boolean;
  floatDelay?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Extra layers inside the device body (e.g. the hero's specular light). */
  overlay?: ReactNode;
  /** Use when an identical phone is already announced nearby. */
  decorative?: boolean;
};

/**
 * A device frame around a processed screenshot (Anita's /work/<app>/<id>-<480|960>.<avif|webp>).
 * Reads width/height/dominant colour from public/work/manifest.json; if the manifest or files are missing it
 * renders a labelled placeholder screen at the expected aspect ratio, so layout never shifts.
 */
export function Phone({
  shot,
  theme = "auto",
  float = false,
  floatDelay = 0,
  priority = false,
  sizes = "(min-width: 1024px) 360px, 70vw",
  className = "",
  overlay,
  decorative = false,
}: Props) {
  const useDark = theme === "dark" && shot.darkId;
  const light = resolveImage(shotKey({ app: shot.app, id: useDark ? shot.darkId! : shot.id }));
  const dark = theme === "auto" && shot.darkId ? resolveImage(shotKey({ app: shot.app, id: shot.darkId })) : null;
  const alt = decorative ? "" : shot.alt;
  const darkMq = "(prefers-color-scheme: dark)";

  const screen = light.webp ? (
    <picture>
      {dark?.avif ? <source media={darkMq} type="image/avif" srcSet={dark.avif} sizes={sizes} /> : null}
      {dark?.webp ? <source media={darkMq} type="image/webp" srcSet={dark.webp} sizes={sizes} /> : null}
      {light.avif ? <source type="image/avif" srcSet={light.avif} sizes={sizes} /> : null}
      <source type="image/webp" srcSet={light.webp} sizes={sizes} />
      { }
      <img
        src={light.fallback}
        alt={alt}
        width={light.width}
        height={light.height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        draggable={false}
      />
    </picture>
  ) : (
    <div
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : shot.alt}
      className="device-placeholder h-full w-full"
    >
      <span aria-hidden="true">{shotKey(shot)}</span>
    </div>
  );

  const body = (
    <div className="device-body">
      <div
        className="device-screen"
        style={{ aspectRatio: `${light.width} / ${light.height}`, "--shot-bg": light.dominant } as CSSProperties}
      >
        {screen}
        <div className="device-gloss" aria-hidden="true" />
      </div>
      <div className="device-island" aria-hidden="true" />
      {overlay}
    </div>
  );

  return (
    <div
      className={`device ${className}`}
      style={{ "--float-delay": `${floatDelay}s` } as CSSProperties}
      {...(float ? { "data-float-root": "" } : {})}
    >
      {float ? <div className="float">{body}</div> : body}
      <div className={`device-contact ${float ? "float-shadow" : ""}`} aria-hidden="true" />
    </div>
  );
}
