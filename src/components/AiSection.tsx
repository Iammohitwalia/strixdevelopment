/* eslint-disable @next/next/no-img-element -- animated SVG */
import Heading from "@/components/Heading";

export default function AiSection() {
  return (
    <section id="ai" className="border-t border-neutral-800 bg-ink px-5 py-8 text-white md:px-8 md:py-10">
      <div className="mx-auto grid max-w-[1200px] items-center gap-6 lg:grid-cols-2 lg:gap-10">
        <div>
          <Heading eyebrow="AI development" light>AI built into<br />your product.</Heading>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-300 md:text-[17px]">We work with Claude and ChatGPT to add useful AI to websites, stores and web apps.</p>
          <ul className="mt-5 flex flex-wrap gap-2.5 text-xs font-semibold md:text-sm">
            <li className="rounded-full bg-brand px-4 py-2.5">Chat assistants</li>
            <li className="rounded-full border border-neutral-700 px-4 py-2.5">Content tools</li>
            <li className="rounded-full border border-neutral-700 px-4 py-2.5">Workflow automation</li>
          </ul>
        </div>
        <img src="/art/ai.svg" alt="Your data flows through an AI model into an answer" className="aspect-14/9 w-full rounded-[28px]" />
      </div>
    </section>
  );
}
