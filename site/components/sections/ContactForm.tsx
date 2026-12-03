"use client";
import { useId, useState, type FormEvent } from "react";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(d: { name: string; email: string; message: string }): Errors {
  const e: Errors = {};
  if (!d.name.trim()) e.name = "Enter your name.";
  if (!d.email.trim()) e.email = "Enter your email address so Gideon can reply.";
  else if (!EMAIL_RE.test(d.email.trim())) e.email = "Enter an email address like name@example.com.";
  if (d.message.trim().length < 10) e.message = "Write a message of at least 10 characters.";
  return e;
}

/** Formspree form with inline validation, a honeypot and an inline success/error state (no alerts). */
export function ContactForm({ formId, email }: { formId: string; email: string }) {
  const uid = useId();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);

  function read(form: HTMLFormElement) {
    const f = new FormData(form);
    return { name: String(f.get("name") ?? ""), email: String(f.get("email") ?? ""), message: String(f.get("message") ?? "") };
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = read(form);
    const errs = validate(data);
    setErrors(errs);
    setTouched(true);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    if ((new FormData(form).get("_gotcha") as string | null)?.length) {
      setStatus("sent"); // bots get a quiet success
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="lit p-6 lg:p-8">
        <p className="text-[1.25rem] font-semibold">Message sent.</p>
        <p className="mt-2 text-content-2">Thanks. Gideon will reply to the email address you gave.</p>
        <button type="button" className="link mt-4 min-h-11" onClick={() => setStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  const field = (name: keyof Errors, label: string, el: "input" | "textarea", type = "text", autoComplete?: string) => {
    const id = `${uid}-${name}`;
    const err = touched ? errors[name] : undefined;
    const common = {
      id,
      name,
      required: true,
      "aria-invalid": err ? true : undefined,
      "aria-describedby": err ? `${id}-err` : undefined,
      onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        if (touched) setErrors(validate(read(e.currentTarget.form!)));
      },
      className:
        "w-full rounded-[var(--radius-control)] border border-border bg-surface-raised px-4 py-3 text-content placeholder:text-content-2 aria-[invalid=true]:border-negative",
    };
    return (
      <div>
        <label htmlFor={id} className="mb-2 block font-medium">
          {label}
        </label>
        {el === "input" ? <input type={type} autoComplete={autoComplete} {...common} /> : <textarea rows={5} {...common} />}
        {/* The error line always reserves its space: validating on blur must never move the submit button
            between mousedown and mouseup (that swallowed clicks). */}
        <p id={`${id}-err`} className="form-error mt-2 min-h-[1.5rem] text-[0.9375rem] leading-6">
          {err ?? ""}
        </p>
      </div>
    );
  };

  return (
    <form
      // Works before hydration / without JS too: a native POST straight to Formspree.
      action={`https://formspree.io/f/${formId}`}
      method="post"
      onSubmit={onSubmit}
      noValidate
      className="space-y-3"
      aria-describedby={`${uid}-what`}
    >
      {field("name", "Name", "input", "text", "name")}
      {field("email", "Email", "input", "email", "email")}
      {field("message", "Message", "textarea")}
      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p id={`${uid}-what`} className="text-[0.9375rem] text-content-2">
        Sending delivers your name, email and message to Gideon&apos;s inbox through Formspree, a form service.
      </p>
      {status === "error" ? (
        <p role="alert" className="form-error">
          The message didn&apos;t send. Check your connection and try again, or email {email} directly.
        </p>
      ) : null}
      <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
