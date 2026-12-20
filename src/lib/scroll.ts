import type Lenis from "lenis";

let current: Lenis | undefined;

export function setLenis(lenis: Lenis | undefined) {
  current = lenis;
}

export function withLenis(run: (lenis: Lenis) => void) {
  if (current) run(current);
}

/** Holds the page still behind a dialog; returns the release. */
export function lockScroll() {
  const root = document.documentElement;
  // Keep the layout from shifting when a classic scrollbar disappears.
  const gap = window.innerWidth - root.clientWidth;
  root.dataset.locked = "";
  if (gap > 0) document.body.style.paddingRight = `${gap}px`;
  current?.stop();
  return () => {
    delete root.dataset.locked;
    document.body.style.paddingRight = "";
    current?.start();
  };
}
