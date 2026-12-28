import CountUp from "@/components/CountUp";
import { teamSize } from "@/content/site";

const stats = [
  { to: 250, suffix: "+", label: "web projects delivered", tone: "bg-ink" },
  { to: 4, suffix: "+", label: "years of work", tone: "bg-brand" },
  { to: teamSize, suffix: "", label: "people in the team", tone: "bg-ink" },
];

export default function Stats() {
  return (
    <section aria-label="Strix in numbers" className="mx-auto grid max-w-[1240px] grid-cols-3 gap-2.5 px-5 py-8 md:gap-4 md:py-10">
      {stats.map((s) => (
        <div key={s.label} className={`reveal rounded-[20px] p-4 text-white md:rounded-[28px] md:p-8 ${s.tone}`}>
          <p className="font-display text-3xl font-bold md:text-7xl"><CountUp to={s.to} suffix={s.suffix} /></p>
          <p className="mt-2 text-xs md:text-lg">{s.label}</p>
        </div>
      ))}
    </section>
  );
}
