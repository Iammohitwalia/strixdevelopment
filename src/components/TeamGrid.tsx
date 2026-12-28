"use client";
import Image from "next/image";
import { useState } from "react";
import { members, team } from "@/content/site";

const everyone = [...team.map((m) => ({ ...m, group: "Leadership" })), ...members];
const groups = ["Everyone", "Leadership", "Design", "Development", "Operations"];
const tones = ["bg-brand", "bg-ink", "bg-brand-light"];

export default function TeamGrid() {
  const [group, setGroup] = useState("Everyone");
  const shown = everyone.filter((m) => group === "Everyone" || m.group === group);

  return (
    <section className="bg-paper px-5 py-10 md:py-14">
      <div className="mx-auto max-w-[1200px]">
        <div role="group" aria-label="Filter team" className="flex flex-wrap justify-center gap-2">
          {groups.map((g) => (
            <button key={g} type="button" aria-pressed={g === group} onClick={() => setGroup(g)} className="cursor-pointer rounded-full bg-white px-5 py-3 text-sm font-bold transition-colors aria-pressed:bg-ink aria-pressed:text-white">
              {g}
            </button>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {shown.map((m, i) => (
            <article key={`${group}-${m.name}`} className="enter rounded-3xl bg-white p-2 pb-4" style={{ animationDelay: `${i * 0.04}s` }}>
              {m.image ? (
                <Image src={m.image} alt={m.name} width={480} height={480} className="aspect-square w-full rounded-2xl object-cover object-top" />
              ) : (
                <div aria-hidden="true" className={`relative grid aspect-square place-items-center overflow-hidden rounded-2xl text-white ${tones[i % 3]}`}>
                  <span className="float-card absolute -top-8 -right-8 size-28 rounded-full bg-white/15" style={{ animationDelay: `-${i * 0.6}s` }} />
                  <span className="font-display text-5xl font-bold md:text-7xl">{m.name.split(" ").map((w) => w[0]).join("")}</span>
                </div>
              )}
              <h2 className="font-display mt-3 px-1.5 font-bold md:text-xl">{m.name}</h2>
              <p className="px-1.5 text-xs font-semibold text-neutral-600 md:text-sm">{m.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
