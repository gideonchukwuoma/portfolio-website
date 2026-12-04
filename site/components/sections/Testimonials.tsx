import { testimonials, type Testimonial } from "@/lib/content";
import { isProd, isTodo, present } from "@/lib/todo";
import { Section } from "@/components/ui/Section";
import { TestimonialStack } from "./TestimonialStack";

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
  const ordered = [...testimonials].sort((first, second) => Number(second.featured) - Number(first.featured));
  return (
    <Section id="testimonials" className="testimonial-grid-backdrop" title="What people say">
      <TestimonialStack cards={ordered.map((t) => ({
        name: t.name,
        card: <Card t={t} />,
        text: [present(t.title) ? t.title : "", t.company, t.quote].filter(Boolean).join("\n"),
      }))} />
    </Section>
  );
}
