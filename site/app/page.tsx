import { anatomy, anatomySection, caseStudies } from "@/lib/content";
import { Headline } from "@/components/ui/Headline";
import { Hero } from "@/components/hero/Hero";
import { Anatomy } from "@/components/anatomy/Anatomy";
import { Phone, Screenshot } from "@/components/ui/Phone";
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
          title={<Headline headline={anatomySection.headline} title={anatomySection.title} />}
          intro={anatomySection.intro}
          layers={anatomy}
          phone={<Phone shot={heroShot} decorative sizes="300px" shadow="none" />}
          screen={<Screenshot shot={heroShot} decorative sizes="(min-width: 768px) 700px, 100vw" />}
          snippets={anatomy.map((l) =>
            l.snippet ? <Code key={l.n} lang={l.snippet.lang} code={l.snippet.code} approved={l.snippet.approved} /> : null
          )}
        />
      ) : null}
      <div className="work-grid-backdrop">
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
      </div>
      <FloatingContact email={profile.email} />
    </>
  );
}
