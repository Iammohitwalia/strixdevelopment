/* eslint-disable @next/next/no-img-element -- animated SVGs */
import Heading from "@/components/Heading";
import { teamSize } from "@/content/site";

const reasons = [
  ["i-team", "One team", `Design, build and support from the same ${teamSize} people.`],
  ["i-review", "You review first", "See the full design before any code is written."],
  ["i-speed", "Built to be fast", "Tested on real phones and browsers as we go."],
  ["i-support", "Support after launch", "Updates, fixes and ongoing maintenance."],
];

export default function Why() {
  return (
    <section id="why" className="bg-paper px-5 pt-8 md:px-8 md:pt-10">
      <div className="mx-auto max-w-[1200px]">
        <Heading>Why teams pick Strix.</Heading>
        <div className="mt-6 grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
          {reasons.map(([art, title, text]) => (
            <div key={title} className="reveal rounded-[20px] bg-white p-3.5 md:rounded-[28px] md:p-6">
              <img src={`/art/${art}.svg`} alt="" className="size-10 md:size-18" />
              <h3 className="font-display mt-3 text-sm font-bold md:text-[22px]">{title}</h3>
              <p className="mt-2 text-xs leading-normal text-neutral-600 md:text-[15px]">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
