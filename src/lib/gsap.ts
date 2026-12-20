"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Media queries shared by every scroll animation. Use them with
 * `gsap.matchMedia()` and call `mm.revert()` on unmount: it removes the
 * ScrollTriggers and inline styles it created.
 */
export const motionOk = "(prefers-reduced-motion: no-preference)";
export const motionOkDesktop = `${motionOk} and (min-width: 768px)`;

export { gsap, ScrollTrigger };
