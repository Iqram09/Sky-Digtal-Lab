import Image from "next/image";
import Link from "next/link";
import CoverArt from "@/components/work/CoverArt";
import PreviewFilm from "@/components/work/PreviewFilm";
import { projectMedia } from "@/content/media";
import type { Project } from "@/content/projects";
import { ifPresent } from "@/lib/media";
import { cn } from "@/lib/utils";

/**
 * A project as a large portrait: photograph, name and arrow. Hover or keyboard
 * focus lifts it, eases the photograph in and slides up the live website.
 */
export default function ProjectCover({
  project,
  sizes,
  className,
  showName = true,
}: {
  project: Project;
  sizes: string;
  className?: string;
  /** Off where the name is already a heading beside the cover. */
  showName?: boolean;
}) {
  const media = projectMedia[project.slug];
  const film = ifPresent(media.previewVideo);

  return (
    <Link
      href={`/work/${project.slug}`}
      aria-label={showName ? undefined : `${project.client}: read the case study`}
      className={cn("cover group surface-dark relative block aspect-[4/5] rounded-card outline-offset-4 focus-visible:outline-sky", className)}
    >
      <div className="cover-lift absolute inset-0 overflow-hidden rounded-card bg-ink">
        <div className="cover-zoom absolute inset-0">
          <CoverArt art={media.cover} sizes={sizes} />
        </div>

        {/* The real website, shown to pointer and keyboard users. Touch goes straight to the case study. */}
        <div aria-hidden className="cover-preview absolute inset-x-[6%] top-[7%] overflow-hidden rounded-[0.375rem] bg-[#1a1a1d] max-md:hidden">
          <p className="px-3 py-2 font-mono text-[0.625rem] leading-none text-[#b9b8b2]">{project.displayUrl}</p>
          <div className="relative aspect-[16/10]">
            <Image src={project.cover.src} alt="" fill sizes="(max-width: 768px) 1px, 28vw" className="object-cover object-top" />
            {film ? <PreviewFilm src={film} /> : null}
          </div>
        </div>

        <div className="cover-label absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-linear-to-t from-ink/85 via-ink/45 to-transparent px-[5%] pb-[4.5%] pt-[24%]">
          {showName ? (
            <h3 className="text-[clamp(1.375rem,1.75vw,2.25rem)] font-semibold leading-tight tracking-[-0.035em] text-white">
              {project.client}
            </h3>
          ) : null}
          <span aria-hidden className="arrow ml-auto text-[clamp(1.375rem,1.75vw,2.25rem)] leading-tight text-white">
            ↗
          </span>
        </div>
      </div>
    </Link>
  );
}
