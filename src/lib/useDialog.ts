"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { lockScroll } from "@/lib/scroll";

/**
 * A native modal <dialog> with an exit animation. The browser supplies the
 * focus trap, the inert page behind and Escape; this adds `data-state` for CSS
 * and waits for the closing transition before really closing.
 */
export function useDialog(exitMs: number) {
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const releaseRef = useRef<(() => void) | undefined>(undefined);
  const timerRef = useRef(0);

  const show = useCallback(() => {
    const dialog = ref.current;
    if (!dialog) return;
    window.clearTimeout(timerRef.current);
    if (!dialog.open) {
      dialog.showModal();
      releaseRef.current = lockScroll();
      // Commit the closed style first so the opening transition has a start.
      void dialog.offsetWidth;
    }
    dialog.dataset.state = "open";
    setOpen(true);
  }, []);

  const hide = useCallback(() => {
    const dialog = ref.current;
    if (!dialog?.open) return;
    dialog.dataset.state = "closed";
    setOpen(false);
    releaseRef.current?.();
    releaseRef.current = undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.clearTimeout(timerRef.current);
    // dialog.close() returns focus to the control that opened it.
    timerRef.current = window.setTimeout(() => dialog.close(), reduced ? 0 : exitMs);
  }, [exitMs]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const onCancel = (event: Event) => {
      event.preventDefault();
      hide();
    };
    dialog.addEventListener("cancel", onCancel);
    return () => {
      dialog.removeEventListener("cancel", onCancel);
      window.clearTimeout(timerRef.current);
      releaseRef.current?.();
      releaseRef.current = undefined;
    };
  }, [hide]);

  return { ref, open, show, hide };
}
