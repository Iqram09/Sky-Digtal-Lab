import ContactForm from "@/components/contact/ContactForm";
import Page from "@/components/layout/Page";
import PageIntro from "@/components/layout/PageIntro";
import { projectTypes } from "@/content/contact";
import { pageMetadata } from "@/lib/metadata";
import { site, socials } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Start a project with Sky Digital Lab. Tell us what you're planning — a website, an application, a brand or an integration — and we'll reply with a clear next step.",
  path: "/contact",
});

const nextSteps = [
  { title: "We read it properly", text: "Someone from the team reviews your enquiry, not an autoresponder." },
  { title: "We reply with questions", text: "Usually a few, to understand the business, the audience and the constraints." },
  { title: "We propose a next step", text: "A short call, a written scope, or an honest recommendation if we’re not the right fit." },
];

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  // A service CTA links here as /contact?type=<service>; preselect it, even without JS.
  const { type } = await searchParams;
  const requested = Array.isArray(type) ? type[0] : type;
  const initialProjectType = projectTypes.some((option) => option.value === requested) ? requested! : "";

  return (
    <Page>
      <PageIntro
        label="Contact"
        title={["Let’s build", <em key="thing">something good.</em>]}
        className="pb-10 md:pb-14"
      />

      <div className="surface-light bg-background pb-section">
        <div className="shell grid gap-x-6 gap-y-16 lg:grid-cols-12">
          <section aria-labelledby="form-title" className="lg:col-span-7">
            <h2 id="form-title" className="max-w-xl text-lead">
              Tell us what you&apos;re planning: a new website, an application, a brand or an integration. The more context
              you share, the more useful our reply.
            </h2>
            <div className="mt-10 md:mt-14">
              <ContactForm initialProjectType={initialProjectType} />
            </div>
          </section>

          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="lg:sticky lg:top-28">
              <h2 className="text-small text-subtle">Write to us</h2>
              <a href={`mailto:${site.email}`} className="mt-1 inline-flex min-h-11 items-center text-h3 font-semibold">
                <span className="link-quiet break-all">{site.email}</span>
              </a>
              <p className="text-body text-muted">{site.location}</p>
              {socials.length > 0 ? (
                <ul className="mt-5 flex flex-wrap gap-x-6">
                  {socials.map((social) => (
                    <li key={social.href}>
                      <a href={social.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-body font-medium">
                        <span className="link-quiet">{social.label}</span>
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}

              <h2 className="mt-14 text-small text-subtle">What happens next</h2>
              <ol className="mt-3">
                {nextSteps.map((step) => (
                  <li key={step.title} className="border-t border-line py-5 last:border-b">
                    <p className="text-body font-semibold">{step.title}</p>
                    <p className="mt-1 max-w-sm text-small text-muted">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </Page>
  );
}
