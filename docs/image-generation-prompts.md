# Image generation prompts

Prompts for ChatGPT image generation. Save each result as WebP under the exact name given and rebuild; the site picks it
up by itself. See [media-guide.md](media-guide.md) for how slots and fallbacks work.

**Every image here is already in place.** Use these prompts to replace one. If a file is removed, its slot goes back to
approved project photography.

**The shared look.** Add this line to the end of every prompt:

> Editorial photography, late-afternoon Mumbai sun, warm directional light, deep natural shadows, restrained palette
> of ivory, concrete, ink and one clear blue, fine film grain, realistic materials. No text, no logos, no watermark,
> no borders.

**Keep it honest.** These are supporting images for the studio's own pages. Never use a generated picture as a client's
website, product or building, as a founder's portrait, or inside `public/work/`.

---

## Hero

### Desktop poster (supplied)

| | |
| --- | --- |
| **File** | `hero-poster.webp` |
| **Folder** | `public/images/` |
| **Size** | 2560 × 1440 |
| **Ratio** | 16:9 |
| **Appears** | Homepage hero, wide screens |

> A sophisticated adult Indian man in his late twenties with loose dark curls, wearing a premium blue and ivory striped
> formal shirt, stands beside contemporary concrete architecture in Mumbai and looks up and out to the right. Seen from
> slightly below with a 50mm lens. He fills the right half of the frame. The entire left half is a concrete wall in
> deep, almost black shadow, empty and uncluttered. Warm low sun falls across his face, neck and collar. A wedge of
> clear blue sky at the upper right.

### Mobile poster (supplied)

| | |
| --- | --- |
| **File** | `hero-mobile-poster.webp` |
| **Folder** | `public/images/` |
| **Size** | 1440 × 2560 |
| **Ratio** | 9:16 |
| **Appears** | Homepage hero, phones and portrait tablets |

> The same man, shirt, light and building as the reference image, recomposed for a tall frame. His face is in the upper
> half, between a fifth and just under half way down. Below the collar, the shirt falls smoothly into deep shadow, so
> the lower 45% of the picture is dark and quiet. Concrete terraces cross behind him; blue sky at the upper right.

Attach the desktop poster as a reference so both show the same person.

---

## Studio and contact

### Studio atmosphere

| | |
| --- | --- |
| **File** | `studio-atmosphere.webp` |
| **Folder** | `public/images/` |
| **Size** | 1600 × 2000 |
| **Ratio** | 4:5 |
| **Appears** | About page, beside the studio story |

A real photograph of your own desk is better than any prompt. If you don't have one:

> A quiet corner of a small design studio. A pale wooden table by a tall window, seen from standing height: loose paper
> sketches, a folded length of blue striped cotton, a closed dark laptop, a steel scale rule and a glass of chai. Late
> sun crosses the table in one diagonal band. A bare plaster wall behind. No people, nothing readable on the paper.

### Contact, dusk

| | |
| --- | --- |
| **File** | `contact-dusk.webp` |
| **Folder** | `public/images/` |
| **Size** | 2560 × 1440 |
| **Ratio** | 16:9 |
| **Appears** | Behind "Let's build something." at the end of every page |

> Mumbai just after sunset from a high terrace facing the sea. The skyline is a low dark silhouette along the bottom
> quarter of the frame. One narrow band of amber fades along the horizon under a wide, empty sky that deepens from blue
> to near black. A few windows are lit. At least two thirds of the picture is dark and uncluttered.

White type sits across the whole frame. If any part of the sky is brighter than a mid grey, darken it before export.

---

## Portfolio background gallery

Twelve quiet photographs behind the project covers, shown at about 40% strength. They need one clear shape each and
no small detail. All share these settings:

| | |
| --- | --- |
| **Folder** | `public/images/backdrop/` |
| **Size** | 800 × 1000 |
| **Ratio** | 4:5 |
| **Appears** | Homepage, behind Selected work, on tablets and wider |

### Architecture

