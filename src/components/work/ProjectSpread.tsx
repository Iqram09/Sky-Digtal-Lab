import Link from "next/link";
import ArrowLink from "@/components/ui/ArrowLink";
import BrowserFrame from "@/components/ui/BrowserFrame";
import Reveal, { Headline, RevealImage } from "@/components/ui/Reveal";
import ProjectCover from "@/components/work/ProjectCover";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

/**
 * One project in the archive: the portrait cover set against the real website,
 * which overlaps its edge. Alternate spreads mirror.
 */
export default function ProjectSpread({ project, mirrored }: { project: Project; mirrored: boolean }) {
  return (
    <article className="shell grid items-end gap-y-8 lg:grid-cols-12 lg:gap-x-6">
      <RevealImage
        className={cn("rounded-card lg:row-start-1", mirrored ? "lg:col-span-6 lg:col-start-7" : "lg:col-span-6 lg:col-start-1")}
      >
        <ProjectCover project={project} showName={false} sizes="(max-width: 1023px) 92vw, 48vw" />
      </RevealImage>

      <div
        className={cn(
          "relative z-1 lg:row-start-1",
          mirrored ? "lg:col-span-7 lg:col-start-1 lg:pr-[3.5vw]" : "lg:col-span-7 lg:col-start-6 lg:pl-[3.5vw]"
        )}
      >
        <div className={cn(mirrored ? "lg:pr-[10vw]" : "lg:pl-[10vw]")}>
          <p className="label text-subtle">{project.industry}</p>
          <Headline className="mt-3 text-[clamp(2.25rem,4.6vw,6rem)] leading-[0.98] tracking-[-0.05em]">
            <Link href={`/work/${project.slug}`}>{project.client}</Link>
          </Headline>
          <Reveal>
            <p className="mt-5 max-w-lg text-lead text-muted">{project.headline}</p>
            <div className="mt-5 flex flex-wrap gap-x-8 gap-y-1">
              <ArrowLink href={`/work/${project.slug}`}>
                Case study<span className="sr-only">: {project.client}</span>
              </ArrowLink>
              <ArrowLink href={project.url}>
                Visit website<span className="sr-only">: {project.client}</span>
              </ArrowLink>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.12} className="mt-9 max-lg:hidden lg:mb-[5vw] lg:mt-[4vw]">
          <BrowserFrame
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            url={project.displayUrl}
            sizes="(max-width: 1023px) 1px, 50vw"
          />
        </Reveal>
      </div>
    </article>
  );
}
