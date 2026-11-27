import React from 'react';
import { SIGNATURE_DISHES } from '../data/restaurantData';
import { MenuItem } from '../types/restaurant';
import { ArrowUpRight, Flame, Wine } from 'lucide-react';
import { ChefsTableCarousel } from './ChefsTableCarousel';

interface SignatureDishesProps {
  onSelectDish: (dish: MenuItem) => void;
  onExploreFullMenu: () => void;
}

export const SignatureDishes: React.FC<SignatureDishesProps> = ({ onSelectDish, onExploreFullMenu }) => {
  return (
    <section id="signature" className="py-24 md:py-32 px-6 md:px-12 bg-[#171614] relative border-b border-[#45403a]/30">
      <div className="max-w-7xl mx-auto">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f28c5c]" />
              <span className="text-xs uppercase font-sans tracking-[0.2em] text-[#f28c5c] font-medium">
                Straight From the Hearth
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-editorial font-normal text-[#f2ece2] tracking-tight">
              A few house favorites
            </h2>
          </div>

          <button
            onClick={onExploreFullMenu}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#f28c5c] hover:text-[#ffad82] transition-colors group cursor-pointer self-start md:self-auto"
          >
            <span>See the full menu</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* 3 Signature Dish Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SIGNATURE_DISHES.map((dish) => (
            <div
              key={dish.id}
              onClick={() => onSelectDish(dish)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  onSelectDish(dish);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View details for ${dish.name}`}
              className="group bg-[#201e1b] rounded-2xl overflow-hidden border border-[#45403a]/50 hover:border-[#f28c5c]/60 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/60 flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f28c5c]"
            >
              {/* Image Box */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#292622]">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#201e1b] via-transparent to-transparent opacity-80" />

                {/* Price Tag badge */}
                <div className="absolute top-4 right-4 px-3 py-1 rounded-md bg-[#171614]/85 backdrop-blur-md border border-[#45403a]/60 text-sm font-editorial font-semibold text-[#f2ece2]">
                  ${dish.price}
                </div>

                {/* Subtle View Pairing affordance */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-[#f2ece2]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <span className="inline-flex items-center gap-1.5 bg-[#171614]/80 px-2.5 py-1 rounded-full text-[11px] text-[#ffad82] backdrop-blur-sm">
                    <Wine className="w-3 h-3" />
                    Sommelier Pairing
                  </span>
                  <span className="text-[11px] font-sans font-medium text-[#b9b0a5]">Tap to view →</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <h3 className="text-xl font-editorial font-medium text-[#f2ece2] group-hover:text-[#ffad82] transition-colors">
                      {dish.name}
                    </h3>
                  </div>

                  <p className="text-sm text-[#b9b0a5] leading-relaxed mb-6 font-light">
                    {dish.description}
                  </p>
                </div>

                {/* Bottom Metadata: unboxed clean text per skill */}
                <div className="pt-4 border-t border-[#45403a]/40 flex items-center justify-between text-xs text-[#b9b0a5]">
                  <div className="flex items-center gap-2">
                    {dish.tags.map((tag, i) => (
                      <React.Fragment key={tag}>
                        <span className={tag === 'Kitchen favorite' ? 'text-[#f28c5c] font-medium' : 'text-[#b9b0a5]'}>
                          {tag}
                        </span>
                        {i < dish.tags.length - 1 && <span aria-hidden="true">·</span>}
                      </React.Fragment>
                    ))}
                  </div>

                  <span className="text-[#f28c5c] opacity-0 group-hover:opacity-100 transition-opacity">
                    Explore dish
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* New Rotating Chef's Table Carousel */}
        <ChefsTableCarousel onSelectDish={onSelectDish} />
      </div>
    </section>
  );
};
