import { testimonials, type Testimonial } from "@/lib/content";
import { isProd, isTodo, present } from "@/lib/todo";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

function Card({ t }: { t: Testimonial }) {
  const title = present(t.title) ? t.title : null;
  return (
    <figure className="lit flex h-full flex-col justify-between gap-8 p-6 lg:p-8">
      <blockquote className="text-[1.125rem] leading-relaxed lg:text-[1.1875rem]">
        <p>“{t.quote}”</p>
      </blockquote>
      <figcaption>
        <p className="font-semibold">{t.name}</p>
        <p className="text-[0.9375rem] text-content-2">
          {title ? <span className={isTodo(title) ? "dev-todo" : ""}>{title}</span> : null}
          {title && t.company ? ", " : null}
          {t.company ? (
            t.companyUrl ? (
              <a href={t.companyUrl} className="link" target="_blank" rel="noopener noreferrer">
                {t.company}
              </a>
            ) : (
              t.company
            )
          ) : null}
        </p>
        {!isProd && t.todo ? <p className="dev-todo mt-3 text-[0.8125rem]">{t.todo}</p> : null}
      </figcaption>
    </figure>
  );
}

export function Testimonials() {
  if (!testimonials.length) return null;
  const featured = testimonials.filter((t) => t.featured).slice(0, 4);
  const more = testimonials.filter((t) => !featured.includes(t));
  return (
    <Section id="testimonials" title="What people say">
      <ul className="grid gap-4 md:grid-cols-2 lg:gap-6">
        {featured.map((t, i) => (
          <Reveal as="li" key={t.name} delay={(i % 2) * 60}>
            <Card t={t} />
          </Reveal>
        ))}
      </ul>
      {more.length ? (
        <details className="group mt-8">
          <summary className="btn btn-secondary cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <span className="group-open:hidden">More testimonials ({more.length})</span>
            <span className="hidden group-open:inline">Fewer testimonials</span>
          </summary>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:gap-6">
            {more.map((t) => (
              <li key={t.name}>
                <Card t={t} />
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </Section>
  );
}
