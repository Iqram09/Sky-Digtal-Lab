import Image from "next/image";
import type { CoverArt as Art } from "@/content/media";
import PhoneFrame from "@/components/ui/PhoneFrame";
import { cn } from "@/lib/utils";

/**
 * A project's portrait cover. Photographs fill the frame; a device cover sets a
 * real screenshot on the client's own colour under a raking light.
 */
export default function CoverArt({
  art,
  sizes,
  preload,
  deviceClassName,
}: {
  art: Art;
  sizes: string;
  preload?: boolean;
  /** Moves the phone within the frame, where a title runs across it. */
  deviceClassName?: string;
}) {
  if (art.kind === "photo") {
    return (
      <Image
        src={art.src}
        alt={art.alt}
        fill
        sizes={sizes}
        preload={preload}
        className="object-cover"
        style={{ objectPosition: art.position }}
      />
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden" style={{ backgroundColor: art.ground }}>
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(118deg,rgb(255_190_120/.5),transparent_42%),linear-gradient(118deg,transparent_55%,rgb(120_20_0/.5)_55.4%,rgb(150_30_0/.28)_88%)]"
      />
      <div className={cn("absolute left-1/2 top-[7%] w-[45.5%] -translate-x-1/2 rotate-[11deg]", deviceClassName)}>
        {/* The phone's shadow on the ground. */}
        <div aria-hidden className="absolute inset-0 translate-x-[-14%] translate-y-[5%] rounded-[13%/6%] bg-[rgb(96_20_0/.6)] blur-xl" />
        <PhoneFrame src={art.src} alt={art.alt} width={780} height={1688} sizes={sizes} preload={preload} />
      </div>
    </div>
  );
}
