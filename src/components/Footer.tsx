import Image from "next/image";
import Link from "next/link";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { CurrentYear } from "@/components/CurrentYear";

function InstagramGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-[18px] w-[18px]"
      aria-hidden="true"
    >
      <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5H16.5V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.5v3h2.6V21h3.4Z" />
    </svg>
  );
}

export function Footer() {
  const { brand, navLinks, contact, footer } = siteContent;
  const instagramUrl =
    contact.socials.find((s) => s.label === "Instagram")?.href ??
    "https://www.instagram.com/pandurcookies/";
  const facebookUrl =
    contact.socials.find((s) => s.label === "Facebook")?.href ??
    "https://www.facebook.com/pandurcookies/";

  return (
    <footer className="relative overflow-hidden bg-espresso pt-14 pb-12 text-cream sm:pt-18 sm:pb-14">
      {/* Faint bitten-cookie outlines drifting slowly in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {[
          { pos: "left-[6%] top-[10%] h-14 w-14", delay: "0s" },
          { pos: "left-[23%] bottom-[16%] h-11 w-11", delay: "-2.4s" },
          { pos: "right-[14%] top-[20%] h-14 w-14", delay: "-4.1s" },
          { pos: "right-[30%] bottom-[24%] h-11 w-11", delay: "-1.5s" },
        ].map((item, idx) => (
          <div
            key={`f-cookie-${idx}`}
            className={`animate-footer-drift absolute text-cream/10 ${item.pos}`}
            style={{ animationDelay: item.delay }}
          >
            <svg viewBox="0 0 200 200" fill="none" className="h-full w-full" aria-hidden="true">
              <path
                d="M 125.34 22.01 A 82 82 0 1 1 25.68 65.35 Q 54.77 70.29 42.36 48.82 Q 56.69 48.57 59.38 34.49 Q 78.42 50.37 79.79 25.62 Q 91.92 33.25 101.88 22.94 Q 109.12 46.65 125.34 22.01"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="73.5" y="67.5" width="9" height="7.74" rx="2.88" transform="rotate(18 78 72)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
              <rect x="114.5" y="60.5" width="7" height="6.02" rx="2.24" transform="rotate(-24 118 64)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
              <rect x="57" y="104" width="8" height="6.88" rx="2.56" transform="rotate(40 61 108)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
              <rect x="99" y="107" width="10" height="8.6" rx="3.2" transform="rotate(-12 104 112)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
              <rect x="134.75" y="96.75" width="6.5" height="5.59" rx="2.08" transform="rotate(30 138 100)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
              <rect x="82.25" y="137.25" width="7.5" height="6.45" rx="2.4" transform="rotate(-35 86 141)" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
            </svg>
          </div>
        ))}
      </div>

      <Container className="relative z-10 text-center">
        {/* Giant Centered White Pandur Wordmark */}
        <div className="mx-auto flex max-w-[780px] justify-center sm:max-w-[880px]">
          <Link
            href="/"
            aria-label={brand.name}
            className="inline-block w-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
          >
            <Image
              src={brand.wordmarkPath}
              alt={brand.wordmarkAlt}
              width={900}
              height={320}
              className="mx-auto h-auto w-full object-contain brightness-0 invert"
            />
          </Link>
        </div>

        {/* Centered Navigation Row */}
        <nav aria-label="Footer navigation" className="mt-8 sm:mt-10">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-9">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded px-1 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-cream/70 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Full-Width Hairline Divider */}
        <div className="my-10 border-t border-cream/12" />

        {/* Centered Headquarters & Contact Stack */}
        <div className="space-y-1.5 text-[11px] font-medium uppercase tracking-[0.24em] text-cream/70">
          <p>{brand.companyName}</p>
          <p>{brand.location}</p>
        </div>

        <p className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] font-medium uppercase tracking-[0.22em] text-cream/85">
          <a
            href={`mailto:${contact.tradeEmail}`}
            className="rounded px-1 py-0.5 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
          >
            {contact.tradeEmail}
          </a>
          <span aria-hidden="true" className="text-cream/55">
            &middot;
          </span>
          <a
            href={contact.phoneHref}
            className="rounded px-1 py-0.5 transition-colors hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
          >
            {contact.phone}
          </a>
        </p>

        {/* Accessible Social Icon Links (Instagram & Facebook) */}
        <div
          aria-label="Pandur social media"
          className="mt-6 flex items-center justify-center gap-5"
        >
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pandur on Instagram (opens in a new tab)"
            title="Pandur on Instagram"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-cream/70 transition-colors hover:bg-cream/10 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
          >
            <InstagramGlyph />
          </a>
          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pandur on Facebook (opens in a new tab)"
            title="Pandur on Facebook"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-cream/70 transition-colors hover:bg-cream/10 hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream"
          >
            <FacebookGlyph />
          </a>
        </div>

        {/* Bottom Copyright & Credit */}
        <div className="mt-6 space-y-2.5 text-xs text-cream/55">
          <p>
            &copy; <CurrentYear /> {footer.copyrightPrefix}
          </p>
          <p className="text-[11px] text-cream/40">{footer.credit}</p>
        </div>
      </Container>
    </footer>
  );
}
