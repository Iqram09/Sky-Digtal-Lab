import Image from "next/image";
import SkyLine from "@/components/brand/SkyLine";
import Page from "@/components/layout/Page";
import PageIntro from "@/components/layout/PageIntro";
import Closing from "@/components/sections/Closing";
import ArrowLink from "@/components/ui/ArrowLink";
import Reveal, { Headline, RevealImage } from "@/components/ui/Reveal";
import { team, type TeamMember } from "@/content/team";
import { pageMetadata } from "@/lib/metadata";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Our Team",
  description:
    "Meet the founders of Sky Digital Lab: Iqram Patel (technology, development and architecture) and Rashid (business, client relationships and design).",
  path: "/team",
});

const collaboration = [
  {
    title: "Technology",
    owner: "Iqram",
    text: "Architecture, development, integrations and deployment: how the solution is built and kept running.",
  },
  {
    title: "Business and design",
    owner: "Rashid",
    text: "Requirements, design direction and the project plan: what gets built, and why.",
  },
];

/** A real portrait when there is one; otherwise the founder's initial as a poster. Never a stand-in face. */
function Portrait({ member, tone }: { member: TeamMember; tone: string }) {
  if (member.portrait) {
    return (
      <Image
        src={member.portrait}
        alt={`Portrait of ${member.name}`}
        fill
        sizes="(max-width: 768px) 92vw, 40vw"
        className="object-cover"
      />
    );
  }
  return (
    <div aria-hidden className={cn("absolute inset-0 bg-background", tone)} style={{ containerType: "inline-size" }}>
      <span className="absolute inset-x-0 top-[5cqw] block text-center font-serif text-[112cqw] italic leading-[0.95]">
        {member.name.charAt(0)}
      </span>
      <SkyLine className="absolute inset-x-0 bottom-[9%] h-[11%] text-foreground/60" star={84} starClassName="w-[9cqw] text-foreground" />
    </div>
  );
}

export default function TeamPage() {
  return (
    <Page>
      <PageIntro
        label="Our team"
        title={["The people", <em key="behind">behind the work.</em>]}
        intro="Two perspectives. One shared commitment to building better digital experiences."
      />

      <div className="surface-light bg-background pb-section">
        {team.map((member, index) => {
          const mirrored = index % 2 === 1;
          return (
            <article
              key={member.slug}
              id={member.slug}
              aria-labelledby={`${member.slug}-name`}
              className="shell scroll-mt-24 pt-16 first:pt-0 md:pt-section md:first:pt-4"
            >
              <div className="grid gap-x-6 gap-y-8 md:grid-cols-12 md:items-end">
                <RevealImage
                  className={cn(
                    "aspect-[4/5] rounded-card md:row-start-1",
                    mirrored ? "md:col-span-5 md:col-start-8" : "md:col-span-5 md:col-start-1"
                  )}
                >
                  <Portrait member={member} tone={mirrored ? "surface-dark" : "surface-blue"} />
                </RevealImage>

                <div className={cn("relative z-1 md:row-start-1", mirrored ? "md:col-span-6 md:col-start-1" : "md:col-span-6 md:col-start-7")}>
                  <p className="label text-subtle">Founder, {member.focus}</p>
                  <Headline id={`${member.slug}-name`} className="optical mt-3 text-[clamp(3rem,7vw,9.5rem)] leading-[0.92] tracking-[-0.055em]">
                    {member.name}
                  </Headline>
                  <Reveal>
                    <p className="mt-4 text-lead font-medium">{member.role}</p>
                    <p className="mt-6 max-w-xl text-body text-muted">{member.bio}</p>
                    <h3 className="sr-only">Responsibilities</h3>
                    <ul className="mt-8 grid max-w-xl gap-x-6 text-body font-medium sm:grid-cols-2">
                      {member.responsibilities.map((item) => (
                        <li key={item} className="border-t border-line py-2.5">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <section aria-labelledby="together-title" className="surface-dark bg-background pt-section">
        <div className="shell">
          <Headline id="together-title" className="text-h2">
            <span>
              Both at the table, <em>from day one.</em>
            </span>
          </Headline>
          <ol className="mt-12 grid md:mt-20 md:grid-cols-2">
            {collaboration.map((item) => (
              <li key={item.title} className="border-t border-line py-8 md:border-l md:border-t-0 md:px-[2.4vw] md:first:border-l-0 md:first:pl-0">
                <p className="text-small text-subtle">{item.owner}</p>
                <h3 className="mt-2 text-h3 font-semibold">{item.title}</h3>
                <p className="mt-3 max-w-md text-body text-muted">{item.text}</p>
              </li>
            ))}
          </ol>
          <Reveal className="mt-10 max-w-2xl md:mt-16">
            <p className="text-lead text-muted">
              You get one point of contact and a team that already agrees on the plan. When a project needs a skill we
              don&apos;t have in-house, we bring in qualified specialists and stay accountable for the result.
            </p>
            <ArrowLink href="/about" className="mt-5">
              About the studio
            </ArrowLink>
          </Reveal>
        </div>
      </section>

      <Closing
        lines={["Talk to", "the makers."]}
        text="No hand-offs between sales and delivery. The team you talk to is the team that does the work."
      />
    </Page>
  );
}
