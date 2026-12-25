import ProjectBoard from "@/components/ProjectBoard";

export default function Hero() {
  return (
    <section id="top" className="overflow-x-clip bg-ink px-4 pt-32 text-center text-white">
      <p className="inline-block rounded-full bg-brand px-4 py-2 text-[13px] font-bold">Web design and development agency</p>
      <h1 className="font-display mt-6 text-5xl leading-[0.94] font-bold tracking-tighter md:text-8xl lg:text-[120px]">
        Your website.<br /><span className="text-brand-light">Built to sell.</span>
      </h1>
      <p className="mx-auto mt-5 max-w-3xl text-[15px] leading-relaxed text-neutral-300 md:text-lg">
        Strix designs and builds websites, online stores and web apps, then keeps them fast and running. One team from first wireframe to launch.
      </p>
      <div className="mt-7 flex justify-center gap-3">
        <a href="#contact" className="flex-1 rounded-full bg-brand py-4 text-sm font-bold md:flex-none md:px-7 md:text-base">Book a free call</a>
        <a href="#work" className="flex-1 rounded-full border-2 border-white py-3.5 text-sm font-semibold md:flex-none md:px-7 md:text-base">See our work</a>
      </div>
      <ProjectBoard />
    </section>
  );
}
