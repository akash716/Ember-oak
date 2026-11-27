import React, { useState, useEffect } from 'react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { Maximize2, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeLightboxIndex === null) return;
      if (e.key === 'Escape') setActiveLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveLightboxIndex((prev) => ((prev ?? 0) + 1) % GALLERY_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveLightboxIndex((prev) => ((prev ?? 0) - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLightboxIndex]);

  const activeItem = activeLightboxIndex !== null ? GALLERY_ITEMS[activeLightboxIndex] : null;

  return (
    <section id="gallery" className="py-24 md:py-32 px-6 md:px-12 bg-[#171614] relative border-b border-[#45403a]/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f28c5c]" />
            <span className="text-xs uppercase font-sans tracking-[0.2em] text-[#f28c5c] font-medium">
              A Seat by the Fire
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-editorial font-normal text-[#f2ece2] tracking-tight mb-4">
            The Ember &amp; Oak feeling
          </h2>

          <p className="text-sm sm:text-base text-[#b9b0a5] font-light leading-relaxed">
            A few glimpses of the food, room, and slow-cooked moments that make an evening.
          </p>
        </div>

        {/* 6-Item Editorial Mosaic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveLightboxIndex(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setActiveLightboxIndex(index);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open image: ${item.title}`}
              className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-[#201e1b] border border-[#45403a]/40 hover:border-[#f28c5c]/60 transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f28c5c]"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                loading="lazy"
              />

              {/* Scrim Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#171614] via-[#171614]/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity" />

              {/* Hover Details */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end transition-all">
                <span className="text-[11px] font-sans uppercase tracking-widest text-[#f28c5c] mb-1">
                  {item.category}
                </span>
                <h3 className="text-lg font-editorial font-medium text-[#f2ece2] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#b9b0a5] font-light opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  {item.subtitle}
                </p>

                <div className="absolute top-4 right-4 p-2 rounded-full bg-[#171614]/70 backdrop-blur-sm text-[#f2ece2] opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-lg p-4 sm:p-10 animate-in fade-in duration-200"
          onClick={() => setActiveLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          {/* Close Button */}
          <button
            onClick={() => setActiveLightboxIndex(null)}
            className="absolute top-6 right-6 z-20 p-3 rounded-full bg-[#201e1b]/80 text-[#f2ece2] hover:bg-[#292622] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f28c5c] cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Prev */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveLightboxIndex((prev) => ((prev ?? 0) - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
            }}
            className="absolute left-4 sm:left-8 z-20 p-3 rounded-full bg-[#201e1b]/80 text-[#f2ece2] hover:bg-[#292622] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f28c5c] cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Navigation Next */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setActiveLightboxIndex((prev) => ((prev ?? 0) + 1) % GALLERY_ITEMS.length);
            }}
            className="absolute right-4 sm:right-8 z-20 p-3 rounded-full bg-[#201e1b]/80 text-[#f2ece2] hover:bg-[#292622] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f28c5c] cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Active Image Container */}
          <div
            className="relative max-w-5xl max-h-[85vh] w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeItem.image}
              alt={activeItem.title}
              className="max-h-[72vh] w-auto max-w-full object-contain rounded-xl shadow-2xl border border-[#45403a]/60"
            />

            {/* Caption bar below image */}
            <div className="w-full max-w-2xl mt-4 px-4 flex items-center justify-between text-xs text-[#b9b0a5]">
              <div>
                <span className="text-[#f2ece2] font-editorial text-base block font-medium">
                  {activeItem.title}
                </span>
                <span>{activeItem.subtitle}</span>
              </div>
              <div className="font-mono text-[#f28c5c]">
                {((activeLightboxIndex ?? 0) + 1)} / {GALLERY_ITEMS.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
