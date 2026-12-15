import { ArrowRight, Check, MapPin } from 'lucide-react';
import { Property } from '../data/properties';
interface ZigZagShowcasesProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
}

const SHOWCASE_IDS = ['oceanfront-villa', 'harborfront-manor', 'desert-modern'] as const;

export function ZigZagShowcases({ properties, onSelectProperty }: ZigZagShowcasesProps) {
  const showcaseProperties = SHOWCASE_IDS.map((id) =>
    properties.find((p) => p.id === id)
  ).filter((p): p is Property => Boolean(p));

  return (
    <section
      id="showcases"
      className="mx-auto max-w-[1380px] scroll-mt-24 px-5 py-16 sm:px-8 lg:px-12 lg:py-24"
    >
      {/* Section Header */}
      <div className="js-reveal-up max-w-2xl">
        <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase">
          ARCHITECTURAL MONOGRAPHS
        </p>
        <h2 className="font-serif-luxury mt-3 text-3xl leading-[1.15] font-medium text-white sm:text-4xl lg:text-[44px]">
          Residences conceived as living sculptures.
        </h2>
      </div>

      {/* 3 Alternating Zig-Zag Split Showcase Rows */}
      <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
        {showcaseProperties.map((property, index) => {
          const isReversed = index % 2 === 1;
          return (
            <article
              key={property.id}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              {/* Image Column */}
              <div
                className={`${
                  isReversed ? 'lg:order-2 js-reveal-right' : 'lg:order-1 js-reveal-left'
                } lg:col-span-7`}
              >
                <div
                  onClick={() => onSelectProperty(property)}
                  className="group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#0F1729] shadow-[0_28px_72px_rgba(0,0,0,0.65)]"
                >
                  <img
                    src={property.image}
                    alt={`${property.title} in ${property.location}`}
                    loading="lazy"
                    className="js-parallax-img absolute -top-[10%] left-0 h-[120%] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/75 via-transparent to-black/20" />

                  <div className="absolute bottom-5 left-5 flex items-center gap-3">
                    <span className="rounded-full border border-white/15 bg-[#0A0F1A]/80 px-3.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#D8B882] uppercase backdrop-blur-md">
                      0{index + 1} · {property.propertyTypeLabel}
                    </span>
                    <span className="rounded-full border border-white/15 bg-[#0A0F1A]/75 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
                      {property.priceDisplay}
                    </span>
                  </div>
                </div>
              </div>

              {/* Narrative & Specs Column */}
              <div
                className={`${
                  isReversed ? 'lg:order-1 js-reveal-left' : 'lg:order-2 js-reveal-right'
                } lg:col-span-5`}
              >
                <span className="text-[10px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
                  {property.propertyTypeLabel}
                </span>

                <h3 className="font-serif-luxury mt-2.5 text-3xl font-medium text-white sm:text-4xl">
                  {property.title}
                </h3>

                <div className="mt-2.5 flex items-center gap-1.5 text-sm text-white/70">
                  <MapPin className="h-4 w-4 text-[#C8A46B]" />
                  <span>{property.location}</span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                  {property.description}
                </p>

                {/* Dimensions & Specs Strip */}
                <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-[#101829]/75 p-4">
                  <div>
                    <span className="block text-[10px] tracking-[0.16em] text-white/45 uppercase">
                      Living Area
                    </span>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {property.sqftDisplay} Sq Ft
                    </p>
                    <p className="text-[11px] text-[#C8A46B]">
                      {property.sqYardsDisplay} Sq Yd (Gaj)
                    </p>
                  </div>

                  <div className="border-x border-white/10 px-3">
                    <span className="block text-[10px] tracking-[0.16em] text-white/45 uppercase">
                      Suite Plan
                    </span>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {property.beds} Beds · {property.baths} Baths
                    </p>
                  </div>

                  <div className="pl-2">
                    <span className="block text-[10px] tracking-[0.16em] text-white/45 uppercase">
                      Parcel
                    </span>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {property.lotSize}
                    </p>
                  </div>
                </div>

                {/* Key Highlights */}
                <ul className="mt-5 space-y-2">
                  {property.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs text-white/75 sm:text-[13px]">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A46B]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectProperty(property)}
                  className="group mt-7 inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#C8A46B] py-2.5 pl-6 pr-2.5 text-xs font-semibold tracking-wide text-[#0A0F1A] shadow-[0_8px_28px_rgba(200,164,107,0.28)] transition-all duration-300 hover:bg-[#D8B882]"
                >
                  <span>View Full Gallery &amp; Details</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#0A0F1A]/20 bg-[#0A0F1A]/10 transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
