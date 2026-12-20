"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, motionOkDesktop } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/**
 * Moves its content a few percent against the scroll. The child is scaled up
 * just enough that its edges never show, so the parent must clip it.
 */
export default function Parallax({
  children,
  amount = 7,
  className,
}: {
  children: ReactNode;
  /** Travel either side of centre, in percent of the element's height. */
  amount?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const mm = gsap.matchMedia();
    mm.add(motionOkDesktop, () => {
      gsap.fromTo(
        element,
        { yPercent: -amount, scale: 1 + (amount * 2) / 100 },
        {
          yPercent: amount,
          scale: 1 + (amount * 2) / 100,
          ease: "none",
          scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: true },
        }
      );
    });
    return () => mm.revert();
  }, [amount]);

  return (
    <div ref={ref} className={cn("relative h-full w-full", className)}>
      {children}
    </div>
  );
}
