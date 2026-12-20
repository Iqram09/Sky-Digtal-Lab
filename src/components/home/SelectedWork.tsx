import Image from "next/image";
import GalleryMotion from "@/components/home/GalleryMotion";
import ArrowLink from "@/components/ui/ArrowLink";
import { Headline, RevealImage } from "@/components/ui/Reveal";
import Star from "@/components/brand/Star";
import ProjectCover from "@/components/work/ProjectCover";
import { galleryBackdrop } from "@/content/media";
import { projects } from "@/content/projects";
import { resolveImage } from "@/lib/media";
import { cn } from "@/lib/utils";

/** Columns of the backdrop drift by different amounts, so the wall never moves as one sheet. */
const drift = [26, 8, 34, 14, 30, 6];

/**
 * Left, centre, right. The centre cover hangs lower, sits in front and moves the
 * most; its neighbours inset their labels on the side it overlaps.
 */
const placement = [
  { li: "md:ml-[6.2%] md:w-[30.6%] md:z-1 md:[&_.cover-label]:pr-[11%]", drift: 22 },
  { li: "md:-ml-[2%] md:mt-[3.4vw] md:w-[29.6%] md:z-2", drift: 46 },
  { li: "md:-ml-[1%] md:w-[30.6%] md:z-1 md:[&_.cover-label]:pl-[8%]", drift: 12 },
];

export default function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="surface-light relative scroll-mt-0 overflow-x-clip bg-background pb-section">
      <div className="shell pt-[max(5.5rem,11svh)]">
        <p className="label flex items-center gap-3">
          {/* The hero's star lands exactly here. */}
          <span data-sky-marker className="block w-5 text-sky">
            <Star className="block w-full" />
          </span>
          Portfolio
        </p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <Headline id="work-title" className="text-h2">
            <span>
              Selected <em>work.</em>
            </span>
          </Headline>
          <ArrowLink href="/work" className="md:mb-[0.6vw]">
            All work
          </ArrowLink>
        </div>
      </div>

      <GalleryMotion className="relative mt-8 md:mt-[2.6vw]">
        <div aria-hidden className="absolute inset-x-[-0.6%] top-0 hidden grid-cols-6 gap-[clamp(0.625rem,0.85vw,1rem)] opacity-[0.42] md:grid">
          {drift.map((distance, column) => (
            <div key={column} data-drift={distance} className="flex flex-col gap-[clamp(0.625rem,0.85vw,1rem)]">
              {[column, column + 6].map((index) => {
                const still = resolveImage(galleryBackdrop[index]);
                return still ? (
                  <div key={index} className="relative aspect-[4/5] overflow-hidden rounded-card">
                    <Image src={still.src} alt="" fill sizes="(max-width: 767px) 1px, 17vw" className="object-cover" />
                  </div>
                ) : null;
              })}
            </div>
          ))}
        </div>

        <ul className="relative flex flex-col gap-5 px-(--spacing-gutter) md:flex-row md:items-start md:gap-0 md:px-0 md:pt-[6.8vw]">
          {projects.map((project, index) => (
            <li
              key={project.slug}
              data-drift={placement[index].drift}
              className={cn("relative hover:z-3 has-[:focus-visible]:z-3", placement[index].li)}
            >
              <RevealImage delay={index * 0.1} className="rounded-card [&>.mask-window]:overflow-visible">
                <ProjectCover project={project} sizes="(max-width: 767px) 92vw, 31vw" className="max-md:aspect-[5/6]" />
              </RevealImage>
              <p className="mt-3 text-small text-muted md:hidden">{project.industry}</p>
            </li>
          ))}
        </ul>
      </GalleryMotion>
    </section>
  );
}
