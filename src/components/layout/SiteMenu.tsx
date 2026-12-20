"use client";

import { useState, type CSSProperties, type Ref } from "react";
import Image from "next/image";
import Link from "next/link";
import Logo from "@/components/brand/Logo";
import Star from "@/components/brand/Star";
import { menuPreviews } from "@/content/media";
import { nav, site, socials } from "@/lib/site";
import { cn } from "@/lib/utils";

type SiteMenuProps = {
  ref: Ref<HTMLDialogElement>;
  open: boolean;
  pathname: string;
  onClose: () => void;
};

/**
 * The full-screen menu: one flat field of electric blue that drops in along the
 * Sky diagonal, six large links and a photograph that follows the active one.
 */
export default function SiteMenu({ ref, open, pathname, onClose }: SiteMenuProps) {
  const [active, setActive] = useState<string | null>(null);
  const current = nav.find((item) => (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)))?.href;
  const shown = active ?? current ?? "/";
  // The photographs load with the first opening, not with the page.
  const [opened, setOpened] = useState(false);
  if (open && !opened) setOpened(true);

  return (
    <dialog
      ref={ref}
      data-state="closed"
      data-lenis-prevent
      aria-label="Site menu"
      className="site-menu surface-blue overflow-y-auto overflow-x-hidden"
    >
      <div className="shell flex min-h-full flex-col">
        <div className="flex h-18 shrink-0 items-center justify-between md:h-22">
          <Logo version="horizontal" tone="white" width={220} alt="" className="menu-fade w-[200px] md:w-[224px]" />
          <button
            type="button"
            onClick={onClose}
            className="-mr-2 flex min-h-11 cursor-pointer items-center gap-2.5 px-2 text-[0.9375rem] font-medium"
          >
            Close
            <Star className="star-turn w-4" />
          </button>
        </div>

        <div className="grid flex-1 items-center gap-10 py-6 lg:grid-cols-12">
          <nav aria-label="Menu" className="lg:col-span-8">
            <ul className="group/list" onPointerLeave={() => setActive(null)}>
              {nav.map((item, index) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    transitionTypes={["menu"]}
                    // Already on this page: there will be no navigation to close the menu.
                    onClick={() => item.href === pathname && onClose()}
                    onPointerEnter={(event) => event.pointerType === "mouse" && setActive(item.href)}
                    onFocus={() => setActive(item.href)}
                    onBlur={() => setActive(null)}
                    aria-current={item.href === current ? "page" : undefined}
                    className={cn(
                      "headline group/item flex w-fit items-center text-[clamp(2.6rem,min(11.2svh,8.4vw),8.5rem)] leading-[1.06] tracking-[-0.055em] transition-opacity duration-300",
                      active && active !== item.href && "opacity-40"
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "hidden overflow-hidden transition-[width,opacity] duration-500 ease-sky md:block",
                        shown === item.href ? "w-[0.72em] opacity-100" : "w-0 opacity-0"
                      )}
                    >
                      <Star className="block w-[0.46em]" />
                    </span>
                    <span className="menu-line line-mask" style={{ "--i": index } as CSSProperties}>
                      <span>
                        {/* Roman and italic share one cell, so nothing shifts when they trade places. */}
                        <span className="grid">
                          <span
                            className={cn(
                              "col-start-1 row-start-1 transition-opacity duration-300",
                              active === item.href && "opacity-0"
                            )}
                          >
                            {item.label}
                          </span>
                          <em
                            aria-hidden
                            className={cn(
                              "col-start-1 row-start-1 self-center whitespace-nowrap opacity-0 transition-opacity duration-300",
                              active === item.href && "opacity-100"
                            )}
                          >
                            {item.label}
                          </em>
                        </span>
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div aria-hidden className="menu-fade relative hidden aspect-[4/5] max-h-[62svh] w-full overflow-hidden rounded-card lg:col-span-4 lg:block">
            {opened
              ? nav.map((item) => {
                  const still = menuPreviews[item.href];
                  return (
                    <div key={item.href} data-active={shown === item.href ? "" : undefined} className="menu-preview absolute inset-0">
                      <Image
                        src={still.src}
                        alt=""
                        fill
                        sizes="30vw"
                        className="object-cover"
                        style={{ objectPosition: still.position }}
                      />
                    </div>
                  );
                })
              : null}
          </div>
        </div>

        <div className="menu-fade flex shrink-0 flex-wrap items-end justify-between gap-x-12 gap-y-4 border-t border-line py-6 text-small">
          <a href={`mailto:${site.email}`} className="py-1 font-medium">
            <span className="link-quiet">{site.email}</span>
          </a>
          {socials.length > 0 ? (
            <ul className="flex gap-6">
              {socials.map((social) => (
                <li key={social.href}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" className="py-1">
                    <span className="link-quiet">{social.label}</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="label">{site.location}</p>
        </div>
      </div>
    </dialog>
  );
}
