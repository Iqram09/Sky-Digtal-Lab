"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { heroWide } from "@/content/media";
import { cn } from "@/lib/utils";

type Connection = { saveData?: boolean; effectiveType?: string };

/** Visitors who asked for less data or less motion, or are on a 2G link, keep the still. */
function wantsFilm() {
  const connection = (navigator as Navigator & { connection?: Connection }).connection;
  return (
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
    !window.matchMedia("(prefers-reduced-data: reduce)").matches &&
    !connection?.saveData &&
    !/2g/.test(connection?.effectiveType ?? "")
  );
}

/**
 * The background film. The poster underneath is the page's real picture: this
 * requests nothing until the page has loaded, fades in only once frames are
 * playing, and on any failure simply never appears.
 */
export default function HeroFilm({
  desktop,
  mobile,
  className,
  buttonClassName,
}: {
  desktop: string;
  mobile: string;
  className?: string;
  buttonClassName?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const visibleRef = useRef(true);

  const sync = useCallback(() => {
    const video = ref.current;
    // Not `currentSrc`: the browser fills that in a moment after `src` is set.
    if (!video?.getAttribute("src")) return;
    if (pausedRef.current || !visibleRef.current || document.hidden) video.pause();
    // Autoplay can be refused (low power mode, for one). The poster stays up.
    else video.play().catch(() => setPlaying(false));
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || !wantsFilm()) return;

    const wide = window.matchMedia(heroWide);
    const load = () => {
      const next = wide.matches ? desktop : mobile;
      if (video.getAttribute("src") === next) return;
      setReady(false);
      video.src = next;
      sync();
    };
    // One screen down the hero is cut away, though still technically on screen.
    const observer = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    const onScroll = () => {
      const visible = window.scrollY < window.innerHeight * 0.95;
      if (visible === visibleRef.current) return;
      visibleRef.current = visible;
      sync();
    };

    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });
    wide.addEventListener("change", load);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("load", load);
      wide.removeEventListener("change", load);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("scroll", onScroll);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, [desktop, mobile, sync]);

  return (
    <>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
        tabIndex={-1}
        disablePictureInPicture
        // A first attempt can be turned down for a moment; ask again once there are frames to show.
        onCanPlay={sync}
        onPlaying={() => {
          setPlaying(true);
          setReady(true);
        }}
        onError={() => {
          setPlaying(false);
          setReady(false);
        }}
        className={cn(
          "hero-media absolute inset-0 h-full w-full transition-opacity duration-1000",
          ready ? "opacity-100" : "opacity-0",
          className
        )}
      />
      {ready && (playing || paused) ? (
        <button
          type="button"
          onClick={() => {
            pausedRef.current = !pausedRef.current;
            setPaused(pausedRef.current);
            sync();
          }}
          className={cn("z-10 flex h-11 w-11 cursor-pointer items-center justify-center text-white", buttonClassName)}
        >
          <span className="sr-only">{paused ? "Play background film" : "Pause background film"}</span>
          <svg viewBox="0 0 16 16" aria-hidden className="w-4 fill-current">
            {paused ? <path d="M4 2.5v11l9-5.5z" /> : <path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z" />}
          </svg>
        </button>
      ) : null}
    </>
  );
}
