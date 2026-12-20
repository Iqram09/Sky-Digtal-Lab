"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { ScrollTrigger } from "@/lib/gsap";
import { setLenis, withLenis } from "@/lib/scroll";

/**
 * Takes the steps out of mouse-wheel scrolling so scroll-linked motion reads
 * as one movement. Touch, keyboard, scrollbar and reduced-motion visitors keep
 * the browser's own scrolling.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    let lenis: Lenis | undefined;

    const sync = () => {
      lenis?.destroy();
      lenis = undefined;
      if (query.matches) {
        lenis = new Lenis({ autoRaf: true, lerp: 0.14, anchors: true });
        lenis.on("scroll", ScrollTrigger.update);
      }
      setLenis(lenis);
    };
    sync();
    query.addEventListener("change", sync);
    return () => {
      query.removeEventListener("change", sync);
      lenis?.destroy();
      setLenis(undefined);
    };
  }, []);

  // Next.js has already placed the new page; drop any momentum left from the old one.
  useEffect(() => {
    withLenis((lenis) => lenis.scrollTo(window.scrollY, { immediate: true, force: true }));
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
