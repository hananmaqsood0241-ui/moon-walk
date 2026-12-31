import React from 'react';
import { Sparkles } from 'lucide-react';

const ITEMS = [
  'ONE BITE. ZERO GRAVITY.',
  'MOON WALK CAFE',
  'WHERE FLAVOR TAKES YOU TO THE MOON',
  'SIGNATURE WRAPS',
  'BEEF SMASH BURGERS',
  'GALAXY CRUNCH FRIES',
  'ZERO GRAVITY STEAK',
  'PATTOKI EXCLUSIVE: PIZZA & BROAST',
  'FAISALABAD • OKARA • PATTOKI',
];

export const BrandMarquee: React.FC = () => {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-label="Brand highlights"
      className="relative z-20 overflow-hidden border-y border-brand-navy/15 bg-brand-yellow py-3.5 sm:py-4 text-brand-navy select-none shadow-[0_12px_40px_rgba(255,217,40,0.22)]"
    >
      <div className="flex w-max animate-marquee items-center gap-8 sm:gap-12">
        {repeated.map((text, idx) => (
          <div key={`${text}-${idx}`} className="flex items-center gap-8 sm:gap-12 shrink-0">
            <span className="font-display text-sm sm:text-base md:text-lg font-extrabold tracking-[0.14em] uppercase whitespace-nowrap">
              {text}
            </span>
            <Sparkles className="h-4 w-4 fill-brand-navy text-brand-navy shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
};
