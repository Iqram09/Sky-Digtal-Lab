"use client";

import type { ReactNode } from "react";
import { useMagnetic } from "@/lib/useMagnetic";
import { cn } from "@/lib/utils";

/** Leans its content a few pixels toward the mouse. Does nothing on touch or with reduced motion. */
export default function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const magnetic = useMagnetic<HTMLSpanElement>(0.3, 14);
  return (
    <span {...magnetic} className={cn("inline-block transition-[translate] duration-300 ease-sky", className)}>
      {children}
    </span>
  );
}
