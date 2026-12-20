import Link from "next/link";
import Star from "@/components/brand/Star";
import ArrowLink from "@/components/ui/ArrowLink";
import Parallax from "@/components/ui/Parallax";
import Reveal, { Headline } from "@/components/ui/Reveal";
import { team } from "@/content/team";

/** One flat field of electric blue. Type does the work: there are no founder portraits to show yet. */
export default function Studio() {
  return (
    <section aria-labelledby="studio-title" className="surface-blue relative overflow-hidden bg-background py-section">
      {/* A single star, cropped by the edge, a shade deeper than its ground. */}
      <div aria-hidden className="pointer-events-none absolute -right-[16vw] top-[6%] w-[62vw] text-panel md:w-[46vw]">
        <Parallax amount={10}>
          <Star className="block w-full" />
        </Parallax>
      </div>

      <div className="shell relative">
        <Headline id="studio-title" className="optical text-mega max-md:text-[16.5vw]">
          <span>Small studio.</span>
          <span className="block md:pl-[8.5vw]">
            <em>Big ambitions.</em>
          </span>
        </Headline>

        <div className="mt-16 grid gap-y-14 md:mt-[9vw] md:grid-cols-12 md:gap-x-6">
          <Reveal className="md:col-span-5 lg:col-span-4">
            <p className="text-lead font-medium">
              Sky Digital Lab is an independent digital studio from Mumbai. Design, development and engineering happen
              at one table, so the idea you approve is the thing we build.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-1">
              <ArrowLink href="/about">About the studio</ArrowLink>
              <ArrowLink href="/team">Meet the team</ArrowLink>
            </div>
          </Reveal>

          <ul className="md:col-span-7 lg:col-span-6 lg:col-start-7">
            {team.map((member, index) => (
              <Reveal as="li" key={member.slug} delay={0.08 + index * 0.08} className="border-t border-line last:border-b">
                <Link
                  href={`/team#${member.slug}`}
                  className="group grid gap-x-8 gap-y-1 py-6 md:py-7 lg:grid-cols-[1fr_15rem] lg:items-baseline"
                >
                  <span className="headline text-[clamp(2rem,3.6vw,4.5rem)] leading-none tracking-[-0.05em]">
                    {member.name}{" "}
                    <span aria-hidden className="arrow text-[0.6em]">
                      ↗
                    </span>
                  </span>
                  <span className="text-small text-muted">{member.role}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
