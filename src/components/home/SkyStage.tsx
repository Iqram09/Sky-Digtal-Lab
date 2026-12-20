"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Star from "@/components/brand/Star";
import { gsap, motionOk, ScrollTrigger } from "@/lib/gsap";

const { clamp, interpolate } = gsap.utils;
const unit = (value: number) => clamp(0, 1, value);
const smooth = (value: number) => {
  const t = unit(value);
  return t * t * (3 - 2 * t);
};
const mix = (from: number, to: number, t: number) => from + (to - from) * t;
const starColour = interpolate("#ffffff", "#2149f5");

/** Where the star waits along the line before the visitor scrolls, 0–1. */
const REST = 0.922;
/** Scroll progress at which the star has become the section marker. */
const LANDED = 0.72;

/**
 * The signature transition. Over one screen of ordinary scrolling the fine line
 * under the hero steepens and climbs, cutting the picture away to the ivory
 * beneath, while the star runs down the line, turns blue and lands as the marker
 * beside "Portfolio" (the element carrying `data-sky-marker`).
 *
 * Nothing is pinned by script: the hero is `position: sticky` (globals.css) and
 * this only redraws the cut. With reduced motion the hero is an ordinary
 * section with a still line.
 */
export default function SkyStage({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const starRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const track = trackRef.current!;
    const pin = pinRef.current!;
    const frame = frameRef.current!;
    const line = lineRef.current!;
    const star = starRef.current!;
    const picture = frame.querySelector<HTMLElement>("[data-hero-picture]");
    const copy = frame.querySelector<HTMLElement>("[data-hero-copy]");
    const marker = document.querySelector<HTMLElement>("[data-sky-marker]");

    const mm = gsap.matchMedia();
    mm.add(motionOk, () => {
      let width = 0;
      let height = 0;
      let markerX = 0;
      let markerY = 0;
      let markerScale = 1;
      let progress = 0;
      /** 0–1 over the entrance: draws the line and brings the star along it. */
      const intro = { t: 0 };

      const measure = () => {
        width = pin.clientWidth;
        height = pin.clientHeight;
        if (!marker) return;
        const box = marker.getBoundingClientRect();
        markerX = box.left + box.width / 2;
        // Its resting height, measured from the top of the document.
        markerY = box.top + window.scrollY + box.height / 2;
        markerScale = box.width / star.offsetWidth;
      };

      const draw = () => {
        const p = progress;
        const slope = 6.4 + 25 * Math.sin(Math.PI * Math.min(p * 1.1, 1));
        const left = mix(95.4, -3, p);
        const right = left - slope;

        // The cut starts below the frame and catches up with the line at once.
        const k = smooth(p / 0.14);
        const cutLeft = mix(101, left, k);
        const cutRight = mix(101, right, k);
        frame.style.clipPath =
          p <= 0 ? "none" : `polygon(0 -1%, 100% -1%, 100% ${cutRight.toFixed(2)}%, 0 ${cutLeft.toFixed(2)}%)`;

        const drawn = intro.t;
        line.setAttribute("y1", left.toFixed(2));
        line.setAttribute("x2", (100 * drawn).toFixed(2));
        line.setAttribute("y2", mix(left, right, drawn).toFixed(2));
        line.style.opacity = String(1 - smooth((p - 0.06) / 0.12));

        const along = mix(REST * drawn, markerX / width, smooth(p / 0.62));
        const x = along * width;
        const onLine = (mix(left, right, along) / 100) * height;
        const land = smooth((p - 0.4) / (LANDED - 0.4));
        const y = mix(onLine, markerY - p * height, land);
        const swell = 1 + 1.5 * Math.sin(Math.PI * unit(p / LANDED)) ** 2;
        const scale = mix(1, markerScale, land) * swell * mix(0.2, 1, smooth(drawn * 1.6));
        star.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) rotate(${(
          360 * smooth(p / LANDED) -
          90 * (1 - drawn)
        ).toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        star.style.color = starColour(smooth((p - 0.04) / 0.16));

        const landed = p >= LANDED;
        star.style.opacity = landed ? "0" : String(unit(drawn * 4));
        if (marker) marker.style.opacity = landed ? "1" : "0";

        if (picture) picture.style.transform = `translate3d(0, ${(-5 * p).toFixed(2)}%, 0) scale(${(1 + 0.1 * p).toFixed(4)})`;
        if (copy) {
          copy.style.transform = `translate3d(0, ${(-14 * p).toFixed(2)}vh, 0)`;
          copy.style.opacity = String(1 - smooth((p - 0.18) / 0.4));
        }
      };

      const trigger = ScrollTrigger.create({
        trigger: track,
        start: "top top",
        end: () => `+=${pin.offsetHeight}`,
        onRefresh: (self) => {
          measure();
          progress = self.progress;
          draw();
        },
        onUpdate: (self) => {
          progress = self.progress;
          draw();
        },
      });
      const entrance = gsap.to(intro, { t: 1, duration: 2, delay: 0.35, ease: "power3.inOut", onUpdate: draw });

      // The marker moves if text above it reflows when the webfonts arrive.
      document.fonts?.ready.then(() => ScrollTrigger.refresh());

      return () => {
        trigger.kill();
        entrance.kill();
        for (const element of [frame, star, line, picture, copy, marker]) {
          element?.style.removeProperty("transform");
          element?.style.removeProperty("opacity");
          element?.style.removeProperty("clip-path");
        }
      };
    });
    return () => mm.revert();
  }, []);

  // Once scrolled past, the hero is cut away but still first in tab order:
  // tabbing back into it returns to where it can be seen.
  const onFocus = () => {
    if (window.scrollY > window.innerHeight * 0.3) window.scrollTo({ top: 0 });
  };

  return (
    <div ref={trackRef} className="hero-track">
      <div ref={pinRef} className="hero-pin">
        <section
          ref={frameRef}
          id="top"
          aria-label="Introduction"
          onFocus={onFocus}
          className="hero-frame surface-dark absolute inset-0 overflow-hidden bg-background"
        >
          {children}
        </section>
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden text-white">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <line
              ref={lineRef}
              x1="0"
              y1="95.4"
              x2="100"
              y2="89"
              stroke="currentColor"
              strokeWidth="1.25"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span
            ref={starRef}
            className="absolute left-0 top-0 block w-7 will-change-transform motion-reduce:left-[92.2%] motion-reduce:top-[89.5%] motion-reduce:-translate-x-1/2 motion-reduce:-translate-y-1/2"
          >
            <Star className="block w-full" />
          </span>
        </div>
      </div>
    </div>
  );
}
