import { profile } from "@/lib/content";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

/** The dark band (SPEC §0, §7): data-theme="dark" re-scopes the tokens; the headshot's backdrop blends in. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" data-theme="dark" className="section-dark section-y">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-6">
        <Reveal className="lg:col-span-4">
          <div className="headshot w-full max-w-[320px] lg:max-w-none">
            <Image
              src="/images/gideon-cutout-960.webp"
              alt={`${profile.name}, portrait`}
              width={960}
              height={1200}
              sizes="(min-width: 1024px) 384px, 320px"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
        <div className="lg:col-span-7 lg:col-start-6">
          <Reveal>
            <h2 id="about-title" className="t-h2">
              About
            </h2>
            <div className="measure mt-6 space-y-4 text-content-2">
              {profile.about.map((p, i) => (
                <p key={i} className={i === 0 ? "t-lead text-content" : ""}>
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={80} className="mt-12">
            <h3 className="t-mono text-content-2">Now</h3>
            <dl className="mt-4 divide-y divide-hairline border-y border-hairline">
              {profile.now.map((n) => (
                <div key={n.label} className="grid gap-1 py-4 sm:grid-cols-[140px_1fr] sm:gap-6">
                  <dt className="font-semibold">{n.label}</dt>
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
