import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import SelectedWork from "@/components/home/SelectedWork";
import ServicesShowcase from "@/components/home/ServicesShowcase";
import Studio from "@/components/home/Studio";
import Page from "@/components/layout/Page";
import Closing from "@/components/sections/Closing";
import Process from "@/components/sections/Process";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <Page>
      <Hero />
      <SelectedWork />
      <ServicesShowcase />
      <Studio />
      <Process />
      <Closing />
    </Page>
  );
}
