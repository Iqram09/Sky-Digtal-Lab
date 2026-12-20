import { ViewTransition, type ReactNode } from "react";
import Footer from "@/components/layout/Footer";

/**
 * Wraps every page. Going from one page to the next plays the diagonal wipe in
 * globals.css (`.page-in`, `.page-out`). Links in the full-screen menu carry the `menu` type and
 * skip it: there, the closing menu is the transition.
 */
const enter = { menu: "none", default: "page-in" };
const exit = { menu: "none", default: "page-out" };

export default function Page({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={enter} exit={exit} default="none">
      <div>
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </div>
    </ViewTransition>
  );
}
