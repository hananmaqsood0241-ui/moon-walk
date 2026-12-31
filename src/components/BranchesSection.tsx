import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  ExternalLink,
  Sparkles,
  Crown,
  ArrowUpRight,
} from 'lucide-react';
import { BRANCHES, buildWhatsAppUrl } from '../config/siteConfig';
import type { BranchInfo } from '../types';

/**
 * Compact combined section:
 *  - Three branch cards WITHOUT image placeholders (clean, fast, mobile-first)
 *  - Direct Phone, WhatsApp Order & Google Maps buttons for each branch
 *  - Slim inline Quick WhatsApp Order composer right below the cards
 */
export const BranchesSection: React.FC = () => {
  const [selectedBranchId, setSelectedBranchId] = useState<BranchInfo['id']>('faisalabad');
  const [orderNote, setOrderNote] = useState('');

  const selectedBranch =
    BRANCHES.find((b) => b.id === selectedBranchId) ?? BRANCHES[0];

  const composerUrl = buildWhatsAppUrl(
    selectedBranch,
    orderNote.trim()
      ? `Assalam-o-Alaikum! I'd like to order from ${selectedBranch.branchName}:\n${orderNote.trim()}`
      : undefined
  );

  return (
    <section
      id="branches"
      className="relative overflow-hidden bg-brand-navyDeep py-16 sm:py-22 text-white"
    >
      {/* Background royal blue + subtle yellow ambiance */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-royal-mesh opacity-90" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-55" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-yellow/40 bg-brand-yellow/10 px-4 py-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.18em] text-brand-yellow backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5" />
            Locations & WhatsApp Ordering
          </div>
          <h2 className="mt-3.5 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            FIND & <span className="text-gradient-yellow">ORDER NOW</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-white/75">
            Tap your nearest branch to call, open Google Maps, or order directly on WhatsApp.
          </p>
        </div>

        {/* 3 Compact Branch Cards (No Image Placeholders!) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {BRANCHES.map((branch) => {
            const waUrl = buildWhatsAppUrl(branch);
            const isSelected = branch.id === selectedBranchId;

            return (
              <article
                key={branch.id}
                className={`relative flex flex-col justify-between rounded-3xl border p-5 sm:p-6 transition-all duration-300 ${
                  branch.hasPizzaAndBroast
                    ? 'border-brand-yellow/55 bg-gradient-to-b from-brand-blue/35 to-brand-navy/95 shadow-[0_20px_55px_-18px_rgba(255,217,40,0.3)]'
                    : isSelected
                    ? 'border-brand-yellow/50 bg-brand-navy/95 shadow-card-3d'
                    : 'border-white/15 bg-brand-navy/90 hover:border-white/30'
                }`}
              >
                <div>
                  {/* Top Row: City + Optional Exclusive Pill */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-yellow text-brand-navy shadow-md">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-2xl font-extrabold text-white">
                        {branch.city}
                      </h3>
                    </div>

                    {branch.hasPizzaAndBroast && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-yellow px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-navy">
                        <Crown className="h-3 w-3" />
                        Pizza & Broast
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-xs font-semibold text-brand-yellow/90">
                    {branch.tagline}
                  </p>

                  {/* Compact Info Rows */}
                  <div className="mt-4 space-y-2.5 text-sm">
                    {branch.address && (
                      <div className="flex items-center gap-2.5 text-white/85">
                        <MapPin className="h-4 w-4 shrink-0 text-brand-yellow" />
                        <span className="truncate">{branch.address}</span>
                      </div>
                    )}
                    {branch.phoneDisplay && (
                      <a
                        href={`tel:${branch.phoneDisplay.replace(/\s+/g, '')}`}
                        className="flex items-center gap-2.5 font-bold text-white hover:text-brand-yellow transition"
                      >
                        <Phone className="h-4 w-4 shrink-0 text-brand-yellow" />
                        <span>{branch.phoneDisplay}</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-5 grid grid-cols-2 gap-2.5 pt-4 border-t border-white/10">
                  {waUrl && (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-brand-yellow px-3 py-2.5 text-xs font-extrabold uppercase tracking-wide text-brand-navy shadow-yellow-glow transition hover:-translate-y-0.5 hover:bg-brand-yellowSoft"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      WhatsApp
                    </a>
                  )}
                  {branch.googleMapsUrl && (
                    <a
                      href={branch.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-brand-blue/40 px-3 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition hover:-translate-y-0.5 hover:bg-brand-blue hover:border-brand-yellow/60"
                    >
                      <ExternalLink className="h-4 w-4 shrink-0 text-brand-yellow" />
                      Maps
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Slim Inline Quick WhatsApp Order Bar */}
        <div
          id="order"
          className="mt-6 sm:mt-8 rounded-3xl border border-white/15 bg-brand-blue/30 p-4 sm:p-6 backdrop-blur-xl shadow-card-3d"
        >
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            {/* Branch Selector Pills */}
            <div className="flex items-center gap-2 shrink-0 overflow-x-auto no-scrollbar">
              {BRANCHES.map((branch) => {
                const active = branch.id === selectedBranchId;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    onClick={() => setSelectedBranchId(branch.id)}
                    className={`min-h-[42px] shrink-0 rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition-all ${
                      active
                        ? 'bg-brand-yellow text-brand-navy shadow-yellow-glow'
                        : 'bg-brand-navy/60 text-white/85 border border-white/15 hover:border-brand-yellow/50'
                    }`}
                  >
                    {branch.city}
                  </button>
                );
              })}
            </div>

            {/* Compact Order Note Input */}
            <input
              type="text"
              value={orderNote}
              onChange={(e) => setOrderNote(e.target.value)}
              placeholder={
                selectedBranch.hasPizzaAndBroast
                  ? `Quick note for ${selectedBranch.city} (e.g. Zero Gravity Pizza, Broast, Wrap)...`
                  : `Quick note for ${selectedBranch.city} (e.g. BBQ Wrap, Beef Smash, Fries)...`
              }
              aria-label="Optional WhatsApp order message"
              className="flex-1 min-h-[46px] w-full rounded-xl border border-white/20 bg-brand-navy/70 px-4 py-2.5 text-sm text-white placeholder-white/50 focus:border-brand-yellow focus:outline-none"
            />

            {/* Send Button */}
            {composerUrl && (
              <a
                href={composerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-yellow px-6 py-2.5 text-xs sm:text-sm font-extrabold text-brand-navy shadow-yellow-glow transition hover:bg-brand-yellowSoft"
              >
                <MessageCircle className="h-4 w-4" />
                Order {selectedBranch.city}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
