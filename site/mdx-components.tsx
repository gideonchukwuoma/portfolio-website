import type { MDXComponents } from "mdx/types";
import { Shot, ShotRow, Callout, Step } from "@/components/mdx/MdxParts";
import { Code } from "@/components/ui/Code";

const components: MDXComponents = {
  Shot,
  ShotRow,
  Callout,
  Step,
  Code,
  a: ({ href = "", children, ...rest }) =>
    href.startsWith("http") ? (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    ) : (
      <a href={href} {...rest}>
        {children}
      </a>
    ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}

export { Shot, ShotRow, Callout, Step, Code };
