import type { Metadata } from "next";
import Contact from "@/components/Contact";
import Heading from "@/components/Heading";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Reviews from "@/components/Reviews";
import Stats from "@/components/Stats";
import Team from "@/components/Team";
import Why from "@/components/Why";
import { values } from "@/content/pages";

export const metadata: Metadata = {
  title: "About us",
  description: "Strix Development is a web design and development agency in Mandi, Himachal Pradesh.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <PageShell>
      <PageHero badge="About us" title="We are Strix." accent="Driven by ideas." intro="A web design and creative agency building websites, brands and products for clients around the world." art={["/art/design-canvas.svg", "/art/design-devices.svg"]} />
      <Stats />
      <section className="mx-auto grid max-w-[1200px] items-center gap-6 px-5 pb-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <Heading eyebrow="Who we are">Strategy that helps you grow.</Heading>
          <p className="mt-5 leading-relaxed text-neutral-600 md:text-lg">
            Strix works from the Ner-Chowk office in Himachal Pradesh. Designers and developers sit together, so what you approve in design is what gets built.
          </p>
          <p className="mt-4 leading-relaxed text-neutral-600 md:text-lg">
            What sets us apart is a shared drive to solve real problems with smart strategy, bold design and solid development, from first idea to launch and after.
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- animated SVG */}
        <img src="/art/i-team.svg" alt="" className="reveal mx-auto w-full max-w-sm" />
      </section>
      <section className="bg-ink px-5 py-10 text-white md:py-14">
        <div className="mx-auto max-w-[1200px]">
          <Heading light eyebrow="What we stand for">Six things we hold to.</Heading>
          <div className="mt-7 grid gap-3 md:grid-cols-3 md:gap-4">
            {values.map(([title, text], i) => (
              <div key={title} className="reveal rounded-3xl border border-white/10 bg-neutral-900 p-6">
                <p className="font-display text-3xl font-bold text-brand-light">0{i + 1}</p>
                <h3 className="font-display mt-4 text-2xl font-bold">{title}</h3>
                <p className="mt-2 leading-relaxed text-neutral-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Why />
      <Team />
      <Reviews />
      <Contact />
    </PageShell>
  );
}
