import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { CurrentYear } from "@/components/CurrentYear";

export function Footer() {
  const { brand, navLinks, contact, footer } = siteContent;

  return (
    <footer className="border-t border-espresso/15 bg-espresso text-cream">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-golden"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-golden font-display text-lg font-bold text-espresso"
              >
                GC
              </span>
              <span className="font-display text-2xl font-bold tracking-tight text-cream">
                {brand.name}
              </span>
            </Link>
            <p className="mt-3 font-display text-lg text-golden">{brand.tagline}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-cream/80">
              {brand.shortDescription}
            </p>
            <p className="mt-4 inline-flex rounded-full border border-cream/20 px-3.5 py-1 text-xs font-medium text-coconut">
              {footer.locationBadge}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-golden">
              {footer.navigationHeading}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="rounded text-sm text-cream/85 transition-colors hover:text-golden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-golden"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-golden">
              {footer.contactHeading}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-cream/85">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-golden" aria-hidden="true" />
                <a
                  href={contact.phoneHref}
                  className="rounded hover:text-golden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-golden"
                >
                  {contact.phone}
                </a>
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
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-golden" aria-hidden="true" />
                <span>{contact.addressLines.join(", ")}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-golden">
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
                    <span className="font-semibold text-cream">{social.label}:</span>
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
          <p>{brand.location}</p>
        </div>
      </Container>
    </footer>
  );
}
