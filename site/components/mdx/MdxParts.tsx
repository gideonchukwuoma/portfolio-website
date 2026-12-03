import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from "react";
import type { Shot as ShotT } from "@/lib/content";
import { Phone } from "@/components/ui/Phone";
import { MonoLabel } from "@/components/ui/MonoLabel";

type ShotProps = ShotT & { floatDelay?: number; inRow?: boolean };

/** A floating device in a case study (brief §6.8). Auto light/dark when a darkId exists. */
export function Shot({ app, id, darkId, alt, floatDelay = 0, inRow = false }: ShotProps) {
  const phone = (
    <Phone
      shot={{ app, id, darkId, alt }}
      float
      floatDelay={floatDelay}
      theme="auto"
      sizes="(min-width: 1024px) 280px, 45vw"
      className={inRow ? "w-full" : "w-[min(300px,70vw)]"}
    />
  );
  return inRow ? phone : <div className="my-12 flex justify-center">{phone}</div>;
}

/** Devices side by side, phase-offset 1.2s apart so they never bob in unison. */
export function ShotRow({ children }: { children: ReactNode }) {
  const items = Children.toArray(children).filter(isValidElement) as ReactElement<ShotProps>[];
  const n = items.length;
  const cols = n >= 4 ? "grid-cols-2 sm:grid-cols-4" : n === 3 ? "grid-cols-3" : "grid-cols-2";
  const max = n >= 4 ? "max-w-[960px]" : n === 3 ? "max-w-[820px]" : "max-w-[580px]";
  return (
    <div className={`not-prose my-14 grid ${cols} ${max} mx-auto items-end gap-x-[5%] gap-y-12`}>
      {items.map((el, i) => cloneElement(el, { floatDelay: i * 1.2, inRow: true, key: i }))}
    </div>
  );
}

export function Callout({ children }: { children: ReactNode }) {
  return (
    <aside className="my-10 max-w-[68ch] rounded-[var(--radius-card)] border border-hairline bg-surface-raised p-6 [&>p:last-child]:mb-0">
      {children}
    </aside>
  );
}

/** A numbered case-study step (01 Problem → 05 Outcome): the content really is a sequence. */
export function Step({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  const id = `step-${n}`;
  return (
    <section aria-labelledby={id} className="grid gap-4 border-t border-hairline py-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10 lg:py-16">
      <h2 id={id} className="lg:sticky lg:top-28 lg:self-start">
        <MonoLabel n={n}>{title}</MonoLabel>
      </h2>
      <div className="step-body min-w-0">{children}</div>
    </section>
  );
}
