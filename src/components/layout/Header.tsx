"use client";

import { useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/brand/Logo";
import Star from "@/components/brand/Star";
import SiteMenu from "@/components/layout/SiteMenu";
import { headerNav, site } from "@/lib/site";
import { useDialog } from "@/lib/useDialog";
import { cn } from "@/lib/utils";

const surfaces = ["surface-dark", "surface-light", "surface-blue"] as const;
type Surface = (typeof surfaces)[number];
const surfaceSelector = surfaces.map((name) => `.${name}`).join(",");

/** What each route opens on, so the header is right in the very first frame. */
function openingSurface(pathname: string): Surface {
  return pathname === "/" || pathname.startsWith("/work/") ? "surface-dark" : "surface-light";
}

export default function Header() {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const { ref: menuRef, open, show, hide } = useDialog(800);

  /*
   * Reads the section passing beneath the header and takes on its colours.
   * Written straight to the DOM: it runs while scrolling and must not
   * re-render anything.
   */
  const measure = useCallback(() => {
    const header = ref.current;
    if (!header) return;
    const below = document
      .elementsFromPoint(window.innerWidth / 2, header.offsetHeight / 2)
      .find((element) => !header.contains(element))
      ?.closest(surfaceSelector);
    const next = below ? surfaces.find((name) => below.classList.contains(name)) : "surface-light";
    if (next && !header.classList.contains(next)) {
      header.classList.remove(...surfaces);
      header.classList.add(next);
    }
  }, []);

  useEffect(() => {
    const header = ref.current;
    if (!header) return;
    let last = window.scrollY;
    let frame = 0;

    const apply = () => {
      frame = 0;
      const y = window.scrollY;
      // Out of the way going down, back as soon as the visitor turns around.
      if (y < 24) delete header.dataset.hidden;
      else if (y > last + 4) header.dataset.hidden = "";
      else if (y < last - 4) delete header.dataset.hidden;
      header.toggleAttribute("data-solid", y > window.innerHeight * 0.6);
      last = y;
      measure();
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(apply);
    };

    delete header.dataset.hidden;
    frame = requestAnimationFrame(apply);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname, measure]);

  // A link in the menu has been followed: the closing menu uncovers the new page.
  useEffect(() => {
    hide();
  }, [pathname, hide]);

  return (
    <>
      <header
        ref={ref}
        style={{ viewTransitionName: "site-header" }}
        className={cn(
          "group/header fixed inset-x-0 top-0 z-50 text-foreground transition-[translate,background-color,color] duration-400 ease-sky",
          "data-hidden:-translate-y-full data-solid:bg-background has-[:focus-visible]:translate-y-0",
          openingSurface(pathname)
        )}
      >
        <nav aria-label="Primary" className="shell flex h-18 items-center justify-between gap-2 sm:gap-6 md:h-22">
          <Link href="/" aria-label={`${site.name} — home`} className="relative block shrink-0">
            {/* The two supplied files, crossfaded: the logo is never recoloured. */}
            <Logo
              version="horizontal"
              tone="black"
              width={220}
              alt=""
              priority
              className="w-[200px] opacity-0 transition-opacity duration-300 group-[.surface-light]/header:opacity-100 md:w-[224px]"
            />
            <Logo
              version="horizontal"
              tone="white"
              width={220}
              alt=""
              priority
              className="absolute inset-0 w-[200px] transition-opacity duration-300 group-[.surface-light]/header:opacity-0 md:w-[224px]"
            />
          </Link>

          <div className="flex items-center gap-7 text-[0.9375rem] font-medium tracking-[-0.01em] lg:gap-9">
            <ul className="hidden items-center gap-7 md:flex lg:gap-9">
              {headerNav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={active ? "page" : undefined} className="block py-2">
                      <span className={cn("link-quiet", active && "bg-[length:100%_1px]")}>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
              <li className="hidden lg:block">
                <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} className="block py-2">
                  <span className="link-line">
                    Start a project{" "}
                    <span aria-hidden className="arrow">
                      ↗
                    </span>
                  </span>
                </Link>
              </li>
            </ul>
            <button
              type="button"
              onClick={show}
              aria-haspopup="dialog"
              aria-expanded={open}
              className="-mr-2 flex min-h-11 cursor-pointer items-center gap-2 px-2 sm:gap-2.5"
            >
              Menu
              <Star className="star-turn w-4" />
            </button>
          </div>
        </nav>
      </header>
      <SiteMenu ref={menuRef} open={open} pathname={pathname} onClose={hide} />
    </>
  );
}
