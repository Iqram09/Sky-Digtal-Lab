import type { Metadata } from "next";
import Link from "next/link";
import SkyLine from "@/components/brand/SkyLine";
import Page from "@/components/layout/Page";
import IntroHeadline from "@/components/ui/IntroHeadline";
import StarLabel from "@/components/ui/StarLabel";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for doesn't exist or has moved.",
  robots: { index: false, follow: true },
};

const shortcuts = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Our Work" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <Page>
      <section className="surface-blue relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-background pb-[18svh] pt-36">
        <div className="shell">
          <StarLabel starClassName="text-white">Error 404</StarLabel>
          <IntroHeadline className="mt-4 text-mega">
            <>Nothing built</>
            <em>here.</em>
          </IntroHeadline>
          <div className="intro-fade mt-10 grid gap-8 md:grid-cols-12">
            <p className="max-w-md text-lead md:col-span-6">
              The page you were looking for doesn&apos;t exist or has moved. These do.
            </p>
            <ul className="flex flex-wrap gap-x-8 gap-y-1 md:col-span-6 md:justify-end">
              {shortcuts.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-11 items-center text-body font-semibold">
                    <span className="link-line">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <SkyLine className="absolute inset-x-0 bottom-[5svh] h-[7svh] text-white/60" starClassName="text-white" />
      </section>
    </Page>
  );
}
