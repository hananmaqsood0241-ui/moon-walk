import React, { useMemo, useState } from 'react';
import { Sparkles, ZoomIn } from 'lucide-react';
import { GALLERY_PHOTOS } from '../config/siteConfig';
import type { GalleryCategory } from '../types';
import { MenuLightbox, type LightboxItem } from './MenuLightbox';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Cafe Interior',
  'Offers & Posters',
  'Branches',
];

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      visiblePhotos.map((p) => ({
        id: p.id,
        title: p.title,
        subtitle: p.caption,
        badge: p.category,
        imageUrl: p.imageUrl,
      })),
    [visiblePhotos]
  );

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-brand-navyDeep py-16 sm:py-24 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-brand-blue/25 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-brand-yellow/15 blur-[100px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-yellow/40 bg-brand-yellow/10 px-4 py-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-brand-yellow">
              <Sparkles className="h-3.5 w-3.5" />
              Real Moments & Offers
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-extrabold tracking-tight">
              THE <span className="text-gradient-yellow">GALLERY</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm sm:text-base text-white/75 leading-relaxed">
              Inside Moon Walk Cafe, our Pattoki storefront, and latest special offers. Tap any photo to view full screen.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar max-w-full">
            {CATEGORIES.map((cat) => {
              const active = cat === activeCategory;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[40px] shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                    active
                      ? 'bg-brand-yellow text-brand-navy shadow-yellow-glow'
                      : 'border border-white/15 bg-white/5 text-white/80 hover:border-brand-yellow/50 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean Responsive Grid — Full uncropped real photos (`object-contain`) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7">
          {visiblePhotos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-brand-navy/85 text-left shadow-card-3d transition-all duration-300 hover:-translate-y-1 hover:border-brand-yellow/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow"
            >
              <div className="relative flex w-full items-center justify-center bg-[#080f27] p-3 aspect-[4/5]">
                <img
                  src={photo.imageUrl}
                  alt={photo.title}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain rounded-2xl transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-4 left-4 rounded-full bg-brand-navy/85 border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-yellow">
                  {photo.category}
                </span>
                <span className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-yellow text-brand-navy shadow-lg transition-transform duration-300 group-hover:scale-110">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 border-t border-white/10">
                <div>
                  <h3 className="font-heading text-base sm:text-lg font-bold text-white leading-snug">
                    {photo.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <MenuLightbox
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </section>
  );
};
