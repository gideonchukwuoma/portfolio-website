import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import { profile } from "@/lib/content";

// Checked at build time (static page): hide the resume link until public/resume.pdf exists.
const hasResume = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));

const explore = [
  { href: "/", label: "Home" },
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

const linkClass = "inline-flex min-h-11 max-w-full items-center hover:text-accent";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer border-t border-hairline bg-surface pb-24 pt-12 md:pb-8 lg:pt-16">
      <div className="container-site grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-[2fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className={`${linkClass} gap-2 font-semibold`}>
            <span className="font-mono text-accent" aria-hidden="true">[G]</span>
            {profile.name}
          </Link>
          <p className="mt-1 max-w-[30ch] text-content-2">{profile.title} · {profile.location}</p>
          <a href={`mailto:${profile.email}`} className={`${linkClass} mt-3 break-all text-accent hover:underline`}>
            {profile.email}
          </a>
        </div>
        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="t-small mb-1 font-medium text-content-2">Explore</h2>
          <ul>
            {explore.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-elsewhere">
          <h2 id="footer-elsewhere" className="t-small mb-1 font-medium text-content-2">Elsewhere</h2>
          <ul>
            {[...profile.socials, ...profile.moreLinks].map(({ href, label }) => (
              <li key={href}>
                <a href={href} className={linkClass} rel="noopener me">
                  <span>{label} <span aria-hidden="true">↗</span></span>
                </a>
              </li>
            ))}
            {hasResume ? (
              <li>
                <Link href={profile.resumeHref} prefetch={false} className={linkClass}>
                  Resume (PDF)
                </Link>
              </li>
            ) : null}
          </ul>
          <p className="t-small mt-4 text-content-2">© {year} {profile.name}</p>
        </nav>
      </div>
      <div className="footer-wordmark-frame container-site mt-10 lg:mt-16" aria-hidden="true">
        <p className="footer-wordmark">{profile.name}</p>
      </div>
    </footer>
  );
}
