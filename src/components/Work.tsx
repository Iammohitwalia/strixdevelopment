/* eslint-disable @next/next/no-img-element -- animated SVGs need no image optimisation */
import Link from "next/link";
import { projects } from "@/content/site";

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-[1200px] scroll-mt-24 px-5 py-8 md:py-10">
      <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Selected work.</h2>
      <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {projects.map((p) => (
          <article key={p.name} className="reveal">
            <img src={p.image} alt={`${p.name} illustration`} width={400} height={250} className="aspect-8/5 w-full rounded-2xl object-cover md:rounded-[28px]" />
            <h3 className="font-display mt-3 text-sm font-bold md:text-2xl">{p.name}</h3>
            {p.type && <p className="text-xs text-neutral-600 md:text-base">{p.type}</p>}
          </article>
        ))}
      </div>
      <Link href="/work" className="btn-ink">See all work</Link>
    </section>
  );
}
