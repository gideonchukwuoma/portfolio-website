import { projects, type Shot } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Phone } from "@/components/ui/Phone";
import { Reveal } from "@/components/ui/Reveal";

const APPS: Shot["app"][] = ["payecards", "payecards-business", "wisperia", "benji", "benji-vendor", "benji-rider", "benji-crm"];

function toShot(key: string | undefined, alt: string): Shot | null {
  if (!key) return null;
  const [app, id] = key.split("/");
  if (!app || !id || !APPS.includes(app as Shot["app"])) return null;
  return { app: app as Shot["app"], id, alt };
}

export function Projects() {
  return (
    <Section id="projects" title="More work">
      <ul className="divide-y divide-hairline border-y border-hairline">
        {projects.map((p) => {
          const shot = toShot(p.image, p.imageAlt ?? `${p.name} app screen`);
          return (
            <Reveal as="li" key={p.name} className="grid gap-6 py-8 sm:grid-cols-[1fr_auto] sm:items-center lg:py-10">
              <div>
                <h3 className="t-h3">{p.name}</h3>
                <p className="measure mt-2 text-content-2">{p.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Stack">
                  {p.stack.map((t) => (
                    <li key={t} className="chip">
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex flex-wrap gap-x-5">
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} className="link inline-flex min-h-11 items-center" target="_blank" rel="noopener noreferrer">
                      {l.label}
                      <span className="sr-only"> for {p.name} (opens in a new tab)</span>
                    </a>
                  ))}
                </p>
              </div>
              {shot ? <Phone shot={shot} className="hidden w-[132px] sm:block" sizes="132px" /> : null}
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
