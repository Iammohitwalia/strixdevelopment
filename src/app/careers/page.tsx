import type { Metadata } from "next";
import Careers from "@/components/Careers";
import Heading from "@/components/Heading";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { values } from "@/content/pages";

export const metadata: Metadata = {
  title: "Careers",
  description: "Open design, development and business development roles at Strix Development.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <PageShell>
      <PageHero badge="We are hiring" title="Build your" accent="career with us." intro="Join a team of designers and developers working on websites, stores and products for clients around the world." art={["/art/i-team.svg", "/art/t-rocket.svg"]} />
      <section className="bg-ink px-5 pb-12 text-white md:pb-16">
        <div className="mx-auto max-w-[1200px] border-t border-white/10 pt-10">
          <Heading light>Why join us.</Heading>
          <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
            {values.map(([title, text]) => (
              <div key={title} className="reveal rounded-3xl bg-neutral-900 p-5">
                <h3 className="font-display text-lg font-bold text-brand-light md:text-2xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300 md:text-base">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Careers />
    </PageShell>
  );
}
