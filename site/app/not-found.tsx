import Link from "next/link";

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="container-site flex min-h-[80svh] flex-col justify-center pt-28">
      <p className="t-mono text-content-2">404</p>
      <h1 id="nf-title" className="t-h1 mt-4 max-w-[14ch]">
        This page isn&apos;t <span className="em-serif">here</span>.
      </h1>
      <p className="measure mt-6 text-content-2">The link may be old or mistyped. The work and contact details are on the home page.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-primary">
          Go to the home page
        </Link>
        <Link href="/#work" className="btn btn-secondary">
          See the work
        </Link>
      </div>
    </section>
  );
}
