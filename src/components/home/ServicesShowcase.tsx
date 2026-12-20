"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ArrowLink from "@/components/ui/ArrowLink";
import StarLabel from "@/components/ui/StarLabel";
import { serviceGroups } from "@/content/services";
import { cn } from "@/lib/utils";

const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

/**
 * Three oversized rows. On wide screens the row under the pointer or focus
 * opens its photograph and list alongside; on small screens the same rows are
 * an accordion. One set of markup, so nothing is announced twice.
 */
export default function ServicesShowcase() {
  const [active, setActive] = useState<string | null>(serviceGroups[0].id);

  return (
    <section aria-labelledby="services-title" className="surface-dark bg-background py-section">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="services-title">
            <StarLabel starClassName="text-foreground">What we do</StarLabel>
          </h2>
          <ArrowLink href="/services">All services</ArrowLink>
        </div>

        <ul className="relative mt-8 border-b border-line md:mt-12 lg:flex lg:h-[40vw] lg:max-h-[60rem] lg:flex-col lg:justify-between lg:border-b-0">
          {serviceGroups.map((group) => {
            const open = active === group.id;
            return (
              <li key={group.id} className="border-t border-line lg:w-[56%] lg:border-t-0">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`${group.id}-panel`}
                    onPointerEnter={(event) => event.pointerType === "mouse" && isDesktop() && setActive(group.id)}
                    onFocus={() => isDesktop() && setActive(group.id)}
                    onClick={() => setActive(open && !isDesktop() ? null : group.id)}
                    className="group flex w-full cursor-pointer items-baseline gap-[0.6em] py-5 text-left lg:py-[0.6vw]"
                  >
                    <span className="label w-7 shrink-0 text-subtle lg:w-12">{group.number}</span>
                    <span
                      className={cn(
                        "headline block text-[clamp(2.25rem,11.4vw,6rem)] leading-none tracking-[-0.055em] transition-[color,translate] duration-500 ease-sky lg:text-[clamp(4rem,7.5vw,11rem)]",
                        open ? "text-foreground lg:translate-x-[0.12em]" : "text-foreground lg:text-[#737377]"
                      )}
                    >
                      {group.title}
                    </span>
                    <span aria-hidden className="relative ml-auto h-5 w-5 shrink-0 self-center lg:hidden">
                      <span className="absolute left-0 top-1/2 h-[1.5px] w-5 bg-current" />
                      <span
                        className={cn(
                          "absolute left-1/2 top-0 h-5 w-[1.5px] -translate-x-1/2 bg-current transition-transform duration-300",
                          open && "scale-y-0"
                        )}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={`${group.id}-panel`}
                  inert={!open}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-500 ease-sky",
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    "lg:pointer-events-none lg:absolute lg:inset-y-0 lg:right-0 lg:block lg:w-[45.5%]",
                    open && "lg:pointer-events-auto"
                  )}
                >
                  <div className="overflow-hidden lg:grid lg:h-full lg:grid-cols-[1.35fr_1fr] lg:gap-[2.4vw]">
                    <div
                      className={cn(
                        "relative mb-6 aspect-[4/3] overflow-hidden rounded-card transition-[clip-path] duration-700 ease-swap lg:mb-0 lg:aspect-auto lg:h-full",
                        open
                          ? "lg:[clip-path:polygon(0_0,100%_-20%,100%_100%,0_120%)]"
                          : "lg:[clip-path:polygon(0_120%,100%_100%,100%_100%,0_120%)]"
                      )}
                    >
                      <Image
                        src={group.image.src}
                        alt={group.image.alt}
                        fill
                        sizes="(max-width: 1023px) 92vw, 28vw"
                        className={cn(
                          "object-cover transition-transform duration-1000 ease-sky",
                          open ? "scale-100" : "lg:scale-110"
                        )}
                        style={{ objectPosition: group.image.position }}
                      />
                    </div>
                    <div
                      className={cn(
                        "pb-9 transition-opacity lg:flex lg:flex-col lg:justify-between lg:pb-0",
                        open ? "duration-500 lg:opacity-100 lg:delay-200" : "duration-150 lg:opacity-0"
                      )}
                    >
                      <p className="max-w-sm text-body text-muted">{group.summary}</p>
                      <ul className="mt-5 lg:mt-0">
                        {group.offers.map((offer) => (
                          <li key={offer.label} className="border-t border-line first:border-t-0 lg:first:border-t">
                            <Link href={`/services#${offer.service}`} className="flex min-h-11 items-center text-body font-medium">
                              <span className="link-quiet">{offer.label}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
