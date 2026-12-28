import Image from "next/image";
import Link from "next/link";
import Heading from "@/components/Heading";
import { team, teamSize } from "@/content/site";

export default function Team() {
  return (
    <section id="team" className="scroll-mt-24 bg-paper px-5 py-8 md:py-10">
      <div className="mx-auto max-w-[1200px]">
        <Heading eyebrow="Our team">{teamSize} people<br />behind every launch.</Heading>
        <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {team.map((m, i) => (
            <article key={m.name} className={`rounded-3xl p-2 pb-4 text-white ${i === 0 || i === 3 ? "bg-brand" : "bg-ink"}`}>
              <Image src={m.image} alt={m.name} width={480} height={480} className="aspect-square w-full rounded-2xl object-cover" />
              <h3 className="font-display mt-3 px-1.5 font-bold md:text-xl">{m.name}</h3>
              <p className="mt-2 inline-block rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-ink">{m.role}</p>
            </article>
          ))}
        </div>
        <Link href="/team" className="btn-ink">Meet all {teamSize} team members</Link>
      </div>
    </section>
  );
}
