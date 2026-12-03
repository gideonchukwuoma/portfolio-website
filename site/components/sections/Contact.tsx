import { contactSection, profile } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { PointerArea } from "@/components/ui/PointerArea";
import { Headline } from "@/components/ui/Headline";
import { CopyEmail } from "./CopyEmail";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const formId = process.env.NEXT_PUBLIC_FORMSPREE_ID;
  return (
    <PointerArea as="section" id="contact" aria-labelledby="contact-title" className="section-y contact-stage">
      <div className="contact-orbits" aria-hidden="true" />
      <div className={`container-site grid gap-14 ${formId ? "lg:grid-cols-12 lg:gap-6" : ""}`}>
        <Reveal className={formId ? "lg:col-span-6" : ""}>
          <h2 id="contact-title" className="t-display max-w-[14ch]">
            <Headline headline={contactSection.headline} title={contactSection.title} />
          </h2>
          <p className="t-lead mt-6 max-w-[44ch] text-content-2">{contactSection.intro}</p>
          <div className="mt-10 flex flex-col items-start gap-3">
            <Button href={`mailto:${profile.email}`} magnetic>
              Email me
            </Button>
            <CopyEmail email={profile.email} />
            {profile.bookingUrl ? (
              <Button href={profile.bookingUrl} variant="secondary" external arrow>
                Book a 20-minute call
              </Button>
            ) : null}
          </div>
        </Reveal>
        {formId ? (
          <Reveal delay={80} className="relative lg:col-span-6 lg:col-start-7">
            <PointerArea className="contact-console">
              <h3 className="mb-6 text-[1.25rem] font-semibold">Or send a message</h3>
              <ContactForm formId={formId} email={profile.email} />
            </PointerArea>
          </Reveal>
        ) : null}
      </div>
    </PointerArea>
  );
}
