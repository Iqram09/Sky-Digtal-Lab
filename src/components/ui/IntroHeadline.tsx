import { Children, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The page's own <h1>. Same movement as Headline, but driven by CSS alone so
 * it paints with the first frame and never waits for hydration.
 */
export default function IntroHeadline({
  children,
  className,
  delay = 0.05,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <h1 className={cn("headline", className)}>
      {Children.map(children, (line, index) => (
        <span className="line-mask">
          <span className="intro-line" style={{ "--delay": `${delay + index * 0.1}s` } as CSSProperties}>
            {line}
          </span>
        </span>
      ))}
    </h1>
  );
}
