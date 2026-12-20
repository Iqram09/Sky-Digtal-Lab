"use client";

import { useEffect, useRef } from "react";

/** The closing film: plays only while on screen, never with reduced motion. */
export default function ClosingFilm({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!video.getAttribute("src")) video.src = src;
        video.play().catch(() => {});
      } else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return <video ref={ref} muted playsInline preload="none" tabIndex={-1} className="absolute inset-0 h-full w-full object-cover" />;
}
