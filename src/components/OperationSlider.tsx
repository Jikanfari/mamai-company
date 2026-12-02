import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { OperationSlide } from '../data/companyData';
import { SafeImage } from './SafeImage';

interface OperationSliderProps {
  slides: OperationSlide[];
  sectorTitle: string;
  aspectClass?: string;
  dark?: boolean;
}

export function OperationSlider({
  slides,
  sectorTitle,
  aspectClass = 'aspect-[4/3]',
  dark = false,
}: OperationSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const totalSlides = slides.length;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Respect user's reduced-motion preference for auto-sliding
  useEffect(() => {
    if (totalSlides <= 1 || isPaused || isHovered) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(goToNext, 5000);
    return () => window.clearInterval(timer);
  }, [totalSlides, isPaused, isHovered, goToNext]);

  const activeSlide = slides[activeIndex] ?? slides[0];

  return (
    <div
      className="flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label={`${sectorTitle} Operations Photo Slider`}
    >
      {/* Main Sliding Viewport */}
      <div
        className={`relative overflow-hidden rounded-xl border ${aspectClass} ${
          dark
            ? 'border-slate-700 bg-slate-900'
            : 'border-[var(--brand-border)] bg-[var(--brand-canvas)]'
        }`}
      >
        <div
          className="flex h-full w-full transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className="w-full h-full shrink-0 relative">
              <SafeImage
                src={slide.imageUrl}
                alt={slide.alt}
                className="w-full h-full object-cover"
                fallbackTitle={slide.title}
              />
              {/* Measured Contrast Scrim for Operation Caption */}
              <div
                className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/50 to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white">
                <p className="font-display text-sm sm:text-base font-bold leading-snug">
                  {slide.title}
                </p>
                <p className="text-xs sm:text-sm text-slate-200 mt-0.5 line-clamp-2">
                  {slide.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Left / Right Controls */}
        {totalSlides > 1 && (
          <>
            <button
              type="button"
              onClick={goToPrev}
              aria-label={`Previous ${sectorTitle} operation photo`}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0F172A]/75 hover:bg-[#0F172A] text-white border border-white/20 flex items-center justify-center transition-colors backdrop-blur-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goToNext}
              aria-label={`Next ${sectorTitle} operation photo`}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0F172A]/75 hover:bg-[#0F172A] text-white border border-white/20 flex items-center justify-center transition-colors backdrop-blur-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-400"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail Switcher & Auto-Slide Controls */}
      {totalSlides > 1 && (
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto py-0.5">
            {slides.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View slide ${idx + 1}: ${slide.title}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative w-16 h-11 rounded-md overflow-hidden border transition-all shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--brand-accent)] ${
                    isActive
                      ? 'border-amber-500 ring-2 ring-amber-500/40 opacity-100'
                      : dark
                        ? 'border-slate-700 opacity-60 hover:opacity-90'
                        : 'border-[var(--brand-border)] opacity-65 hover:opacity-100'
                  }`}
                >
                  <SafeImage
                    src={slide.imageUrl}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                    fallbackTitle={slide.title}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`text-xs font-medium tabular-nums ${
                dark ? 'text-slate-300' : 'text-[var(--brand-text-muted)]'
              }`}
              aria-live="polite"
            >
              0{activeIndex + 1} / 0{totalSlides}
            </span>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume photo slideshow' : 'Pause photo slideshow'}
              className={`w-9 h-9 rounded-md border flex items-center justify-center transition-colors cursor-pointer ${
                dark
                  ? 'border-slate-700 bg-[var(--brand-primary-light)] text-slate-200 hover:text-white'
                  : 'border-[var(--brand-border)] bg-white text-[var(--brand-slate)] hover:text-[var(--brand-primary)]'
              }`}
              title={activeSlide.title}
            >
              {isPaused ? (
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
