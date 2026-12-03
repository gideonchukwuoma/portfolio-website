import { proof } from "@/lib/content";
import { present } from "@/lib/todo";
import { Reveal } from "@/components/ui/Reveal";

/** Real numbers only, in a mono stat row. */
export function Proof() {
  const items = proof.filter((p) => present(p.value) && present(p.label));
  if (!items.length) return null;
  return (
    <section aria-labelledby="proof-title" className="pb-8 lg:pb-12">
      <h2 id="proof-title" className="sr-only">
        At a glance
      </h2>
      <div className="container-site">
        <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {items.map((p, i) => (
            <Reveal key={p.label} delay={i * 50} className="rise panel-light flex flex-col gap-2 rounded-[var(--radius-card)] border border-hairline bg-surface p-5 lg:p-7">
              <dt className="order-2 text-[0.9375rem] text-content-2">{p.label}</dt>
              <dd className="order-1 font-mono text-[clamp(1.125rem,0.95rem+0.8vw,1.625rem)] font-medium tracking-tight">{p.value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
