import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
} from 'lucide-react';

export interface LightboxItem {
  id: string;
  title: string;
  subtitle?: string;
  badge?: string;
  imageUrl: string;
}

interface MenuLightboxProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

/**
 * Fullscreen crisp image viewer with:
 * - Zoom in / zoom out (buttons, mouse wheel, double click / double tap)
 * - Drag-to-pan while zoomed
 * - Reset zoom
 * - Previous / Next navigation (buttons + keyboard arrows)
 * - Original aspect ratio preserved (`object-contain`, zero cropping!)
 */
export const MenuLightbox: React.FC<MenuLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0, startX: 0, startY: 0 });
  const pinchDistRef = useRef<number | null>(null);
  const pinchZoomRef = useRef<number>(1);

  const isOpen = activeIndex !== null && items.length > 0;
  const current = isOpen ? items[activeIndex!] : null;

  const resetView = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  useEffect(() => {
    resetView();
  }, [activeIndex]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onNavigate((activeIndex! + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((activeIndex! - 1 + items.length) % items.length);
      }
      if (e.key === '+' || e.key === '=') {
        setZoom((z) => Math.min(4, +(z + 0.35).toFixed(2)));
      }
      if (e.key === '-') {
        setZoom((z) => {
          const next = Math.max(1, +(z - 0.35).toFixed(2));
          if (next === 1) setOffset({ x: 0, y: 0 });
          return next;
        });
      }
      if (e.key === '0') resetView();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  const handleZoomIn = () => setZoom((z) => Math.min(4, +(z + 0.4).toFixed(2)));
  const handleZoomOut = () => {
    setZoom((z) => {
      const next = Math.max(1, +(z - 0.4).toFixed(2));
      if (next === 1) setOffset({ x: 0, y: 0 });
      return next;
    });
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    setZoom((z) => {
      const next = Math.min(4, Math.max(1, +(z + delta).toFixed(2)));
      if (next === 1) setOffset({ x: 0, y: 0 });
      return next;
    });
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    if (zoom <= 1) return;
    setDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      startX: offset.x,
      startY: offset.y,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging || zoom <= 1) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setOffset({
      x: dragStartRef.current.startX + dx,
      y: dragStartRef.current.startY + dy,
    });
  };

  const handlePointerUp = () => setDragging(false);

  const handleDoubleClick = () => {
    if (zoom > 1) {
      resetView();
    } else {
      setZoom(2.1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchDistRef.current = Math.hypot(dx, dy);
      pinchZoomRef.current = zoom;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && pinchDistRef.current) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const scale = dist / pinchDistRef.current;
      const next = Math.min(4, Math.max(1, +(pinchZoomRef.current * scale).toFixed(2)));
      setZoom(next);
      if (next === 1) setOffset({ x: 0, y: 0 });
    }
  };

  const handleTouchEnd = () => {
    pinchDistRef.current = null;
  };

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[90] flex flex-col bg-brand-navyDeep/95 backdrop-blur-2xl"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-brand-navy/70 px-4 sm:px-6 py-3.5">
            <div className="min-w-0">
              <div className="flex items-center gap-2.5 flex-wrap">
                {current.badge && (
                  <span className="rounded-full bg-brand-yellow px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-brand-navy">
                    {current.badge}
                  </span>
                )}
                <span className="text-xs font-semibold text-white/60">
                  {activeIndex! + 1} / {items.length}
                </span>
              </div>
              <h3 className="truncate font-heading text-base sm:text-lg font-bold text-white mt-0.5">
                {current.title}
              </h3>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoom <= 1}
                aria-label="Zoom out"
                className="inline-flex h-10 w-10 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-brand-blue disabled:opacity-35 disabled:hover:bg-white/10"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <span className="inline-flex min-w-[46px] sm:min-w-[54px] items-center justify-center rounded-xl bg-white/5 px-2 sm:px-2.5 py-2 text-[11px] sm:text-xs font-bold text-brand-yellow">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoom >= 4}
                aria-label="Zoom in"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-brand-blue disabled:opacity-35 disabled:hover:bg-white/10"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={resetView}
                aria-label="Reset zoom"
                title="Reset zoom"
                className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-brand-blue"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <a
                href={current.imageUrl}
                download={`${current.title.toLowerCase().replace(/\s+/g, '-')}.png`}
                aria-label="Download image"
                title="Download full-resolution image"
                className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-brand-blue"
              >
                <Download className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-yellow text-brand-navy font-bold transition hover:bg-brand-yellowSoft"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Center Image Stage */}
          <div
            onWheel={handleWheel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onDoubleClick={handleDoubleClick}
            className={`relative flex-1 overflow-hidden flex items-center justify-center p-3 sm:p-8 select-none touch-none ${
              zoom > 1 ? (dragging ? 'cursor-grabbing' : 'cursor-grab') : 'cursor-zoom-in'
            }`}
          >
            {/* Previous Button */}
            {items.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex! - 1 + items.length) % items.length);
                }}
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 z-20 inline-flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-2xl border border-white/20 bg-brand-navy/80 text-white backdrop-blur-xl transition hover:bg-brand-yellow hover:text-brand-navy hover:border-brand-yellow shadow-card-3d"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}

            <motion.img
              key={current.id}
              src={current.imageUrl}
              alt={current.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{
                opacity: 1,
                scale: zoom,
                x: offset.x,
                y: offset.y,
              }}
              transition={
                dragging
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 260, damping: 30 }
              }
              draggable={false}
              className="max-h-full max-w-full object-contain rounded-xl shadow-[0_30px_90px_rgba(0,0,0,0.65)]"
            />

            {/* Next Button */}
            {items.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate((activeIndex! + 1) % items.length);
                }}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 z-20 inline-flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-2xl border border-white/20 bg-brand-navy/80 text-white backdrop-blur-xl transition hover:bg-brand-yellow hover:text-brand-navy hover:border-brand-yellow shadow-card-3d"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>

          {/* Bottom Strip */}
          <div className="border-t border-white/10 bg-brand-navy/70 px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-white/70">
              <Maximize2 className="h-3.5 w-3.5 text-brand-yellow" />
              <span>Scroll, pinch, or double-click to zoom • Drag when zoomed to read every price clearly</span>
            </div>

            {items.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto max-w-full no-scrollbar py-0.5">
                {items.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(idx)}
                    aria-label={`View ${item.title}`}
                    className={`h-11 w-11 shrink-0 overflow-hidden rounded-lg border-2 transition-all ${
                      idx === activeIndex
                        ? 'border-brand-yellow scale-105 shadow-yellow-glow'
                        : 'border-white/15 opacity-55 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
