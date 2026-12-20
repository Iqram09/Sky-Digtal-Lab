import Page from "@/components/layout/Page";
import PageIntro from "@/components/layout/PageIntro";
import Closing from "@/components/sections/Closing";
import ClientLogo from "@/components/ui/ClientLogo";
import Reveal, { Headline } from "@/components/ui/Reveal";
import ProjectSpread from "@/components/work/ProjectSpread";
import WorkArchive from "@/components/work/WorkArchive";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Our Work",
  description:
    "Websites designed and built by Sky Digital Lab for Stans Buildtech (real estate and construction), Proximo (menswear e-commerce) and Take Solution (digital marketing).",
  path: "/work",
});

export default function WorkPage() {
  return (
    <Page>
      <PageIntro
        label="Our work"
        title={["Real projects.", <em key="live">Live websites.</em>]}
        intro="We designed and built every website here, and every one is live. Read how each came together, then visit the real thing."
      />
      <WorkArchive
        entries={projects.map((project, index) => ({
          slug: project.slug,
          spread: <ProjectSpread project={project} mirrored={index % 2 === 1} />,
        }))}
      />

      {/* Each client keeps its own mark, in the light version it publishes for dark grounds. */}
      <section aria-labelledby="clients-title" className="surface-dark bg-background pt-section">
        <div className="shell">
          <Headline id="clients-title" className="text-h2">
            <span>
              Three clients, <em>three identities.</em>
            </span>
          </Headline>
          <ul className="mt-12 grid md:mt-20 md:grid-cols-3">
            {projects.map((project, index) => (
              <Reveal
                as="li"
                key={project.slug}
                delay={index * 0.08}
                className="border-t border-line md:border-l md:border-t-0 md:first:border-l-0"
              >
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-start gap-10 py-9 md:px-[2.4vw] md:py-4 md:pb-10"
                >
                  <span className="flex h-12 items-center">
                    <ClientLogo project={project} tone="light" height={project.logo.kind === "take-solution" ? 40 : 42} />
                  </span>
                  <span className="text-small text-muted">
                    {project.displayUrl}{" "}
                    <span aria-hidden className="arrow">
                      ↗
                    </span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <Closing
        lines={["Yours could", "be next."]}
        text="Tell us about your business and what you need. We’ll come back with a clear, practical next step."
      />
    </Page>
  );
}
