import { profile, caseStudies } from "@/lib/content";
import { shown } from "@/lib/todo";
import { Button } from "@/components/ui/Button";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Phone } from "@/components/ui/Phone";
import { PointerArea } from "@/components/ui/PointerArea";

/** Static, readable and usable before JS. JS only adds pointer light/tilt (CSS reads --lx/--ly). */
export function Hero() {
  const shot = caseStudies.find((c) => c.slug === "payecards")?.cover[0];
  const availability = shown(profile.availability);
  const { before, emphasis, after } = profile.headline;

  return (
    <PointerArea as="section" id="top" aria-labelledby="hero-title" className="hero">
      <div className="hero-field" aria-hidden="true" />
      <div className="container-site grid min-h-[100svh] items-center gap-12 pb-16 pt-28 lg:grid-cols-[1.25fr_1fr] lg:gap-8 lg:pb-20 lg:pt-32">
        <div>
          <MonoLabel as="p">{profile.eyebrow}</MonoLabel>
          <h1 id="hero-title" className="t-h1 mt-6">
            {before}
            <span className="em-serif">{emphasis}</span>
            {after}
          </h1>
          <p className="measure mt-6 text-[1.1875rem] text-content-2 lg:text-[1.3125rem]">{profile.positioning}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={`mailto:${profile.email}`}>Email me</Button>
            <Button href="#work" variant="secondary">
              See the work
            </Button>
            {profile.bookingUrl ? (
              <Button href={profile.bookingUrl} variant="secondary" external>
                Book a 20-minute call
              </Button>
            ) : null}
          </div>
          <p className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem] text-content-2">
            {availability ? (
              <>
                <span className="status-dot" aria-hidden="true" />
                <span className="text-content">{availability}</span>
                <span aria-hidden="true">·</span>
              </>
            ) : null}
            <span>
              {profile.location}, {profile.timezone}
            </span>
          </p>
        </div>

        {shot ? (
          <div className="hero-phone mx-auto w-[min(72vw,330px)] lg:w-[min(340px,calc((100svh-180px)/2.2))]">
            <div className="hero-phone-tilt">
              <div className="hero-phone-breathe">
                <Phone
                  shot={shot}
                  priority
                  sizes="(min-width: 1024px) 340px, 72vw"
                  overlay={<div className="hero-specular" aria-hidden="true" />}
                />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </PointerArea>
  );
}
