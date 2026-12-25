"use client";
import { useState } from "react";
import { contact, services } from "@/content/site";

const field = "mt-1.5 block w-full rounded-xl border-[1.5px] border-neutral-300 bg-paper px-3.5 py-2.5 text-sm font-medium md:rounded-[14px] md:py-3 md:text-[15px]";
const label = "block text-[13px] font-semibold";

export default function ContactForm() {
  const [status, setStatus] = useState("We only use your details to reply to you.");
  const [sending, setSending] = useState(false);

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setSending(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) {
        form.reset();
        setStatus("Thank you. Your enquiry has been sent.");
      } else if (res.status === 501) {
        // No mail service configured: hand the message to the visitor's email app
        const body = `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nService: ${data.service}\n\n${data.message}`;
        window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Website enquiry: ${data.service}`)}&body=${encodeURIComponent(body)}`;
        setStatus(`Your email app should open. If it does not, write to ${contact.email}.`);
      } else {
        throw new Error();
      }
    } catch {
      setStatus(`Sorry, that did not send. Please email ${contact.email}.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={send} className="grid gap-2.5 rounded-3xl bg-white p-4 text-ink md:grid-cols-2 md:gap-4 md:rounded-[32px] md:p-7">
      <label className={label}>Your name<input name="name" required maxLength={100} autoComplete="name" className={field} /></label>
      <label className={label}>Email<input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></label>
      <label className={label}>Phone (optional)<input name="phone" type="tel" maxLength={30} autoComplete="tel" className={field} /></label>
      <label className={label}>
        What do you need?
        <select name="service" className={field}>
          {services.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label className={`${label} md:col-span-2`}>About your project<textarea name="message" required maxLength={4000} rows={3} className={field} /></label>
      {/* Hidden from people; bots tend to fill it in */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button type="submit" disabled={sending} className="cursor-pointer rounded-full bg-ink py-4 font-bold text-white disabled:opacity-60 md:col-span-2">
        {sending ? "Sending…" : "Send enquiry"}
      </button>
      <p role="status" className="text-center text-[13px] text-neutral-600 md:col-span-2">{status}</p>
    </form>
  );
}
