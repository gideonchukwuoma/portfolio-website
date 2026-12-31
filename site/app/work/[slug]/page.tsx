import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy, loadCaseStudyBody, type CaseStudyMeta } from "@/lib/content";
import { ScreenshotGallery } from "@/components/work/ScreenshotGallery";
import { WorkVisual } from "@/components/work/WorkVisual";
import { useMDXComponents } from "@/mdx-components";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  const title = `${cs.title} case study`;
  return {
    title,
    description: cs.summary,
    alternates: { canonical: `/work/${cs.slug}` },
    openGraph: { title, description: cs.summary, url: `/work/${cs.slug}`, type: "article" },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();
  const Body = await loadCaseStudyBody(cs.slug as CaseStudyMeta["slug"]);
  const i = caseStudies.findIndex((c) => c.slug === cs.slug);
  const next = caseStudies[(i + 1) % caseStudies.length]!;
  // eslint-disable-next-line react-hooks/rules-of-hooks -- plain function returning a static map
  const components = useMDXComponents();
  const { before, emphasis, after } = cs.headline;

  const spec: [string, string | undefined][] = [
    ["Role", cs.role],
    ["Client", cs.client],
    ["Publisher", cs.publisher],
    ["Period", cs.period],
    ["Platforms", cs.platforms.join(", ")],
  ];

  return (
    <article key={cs.slug} className="case-study-page">
      <header className="container-site pb-12 pt-32 lg:pt-40">
        <Link href="/#work" scroll={false} className="link inline-flex min-h-11 items-center">
          <span aria-hidden="true">←&nbsp;</span>All work
        </Link>
        <p className="t-mono mt-8 text-content-2">{cs.title}</p>
        <h1 className="t-display mt-4 max-w-[18ch]">
          {before}
          <span className="em-serif">{emphasis}</span>
          {after}
        </h1>
        <p className="measure mt-6 text-[1.1875rem] text-content-2 lg:text-[1.3125rem]">{cs.summary}</p>
        <dl className="mt-10 grid gap-x-10 gap-y-5 border-y border-hairline py-6 sm:grid-cols-2 lg:grid-cols-4">
          {spec
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <div key={k}>
                <dt className="t-mono text-content-2">{k}</dt>
                <dd className="mt-1">{v}</dd>
              </div>
            ))}
        </dl>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
          {cs.stack.map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        {cs.links.length ? (
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
            {cs.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="link inline-flex min-h-11 items-center" target="_blank" rel="noopener noreferrer">
                  {l.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </header>

      <div className="case-study-visual container-site flex justify-center py-12 lg:py-20" data-float-root="">
        <WorkVisual study={cs} size="page" />
      </div>

      <ScreenshotGallery study={cs} />

      <div className="prose-cs container-site pb-16 lg:pb-24">
        <Body components={components} />
      </div>

      <nav aria-label="Next case study" className="container-site pb-24 lg:pb-40">
        <Link href={`/work/${next.slug}`} scroll={false} className="lit group block p-8 lg:p-12">
          <span className="t-mono text-content-2">Next case study</span>
          <span className="t-h2 mt-3 block">
            {next.title}
            <span aria-hidden="true"> →</span>
          </span>
          <span className="mt-3 block text-content-2">{next.summary}</span>
        </Link>
      </nav>
    </article>
  );
}
