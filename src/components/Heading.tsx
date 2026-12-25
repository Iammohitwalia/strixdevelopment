export default function Heading({ eyebrow, children, light = false }: { eyebrow?: string; children: React.ReactNode; light?: boolean }) {
  return (
    <div>
      {eyebrow && <p className={`mb-4 text-[13px] font-bold tracking-widest uppercase ${light ? "text-brand-light" : "text-brand"}`}>{eyebrow}</p>}
      <h2 className="font-display text-[34px] leading-[1.04] font-bold tracking-tight md:text-6xl">{children}</h2>
    </div>
  );
}
