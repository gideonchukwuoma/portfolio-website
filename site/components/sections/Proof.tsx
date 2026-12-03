import { proof } from "@/lib/content";
import { present } from "@/lib/todo";

/** SPEC §5.6: a stat row divided by hairlines; it rises out of the page in light mode like the work cards. */
export function Proof() {
  const items = proof.filter((p) => present(p.value) && present(p.label));
  if (!items.length) return null;
  return (
    <section aria-labelledby="proof-title" className="pb-8 lg:pb-12">
      <h2 id="proof-title" className="sr-only">
        At a glance
      </h2>
      <div className="container-site">
        <dl className="proof work-card rise" data-reveal="">
          {items.map((p) => (
            <div key={p.label} className="flex flex-col gap-2">
              <dt className="t-mono order-2 text-content-2">{p.label}</dt>
              <dd className="t-h3 order-1">{p.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
