"use client";
import { useState } from "react";
import { openings } from "@/content/pages";
import { contact } from "@/content/site";

const field = "mt-1.5 block w-full rounded-xl border-[1.5px] border-neutral-300 bg-paper px-3.5 py-3 text-[15px] font-medium";
const label = "block text-[13px] font-semibold";
const MAX_CV = 4 * 1024 * 1024;

export default function Careers() {
  const [role, setRole] = useState(openings[0].role);
  const [status, setStatus] = useState("We only use your details to review your application.");
  const [sending, setSending] = useState(false);

  function apply(next: string) {
    setRole(next);
    document.getElementById("apply")?.scrollIntoView();
  }

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const cv = data.get("cv") as File;
    if (cv.size > MAX_CV) return setStatus("Your CV is larger than 4 MB. Please choose a smaller file.");
    setSending(true);
    try {
      const res = await fetch("/api/apply", { method: "POST", body: data });
      if (res.ok) {
        form.reset();
        setStatus("Thank you. Your application has been sent.");
      } else if (res.status === 501) {
        // No mail service configured: an email link cannot carry the CV, so ask for it
        const get = (k: string) => String(data.get(k) ?? "");
        const body = `Name: ${get("name")}\nEmail: ${get("email")}\nPhone: ${get("phone")}\nPortfolio: ${get("portfolio")}\nSalary: ${get("salary")}\n\nWhy me:\n${get("why")}\n\nProject I am proud of:\n${get("project")}\n\n(Please attach your CV to this email.)`;
        window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(`Application: ${role}`)}&body=${encodeURIComponent(body)}`;
        setStatus(`Your email app should open. Attach your CV there, or send it to ${contact.email}.`);
      } else {
        throw new Error();
      }
    } catch {
      setStatus(`Sorry, that did not send. Please email your CV to ${contact.email}.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <section className="mx-auto max-w-[1200px] px-5 py-10 md:py-14">
        <h2 className="font-display text-[34px] font-bold tracking-tight md:text-6xl">Open roles.</h2>
        <ul className="mt-7 flex flex-col gap-3">
          {openings.map((o) => (
            <li key={o.role} className="reveal flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-paper p-5 md:px-8 md:py-6">
              <div>
                <h3 className="font-display text-xl font-bold md:text-3xl">{o.role}</h3>
                <p className="mt-1 text-sm text-neutral-600 md:text-base">{o.count} open positions · Full time</p>
              </div>
              <button type="button" onClick={() => apply(o.role)} className="cursor-pointer rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white">Apply</button>
            </li>
          ))}
        </ul>
      </section>
      <section id="apply" className="bg-brand px-5 py-10 md:py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-[34px] font-bold tracking-tight text-white md:text-6xl">Apply now.</h2>
          <form onSubmit={send} className="mt-7 grid gap-4 rounded-[28px] bg-white p-5 md:grid-cols-2 md:p-8">
            <label className={`${label} md:col-span-2`}>
              Role
              <select name="role" value={role} onChange={(e) => setRole(e.target.value)} className={field}>
                {openings.map((o) => <option key={o.role}>{o.role}</option>)}
              </select>
            </label>
            <label className={label}>Your name<input name="name" required maxLength={100} autoComplete="name" className={field} /></label>
            <label className={label}>Email<input name="email" type="email" required maxLength={200} autoComplete="email" className={field} /></label>
            <label className={label}>Phone<input name="phone" type="tel" required maxLength={30} autoComplete="tel" className={field} /></label>
            <label className={label}>Portfolio or profile link<input name="portfolio" required maxLength={300} placeholder="Behance, Dribbble, GitHub…" className={field} /></label>
            <label className={`${label} md:col-span-2`}>Why are you applying, and why should we pick you?<textarea name="why" required maxLength={4000} rows={3} className={field} /></label>
            <label className={`${label} md:col-span-2`}>A project you are proud of (optional)<textarea name="project" maxLength={4000} rows={3} className={field} /></label>
            <label className={label}>Current and expected salary<input name="salary" required maxLength={200} className={field} /></label>
            <label className={label}>CV (PDF or Word, up to 4 MB)<input name="cv" type="file" required accept=".pdf,.doc,.docx" className={field} /></label>
            {/* Hidden from people; bots tend to fill it in */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <button type="submit" disabled={sending} className="cursor-pointer rounded-full bg-ink py-4 font-bold text-white disabled:opacity-60 md:col-span-2">
              {sending ? "Sending…" : "Send application"}
            </button>
            <p role="status" className="text-center text-[13px] text-neutral-600 md:col-span-2">{status}</p>
          </form>
        </div>
      </section>
    </>
  );
}
