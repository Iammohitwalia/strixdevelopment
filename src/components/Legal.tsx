import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";

export type Block = { heading: string; text?: string; list?: string[] };

export default function Legal({ title, accent, blocks }: { title: string; accent: string; blocks: Block[] }) {
  return (
    <PageShell>
      <PageHero badge="Legal" title={title} accent={accent} intro="Effective date: July 08, 2025" />
      <article className="mx-auto max-w-3xl px-5 py-10 md:py-14">
        {blocks.map((b, i) => (
          <section key={b.heading} className="reveal mt-8 first:mt-0">
            <h2 className="font-display text-2xl font-bold">{i + 1}. {b.heading}</h2>
            {b.text && <p className="mt-3 leading-relaxed text-neutral-700">{b.text}</p>}
            {b.list && (
              <ul className="mt-3 list-disc pl-5 leading-relaxed text-neutral-700 marker:text-brand">
                {b.list.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </section>
        ))}
      </article>
    </PageShell>
  );
}
