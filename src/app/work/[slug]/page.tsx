import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Page from "@/components/layout/Page";
import ArrowLink from "@/components/ui/ArrowLink";
import BrowserFrame from "@/components/ui/BrowserFrame";
import ClientLogo from "@/components/ui/ClientLogo";
import IntroHeadline from "@/components/ui/IntroHeadline";
import PhoneFrame from "@/components/ui/PhoneFrame";
import Reveal, { Headline, RevealImage } from "@/components/ui/Reveal";
import CaseFilm from "@/components/sections/ClosingFilm";
import CaseGallery from "@/components/work/CaseGallery";
import CoverArt from "@/components/work/CoverArt";
import { caseFilms, projectMedia } from "@/content/media";
import { getAdjacentProject, getProject, projects } from "@/content/projects";
import { ifPresent } from "@/lib/media";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

/** Only the case studies that exist are built; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return pageMetadata({
    title: `${project.client} — Case Study`,
    description: `${project.headline} ${project.summary}`,
    path: `/work/${project.slug}`,
    // JPEG share image cropped from the real home page screenshot — WebP
    // isn't accepted by every social platform.
    image: {
      url: `/work/${project.slug}/og.jpg`,
      width: 1200,
      height: 630,
      alt: project.cover.alt,
    },
  });
}

/** A chapter: its name in the margin, its content in a wide column. */
function Chapter({ id, title, children, className }: { id: string; title: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section aria-labelledby={id} className={className ?? "surface-light bg-background pb-section"}>
      <div className="shell grid gap-x-6 gap-y-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Headline id={id} className="text-h3 lg:sticky lg:top-28">
            {title}
          </Headline>
        </div>
        <div className="lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getAdjacentProject(project.slug);
  const cover = projectMedia[project.slug].cover;
  const film = ifPresent(caseFilms[project.slug]);
  const ground: CSSProperties = { backgroundColor: project.theme.surface };
  const [lead, ...overview] = project.overview;

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: "Our Work", item: `${site.url}/work` },
      { "@type": "ListItem", position: 3, name: project.client, item: `${site.url}/work/${project.slug}` },
    ],
  };

  return (
    <Page>
      {/* Cover: the client's own colour, their photograph cut along the diagonal, their name across both. */}
      <header className="surface-dark relative flex min-h-[100svh] flex-col overflow-hidden" style={ground}>
        <div className="absolute inset-x-0 top-0 h-[64svh] md:inset-y-0 md:left-auto md:right-0 md:h-full md:w-[52%] md:[clip-path:polygon(13%_0,100%_0,100%_100%,0_100%)]">
          <div className="intro-settle absolute inset-0">
            <CoverArt art={cover} sizes="(max-width: 768px) 100vw, 52vw" preload deviceClassName="max-md:top-[14%] max-md:w-[42%] md:left-[68%] md:top-[12%] md:w-[43%]" />
          </div>
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(16_16_18/.5),transparent_24%)]" />
          <div
            aria-hidden
            className="absolute inset-0 md:hidden"
            style={{ background: `linear-gradient(0deg, ${project.theme.surface}, transparent 46%)` }}
          />
        </div>

        <div className="shell relative mt-auto pb-10 pt-[46svh] md:pb-12 md:pt-36">
          <nav aria-label="Breadcrumb" className="intro-fade">
            <ol className="label flex flex-wrap items-center gap-2 text-white">
              <li>
                <Link href="/work" className="inline-block py-2">
                  <span className="link-quiet">Our work</span>
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page">{project.client}</li>
            </ol>
          </nav>
          <IntroHeadline className="optical mt-2 text-[clamp(3.25rem,11.6vw,17rem)] leading-[0.88] tracking-[-0.06em] text-white md:max-w-[9ch]">
            {project.client}
          </IntroHeadline>
          <div className="intro-fade mt-8 flex flex-col gap-5 md:mt-[4vw] md:max-w-[40%]">
            <p className="text-lead text-white/85">{project.headline}</p>
            <ArrowLink href={project.url} className="text-white">
              Visit live website
            </ArrowLink>
          </div>
        </div>
      </header>

      {/* Overview */}
      <section aria-label="Project overview" className="surface-light bg-background py-section">
        <div className="shell grid gap-x-6 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-[clamp(1.5rem,2.5vw,3rem)] font-medium leading-[1.2] tracking-[-0.035em]">{lead}</p>
            </Reveal>
            {overview.map((paragraph) => (
              <Reveal key={paragraph}>
                <p className="mt-8 max-w-2xl text-lead text-muted">{paragraph}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
            <dl className="text-small">
              {[
                { label: "Client", value: project.client },
                { label: "Industry", value: project.industry },
                { label: "Services", value: project.deliverables.join(", ") },
                { label: "Built with", value: project.technologies.join(", ") },
              ].map((fact) => (
                <div key={fact.label} className="grid grid-cols-[6.5rem_1fr] gap-4 border-t border-line py-3.5 last:border-b">
                  <dt className="text-subtle">{fact.label}</dt>
                  <dd className="font-medium">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* The site itself, on the client's colour */}
      <section aria-label={`${project.client} website`} className="surface-dark py-[clamp(3rem,7vw,9rem)]" style={ground}>
        <div className="shell">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 md:mb-12">
            <ClientLogo project={project} tone="light" height={project.logo.kind === "take-solution" ? 34 : 38} />
            <ArrowLink href={project.url} className="text-white">
              {project.displayUrl}
            </ArrowLink>
          </div>
          <Reveal>
            <BrowserFrame
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              url={project.displayUrl}
              sizes="94vw"
            />
          </Reveal>
        </div>
      </section>

      <Chapter
        id="brief"
        className="surface-light bg-background py-section"
        title={
          <span>
            The <em>challenge</em>
          </span>
        }
      >
        <p className="max-w-2xl text-lead text-muted">{project.clientBackground}</p>
        <ol className="mt-10">
          {project.requirements.map((requirement) => (
            <Reveal as="li" key={requirement.title} className="grid gap-x-6 gap-y-2 border-t border-line py-6 last:border-b md:grid-cols-2 md:py-8">
              <h3 className="text-h3 font-semibold">{requirement.title}</h3>
              <p className="max-w-lg text-body text-muted">{requirement.detail}</p>
            </Reveal>
          ))}
        </ol>
      </Chapter>

      <Chapter
        id="design"
        title={
          <span>
            Design <em>direction</em>
          </span>
        }
      >
        {project.design.map((paragraph, index) => (
          <Reveal key={paragraph}>
            <p
              className={
                index === 0
                  ? "text-[clamp(1.5rem,2.5vw,3rem)] font-medium leading-[1.2] tracking-[-0.035em]"
                  : "mt-8 max-w-2xl text-lead text-muted"
              }
            >
              {paragraph}
            </p>
          </Reveal>
        ))}
      </Chapter>

      {film ? (
        <section aria-hidden className="relative h-[70svh] bg-ink md:h-[100svh]">
          <CaseFilm src={film} />
        </section>
      ) : null}

      <section aria-label="Inside the website" className="surface-light bg-background pb-section">
        <div className="shell">
          <CaseGallery project={project} />
        </div>
      </section>

      <Chapter
        id="structure"
        title={
          <span>
            Structure and <em>journeys</em>
          </span>
        }
      >
        <dl>
          {project.structure.map((item) => (
            <div key={item.section} className="grid gap-x-6 gap-y-1 border-t border-line py-4 md:grid-cols-2">
              <dt className="text-body font-semibold">{item.section}</dt>
              <dd className="max-w-lg text-body text-muted">{item.detail}</dd>
            </div>
          ))}
        </dl>
        <ul className="border-t border-line pt-10">
          {project.journeys.map((journey) => (
            <Reveal as="li" key={journey.audience} className="mb-9 last:mb-0">
              <p className="text-small text-subtle">{journey.audience}</p>
              <ol aria-label={`${journey.audience} journey`} className="mt-1 flex flex-wrap items-baseline gap-x-3 text-h3 font-semibold">
                {journey.path.map((step, index) => (
                  <li key={step} className="flex items-baseline gap-3">
                    {step}
                    {index < journey.path.length - 1 ? (
                      <span aria-hidden className="font-normal text-sky">
                        →
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
            </Reveal>
          ))}
        </ul>
      </Chapter>

      {/* Development, and the site in the hand */}
      <section aria-labelledby="build" className="surface-dark overflow-hidden" style={ground}>
        <div className="shell grid items-center gap-x-6 gap-y-16 py-section lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Headline id="build" className="text-h2 text-white">
              <span>
                Built for <em>the thumb, too.</em>
              </span>
            </Headline>
            <div className="mt-8 flex max-w-xl flex-col gap-5 text-body text-white/80">
              {[...project.implementation, project.responsive].map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-[6%] lg:col-span-6 lg:col-start-7">
            <Reveal className="w-[44%] max-w-[20rem]">
              <PhoneFrame {...project.mobile} />
            </Reveal>
            {project.extraMobile ? (
              <Reveal delay={0.12} className="mt-[14%] w-[44%] max-w-[20rem]">
                <PhoneFrame {...project.extraMobile} />
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      {/* Next project */}
      <nav aria-label="Next case study" className="surface-light bg-background">
        <div className="shell flex flex-wrap items-center justify-between gap-x-10 gap-y-2 border-b border-line py-8">
          <p className="text-body text-muted">Planning something similar?</p>
          <ArrowLink href="/contact?type=web-design-development">Start a project</ArrowLink>
        </div>
        <Link href={`/work/${next.slug}`} className="group block pb-section pt-14 md:pt-24">
          <div className="shell grid items-end gap-x-6 gap-y-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <p className="label text-subtle">Next project</p>
              <p className="headline optical mt-3 text-[clamp(3rem,9.6vw,14rem)] leading-[0.9] tracking-[-0.06em]">
                {next.client}{" "}
                <span aria-hidden className="arrow text-[0.5em]">
                  ↗
                </span>
              </p>
            </div>
            <RevealImage className="aspect-[4/5] w-3/5 rounded-card md:col-span-3 md:col-start-10 md:w-full">
              <div className="absolute inset-0 transition-transform duration-700 ease-sky group-hover:scale-105">
                <CoverArt art={projectMedia[next.slug].cover} sizes="(max-width: 768px) 60vw, 25vw" />
              </div>
            </RevealImage>
          </div>
        </Link>
      </nav>

      <script
        type="application/ld+json"
        // Static content defined in this repository — no user input reaches it.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
    </Page>
  );
}
