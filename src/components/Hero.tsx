import React, { useState, useEffect } from 'react';
import { ArrowDown, Flame, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { RESTAURANT_IMAGES } from '../data/restaurantData';
import { hearthAmbience } from '../utils/audio';

interface HeroProps {
  onOpenReservation: () => void;
  onExploreMenu: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation, onExploreMenu }) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(hearthAmbience.getStatus());

  useEffect(() => {
    const unsubscribe = hearthAmbience.subscribe(setIsPlayingAudio);
    return unsubscribe;
  }, []);

  const toggleSound = () => {
    hearthAmbience.toggle();
  };

  return (
    <section className="relative min-h-[92vh] md:min-h-screen flex items-center justify-center pt-24 pb-16 px-6 md:px-12 overflow-hidden">
      {/* Background Photography with Warm Hearth Gradient Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={RESTAURANT_IMAGES.hero}
          alt="Shared Mediterranean dinner table with grilled fish, mezze, and wine by a glowing hearth"
          className="w-full h-full object-cover object-center scale-105 motion-safe:animate-[pulse_14s_ease-in-out_infinite]"
          fetchPriority="high"
        />
        {/* Cinematic Multi-layered Vignette Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#171614] via-[#171614]/75 to-[#171614]/40" />
        <div className="absolute inset-0 bg-radial-[at_center_center] from-transparent via-[#171614]/60 to-[#171614]" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Subtle Overline Kicker */}
        <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1 rounded-full bg-[#201e1b]/80 border border-[#45403a]/50 backdrop-blur-sm">
          <Flame className="w-3.5 h-3.5 text-[#f28c5c]" />
          <span className="text-[11px] font-sans font-medium uppercase tracking-[0.2em] text-[#f2ece2]/90">
            Wood-Fired Mediterranean Kitchen
          </span>
        </div>

        {/* Editorial Headline with Calligraphic Accent & Self-Drawing Ink Flourish */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-editorial font-normal tracking-tight text-[#f2ece2] leading-[1.08] mb-6 text-balance">
          Gather around the{' '}
          <span className="relative inline-block whitespace-nowrap">
            <span className="font-script text-[#f28c5c] text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-normal lowercase tracking-normal px-1">
              good fire.
            </span>
            {/* Ink Flourish SVG Underline */}
            <svg
              className="absolute -bottom-2 left-0 w-full h-4 text-[#f28c5c] pointer-events-none overflow-visible"
              viewBox="0 0 300 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M 5 18 C 50 14, 120 7, 180 9 C 230 11, 275 16, 295 12"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-ink"
              />
            </svg>
          </span>
        </h1>

        {/* Narrative Subtitle */}
        <p className="max-w-2xl text-base sm:text-lg md:text-xl text-[#b9b0a5] font-light leading-relaxed mb-10 text-balance">
          Seasonal plates, glowing embers, and the kind of evening that asks you to stay a little longer.
        </p>

        {/* Dual Primary Call-To-Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-14">
          <button
            onClick={onOpenReservation}
            className="w-full sm:w-auto px-8 py-4 text-xs font-semibold uppercase tracking-widest text-[#21140e] bg-[#f28c5c] hover:bg-[#ffad82] rounded-md transition-all duration-200 shadow-xl shadow-[#f28c5c]/20 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            Reserve a Table
          </button>
          <button
            onClick={onExploreMenu}
            className="w-full sm:w-auto px-8 py-4 text-xs font-semibold uppercase tracking-widest text-[#f2ece2] hover:text-white bg-[#201e1b]/70 hover:bg-[#292622] border border-[#45403a] hover:border-[#f28c5c]/60 rounded-md transition-all duration-200 backdrop-blur-sm cursor-pointer"
          >
            Explore the Menu
          </button>
        </div>

        {/* Restaurant Status Bar & Ambient Fireplace Sound Toggle */}
        <div className="w-full max-w-xl grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-[#45403a]/50 text-xs text-[#b9b0a5]">
          <div className="flex items-center justify-center gap-2 py-1">
            <span className="text-[#f2ece2] font-semibold">4.8</span>
            <span>·</span>
            <span className="text-[#b9b0a5]">sample guest rating</span>
          </div>

          <div className="flex items-center justify-center gap-2 py-1">
            <span className="text-[#f2ece2]">Today, 4–10 pm</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1.5 text-[#8bd3a0]">
              <span className="w-2 h-2 rounded-full bg-[#8bd3a0] animate-pulse" />
              Open tonight
            </span>
          </div>

          <div className="flex items-center justify-center py-1">
            <button
              onClick={toggleSound}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#201e1b] hover:bg-[#292622] border border-[#45403a]/60 text-[#b9b0a5] hover:text-[#f28c5c] transition-colors cursor-pointer group"
              title="Toggle procedural hearth ambience audio"
            >
              {isPlayingAudio ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#f28c5c]" />
                  <span className="text-[11px] text-[#f2ece2]">Hearth sound: On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-[#b9b0a5] group-hover:text-[#f28c5c]" />
                  <span className="text-[11px]">Hearth ambience</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#story"
        aria-label="Scroll to restaurant story"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#b9b0a5]/70 hover:text-[#f28c5c] transition-colors group cursor-pointer"
      >
        <span className="text-[10px] font-sans tracking-widest uppercase">Scroll</span>
        <ArrowDown className="w-3.5 h-3.5 group-hover:translate-y-1 transition-transform" />
      </a>
    </section>
  );
};
