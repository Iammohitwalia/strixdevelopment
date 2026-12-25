import TechIcon from "@/components/TechIcon";
import { techGroups, type Tech } from "@/content/tech";

const all = techGroups.flatMap((g) => g.items);

export default function TechMarquee() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-2.5 bg-brand py-3.5 md:gap-4 md:py-5">
      <Row items={all.slice(0, 19)} className="marquee" />
      <Row items={all.slice(19)} className="marquee marquee-reverse" />
    </div>
  );
}

function Row({ items, className }: { items: Tech[]; className: string }) {
  return (
    <div className="overflow-hidden">
      <div className={`flex w-max ${className}`}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-4 pr-4">
            {items.map((t) => (
              <div key={t.name} className="font-display flex shrink-0 items-center gap-2 rounded-xl bg-white px-3 py-1.5 text-sm font-bold md:gap-3.5 md:rounded-[20px] md:px-5 md:py-3 md:text-[22px]">
                <TechIcon tech={t} className="size-6 md:size-11" />
                {t.name}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
