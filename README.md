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

## Motion System

All motion primitives live in `src/components/motion/` and share the GSAP + ScrollTrigger setup in `src/lib/gsap.ts`. Every component respects `prefers-reduced-motion: reduce` via `useReducedMotion()` and disables pointer-only effects on touch devices.

### Core Foundation & Page Chrome

- **`src/lib/gsap.ts`**: Registers `ScrollTrigger` and `useGSAP` once on the client and exports `useReducedMotion()`.
- **`<SmoothScroll>`** (`src/components/motion/SmoothScroll.tsx`): Wraps the application in `src/app/layout.tsx`, initializes Lenis smooth scrolling synced to `ScrollTrigger.update` and `gsap.ticker`, refreshes triggers after font/image load and route changes, and disables Lenis under reduced motion.
- **`<Preloader>`** (`src/components/motion/Preloader.tsx`): Displays once per browser session (`sessionStorage`) with the Golden Crumb wordmark, a `0–100%` counter (~1.8s), and an upward curtain reveal. Locks scroll while active with a hard `< 3s` fail-safe timeout.
- **`<ScrollProgress>`** (`src/components/motion/ScrollProgress.tsx`): Fixed 3px caramel progress bar at the top edge scrubbed by page scroll.
- **`<CustomCursor>`** (`src/components/motion/CustomCursor.tsx`): Desktop fine-pointer cursor dot + trailing ring; expands over links/buttons and switches to a `"View"` badge over `[data-cursor="View"]` elements.
- **`src/app/template.tsx`**: Subtle GSAP fade/slide page transition on route changes.
- **Film grain overlay** (`.film-grain-overlay` in `src/app/globals.css`): Fixed 4% opacity inline SVG noise layer (`pointer-events: none`).

### Reusable Motion Components

- **`<Reveal delay={0} y={40} as="div" className="">`**: Fades and slides a single element into view (`start: "top 85%"`, `once: true`).
- **`<StaggerReveal delay={0} y={40} stagger={0.12} className="">`**: Reveals direct children sequentially with a 0.12s stagger.
- **`<SplitHeading text="..." as="h2" delay={0} immediate={false} />`**: Accessible masked word-by-word slide-up reveal (`aria-label` on the heading, `aria-hidden` on split spans). Pass `immediate` for above-the-fold hero headings.
- **`<CountUp target={45} prefix="" suffix="+" decimals={0} duration={2} />`**: Animates numeric counters from `0` to `target` over 2s (`power2.out`) when scrolled into view.
- **`<Marquee speed={34} direction="left" pauseOnHover={true}>`**: Seamless infinite CSS transform loop duplicating children for zero gap.
- **`<Parallax speed={0.22}>`**: Scrubbed vertical parallax (`speed` clamped from `-1` to `1`) using transform only.
- **`<MagneticButton strength={20}>`**: Desktop fine-pointer wrapper that pulls CTA buttons subtly toward the cursor and springs back on leave.
- **`<TiltCard maxTilt={6}>`**: Desktop fine-pointer 3D perspective tilt wrapper (up to 6 degrees) used on product cards.
- **`<HeroSection>` & `<ProcessSection>`**: Client wrappers implementing the looping hero subline timeline, scroll cue fade, and scrubbed 5-step process progress bar.
- **`<FloatingCookies images={...} count={8} dropIn={false} seed={1979} />`** (`src/components/motion/FloatingCookies.tsx`): Renders `N` seeded, deterministic cookie cutouts (`60–180px`) with scroll-scrubbed Y parallax proportional to size and `-180°` to `180°` rotation on desktop (reduced to 4 cookies without rotation scrub on mobile, static under reduced motion, and `overflow-hidden` + `pointer-events-none`). Used behind `"Years in the oven"` (with `dropIn` bounce entrance) and the `Vision` section.
- **`<YearsInOvenSection>`** (`src/components/motion/YearsInOvenSection.tsx`): Pins for `600px` on desktop (`min-width: 1024px`) while scrubbing `0 → 45` and fading in the label and supporting text; falls back to `<CountUp>` without pinning on mobile.
- **`<IngredientJourneySection>`** (`src/components/motion/IngredientJourneySection.tsx`): Pins on desktop (`min-width: 1024px`) for ~`400px` per block (`5` blocks total) with rising/scaling images, a side `01–05` progress indicator, and gentle section background tinting toward each flavour colour; renders a stacked `<Reveal>` layout on mobile/tablet.
- **`<ShelfLifeTimeline>`** (`src/components/motion/ShelfLifeTimeline.tsx`): Draws an SVG path on scroll (`strokeDasharray`/`strokeDashoffset`) horizontally on desktop and vertically on mobile, popping milestone dots (`scale: 0 → 1`) and fading cards in as the line reaches them.
- **`<MarketsSection>`** (`src/components/motion/MarketsSection.tsx`): Wraps `MarketCard` items in `<TiltCard maxTilt={5}>` on desktop and staggers the grid in from alternating left/right sides.
- **Replacing Product Images**: Swap any `/public/flavour-*.svg` or `/public/cookie-placeholder.svg` file with a transparent `.png` or `.webp` of the same filename, or update `flavours[].image`, `ingredientStory.blocks[].image`, and `floatingCookies` in `src/data/content.ts`. Because all components use `next/image` and read strictly from `src/data/content.ts`, no motion or layout code changes are required.

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in the [Vercel Dashboard](https://vercel.com/new).
3. Add your environment variables (`RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, `NEXT_PUBLIC_SITE_URL`) in **Project Settings → Environment Variables**.
4. Click **Deploy**. Vercel automatically detects Next.js and runs `npm run build`.
