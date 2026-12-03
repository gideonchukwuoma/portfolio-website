/**
 * Schematics on the anatomy's rear planes (02 State, 03 Services, 04 Delivery), drawn as compact rows so each
 * fits the band of its plane that stays exposed when the stack is fully separated (anchored to the plane's
 * bottom edge). Every label comes from the verified facts in docs/CONTRACT.md ("Facts about Payecards code"):
 * the shape of the architecture, no employer code.
 */
const SERVICES = ["Wallets", "Account", "Dashboard", "Transactions", "Cards", "Quick transfer", "Navigation", "Localization"];

const To = () => <span className="schem-muted">→</span>;

export function StateSchematic() {
  return (
    <div className="schem">
      <p className="schem-label">02 · State</p>
      <div className="schem-row">
        <span className="schem-box">HomeView</span>
        <To />
        <span className="schem-box schem-box-accent">HomeViewModel</span>
      </div>
      <div className="flex flex-wrap gap-[1.4cqw]">
        {SERVICES.map((s) => (
          <span key={s} className="schem-chip">
            {s}
          </span>
        ))}
      </div>
      <div className="schem-row">
        <span className="schem-box">isBusy</span>
        <To />
        <span>one shimmer</span>
      </div>
    </div>
  );
}

export function ServicesSchematic() {
  const rows: { k: string; steps: string[] }[] = [
    { k: "REST", steps: ["Future.wait", "~11 requests", "one busy state"] },
    { k: "Push", steps: ["FCM refresh", "refreshQuietly()"] },
    { k: "KYC", steps: ["retake", "deleteMany(files)", "notify"] },
  ];
  return (
    <div className="schem">
      <p className="schem-label">03 · Services</p>
      {rows.map((r) => (
        <div key={r.k} className="schem-row">
          <span className="schem-box schem-key">{r.k}</span>
          {r.steps.map((s, i) => (
            <span key={s} className="inline-flex items-center gap-x-[1.6cqw]">
              {i > 0 ? <To /> : null}
              <span className={s.startsWith("delete") ? "text-accent" : ""}>{s}</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

export function DeliverySchematic() {
  return (
    <div className="schem">
      <p className="schem-label">04 · Delivery</p>
      <div className="schem-row">
        <span className="schem-box">Release build</span>
        <To />
        <span className="schem-box">App Store</span>
        <span className="schem-box">Google Play</span>
      </div>
      <div className="schem-row">
        <span className="schem-box schem-box-accent">Shorebird patch</span>
        <To />
        <span>Dart fix over the air</span>
      </div>
    </div>
  );
}

export const schematics = [null, StateSchematic, ServicesSchematic, DeliverySchematic] as const;
