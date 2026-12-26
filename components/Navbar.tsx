"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { wedding } from "@/data/wedding";

const NAV_LINKS = [
  { href: "#story", label: "Our Story" },
  { href: "#events", label: "Schedule" },
  { href: "#gallery", label: "Gallery" },
  { href: "#details", label: "Details" },
  { href: "#rsvp", label: "RSVP" },
];

/**
 * Responsive sticky navigation bar with a frosted-glass backdrop on scroll
 * and an animated slide-down mobile drawer.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? "bg-ivory/90 backdrop-blur-md border-b border-gold-soft/80 shadow-[0_6px_30px_-20px_rgba(43,36,34,0.2)]"
          : "bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        {/* Brand monogram */}
        <a
          href="#top"
          className="font-serif text-lg sm:text-xl tracking-[0.14em] text-ink transition-colors hover:text-rose-deep"
        >
          {wedding.couple.monogram}
          <span className="ml-2.5 hidden sm:inline text-[11px] font-sans uppercase tracking-[0.26em] text-muted">
            {wedding.brandName}
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isRsvp = link.href === "#rsvp";
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={
                    isRsvp
                      ? "inline-flex items-center rounded-full border border-rose-deep/40 bg-rose-deep px-5 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory transition-all duration-300 hover:bg-ink hover:border-ink"
                      : "text-[11px] font-medium uppercase tracking-[0.2em] text-ink/80 transition-colors hover:text-rose-deep"
                  }
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="inline-flex md:hidden items-center justify-center rounded-full border border-gold-soft bg-ivory/80 p-2.5 text-ink transition-colors hover:border-rose"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Animated mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-gold-soft/70 bg-ivory/95 md:hidden"
          >
            <ul className="flex flex-col items-center gap-1 px-6 py-6">
              {NAV_LINKS.map((link) => (
                <li key={link.href} className="w-full max-w-xs">
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block w-full rounded-full py-3 text-center text-xs font-medium uppercase tracking-[0.24em] transition-colors ${
                      link.href === "#rsvp"
                        ? "mt-2 bg-rose-deep text-ivory hover:bg-ink"
                        : "text-ink/85 hover:bg-cream hover:text-rose-deep"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
