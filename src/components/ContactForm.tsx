"use client";
import { useState } from "react";
import { contact, services } from "@/content/site";

const field = "mt-1.5 block w-full rounded-xl border-[1.5px] border-neutral-300 bg-paper px-3.5 py-2.5 text-sm font-medium md:rounded-[14px] md:py-3 md:text-[15px]";
const label = "block text-[13px] font-semibold";

export default function ContactForm() {
  const [status, setStatus] = useState("Your message opens in WhatsApp. Press send there.");

  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;
    const lines = ["Website enquiry", `Name: ${data.name}`, `Email: ${data.email}`, data.phone && `Phone: ${data.phone}`, `Service: ${data.service}`, "", data.message];
    const url = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(lines.filter((l) => l !== "").join("\n"))}`;
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    else window.location.href = url;
    setStatus("WhatsApp should open with your message. Press send there to reach us.");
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
      <button type="submit" className="cursor-pointer rounded-full bg-ink py-4 font-bold text-white md:col-span-2">
        Send on WhatsApp
      </button>
      <p role="status" className="text-center text-[13px] text-neutral-600 md:col-span-2">{status}</p>
    </form>
  );
}
