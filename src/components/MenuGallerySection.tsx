import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, Sparkles, MapPin, Flame, CheckCircle2, Crown } from 'lucide-react';
import type { BranchMenuScope, MenuCardItem } from '../types';
import { BRANCH_HIGHLIGHTS, DEFAULT_MENU_CARDS } from '../config/siteConfig';
import { TiltCard } from './TiltCard';
import { MenuLightbox, type LightboxItem } from './MenuLightbox';

const SCOPE_TABS: { id: BranchMenuScope; label: string; badge?: string }[] = [
  { id: 'all-branches', label: 'All Menus' },
  { id: 'faisalabad-okara', label: 'Faisalabad & Okara' },
  { id: 'pattoki', label: 'Pattoki Branch', badge: 'Pizza & Broast' },
];

export const MenuGallerySection: React.FC = () => {
  const [scope, setScope] = useState<BranchMenuScope>('all-branches');
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const sortedCards = useMemo(
    () => [...DEFAULT_MENU_CARDS].sort((a, b) => a.order - b.order),
    []
  );

  // Faisalabad & Okara — strictly NO Pizza and NO Broast
  const faisalabadOkaraCards = useMemo(
    () => sortedCards.filter((c) => c.branches.includes('faisalabad-okara')),
    [sortedCards]
  );

  // Pattoki — exclusive Pizza & Broast menu + full Moon Walk menu
  const pattokiCards = useMemo(
    () => sortedCards.filter((c) => c.branches.includes('pattoki')),
    [sortedCards]
  );

  const openSectionLightbox = (sectionCards: MenuCardItem[], cardId: string) => {
    const items: LightboxItem[] = sectionCards
      .filter((c): c is MenuCardItem & { imageUrl: string } => Boolean(c.imageUrl))
      .map((c) => ({
        id: c.id,
        title: c.title,
        subtitle: c.subtitle,
        badge: c.badge,
        imageUrl: c.imageUrl,
      }));
    const idx = items.findIndex((item) => item.id === cardId);
    if (idx !== -1) {
      setLightboxItems(items);
      setLightboxIndex(idx);
    }
  };

  const renderMenuCard = (
    card: MenuCardItem,
    sectionCards: MenuCardItem[],
    _idx: number,
    highlightExclusive = false
  ) => (
    <div
      key={`${highlightExclusive ? 'ptk' : 'fo'}-${card.id}`}
      className="flex"
    >
      <TiltCard maxTilt={4} className="w-full rounded-3xl">
        <article
          onClick={() => openSectionLightbox(sectionCards, card.id)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openSectionLightbox(sectionCards, card.id);
            }
          }}
          className={`group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-3xl bg-white transition-all duration-500 ${
            highlightExclusive
              ? 'border-2 border-brand-yellow shadow-[0_24px_65px_-16px_rgba(255,217,40,0.42)] hover:shadow-[0_32px_75px_-14px_rgba(36,89,197,0.38)]'
              : 'border border-brand-navy/10 shadow-[0_18px_45px_-18px_rgba(16,27,66,0.22)] hover:shadow-[0_28px_65px_-16px_rgba(36,89,197,0.34)]'
          }`}
        >
          {/* Full Menu Card Image — original aspect ratio preserved, never cropped */}
          <div className="relative overflow-hidden bg-brand-blue/5 p-2.5 sm:p-3">
            {card.imageUrl && (
              <img
                src={card.imageUrl}
                alt={`${card.title} — Moon Walk Cafe official menu`}
                className="w-full h-auto object-contain rounded-2xl transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                loading="lazy"
                decoding="async"
              />
            )}

            {card.badge && (
              <span
                className={`absolute top-4 left-4 sm:top-5 sm:left-5 inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider shadow-lg ${
                  highlightExclusive
                    ? 'bg-brand-yellow text-brand-navy'
                    : 'bg-brand-navy text-white'
                }`}
              >
                {highlightExclusive && <Crown className="h-3 w-3" />}
                {card.badge}
              </span>
            )}

            <div className="pointer-events-none absolute inset-3 flex items-end justify-end rounded-2xl bg-gradient-to-t from-brand-navy/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 p-3 sm:p-4">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-yellow px-3.5 py-2 text-xs font-extrabold text-brand-navy shadow-lg">
                <ZoomIn className="h-3.5 w-3.5" />
                Tap to Zoom
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between gap-3 px-4 sm:px-5 py-4 border-t border-brand-navy/5">
            <div>
              <h4 className="font-heading text-base sm:text-lg font-bold text-brand-navy leading-snug">
                {card.title}
              </h4>
              {card.sectionsIncluded.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {card.sectionsIncluded.map((sec) => (
                    <span
                      key={sec}
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                        highlightExclusive
                          ? 'bg-brand-yellowSoft/70 text-brand-navy'
                          : 'bg-brand-blue/10 text-brand-blue'
                      }`}
                    >
                      {sec}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-brand-navy/5">
              <span className="text-[11px] font-bold text-brand-navy/60">
                Tap to zoom & read prices clearly
              </span>
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-offwhite text-brand-blue transition-colors group-hover:bg-brand-yellow group-hover:text-brand-navy">
                <ZoomIn className="h-4 w-4" />
              </span>
            </div>
          </div>
        </article>
      </TiltCard>
    </div>
  );

  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-brand-white py-16 sm:py-24 text-brand-navy"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-dark opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute -top-24 right-0 h-80 w-80 rounded-full bg-brand-blue/10 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-brand-yellow/25 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Customer-Facing Header */}
        <div className="max-w-2xl mb-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-brand-blue/10 border border-brand-blue/20 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.18em] text-brand-blue">
            <Sparkles className="h-3.5 w-3.5" />
            Official Digital Menu
          </div>

          <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-navy">
            OUR <span className="text-brand-blue">MENU</span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-brand-navy/70 leading-relaxed">
            <strong>Pizza & Broast</strong> are available exclusively at our <strong>Pattoki</strong> branch. Tap any menu card to zoom in and view every item clearly.
          </p>
        </div>

        {/* Branch Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter menu by branch"
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-10 no-scrollbar"
        >
          {SCOPE_TABS.map((tab) => {
            const active = scope === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setScope(tab.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-extrabold transition-all duration-300 ${
                  active
                    ? 'bg-brand-blue text-white shadow-brand-glow'
                    : 'bg-brand-offwhite text-brand-navy/75 border border-brand-navy/10 hover:border-brand-blue/40 hover:text-brand-blue'
                }`}
              >
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                      active ? 'bg-brand-yellow text-brand-navy' : 'bg-brand-yellow/80 text-brand-navy'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={scope}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24 }}
            className="space-y-14 sm:space-y-18"
          >
            {/* SECTION 1: FAISALABAD & OKARA (NO PIZZA / NO BROAST) */}
            {(scope === 'all-branches' || scope === 'faisalabad-okara') && (
              <div className="space-y-6 sm:space-y-8">
                <div className="rounded-3xl border border-brand-blue/15 bg-brand-offwhite p-5 sm:p-7">
                  <div className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-white">
                    <MapPin className="h-3.5 w-3.5 text-brand-yellow" />
                    Faisalabad • Okara
                  </div>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold text-brand-navy">
                    Faisalabad & Okara Menu
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-brand-navy/70">
                    Burgers, Fries, Steaks, Shawarma, Wraps, Rolls, Sandwiches, Fried Chicken, Platters, Drinks & Value Deals.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 items-start">
                  {faisalabadOkaraCards.map((card, idx) =>
                    renderMenuCard(card, faisalabadOkaraCards, idx, false)
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
                  {BRANCH_HIGHLIGHTS.faisalabadOkara.map((line) => (
                    <div
                      key={line}
                      className="flex items-start gap-2.5 rounded-2xl border border-brand-navy/10 bg-white px-4 py-3 text-xs font-semibold text-brand-navy/80 shadow-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-blue mt-0.5" />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* SECTION 2: PATTOKI (EXCLUSIVE PIZZA & BROAST + FULL MENU) */}
            {(scope === 'all-branches' || scope === 'pattoki') && (
              <div className="space-y-6 sm:space-y-8">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-navy via-brand-blue to-brand-navy p-5 sm:p-8 text-white shadow-card-3d">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-brand-yellow/25 blur-3xl"
                  />
                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 rounded-full bg-brand-yellow px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand-navy">
                      <Flame className="h-3.5 w-3.5" />
                      Pattoki Exclusive • Pizza & Broast
                    </div>
                    <h3 className="mt-3 font-display text-2xl sm:text-4xl font-extrabold text-white">
                      Pattoki Menu — <span className="text-brand-yellow">Pizza & Broast Special</span>
                    </h3>
                    <p className="mt-1.5 max-w-2xl text-xs sm:text-sm text-white/80">
                      Classic, Traditional & Signature Pizzas, Pasta, Rolls, Crispy & Injected Broast, Deals 1–5 — plus the complete Moon Walk Cafe menu.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 items-start">
                  {pattokiCards.map((card, idx) =>
                    renderMenuCard(
                      card,
                      pattokiCards,
                      idx,
                      card.id === 'menu-pattoki-pizza-broast'
                    )
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
                  {BRANCH_HIGHLIGHTS.pattokiExtra.map((line) => (
                    <div
                      key={line}
                      className="flex items-start gap-2.5 rounded-2xl border border-brand-yellow/50 bg-brand-yellowSoft/25 px-4 py-3 text-xs font-semibold text-brand-navy"
                    >
                      <Crown className="h-4 w-4 shrink-0 text-brand-blue mt-0.5" />
                      <span>{line}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Fullscreen Zoomable Lightbox */}
      <MenuLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </section>
  );
};
