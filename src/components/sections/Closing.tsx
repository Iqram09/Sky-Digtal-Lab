import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import SkyLine from "@/components/brand/SkyLine";
import ClosingFilm from "@/components/sections/ClosingFilm";
import Magnetic from "@/components/ui/Magnetic";
import Parallax from "@/components/ui/Parallax";
import Reveal, { Headline } from "@/components/ui/Reveal";
import { resolveClosing } from "@/lib/media";

type ClosingProps = {
  /** Two short lines; the second is set in the serif. */
  lines?: [ReactNode, ReactNode];
  text?: string;
};

/**
 * The last thing on every page. Plain ink until the closing film or photograph
 * is supplied, then they sit behind the type.
 */
export default function Closing({
  lines = ["Let’s build", "something."],
  text = "Tell us what you’re planning. We’ll reply with a clear next step, in plain language.",
}: ClosingProps) {
  const { image, video } = resolveClosing();

  return (
    <section aria-labelledby="closing-title" className="surface-dark relative overflow-hidden bg-background">
      {image || video ? (
        <div aria-hidden className="absolute inset-0">
          {image ? (
            <Parallax amount={6}>
              <Image src={image.src} alt="" fill sizes="100vw" className="object-cover" style={{ objectPosition: image.position }} />
            </Parallax>
          ) : null}
          {video ? <ClosingFilm src={video} /> : null}
          <div className="absolute inset-0 bg-linear-to-b from-ink/55 via-ink/45 to-ink" />
        </div>
      ) : null}

      <div className="shell relative pt-section">
        <Headline id="closing-title" className="optical text-mega">
          {lines[0]}
          <span className="block md:pl-[13vw]">
            <em>{lines[1]}</em>
          </span>
        </Headline>

        <div className="mt-12 flex flex-col gap-10 md:mt-[5vw] md:flex-row md:items-center md:justify-between">
          <Reveal className="md:max-w-md">
            <p className="text-lead text-muted">{text}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Magnetic>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-[0.5em] rounded-full bg-sky px-[1.35em] py-[0.85em] text-[clamp(1.25rem,2.1vw,2.5rem)] font-semibold tracking-[-0.035em] text-white transition-colors duration-300 hover:bg-white hover:text-ink"
              >
                Start a project{" "}
                <span aria-hidden className="arrow">
                  ↗
                </span>
              </Link>
            </Magnetic>
          </Reveal>
        </div>
      </div>
      <SkyLine className="relative mt-16 h-14 text-foreground/40 md:mt-24 md:h-24" starClassName="text-white" />
    </section>
  );
}
