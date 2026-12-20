/**
 * Every replaceable photograph and film on the site, in one place.
 *
 * To add or swap media, put the file in /public at the path named here and
 * rebuild. Nothing else needs editing: a slot whose file is missing falls back
 * to approved project photography, and a video that is missing is simply not
 * offered. See docs/media-guide.md for sizes and encoding.
 *
 * `fallback` images come from real client projects. Generated imagery only ever
 * fills the atmospheric slots below — never a client's screenshots, products
 * or buildings.
 */

export type Still = {
  /** Public URL, e.g. "/images/hero-poster.webp". */
  src: string;
  alt: string;
  /** CSS object-position: the point that must stay in frame. */
  position?: string;
};

export type ImageSlot = {
  /** Where the final asset goes. Used as soon as the file exists. */
  src: string;
  alt: string;
  position?: string;
  /** Shown until then. Leave out to render nothing. */
  fallback?: Still;
};

/**
 * When the hero uses its wide film and poster; otherwise the tall ones. Judged by
 * shape, so a square-ish desktop window still gets the desktop film. The
 * matching focal points are `.hero-media` in globals.css: keep the two in step.
 */
export const heroWide = "(min-width: 768px) and (min-aspect-ratio: 4/5)";

export const heroMedia = {
  desktopVideo: "/videos/hero-desktop.mp4",
  mobileVideo: "/videos/hero-mobile.mp4",
  desktopPoster: "/images/hero-poster.webp",
  mobilePoster: "/images/hero-mobile-poster.webp",
  /** A short description for assistive technology. */
  posterAlt: "A man in a blue and ivory striped shirt beside sunlit concrete architecture in Mumbai",
  /** Portrait photograph, set to the right of the frame until the posters arrive. */
  fallback: {
    src: "/images/hero-fallback.webp",
    alt: "The Sky Annex residential tower rising into a deep blue sky",
    position: "40% 12%",
    credit: "Sky Annex, for Stans Buildtech",
  },
} as const;

/** "Play reel" appears only when this file exists. */
export const showreel = "/videos/showreel.mp4";

/** Closing section on every page: film first, then photograph, then plain ink. */
export const closingMedia = {
  video: "/videos/closing-sequence.mp4",
  image: {
    src: "/images/contact-dusk.webp",
    alt: "",
    position: "50% 60%",
  } satisfies ImageSlot,
};

export const studioImage: ImageSlot = {
  src: "/images/studio-atmosphere.webp",
  alt: "Late afternoon light across a desk with paper, fabric and a laptop",
  fallback: {
    src: "/images/gallery/swatch-hands.webp",
    alt: "Hands turning the pages of a fabric swatch book, from the Proximo craft story",
  },
};

/**
 * The twelve quiet photographs behind the selected work, left to right, top row
 * then bottom row. All are details cropped from delivered projects. To replace
 * one, save a 4:5 image at `src` and list the old one as `fallback`.
 */
export const galleryBackdrop: ImageSlot[] = [
  { src: "/images/backdrop/concrete-balconies.webp", alt: "", fallback: { src: "/images/gallery/tower-curve.webp", alt: "" } },
  { src: "/images/backdrop/striped-cotton.webp", alt: "", fallback: { src: "/images/gallery/fabric-stripe.webp", alt: "" } },
  { src: "/images/backdrop/glass-and-cloud.webp", alt: "", fallback: { src: "/images/gallery/glass-facade.webp", alt: "" } },
  { src: "/images/backdrop/terracotta-wall.webp", alt: "", fallback: { src: "/images/gallery/interior-light.webp", alt: "" } },
  { src: "/images/backdrop/palm-shadow.webp", alt: "", fallback: { src: "/images/gallery/tower-palms.webp", alt: "" } },
  { src: "/images/backdrop/interface-detail.webp", alt: "", fallback: { src: "/images/gallery/screen-mobile.webp", alt: "" } },
  { src: "/images/backdrop/swatch-book.webp", alt: "", fallback: { src: "/images/gallery/swatch-hands.webp", alt: "" } },
  { src: "/images/backdrop/tower-grid.webp", alt: "", fallback: { src: "/images/gallery/tower-grid.webp", alt: "" } },
  { src: "/images/backdrop/tailor-table.webp", alt: "", fallback: { src: "/images/gallery/collar-print.webp", alt: "" } },
  { src: "/images/backdrop/building-site.webp", alt: "", fallback: { src: "/images/gallery/site-work.webp", alt: "" } },
  { src: "/images/backdrop/dark-linen.webp", alt: "", fallback: { src: "/images/gallery/kurta-placket.webp", alt: "" } },
  { src: "/images/backdrop/collar-buttons.webp", alt: "", fallback: { src: "/images/gallery/collar-stripe.webp", alt: "" } },
];

export type CoverArt =
  | ({ kind: "photo" } & Still)
  /** A real phone screenshot, set in a drawn device on the client's colour. */
  | { kind: "device"; src: string; alt: string; ground: string };

/**
 * Portrait covers and hover previews for each project. Covers are real project
 * assets. `previewVideo` is optional: add a short, silent screen recording of
 * the live site and it plays on hover in place of the screenshot.
 */
export const projectMedia: Record<string, { cover: CoverArt; previewVideo: string }> = {
  "stans-buildtech": {
    cover: {
      kind: "photo",
      src: "/work/stans-buildtech/render-aadhya.webp",
      alt: "The Aadhya residential tower by Stans Buildtech against a deep blue sky",
      position: "58% 20%",
    },
    previewVideo: "/videos/preview-stans-buildtech.mp4",
  },
  proximo: {
    cover: {
      kind: "photo",
      src: "/work/proximo/editorial-stripe.webp",
      alt: "Proximo campaign photograph of a model in a striped shirt and pleated trousers",
      position: "50% 30%",
    },
    previewVideo: "/videos/preview-proximo.mp4",
  },
  "take-solution": {
    cover: {
      kind: "device",
      src: "/work/take-solution/mobile.webp",
      alt: "The Take Solution website on a phone, on an orange ground",
      ground: "#ff5f1f",
    },
    previewVideo: "/videos/preview-take-solution.mp4",
  },
};

/** Optional full-width film at the top of a case study's gallery. */
export const caseFilms: Record<string, string> = {
  "stans-buildtech": "/videos/stans-architecture.mp4",
  proximo: "/videos/proximo-fashion.mp4",
  "take-solution": "/videos/take-solution-technology.mp4",
};

/** Photograph shown beside each link in the full-screen menu. */
export const menuPreviews: Record<string, Still> = {
  "/": { src: "/images/menu/home.webp", alt: "", position: "50% 60%" },
  "/work": { src: "/images/menu/work.webp", alt: "", position: "50% 85%" },
  "/services": { src: "/images/menu/services.webp", alt: "", position: "50% 75%" },
  "/about": { src: "/images/menu/about.webp", alt: "", position: "50% 75%" },
  "/team": { src: "/images/menu/team.webp", alt: "", position: "50% 75%" },
  "/contact": { src: "/images/menu/contact.webp", alt: "", position: "50% 70%" },
};
