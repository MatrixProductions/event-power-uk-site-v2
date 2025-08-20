# Matrix Productions — Event Power (BS7909)

A sleek, fast Next.js (App Router) site for **event-power.uk** using Tailwind CSS.

## Quick start (local)

```bash
npm i
npm run dev
# open http://localhost:3000
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. In Vercel, **New Project → Import** the repo and Deploy.
3. In Project → **Settings → Domains**, add **event-power.uk** and follow DNS prompts.
4. (Optional) set `www.event-power.uk` → `event-power.uk` redirect.

## Contact form

Currently posts to `/api/contact` and returns success only.
Wire to Resend/SendGrid in `app/api/contact/route.ts` to send real email.

## Branding

- Primary: `#0A2540` (brand navy)
- Accent: `#FFD100` (electric yellow)
- Font: Inter via `next/font`

## Customise

Replace `public/images/*.svg` with real photos and update copy in `app/components/*`.
