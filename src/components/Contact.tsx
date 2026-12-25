import ContactForm from "@/components/ContactForm";
import { contact } from "@/content/site";

export default function Contact() {
  return (
    <section id="contact" className="bg-brand px-5 py-8 text-white md:px-8 md:py-10">
      <div className="mx-auto grid max-w-[1200px] items-center gap-6 lg:grid-cols-[2fr_3fr] lg:gap-10">
        <div>
          <h2 className="font-display text-4xl leading-none font-bold tracking-tight md:text-7xl">Got a project?<br />Let’s build it.</h2>
          <p className="mt-4 text-sm leading-relaxed md:text-lg">Tell us what you need and we’ll take it from there.</p>
          <div className="mt-3 flex flex-col text-sm leading-loose font-semibold md:text-[17px]">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            {contact.phones.map((p) => <a key={p} href={`tel:${p.replace(/[^+\d]/g, "")}`}>{p}</a>)}
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
