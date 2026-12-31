import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { SHOWCASE_3D_ITEMS } from '../config/siteConfig';

/**
 * Single-item 3D Zero-Gravity Turntable Showcase.
 * Displays ONE signature food visual at a time with slow continuous circular
 * 3D floating orbit motion, glowing rotating pedestal rings underneath, exact
 * menu price below, and manual arrow + swipe navigation.
 */
export const SignatureShowcase3D: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const touchStartXRef = useRef<number | null>(null);

  const items = SHOWCASE_3D_ITEMS;
  const total = items.length;
  const current = items[index];

  const goNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % total);
  };

  const goPrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + total) % total);
  };

  const goTo = (nextIdx: number) => {
    if (nextIdx === index) return;
    setDirection(nextIdx > index ? 1 : -1);
    setIndex(nextIdx);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) > 45) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') goNext();
    if (e.key === 'ArrowLeft') goPrev();
  };

  return (
    <section
      id="spotlight"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-label="3D Signature Spotlight"
      className="relative overflow-hidden bg-brand-navyDeep py-16 sm:py-24 text-white focus:outline-none"
    >
      {/* Clean Royal Blue radial stage spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle 520px at 50% 48%, rgba(36, 89, 197, 0.5) 0%, rgba(16, 27, 66, 0.85) 52%, #091029 100%)',
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-50" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-yellow/40 bg-brand-yellow/10 px-4 py-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-brand-yellow">
          <Sparkles className="h-3.5 w-3.5" />
          Zero Gravity 3D Spotlight
        </div>

        <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
          SIGNATURE <span className="text-gradient-yellow">FAVORITES</span>
        </h2>

        {/* Single-Item 3D Stage with Left/Right Arrows */}
        <div className="relative mt-10 sm:mt-14 flex items-center justify-center">
          {/* Desktop Left Arrow */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous signature item"
            className="hidden sm:inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-brand-navy/85 text-white shadow-card-3d transition-all duration-300 hover:scale-105 hover:border-brand-yellow hover:bg-brand-yellow hover:text-brand-navy"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>

          {/* Center 3D Turntable */}
          <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] md:max-w-[430px] px-2 sm:px-6">
            {/* Soft back glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:block absolute inset-4 rounded-full bg-brand-blueLight/35 blur-3xl"
            />

            {/* Single Rotating 3D Food Visual */}
            <div className="relative perspective-1200">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current.id}
                  custom={direction}
                  initial={{
                    opacity: 0,
                    x: direction * 65,
                    rotateY: direction * 22,
                    scale: 0.9,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    rotateY: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    x: direction * -65,
                    rotateY: direction * -22,
                    scale: 0.9,
                  }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10"
                >
                  <div className="animate-orbit-3d mx-auto">
                    <div className="relative overflow-hidden rounded-full aspect-square border-2 border-brand-yellow/45 bg-brand-navy p-2 shadow-[0_32px_70px_-15px_rgba(9,16,41,0.9)]">
                      <img
                        src={current.imageUrl}
                        alt={current.name}
                        decoding="async"
                        className="h-full w-full rounded-full object-cover select-none"
                        draggable={false}
                      />
                      {/* Glossy subtle studio specular sheen */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-2 rounded-full bg-gradient-to-tr from-brand-navyDeep/30 via-transparent to-white/15"
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Rotating 3D Orbital Pedestal Rings underneath */}
              <div
                aria-hidden="true"
                className="pointer-events-none relative mx-auto -mt-10 sm:-mt-12 h-20 w-[86%] flex items-center justify-center"
              >
                <div className="animate-pedestal-spin absolute h-44 w-44 sm:h-56 sm:w-56 rounded-full border-2 border-dashed border-brand-yellow/70" />
                <div className="animate-pedestal-spin-reverse absolute h-52 w-52 sm:h-64 sm:w-64 rounded-full border border-brand-blueLight/60" />
                <div className="h-5 w-3/4 rounded-full bg-brand-blue/45 blur-xl" />
              </div>
            </div>
          </div>

          {/* Desktop Right Arrow */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Next signature item"
            className="hidden sm:inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-brand-navy/85 text-white shadow-card-3d transition-all duration-300 hover:scale-105 hover:border-brand-yellow hover:bg-brand-yellow hover:text-brand-navy"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </div>

        {/* Item Info & Real Price Below */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`info-${current.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28 }}
            className="mt-4 sm:mt-6 space-y-3"
          >
            <div className="flex items-center justify-center gap-2">
              <span className="rounded-full bg-brand-blue/35 border border-white/15 px-3 py-1 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand-yellow">
                {current.category}
              </span>
              <span className="text-xs font-bold text-white/55">
                {index + 1} / {total}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              {current.name}
            </h3>

            {/* Prominent Menu Price Badge */}
            <div className="inline-flex items-center justify-center rounded-2xl bg-brand-yellow px-6 py-2.5 text-xl sm:text-2xl font-display font-extrabold text-brand-navy shadow-yellow-glow">
              {current.price}
            </div>

            {current.priceNote && (
              <p className="text-xs sm:text-sm font-medium text-white/70">
                {current.priceNote}
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Mobile Arrow Row + Dots Indicator */}
        <div className="mt-7 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous item"
            className="sm:hidden inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-brand-navy text-white active:scale-95 hover:bg-brand-yellow hover:text-brand-navy transition"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div className="flex items-center gap-2" role="tablist" aria-label="Choose spotlight item">
            {items.map((item, idx) => {
              const active = idx === index;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-label={`View ${item.name}`}
                  onClick={() => goTo(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    active ? 'w-8 bg-brand-yellow' : 'w-2.5 bg-white/30 hover:bg-white/60'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next item"
            className="sm:hidden inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-brand-navy text-white active:scale-95 hover:bg-brand-yellow hover:text-brand-navy transition"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        <div className="mt-6">
          <a
            href="#branches"
            className="group inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition hover:border-brand-yellow hover:bg-brand-blue"
          >
            <span>Order {current.name}</span>
            <ArrowRight className="h-4 w-4 text-brand-yellow transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};
