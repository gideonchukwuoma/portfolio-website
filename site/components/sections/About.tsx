import { profile } from "@/lib/content";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  const [firstName, ...surname] = profile.name.split(" ");
  return (
    <section id="about" aria-labelledby="about-title" data-theme="dark" className="section-dark about-stage">
      <div className="about-portrait">
        <Image
          src="/images/gideon-cutout-960.webp"
          alt={`${profile.name}, portrait`}
          width={960}
          height={1200}
          sizes="(min-width: 1600px) 1120px, 70vw"
        />
      </div>
      <div className="container-site">
        <div className="about-copy mx-auto max-w-[42rem]">
          <Reveal>
            <header className="about-identity">
              <p className="t-mono text-content-2">About</p>
              <h2 id="about-title" aria-label={profile.name}>
                <span aria-hidden="true">{firstName}</span>{" "}
                <span aria-hidden="true">{surname.join(" ")}</span>
              </h2>
              <p className="t-lead text-content-2">{profile.title}</p>
            </header>
            <div className="mt-9 space-y-4 text-content-2">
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
