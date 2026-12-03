import { certifications } from "@/lib/content";
import { month } from "@/lib/format";
import { Section } from "@/components/ui/Section";

/** Omitted entirely when there are none (brief §7.9). */
export function Certifications() {
  if (!certifications.length) return null;
  return (
    <Section id="certifications" title="Certifications & licenses">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c) => (
          <li key={c.name + c.issued} className="lit flex flex-col gap-2 p-6">
            <p className="t-mono text-content-2">{c.issuer}</p>
            <h3 className="text-[1.125rem] font-semibold">{c.name}</h3>
            <p className="text-content-2">
              Issued {month(c.issued)}
              {c.expires ? ` · Expires ${month(c.expires)}` : ""}
            </p>
            <a href={c.verifyUrl} className="link mt-auto inline-flex min-h-11 items-center" target="_blank" rel="noopener noreferrer">
              Verify<span className="sr-only"> {c.name} (opens in a new tab)</span>
              <span aria-hidden="true">&nbsp;↗</span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
