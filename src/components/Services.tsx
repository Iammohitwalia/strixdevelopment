/* eslint-disable @next/next/no-img-element -- animated SVGs need no image optimisation */
import Heading from "@/components/Heading";

const small = [
  ["eCommerce", "Shopify and WooCommerce stores with PayPal, Stripe and Razorpay."],
  ["Product management", "MVP development, market research and roadmapping."],
  ["Project management", "Agile and Scrum delivery with clear timelines."],
];

export default function Services() {
  return (
    <section id="services" className="bg-paper px-5 py-8 md:px-8 md:py-10">
      <div className="mx-auto max-w-[1200px]">
        <Heading>Everything your product needs.</Heading>
        <div className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
          <div className="rounded-3xl bg-ink p-5 text-white md:col-span-2 md:rounded-[28px] md:p-7">
            <h3 className="font-display text-xl font-bold md:text-4xl">Web design</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-300 md:text-base">UI/UX, responsive and mobile-first interfaces that look sharp and convert.</p>
            <div className="mt-4 grid grid-cols-2 gap-3 md:mt-5">
              <img src="/art/design-canvas.svg" alt="" className="h-22 w-full rounded-xl object-cover md:h-38 md:rounded-[18px]" />
              <img src="/art/design-devices.svg" alt="" className="h-22 w-full rounded-xl object-cover md:h-38 md:rounded-[18px]" />
            </div>
          </div>
          <div className="flex flex-col justify-between gap-4 rounded-3xl bg-brand p-5 text-white md:rounded-[28px] md:p-7">
            <h3 className="font-display text-xl font-bold md:text-[32px] md:leading-tight">Back-end development</h3>
            <p aria-hidden="true" className="font-display hidden text-7xl font-bold md:block">{"{ }"}</p>
            <p className="text-sm leading-relaxed md:text-base">APIs, integrations, payments and database architecture.</p>
          </div>
          {small.map(([title, text]) => (
            <div key={title} className="rounded-3xl bg-white p-5 md:rounded-[28px] md:p-7">
              <h3 className="font-display text-xl font-bold md:text-[28px]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600 md:text-base">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
