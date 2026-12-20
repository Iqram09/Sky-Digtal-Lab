import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Which way the arrow points. `up` (↗) leaves the section, `down` (↓) stays on the page. */
  arrow?: "up" | "down";
};

/** The site's standard action: text, a small arrow and an underline that redraws on hover. */
export default function ArrowLink({ href, children, className, arrow = "up" }: ArrowLinkProps) {
  const external = /^https?:\/\//.test(href);
  const classes = cn("inline-flex min-h-11 items-center text-body font-semibold tracking-[-0.02em]", className);
  const content = (
    <span className="link-line">
      {children}{" "}
      <span aria-hidden className={cn("arrow", arrow === "down" && "arrow-down")}>
        {arrow === "down" ? "↓" : "↗"}
      </span>
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </span>
  );

  if (external || href.startsWith("#") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
