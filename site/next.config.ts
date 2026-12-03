import type { NextConfig } from "next";
import fs from "node:fs";
import path from "node:path";
import createMDX from "@next/mdx";

// /resume → the web-safe PDF when it exists, otherwise to the Experience section (never a 404).
// Decided at build time: public/ isn't part of the server bundle on Vercel.
const hasResume = fs.existsSync(path.join(process.cwd(), "public", "resume.pdf"));

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/resume", destination: hasResume ? "/resume.pdf" : "/#experience", permanent: false }];
  },
};

export default createMDX({})(nextConfig);
