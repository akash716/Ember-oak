import React, { useState, useEffect, useRef } from 'react';
import { MenuItem } from '../types/restaurant';
import { ChevronLeft, ChevronRight, Sparkles, Flame, Wine, Clock, RefreshCw } from 'lucide-react';

export interface ChefSpecial extends MenuItem {
  tagline?: string;
  limitedPortions?: string;
  hearthTechnique?: string;
}

interface ChefsTableData {
  season: string;
  updatedAt: string;
  chefNote: string;
  specials: ChefSpecial[];
}

interface ChefsTableCarouselProps {
  onSelectDish: (dish: MenuItem) => void;
}

export const ChefsTableCarousel: React.FC<ChefsTableCarouselProps> = ({ onSelectDish }) => {
  const [data, setData] = useState<ChefsTableData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<number | null>(null);

  const fetchSpecials = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/data/chefs-table.json', { cache: 'no-cache' });
      if (!response.ok) {
        throw new Error(`Failed to fetch Chef's Table specials (${response.status})`);
      }
      const json: ChefsTableData = await response.json();
      setData(json);
      setCurrentIndex(0);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load Chef’s Table rotating menu');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpecials();
  }, []);

  // Auto-advance carousel unless hovered or prefers-reduced-motion
  useEffect(() => {
    if (!data?.specials?.length || isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    timerRef.current = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % data.specials.length);
    }, 6000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [data, isPaused]);

  const handlePrev = () => {
    if (!data?.specials?.length) return;
    setCurrentIndex((prev) => (prev - 1 + data.specials.length) % data.specials.length);
  };

  const handleNext = () => {
    if (!data?.specials?.length) return;
    setCurrentIndex((prev) => (prev + 1) % data.specials.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') handlePrev();
    if (e.key === 'ArrowRight') handleNext();
  };

  if (loading) {
    return (
      <div className="mt-16 p-8 sm:p-12 rounded-2xl bg-[#201e1b] border border-[#45403a]/50 animate-pulse">
        <div className="h-4 bg-[#292622] rounded w-1/4 mb-4" />
        <div className="h-8 bg-[#292622] rounded w-2/3 mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 h-64 bg-[#292622] rounded-xl" />
          <div className="md:col-span-6 space-y-4">
            <div className="h-6 bg-[#292622] rounded w-1/2" />
            <div className="h-4 bg-[#292622] rounded w-full" />
            <div className="h-4 bg-[#292622] rounded w-4/5" />
            <div className="h-10 bg-[#292622] rounded w-1/3 mt-6" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !data || data.specials.length === 0) {
    return (
      <div className="mt-16 p-8 rounded-2xl bg-[#201e1b] border border-[#45403a] text-center">
        <p className="text-sm text-[#ff9b8c] mb-3">{error || 'Specials currently unavailable'}</p>
        <button
          onClick={fetchSpecials}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#292622] text-xs font-semibold uppercase tracking-wider text-[#f2ece2] hover:bg-[#322e29]"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry Loading Specials</span>
        </button>
      </div>
    );
  }

  const currentSpecial = data.specials[currentIndex];

  return (
    <div
      className="mt-20 pt-16 border-t border-[#45403a]/40"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Chef's Table Rotating Specials"
    >
      {/* Carousel Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="inline-flex items-center gap-2 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-[#f28c5c]" />
            <span className="text-xs uppercase font-sans tracking-[0.2em] text-[#f28c5c] font-medium">
              Chef&apos;s Table Rotation
            </span>
            <span className="text-xs text-[#b9b0a5]/60">·</span>
            <span className="text-xs text-[#b9b0a5]">{data.season}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-editorial font-normal text-[#f2ece2] tracking-tight">
            Tonight&apos;s Hearth Reserve
          </h3>
        </div>

        {/* Carousel Slide Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={fetchSpecials}
            title="Refresh rotating specials feed"
            className="p-2 rounded-full bg-[#201e1b] hover:bg-[#292622] border border-[#45403a]/50 text-[#b9b0a5] hover:text-[#f2ece2] transition-colors cursor-pointer"
            aria-label="Refresh rotating specials feed"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5 ml-2">
            <button
              onClick={handlePrev}
              className="p-2.5 rounded-full bg-[#201e1b] hover:bg-[#292622] border border-[#45403a]/60 text-[#f2ece2] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f28c5c]"
              aria-label="Previous special"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-2.5 rounded-full bg-[#201e1b] hover:bg-[#292622] border border-[#45403a]/60 text-[#f2ece2] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f28c5c]"
              aria-label="Next special"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Special Card Showcase */}
      <div className="relative rounded-2xl bg-[#201e1b] border border-[#45403a]/60 overflow-hidden shadow-2xl transition-all duration-300">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10">
          {/* Left Column: Image Box with Hearth Technique Tag */}
          <div className="lg:col-span-6 relative aspect-[16/10] sm:aspect-[4/3] rounded-xl overflow-hidden bg-[#171614] border border-[#45403a]/50 group">
            <img
              src={currentSpecial.image}
              alt={currentSpecial.name}
              key={currentSpecial.id}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171614] via-transparent to-transparent opacity-60" />

            {/* Hearth Technique Badge */}
            {currentSpecial.hearthTechnique && (
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#171614]/85 backdrop-blur-md border border-[#45403a]/60 text-xs font-mono text-[#ffad82] flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-[#f28c5c]" />
                <span>{currentSpecial.hearthTechnique}</span>
              </div>
            )}

            {/* Limited Portions Badge */}
            {currentSpecial.limitedPortions && (
              <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-[#171614]/85 backdrop-blur-md border border-[#45403a]/60 text-xs text-[#8bd3a0] flex items-center gap-1.5">
                <Clock className="w-3 h-3" />
                <span>{currentSpecial.limitedPortions}</span>
              </div>
            )}
          </div>

          {/* Right Column: Narrative & Dish Specs */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full">
            <div>
              {/* Overline & Price */}
              <div className="flex items-baseline justify-between gap-4 mb-2">
                <span className="text-xs uppercase font-sans tracking-widest text-[#f28c5c] font-medium">
                  {currentSpecial.tagline || 'Seasonal Hearth Special'}
                </span>
                <span className="text-3xl font-editorial font-bold text-[#f2ece2]">
                  ${currentSpecial.price}
                </span>
              </div>

              {/* Title */}
              <h4 className="text-2xl sm:text-3xl font-editorial font-medium text-[#f2ece2] mb-4">
                {currentSpecial.name}
              </h4>

              {/* Description */}
              <p className="text-sm sm:text-base text-[#b9b0a5] font-light leading-relaxed mb-6">
                {currentSpecial.description}
              </p>

              {/* Sommelier Pairing Highlight */}
              {currentSpecial.pairing && (
                <div className="mb-8 p-3.5 rounded-xl bg-[#292622]/80 border border-[#45403a]/50 flex items-start gap-3 text-xs">
                  <Wine className="w-4 h-4 text-[#f28c5c] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[#f28c5c] font-medium block uppercase tracking-wider text-[10px]">
                      Sommelier Pairing
                    </span>
                    <span className="text-[#f2ece2] font-editorial text-sm">
                      {currentSpecial.pairing}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions & Slide Dots */}
            <div className="pt-6 border-t border-[#45403a]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Slide Indicator Dots */}
              <div className="flex items-center gap-2">
                {data.specials.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      currentIndex === idx
                        ? 'w-6 bg-[#f28c5c]'
                        : 'w-2 bg-[#45403a] hover:bg-[#b9b0a5]'
                    }`}
                    aria-label={`Jump to slide ${idx + 1}: ${s.name}`}
                  />
                ))}
              </div>

              {/* View Pairing / Add to Table Action */}
              <button
                onClick={() => onSelectDish(currentSpecial)}
                className="px-6 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider text-[#21140e] bg-[#f28c5c] hover:bg-[#ffad82] transition-colors cursor-pointer self-start sm:self-auto"
              >
                Inspect Tasting Details ↗
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
