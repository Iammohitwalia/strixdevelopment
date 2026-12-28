/* eslint-disable @next/next/no-img-element -- animated SVGs need no image optimisation */
type Props = {
  badge: string;
  title: string;
  accent: string;
  intro: string;
  art?: [string, string];
  children?: React.ReactNode;
};

export default function PageHero({ badge, title, accent, intro, art, children }: Props) {
  return (
    <section className="relative overflow-hidden bg-ink px-5 pt-32 pb-12 text-center text-white md:pt-40 md:pb-20">
      <div aria-hidden="true" className="glow pointer-events-none absolute top-24 left-1/4 size-96 rounded-full bg-brand/25 blur-3xl" />
      {art && (
        <>
          <img src={art[0]} alt="" className="float-card absolute top-40 left-[4%] hidden w-52 -rotate-6 rounded-2xl shadow-2xl xl:block" />
          <img src={art[1]} alt="" className="float-card absolute right-[4%] bottom-14 hidden w-52 rotate-6 rounded-2xl shadow-2xl [animation-delay:-2.5s] xl:block" />
        </>
      )}
      <div className="enter relative mx-auto max-w-3xl">
        <p className="inline-block rounded-full bg-brand px-4 py-2 text-[13px] font-bold">{badge}</p>
        <h1 className="font-display mt-6 text-[44px] leading-[0.96] font-bold tracking-tighter md:text-8xl">
          {title} <span className="block text-brand-light">{accent}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-neutral-300 md:text-lg">{intro}</p>
        {children}
      </div>
    </section>
  );
}
