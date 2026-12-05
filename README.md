# Pandur

**Cookies worth the shelf space.**

Pandur is the signature cookie brand of Royal Quality Bakes LLC in Khorfakkan, Sharjah, United Arab Emirates — built with Next.js (App Router), TypeScript, Tailwind CSS v4, GSAP + ScrollTrigger, and Lenis, spotlighting four signature flavours: **Coconut**, **Peanut**, **Cardamom**, and **Butter**.

---

## Features

- **Scroll & Motion System (`CookieTraveller` Continuous Film)**
  - **Travelling Cookie (`CookieTraveller.tsx` + `cookieTravellerStore.ts`):** One `position: fixed; pointer-events: none` cookie on desktop (`>= 1024px`) guided across anchor points (`[data-cookie-anchor]`) and SVG motion paths via `gsap.quickSetter` and `invalidateOnRefresh: true`. Disabled on mobile/tablet and `prefers-reduced-motion`.
  - **Hero + Unbox (`HeroSection.tsx`):** Pinned desktop hero over `/media/hero-desktop.mp4` + `/media/hero-poster.jpg` with 4 immediate load `CountUp` stats, scroll-cycled supporting lines, tin scaling, lifting lid, and cookie handover.
  - **Scene 1 — Flavour Showcase (`FlavourShowcase.tsx`):** Pinned (`pinPerFlavour: 400`) 4-flavour scrub with box + sachet stage, 6–8 parallax ingredient cut-outs, `22vw` blur-to-sharp background words, morphing flavour tints, `"01 / 04"` masked counter, and 4 bottom progress segments.
  - **Scene 2 — Ingredient Journey (`IngredientJourneySection.tsx`):** Pinned (`pinLength: 2400`) full-bleed background with soft swirls, corner cut-outs, self-drawing dashed SVG curve (`getPointAtLength`), 6 alternating stages (`Flavour 01` → `The Finale`), and tea-plate landing.
  - **Scene 3 — Clear Cream Years Beat (`YearsInOvenSection.tsx`):** Pinned (`pinLength: 1100`) cream canvas with radial glow behind the centred cookie, sequential `Not 10`, `Not 20`, `Not 30` beat, and scrubbed `45` scale-in.
  - **Scene 4 — Cookie Ring + Process (`ProcessSection.tsx`):** Pinned (`pinLength: 1500`) 10 cookie clones fanning into a ring around `"Every batch runs the same way."`, regrouping into a 5-market cluster, and filling `MIX`, `BAKE`, `COOL`, `CHECK`, `PACK` check-dots.
  - **Scene 5 — Markets (`MarketsSection.tsx`):** Pinned (`pinLength: 2100`) curved hanging rope SVG (`getPointAtLength`), 7 sliding glass market cards + right illustrations, `"IN STORE"` progress bar, map thumbnail, and `"Eight markets. One taste."` finale beat.
  - **Scenes 6–8 — Marquee, Enquiry & Footer:** Full-width `bg-caramel` opposite-direction `<Marquee>` band, 6% opacity repeating cookie-outline Enquiry section with category chips and magnetic `"Talk to us"` WhatsApp pill, and dark Footer with `/brand/pandur-logo.svg` wordmark and drifting cookie outlines.
  - **Customizing Scenes:** Edit `cookieTraveller`, `flavourShowcase.pinPerFlavour`, `ingredientStory.pinLength`, `heritageHighlight.pinLength`, `process.pinLength`, `markets.pinLength`, copy strings, and image paths directly in `src/data/content.ts`.
- **Multi-Page B2B Architecture:** Home (`/`), About (`/about`), Products (`/products`), Franchises (`/franchises`), Blog & Article Details (`/blog`, `/blog/[slug]`), Contact (`/contact`), plus custom `404` and loading states.
- **Trade Enquiry API:** Validated with Zod (`src/lib/enquirySchema.ts`), honeypot spam protection, per-IP rate limiting (5 submissions / 10 minutes), and Resend email dispatch with automatic console fallback when env vars are omitted.
- **SEO & Accessibility:** Per-page titles, descriptions, canonical URLs, dynamic Open Graph PNG generation (`src/app/opengraph-image.tsx`), `sitemap.xml`, `robots.txt`, `Organization` & `Product` JSON-LD schemas, skip-to-content link, focus-trapped mobile drawer, and WCAG AA colour contrast.

---

## Tech Stack

- **Framework:** Next.js 16.5 (App Router, `cacheComponents`, Partial Prefetching) + React 19
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 (`@theme inline` + `tailwind.config.ts`) + `Fraunces` & `DM Sans` (`next/font/google`)
- **Motion:** `gsap`, `@gsap/react`, `lenis` (`framer-motion` installed for optional future UI use)
- **Validation & Email:** `zod`, `resend`
- **Icons:** `lucide-react`

---

## Folder Structure

