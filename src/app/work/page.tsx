import type { Metadata } from "next";
import Image from "next/image";
import Contact from "@/components/Contact";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Reviews from "@/components/Reviews";
import { portfolio } from "@/content/pages";

export const metadata: Metadata = {
  title: "Work",
  description: "Websites, stores and products designed and built by Strix Development.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <PageShell>
      <PageHero badge="Portfolio" title="Work we are" accent="proud of." intro="A selection of websites and products we have designed and built." art={["/work/boomerang.svg", "/work/mydaily.svg"]} />
      <section aria-label="Projects" className="mx-auto max-w-[1200px] px-5 py-10 md:py-14 lg:pb-24">
        <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {portfolio.map((p, i) => (
            // the middle column sits lower on desktop, so the columns arrive one after another
            <article key={p.name} className={`reveal group ${i % 3 === 1 ? "lg:translate-y-10" : ""}`}>
              <div className="relative overflow-hidden rounded-[28px] bg-ink">
                <div className="transition-transform duration-500 group-hover:scale-105">
                  <Image
                    src={p.image}
                    alt={`${p.name} website shown on a laptop screen`}
                    width={808}
                    height={606}
                    sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw"
                    loading={i < 3 ? "eager" : "lazy"}
                    className="drift aspect-4/3 w-full object-cover"
                    style={{ animationDelay: `-${(i % 5) * 1.8}s` }}
                  />
                </div>
                <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-magenta/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>
              <h2 className="font-display mt-3 px-1 text-xl font-bold transition-colors group-hover:text-magenta md:text-2xl">{p.name}</h2>
            </article>
          ))}
        </div>
      </section>
      <Reviews />
      <Contact />
    </PageShell>
  );
}
