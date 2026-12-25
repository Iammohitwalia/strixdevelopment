import Image from "next/image";
import { contact, socials } from "@/content/site";

// cacheComponents requires the current date to be read inside a cached function
async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default async function Footer() {
  const year = await currentYear();
  return (
    <footer className="bg-ink px-5 pt-8 pb-5 text-white md:px-8">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid grid-cols-3 gap-x-2 gap-y-5 text-[13px] leading-loose md:grid-cols-[2fr_1fr_1fr_1fr] md:text-base">
          <div className="col-span-3 md:col-span-1">
            <a href="#top"><Image src="/brand/logo.png" alt="Strix Development Pvt Ltd" width={220} height={56} /></a>
            <p className="mt-3 max-w-sm text-neutral-300">{contact.address}</p>
          </div>
          <Links title="Company" links={[{ label: "Services", href: "#services" }, { label: "Work", href: "#work" }, { label: "Team", href: "#team" }]} />
          <Links title="Explore" links={[{ label: "AI development", href: "#ai" }, { label: "Technology", href: "#tech" }, { label: "FAQ", href: "#faq" }]} />
          <Links title="Follow" links={socials} />
        </div>
        <div role="img" aria-label="Strix" className="font-display flex justify-center pt-6 text-[min(26vw,280px)] leading-[0.85] font-bold">
          {[..."STRIX"].map((c, i) => (
            <span key={i} className="wordmark-letter" style={{ animationDelay: `${i * 0.14}s, 0s` }}>{c}</span>
          ))}
          <span className="wordmark-dot">.</span>
        </div>
        <p className="mt-5 border-t border-neutral-800 pt-5 text-center text-sm text-neutral-400">
          © {year} Strix Development Pvt. Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

function Links({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="font-bold">{title}</p>
      {links.map((l) => <a key={l.label} href={l.href} className="block hover:underline">{l.label}</a>)}
    </div>
  );
}
