import { testimonials, type Testimonial } from "@/lib/content";
import { isProd, isTodo, present } from "@/lib/todo";
import { Section } from "@/components/ui/Section";

/** SPEC §5.3. A TODO title is dropped from the caption; the card stays. */
function Card({ t }: { t: Testimonial }) {
  const title = present(t.title) ? t.title : null;
  return (
    <figure className="lit flex h-full flex-col gap-6 p-6 lg:p-8">
      <span className="font-serif text-[56px] leading-[0.6] text-content-2" style={{ fontFamily: "var(--font-instrument), var(--font-serif)" }} aria-hidden="true">
        “
      </span>
      <blockquote className="t-lead flex-1">
        <p>{t.quote}</p>
      </blockquote>
      <figcaption>
        <p className="font-semibold">{t.name}</p>
        <p className="t-small text-content-2">
          {title ? <span className={isTodo(title) ? "dev-todo" : ""}>{title}</span> : null}
          {title && t.company ? " · " : null}
          {t.company ? (
            t.companyUrl ? (
              <a href={t.companyUrl} className="link" rel="noopener">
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
      {/* Mobile: a horizontal snap row, reachable by keyboard (SPEC §5.3). */}
      <div role="region" aria-label="Testimonials" tabIndex={0} className="t-scroller rounded-[var(--radius-card)] md:grid md:grid-cols-2 md:gap-6">
        {featured.map((t) => (
          <Card key={t.name} t={t} />
        ))}
      </div>
      {more.length ? (
        <details className="group mt-8">
          <summary className="btn btn-secondary cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            <span className="btn-label">
              <span className="group-open:hidden">More testimonials ({more.length})</span>
              <span className="hidden group-open:inline">Fewer testimonials</span>
            </span>
          </summary>
          <ul className="mt-6 grid gap-4 md:grid-cols-2 md:gap-6">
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
