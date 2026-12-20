import Link from "next/link";
import Page from "@/components/layout/Page";
import PageIntro from "@/components/layout/PageIntro";
import Closing from "@/components/sections/Closing";
import Accordion from "@/components/ui/Accordion";
import ArrowLink from "@/components/ui/ArrowLink";
import BrowserFrame from "@/components/ui/BrowserFrame";
import Reveal, { Headline, RevealImage } from "@/components/ui/Reveal";
import StarLabel from "@/components/ui/StarLabel";
import { faqs } from "@/content/faq";
import { problems } from "@/content/problems";
import { getProject } from "@/content/projects";
import { getService, serviceGroups, type ServiceGroup } from "@/content/services";
import { technologies } from "@/content/technologies";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Web design and development, UI/UX, branding, web applications, APIs and integrations, automation and AI, cloud deployment, data and analytics, and creative digital work.",
  path: "/services",
});

/** FAQ rich results only describe questions that are visible on this page. */
const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${site.url}/services#faq`,
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

/** A delivered project that shows each discipline at work. Engineering has no public case study yet. */
const examples: Partial<Record<ServiceGroup["id"], { slug: string; image: string; alt: string; note: string }>> = {
  design: {
    slug: "proximo",
    image: "/work/proximo/product.webp",
    alt: "A Proximo product page with a large striped shirt photograph beside sizes and colours",
    note: "Product pages that show the cloth first",
  },
  development: {
    slug: "stans-buildtech",
    image: "/work/stans-buildtech/project-detail.webp",
    alt: "The Sky Annex project page on the Stans Buildtech website at sunset",
    note: "Project pages that lead with the render",
  },
};