| File | Prompt |
| --- | --- |
| `concrete-balconies.webp` | Curved concrete balconies of a 1970s Mumbai apartment building, photographed straight on and tightly cropped so the bands fill the frame. Sun from the left, a soft shadow under each band. |
| `glass-and-cloud.webp` | A plain glass curtain wall reflecting blue sky and one slow cloud. Thin dark mullions form a calm grid. Seen from slightly below. |
| `terracotta-wall.webp` | A wall of large terracotta stone blocks in raking sun, with one long diagonal shadow across the lower half. No people. |
| `palm-shadow.webp` | The sharp shadow of a palm tree across a warm, bare concrete wall. The tree itself is out of frame. |
| `tower-grid.webp` | The corner of a modern residential tower against a clear deep blue sky, windows and slabs forming a strict grid, verticals perfectly straight. |
| `building-site.webp` | Steel reinforcement bars rising from fresh concrete in low sun, with long parallel shadows. No people, no machinery. |

### Fashion and fabric

| File | Prompt |
| --- | --- |
| `striped-cotton.webp` | Fine blue and ivory striped cotton folded into one soft wave, lit from the side so the weave shows. Macro, filling the frame, stripes crisp and continuous. |
| `swatch-book.webp` | An open tailor's swatch book with pinked edges, checks and stripes in grey and navy, on dark wood. Black and white. No readable labels. |
| `tailor-table.webp` | A tailor's table from directly above: chalk, shears and a half-cut ivory shirt panel on brown paper. Late window light from the left. |
| `dark-linen.webp` | The placket of a black linen kurta in close-up, three plain buttons, soft side light, deep navy background. No face. |
| `collar-buttons.webp` | Four dark horn buttons on a folded grey wool collar. Macro, shallow focus, strong side light. Black and white. |

### Technology

| File | Prompt |
| --- | --- |
| `interface-detail.webp` | A matte black phone lying face down on orange paper, with a hard diagonal shadow. Only the edge and one corner of the phone are in frame. No logo, no screen, no interface. |

---

## Optional compositions

These have no slot of their own yet. They are useful for social posts, proposals and the showreel. Save them outside
the website, or add a slot to `src/content/media.ts` first.

### Technology product still

| | |
| --- | --- |
| **File** | `technology-still.webp` |
| **Folder** | `public/images/` |
| **Size** | 1600 × 2000 |
| **Ratio** | 4:5 |
| **Appears** | Not on the site; for social posts and proposals |

> A matte black phone with a blank dark screen stands at a slight angle on a sheet of vivid orange paper that curves up
> behind it. One hard light from the upper left, a crisp diagonal shadow to the right. Product photography, 85mm,
> exact edges. The screen is empty.

Place a real screenshot on the blank screen afterwards. Don't ask the image model to draw an interface.

### Fashion supporting image

| | |
| --- | --- |
| **File** | `fashion-detail.webp` |
| **Folder** | `public/images/` |
| **Size** | 1600 × 2000 |
| **Ratio** | 4:5 |
| **Appears** | Not on the site; for social posts and proposals |

> The rolled cuff and forearm of an adult Indian man in a blue and ivory striped shirt, his hand resting on a sunlit
> concrete ledge. Cropped from shoulder to hand, no face. 85mm, shallow focus, warm low sun, visible weave.

---

## Before you save

1. Zoom in on hands, stripes, buttons and straight lines. Regenerate if anything bends or repeats.
2. Look for stray lettering, especially on fabric labels and buildings.
3. Crop to the exact ratio, resize, then export WebP at about quality 80.
4. Keep the original PNG outside the repository.

## Menu and services set

Made with Nano Banana 3 in Google Flow: 4:5, 2K, High thinking, then saved as 1200 × 1500 WebP.

**Menu look:** hard late-afternoon Mumbai sun from the left, diagonal shadows rising left to right, terracotta plaster, ivory stone, one cobalt blue, fine film grain. No people, text or logos.

| File | Subject |
| --- | --- |
| `menu/home.webp` | Open doorway and steps to a blue sky, with a four-pointed star of light on the steps |
| `menu/work.webp` | Folded striped shirt, tower model and blank phone on a stone shelf |
| `menu/services.webp` | Balanced sphere, cylinder, brass slab and blue arch |
| `menu/about.webp` | Sunlit worktable with a paper roll and brass lamp |
| `menu/team.webp` | Four different empty chairs, close together |
| `menu/contact.webp` | Blue rotary telephone, receiver off the hook |

**Services look:** ink-black ground, one hard warm light from the upper left, cobalt blue, ivory and orange.

| File | Subject |
| --- | --- |
| `services/design.webp` | Layered cut-paper arcs with a brass compass |
| `services/development.webp` | Phone separated into floating layers, all blank |
| `services/engineering.webp` | Machined gears around a glowing core |
