"use client";

import { useEffect, useRef } from "react";

/** A silent screen recording that plays while its project cover is hovered or focused. */
export default function PreviewFilm({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    const cover = video?.closest("a");
    if (!video || !cover || window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;

    const play = () => {
      if (!video.getAttribute("src")) video.src = src;
      video.play().catch(() => {});
    };
    const stop = () => video.pause();
    cover.addEventListener("pointerenter", play);
    cover.addEventListener("pointerleave", stop);
    cover.addEventListener("focus", play);
    cover.addEventListener("blur", stop);
    return () => {
      cover.removeEventListener("pointerenter", play);
      cover.removeEventListener("pointerleave", stop);
      cover.removeEventListener("focus", play);
      cover.removeEventListener("blur", stop);
    };
  }, [src]);

  return <video ref={ref} muted loop playsInline preload="none" tabIndex={-1} className="absolute inset-0 h-full w-full object-cover object-top" />;
}
