"use client";

import { Children, useRef, type CSSProperties, type ReactNode } from "react";
import { useRevealOnce } from "@/lib/useRevealOnce";
import { cn } from "@/lib/utils";

/*
 * The site's three entrances. Server and client render the same markup; the
 * hidden starting states live in globals.css and only apply when JavaScript is
 * running and motion is welcome.
 */

type RevealProps = {
  children: ReactNode;
  /** Seconds. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "p";
};

/** A short rise and fade, for text and small groups. */
export default function Reveal({ children, delay = 0, className, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  useRevealOnce(ref);
  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      data-reveal=""
      className={className}
      style={{ "--delay": `${delay}s` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

type HeadlineProps = {
  /**
   * One element per line; each rises from behind its own mask. Use <em> for the
   * serif. Wrap a mixed line in a <span>, not a fragment: server components
   * hand fragments over as separate children.
   */
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "p";
  id?: string;
  className?: string;
  delay?: number;
};

/** A large heading whose lines rise one after another. */
export function Headline({ children, as: Tag = "h2", id, className, delay = 0 }: HeadlineProps) {
  const ref = useRef<HTMLElement>(null);
  useRevealOnce(ref);
  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      id={id}
      data-lines=""
      className={cn("headline", className)}
      style={{ "--delay": `${delay}s` } as CSSProperties}
    >
      {Children.map(children, (line, index) => (
        <span className="line-mask" style={{ "--i": index } as CSSProperties}>
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

type RevealImageProps = { children: ReactNode; className?: string; delay?: number };

/**
 * Opens an image along the Sky diagonal. `className` sizes the window; the
 * child fills it.
 */
export function RevealImage({ children, className, delay = 0 }: RevealImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  useRevealOnce(ref);
  return (
    <div ref={ref} data-mask="" className={cn("relative", className)} style={{ "--delay": `${delay}s` } as CSSProperties}>
      <div className="mask-window relative h-full w-full overflow-hidden rounded-[inherit]">
        <div className="mask-inner relative h-full w-full">{children}</div>
      </div>
    </div>
  );
}
