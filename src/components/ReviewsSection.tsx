import React from 'react';
import { REVIEWS } from '../data/restaurantData';
import { Star, MessageSquareQuote } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 bg-[#171614] relative border-b border-[#45403a]/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#f28c5c]" />
              <span className="text-xs uppercase font-sans tracking-[0.2em] text-[#f28c5c] font-medium">
                Kind Words, Sample Copy
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-editorial font-normal text-[#f2ece2] tracking-tight mb-2">
              Around the table
            </h2>

            <p className="text-xs sm:text-sm text-[#b9b0a5] font-light">
              Illustrative testimonials and rating for this restaurant concept.
            </p>
          </div>

          {/* Rating Lockup */}
          <div className="flex items-center gap-4 p-4 rounded-xl bg-[#201e1b] border border-[#45403a]/40 self-start md:self-auto">
            <div className="text-4xl font-editorial font-bold text-[#f28c5c]">4.8</div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1 text-[#f28c5c] mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#f28c5c]" />
                ))}
              </div>
              <span className="text-[11px] text-[#b9b0a5]">Sample Google rating · 320+ concept reviews</span>
            </div>
          </div>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="p-8 rounded-2xl bg-[#201e1b] border border-[#45403a]/40 hover:border-[#f28c5c]/40 transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div>
                {/* 5 Stars */}
                <div className="flex items-center gap-1 text-[#f28c5c] mb-6">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#f28c5c]" />
                  ))}
                </div>

                <blockquote className="text-base sm:text-lg font-editorial italic text-[#f2ece2] leading-relaxed mb-6 font-light">
                  "{rev.quote}"
                </blockquote>
              </div>

              <div className="pt-4 border-t border-[#45403a]/40 flex items-center justify-between text-xs text-[#b9b0a5]">
                <span className="font-medium text-[#f2ece2]">{rev.author}</span>
                <span className="text-[#b9b0a5]/60 text-[11px]">{rev.location}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
