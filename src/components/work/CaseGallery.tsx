import Image from "next/image";
import type { Project } from "@/content/projects";
import BrowserFrame from "@/components/ui/BrowserFrame";
import Parallax from "@/components/ui/Parallax";
import Reveal, { RevealImage } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type GalleryItem = Project["gallery"][number];

/** Full-width items stand alone; everything else pairs up two to a row. */
function toRows(items: GalleryItem[]) {
  const rows: GalleryItem[][] = [];
  let pending: GalleryItem | null = null;
  for (const item of items) {
    if (item.layout === "wide") {
      if (pending) rows.push([pending]);
      pending = null;
      rows.push([item]);
    } else if (pending) {
      rows.push([pending, item]);
      pending = null;
    } else {
      pending = item;
    }
  }
  if (pending) rows.push([pending]);
  return rows;
}

const isScreenshot = (item: GalleryItem) => item.width === 1920 && item.height === 1200;

function Figure({ item, url, sizes, delay }: { item: GalleryItem; url: string; sizes: string; delay?: number }) {
  if (isScreenshot(item)) {
    return (
      <Reveal delay={delay}>
        <BrowserFrame
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          url={url}
          sizes={sizes}
          caption={item.caption}
        />
      </Reveal>
    );
  }
  return (
    <figure>
      <RevealImage delay={delay} className="aspect-[4/5] rounded-card">
        <Parallax amount={4}>
          <Image src={item.src} alt={item.alt} fill sizes={sizes} className="object-cover" />
        </Parallax>
      </RevealImage>
      {item.caption ? <figcaption className="mt-4 max-w-xl text-small text-muted">{item.caption}</figcaption> : null}
    </figure>
  );
}

/** Real screenshots and project photography. Photographs take the narrower column; pairs sit off each other's baseline. */
export default function CaseGallery({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-[clamp(3.5rem,7vw,9rem)]">
      {toRows(project.gallery).map((row) => {
        const [first, second] = row;
        if (!second) {
          return (
            <div key={first.src} className={cn(first.layout !== "wide" && "md:mx-auto md:w-2/3")}>
              <Figure item={first} url={project.displayUrl} sizes="(max-width: 768px) 92vw, 92vw" />
            </div>
          );
        }
        const firstNarrow = !isScreenshot(first) && isScreenshot(second);
        const secondNarrow = !isScreenshot(second) && isScreenshot(first);
        return (
          <div key={first.src} className="grid gap-x-6 gap-y-14 md:grid-cols-12">
            <div className={firstNarrow ? "md:col-span-4" : secondNarrow ? "md:col-span-7" : "md:col-span-6"}>
              <Figure item={first} url={project.displayUrl} sizes="(max-width: 768px) 92vw, 50vw" />
            </div>
            <div
              className={cn(
                firstNarrow ? "md:col-span-7 md:col-start-6" : secondNarrow ? "md:col-span-4 md:col-start-9" : "md:col-span-5 md:col-start-8",
                "md:mt-[9vw]"
              )}
            >
              <Figure item={second} url={project.displayUrl} sizes="(max-width: 768px) 92vw, 50vw" delay={0.1} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
