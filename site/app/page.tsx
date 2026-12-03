import { anatomy, caseStudies } from "@/lib/content";
import { Hero } from "@/components/hero/Hero";
import { Anatomy } from "@/components/anatomy/Anatomy";
import { Phone } from "@/components/ui/Phone";
import { Code } from "@/components/ui/Code";
import { Work } from "@/components/sections/Work";
import { Proof } from "@/components/sections/Proof";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Certifications } from "@/components/sections/Certifications";
import { Projects } from "@/components/sections/Projects";
import { About } from "@/components/sections/About";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";
import { FloatingContact } from "@/components/sections/FloatingContact";
import { profile } from "@/lib/content";

export default function Home() {
  const heroShot = caseStudies.find((c) => c.slug === "payecards")?.cover[0];
  return (
    <>
      <Hero />
      {heroShot ? (
        <Anatomy
          title={
            <>
              Inside a <span className="em-serif">Payecards</span> screen.
            </>
          }
          layers={anatomy}
          phone={<Phone shot={heroShot} decorative sizes="300px" />}
          snippets={anatomy.map((l) =>
            l.snippet ? <Code key={l.n} lang={l.snippet.lang} code={l.snippet.code} approved={l.snippet.approved} /> : null
          )}
        />
      ) : null}
      <Work />
      <Proof />
      <Experience />
      <Education />
      <Skills />
      <Certifications />
      <Projects />
      <About />
      <Testimonials />
      <Contact />
      <FloatingContact email={profile.email} />
    </>
  );
}
