import type { ReactNode } from "react";
import IntroHeadline from "@/components/ui/IntroHeadline";
import StarLabel from "@/components/ui/StarLabel";
import { cn } from "@/lib/utils";

type PageIntroProps = {
  label: string;
  /** One child per line; use <em> for the serif. */
  title: ReactNode;
  intro?: ReactNode;
  /** Sits opposite the introduction: filters, links, a list. */
  children?: ReactNode;
  className?: string;
};

/** How every inner page opens: a label, one very large sentence and a short introduction. */
export default function PageIntro({ label, title, intro, children, className }: PageIntroProps) {
  return (
    <header className={cn("surface-light bg-background pb-14 pt-36 md:pb-20 md:pt-[clamp(11rem,15vw,20rem)]", className)}>
      <div className="shell">
        <StarLabel className="intro-fade">{label}</StarLabel>
        <IntroHeadline className="mt-4 text-h1">{title}</IntroHeadline>
        {intro || children ? (
          <div className="intro-fade mt-10 grid gap-x-6 gap-y-10 md:mt-[4vw] md:grid-cols-12">
            {intro ? <div className="max-w-xl text-lead md:col-span-6 lg:col-span-5">{intro}</div> : null}
            {children ? <div className="md:col-span-6 lg:col-span-6 lg:col-start-7">{children}</div> : null}
          </div>
        ) : null}
      </div>
    </header>
  );
}
