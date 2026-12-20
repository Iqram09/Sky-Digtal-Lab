import Image from "next/image";
import { cn } from "@/lib/utils";

type BrowserFrameProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Address shown in the toolbar — the real domain of the site. */
  url: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
  caption?: string;
};

/**
 * A screenshot in minimal browser chrome. The toolbar is decorative; the image
 * carries the description.
 */
export default function BrowserFrame({
  src,
  alt,
  width,
  height,
  url,
  sizes,
  priority,
  className,
  imageClassName,
  caption,
}: BrowserFrameProps) {
  const frame = (
    <div
      className={cn(
        "surface-dark overflow-hidden rounded-card bg-[#1a1a1d]",
        className
      )}
    >
      <div aria-hidden className="flex items-center gap-3 px-4 py-2.5">
        <span className="flex gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
        </span>
        <span className="mx-auto max-w-[70%] truncate font-mono text-[11px] text-[#b9b8b2]">
          {url}
        </span>
        <span className="w-[42px]" />
      </div>
      <div className="relative overflow-hidden">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          preload={priority}
          className={cn("h-auto w-full", imageClassName)}
        />
      </div>
    </div>
  );

  if (!caption) return frame;

  return (
    <figure>
      {frame}
      <figcaption className="mt-4 max-w-xl text-small text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
