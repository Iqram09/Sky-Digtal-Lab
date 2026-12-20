# Media guide

How to add or replace the photographs and films on the site.

1. Export the file to the name and size below.
2. Put it in the folder shown.
3. Restart `npm run dev`, or run `npm run build` again.

That is all. Every slot is listed in `src/content/media.ts`, and the site checks at build time which files
exist. A missing file never shows as a broken image: the slot uses its fallback, or is left out.

Files smaller than 2 KB are ignored, so an empty or failed export can't reach the site.

## Already in place

| File | Used for |
| --- | --- |
| `public/images/hero-poster.webp` (1672 × 941) | Homepage hero, wide screens |
| `public/images/hero-mobile-poster.webp` (941 × 1672) | Homepage hero, phones and portrait tablets |
| `public/images/hero-fallback.webp` | Hero if both posters are removed (graded Sky Annex render) |
| `public/images/backdrop/*.webp` (800 × 1000) | The twelve photographs behind Selected work |
| `public/images/studio-atmosphere.webp` (1600 × 2000) | About page |
| `public/images/contact-dusk.webp` (2560 × 1440) | Behind the closing section on every page |
| `public/images/menu/*.webp` | Beside the links in the full-screen menu, 1200 × 1500. Generated with Nano Banana in Google Flow |
| `public/images/services/*.webp` | Design, Development and Engineering on the homepage, 1200 × 1500. Generated with Nano Banana in Google Flow |
| `public/images/gallery/*.webp` | Fallbacks for the backdrop, cropped from delivered projects |
| `public/videos/*.mp4` | All ten films, made in the Remotion project beside this one |

The films are made in `../Sky-Remotion`. To change one, edit it there and run `npm run render -- --install`. To use a film
from somewhere else, save it under the same name in `public/videos/`.

The posters are sharp up to about 1700 px wide. For very large monitors, export the desktop poster again at
2560 × 1440 under the same name.

## Films

| File | Size and shape | Length | What happens when you add it |
| --- | --- | --- | --- |
| `public/videos/hero-desktop.mp4` | 1920 × 1080, 16:9 | 21 s loop | Plays behind the hero; a pause button appears |
| `public/videos/hero-mobile.mp4` | 1080 × 1920, 9:16 | 21 s loop | The same, on phones |
| `public/videos/showreel.mp4` | 1920 × 1080, 16:9 | 15–24 s | **Play reel** appears in the hero |
| `public/videos/closing-sequence.mp4` | 1920 × 1080, 16:9 | 8 s, plays once | Plays behind "Let's build something." |
| `public/videos/stans-architecture.mp4` | 1920 × 1080, 16:9 | 8 s, plays once | Full-width film in the Stans Buildtech case study |
| `public/videos/proximo-fashion.mp4` | 1920 × 1080, 16:9 | 8 s, plays once | Full-width film in the Proximo case study |
| `public/videos/take-solution-technology.mp4` | 1920 × 1080, 16:9 | 8 s, plays once | Full-width film in the Take Solution case study |
| `public/videos/preview-stans-buildtech.mp4` | 1280 × 800, 16:10 | 5–8 s loop | Plays when the project cover is hovered |
| `public/videos/preview-proximo.mp4` | 1280 × 800, 16:10 | 5–8 s loop | The same |
| `public/videos/preview-take-solution.mp4` | 1280 × 800, 16:10 | 5–8 s loop | The same |

If only one of the two hero films exists, it is used on every screen.

The three `preview-` films must always show **the real client websites**, never generated interfaces.

### Export settings

- MP4, H.264 (High profile), 8-bit 4:2:0 colour, 24 or 25 frames per second.
- No audio track on anything except the showreel.
- "Fast start" / "web optimised" switched on, so playback begins before the download ends.
- Aim for 6.5 MB or less for the 21-second hero, 4 MB for the mobile hero (an 8-second loop: 2.5 and 1.5), 1 MB for previews, 12 MB for the showreel.

With FFmpeg:

```bash
ffmpeg -i flow-export.mp4 -an -vf "scale=1920:-2,fps=24" -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 24 -preset slow -movflags +faststart hero-desktop.mp4
```

### Match the poster to the film

The poster is on screen first and the film fades in over it. For an invisible change, use the film's first frame:

```bash
ffmpeg -i hero-desktop.mp4 -frames:v 1 -c:v libwebp -quality 82 hero-poster.webp
```

### How the hero film behaves

- The poster shows at once; the film is requested only after the page has loaded.
- It is muted, loops and plays inline. It stops when scrolled past and when the tab is hidden.
- Visitors can pause it, and it stays paused.
- With reduced motion, data saver or a 2G connection, the film is never downloaded.
- If it fails to load or the browser refuses to play it, the poster simply stays.

## Photographs

| File | Size | Where |
| --- | --- | --- |
| `public/images/studio-atmosphere.webp` | 1600 × 2000 (4:5) | About page |
| `public/images/contact-dusk.webp` | 2560 × 1440 (16:9) | Behind "Let's build something." on every page |
| `public/images/backdrop/*.webp` | 800 × 1000 (4:5) | The quiet wall behind Selected work |

The twelve backdrop names, left to right and top row first: `concrete-balconies`, `striped-cotton`,
`glass-and-cloud`, `terracotta-wall`, `palm-shadow`, `interface-detail`, `swatch-book`, `tower-grid`,
`tailor-table`, `building-site`, `dark-linen`, `collar-buttons`. Add as many or as few as you like.

All of these are in place. Prompts for replacing them are in [image-generation-prompts.md](image-generation-prompts.md). Export WebP at about
quality 80. Next.js makes the smaller sizes.

## Founder portraits

Save real portraits (1200 × 1500, 4:5) to `public/images/team/`, then set `portrait` for each person in
`src/content/team.ts`:

```ts
portrait: "/images/team/iqram-patel.webp",
```

Until then the Team page shows a typographic initial. Don't use generated faces here.

## Keeping generated and real work apart

- Generated images belong only in `public/images/` and generated films only in `public/videos/`.
- `public/work/<client>/` is for real client material: screenshots, photography, renders and logos.
- Never generate a client's website, product or building and present it as delivered work.
- The films mix four generated clips with real client websites and photography. Only the real material shows client work.

## Changing a focal point

Each entry in `src/content/media.ts` can have a `position`, written like CSS `object-position`. `"50% 20%"` keeps the
point half way across and a fifth of the way down in frame on every screen size.
