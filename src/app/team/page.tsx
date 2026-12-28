import type { Metadata } from "next";
import Link from "next/link";
import Contact from "@/components/Contact";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Stats from "@/components/Stats";
import TeamGrid from "@/components/TeamGrid";
import { teamSize } from "@/content/site";

export const metadata: Metadata = {
  title: "Team",
  description: `The ${teamSize} designers, developers and leads behind Strix Development.`,
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <PageShell>
      <PageHero badge="Our team" title={`${teamSize} people behind`} accent="every launch." intro="Our strength is our people: their skills, their creativity and the way they work together from concept to launch.">
        <Link href="/careers" className="mt-7 inline-block rounded-full border-2 border-white px-7 py-3.5 font-semibold">Join the team</Link>
      </PageHero>
      <TeamGrid />
      <Stats />
      <Contact />
    </PageShell>
  );
}
