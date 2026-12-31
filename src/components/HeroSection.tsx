import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, MapPin, Sparkles, ChevronDown, Flame, Star } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const HeroSection: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.4 });
  const smoothY = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.4 });

  const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8]);
  const wrapX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const wrapY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);
  const accentX = useTransform(smoothX, [-0.5, 0.5], [26, -26]);
  const accentY = useTransform(smoothY, [-0.5, 0.5], [20, -20]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = containerRef.current;
    if (!el || e.pointerType !== 'mouse') return;
    const rect = el.getBoundingClientRect();
    rawX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[100svh] w-full overflow-hidden bg-brand-navyDeep pt-24 pb-12 sm:pt-28 lg:pt-32 lg:pb-20 flex items-center"
    >
      {/* Layered royal blue + deep navy 3D ambient stage */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-radial" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-70" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 noise-overlay" />

      {/* Glowing depth orbs — disabled heavy GPU blurs on mobile phones for instant load */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-brand-blue/40 blur-[120px] animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute top-1/4 right-[-80px] h-[480px] w-[480px] rounded-full bg-brand-blueLight/35 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute bottom-10 right-1/4 h-[240px] w-[240px] rounded-full bg-brand-yellow/20 blur-[95px] animate-pulse-glow"
      />

      {/* Orbital rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[2%] top-1/2 hidden -translate-y-1/2 lg:block h-[640px] w-[640px] rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[7%] top-1/2 hidden -translate-y-1/2 lg:block h-[480px] w-[480px] rounded-full border border-brand-yellow/20"
      />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT: Official Logo + Headline + Subtitle + CTAs */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2 rounded-full border border-brand-yellow/40 bg-brand-yellow/10 px-4 py-1.5 text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-brand-yellow backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Faisalabad • Okara • Pattoki
            </motion.div>

            {/* Official Moon Walk Cafe Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="flex justify-center lg:justify-start"
            >
              <div className="inline-flex items-center rounded-3xl border border-white/20 bg-white/10 px-4 py-2.5 sm:px-5 sm:py-3 backdrop-blur-xl shadow-[0_24px_60px_rgba(9,16,41,0.45)]">
                <BrandLogo sizeClass="h-16 sm:h-20 md:h-24" />
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.14 }}
              className="font-display text-[2.25rem] sm:text-5xl md:text-6xl xl:text-[4rem] font-extrabold leading-[1.04] tracking-tight text-white"
            >
              ONE BITE.
              <br />
              ZERO GRAVITY.
              <br />
              <span className="text-gradient-yellow">MOON WALK.</span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg md:text-xl font-medium text-white/85 leading-relaxed"
            >
              Where Flavor Takes You to the Moon
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1"
            >
              <a
                href="#menu"
                className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-brand-yellow px-7 py-3.5 text-sm sm:text-base font-extrabold tracking-wide text-brand-navy shadow-yellow-glow transition-all duration-300 hover:-translate-y-1 hover:bg-brand-yellowSoft"
              >
                <span>EXPLORE OUR MENU</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#branches"
                className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl border border-white/25 bg-white/10 px-7 py-3.5 text-sm sm:text-base font-bold tracking-wide text-white backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-brand-yellow/60 hover:bg-brand-blue/50"
              >
                <MapPin className="h-5 w-5 text-brand-yellow transition-transform duration-300 group-hover:scale-110" />
                <span>FIND & ORDER NOW</span>
              </a>
            </motion.div>

            {/* Highlight Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.42 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2.5 pt-2 text-xs sm:text-sm font-semibold text-white/75"
            >
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-blue/40 border border-white/15 text-brand-yellow">
                  <Flame className="h-3.5 w-3.5" />
                </span>
                Signature Wraps & Beef Smash
              </div>
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-blue/40 border border-white/15 text-brand-yellow">
                  <Star className="h-3.5 w-3.5 fill-brand-yellow" />
                </span>
                Pizza & Broast Exclusive in Pattoki
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Interactive 3D Floating SIGNATURE WRAP Showcase */}
          <div className="lg:col-span-6 relative perspective-1600 flex items-center justify-center">
            <motion.div
              style={{ rotateX: stageRotateX, rotateY: stageRotateY }}
              className="relative w-full max-w-[540px] preserve-3d"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 sm:-inset-6 rounded-[2.5rem] bg-gradient-to-tr from-brand-blue/60 via-transparent to-brand-yellow/35 blur-2xl opacity-75"
              />

              {/* Main 3D Signature Wrap Frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 26 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                style={{ x: wrapX, y: wrapY, translateZ: 30 }}
                className="relative animate-float-slow rounded-[2rem] sm:rounded-[2.2rem] border border-white/20 bg-gradient-to-b from-brand-blue/30 to-brand-navy/80 p-2 sm:p-3 shadow-[0_36px_85px_-15px_rgba(9,16,41,0.85)] backdrop-blur-sm"
              >
                <div className="relative overflow-hidden rounded-[1.55rem] sm:rounded-[1.75rem] aspect-square bg-brand-navyDeep">
                  <img
                    src="/images/hero-wrap.jpg"
                    alt="Moon Walk Cafe Signature Grilled Chicken Wrap"
                    className="h-full w-full object-cover scale-[1.03] transition-transform duration-700 hover:scale-110"
                    loading="eager"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-navyDeep/75 via-transparent to-brand-blue/10"
                  />
                  <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 inline-flex items-center gap-1.5 rounded-full bg-brand-navy/80 border border-brand-yellow/40 px-3 py-1 sm:px-3.5 sm:py-1.5 text-[10px] sm:text-[11px] font-extrabold tracking-widest uppercase text-brand-yellow backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-brand-yellow animate-pulse" />
                    Signature Wrap
                  </div>
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 rounded-2xl bg-brand-navy/80 border border-white/15 px-3.5 py-2 sm:px-4 sm:py-2.5 backdrop-blur-md">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-brand-yellow">
                      Wraps Lineup
                    </p>
                    <p className="text-[11px] sm:text-sm font-bold text-white leading-snug">
                      BBQ • Lebanese • Mexican • Tortilla • Red Dragon
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Beef Smash Burger Card (Desktop/Tablet) */}
              <motion.div
                style={{ x: accentX, y: accentY, translateZ: 70 }}
                initial={{ opacity: 0, x: -24, y: 18 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="hidden sm:flex absolute -left-4 md:-left-8 -bottom-6 w-48 items-center gap-3 rounded-2xl border border-white/20 bg-brand-navy/85 p-2.5 backdrop-blur-xl shadow-card-3d animate-float-reverse"
              >
                <img
                  src="/images/hero-burger.jpg"
                  alt="Beef Smash Burger"
                  className="h-14 w-14 rounded-xl object-cover shrink-0 border border-brand-yellow/30"
                />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-brand-yellow">
                    Fan Favorite
                  </p>
                  <p className="text-xs font-bold text-white leading-snug">
                    Beef Smash & Rocket Burger
                  </p>
                </div>
              </motion.div>

              {/* Floating 3 Branches Badge */}
              <motion.div
                style={{ x: accentX, y: wrapY, translateZ: 65 }}
                initial={{ opacity: 0, x: 24, y: -16 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.8, delay: 0.48 }}
                className="hidden sm:flex absolute -right-3 md:-right-6 top-8 flex-col items-start rounded-2xl border border-brand-yellow/40 bg-brand-yellow px-4 py-3 text-brand-navy shadow-yellow-glow"
              >
                <span className="text-[10px] font-extrabold tracking-[0.2em] uppercase opacity-75">
                  3 Branches
                </span>
                <span className="font-display text-lg font-extrabold leading-none mt-1">
                  ONE VIBE
                </span>
                <span className="text-[11px] font-bold mt-0.5">
                  FSD • OKR • PTK
                </span>
              </motion.div>

              <div
                aria-hidden="true"
                className="pointer-events-none mx-auto mt-5 h-5 w-3/4 rounded-full bg-brand-blue/35 blur-2xl"
              />
            </motion.div>
          </div>
        </div>
      </div>

      <motion.a
        href="#menu"
        aria-label="Scroll to Our Menu"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="hidden sm:flex absolute bottom-5 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-[11px] font-bold tracking-[0.2em] uppercase text-white/60 hover:text-brand-yellow transition-colors"
      >
        <span>Scroll</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </motion.a>
    </section>
  );
};
