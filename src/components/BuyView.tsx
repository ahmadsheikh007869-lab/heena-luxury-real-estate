import { ArrowRight, Bath, BedDouble, CheckCircle2, MapPin, Maximize2 } from 'lucide-react';
import { Property } from '../data/properties';

interface BuyViewProps {
  properties: Property[];
  onReserveProperty: (propertyId: string) => void;
  onSelectProperty: (property: Property) => void;
  onBuildCustomVilla: (propertyTitle: string) => void;
}

export function BuyView({
  properties,
  onReserveProperty,
  onSelectProperty,
  onBuildCustomVilla,
}: BuyViewProps) {
  const readyToAcquire = properties.filter(
    (p) => p.status === 'FOR SALE' || p.status === 'FOR RENT'
  );
  const soldAndAcquired = properties.filter(
    (p) => p.status === 'SOLD / PURCHASED' || p.status === 'RESERVED / PURCHASED'
  );

  return (
    <div className="bg-gradient-to-b from-[#0A0F1A] via-[#0F1729] to-[#0A0F1A] pt-32 pb-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="js-reveal-up border-b border-white/10 pb-10">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase">
            PRIVATE ACQUISITIONS
          </p>
          <h1 className="font-serif-luxury mt-3 text-4xl font-medium text-white sm:text-5xl">
            Acquire &amp; Commission Trophy Estates
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
            Reserve an available turnkey residence immediately or inspect our closed acquisitions
            portfolio to commission a custom architectural build inspired by sold estates.
          </p>
        </div>

        {/* Section 1: Ready to Acquire (Available Now) */}
        <section className="mt-14">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[10px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
                AVAILABLE NOW
              </span>
              <h2 className="font-serif-luxury mt-1.5 text-3xl font-medium text-white">
                Ready to Acquire ({readyToAcquire.length})
              </h2>
            </div>
          </div>

          <div className="js-reveal-grid mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {readyToAcquire.map((property) => (
              <article
                key={property.id}
                className="js-reveal-card glass-card-subtle flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:border-[#C8A46B]/40"
              >
                <div
                  onClick={() => onSelectProperty(property)}
                  className="relative aspect-[16/10] cursor-pointer overflow-hidden bg-[#0F1729]"
                >
                  <img
                    src={property.image}
                    alt={property.title}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#0A0F1A]/85 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-white backdrop-blur-md">
                    {property.status}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif-luxury text-xl font-medium text-white">
                        {property.title}
                      </h3>
                      <span className="text-base font-semibold text-[#D8B882]">
                        {property.priceDisplay}
                      </span>
                    </div>

                    <div className="mt-1 flex items-center gap-1.5 text-xs text-white/65">
                      <MapPin className="h-3.5 w-3.5 text-[#C8A46B]" />
                      <span>{property.location}</span>
                    </div>

                    <div className="mt-4 flex items-center gap-4 border-y border-white/10 py-3 text-xs text-white/80">
                      <span className="flex items-center gap-1">
                        <BedDouble className="h-3.5 w-3.5 text-[#C8A46B]" />
                        {property.beds} Beds
                      </span>
                      <span className="flex items-center gap-1">
                        <Bath className="h-3.5 w-4 text-[#C8A46B]" />
                        {property.baths} Baths
                      </span>
                      <span className="flex items-center gap-1">
                        <Maximize2 className="h-3 w-3 text-[#C8A46B]" />
                        {property.sqftDisplay} Sq Ft
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onReserveProperty(property.id)}
                      className="cursor-pointer rounded-full bg-[#C8A46B] px-3 py-2.5 text-xs font-semibold text-[#0A0F1A] transition-colors hover:bg-[#D8B882]"
                    >
                      Buy / Reserve Property
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectProperty(property)}
                      className="cursor-pointer rounded-full border border-white/15 bg-white/[0.04] px-3 py-2.5 text-xs font-medium text-white/85 transition-colors hover:border-[#C8A46B] hover:text-[#D8B882]"
                    >
                      Inspect Interior
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 2: Sold and Acquired Portfolio */}
        <section className="mt-24 border-t border-white/10 pt-16">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
              CLOSED PLACEMENTS &amp; RESERVATIONS
            </span>
            <h2 className="font-serif-luxury mt-1.5 text-3xl font-medium text-white">
              Sold &amp; Acquired Portfolio ({soldAndAcquired.length})
            </h2>
          </div>

          <div className="js-reveal-grid mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {soldAndAcquired.map((property) => (
              <article
                key={`sold-${property.id}`}
                className="js-reveal-card glass-card-subtle flex flex-col overflow-hidden rounded-2xl border border-[#C8A46B]/30"
              >
                <div
                  onClick={() => onSelectProperty(property)}
                  className="relative aspect-[16/10] cursor-pointer overflow-hidden bg-[#0F1729]"
                >
                  <img
                    src={property.image}
                    alt={property.title}
                    className="h-full w-full object-cover opacity-90 transition-transform duration-700 hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#C8A46B] px-3.5 py-1 text-[10px] font-bold tracking-[0.16em] text-[#0A0F1A] shadow-lg">
                    <CheckCircle2 className="h-3 w-3" />
                    <span>{property.status}</span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif-luxury text-xl font-medium text-white">
                        {property.title}
                      </h3>
                      <span className="text-sm font-semibold text-[#D8B882]">
                        {property.priceDisplay}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-white/60">{property.location}</p>
                    <p className="mt-3 rounded-xl border border-white/8 bg-[#0A0F1A]/70 p-3 text-xs leading-relaxed text-white/75">
                      {property.soldSummary ??
                        'Reserved via HEENA Private Acquisition Desk. Full bespoke architectural duplication available.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onBuildCustomVilla(`Custom Build Inspired by ${property.title}`)
                    }
                    className="group mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C8A46B]/50 bg-[#C8A46B]/12 py-2.5 text-xs font-semibold text-[#D8B882] transition-all hover:bg-[#C8A46B] hover:text-[#0A0F1A]"
                  >
                    <span>Build Similar Custom Villa</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
