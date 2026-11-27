import React, { useState } from 'react';
import { STORY_BEATS, RESTAURANT_IMAGES } from '../data/restaurantData';
import { Flame, Sparkles } from 'lucide-react';
import { HearthFlameCanvas } from './HearthFlameCanvas';

export const StorySection: React.FC = () => {
  const [activeBeatIndex, setActiveBeatIndex] = useState(1); // Default on Live Fire
  const activeBeat = STORY_BEATS[activeBeatIndex];

  return (
    <section id="story" className="py-24 md:py-32 px-6 md:px-12 bg-[#171614] relative border-b border-[#45403a]/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f28c5c]" />
            <span className="text-xs uppercase font-sans tracking-[0.2em] text-[#f28c5c] font-medium">
              Our Table, Our Story
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-editorial font-normal text-[#f2ece2] tracking-tight leading-[1.15] mb-5">
            A little smoke.{' '}
            <span className="font-editorial italic text-[#f28c5c]">A lot of soul.</span>
          </h2>

          <div className="flex items-center gap-3 mb-6">
            <span className="font-script text-[#f28c5c] text-3xl sm:text-4xl">made to be shared</span>
            <div className="h-[1px] w-16 bg-[#45403a]" />
          </div>

          <p className="text-[#b9b0a5] text-base sm:text-lg leading-relaxed font-light">
            Ember &amp; Oak is a neighborhood gathering place built around a simple idea: food tastes better when it comes
            from good hands and a hot fire. We bring Mediterranean traditions to the Pacific Northwest, one seasonal plate
            at a time. Come for a quick supper or settle in for the whole evening. There is always room at the table.
          </p>
        </div>

        {/* Interactive Scrollytelling Beat Explorer Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: 3 Interactive Chapter Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="text-xs font-sans uppercase tracking-widest text-[#b9b0a5]/70 mb-2">
              Three Pillars of Our Kitchen
            </div>

            {STORY_BEATS.map((beat, index) => {
              const isActive = activeBeatIndex === index;
              return (
                <div
                  key={beat.id}
                  onClick={() => setActiveBeatIndex(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      setActiveBeatIndex(index);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-pressed={isActive}
                  className={`p-6 rounded-xl text-left transition-all duration-300 border cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f28c5c] ${
                    isActive
                      ? 'bg-[#201e1b] border-[#f28c5c]/60 shadow-xl shadow-black/40 translate-x-1 sm:translate-x-2'
                      : 'bg-[#171614] border-[#45403a]/40 hover:border-[#45403a] hover:bg-[#201e1b]/40'
                  }`}
                >
                  <div className="flex items-baseline justify-between mb-2">
                    <span
                      className={`text-xs font-mono font-bold tracking-wider ${
                        isActive ? 'text-[#f28c5c]' : 'text-[#b9b0a5]/60'
                      }`}
                    >
                      {beat.number}
                    </span>
                    <span className="text-[11px] font-sans uppercase tracking-wider text-[#b9b0a5]/70">
                      {beat.kicker}
                    </span>
                  </div>

                  <h3
                    className={`text-xl font-editorial font-medium mb-2 ${
                      isActive ? 'text-[#f2ece2]' : 'text-[#b9b0a5]'
                    }`}
                  >
                    {beat.title}
                  </h3>

                  <p className="text-sm text-[#b9b0a5] leading-relaxed">
                    {beat.description}
                  </p>

                  {isActive && (
                    <div className="mt-4 pt-3 border-t border-[#45403a]/40 flex items-center gap-2 text-xs text-[#f28c5c]">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span className="italic font-editorial">"{beat.quote}"</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Visual Stage with Interactive Hearth Flame Canvas & Crossfade Image */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/10] bg-[#201e1b] border border-[#45403a]/50 shadow-2xl group cursor-crosshair">
              {/* Interactive Flame Canvas that responds to mouse movement */}
              <HearthFlameCanvas className="absolute inset-0 z-20" intensity={1.2} />

              <img
                src={activeBeat.image}
                alt={activeBeat.title}
                key={activeBeat.id}
                className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105"
              />

              {/* Scrim Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#171614] via-[#171614]/30 to-transparent pointer-events-none z-10" />

              {/* Live Beat Badge & Interactive Cursor Hint */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-20 pointer-events-none">
                <div className="px-3.5 py-1.5 rounded-full bg-[#171614]/85 backdrop-blur-md border border-[#45403a]/60 text-xs text-[#f2ece2] flex items-center gap-2">
                  <Flame className="w-3.5 h-3.5 text-[#f28c5c] animate-pulse" />
                  <span className="font-editorial text-sm">{activeBeat.title}</span>
                </div>

                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#171614]/75 backdrop-blur-md border border-[#45403a]/50 text-[11px] text-[#ffad82]">
                  <span>Move cursor to stir flame</span>
                </div>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-2 text-xs text-[#b9b0a5] z-20 pointer-events-none">
                <div>
                  <span className="text-[#f2ece2] font-editorial text-base block font-medium">
                    A neighborhood table, always ready
                  </span>
                  <span>Wood fire, seasonal harvests &amp; honest wine</span>
                </div>
                <div className="text-[11px] font-mono text-[#f28c5c] shrink-0">
                  {activeBeat.number} / 03
                </div>
              </div>
            </div>

            {/* Quick Mini Thumbs for tactile switching */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {STORY_BEATS.map((beat, idx) => (
                <button
                  key={`thumb-${beat.id}`}
                  onClick={() => setActiveBeatIndex(idx)}
                  className={`relative rounded-lg overflow-hidden h-16 border transition-all cursor-pointer ${
                    activeBeatIndex === idx
                      ? 'border-[#f28c5c] ring-1 ring-[#f28c5c]'
                      : 'border-[#45403a]/40 opacity-60 hover:opacity-100'
                  }`}
                  aria-label={`Switch to story beat: ${beat.title}`}
                >
                  <img src={beat.image} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-[#171614]/40 flex items-end p-1.5">
                    <span className="text-[10px] text-white font-medium truncate">{beat.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
