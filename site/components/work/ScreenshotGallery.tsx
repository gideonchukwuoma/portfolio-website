import { projectScreenshots, type CaseStudyMeta } from "@/lib/content";
import { Phone } from "@/components/ui/Phone";

export function ScreenshotGallery({ study, compact = false }: { study: CaseStudyMeta; compact?: boolean }) {
  const screens = projectScreenshots[study.slug];
  if (!screens?.length) return null;
  const title = `${study.title} screenshots`;
  const gallery = (
    <ul className="screen-reel" tabIndex={0} aria-label={title}>
      {screens.map((shot) => (
        <li key={`${shot.app}/${shot.id}`}>
          <figure className="screen-reel-frame">
            <Phone shot={shot} decorative sizes="168px" />
            <figcaption>{shot.alt}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );

  return compact ? (
    <details className="screen-disclosure animated-disclosure">
      <summary>Browse {screens.length} screenshots <span className="sr-only">of {study.title}</span></summary>
      {gallery}
    </details>
  ) : (
    <section className="container-site pb-16" aria-labelledby="project-screenshots-title">
      <h2 className="t-h2 mb-6" id="project-screenshots-title">App screenshots</h2>
      {gallery}
    </section>
  );
}
