import Link from "next/link";
import fs from "node:fs";
import path from "node:path";
import { profile } from "@/lib/content";

// Checked at build time (static page): hide the resume link until public/resume.pdf exists.
const hasResume = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer border-t border-hairline py-12 pb-28 md:pb-12">
      <div className="container-site">
        <p className="footer-wordmark" data-name={profile.name} aria-hidden="true">{profile.name}</p>
      </div>
      <div className="container-site flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {[...profile.socials, ...profile.moreLinks].map((s) => (
              <li key={s.href}>
                <a href={s.href} className="inline-flex min-h-11 items-center text-content-2 hover:text-content" rel="noopener me">
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center text-content-2 hover:text-content">
                Email
              </a>
            </li>
            {hasResume ? (
            <li>
              <Link href={profile.resumeHref} prefetch={false} className="inline-flex min-h-11 items-center text-content-2 hover:text-content">
                Resume (PDF)
              </Link>
            </li>
            ) : null}
          </ul>
        </nav>
        <p className="text-[0.9375rem] text-content-2">
          © {year} {profile.name}
        </p>
      </div>
    </footer>
  );
}
