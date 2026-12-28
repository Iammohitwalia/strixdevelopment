import { openings } from "@/content/pages";
import { contact } from "@/content/site";

const MAX_CV = 4 * 1024 * 1024;

// Same setup as /api/contact: without RESEND_API_KEY and CONTACT_FROM it answers 501.
export async function POST(request: Request) {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_CV + 100_000) {
    return Response.json({ error: "Upload is too large." }, { status: 413 });
  }
  const form = await request.formData().catch(() => null);
  const text = (key: string, max: number) => String(form?.get(key) ?? "").trim().slice(0, max);

  if (text("website", 100)) return Response.json({ ok: true }); // bot

  const name = text("name", 100).replace(/[\r\n]+/g, " ");
  const email = text("email", 200);
  const why = text("why", 4000);
  const role = openings.find((o) => o.role === form?.get("role"))?.role;
  const cv = form?.get("cv");
  if (!name || !why || !role || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Please fill in the required fields." }, { status: 400 });
  }
  if (!(cv instanceof File) || !/\.(pdf|docx?)$/i.test(cv.name) || cv.size === 0 || cv.size > MAX_CV) {
    return Response.json({ error: "Attach a PDF or Word CV up to 4 MB." }, { status: 400 });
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
      subject: `Application for ${role}: ${name}`,
      text: `Role: ${role}\nName: ${name}\nEmail: ${email}\nPhone: ${text("phone", 30)}\nPortfolio: ${text("portfolio", 300)}\nSalary: ${text("salary", 200)}\n\nWhy:\n${why}\n\nProject:\n${text("project", 4000)}`,
      attachments: [{ filename: cv.name.replace(/[^\w. -]/g, "_").slice(-100), content: Buffer.from(await cv.arrayBuffer()).toString("base64") }],
    }),
  });
  return res.ok ? Response.json({ ok: true }) : Response.json({ error: "Could not send." }, { status: 502 });
}
