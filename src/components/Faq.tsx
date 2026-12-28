import Heading from "@/components/Heading";
import { faqs } from "@/content/site";

export default function Faq({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <section id="faq" className="border-t border-neutral-200 px-5 py-8 md:px-8 md:py-10">
      <div className="mx-auto grid max-w-[1200px] gap-4 lg:grid-cols-[1fr_2fr] lg:gap-12">
        <Heading>Questions, answered.</Heading>
        <div className="flex flex-col gap-3">
          {items.map((f, i) => (
            <details key={f.q} open={i === 0} className="rounded-2xl bg-paper px-4 py-3.5 md:rounded-[20px] md:px-6 md:py-5">
              <summary className="font-display cursor-pointer text-[15px] font-bold md:text-[19px]">{f.q}</summary>
              <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 md:text-base">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
