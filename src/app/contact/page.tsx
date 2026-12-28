import type { Metadata } from "next";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { contact, socials } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Email, call or visit Strix Development in Mandi, Himachal Pradesh.",
  alternates: { canonical: "/contact" },
};

const card = "reveal rounded-[28px] p-6 md:p-8";

export default function ContactPage() {
  const map = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Strix Development, ${contact.address}`)}`;
  return (
    <PageShell>
      <PageHero badge="Contact" title="Let’s talk about" accent="your project." intro="Send the form, write to us or call. We will arrange a consultation and scope the work with you." art={["/art/i-support.svg", "/art/i-review.svg"]} />
      <Contact />
      <section className="bg-paper px-5 py-10 md:py-14">
        <div className="mx-auto grid max-w-[1200px] gap-3 md:grid-cols-3 md:gap-4">
          <div className={`${card} bg-ink text-white`}>
            <h2 className="font-display text-2xl font-bold">Write or call</h2>
            <a href={`mailto:${contact.email}`} className="mt-4 block break-words">{contact.email}</a>
            {contact.phones.map((p) => <a key={p} href={`tel:${p.replace(/[^+\d]/g, "")}`} className="mt-1 block">{p}</a>)}
          </div>
          <div className={`${card} bg-white`}>
            <h2 className="font-display text-2xl font-bold">Visit us</h2>
            <p className="mt-4 text-neutral-600">{contact.address}</p>
            <a href={map} target="_blank" rel="noreferrer" className="mt-4 inline-block font-bold text-brand">Open in Google Maps</a>
          </div>
          <div className={`${card} bg-white`}>
            <h2 className="font-display text-2xl font-bold">Follow us</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {socials.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer" className="inline-block rounded-full bg-paper px-4 py-2.5 text-sm font-bold">{s.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <Faq />
    </PageShell>
  );
}
