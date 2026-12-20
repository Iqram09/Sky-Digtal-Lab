import Star from "@/components/brand/Star";
import { cn } from "@/lib/utils";

/**
 * The fine rising line with the star resting on it, for static use. The hero's
 * moving version lives in components/home/SkyStage.tsx.
 */
export default function SkyLine({
  className,
  star = 92,
  starClassName,
}: {
  /** Position and height of the box the line crosses, corner to corner. */
  className?: string;
  /** Where the star sits, in percent from the left. */
  star?: number;
  starClassName?: string;
}) {
  return (
    <div aria-hidden className={cn("pointer-events-none", className)}>
      <div className="relative h-full w-full">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
          <line x1="0" y1="100" x2="100" y2="0" stroke="currentColor" strokeWidth="1.25" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${star}%`, top: `${100 - star}%` }}>
          <Star className={cn("block w-7", starClassName)} />
        </span>
      </div>
    </div>
  );
}
