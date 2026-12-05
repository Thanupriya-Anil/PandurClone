"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteContent } from "@/data/content";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const drawerEl = drawerRef.current;
    const focusables = drawerEl
      ? Array.from(
          drawerEl.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
      : [];

    focusables[0]?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setMenuOpen(false);
        toggleButtonRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  function closeDrawer() {
    setMenuOpen(false);
    toggleButtonRef.current?.focus();
  }

  function isLinkActive(href: string) {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 ${
          scrolled
            ? "border-b border-espresso/12 bg-cream/85 backdrop-blur-md shadow-soft"
            : "bg-cream/95 border-b border-transparent"
        }`}
      >
        <Container>
          <div className="flex h-18 items-center justify-between gap-4 sm:h-20">
            <Link
              href="/"
              className="flex items-center gap-2.5 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-caramel font-display text-lg font-bold text-cream shadow-soft"
              >
                GC
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-espresso sm:text-2xl">
                {siteContent.brand.name}
              </span>
            </Link>

            <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
              {siteContent.navLinks.map((link) => {
                const active = isLinkActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel ${
                      active
                        ? "bg-coconut text-caramel"
                        : "text-espresso/80 hover:bg-espresso/5 hover:text-espresso"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden sm:block">
                <Button href={siteContent.header.ctaHref} size="sm">
                  {siteContent.header.ctaLabel}
                </Button>
              </div>

              <button
                ref={toggleButtonRef}
                type="button"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={
                  menuOpen
                    ? siteContent.accessibility.closeMenu
                    : siteContent.accessibility.openMenu
                }
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-espresso/15 bg-cream text-espresso transition-colors hover:bg-coconut focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel lg:hidden"
              >
                {menuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </Container>
      </header>

      {menuOpen ? (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={siteContent.brand.name}
        >
          <div
            className="fixed inset-0 bg-espresso/45 backdrop-blur-xs"
            onClick={closeDrawer}
            aria-hidden="true"
          />
          <div
            ref={drawerRef}
            id="mobile-nav-drawer"
            className="fixed inset-y-0 right-0 flex w-full max-w-xs flex-col justify-between bg-cream p-6 shadow-card"
          >
            <div>
              <div className="flex items-center justify-between border-b border-espresso/12 pb-4">
                <Link
                  href="/"
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-xl font-bold text-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                >
                  {siteContent.brand.name}
                </Link>
                <button
                  type="button"
                  onClick={closeDrawer}
                  aria-label={siteContent.accessibility.closeMenu}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-espresso/15 text-espresso hover:bg-coconut focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-2">
                {siteContent.navLinks.map((link) => {
                  const active = isLinkActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-caramel ${
                        active
                          ? "bg-coconut text-caramel"
                          : "text-espresso hover:bg-espresso/5"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-espresso/12 pt-5">
              <Button
                href={siteContent.header.ctaHref}
                className="w-full"
                size="md"
              >
                {siteContent.header.ctaLabel}
              </Button>
              <p className="mt-3 text-center text-xs text-espresso/65">
                {siteContent.brand.tagline}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
