/* eslint-disable @next/next/no-img-element -- animated SVGs need no image optimisation */
"use client";
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import { boardTabs } from "@/content/board";

export default function ProjectBoard() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setActive((active + 1) % boardTabs.length), 4000);
    return () => clearTimeout(timer);
  }, [active, paused]);

  const tab = boardTabs[active];

  return (
    <div className="relative mx-auto mt-11 max-w-[1140px] text-left" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="overflow-hidden rounded-t-[28px] bg-white text-ink shadow-[0_-10px_70px_rgba(214,7,95,0.35)]">
        <div className="flex h-13 items-center justify-between border-b border-neutral-200 px-5">
          <div className="flex gap-1.5">
            <span className="size-3 rounded-full bg-brand" />
            <span className="size-3 rounded-full bg-amber-400" />
            <span className="size-3 rounded-full bg-emerald-500" />
          </div>
          <p className="rounded-full bg-paper px-5 py-2 text-[13px] font-medium text-neutral-600">Project board · sample</p>
          <span className="size-7.5 rounded-full bg-ink" />
        </div>
        <div className="flex flex-col md:flex-row">
          <div role="tablist" aria-label="Project stages" className="flex gap-1 border-b border-neutral-200 p-2.5 md:w-55 md:shrink-0 md:flex-col md:gap-2 md:border-r md:border-b-0 md:p-5">
            {boardTabs.map((t, i) => (
              <button
                key={t.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`relative flex min-w-0 flex-1 cursor-pointer flex-col items-center gap-1.5 overflow-hidden rounded-xl py-2.5 text-[10px] font-semibold md:flex-none md:flex-row md:gap-3 md:p-3 md:text-sm ${i === active ? "bg-ink text-white" : "hover:bg-paper"}`}
              >
                <Icon d={t.icon} size={19} />
                {t.name}
                {i === active && !paused && <span className="tab-progress absolute bottom-0 left-0 h-[3px] w-full bg-brand" />}
              </button>
            ))}
          </div>
          <div key={active} role="tabpanel" className="min-w-0 flex-1 p-3.5 md:min-h-[300px] md:p-6">
            <p className="enter font-display text-lg font-bold md:text-2xl">{tab.title}</p>
            <div className="mt-3.5 grid gap-2 md:grid-cols-3 md:gap-3">
              {tab.cards.map(([art, name, status], i) => (
                <div key={name} className="enter grid grid-cols-[84px_1fr] items-center gap-x-3 rounded-2xl bg-paper p-2 md:block md:p-3.5" style={{ animationDelay: `${0.1 + i * 0.08}s` }}>
                  <img src={`/art/${art}.svg`} alt="" className="row-span-2 h-14 w-full rounded-[10px] object-cover md:h-25" />
                  <p className="self-end text-sm font-bold md:mt-2.5">{name}</p>
                  <p className="flex items-center gap-1.5 self-start text-xs text-neutral-600 md:mt-2">
                    <span className="status-dot size-1.5 rounded-full bg-brand" />
                    {status}
                  </p>
                </div>
              ))}
            </div>
            <div className="enter mt-3.5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-brand p-3 md:p-4" style={{ animationDelay: "0.34s" }}>
              <p className="text-xs font-semibold md:text-sm">{tab.note}</p>
              <span className="rounded-full bg-brand px-4 py-2.5 text-[13px] font-bold text-white">{tab.action}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="float-card absolute -top-8 -left-16 hidden w-52 -rotate-5 rounded-[22px] bg-white p-4.5 text-ink shadow-2xl xl:block">
        <p className="text-xs font-bold">Design approved</p>
        <p className="font-display mt-2 text-xl font-bold">Homepage v2</p>
      </div>
      <div className="float-card absolute top-48 -right-16 hidden w-52 rotate-5 rounded-[22px] bg-brand p-4.5 text-white shadow-2xl [animation-delay:1.6s] xl:block">
        <p className="text-xs font-bold">Shipped</p>
        <p className="font-display mt-2 text-xl font-bold">Checkout is live</p>
      </div>
    </div>
  );
}
