# Sky Digital Lab · Video brief

The site recognises ten MP4s in `public/videos/`. Six use image-to-video generation, three use real site recordings, and one is an edit. The supplied PNGs are creative starting frames. They do not document actual client properties, people or products.

## Google Flow

1. Open [Google Flow](https://flow.google.com/) and choose a project. In the prompt box select the video model, then Video and Frames. Select Veo 3.1 Lite if available, or an equivalent model supporting the requested ratio and length. Check the displayed credit cost first.
2. Add the numbered PNG from `Flow/` as the first frame. For the two hero loops, set the same PNG as the end frame if available. Leave the end frame empty on clips 03–06.
3. Select the ratio below and eight seconds. Use the matching TXT as your entire prompt. Generate one take first. If the tool only offers a shorter duration, use a compatible eight-second model.
4. Keep the original outside the public folder. Inspect at full size and verify identity, straight lines and motion before encoding. For other image-to-video tools, use the same PNG, motion paragraph and duration. Follow the tool’s attribution terms.

## Export and integration

| Files | Final frame size | Length | Target |
| --- | --- | --- | --- |
| Desktop hero | 1920 × 1080 | 8 s | ≤ 2.5 MB |
| Mobile hero | 1080 × 1920 | 8 s | ≤ 1.5 MB |
| Case films and closing | 1920 × 1080 | 8 s | Keep lightweight |
| Real previews | 1280 × 800 | 7 s | ≤ 1 MB each |
| Edited showreel | 1920 × 1080 | 21 s | ≤ 12 MB |

Use H.264 High Profile, 8-bit yuv420p, 24 fps and fast start. Mute all outputs and remove audio. Optional licensed music belongs only in the reel. If a source is 720p, use a supported higher-resolution export if available. Resizing to 1080p alone will not restore detail.

Keep full-resolution originals outside the project. Put both hero loops in place together because one will otherwise serve both layouts. Website files must be larger than 2 KB. Restart the dev server or rebuild after adding assets. If a clip is missing, leave it absent.

### Example encoding

From a separate export directory, use a fresh output filename. For mobile substitute 1080:1920. For previews substitute 1280:800. Measure file sizes and adjust compression if necessary.

```sh
ffmpeg -n -i input.mp4 -an -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=24" -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 24 -preset slow -movflags +faststart export.mp4
```

[Google Flow video guide](https://support.google.com/flow/answer/16353334?hl=en) · [Model and duration options](https://support.google.com/flow/answer/16352836?hl=en)

## 01 · Desktop hero

**Loop · 8 s · 16:9**  
Output `public/videos/hero-desktop.mp4`  
Opening frame `Flow/01-hero-desktop.png`  
Use this PNG at both ends if available. Keep the left half clear for the headline.

Make an eight-second seamless widescreen loop from the supplied first frame. A low-angle editorial portrait in Mumbai, with the man held on the right and the shaded wall filling the left. Lock the camera, focus and exposure. Hold for half a second. A passing breeze barely lifts the tips of his curls. He draws one gentle breath, shifting the cotton at his shoulder by a few millimetres. His gaze stays off screen to the right. In the final second the breeze eases and the image settles back into the starting pose. Preserve his exact identity, collar, straight woven stripes, concrete edges and late sunlight. Make the join invisible. Keep the left half dark and quiet. No zoom, cuts, eye contact, new objects, moving shadows, speaking, titles, branding or music.

**Review** — Loop twice. Check the face, striped shoulder and shadowed wall for a jump.

## 02 · Mobile hero

**Loop · 8 s · 9:16**  
Output `public/videos/hero-mobile.mp4`  
Opening frame `Flow/02-hero-mobile.png`  
Use the portrait PNG at both ends if available. Preserve the lower shadow for mobile copy.

Animate the attached vertical portrait for eight seconds in one locked 9:16 shot. Keep the entire head and hair within the upper half of this tall composition. The adult man in the striped cotton shirt looks beyond the right edge, perfectly calm. A warm coastal breeze stirs just a few strands of hair, followed by one quiet breath. Keep his jaw, eyes, collar shape, stripe spacing, skin texture and the diagonal architectural lines consistent. Preserve the inky shadow across the lower shirt throughout. Let his breathing settle so the first and last frames meet in the same pose. Unchanged focal length, framing and light. No sideways drift, reframing, artificial fabric ripples, speech, music, logos or written words.

**Review** — Check the lower half behind white text. Watch for cropped hair and crawling stripes.

## 03 · Proximo · fabric

**Play once · 8 s · 16:9**  
Output `public/videos/proximo-fashion.mp4`  
Opening frame `Flow/03-proximo-fashion.png`  
Use the supplied collar still as the opening frame. Leave the end frame empty.

From the supplied photograph, film one unbroken eight-second study of striped cotton in a Mumbai atelier. Keep the lens just above the worktop. Start focused on the foreground weave. A slow controlled slider move of roughly five centimetres to the right reveals the contour of the existing fold. From seconds three to six, pull focus gently from the closest stripe to the stitched collar point on the right. Finish by holding that edge in focus. Keep the fabric at rest and the low window light consistent. Reproduce the tactile grain, alternating ivory and blue yarns and subtle golden highlights. The stripes follow the same cloth throughout. No extra garment, hands, labels, logos, letters, artificial sparkle, cuts, narration or music.

**Review** — Watch the weave during the focus change. Cut to the real store while the collar edge is sharp.

## 04 · Stans · architecture

**Play once · 8 s · 16:9**  
Output `public/videos/stans-architecture.mp4`  
Opening frame `Flow/04-stans-architecture.png`  
Use the balcony image as an illustrative opening shot. Keep real Stans renders in the project gallery.

Create an eight-second architectural detail shot from this frame. Move the camera slowly upward on a stabilized vertical slider, travelling a small fraction of one floor. Let the curved balcony edges move gently down through the composition. Keep the lens level and architectural verticals parallel. Maintain the same sunlight from the left, sky colour, railings, windows and evenly spaced concrete bands. A light sea breeze stirs the foreground palm tips once, with a tiny movement in the planted edges. Settle to a still frame for the last second. Use a restrained 35mm architectural documentary look. No full-building reveal, invented rooftop, extra floors, bent rails, new windows, construction signage, people, time lapse, titles, speech or music.

**Review** — Check railings frame by frame. The tower is fictional. Keep the film separate from named property details.

## 05 · Take Solution · device

**Play once · 8 s · 16:9**  
Output `public/videos/take-solution-technology.mp4`  
Opening frame `Flow/05-take-solution-technology.png`  
Use the blank phone frame. Cut to an authentic screen recording in the reel.

Create one eight-second, high-end product shot from the attached photograph. A matte black handset rests flat on fine orange paper. Hold the opening composition briefly, then make a tiny, stabilized clockwise camera arc of five degrees over six seconds, as if on a precision tabletop rig. Maintain generous separation from the frame edges with the whole device in view. Its outline stays rigid, its contact shadow grounded, and its display entirely black. The viewing angle moves a very thin warm highlight down one metal edge. Keep the orange background, fine grain and light direction steady. Hold the final composition for a second. No phone rotation, floating, screen illumination, interface, icons, words, logos, fingers, distortion, additional props, cut, voice or music.

**Review** — All four corners must remain visible. Reject any invented UI or brand mark.

## 06 · Closing · Mumbai at dusk

**Play once · 8 s · 16:9**  
Output `public/videos/closing-sequence.mp4`  
Opening frame `Flow/06-closing-sequence.png`  
Use the same skyline as the contact poster. Leave the end frame empty.

Animate this exact Mumbai-inspired seaside skyline for eight seconds at blue hour. Locked tripod, one continuous view. The towers stay fixed on the lower right and the dark navy sky remains open above the water. A thin gold reflection lengthens and breaks into natural ripples. Two distant apartment windows illuminate separately, one after about three seconds, another after five. The copper horizon deepens slightly without a visible jump in exposure. Keep the upper sky dark and almost unchanged to hold white lettering. Let the last second settle into a calm, stable still suitable for a long hold. No camera drift, moving buildings, added landmarks, fireworks, bright stars, moon, aircraft, new boats, bright light streaks, text, logos, voice or music.

**Review** — Preview the final held frame behind the contact copy. Add the real Sky mark separately when editing the showreel.

## 07 · Stans · project filter

**Real capture · 7 s · 16:10**  
Output `public/videos/preview-stans-buildtech.mp4`  
Capture stansbuildtech.com at 1920 × 1200. Export 1280 × 800.

Record the real public Stans Buildtech site in a clean browser. Rehearse the available project filters first. Begin on the projects view with the default filter visible. Hold for one second. Select an existing non-default status or role filter and wait for the project cards to settle. Pause so the change is clear. Restore the original filter and return the pointer outside the content. Hold for a second to match the opening. If the live page has no filters, use a short, smooth scroll to the project grid and return. Keep a separate full-resolution capture for the reel. Avoid mock screens, personal data, browser chrome and form submissions.

**Review** — The grid, scroll offset and pointer must match at both ends.

## 08 · Proximo · collection

**Real capture · 7 s · 16:10**  
Output `public/videos/preview-proximo.mp4`  
Capture proximoshirts.com at 1920 × 1200. Export 1280 × 800.

Record a real public Proximo shirt collection in a clean browser after all product photos load. Hold the opening row for one second. Hover on a shirt that has a secondary image and let the real garment detail appear. Glide down a short distance, pause, then reverse to the original scroll position and remove the pointer. If hover has no effect, use the natural scroll alone. Capture a separate full-resolution view of the matching product page for the reel. Keep the cart, checkout, notifications and any account information out of view. No generated store UI or simulated actions.

**Review** — Reject missing product photos, banners across the grid or sudden scroll resets.

## 09 · Take Solution · services

**Real capture · 7 s · 16:10**  
Output `public/videos/preview-take-solution.mp4`  
Capture digital.takesolution.co.in at 1920 × 1200. Export 1280 × 800.

Record the real public Take Solution website with no signed-in accounts or private data. Start on its dark homepage. Hold for a second, open the real Services navigation, move the pointer to a visible item and hold briefly so the option can be read. Dismiss the menu and return to the same position for the last second. If the navigation goes directly to a page, record a slow down-and-back movement over the services listing instead. Capture an extra high-resolution service detail view for the reel. Do not submit an enquiry or generate an artificial interface.

**Review** — The accent colour and text should stay crisp. Match the opening layout before the loop.

## 10 · Studio showreel

**Edit · 21 s · 16:9**  
Output `public/videos/showreel.mp4`  
Use existing clips, original screen captures and the real Sky SVG. Do not submit this edit brief to a text-to-video generator.

Assemble a silent 21-second Sky Digital Lab reel from the supplied footage. Follow the exact timeline below. Feature three genuine website recordings at full resolution. Use the original desktop captures, scale them to fit without clipping the interface, and centre them over ink black if the ratio differs. Use clean cuts on moving edges. Add project titles in the edit only if they do not cover controls. End on the supplied white Sky logo centred on #101012. Keep its aspect ratio and leave a full two-second hold. No fabricated interfaces, project claims, fake ratings, AI-rendered type, unlicensed audio or generated logos. Deliver a 1920 × 1080 H.264 MP4 at 24 fps.

| Time (s) | Subject | Edit |
|---|---|---|
| 0–2 | Portrait | Hero desktop · start with the breeze. |
| 2–3.5 | Cotton | Proximo fashion · track the stripe to the collar. |
| 3.5–7.5 | Proximo | Real collection and product page · 2 seconds each. |
| 7.5–9 | Facade | Stans architecture · match the shirt stripe to the balcony. |
| 9–13 | Stans Buildtech | Real project grid, filter change and a project detail. |
| 13–14 | Phone | Take Solution technology · use the passing edge highlight. |
| 14–18 | Take Solution | Real homepage followed by one service detail. |
| 18–19 | Dusk | Closing sequence · hold the skyline as the image darkens. |
| 19–21 | Sky Digital Lab | Place public/brand/sdl-horizontal-white.svg on #101012. |

**Review** — At 24 fps the cut contains 504 frames. Website recordings occupy 12 seconds. Check every cut and the held logo.
