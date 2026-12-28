# Strix Development website

Next.js (App Router) and Tailwind CSS. Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev     # local development
npm run build   # production build
npm start
```

## Deploy
Import the repository in Vercel (or any Node host). No settings are required.

## Forms
The contact form opens WhatsApp with the message filled in; the visitor presses send there.
The number is `contact.whatsapp` in `src/content/site.ts`.

The job application form (`/api/apply`) emails the application and CV through Resend when
`RESEND_API_KEY` and `CONTACT_FROM` are set (see `.env.example`). Without them it opens the
visitor's email app and asks them to attach the CV. The endpoint has no rate limit.

## Editing content
- Menu, projects, team, reviews, FAQ, contact details: `src/content/site.ts`
- Technologies: `src/content/tech.ts`
- Services, job openings, values, FAQ page: `src/content/pages.ts`
- Privacy and terms text: the page files in `src/app/`
- Hero project board: `src/content/board.ts`
- Images: `public/`. The work cards use illustrations in `public/work/`.

## Pages
`/`, `/about`, `/services`, `/work`, `/team`, `/careers`, `/contact`, `/faq`, `/privacy-policy`, `/terms-and-condition`.
Old WordPress addresses redirect in `next.config.ts`.

## Not built yet
Individual project pages (no project descriptions available yet).
