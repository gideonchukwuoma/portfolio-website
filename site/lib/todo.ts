/** A content value that is still missing. See CONTRACT.md rule 1. */
export function isTodo(v: unknown): v is `TODO:${string}` {
  return typeof v === "string" && v.trimStart().startsWith("TODO:");
}

export const isProd = process.env.NODE_ENV === "production";

/** Returns the value unless it's a TODO. In production TODOs become `undefined`; in dev they pass through so they can be flagged. */
export function shown<T>(v: T): T | undefined {
  if (isTodo(v)) return isProd ? undefined : v;
  return v;
}

/** True when a value should render at all (non-empty and not a TODO in production). */
export function present(v: unknown): boolean {
  if (v === null || v === undefined || v === "") return false;
  return !(isTodo(v) && isProd);
}