export default function ServicesPage() {
  return (
    <Page>
      <PageIntro
        label="Services"
        title={["What we design,", <em key="build">build and support.</em>]}
        intro="Nine services under three headings, and one team across all of them. Find the problem you’re facing, or go straight to the service you need."
      >
        <nav aria-label="Services on this page">
          <ul>
            {serviceGroups.map((group) => (
              <li key={group.id} className="border-t border-line last:border-b">
                <a href={`#${group.id}`} className="group flex items-baseline justify-between gap-4 py-3.5 text-h3 font-semibold">
                  {group.title}
                  <span aria-hidden className="arrow arrow-down font-normal">
                    ↓
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>

      {/* Starting points */}
      <section aria-labelledby="problems-title" className="surface-dark bg-background py-section">
        <div className="shell">
          <Headline id="problems-title" className="text-h2">
            <span>
              What are you <em>trying to solve?</em>
            </span>
          </Headline>
          <ul className="mt-12 md:mt-20">
            {problems.map((problem) => (
              <li key={problem.number}>
                <a
                  href={`#${problem.service}`}
                  className="group grid items-baseline gap-x-6 gap-y-1.5 border-t border-line py-5 md:grid-cols-12 md:py-6"
                >
                  <span className="text-[clamp(1.375rem,2.6vw,3.25rem)] font-semibold leading-tight tracking-[-0.04em] transition-[translate] duration-500 ease-sky group-hover:translate-x-[0.35em] md:col-span-9">
                    {problem.statement}
                  </span>
                  <span className="text-small text-muted md:col-span-3 md:text-right">
                    {problem.answer}{" "}
                    <span aria-hidden className="arrow arrow-down">
                      ↓
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The services, under their three headings */}
      {serviceGroups.map((group, groupIndex) => {
        const example = examples[group.id];
        const project = example ? getProject(example.slug) : undefined;
        return (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-title`}
            className={cn("surface-light scroll-mt-0 bg-background pt-section", groupIndex === serviceGroups.length - 1 && "pb-section")}
          >
            <div className="shell">
              <StarLabel>{group.number}</StarLabel>
              <div className="mt-2 grid items-end gap-x-6 gap-y-5 md:grid-cols-12">
                <Headline id={`${group.id}-title`} className="text-display md:col-span-8">
                  {group.title}
                </Headline>
                <p className="max-w-sm text-lead text-muted md:col-span-4 md:pb-[1vw]">{group.summary}</p>
              </div>

              <div className="mt-10 md:mt-16">
                {group.services.map((slug) => {
                  const service = getService(slug)!;
                  return (
                    <article
                      key={slug}
                      id={slug}
                      aria-labelledby={`${slug}-title`}
                      className="grid gap-x-6 gap-y-8 border-t border-line py-10 md:py-16 lg:grid-cols-12"
                    >
                      <div className="flex flex-col items-start gap-4 lg:col-span-4">
                        <h3 id={`${slug}-title`} className="text-[clamp(1.75rem,2.7vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.045em]">
                          {service.title}
                        </h3>
                        <ArrowLink href={`/contact?type=${slug}`}>{service.cta}</ArrowLink>
                      </div>
                      <div className="lg:col-span-7 lg:col-start-6">
                        <p className="max-w-2xl text-lead">{service.description}</p>
                        <div className="mt-9 grid gap-x-6 gap-y-9 md:grid-cols-2">
                          <div>
                            <h4 className="text-small text-subtle">When it helps</h4>
                            <ul className="mt-3 flex max-w-sm flex-col gap-3 text-body text-muted">
                              {service.problems.map((problem) => (
                                <li key={problem}>{problem}</li>
                              ))}
                            </ul>
                          </div>
                          <div>
                            <h4 className="text-small text-subtle">What you get</h4>
                            <ul className="mt-3 text-body font-medium">
                              {service.deliverables.map((item) => (
                                <li key={item} className="py-1">
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {example && project ? (
                <Link href={`/work/${project.slug}`} className="group block">
                  <RevealImage className="rounded-card">
                    <div className="px-[6%] pt-[6%]" style={{ backgroundColor: project.theme.surface }}>
                      <BrowserFrame
                        src={example.image}
                        alt={example.alt}
                        width={1920}
                        height={1200}
                        url={project.displayUrl}
                        sizes="(max-width: 768px) 84vw, 82vw"
                        className="rounded-b-none"
                      />
                    </div>
                  </RevealImage>
                  <p className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 text-body">
                    <span className="font-semibold">
                      {project.client}{" "}
                      <span aria-hidden className="arrow">
                        ↗
                      </span>
                    </span>
                    <span className="text-muted">{example.note}</span>
                  </p>
                </Link>
              ) : null}
            </div>
          </section>
        );
      })}

      {/* Technology */}
      <section aria-labelledby="stack-title" className="surface-blue bg-background py-section">
        <div className="shell">
          <div className="grid items-end gap-x-6 gap-y-6 md:grid-cols-12">
            <Headline id="stack-title" className="text-h2 md:col-span-7">
              <span>
                Tools <em>we build with.</em>
              </span>
            </Headline>
            <p className="max-w-md text-body text-muted md:col-span-5">
              We choose technology for the problem in front of us, favouring tools that are well supported, maintainable
              and right-sized for the project.
            </p>
          </div>
          <dl className="mt-12 md:mt-20">
            {technologies.map((category) => (
              <div key={category.number} className="grid items-baseline gap-x-6 gap-y-1 border-t border-line py-5 last:border-b md:grid-cols-12">
                <dt className="text-small capitalize text-muted md:col-span-3">{category.title.toLowerCase()}</dt>
                <dd className="flex flex-wrap gap-x-[0.9em] gap-y-1 text-h3 font-semibold md:col-span-9">
                  {category.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title" className="surface-light scroll-mt-0 bg-background py-section">
        <div className="shell grid gap-x-6 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Headline id="faq-title" className="text-h2 lg:text-[clamp(2.5rem,4.4vw,5.5rem)]">
              Questions,
              <em>answered.</em>
            </Headline>
            <Reveal className="mt-6">
              <ArrowLink href="/contact">Ask us directly</ArrowLink>
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <Accordion items={faqs} />
          </div>
        </div>
      </section>

      <Closing
        lines={["Not sure where", "to start?"]}
        text="Describe the problem instead. We’ll recommend the right starting point, even if that turns out to be something small."
      />

      <script
        type="application/ld+json"
        // Static content defined in this repository — no user input reaches it.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }}
      />
    </Page>
  );
}
