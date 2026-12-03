import type { CSSProperties, ReactNode } from "react";
import type { Shot } from "@/lib/content";
import { resolveImage, shotKey, type ResolvedImage } from "@/lib/shots";

type Props = {
  shot: Shot;
  /** "auto" follows the resolved theme: data-theme on <html> first, then the OS (no JS, no flash). */
  theme?: "light" | "dark" | "auto";
  float?: boolean;
  floatDelay?: number;
  priority?: boolean;
  /** Outer frame width (any CSS length). Defaults to the width of the parent. */
  width?: string;
  sizes?: string;
  className?: string;
  style?: CSSProperties;
  /** Extra layers over the screen (e.g. the hero's specular light). */
  overlay?: ReactNode;
  /** Side-button hints. Drop them on very small devices (SPEC §1: < 160px). */
  buttons?: boolean;
  /** Use when an identical phone is already announced nearby. */
  decorative?: boolean;
  /** "float" = tokens.css .float-shadow; "static" = hero/anatomy ellipse; "none". */
  shadow?: "auto" | "none";
};

const DARK = "(prefers-color-scheme: dark)";

function Pic({
  img,
  alt,
  sizes,
  eager,
  className,
  dark,
}: {
  img: ResolvedImage;
  alt: string;
  sizes: string;
  eager: boolean;
  className: string;
  dark?: ResolvedImage | null;
}) {
  if (!img.webp) return null;
  return (
    <picture className={className}>
      {dark?.avif ? <source media={DARK} type="image/avif" srcSet={dark.avif} sizes={sizes} /> : null}
      {dark?.webp ? <source media={DARK} type="image/webp" srcSet={dark.webp} sizes={sizes} /> : null}
      {img.avif ? <source type="image/avif" srcSet={img.avif} sizes={sizes} /> : null}
      <source type="image/webp" srcSet={img.webp} sizes={sizes} />
      <img
        src={img.fallback}
        alt={alt}
        width={img.width}
        height={img.height}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        draggable={false}
      />
    </picture>
  );
}

/**
 * Just the screenshot (no frame), for crops such as the mobile anatomy blocks.
 * With a darkId it follows the resolved theme exactly like <Phone theme="auto">.
 */
export function Screenshot({
  shot,
  sizes = "100vw",
  priority = false,
  decorative = false,
  className = "",
}: {
  shot: Shot;
  sizes?: string;
  priority?: boolean;
  decorative?: boolean;
  className?: string;
}) {
  const light = resolveImage(shotKey(shot));
  const dark = shot.darkId ? resolveImage(shotKey({ app: shot.app, id: shot.darkId })) : null;
  const alt = decorative ? "" : shot.alt;
  if (!light.webp) {
    return (
      <div role={decorative ? undefined : "img"} aria-label={decorative ? undefined : shot.alt} className={`device-placeholder ${className}`}>
        <span aria-hidden="true">{shotKey(shot)}</span>
      </div>
    );
  }
  return (
    <div className={`shot ${className}`} style={{ background: light.dominant }}>
      <Pic img={light} dark={dark} alt={alt} sizes={sizes} eager={priority} className={`shot-base${dark ? " has-dark" : ""}`} />
      {dark ? (
        <>
          <Pic img={dark} alt={alt} sizes={sizes} eager={false} className="shot-force shot-force-dark" />
          <Pic img={light} alt={alt} sizes={sizes} eager={false} className="shot-force shot-force-light" />
        </>
      ) : null}
    </div>
  );
}

/**
 * Device frame (SPEC §1). Everything scales from the slot width (container units), the screen box takes
 * its aspect from the manifest, and the Dynamic Island is drawn only on tall (≥ 2.0) screens.
 * Missing manifest entries or files fall back to a labelled placeholder at the expected aspect.
 */
export function Phone({
  shot,
  theme = "auto",
  float = false,
  floatDelay = 0,
  priority = false,
  width,
  sizes = "(min-width: 1024px) 340px, 240px",
  className = "",
  style,
  overlay,
  buttons = true,
  decorative = false,
  shadow = "auto",
}: Props) {
  const id = theme === "dark" && shot.darkId ? shot.darkId : shot.id;
  const effective: Shot = theme === "auto" ? shot : { app: shot.app, id, alt: shot.alt };
  const img = resolveImage(shotKey({ app: shot.app, id }));
  const island = img.aspect >= 2.0;

  const device = (
    <div className="device" {...(island ? { "data-island": "" } : {})}>
      <div className="device-screen" style={{ aspectRatio: `1 / ${img.aspect}`, background: img.dominant }}>
        <Screenshot shot={effective} sizes={sizes} priority={priority} decorative={decorative} className="absolute inset-0" />
        {island ? <span className="device-island" aria-hidden="true" /> : null}
        <span className="device-gloss" aria-hidden="true" />
        {overlay}
      </div>
      {buttons ? (
        <span aria-hidden="true">
          <span className="device-btn device-btn-l" style={{ top: "17%", height: "4.5%" }} />
          <span className="device-btn device-btn-l" style={{ top: "24%", height: "7%" }} />
          <span className="device-btn device-btn-l" style={{ top: "33%", height: "7%" }} />
          <span className="device-btn device-btn-r" style={{ top: "26%", height: "11%" }} />
        </span>
      ) : null}
    </div>
  );

  return (
    <div
      className={`device-slot ${className}`}
      style={{ ...(width ? { "--device-w": width } : {}), "--float-delay": `${floatDelay}s`, ...style } as CSSProperties}
      {...(float ? { "data-float-root": "" } : {})}
    >
      {float ? <div className="float">{device}</div> : device}
      {shadow === "none" ? null : float ? (
        <div className="float-shadow" aria-hidden="true" />
      ) : (
        <div className="device-contact" aria-hidden="true" />
      )}
    </div>
  );
}
