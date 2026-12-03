import { profile } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { CopyEmail } from "./CopyEmail";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const formId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
  return (
    <section id="contact" aria-labelledby="contact-title" className="py-24 lg:py-40">
      <div className={`container-site grid gap-14 ${formId ? "lg:grid-cols-[1.1fr_1fr] lg:gap-20" : ""}`}>
        <Reveal>
          <h2 id="contact-title" className="t-h1 max-w-[14ch]">
            Let&apos;s build something people <span className="em-serif">trust</span>.
          </h2>
          <p className="measure mt-6 text-[1.1875rem] text-content-2">
            The fastest way to reach Gideon is email. {profile.location}, {profile.timezone}.
          </p>
          <p className="mt-8">
            <a href={`mailto:${profile.email}`} className="link break-all text-[clamp(1.25rem,1rem+1.4vw,2rem)] font-medium">
              {profile.email}
            </a>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={`mailto:${profile.email}`}>Email me</Button>
            <CopyEmail email={profile.email} />
            {profile.bookingUrl ? (
              <Button href={profile.bookingUrl} variant="secondary" external>
                Book a 20-minute call
              </Button>
            ) : null}
          </div>
        </Reveal>
        {formId ? (
          <Reveal delay={80} className="relative">
            <h3 className="mb-6 text-[1.125rem] font-semibold">Or send a message</h3>
            <ContactForm formId={formId} email={profile.email} />
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
