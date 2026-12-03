import { NextResponse } from "next/server";

/** /resume → the web-safe PDF (no phone number). The file is supplied separately as public/resume.pdf. */
export function GET(request: Request) {
  return NextResponse.redirect(new URL("/resume.pdf", request.url), 307);
}
