type H = { before: string; emphasis: string; after: string };

/** Roman headline with one italic-serif emphasis (SPEC §0). Accepts a plain title too. */
export function Headline({ headline, title }: { headline?: H; title?: string }) {
  if (headline) {
    return (
      <>
        {headline.before}
        <span className="em-serif">{headline.emphasis}</span>
        {headline.after}
      </>
    );
  }
  return <>{title}</>;
}
