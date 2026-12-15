import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bath,
  BedDouble,
  Check,
  Lock,
  MapPin,
  Maximize2,
  Ruler,
  ShieldCheck,
  Unlock,
} from 'lucide-react';
import { Property, VIP_VAULT_ESTATES } from '../data/properties';
import { PropertyCard } from './PropertyCard';

type PropFilter =
  | 'All'
  | 'Modern Villas'
  | 'Sky Penthouses'
  | 'Waterfront Estates'
  | 'Custom Homes';

interface PropertiesViewProps {
  properties: Property[];
  savedIds: string[];
  initialFilter?: PropFilter;
  onToggleSave: (id: string) => void;
  onSelectProperty: (property: Property) => void;
  onOpenConsultation: (topic?: string) => void;
}

const FILTER_PILLS: PropFilter[] = [
  'All',
  'Modern Villas',
  'Sky Penthouses',
  'Waterfront Estates',
  'Custom Homes',
];

function matchesPropFilter(p: Property, filter: PropFilter): boolean {
  if (filter === 'All') return true;
  if (filter === 'Modern Villas') return p.categories.includes('Villas') || p.type === 'Modern';
  if (filter === 'Sky Penthouses')
    return p.categories.includes('Penthouses') || p.categories.includes('Apartments');
  if (filter === 'Waterfront Estates')
    return p.categories.includes('Waterfront') || p.categories.includes('Estates');
  if (filter === 'Custom Homes') return p.categories.includes('Custom Homes');
  return true;
}

