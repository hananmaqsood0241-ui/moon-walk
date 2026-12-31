import React from 'react';
import { MapPin, Phone, MessageCircle, ArrowUp, ExternalLink } from 'lucide-react';
import { BRAND, BRANCHES, buildWhatsAppUrl } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';

const FOOTER_NAV = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Our Menu' },
  { href: '#branches', label: 'Branches & Order' },
  { href: '#gallery', label: 'Gallery' },
];

export const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/10 bg-brand-navy text-white"
    >
      <div className="h-1.5 w-full bg-gradient-to-r from-brand-blue via-brand-yellow to-brand-blue" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo sizeClass="h-14 sm:h-16" />
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              <strong className="text-white">{BRAND.tagline}</strong>
              <br />
              {BRAND.subtitle}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-3.5">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-yellow">
              Navigation
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_NAV.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-white/75 transition hover:text-brand-yellow"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Three Branch Contacts Column */}
          <div className="lg:col-span-6 space-y-3.5">
            <h3 className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand-yellow">
              Our Branches & Order Lines
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {BRANCHES.map((branch) => {
                const waUrl = buildWhatsAppUrl(branch);
                return (
                  <div
                    key={branch.id}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-4 space-y-3"
                  >
                    <div>
                      <p className="font-heading text-base font-bold text-white flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 text-brand-yellow shrink-0" />
                        {branch.city}
                      </p>
                      {branch.address && (
                        <p className="mt-1 text-xs text-white/65 leading-relaxed">
                          {branch.address}
                        </p>
                      )}
                      {branch.phoneDisplay && (
                        <a
                          href={`tel:${branch.phoneDisplay.replace(/\s+/g, '')}`}
                          className="mt-2 flex items-center gap-1.5 text-xs font-bold text-white hover:text-brand-yellow transition"
                        >
                          <Phone className="h-3.5 w-3.5 text-brand-yellow shrink-0" />
                          <span>{branch.phoneDisplay}</span>
                        </a>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {waUrl && (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl bg-brand-yellow px-3 py-1.5 text-[11px] font-extrabold text-brand-navy transition hover:bg-brand-yellowSoft"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      )}
                      {branch.googleMapsUrl && (
                        <a
                          href={branch.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${branch.city} Google Maps`}
                          className="inline-flex min-h-[38px] w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-brand-yellow transition hover:bg-brand-blue hover:text-white"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/60 text-center sm:text-left">
            © {BRAND.copyrightYear} {BRAND.name}. All rights reserved. • Faisalabad, Okara & Pattoki, Pakistan.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-white transition hover:border-brand-yellow hover:bg-brand-yellow hover:text-brand-navy"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
