/* eslint-disable @next/next/no-img-element -- animated SVGs need no image optimisation */
import type { Metadata } from "next";
import Contact from "@/components/Contact";
import Heading from "@/components/Heading";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Reviews from "@/components/Reviews";
import { moreProjects } from "@/content/pages";
import { projects } from "@/content/site";

export const metadata: Metadata = {
  title: "Work",
  description: "Websites, stores and products designed and built by Strix Development.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <PageShell>
      <PageHero badge="Portfolio" title="Work we are" accent="proud of." intro="A selection of websites and products we have designed and built." art={["/work/boomerang.svg", "/work/mydaily.svg"]} />
      <section className="mx-auto max-w-[1200px] px-5 py-10 md:py-14">
        <div className="grid gap-5 sm:grid-cols-2 md:gap-7">
          {projects.map((p) => (
            <article key={p.name} className="reveal group">
              <div className="overflow-hidden rounded-[28px]">
                <img src={p.image} alt={`${p.name} illustration`} width={400} height={250} className="aspect-8/5 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-2xl font-bold">{p.name}</h2>
                {p.type && <p className="rounded-full bg-paper px-3 py-1.5 text-sm font-semibold">{p.type}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-ink px-5 py-10 text-white md:py-14">
        <div className="mx-auto max-w-[1200px]">
          <Heading light>More projects.</Heading>
          <ul className="mt-7 flex flex-wrap gap-3">
            {moreProjects.map((name) => (
              <li key={name} className="reveal font-display rounded-full border border-white/20 px-5 py-3 text-lg font-bold md:text-2xl">{name}</li>
            ))}
          </ul>
        </div>
      </section>
      <Reviews />
      <Contact />
    </PageShell>
  );
}
