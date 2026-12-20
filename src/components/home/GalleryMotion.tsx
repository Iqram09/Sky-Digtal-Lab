"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap, motionOkDesktop } from "@/lib/gsap";

/**
 * Gives the gallery its depth: every `[data-drift]` inside travels its own
 * distance (px, either side of centre) as the section scrolls past. The further
 * forward a layer sits, the further it moves.
 */
export default function GalleryMotion({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add(
      motionOkDesktop,
      () => {
        gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((layer) => {
          const distance = Number(layer.dataset.drift);
          gsap.fromTo(
            layer,
            { y: distance },
            { y: -distance, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } }
          );
        });
      },
      root
    );
    return () => mm.revert();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
