import React, { useEffect, useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { label: '2026 Story', href: '#memories' },
  { label: 'Gratitude', href: '#gratitude' },
  { label: 'Reflect', href: '#reflection' },
  { label: 'Countdown', href: '#countdown' },
  { label: 'Wishes', href: '#wishes' },
  { label: '2027 Promise', href: '#promise' },
  { label: 'Greetings', href: '#greetings' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-500 ${
        scrolled
          ? 'bg-[#05070D]/85 backdrop-blur-xl border-b border-[#D6AD60]/20 py-3 shadow-[0_10px_40px_rgba(0,0,0,0.6)]'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, '#hero')}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D6AD60]/40 bg-[#101A32]/70 text-[#D6AD60] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#F5E5BE]">
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm tracking-[0.22em] text-[#F5E5BE]">
              THE NEXT CHAPTER
            </span>
            <span className="text-[10px] tracking-[0.32em] text-[#A7C7E7]/80">
              WELCOME 2027
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-6" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="whitespace-nowrap text-xs font-medium uppercase tracking-[0.16em] text-[#F5E5BE]/80 transition-colors hover:text-[#D6AD60]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#celebration"
            onClick={(e) => handleLinkClick(e, '#celebration')}
            className="hidden sm:inline-flex whitespace-nowrap items-center gap-1.5 rounded-full border border-[#D6AD60]/50 bg-[#D6AD60]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5E5BE] transition-all hover:bg-[#D6AD60] hover:text-[#05070D]"
          >
            2027 Finale
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex xl:hidden h-10 w-10 items-center justify-center rounded-full border border-[#D6AD60]/30 bg-[#101A32]/70 text-[#F5E5BE]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden overflow-hidden border-t border-[#D6AD60]/20 bg-[#05070D]/95 backdrop-blur-xl"
            aria-label="Mobile Navigation"
          >
            <div className="flex flex-col space-y-1 px-6 py-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium tracking-[0.14em] text-[#F5E5BE]/90 hover:bg-[#101A32]/60 hover:text-[#D6AD60]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#celebration"
                onClick={(e) => handleLinkClick(e, '#celebration')}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#D6AD60] to-[#F5E5BE] px-4 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#05070D]"
              >
                Enter 2027 Finale
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
