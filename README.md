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

## Contact form
Set these environment variables to send enquiries by email through Resend (see `.env.example`):
`RESEND_API_KEY`, `CONTACT_FROM` (an address on a domain verified in Resend) and `CONTACT_TO`.
Without them the form opens the visitor's email app with the message filled in.

The endpoint has a hidden bot field but no rate limit. Add one at the host if spam appears.

## Editing content
- Menu, projects, team, reviews, FAQ, contact details: `src/content/site.ts`
- Technologies: `src/content/tech.ts`
- Hero project board: `src/content/board.ts`
- Images: `public/`. The work cards use illustrations in `public/work/`.

## Not built yet
Team page and other inner pages.
