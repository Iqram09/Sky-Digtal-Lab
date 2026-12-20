import type { ReactNode } from "react";
import Star from "@/components/brand/Star";
import { cn } from "@/lib/utils";

/** A section's small monospace label, marked with the brand star. */
export default function StarLabel({
  children,
  className,
  starClassName,
  star = true,
}: {
  children: ReactNode;
  className?: string;
  starClassName?: string;
  star?: boolean;
}) {
  return (
    <p className={cn("label flex items-center gap-3", className)}>
      {star ? <Star className={cn("w-4 text-sky", starClassName)} /> : null}
      {children}
    </p>
  );
}
