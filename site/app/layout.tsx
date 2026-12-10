import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import "@/styles/phase-d.css";
import { profile } from "@/lib/content";
import { siteTitle, siteUrl } from "@/lib/site";
import { GlassNav } from "@/components/ui/GlassNav";
import { Footer } from "@/components/sections/Footer";
import { ClientRuntime } from "@/components/ClientRuntime";
import { ScrollTop } from "@/components/ui/ScrollTop";
import { Support } from "@/components/support/Support";
import { Analytics } from "@vercel/analytics/next";

// Instrument Serif italic, self-hosted from @fontsource (no network font calls).
const instrument = localFont({
  src: "../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
  style: "italic",
  weight: "400",
  variable: "--font-instrument",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const description = profile.positioning;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: "%s — Gideon Chukwuoma" },
  description,
  applicationName: profile.name,
  authors: [{ name: profile.name, url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title: siteTitle,
    description,
  },
  // The image comes from app/opengraph-image.tsx (built statically).
  twitter: { card: "summary_large_image", title: siteTitle, description },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F5F7" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0F12" },
  ],
};

// Runs before paint: marks JS as available and applies a saved manual theme without a flash.
const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme');if(t==='light'||t==='dark')d.setAttribute('data-theme',t)}catch(e){}})();`;

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.fullName,
  jobTitle: profile.title,
  url: siteUrl,
  image: `${siteUrl}/images/gideon-960.webp`,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Enugu", addressCountry: "NG" },
  sameAs: profile.socials.map((s) => s.href),
  knowsAbout: ["Flutter", "Dart", "Android", "iOS", "Mobile payments", "Fintech"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrument.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <GlassNav email={profile.email} name={profile.name} />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <ClientRuntime />
        <ScrollTop />
        <Support email={profile.email} />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
