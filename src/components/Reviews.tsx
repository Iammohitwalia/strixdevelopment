import Heading from "@/components/Heading";
import { reviews } from "@/content/site";

const [featured, ...others] = reviews;

export default function Reviews() {
  return (
    <section id="reviews" className="bg-paper px-5 py-8 md:px-8 md:py-10">
      <div className="mx-auto max-w-[1200px]">
        <Heading>Clients say it best.</Heading>
        <div className="mt-6 grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
          <Stat value="250+" label="web projects delivered" className="bg-ink" />
          <Stat value="4+" label="years of work" className="bg-brand" />
          <figure className="col-span-2 rounded-[20px] bg-white p-4.5 md:rounded-[28px] md:p-6">
            <blockquote className="font-display text-sm leading-normal font-medium md:text-[19px]">“{featured.quote}”</blockquote>
            <figcaption className="mt-3 text-xs font-bold md:mt-4 md:text-base">{featured.author}</figcaption>
          </figure>
        </div>
        <div className="mt-2.5 flex snap-x snap-mandatory gap-2.5 overflow-x-auto [scrollbar-width:none] lg:mt-4 lg:grid lg:grid-cols-3 lg:gap-4">
          {others.map((r) => (
            <figure key={r.author} className="w-65 shrink-0 snap-start rounded-[20px] bg-white p-4 md:rounded-[28px] md:p-6 lg:w-auto">
              <blockquote className="text-[13px] leading-relaxed md:text-[17px]">“{r.quote}”</blockquote>
              <figcaption className="mt-3 text-xs font-bold md:mt-4 md:text-base">{r.author}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label, className }: { value: string; label: string; className: string }) {
  return (
    <div className={`rounded-[20px] p-4 text-white md:rounded-[28px] md:p-6 ${className}`}>
      <p className="font-display text-5xl font-bold">{value}</p>
      <p className="mt-2 text-sm md:text-base">{label}</p>
    </div>
  );
}
