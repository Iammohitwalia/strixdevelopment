import { contact, services } from "@/content/site";

// Sends through Resend (https://resend.com) when RESEND_API_KEY and CONTACT_FROM are set.
// Without them it answers 501 and the form opens the visitor's email app instead.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const text = (key: string, max: number) => String(body?.[key] ?? "").trim().slice(0, max);

  if (text("website", 100)) return Response.json({ ok: true }); // bot

  const name = text("name", 100).replace(/[\r\n]+/g, " ");
  const email = text("email", 200);
  const phone = text("phone", 30);
  const message = text("message", 4000);
  const service = services.find((s) => s === body?.service) ?? services[0];
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Name, a valid email and a message are required." }, { status: 400 });
  }

  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO = contact.email } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM) return Response.json({ error: "Email is not configured." }, { status: 501 });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM,
      to: CONTACT_TO,
      reply_to: email,
      subject: `Website enquiry from ${name}: ${service}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\n${message}`,
    }),
  });
  return res.ok ? Response.json({ ok: true }) : Response.json({ error: "Could not send." }, { status: 502 });
}
