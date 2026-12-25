/* eslint-disable @next/next/no-img-element -- small static logos */
import type { Tech } from "@/content/tech";

export default function TechIcon({ tech, className }: { tech: Tech; className: string }) {
  if (tech.icon) return <img src={tech.icon} alt="" className={`shrink-0 object-contain ${className}`} />;
  return <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-md bg-ink text-xs font-bold text-white ${className}`}>{tech.letter}</span>;
}
