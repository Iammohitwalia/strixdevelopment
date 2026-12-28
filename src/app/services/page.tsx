/* eslint-disable @next/next/no-img-element -- animated SVGs need no image optimisation */
import type { Metadata } from "next";
import Contact from "@/components/Contact";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Process from "@/components/Process";
import TechMarquee from "@/components/TechMarquee";
import TechStack from "@/components/TechStack";
import { offerings } from "@/content/pages";

export const metadata: Metadata = {
  title: "Services",
  description: "Web design, custom development, CMS, eCommerce, AI development and product management.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <PageShell>
      <PageHero badge="Services" title="We craft designs" accent="that lead." intro="From wireframe to working product, with one team for design, development and support." art={["/art/t-code.svg", "/art/hb-product.svg"]} />
      <TechMarquee />
      <section className="bg-paper px-5 py-10 md:py-14">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 md:gap-6">
          {offerings.map((o, i) => (
            <article key={o.title} className={`reveal grid items-center gap-6 rounded-[28px] p-6 md:grid-cols-2 md:gap-12 md:p-10 ${i % 3 === 0 ? "bg-ink text-white" : "bg-white"}`}>
              <div className={i % 2 ? "md:order-2" : ""}>
                <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">{o.title}</h2>
                <p className="mt-3 leading-relaxed opacity-75 md:text-lg">{o.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {o.items.map((item) => (
                    <li key={item} className="rounded-full border border-current/20 px-4 py-2 text-sm font-semibold">{item}</li>
                  ))}
                </ul>
              </div>
              <img src={o.art} alt="" className="mx-auto h-44 w-full max-w-md rounded-3xl object-contain md:h-64" />
            </article>
          ))}
        </div>
      </section>
      <Process />
      <TechStack />
      <Contact />
    </PageShell>
  );
}
