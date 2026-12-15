import { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NavView } from '../data/properties';

interface NavbarProps {
  activeView: NavView;
  onNavigate: (view: NavView) => void;
  onOpenConsultation: (topic?: string) => void;
}

const NAV_ITEMS: { id: NavView; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'properties', label: 'Properties' },
  { id: 'buy', label: 'Buy' },
  { id: 'sell', label: 'Sell' },
  { id: 'about', label: 'About' },
  { id: 'resources', label: 'Resources' },
];

export function Navbar({ activeView, onNavigate, onOpenConsultation }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelect = (view: NavView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled || activeView !== 'home'
          ? 'bg-[#0A0F1A]/88 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.5)]'
          : 'bg-gradient-to-b from-[#0A0F1A]/78 via-[#0A0F1A]/35 to-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Left: Minimalist Gold Geometric H Emblem + HEENA LUXURY ESTATES */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="group flex cursor-pointer items-center gap-3 text-left focus:outline-none"
          aria-label="HEENA Luxury Estates Home"
        >
          <svg
            viewBox="0 0 36 36"
            className="h-8 w-8 shrink-0 text-[#C8A46B] transition-transform duration-300 group-hover:scale-105"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7 5V31M11 5V31M25 5V31M29 5V31"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M7 18H29M11 15.5H25"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <div className="flex flex-col leading-none">
            <span className="font-serif-luxury text-[20px] font-medium tracking-[0.32em] text-white">
              HEENA
            </span>
            <span className="mt-1 text-[8.5px] font-medium tracking-[0.36em] text-[#C8A46B]/85 uppercase">
              LUXURY ESTATES
            </span>
          </div>
        </button>

        {/* Center: Persistent View Navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative cursor-pointer py-1 text-[13px] font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-[#D8B882]'
                    : 'text-white/80 hover:text-[#D8B882]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <span className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#C8A46B]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Book a Consultation Pill CTA */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenConsultation('Private Client Advisory')}
            className="group hidden cursor-pointer items-center gap-3 rounded-full bg-[#C8A46B] py-2 pl-5 pr-2 text-[13px] font-semibold text-[#0A0F1A] shadow-[0_4px_24px_rgba(200,164,107,0.28)] transition-all duration-300 hover:bg-[#D8B882] hover:shadow-[0_6px_28px_rgba(216,184,130,0.4)] sm:inline-flex"
          >
            <span>Book a Consultation</span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#0A0F1A]/25 bg-[#0A0F1A]/10 transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0A0F1A]/95 px-6 py-6 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center justify-between border-b border-white/5 py-2 text-left text-base font-medium transition-colors ${
                    isActive ? 'text-[#D8B882]' : 'text-white/85 hover:text-[#D8B882]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#C8A46B]" />}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConsultation('Private Client Advisory');
              }}
              className="mt-2 inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C8A46B] px-6 py-3 text-sm font-semibold text-[#0A0F1A] transition-colors hover:bg-[#D8B882]"
            >
              <span>Book a Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
