import Image from "next/image";
import { cn } from "@/lib/utils";

type PhoneFrameProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  sizes?: string;
  preload?: boolean;
};

/** A mobile screenshot in a slim, dark device outline. */
export default function PhoneFrame({
  src,
  alt,
  width,
  height,
  className,
  sizes = "(max-width: 768px) 60vw, 320px",
  preload,
}: PhoneFrameProps) {
  return (
    <div
      className={cn(
        "relative rounded-[13%/6%] bg-[#0b0b0d] p-[2.6%] shadow-[0_0_0_1px_#3d3d42,0_0_0_3px_#141417,0_0_0_4px_#55555b]",
        className
      )}
    >
      <div className="relative overflow-hidden rounded-[11%/5%]">
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} preload={preload} className="h-auto w-full" />
      </div>
    </div>
  );
}
