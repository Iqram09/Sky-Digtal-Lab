import { statSync } from "node:fs";
import { join } from "node:path";
import { closingMedia, heroMedia, showreel, type ImageSlot, type Still } from "@/content/media";

/**
 * Server-side lookup for the slots in src/content/media.ts. Pages are rendered
 * at build time, so this decides once per build which optional files are there —
 * visitors never request a video or image that doesn't exist.
 */
const publicRoot = join(/* turbopackIgnore: true */ process.cwd(), "public");

/** Anything smaller than this is a placeholder or a failed export, not media. */
const MIN_BYTES = 2048;

export function hasMedia(url: string) {
  try {
    const file = statSync(join(/* turbopackIgnore: true */ publicRoot, url));
    return file.isFile() && file.size >= MIN_BYTES;
  } catch {
    return false;
  }
}

export const ifPresent = (url: string) => (hasMedia(url) ? url : undefined);

/** The slot's own image when it has been supplied, otherwise its fallback. */
export function resolveImage(slot: ImageSlot): Still | undefined {
  if (hasMedia(slot.src)) return { src: slot.src, alt: slot.alt, position: slot.position };
  return slot.fallback;
}

export function resolveHero() {
  const desktopPoster = ifPresent(heroMedia.desktopPoster);
  const mobilePoster = ifPresent(heroMedia.mobilePoster);
  const desktopVideo = ifPresent(heroMedia.desktopVideo);
  const mobileVideo = ifPresent(heroMedia.mobileVideo);
  return {
    // Either poster can stand in for the other until both are supplied.
    poster:
      desktopPoster || mobilePoster
        ? { desktop: (desktopPoster ?? mobilePoster)!, mobile: (mobilePoster ?? desktopPoster)!, alt: heroMedia.posterAlt }
        : undefined,
    video:
      desktopVideo || mobileVideo
        ? { desktop: (desktopVideo ?? mobileVideo)!, mobile: (mobileVideo ?? desktopVideo)! }
        : undefined,
    reel: ifPresent(showreel),
  };
}

export function resolveClosing() {
  return { video: ifPresent(closingMedia.video), image: resolveImage(closingMedia.image) };
}