export function PropertiesView({
  properties,
  savedIds,
  initialFilter = 'All',
  onToggleSave,
  onSelectProperty,
  onOpenConsultation,
}: PropertiesViewProps) {
  const [activeFilter, setActiveFilter] = useState<PropFilter>(initialFilter);
  const [unlockedVaultIds, setUnlockedVaultIds] = useState<string[]>([]);

  const filtered = useMemo(
    () => properties.filter((p) => matchesPropFilter(p, activeFilter)),
    [properties, activeFilter]
  );

  const rowCards = filtered.slice(0, 4);
  const splitFeature = filtered[4] ?? filtered[0];
  const designerShowcase = filtered.slice(0, 3);
  const panoramicBanners = filtered.slice(5, 7).length ? filtered.slice(5, 7) : filtered.slice(1, 3);

  const unlockVault = (id: string) => {
    setUnlockedVaultIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <div className="bg-gradient-to-b from-[#0A0F1A] via-[#0F1729] to-[#0A0F1A] pt-32 pb-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Page Header + Filter Pills */}
        <div className="js-reveal-up flex flex-col justify-between gap-8 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase">
              HEENA ARCHITECTURAL PORTFOLIO
            </p>
            <h1 className="font-serif-luxury mt-3 text-4xl leading-tight font-medium text-white sm:text-5xl">
              Curated Estates &amp; Architectural Designs
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
              Explore every HEENA residence—from cantilevered Pacific cliffside villas to
              high-altitude Manhattan sky penthouses—complete with full interior galleries and
              centimeter architectural specs.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTER_PILLS.map((pill) => {
              const active = activeFilter === pill;
              return (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setActiveFilter(pill)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#C8A46B] text-[#0A0F1A] shadow-[0_4px_20px_rgba(200,164,107,0.3)]'
                      : 'border border-white/15 bg-white/[0.04] text-white/75 hover:border-[#C8A46B]/50 hover:text-white'
                  }`}
                >
                  {pill}
                </button>
              );
            })}
          </div>
        </div>

        {/* 1. 4-Column Horizontal Row Layout */}
        <section className="mt-14">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold tracking-[0.22em] text-[#C8A46B] uppercase">
              Featured Selection ({filtered.length} Residences)
            </h2>
          </div>

          <div className="js-reveal-grid mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {rowCards.map((property) => (
              <div key={property.id} className="js-reveal-card">
                <PropertyCard
                  property={property}
                  isSaved={savedIds.includes(property.id)}
                  onToggleSave={onToggleSave}
                  onSelect={onSelectProperty}
                />
              </div>
            ))}
          </div>
        </section>

        {/* Feature A — VIP Off-Market Vault */}
        <section className="js-reveal-up mt-24 rounded-3xl border border-[#C8A46B]/25 bg-[#080D18]/90 p-6 shadow-[0_28px_80px_rgba(0,0,0,0.65)] sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
                <ShieldCheck className="h-4 w-4" />
                <span>VIP OFF-MARKET VAULT · PRIVATE PLACEMENT</span>
              </span>
              <h2 className="font-serif-luxury mt-2 text-3xl font-medium text-white">
                Pocket Listings &amp; Confidential Estates
              </h2>
            </div>
            <span className="text-xs text-white/55">
              Click “Unlock Private Preview” to reveal confidential valuation &amp; floor plan notes
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {VIP_VAULT_ESTATES.map((vault) => {
              const unlocked = unlockedVaultIds.includes(vault.id);
              const linkedProperty =
                properties.find((p) => p.id === vault.propertyId) ?? properties[0];

              return (
                <div
                  key={vault.id}
                  className="glass-card-subtle flex flex-col overflow-hidden rounded-2xl border border-white/12"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0F1A]">
                    <img
                      src={vault.image}
                      alt={vault.codename}
                      className={`h-full w-full object-cover transition-all duration-700 ${
                        unlocked ? 'blur-0 scale-100' : 'scale-105 brightness-75'
                      }`}
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[#C8A46B]/45 bg-[#0A0F1A]/85 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#D8B882] uppercase backdrop-blur-md">
                      {unlocked ? <Unlock className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                      <span>{unlocked ? 'Vault Unlocked' : 'Confidential'}</span>
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span className="text-[10px] font-semibold tracking-[0.18em] text-[#C8A46B] uppercase">
                        {vault.codename}
                      </span>
                      <h3 className="font-serif-luxury mt-1.5 text-xl font-medium text-white">
                        {vault.region}
                      </h3>
                      <p className="mt-1 text-xs text-white/65">{vault.architecturalClass}</p>

                      <div className="mt-4 flex items-center gap-4 border-y border-white/10 py-3 text-xs text-white/80">
                        <span>{vault.beds} Beds</span>
                        <span>{vault.baths} Baths</span>
                        <span>
                          {vault.sqftDisplay} ({vault.sqYardsDisplay})
                        </span>
                      </div>

                      {unlocked ? (
                        <div className="mt-4 space-y-2 rounded-xl border border-[#C8A46B]/30 bg-[#C8A46B]/10 p-3.5 text-xs">
                          <p className="text-base font-semibold text-[#D8B882]">
                            {vault.unlockedPrice}
                          </p>
                          <p className="text-[11px] font-medium text-white/85">
                            {vault.dimensionsSummary}
                          </p>
                          <p className="text-[11px] leading-relaxed text-white/70">
                            {vault.floorPlanNotes}
                          </p>
                        </div>
                      ) : (
                        <div className="mt-4 rounded-xl border border-white/10 bg-[#0A0F1A]/75 p-3.5 text-xs text-white/55">
                          <p className="font-semibold text-white/75">{vault.lockedPriceHint}</p>
                          <p className="mt-1 text-[11px]">
                            Private floor plans &amp; architectural dossier locked.
                          </p>
                        </div>
                      )}
                    </div>

                    {unlocked ? (
                      <button
                        type="button"
                        onClick={() => onSelectProperty(linkedProperty)}
                        className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C8A46B] py-2.5 text-xs font-semibold text-[#0A0F1A] transition-colors hover:bg-[#D8B882]"
                      >
                        <span>Inspect Full Showroom</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => unlockVault(vault.id)}
                        className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C8A46B] py-2.5 text-xs font-semibold text-[#0A0F1A] shadow-[0_6px_20px_rgba(200,164,107,0.3)] transition-colors hover:bg-[#D8B882]"
                      >
                        <Unlock className="h-3.5 w-3.5" />
                        <span>Unlock Private Preview</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 2. Side-by-Side Split Feature Row */}
        {splitFeature && (
          <section className="js-reveal-up mt-24">
            <div className="glass-panel grid grid-cols-1 overflow-hidden rounded-3xl lg:grid-cols-12">
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0A0F1A] lg:col-span-7 lg:aspect-auto">
                <img
                  src={splitFeature.image}
                  alt={splitFeature.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A46B] uppercase">
                    SIDE-BY-SIDE SPOTLIGHT · {splitFeature.propertyTypeLabel}
                  </span>
                  <h2 className="font-serif-luxury mt-2 text-3xl font-medium text-white">
                    {splitFeature.title}
                  </h2>
                  <div className="mt-1.5 flex items-center gap-1.5 text-xs text-white/70">
                    <MapPin className="h-3.5 w-3.5 text-[#C8A46B]" />
                    <span>{splitFeature.location}</span>
                  </div>
                  <p className="mt-4 text-2xl font-semibold text-[#D8B882]">
                    {splitFeature.priceDisplay}
                  </p>

                  <div className="mt-5 rounded-xl border border-white/10 bg-[#0A0F1A]/75 p-4 text-xs">
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#C8A46B] uppercase">
                      <Ruler className="h-3.5 w-3.5" />
                      <span>Dimensions (Length × Width)</span>
                    </div>
                    <p className="mt-1.5 font-semibold text-white">
                      {splitFeature.dimensions.totalHome.cm}{' '}
                      <span className="text-[#D8B882]">
                        ({splitFeature.dimensions.totalHome.ft})
                      </span>
                    </p>
                    <p className="mt-1 text-white/60">
                      {splitFeature.sqftDisplay} Sq Ft · {splitFeature.sqYardsDisplay} Sq Yd (Gaj)
                    </p>
                  </div>

                  <ul className="mt-5 space-y-2">
                    {splitFeature.highlights.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-white/75">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A46B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProperty(splitFeature)}
                  className="group mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#C8A46B] py-3.5 text-xs font-semibold text-[#0A0F1A] transition-colors hover:bg-[#D8B882]"
                >
                  <span>Inspect Residence</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* 3. Scroll-Animated Designer Showcase */}
        <section className="mt-24">
          <div className="js-reveal-up flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
                ARCHITECTURAL SERIES
              </span>
              <h2 className="font-serif-luxury mt-2 text-3xl font-medium text-white">
                Scroll-Animated Designer Showcase
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenConsultation('Custom Architectural Commission')}
              className="cursor-pointer text-xs font-semibold text-[#D8B882] hover:underline"
            >
              Commission a Custom Residence →
            </button>
          </div>

          <div className="js-reveal-grid mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {designerShowcase.map((item, idx) => (
              <div
                key={`designer-${item.id}`}
                onClick={() => onSelectProperty(item)}
                className="js-reveal-card glass-card-subtle group cursor-pointer overflow-hidden rounded-2xl p-3 transition-all duration-500 hover:-translate-y-1.5 hover:border-[#C8A46B]/45"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#0A0F1A]/85 px-3 py-1 text-[10px] font-semibold text-[#D8B882]">
                    0{idx + 1} · {item.propertyTypeLabel}
                  </span>
                </div>
                <div className="p-3 pt-4">
                  <h3 className="font-serif-luxury text-xl font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/60">
                    Living Room: {item.dimensions.livingRoom.cm} ({item.dimensions.livingRoom.ft})
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#D8B882]">{item.priceDisplay}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Extra-Large Panoramic Property Banners */}
        <section className="mt-24 space-y-16">
          {panoramicBanners.map((banner) => (
            <article key={`banner-${banner.id}`} className="js-reveal-up">
              <div
                onClick={() => onSelectProperty(banner)}
                className="group relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-3xl border border-white/12 bg-[#0F1729] shadow-[0_32px_90px_rgba(0,0,0,0.7)] lg:aspect-[21/9]"
              >
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="js-parallax-img absolute -top-[10%] left-0 h-[120%] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/75 via-transparent to-black/25" />
                <span className="absolute top-5 left-5 rounded-full border border-[#C8A46B]/45 bg-[#0A0F1A]/85 px-4 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#D8B882] uppercase backdrop-blur-md">
                  PANORAMIC RESIDENCE · {banner.location}
                </span>
              </div>

              <div className="mt-6 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
                <div>
                  <h3 className="font-serif-luxury text-3xl font-medium text-white">
                    {banner.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/65">{banner.tagline}</p>
                </div>

                <div className="flex flex-wrap items-center gap-6 text-xs text-white/80">
                  <span className="flex items-center gap-1.5">
                    <BedDouble className="h-4 w-4 text-[#C8A46B]" />
                    {banner.beds} Beds
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Bath className="h-4 w-4 text-[#C8A46B]" />
                    {banner.baths} Baths
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Maximize2 className="h-3.5 w-3.5 text-[#C8A46B]" />
                    {banner.sqftDisplay} Sq Ft ({banner.sqYardsDisplay} Gaj)
                  </span>
                  <span className="text-lg font-semibold text-[#D8B882]">
                    {banner.priceDisplay}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProperty(banner)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#C8A46B] px-5 py-2.5 font-semibold text-[#0A0F1A] transition-colors hover:bg-[#D8B882]"
                  >
                    <span>Inspect Residence</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
