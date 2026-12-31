import { projects } from "@/lib/content";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

export function Projects() {
  if (!projects.length) return null;

  return (
    <Section id="projects" title="More work">
      <ul className="divide-y divide-hairline border-y border-hairline">
        {projects.map((project) => (
          <Reveal as="li" key={project.name}>
            <details className="animated-disclosure project-panel group/project">
              <summary className="grid min-h-16 cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-[var(--radius-control)] px-3 py-4 hover:bg-surface-raised sm:px-6 [&::-webkit-details-marker]:hidden">
                <span className="project-summary">
                  <span className="project-art" aria-hidden="true"><i /><i /><i /></span>
                  <span>
                    <span className="t-h3 block">{project.name}</span>
                    {project.year ? <span className="t-small text-content-2">{project.year}</span> : null}
                    {project.publisher ? <span className="t-small block text-content-2">Published under {project.publisher}</span> : null}
                    <span className="mt-2 flex flex-wrap gap-2">
                      {project.stack.slice(0, 3).map((technology) => <span key={technology} className="chip">{technology}</span>)}
                    </span>
                  </span>
                </span>
                <span aria-hidden="true" className="text-2xl text-accent transition-transform group-open/project:rotate-45 motion-reduce:transition-none">
                  +
                </span>
              </summary>
              <div className="px-3 pb-5 sm:px-6">
                <p className="measure text-content-2">{project.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Stack">
                  {project.stack.map((technology) => <li key={technology} className="chip">{technology}</li>)}
                </ul>
                <p className="mt-3 flex flex-wrap gap-x-5">
                  {project.links.map((link) => (
                    <a key={link.href} href={link.href} className="link inline-flex min-h-11 items-center" target="_blank" rel="noopener noreferrer">
                      {link.label}
                      <span className="sr-only"> for {project.name} (opens in a new tab)</span>
                    </a>
                  ))}
                </p>
              </div>
            </details>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
