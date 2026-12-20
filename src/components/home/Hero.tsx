import Image, { getImageProps } from "next/image";
import HeroFilm from "@/components/home/HeroFilm";
import Reel from "@/components/home/Reel";
import SkyStage from "@/components/home/SkyStage";
import ArrowLink from "@/components/ui/ArrowLink";
import IntroHeadline from "@/components/ui/IntroHeadline";
import { heroMedia, heroWide } from "@/content/media";
import { resolveHero } from "@/lib/media";
import { cn } from "@/lib/utils";

/** The supplied posters, art-directed: a 16:9 frame for wide screens, 9:16 for tall ones. */
function Poster({ desktop, mobile, alt }: { desktop: string; mobile: string; alt: string }) {
  const shared = { alt, sizes: "100vw", fill: true, loading: "eager", fetchPriority: "high" } as const;
  const wide = getImageProps({ ...shared, src: desktop }).props;
  const { srcSet: tall, ...img } = getImageProps({ ...shared, src: mobile }).props;
  return (
    <picture>
      <source media={heroWide} srcSet={wide.srcSet} sizes="100vw" />
      <source srcSet={tall} sizes="100vw" />
      <img {...img} alt={alt} className="hero-media" />
    </picture>
  );
}

export default function Hero() {
  const { poster, video, reel } = resolveHero();
  const { fallback } = heroMedia;

  return (
    <SkyStage>
      <div data-hero-picture className="absolute inset-0 will-change-transform">
        <div className="intro-settle absolute inset-0">
          {poster ? (
            <Poster {...poster} />
          ) : (
            // Until the posters arrive: a portrait photograph set right, easing into ink on the left.
            <div className="absolute inset-y-0 right-0 w-full md:w-[64%] md:[mask-image:linear-gradient(90deg,transparent,#000_34%)]">
              <Image
                src={fallback.src}
                alt={fallback.alt}
                fill
                preload
                sizes="(max-width: 768px) 100vw, 64vw"
                className="object-cover"
                style={{ objectPosition: fallback.position }}
              />
            </div>
          )}
          {video ? <HeroFilm {...video} buttonClassName="absolute bottom-[max(14svh,6.5rem)] right-[calc(var(--spacing-gutter)-0.75rem)]" /> : null}
        </div>
        {/* Just enough shade for the type and the navigation; the light on the subject is left alone. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgb(16_16_18/.78),rgb(16_16_18/.35)_38%,transparent_62%),linear-gradient(180deg,rgb(16_16_18/.5),transparent_18%)] md:bg-[linear-gradient(90deg,rgb(16_16_18/.6),transparent_62%),linear-gradient(180deg,rgb(16_16_18/.45),transparent_20%)]"
        />
      </div>

      {/* Lets clicks through to the film's pause button; its own controls take them back. */}
      <div data-hero-copy className="shell pointer-events-none absolute inset-x-0 bottom-0 pb-[max(11svh,5.25rem)] md:pb-[max(13svh,6rem)]">
        <IntroHeadline className="text-display" delay={0.1}>
          <>Websites &amp; software.</>
          <em>Made in Mumbai.</em>
        </IntroHeadline>
        <div className="intro-fade mt-7 flex w-fit [&>*]:pointer-events-auto flex-wrap items-center gap-x-10 gap-y-2 md:mt-[5.5svh]">
          {reel ? <Reel src={reel} /> : null}
          <ArrowLink href="#work" arrow="down" className={cn(!reel && "text-[1.0625rem] md:text-lead")}>
            See our work
          </ArrowLink>
        </div>
      </div>

      {!poster ? (
        <p className="label absolute right-(--spacing-gutter) top-24 hidden text-white/70 md:block">{fallback.credit}</p>
      ) : null}
    </SkyStage>
  );
}
