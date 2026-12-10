import { profile, caseStudies } from "@/lib/content";
import { shown } from "@/lib/todo";
import { Button } from "@/components/ui/Button";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { Phone } from "@/components/ui/Phone";
import { PointerArea } from "@/components/ui/PointerArea";
import { TypewriterHeadline } from "./TypewriterHeadline";
import { HeroEarth } from "./HeroEarth";

/** Static, readable and usable before JS. JavaScript adds pointer effects and animated scrolling. */
export function Hero() {
  const shot = caseStudies.find((c) => c.slug === "payecards")?.cover[0];
  const availability = shown(profile.availability);

  return (
    <PointerArea as="section" id="top" aria-labelledby="hero-title" className="hero">
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-field" />
        <div className="hero-stars" />
        <HeroEarth />
      </div>
      <div className="container-site grid min-h-[min(100svh,960px)] items-center gap-12 pb-16 pt-[104px] lg:grid-cols-12 lg:gap-6 lg:pb-12 lg:pt-32">
        <div className="hero-copy lg:col-span-7">
          <MonoLabel as="p">{profile.eyebrow}</MonoLabel>
          {/* The h1 lives inside TypewriterHeadline, so search engines read one clean sentence. */}
          <div className="t-h1 mt-6 text-balance">
            <TypewriterHeadline id="hero-title" intro={profile.hero.intro} words={profile.hero.words} />
          </div>
          <p className="t-lead mt-6 max-w-[36ch] text-content-2">{profile.positioning}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={`mailto:${profile.email}`} magnetic>
              Email me
            </Button>
            <Button href="#work" variant="secondary" arrow slowScroll>
              See the work
            </Button>
            {profile.bookingUrl ? (
              <Button href={profile.bookingUrl} variant="secondary" external>
                Book a 20-minute call
              </Button>
            ) : null}
          </div>
          <p className="t-small mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-content-2">
            {availability ? (
              <>
                <span className="status-dot" aria-hidden="true" />
                <span className="text-content">{availability}</span>
                <span aria-hidden="true">·</span>
              </>
            ) : null}
            <span>
              {profile.location}
            </span>
          </p>
        </div>

        {shot ? (
          <div className="hero-phone mx-auto mt-0 lg:col-span-4 lg:col-start-9">
            <div className="hero-phone-tilt">
              <div className="hero-phone-breathe">
                <Phone
                  shot={shot}
                  priority
                  width="clamp(240px, 24vw, 340px)"
                  sizes="(min-width: 1024px) 340px, 240px"
                  overlay={<span className="hero-specular" aria-hidden="true" />}
                />
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </PointerArea>
  );
}
