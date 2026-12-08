import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PageRoute } from '../data/teoarisData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { label: string; route: PageRoute }[] = [
  { label: 'Home', route: '/' },
  { label: 'About Us', route: '/about-us' },
  { label: 'Case Studies', route: '/case-studies' },
  { label: 'Capabilities', route: '/services' },
  { label: 'Contact', route: '/contact-us' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const isLight = scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isLight
          ? 'bg-[#F6F2EA]/95 backdrop-blur-md border-b border-[#DDD5C5] py-3.5 shadow-[0_2px_18px_rgba(20,18,15,0.06)]'
          : 'bg-[#0E0D0B] border-b border-[#D4B475]/20 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between gap-8">
        {/* Zone 1: Luxury Serif Brand Wordmark + LIVE DEMO SITE Badge */}
        <button
          type="button"
          onClick={() => handleLinkClick('/')}
          className="group flex flex-col items-start text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4B475]"
        >
          <span
            className={`text-xl md:text-2xl font-medium tracking-[0.18em] uppercase font-display transition-colors whitespace-nowrap leading-none ${
              isLight
                ? 'text-[#14120F] group-hover:text-[#A67C2E]'
                : 'text-[#F6F2EA] group-hover:text-[#D4B475]'
            }`}
          >
            Teoaris
          </span>
          <span
            className={`mt-1 inline-flex items-center gap-1.5 px-1.5 py-0.5 border text-[9px] font-mono uppercase tracking-[0.16em] whitespace-nowrap leading-none transition-colors ${
              isLight
                ? 'bg-[#EFE9DC] border-[#C9BFA9] text-[#5E584F]'
                : 'bg-[#1C1A16] border-[#D4B475]/35 text-[#F6F2EA]'
            }`}
          >
            <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4B475] opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#A67C2E]" />
            </span>
            <span>LIVE DEMO SITE</span>
          </span>
        </button>

        {/* Zone 2: 5 Clean Uppercase Tracked Nav Links with Sliding Gold Underline */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden lg:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] font-medium transition-colors ${
            isLight ? 'text-[#5E584F]' : 'text-[#C8C0B0]'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? isLight
                      ? 'text-[#14120F] font-semibold'
                      : 'text-[#F6F2EA] font-semibold'
                    : isLight
                      ? 'hover:text-[#14120F]'
                      : 'hover:text-[#F6F2EA]'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <motion.div
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className={`absolute bottom-0 left-0 right-0 h-[1.5px] ${
                      isLight ? 'bg-[#A67C2E]' : 'bg-[#D4B475]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Luxury Atelier Action + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('/contact-us')}
            className={`hidden sm:inline-flex items-center gap-1.5 px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              isLight
                ? 'text-[#F6F2EA] bg-[#0E0D0B] hover:bg-[#A67C2E]'
                : 'text-[#0E0D0B] bg-[#D4B475] hover:bg-[#F6F2EA]'
            }`}
          >
            <span>Start a Mandate</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 border transition-colors cursor-pointer ${
              isLight
                ? 'text-[#14120F] border-[#C9BFA9] hover:border-[#0E0D0B]'
                : 'text-[#F6F2EA] border-[#D4B475]/40 hover:border-[#D4B475]'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Width Luxury Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#F6F2EA]/98 backdrop-blur-xl border-b border-[#DDD5C5] px-6 py-8 shadow-lg"
          >
            <nav className="flex flex-col gap-4">
              {NAV_ITEMS.map((item) => {
                const active = currentRoute === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleLinkClick(item.route)}
                    className={`text-left py-2.5 text-xs uppercase tracking-[0.2em] border-b border-[#DDD5C5] cursor-pointer transition-colors ${
                      active
                        ? 'text-[#A67C2E] font-semibold'
                        : 'text-[#5E584F] hover:text-[#14120F]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleLinkClick('/contact-us')}
                className="mt-3 teoaris-btn-primary w-full justify-center cursor-pointer"
              >
                <span>Start a Mandate</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
