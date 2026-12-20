import Link from "next/link";
import Logo from "@/components/brand/Logo";
import Reveal from "@/components/ui/Reveal";
import { projects } from "@/content/projects";
import { serviceGroups } from "@/content/services";
import { nav, site, socials } from "@/lib/site";

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="label text-subtle">{title}</h2>
      <ul className="mt-5 flex flex-col gap-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="inline-block py-1 text-small">
              <span className="link-quiet">{link.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="surface-dark overflow-hidden bg-background">
      <div className="shell pb-8 pt-16 md:pt-24">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-12">
          <div className="col-span-2 md:col-span-4">
            <h2 className="label text-subtle">Write to us</h2>
            <a href={`mailto:${site.email}`} className="mt-5 inline-block text-lead font-medium">
              <span className="link-quiet">{site.email}</span>
            </a>
            <p className="mt-2 text-small text-muted">{site.location}</p>
            {socials.length > 0 ? (
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1">
                {socials.map((social) => (
                  <li key={social.href}>
                    <a href={social.href} target="_blank" rel="noopener noreferrer" className="inline-block py-1 text-small">
                      <span className="link-quiet">{social.label}</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <nav aria-label="Footer" className="contents">
            <div className="md:col-span-2 md:col-start-7">
              <Column title="Studio" links={nav} />
            </div>
            <div className="md:col-span-2">
              <Column title="Work" links={projects.map((project) => ({ label: project.client, href: `/work/${project.slug}` }))} />
            </div>
            <div className="col-span-2 md:col-span-2">
              <Column title="Services" links={serviceGroups.map((group) => ({ label: group.title, href: `/services#${group.id}` }))} />
            </div>
          </nav>
        </div>

        <Reveal className="mt-20 md:mt-32">
          <Logo version="horizontal" tone="white" width={1683} alt="" className="w-full" />
        </Reveal>

        <div className="mt-10 flex flex-wrap justify-between gap-x-8 gap-y-2 text-small text-muted md:mt-14">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>Websites &amp; software. Made in Mumbai.</p>
        </div>
      </div>
    </footer>
  );
}
