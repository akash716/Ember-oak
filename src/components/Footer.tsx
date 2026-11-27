import React, { useState, useEffect } from 'react';
import { Flame, Check, ArrowRight, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/restaurantData';
import { hearthAmbience } from '../utils/audio';

interface FooterProps {
  onOpenReservation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenReservation }) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(hearthAmbience.getStatus());

  useEffect(() => {
    const unsubscribe = hearthAmbience.subscribe(setIsPlayingAudio);
    return unsubscribe;
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setIsSubscribed(true);
  };

  return (
    <footer className="bg-[#171614] text-[#b9b0a5] pt-20 pb-12 px-6 md:px-12 border-t border-[#45403a]/40">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#45403a]/30">
          {/* Brand Info & Soundscape */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-[#f28c5c]" />
                <span className="text-2xl font-editorial font-medium text-[#f2ece2] tracking-tight">
                  Ember &amp; Oak
                </span>
              </div>
              <p className="text-sm font-light text-[#b9b0a5] max-w-sm leading-relaxed mb-6">
                Good food, glowing fire, and one more chair pulled up to the table.
              </p>

              {/* Ambient Soundscape Toggle Card */}
              <div className="p-4 rounded-xl bg-[#201e1b] border border-[#45403a]/50 flex items-center justify-between gap-4 max-w-sm">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                      isPlayingAudio
                        ? 'bg-[#f28c5c]/20 text-[#f28c5c] ring-1 ring-[#f28c5c]/40'
                        : 'bg-[#292622] text-[#b9b0a5]'
                    }`}
                  >
                    {isPlayingAudio ? (
                      <Volume2 className="w-4 h-4 text-[#f28c5c] animate-pulse" />
                    ) : (
                      <VolumeX className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <div className="text-xs font-editorial font-medium text-[#f2ece2] flex items-center gap-1.5">
                      <span>Kitchen Soundscape</span>
                      {isPlayingAudio && (
                        <span className="w-1.5 h-1.5 rounded-full bg-[#f28c5c] animate-ping" />
                      )}
                    </div>
                    <div className="text-[11px] text-[#b9b0a5]">
                      {isPlayingAudio ? 'Fireplace crackle & room murmur' : 'Curated wood-fire audio'}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => hearthAmbience.toggle()}
                  className={`px-3 py-1.5 rounded-md text-[11px] font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    isPlayingAudio
                      ? 'bg-[#f28c5c] text-[#21140e] shadow-sm'
                      : 'bg-[#292622] hover:bg-[#322e29] text-[#f2ece2] border border-[#45403a]'
                  }`}
                  aria-label={isPlayingAudio ? 'Mute wood-fire kitchen soundscape' : 'Play wood-fire kitchen soundscape'}
                >
                  {isPlayingAudio ? 'Pause' : 'Play'}
                </button>
              </div>
            </div>

            <div className="text-xs text-[#b9b0a5]/60 mt-6 md:mt-0">
              © 2026 Ember &amp; Oak · Sample restaurant concept
            </div>
          </div>

          {/* Explore Nav Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-sans uppercase tracking-widest text-[#f2ece2] font-semibold mb-4">
              Explore
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="#menu" className="hover:text-[#f28c5c] transition-colors">
                  The menu
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#f28c5c] transition-colors">
                  Our story
                </a>
              </li>
              <li>
                <a href="#signature" className="hover:text-[#f28c5c] transition-colors">
                  House favorites
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#f28c5c] transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenReservation}
                  className="hover:text-[#f28c5c] transition-colors cursor-pointer text-left"
                >
                  Reservations
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Box */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-sans uppercase tracking-widest text-[#f2ece2] font-semibold mb-2">
              Notes from the hearth
            </h4>
            <p className="text-xs font-light text-[#b9b0a5] leading-relaxed mb-4">
              Seasonal menus, special nights, and the occasional good thing.
            </p>

            {isSubscribed ? (
              <div className="p-3.5 rounded-lg bg-[#201e1b] border border-[#8bd3a0]/40 flex items-center gap-2 text-xs text-[#8bd3a0]">
                <Check className="w-4 h-4 shrink-0" />
                <span>You are on our hearth notes list. Thank you.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-md bg-[#201e1b] border border-[#45403a] text-xs text-[#f2ece2] placeholder-[#b9b0a5]/50 focus:outline-none focus:ring-1 focus:ring-[#f28c5c]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider text-[#21140e] bg-[#f28c5c] hover:bg-[#ffad82] transition-colors shrink-0 cursor-pointer"
                >
                  Sign up
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#b9b0a5]/70">
          <div className="font-editorial italic text-sm text-[#b9b0a5]">
            Made for long dinners and good company.
          </div>
          <div className="flex items-center gap-6">
            <a href="#top" className="hover:text-[#f2ece2] transition-colors">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
