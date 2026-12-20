import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const svgSource = (svg: Buffer) => `data:image/svg+xml;base64,${svg.toString("base64")}`;

// The supplied artwork, untouched, and Manrope for the labels. Paths stay
// literal so the bundler traces only these two files.
const [logoFile, manrope] = await Promise.all([
  readFile(join(process.cwd(), "public/brand/sdl-primary-white.svg")),
  readFile(join(process.cwd(), "assets/fonts/manrope-latin-500-normal.woff")),
]);
const logo = svgSource(logoFile);

/** Ink ground with the rising Sky line and the star, in the brand blue, resting on it. */
const ground = svgSource(
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">` +
      `<rect width="1200" height="630" fill="#101012"/>` +
      `<path d="M0 560L1200 440L1200 630L0 630Z" fill="#2149f5"/>` +
      `<path transform="translate(1034 410) scale(1.5)" fill="#ffffff" d="M23.5 0C25.85 13.92 33.37 21.6 47 24C33.37 26.4 25.85 34.08 23.5 48C21.15 34.08 13.63 26.4 0 24C13.63 21.6 21.15 13.92 23.5 0Z"/>` +
      `</svg>`
  )
);

const label = {
  position: "absolute",
  display: "flex",
  fontSize: 17,
  letterSpacing: "5px",
  textTransform: "uppercase",
  color: "#ffffff",
} as const;

/** Share card: the white primary logo on ink, cut by the Sky diagonal. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          fontFamily: "Manrope",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by Satori, not the browser */}
        <img src={ground} alt="" width={1200} height={630} style={{ position: "absolute", left: 0, top: 0 }} />

        <div style={{ ...label, top: 64, right: 80 }}>Mumbai, India</div>

        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by Satori, not the browser */}
        <img src={logo} alt="" width={500} height={315} style={{ position: "absolute", left: 80, top: 90 }} />

        <div style={{ ...label, bottom: 44, left: 80, fontSize: 20, letterSpacing: "1px", textTransform: "none" }}>
          {new URL(site.url).host}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Manrope", data: manrope, weight: 500, style: "normal" }],
    }
  );
}
