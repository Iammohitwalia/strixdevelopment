import Heading from "@/components/Heading";
import TechIcon from "@/components/TechIcon";
import { techGroups } from "@/content/tech";

const count = techGroups.reduce((n, g) => n + g.items.length, 0);

export default function TechStack() {
  return (
    <section id="tech" className="bg-ink px-5 py-8 text-white md:px-8 md:py-10">
      <div className="mx-auto max-w-[1200px]">
        <Heading eyebrow="Our technology stack" light>{count} technologies.<br /><span className="text-brand-light">One team.</span></Heading>
        <div className="mt-6 grid gap-2 md:grid-cols-2 md:gap-4">
          {techGroups.map((g, i) => {
            const first = i === 0;
            const last = i === techGroups.length - 1;
            return (
              <div key={g.title} className={`rounded-[20px] p-3 md:rounded-[28px] md:p-5 ${first ? "bg-brand md:col-span-2" : last ? "bg-brand-light text-ink md:col-span-2" : "bg-neutral-900"}`}>
                <h3 className="font-display text-[15px] font-bold md:text-[22px]">{g.title}</h3>
                <ul className="mt-2 flex flex-wrap gap-1.5 md:mt-3 md:gap-2">
                  {g.items.map((t) => (
                    <li key={t.name} className="flex items-center gap-1.5 rounded-[10px] bg-white px-2 py-1.5 text-[11px] font-semibold text-ink md:gap-2 md:rounded-xl md:px-3 md:py-2 md:text-[13px]">
                      <TechIcon tech={t} className="size-4.5 md:size-6" />
                      {t.name}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
