import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { CurrentYear } from "@/components/CurrentYear";

export function Footer() {
  const { brand, navLinks, contact, footer } = siteContent;

  return (
    <footer className="relative overflow-hidden bg-espresso pt-20 pb-10 text-cream">
      {/* Faint bitten-cookie outlines drifting slowly in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {[
          { pos: "left-[6%] top-[18%] h-16 w-16", delay: "0s" },
          { pos: "left-[24%] bottom-[16%] h-12 w-12", delay: "-2.4s" },
          { pos: "right-[22%] top-[20%] h-24 w-24", delay: "-4.1s" },
          { pos: "right-[8%] bottom-[16%] h-16 w-16", delay: "-1.5s" },
        ].map((item, idx) => (
          <div
            key={`f-cookie-${idx}`}
            className={`animate-footer-drift absolute text-cream/15 ${item.pos}`}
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

      <Container className="relative z-10">
        {/* Giant Pandur Wordmark */}
        <div className="border-b border-cream/15 pb-12">
          <Link
            href="/"
            aria-label={brand.name}
            className="inline-block w-full max-w-2xl rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-golden"
          >
            <Image
              src={brand.wordmarkPath}
              alt={brand.wordmarkAlt}
              width={900}
              height={240}
              className="h-auto w-full object-contain brightness-0 invert"
            />
          </Link>
        </div>

        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-display text-xl font-bold text-golden">{brand.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/80">
              {brand.shortDescription}
            </p>
            <p className="mt-4 inline-flex rounded-full border border-cream/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-coconut">
              {footer.locationBadge}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-golden">
              {footer.navigationHeading}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded text-xs font-bold uppercase tracking-[0.16em] text-cream/85 transition-colors hover:text-golden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-golden"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-golden">
              {footer.contactHeading}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-cream/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-golden" aria-hidden="true" />
                <span>{contact.addressLines.join(" · ")}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-golden" aria-hidden="true" />
                <a
                  href={`mailto:${contact.tradeEmail}`}
                  className="rounded break-all hover:text-golden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-golden"
                >
                  {contact.tradeEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-golden" aria-hidden="true" />
                <a
                  href={contact.phoneHref}
                  className="rounded hover:text-golden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-golden"
                >
                  {contact.phone}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-golden">
              {footer.socialHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {contact.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded text-cream/85 transition-colors hover:text-golden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-golden"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-cream">
                      {social.label}:
                    </span>
                    <span>{social.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-cream/15 pt-6 text-xs text-cream/70 sm:flex-row sm:items-center">
          <p>
            &copy; <CurrentYear /> {footer.copyrightPrefix}
          </p>
          <p>{brand.companyName}</p>
        </div>
      </Container>
    </footer>
  );
}
