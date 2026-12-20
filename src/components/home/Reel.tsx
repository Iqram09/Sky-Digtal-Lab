"use client";

import { useRef } from "react";
import { useDialog } from "@/lib/useDialog";

/** "Play reel" and the fullscreen player it opens. Rendered only when the reel exists. */
export default function Reel({ src }: { src: string }) {
  const { ref, show, hide } = useDialog(350);
  const videoRef = useRef<HTMLVideoElement>(null);

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    // Nothing is requested until the reel is asked for.
    if (!video.getAttribute("src")) video.src = src;
    show();
    video.play().catch(() => {});
  };

  const close = () => {
    videoRef.current?.pause();
    hide();
  };

  return (
    <>
      <button
        type="button"
        onClick={play}
        aria-haspopup="dialog"
        className="group flex min-h-11 cursor-pointer items-center gap-4 text-body font-semibold tracking-[-0.02em]"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-current transition-colors duration-300 group-hover:bg-white group-hover:text-ink">
          <svg viewBox="0 0 16 16" aria-hidden className="ml-0.5 w-3.5 fill-current">
            <path d="M3 1.5v13L14 8z" />
          </svg>
        </span>
        Play reel
      </button>

      <dialog
        ref={ref}
        data-state="closed"
        data-lenis-prevent
        aria-label="Showreel"
        onClose={() => videoRef.current?.pause()}
        className="reel-dialog surface-dark bg-background"
      >
        <div className="relative flex h-full items-center justify-center">
          {/* The reel has no speech, so there is no captions track. */}
          <video ref={videoRef} controls playsInline preload="none" className="max-h-full w-full" />
          <button
            type="button"
            onClick={close}
            className="absolute right-(--spacing-gutter) top-4 flex min-h-11 cursor-pointer items-center bg-ink/70 px-4 text-small font-medium md:top-6"
          >
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