```text
golden-crumb/
├── docs/                           # Documentation assets & screenshots (.gitkeep)
├── public/                         # SVG placeholders (hero, flavours, box-body, box-lid, etc.)
├── src/
│   ├── app/
│   │   ├── api/enquiry/route.ts    # Zod + rate-limited Resend enquiry endpoint
│   │   ├── about/page.tsx          # Story, values, milestones, team
│   │   ├── blog/
│   │   │   ├── page.tsx            # Blog listing
│   │   │   └── [slug]/page.tsx     # Static article detail pages
│   │   ├── contact/page.tsx        # Direct contacts, map, prefilled enquiry form
│   │   ├── franchises/page.tsx     # Partner channels, benefits, onboarding, <details> FAQs
│   │   ├── products/page.tsx       # 4-flavour grid, comparison table, Product JSON-LD
│   │   ├── globals.css             # Tailwind v4 tokens, marquee keyframes, film grain
│   │   ├── icon.svg                # Favicon
│   │   ├── layout.tsx              # Root layout, fonts, SmoothScroll, Preloader, Organization JSON-LD
│   │   ├── loading.tsx             # Route loading state
│   │   ├── not-found.tsx           # Custom 404 page
│   │   ├── opengraph-image.tsx     # Dynamic 1200x630 Open Graph PNG generator
│   │   ├── page.tsx                # Home page
│   │   ├── robots.ts               # robots.txt generator
│   │   ├── sitemap.ts              # sitemap.xml generator
│   │   └── template.tsx            # Route transition fade/slide
│   ├── components/
│   │   ├── motion/                 # SmoothScroll, Preloader, CustomCursor, HeroSection,
│   │   │                           # IngredientJourneySection, YearsInOvenSection, ProcessSection,
│   │   │                           # ShelfLifeTimeline, MarketsSection, FloatingCookies, Reveal,
│   │   │                           # StaggerReveal, SplitHeading, CountUp, Marquee, Parallax,
│   │   │                           # MagneticButton, TiltCard, ScrollProgress
│   │   ├── Button.tsx, Container.tsx, CurrentYear.tsx, EnquiryForm.tsx,
│   │   ├── FAQItem.tsx, FlavourCard.tsx, FlavourShowcase.tsx, Footer.tsx,
│   │   └── Header.tsx, MarketCard.tsx, ProcessStep.tsx, SectionHeading.tsx,
│   │       StatCounter.tsx, WhatsAppButton.tsx
│   ├── data/
│   │   └── content.ts              # Single strongly typed source of all site copy & asset paths
│   └── lib/
│       ├── enquirySchema.ts        # Shared Zod validation schema
│       └── gsap.ts                 # GSAP + ScrollTrigger registration & useReducedMotion()
├── .env.example
├── .gitignore
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

---

## Setup & Running Locally

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables (optional locally):**

   ```bash
   cp .env.example .env.local
   ```

3. **Start the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

4. **Lint, type-check, and build:**

   ```bash
   npm run lint
   npx tsc --noEmit
   npm run build
   npm run start
   ```

> **Windows PowerShell Note:** If Windows PowerShell execution policy blocks `npm` or `npx` (`PSSecurityException` on `npm.ps1`), use `npm.cmd` and `npx.cmd` instead (for example: `npm.cmd run dev`, `npm.cmd run lint`, `npx.cmd tsc --noEmit`, `npm.cmd run build`).

---

## Environment Variables

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | Optional locally | Resend API key for `POST /api/enquiry`. When omitted, submissions are logged to the server console and return HTTP `200`. |
| `ENQUIRY_TO_EMAIL` | Optional locally | Destination email inbox for trade and franchise enquiries. |
| `ENQUIRY_FROM_EMAIL` | Optional | Verified sender address in Resend (defaults to `Pandur <onboarding@resend.dev>`). |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production URL used for `metadataBase`, canonical links, `sitemap.xml`, and `robots.txt`. |

---

## Editing Site Content

All copy, navigation links, flavour specs, stats, process steps, shelf-life milestones, markets, FAQs, blog posts, contact info, WhatsApp prefill text, and image paths live in one strongly typed file:

- `src/data/content.ts`

Edit `[CITY, COUNTRY]`, phone numbers, email addresses, flavour descriptions, or blog entries in `src/data/content.ts` without touching component files.

---

## Replacing Placeholder Images

Placeholder SVG assets in `/public` can be replaced with real photography or transparent `.png`/`.webp` cutouts:

- Hero & Unboxing: `/public/hero-placeholder.svg`, `/public/box-body.svg`, `/public/box-lid.svg`, `/public/cookie-placeholder.svg`
- Flavours & Floating Cookies: `/public/flavour-coconut.svg`, `/public/flavour-peanut.svg`, `/public/flavour-cardamom.svg`, `/public/flavour-butter.svg`
- Editorial & Contact: `/public/bakery-heritage.svg`, `/public/team-placeholder.svg`, `/public/blog-1.svg`, `/public/blog-2.svg`, `/public/blog-3.svg`, `/public/map-placeholder.svg`

To swap assets:
1. Drop your `.png`, `.webp`, or `.jpg` files into `/public` (or `/public/images/`).
2. Update the matching paths in `src/data/content.ts` (for example `hero.unboxing`, `flavours[].image`, `ingredientStory.blocks[].image`, and `floatingCookies`).
3. Every component uses `next/image` with explicit dimensions or `fill` + `sizes`, so transparent PNG/WebP cutouts work with zero layout code changes.

---

## Deploying to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project in the [Vercel Dashboard](https://vercel.com/new).
3. Add `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, and `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables**.
4. Deploy — Vercel automatically runs `npm run build`.

---

## Screenshots

Add rendered screenshots to `/docs` before publishing:

- Home Hero & Unboxing — `/docs/screenshot-home-hero.png`
- Interactive Flavour Switcher — `/docs/screenshot-flavour-switcher.png`
- Pinned Ingredient Journey — `/docs/screenshot-ingredient-journey.png`
- Products & Comparison Matrix — `/docs/screenshot-products.png`
- Mobile View (`360px`) — `/docs/screenshot-mobile.png`
