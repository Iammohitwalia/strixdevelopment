import type { Metadata } from "next";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { allFaqs } from "@/content/pages";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about timelines, costs, technologies and support at Strix Development.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <PageShell>
      <PageHero badge="FAQ" title="Before you" accent="ask." intro="The questions we hear most about timelines, costs, technology and support." />
      <Faq items={allFaqs} />
      <Contact />
    </PageShell>
  );
}
