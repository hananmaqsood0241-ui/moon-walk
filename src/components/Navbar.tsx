import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Our Menu' },
  { id: 'branches', label: 'Branches & Order' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-2' : 'py-3 sm:py-4'
        }`}
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary navigation"
            className={`flex items-center justify-between gap-3 rounded-2xl px-3.5 sm:px-5 py-2 transition-all duration-500 ${
              scrolled
                ? 'bg-brand-navy/90 backdrop-blur-xl border border-white/15 shadow-[0_18px_45px_rgba(9,16,41,0.55)]'
                : 'bg-brand-navy/45 backdrop-blur-md border border-white/10'
            }`}
          >
            {/* Brand Logo */}
            <a
              href="#home"
              className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow rounded-xl"
              aria-label="Moon Walk Cafe home"
            >
              <BrandLogo sizeClass={scrolled ? 'h-9 sm:h-10' : 'h-10 sm:h-11'} />
            </a>

            {/* Desktop Links */}
            <ul className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={`relative px-3.5 py-2 text-sm font-semibold tracking-wide transition-colors rounded-xl ${
                        isActive ? 'text-brand-yellow' : 'text-white/80 hover:text-white'
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-yellow"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0">
              <a
                href="#branches"
                className="group inline-flex items-center gap-2 rounded-xl bg-brand-yellow px-4 py-2.5 text-sm font-extrabold text-brand-navy shadow-yellow-glow transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-yellowSoft"
              >
                <MessageCircle className="h-4 w-4 transition-transform group-hover:scale-110" />
                Order Now
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition-colors hover:bg-brand-yellow hover:text-brand-navy hover:border-brand-yellow"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 lg:hidden bg-brand-navyDeep/97 backdrop-blur-2xl pt-24 px-5 pb-8 flex flex-col justify-between overflow-y-auto"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    <a
                      href={`#${link.id}`}
                      onClick={handleLinkClick}
                      className={`flex items-center justify-between rounded-2xl px-5 py-4 text-lg font-heading font-bold tracking-tight transition-all ${
                        isActive
                          ? 'bg-brand-blue text-brand-yellow border border-brand-yellow/40'
                          : 'text-white/90 hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-5 w-5 opacity-70" />
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="space-y-3 pt-6">
              <a
                href="#branches"
                onClick={handleLinkClick}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-yellow px-6 py-4 text-base font-extrabold text-brand-navy shadow-yellow-glow"
              >
                <MessageCircle className="h-5 w-5" />
                ORDER ON WHATSAPP
              </a>
              <p className="text-center text-xs font-medium tracking-widest uppercase text-white/55">
                Faisalabad • Okara • Pattoki
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
