import Heading from "@/components/Heading";

const steps = [
  ["Discover", "We learn your business, your customers and what the site has to achieve."],
  ["Design", "Wireframes and full designs you can review before any code is written."],
  ["Build", "Development in short sprints, tested on real phones and browsers."],
  ["Launch and support", "We ship it, watch it and keep improving it."],
];

export default function Process() {
  return (
    <section id="process" className="bg-ink px-5 py-8 text-white md:px-8 md:py-10">
      <div className="mx-auto max-w-[1200px]">
        <Heading light>From idea to launch.</Heading>
        <ol className="mt-6 grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
          {steps.map(([title, text], i) => (
            <li key={title} className="flex flex-col justify-between gap-3 rounded-[20px] border border-neutral-800 bg-neutral-900 p-3.5 md:min-h-50 md:gap-7 md:rounded-[28px] md:p-7">
              <p className="font-display text-3xl font-bold text-brand-light md:text-6xl">0{i + 1}</p>
              <div>
                <h3 className="font-display text-base font-bold md:text-2xl">{title}</h3>
                <p className="mt-2 text-xs leading-normal text-neutral-300 md:text-[15px]">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
