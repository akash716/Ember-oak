import React, { useState } from 'react';
import { RESTAURANT_CONFIG } from '../data/restaurantData';
import { MapPin, Clock, Phone, Mail, Navigation, Copy, Check } from 'lucide-react';

export const LocationSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(`${RESTAURANT_CONFIG.address}, ${RESTAURANT_CONFIG.cityStateZip}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="visit" className="py-24 md:py-32 px-6 md:px-12 bg-[#171614] relative border-b border-[#45403a]/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f28c5c]" />
            <span className="text-xs uppercase font-sans tracking-[0.2em] text-[#f28c5c] font-medium">
              Come Find Us
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-editorial font-normal text-[#f2ece2] tracking-tight">
            Meet us at the table.
          </h2>
        </div>

        {/* 2-Column Grid: Details Left, Styled Dark Map Canvas Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            {/* Location */}
            <div>
              <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-[#f28c5c] mb-2 font-medium">
                <MapPin className="w-3.5 h-3.5" />
                <span>Location</span>
              </div>
              <p className="text-xl font-editorial text-[#f2ece2] mb-1 font-medium">
                {RESTAURANT_CONFIG.address}
              </p>
              <p className="text-sm text-[#b9b0a5] mb-3">
                {RESTAURANT_CONFIG.cityStateZip}
              </p>
              <button
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-1.5 text-xs text-[#b9b0a5] hover:text-[#f28c5c] transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#8bd3a0]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Address copied' : 'Copy address'}</span>
              </button>
            </div>

            {/* Hours */}
            <div>
              <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-[#f28c5c] mb-2 font-medium">
                <Clock className="w-3.5 h-3.5" />
                <span>Hours</span>
              </div>
              <div className="space-y-1.5 text-sm text-[#b9b0a5]">
                <p className="flex justify-between max-w-xs">
                  <span className="text-[#f2ece2]">Mon–Thu:</span>
                  <span>4:00 pm – 9:00 pm</span>
                </p>
                <p className="flex justify-between max-w-xs">
                  <span className="text-[#f2ece2]">Fri–Sat:</span>
                  <span>4:00 pm – 10:00 pm</span>
                </p>
                <p className="flex justify-between max-w-xs">
                  <span className="text-[#f2ece2]">Sunday:</span>
                  <span>4:00 pm – 8:00 pm</span>
                </p>
              </div>
            </div>

            {/* Say Hello */}
            <div>
              <div className="flex items-center gap-2 text-xs font-sans uppercase tracking-widest text-[#f28c5c] mb-2 font-medium">
                <Phone className="w-3.5 h-3.5" />
                <span>Say Hello</span>
              </div>
              <p className="text-base text-[#f2ece2] mb-1 font-editorial">
                <a href={`tel:${RESTAURANT_CONFIG.phone}`} className="hover:text-[#f28c5c] transition-colors">
                  {RESTAURANT_CONFIG.phone}
                </a>
              </p>
              <p className="text-sm text-[#b9b0a5]">
                <a href={`mailto:${RESTAURANT_CONFIG.email}`} className="hover:text-[#f28c5c] transition-colors">
                  {RESTAURANT_CONFIG.email}
                </a>
              </p>
            </div>

            {/* Follow Along */}
            <div className="pt-4 border-t border-[#45403a]/40 text-xs text-[#b9b0a5] flex items-center gap-4">
              <span className="uppercase tracking-wider text-[11px]">Follow Along</span>
              <span>·</span>
              <a
                href={RESTAURANT_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#f2ece2] transition-colors"
              >
                Instagram
              </a>
              <span>·</span>
              <a
                href={RESTAURANT_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#f2ece2] transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>

          {/* Interactive Map Canvas Right */}
          <div className="lg:col-span-7 rounded-2xl bg-[#201e1b] border border-[#45403a]/50 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden shadow-2xl">
            {/* Stylized SVG Map Graphics */}
            <div className="relative aspect-[16/10] w-full rounded-xl bg-[#171614] overflow-hidden border border-[#45403a]/40 mb-6 flex items-center justify-center">
              {/* Street grid vectors */}
              <svg className="w-full h-full opacity-40" viewBox="0 0 600 400" fill="none">
                <path d="M0 80 H600 M0 160 H600 M0 240 H600 M0 320 H600" stroke="#45403a" strokeWidth="2" />
                <path d="M120 0 V400 M240 0 V400 M360 0 V400 M480 0 V400" stroke="#45403a" strokeWidth="2" />
                {/* Diagonal river or avenue */}
                <path d="M-50 350 Q 200 200 650 100" stroke="#292622" strokeWidth="26" />
                <path d="M-50 350 Q 200 200 650 100" stroke="#f28c5c" strokeWidth="2" strokeDasharray="8 6" opacity="0.4" />
                {/* Hearth lane highlight */}
                <path d="M240 240 L360 240" stroke="#f28c5c" strokeWidth="5" />
              </svg>

              {/* Pin for Ember & Oak */}
              <div className="absolute z-10 flex flex-col items-center animate-bounce">
                <div className="w-9 h-9 rounded-full bg-[#f28c5c] text-[#21140e] flex items-center justify-center shadow-lg shadow-[#f28c5c]/40 font-bold">
                  <MapPin className="w-5 h-5 fill-current" />
                </div>
                <div className="w-2.5 h-1 bg-black/60 rounded-full mt-1 blur-xs" />
              </div>

              {/* Location Tag */}
              <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg bg-[#171614]/90 backdrop-blur-md border border-[#45403a]/60 text-xs text-[#f2ece2]">
                <span className="font-editorial font-medium">Ember &amp; Oak</span>
                <span className="text-[#b9b0a5] ml-2">14 Hearth Lane</span>
              </div>
            </div>

            {/* Map Caption & Directions */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-editorial text-[#f2ece2] font-medium">
                  Find your way to the fire
                </h3>
                <p className="text-xs text-[#b9b0a5] mt-0.5">
                  Convenient street parking &amp; adjacent Hearth Lane garage.
                </p>
              </div>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent('14 Hearth Lane Example City OR 97205')}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider text-[#21140e] bg-[#f28c5c] hover:bg-[#ffad82] transition-colors shrink-0"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
