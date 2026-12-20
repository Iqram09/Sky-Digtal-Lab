import Image from "next/image";
import Page from "@/components/layout/Page";
import PageIntro from "@/components/layout/PageIntro";
import Closing from "@/components/sections/Closing";
import ArrowLink from "@/components/ui/ArrowLink";
import Parallax from "@/components/ui/Parallax";
import Reveal, { Headline, RevealImage } from "@/components/ui/Reveal";
import StarLabel from "@/components/ui/StarLabel";
import { studioImage } from "@/content/media";
import { mission, pillars, values, vision, workingPrinciples } from "@/content/studio";
import { resolveImage } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Who Sky Digital Lab is, what we believe and how we work: a technology and creative studio combining business understanding, thoughtful design and software engineering.",
  path: "/about",
});

export default function AboutPage() {
  const atmosphere = resolveImage(studioImage);

  return (
    <Page>
      <PageIntro
        label="The studio"
        title={["Clear thinking,", <em key="built">built well.</em>]}
        intro="Sky Digital Lab is an independent digital studio in Mumbai. We combine business understanding, thoughtful design and software engineering to build digital products that do what they were meant to do."
      />

      {/* Two photographs off each other's baseline, with the story running between them */}
      <section aria-labelledby="who-title" className="surface-light bg-background pb-section">
        <div className="shell grid gap-x-6 gap-y-14 md:grid-cols-12">
          <div className="md:col-span-7">
            <RevealImage className="aspect-[4/5] rounded-card md:aspect-[5/6]">
              <Parallax>
                <Image
                  src="/work/stans-buildtech/render-sky-annex.webp"
                  alt="The Sky Annex tower, rendered for Stans Buildtech, rising over palm trees and an elevated rail line"
                  fill
                  sizes="(max-width: 768px) 92vw, 56vw"
                  className="object-cover object-[35%_20%]"
                />
              </Parallax>
            </RevealImage>
            <p className="mt-3 text-small text-muted">Sky Annex, from our website for Mumbai developer Stans Buildtech.</p>
          </div>

          <div className="md:col-span-5 md:pl-[2vw] lg:col-span-4 lg:col-start-9 lg:pl-0">
            <h2 id="who-title" className="sr-only">
              Who we are
            </h2>
            <Reveal>
              <p className="text-h3 font-semibold">
                The people who understand your business sit next to the people who design and build for it.
              </p>
            </Reveal>
            <Reveal className="mt-8 flex flex-col gap-5 text-body text-muted">
              <p>
                That matters because most digital projects go wrong in the gaps: between what a business needs and what
                gets designed, and between what gets designed and what gets built. We keep strategy, design and
                engineering in one conversation so nothing is lost in translation.
              </p>
              <p>
                We write plainly, plan realistically and tell clients what we think, including when something isn&apos;t
                worth building.
              </p>
            </Reveal>
            {atmosphere ? (
              <figure className="mt-12 md:mt-[6vw]">
                <RevealImage className="aspect-[4/5] w-3/4 rounded-card md:w-full">
                  <Image src={atmosphere.src} alt={atmosphere.alt} fill sizes="(max-width: 768px) 70vw, 30vw" className="object-cover" />
                </RevealImage>
              </figure>
            ) : null}
          </div>
        </div>

        <ul className="shell mt-section grid gap-y-10 md:grid-cols-3 md:gap-x-6">
          {pillars.map((pillar, index) => (
            <Reveal as="li" key={pillar.title} delay={index * 0.08}>
              <h3 className="headline text-[clamp(2.25rem,4.4vw,5.5rem)] leading-none tracking-[-0.05em]">{pillar.title}</h3>
              <p className="mt-4 max-w-xs text-body text-muted">{pillar.description}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Mission and vision */}
      <section aria-labelledby="mission-title" className="surface-blue bg-background py-section">
        <div className="shell">
          <h2 id="mission-title">
            <StarLabel starClassName="text-white">Our mission</StarLabel>
          </h2>
          <Reveal>
            <p className="mt-6 text-[clamp(1.875rem,4.6vw,6.5rem)] font-bold leading-[1.04] tracking-[-0.05em]">{mission}</p>
          </Reveal>
          <div className="mt-16 grid gap-x-6 gap-y-4 border-t border-line pt-6 md:mt-[8vw] md:grid-cols-12">
            <h2 className="label md:col-span-4">Our vision</h2>
            <p className="text-lead md:col-span-7 md:col-start-6">{vision}</p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-title" className="surface-light bg-background py-section">
        <div className="shell">
          <Headline id="values-title" className="text-h2">
            <span>
              What we <em>hold to.</em>
            </span>
          </Headline>
          <ul className="mt-12 md:mt-20">
            {values.map((value) => (
              <li
                key={value.title}
                className="group grid items-baseline gap-x-6 gap-y-2 border-t border-line py-6 last:border-b md:grid-cols-12 md:py-5"
              >
                <h3 className="headline text-[clamp(1.875rem,4.2vw,5.25rem)] leading-tight tracking-[-0.05em] transition-[translate,color] duration-500 ease-sky md:col-span-7 md:group-hover:translate-x-[0.3em] md:group-hover:text-sky">
                  {value.title}
                </h3>
                <p className="max-w-md text-body text-muted md:col-span-5">{value.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we work */}
      <section aria-labelledby="approach-title" className="surface-dark bg-background pt-section">
        <div className="shell grid gap-x-6 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Headline id="approach-title" className="text-h2">
              Less fuss,
              <em>more finish.</em>
            </Headline>
            <Reveal className="mt-8 max-w-md text-body text-muted">
              <p>
                When a project calls for a skill we don&apos;t have in-house, we may bring in qualified external
                specialists. We tell you when we do, and we stay accountable for the deliverables we agreed with you.
              </p>
              <ArrowLink href="/team" className="mt-6 text-foreground">
                Meet the team
              </ArrowLink>
            </Reveal>
          </div>
          <dl className="lg:col-span-6 lg:col-start-7">
            {workingPrinciples.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05} className="border-t border-line py-6 last:border-b md:py-8">
                <dt className="text-h3 font-semibold">{item.title}</dt>
                <dd className="mt-2 max-w-lg text-body text-muted">{item.description}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <Closing />
    </Page>
  );
}
