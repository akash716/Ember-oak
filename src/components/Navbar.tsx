import React, { useEffect, useState } from 'react';
import { Menu, X, Flame } from 'lucide-react';

interface NavbarProps {
  onOpenReservation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenReservation }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(currentProgress);
      }
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Our Story', href: '#story' },
    { label: 'Favorites', href: '#signature' },
    { label: 'Menu', href: '#menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Visit', href: '#visit' },
  ];

  return (
    <>
      {/* Top thin ember scroll progress line */}
      <div
        className="fixed top-0 left-0 h-[2.5px] bg-gradient-to-r from-[#f28c5c] to-[#ffad82] z-50 transition-all duration-75 pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Reading progress"
      />

      {/* Main Top Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#171614]/92 backdrop-blur-md border-b border-[#45403a]/40 py-3.5 shadow-2xl shadow-black/40'
            : 'bg-transparent py-5 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#"
            className="flex items-center gap-2.5 text-2xl md:text-2xl font-editorial tracking-tight text-[#f2ece2] hover:text-[#ffad82] transition-colors whitespace-nowrap shrink-0 group"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-[#f28c5c] group-hover:scale-125 transition-transform" />
            <span className="font-medium">Ember &amp; Oak</span>
          </a>

          {/* Zone 2: Single-line Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#b9b0a5]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#f2ece2] transition-colors whitespace-nowrap shrink-0 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#f28c5c] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Action CTA & Mobile Toggle */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              onClick={onOpenReservation}
              className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#21140e] bg-[#f28c5c] hover:bg-[#ffad82] rounded-md transition-all shadow-md hover:shadow-lg hover:shadow-[#f28c5c]/20 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Reserve a Table ↗
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#b9b0a5] hover:text-[#f2ece2] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f28c5c] rounded-md"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 md:hidden bg-[#171614]/98 backdrop-blur-xl pt-24 px-8 pb-10 flex flex-col justify-between border-b border-[#45403a]/60 animate-in fade-in duration-200">
          <nav className="flex flex-col gap-6 text-lg font-editorial">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[#f2ece2] hover:text-[#f28c5c] transition-colors border-b border-[#292622] pb-3 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-xs font-sans text-[#b9b0a5]">→</span>
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-4 pt-6 border-t border-[#45403a]/40 text-xs text-[#b9b0a5]">
            <div className="flex items-center gap-2 text-[#f28c5c]">
              <Flame className="w-4 h-4" />
              <span className="font-sans font-medium uppercase tracking-wider">Hearth lit tonight · 4:00 – 10:00 pm</span>
            </div>
            <p>14 Hearth Lane, Pearl District · (555) 014-0286</p>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full py-3.5 text-center text-xs font-semibold uppercase tracking-wider text-[#21140e] bg-[#f28c5c] rounded-md"
            >
              Book Your Table Now
            </button>
          </div>
        </div>
      )}
    </>
  );
};
