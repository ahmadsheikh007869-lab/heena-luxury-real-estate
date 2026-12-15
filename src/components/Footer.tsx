import { ArrowRight, MapPin } from 'lucide-react';
import { NavView } from '../data/properties';

interface FooterProps {
  onNavigate: (view: NavView) => void;
  onOpenConsultation: (topic?: string) => void;
}

const OFFICES = [
  { city: 'Beverly Hills', address: '420 N Camden Dr, Penthouse Suite' },
  { city: 'Manhattan', address: '712 Fifth Ave, 38th Floor' },
  { city: 'Malibu', address: '23410 Civic Center Way' },
  { city: 'Miami Beach', address: '1691 Michigan Ave, Suite 500' },
];

export function Footer({ onNavigate, onOpenConsultation }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#060912] pt-16 pb-10">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-14 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex cursor-pointer items-center gap-3 text-left"
            >
              <svg
                viewBox="0 0 36 36"
                className="h-8 w-8 text-[#C8A46B]"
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
                <span className="font-serif-luxury text-xl font-medium tracking-[0.32em] text-white">
                  HEENA
                </span>
                <span className="mt-1 text-[8.5px] font-medium tracking-[0.36em] text-[#C8A46B] uppercase">
                  LUXURY ESTATES
                </span>
              </div>
            </button>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              Private architectural brokerage representing the world’s most distinctive
              coastal villas, sky penthouses, and trophy estates.
            </p>

            <button
              type="button"
              onClick={() => onOpenConsultation('Private Client Advisory')}
              className="group mt-7 inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#C8A46B] py-2.5 pl-5 pr-2.5 text-xs font-semibold text-[#0A0F1A] transition-all hover:bg-[#D8B882]"
            >
              <span>Book a Private Consultation</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#0A0F1A]/20 bg-[#0A0F1A]/10 transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3">
            <h4 className="text-[10px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
              Navigate HEENA
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="cursor-pointer transition-colors hover:text-[#D8B882]"
                >
                  Home Showcase
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('properties')}
                  className="cursor-pointer transition-colors hover:text-[#D8B882]"
                >
                  Properties &amp; Designs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('buy')}
                  className="cursor-pointer transition-colors hover:text-[#D8B882]"
                >
                  Buy &amp; Sold Portfolio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('sell')}
                  className="cursor-pointer transition-colors hover:text-[#D8B882]"
                >
                  Sell With HEENA
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="cursor-pointer transition-colors hover:text-[#D8B882]"
                >
                  About HEENA
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('resources')}
                  className="cursor-pointer transition-colors hover:text-[#D8B882]"
                >
                  Resources &amp; EMI / ROI
                </button>
              </li>
            </ul>
          </div>

          {/* Private Offices */}
          <div className="lg:col-span-5">
            <h4 className="text-[10px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
              Private Offices
            </h4>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {OFFICES.map((office) => (
                <div
                  key={office.city}
                  className="rounded-xl border border-white/8 bg-white/[0.02] p-3.5"
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-white">
                    <MapPin className="h-3.5 w-3.5 text-[#C8A46B]" />
                    <span>{office.city}</span>
                  </div>
                  <p className="mt-1 text-xs text-white/55">{office.address}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} HEENA Luxury Estates. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('sell')}
              className="cursor-pointer transition-colors hover:text-[#D8B882]"
            >
              List With HEENA
            </button>
            <button
              type="button"
              onClick={() => onOpenConsultation('Off-Market Vault Access')}
              className="cursor-pointer transition-colors hover:text-[#D8B882]"
            >
              Off-Market Dossier
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
