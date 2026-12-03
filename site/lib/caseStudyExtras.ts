import "server-only";
import fs from "node:fs";
import path from "node:path";

/**
 * Pulls card visuals for imageless case studies straight from John's MDX, so the card never says
 * anything the case study doesn't.
 */
function source(slug: string): string {
  try {
    return fs.readFileSync(path.join(process.cwd(), "content", "work", `${slug}.mdx`), "utf8");
  } catch {
    return "";
  }
}

/** First `<Code … approved={true}>` block. Unapproved code is never pulled onto the homepage. */
export function firstApprovedCode(slug: string, maxLines = 10): { lang: string; code: string } | null {
  const m = /<Code\s+lang="([\w-]+)"\s+approved=\{true\}>\s*```[\w-]*\n([\s\S]*?)```/.exec(source(slug));
  if (!m) return null;
  const lines = (m[2] ?? "").replace(/\s+$/, "").split("\n");
  const code = lines.length > maxLines ? [...lines.slice(0, maxLines), "  // …"].join("\n") : lines.join("\n");
  return { lang: m[1] ?? "code", code };
}

/** The numbered flow list ("1. **Rider** picks …"), as actor + action. */
export function flowSteps(slug: string): { actor: string; action: string }[] {
  const out: { actor: string; action: string }[] = [];
  const re = /^\d+\.\s+\*\*(.+?)\*\*\s+(.+)$/gm;
  let m: RegExpExecArray | null;
  const src = source(slug);
  while ((m = re.exec(src))) {
    const action = (m[2] ?? "").replace(/\*/g, "").split(/,| with | then /)[0]!.trim().replace(/\.$/, "");
    out.push({ actor: m[1] ?? "", action });
  }
  return out;
}
