import { ArrowRight, Award, Building2, Home, Landmark, MapPinned, Star, Store, Users } from 'lucide-react';
import { CatalogCategory } from '../data/properties';

interface StatsAndCategorySectionProps {
  onSelectCategory: (category: CatalogCategory) => void;
}

const TRUST_STATS = [
  { icon: Users, value: '10,000+', label: 'Happy Clients' },
  { icon: Building2, value: '5,000+', label: 'Properties Sold' },
  { icon: Award, value: '15+', label: 'Years of Excellence' },
  { icon: Star, value: '4.9/5', label: 'Client Rating' },
];

const DISCOVER_CATEGORIES: { label: CatalogCategory; icon: typeof Home }[] = [
  { label: 'Villas', icon: Home },
  { label: 'Apartments', icon: Building2 },
  { label: 'New Developments', icon: Landmark },
  { label: 'Commercial', icon: Store },
  { label: 'Communities', icon: MapPinned },
];

export function StatsAndCategorySection({ onSelectCategory }: StatsAndCategorySectionProps) {
  return (
    <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
      {/* SECTION B — Trust and Track Record Stats Bar */}
      <section aria-label="Track Record and Trust Metrics" className="js-reveal-up pt-10 pb-8">
        <div className="glass-panel grid grid-cols-2 gap-6 rounded-2xl p-6 sm:p-8 lg:grid-cols-4 lg:gap-0">
          {TRUST_STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`flex items-center gap-4 ${
                  idx > 0 ? 'lg:border-l lg:border-white/10 lg:pl-8' : ''
                }`}
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C8A46B]/30 bg-[#C8A46B]/10 text-[#C8A46B]">
                  <Icon className="h-5 w-5 stroke-[1.6]" />
                </div>
                <div>
                  <p className="font-serif-luxury text-2xl font-medium tracking-tight text-white sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-white/60">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SECTION C — Discover by Category ("Find Your Ideal Property") */}
      <section
        aria-label="Discover by Property Category"
        className="py-20 lg:py-24"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="js-reveal-left lg:col-span-4">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase">
              DISCOVER BY CATEGORY
            </p>
            <h2 className="font-serif-luxury mt-3 text-3xl leading-[1.15] font-medium text-white sm:text-4xl">
              Find Your Ideal Property
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/65">
              Explore architectural villas, sky residences, off-market developments, and private
              gated communities curated across prime destinations.
            </p>
          </div>

          <div className="js-reveal-grid grid grid-cols-2 gap-4 sm:grid-cols-3 lg:col-span-8 lg:grid-cols-5">
            {DISCOVER_CATEGORIES.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onSelectCategory(item.label)}
                  className="js-reveal-card glass-card-subtle group flex cursor-pointer flex-col items-start justify-between rounded-2xl p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A46B]/45 hover:shadow-[0_18px_45px_rgba(0,0,0,0.5)]"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C8A46B]/30 bg-[#C8A46B]/10 text-[#C8A46B] transition-colors group-hover:bg-[#C8A46B] group-hover:text-[#0A0F1A]">
                    <Icon className="h-4.5 w-4.5 stroke-[1.6]" />
                  </div>

                  <div className="mt-6 w-full">
                    <span className="block text-sm font-semibold text-white transition-colors group-hover:text-[#D8B882]">
                      {item.label}
                    </span>
                    <span className="mt-2 inline-flex items-center gap-1 text-[11px] text-white/50 group-hover:text-[#C8A46B]">
                      <span>Explore</span>
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
