# Golden Crumb

**Cookies worth the shelf space.**

Production-ready Next.js (App Router + TypeScript + Tailwind CSS) website for **Golden Crumb**, a B2B and franchise cookie brand based in `[CITY, COUNTRY]`, featuring four signature flavours: **Coconut**, **Peanut**, **Cardamom**, and **Butter**.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) + React 19 + TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 + CSS custom properties & `tailwind.config.ts` theme tokens
- **Typography:** `next/font/google` (`Fraunces` for headings, `DM Sans` for body)
- **Validation & Email:** `zod` + `resend` via `src/app/api/enquiry/route.ts`
- **Installed for upcoming motion phase (not yet animated):** `gsap`, `@gsap/react`, `lenis`, `framer-motion`

---

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Create your local environment file (optional for local testing):**

   ```bash
   cp .env.example .env.local
   ```

3. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Lint and build for production:**

   ```bash
   npm run lint
   npm run build
   npm run start
   ```

---

## Environment Variables

See `.env.example` for all supported variables:

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | Optional locally | Resend API key used by `POST /api/enquiry` to send emails. If omitted, enquiries are logged to the server console and the API still returns HTTP 200 success. |
| `ENQUIRY_TO_EMAIL` | Optional locally | Destination inbox for B2B & franchise enquiries. |
| `ENQUIRY_FROM_EMAIL` | Optional | Verified sender address in Resend (defaults to `Golden Crumb <onboarding@resend.dev>`). |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production domain (used for `metadataBase`, Open Graph, `sitemap.xml`, and `robots.txt`). |

---

## How to Edit Site Content

All brand metadata, navigation links, flavour details, stats, baking process steps, shelf-life milestones, market regions, FAQs, blog posts, contact info, WhatsApp prefill text, and form copy are centralized in one strongly typed file:

- `src/data/content.ts`

To update `[CITY, COUNTRY]`, contact emails, phone numbers, WhatsApp number, or add/edit blog posts, edit `src/data/content.ts` directly. Components read strictly from this file.

---

## How to Replace Placeholder Images

Placeholder SVG assets live in `/public`:

- `/public/hero-placeholder.svg`
- `/public/cookie-placeholder.svg`
- `/public/flavour-coconut.svg`
- `/public/flavour-peanut.svg`
- `/public/flavour-cardamom.svg`
- `/public/flavour-butter.svg`
- `/public/bakery-heritage.svg`
- `/public/team-placeholder.svg`
- `/public/blog-1.svg`, `/public/blog-2.svg`, `/public/blog-3.svg`
- `/public/map-placeholder.svg`
- `/public/og-image.svg`

To use real photography:
1. Add your `.webp`, `.jpg`, or `.png` images to `/public/images/...`.
2. Update the corresponding `image` paths (and `ogImage` / `mapImage`) in `src/data/content.ts`.
3. Every image is rendered with `next/image` for automatic sizing and lazy loading below the fold.

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in the [Vercel Dashboard](https://vercel.com/new).
3. Add your environment variables (`RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`) in **Project Settings → Environment Variables**.
4. Click **Deploy**. Vercel automatically detects Next.js and runs `npm run build`.
