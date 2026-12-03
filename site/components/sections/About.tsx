import { profile } from "@/lib/content";
import { resolveHeadshot } from "@/lib/shots";
import { Reveal } from "@/components/ui/Reveal";

/** Dark band so the headshot's near-black studio backdrop blends in. */
export function About() {
  const photo = resolveHeadshot();
  return (
    <section id="about" aria-labelledby="about-title" data-theme="dark" className="section-dark py-24 lg:py-40">
      <div className="container-site grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <Reveal>
          {photo ? (
            <picture>
              <source type="image/avif" srcSet={photo.avif} sizes="(min-width: 1024px) 440px, 90vw" />
              <source type="image/webp" srcSet={photo.webp} sizes="(min-width: 1024px) 440px, 90vw" />
              { }
              <img
                src={photo.fallback}
                alt={`${profile.name}, portrait`}
                width={960}
                height={1200}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full max-w-[440px] rounded-[var(--radius-hero)] object-cover"
              />
            </picture>
          ) : (
            <div className="aspect-[4/5] w-full max-w-[440px] rounded-[var(--radius-hero)] bg-surface-raised" aria-hidden="true" />
          )}
        </Reveal>
        <div>
          <Reveal>
            <h2 id="about-title" className="t-h2">
              About
            </h2>
            <div className="measure mt-6 space-y-4 text-[1.0625rem] text-content-2 lg:text-[1.1875rem]">
              {profile.about.map((p, i) => (
                <p key={i} className={i === 0 ? "text-content" : ""}>
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={80} className="mt-12">
            <h3 className="text-[1.125rem] font-semibold">Now</h3>
            <dl className="mt-4 divide-y divide-hairline border-y border-hairline">
              {profile.now.map((n) => (
                <div key={n.label} className="grid gap-1 py-4 sm:grid-cols-[140px_1fr] sm:gap-6">
                  <dt className="t-mono pt-0.5 text-content">{n.label}</dt>
                  <dd className="text-content-2">{n.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
