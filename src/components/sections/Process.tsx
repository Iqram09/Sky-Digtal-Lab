"use client";

import { useEffect, useRef, useState } from "react";
import Star from "@/components/brand/Star";
import ArrowLink from "@/components/ui/ArrowLink";
import { Headline } from "@/components/ui/Reveal";
import StarLabel from "@/components/ui/StarLabel";
import { processSteps } from "@/content/process";
import { gsap, motionOk } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const last = processSteps.length - 1;

/**
 * Six stages climbing the Sky line. On wide screens they step up a diagonal and
 * the star travels it as the section scrolls; hovering or tapping a stage sends
 * the star there. On small screens the line stands upright beside the list.
 */
export default function Process() {
  const listRef = useRef<HTMLOListElement>(null);
  const [scrolled, setScrolled] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const active = picked ?? scrolled;

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const mm = gsap.matchMedia();
    mm.add(
      { motion: motionOk, still: "(prefers-reduced-motion: reduce)", wide: "(min-width: 1024px)" },
      (context) => {
        if (context.conditions?.still) {
          setScrolled(last);
          return;
        }
        const wide = context.conditions?.wide;
        gsap.timeline({
          scrollTrigger: {
            trigger: list,
            start: wide ? "top 72%" : "top 60%",
            end: wide ? "bottom 62%" : "bottom 60%",
            onUpdate: (self) => setScrolled(Math.round(self.progress * last)),
          },
        });
      }
    );
    return () => mm.revert();
  }, []);

  return (
    <section id="process" aria-labelledby="process-title" className="surface-light overflow-hidden bg-background py-section">
      <div className="shell">
        <StarLabel>Process</StarLabel>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <Headline id="process-title" className="text-h2">
            <span>
              Six steps, <em>one line.</em>
            </span>
          </Headline>
          <ArrowLink href="/contact" className="md:mb-[0.6vw]">
            Begin with step one
          </ArrowLink>
        </div>

        <ol
          ref={listRef}
          onPointerLeave={() => setPicked(null)}
          className="relative mt-14 pl-10 sm:pl-14 lg:mt-[4vw] lg:grid lg:grid-cols-6 lg:pb-[15vw] lg:pl-0 2xl:pb-[min(15vw,21rem)]"
        >
          {/* Wide: the diagonal. One column per step, rising 2.6vw each time. */}
          <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 hidden h-[15.6vw] lg:block">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible text-foreground">
              <line x1="0" y1="100" x2="100" y2="0" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
            </svg>
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full overflow-visible transition-[clip-path] duration-700 ease-sky"
              style={{ clipPath: `inset(-1rem ${100 - ((active + 0.06) / processSteps.length) * 100}% -1rem -1rem)` }}
            >
              <line x1="0" y1="100" x2="100" y2="0" stroke="#2149f5" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
          </span>
          {/* Small: the same line, upright. */}
          <span aria-hidden className="absolute bottom-6 left-[0.6rem] top-3 w-px bg-line lg:hidden">
            <span
              className="absolute inset-0 w-0.5 origin-top bg-sky transition-transform duration-700 ease-sky"
              style={{ transform: `scaleY(${active / last})` }}
            />
          </span>

          {processSteps.map((step, index) => {
            const reached = index <= active;
            return (
              <li
                key={step.number}
                onPointerEnter={(event) => event.pointerType === "mouse" && setPicked(index)}
                className="relative pb-9 last:pb-0 lg:pb-0 lg:pr-5"
                style={{ "--step": index } as React.CSSProperties}
              >
                <div className="lg:translate-y-[calc(15.6vw-var(--step)*2.6vw)]">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -left-10 top-1.5 flex w-5 justify-center bg-background py-1 transition-[color,scale] duration-500 ease-sky sm:-left-14 lg:left-[6%] lg:top-[-0.95rem] lg:-translate-x-1/2 lg:bg-transparent lg:py-0",
                      index === active ? "scale-125 text-sky" : reached ? "text-sky max-lg:scale-75 lg:scale-[0.55]" : "text-[#a9a8a2] max-lg:scale-75 lg:scale-[0.55]"
                    )}
                  >
                    <Star className="block w-5 lg:w-7" />
                  </span>
                  <div className="lg:pt-[2.4vw]">
                    <p className="label text-subtle">{step.number}</p>
                    <h3
                      className={cn(
                        "mt-1 text-[clamp(1.75rem,2.35vw,3.25rem)] font-bold leading-tight tracking-[-0.045em] transition-colors duration-500",
                        reached ? "text-foreground" : "text-[#85847e]"
                      )}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-[17rem] text-small text-muted">{step.description}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
