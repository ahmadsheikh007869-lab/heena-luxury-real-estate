import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bath,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  Expand,
  Layers,
  MapPin,
  Maximize2,
  Ruler,
  Sun,
} from 'lucide-react';
import { CURATED_SPACES, GallerySlide, Property } from '../data/properties';
import { LightboxModal } from './LightboxModal';

interface CuratedSpacesStripProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  onExploreMatchingHomes: () => void;
}

export function CuratedSpacesStrip({
  properties,
  onSelectProperty,
  onExploreMatchingHomes,
}: CuratedSpacesStripProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);

  const activeSpace = CURATED_SPACES[selectedIndex];

  // Gentle auto-scroll on the horizontal circular strip, pausing on hover
  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;

    let rafId: number;
    let lastTs: number | null = null;
    let direction = 1;

    const tick = (ts: number) => {
      if (lastTs !== null && !isHovered && !lightboxOpen) {
        const dt = (ts - lastTs) / 1000;
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 10) {
          el.scrollLeft += direction * dt * 26;
          if (el.scrollLeft >= maxScroll - 1) direction = -1;
          else if (el.scrollLeft <= 1) direction = 1;
        }
      }
      lastTs = ts;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isHovered, lightboxOpen]);

  const scrollStrip = (delta: number) => {
    stripRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const relatedProperties = activeSpace.relatedPropertyIds
    .map((id) => properties.find((p) => p.id === id))
    .filter((p): p is Property => Boolean(p));

  const lightboxSlides: GallerySlide[] = CURATED_SPACES.map((space) => ({
    url: space.image,
    label: space.title,
    shortLabel: space.title,
  }));

  return (
    <section
      id="curated-spaces"
      className="mx-auto max-w-[1380px] scroll-mt-24 px-5 py-24 sm:px-8 lg:px-12 lg:py-28"
    >
      {/* Header + Slide Arrows */}
      <div className="js-reveal-up flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase">
            ARCHITECTURAL DETAIL GALLERY
          </p>
          <h2 className="font-serif-luxury mt-3 text-3xl leading-[1.15] font-medium text-white sm:text-4xl lg:text-[42px]">
            CURATED ARCHITECTURAL SPACES — EXPLORE EVERY DETAIL
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollStrip(-280)}
            aria-label="Scroll circular spaces left"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C8A46B]/40 bg-[#C8A46B]/10 text-[#D8B882] transition-all hover:bg-[#C8A46B] hover:text-[#0A0F1A]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollStrip(280)}
            aria-label="Scroll circular spaces right"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C8A46B]/40 bg-[#C8A46B]/10 text-[#D8B882] transition-all hover:bg-[#C8A46B] hover:text-[#0A0F1A]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* TOP HORIZONTAL CIRCULAR THUMBNAIL LINE */}
      <div
        ref={stripRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="js-reveal-up mt-10 flex items-center gap-6 overflow-x-auto rounded-2xl border border-white/10 bg-[#0D1424]/70 px-6 py-5 backdrop-blur-md"
      >
        {CURATED_SPACES.map((space, idx) => {
          const active = idx === selectedIndex;
          return (
            <button
              key={space.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="group flex shrink-0 cursor-pointer flex-col items-center gap-2.5 text-center focus:outline-none"
            >
              <div
                className={`relative h-20 w-20 overflow-hidden rounded-full border-2 p-0.5 transition-all duration-300 sm:h-24 sm:w-24 ${
                  active
                    ? 'scale-105 border-[#C8A46B] shadow-[0_0_28px_rgba(200,164,107,0.5)]'
                    : 'border-white/15 opacity-75 group-hover:border-[#C8A46B]/60 group-hover:opacity-100'
                }`}
              >
                <img
                  src={space.image}
                  alt={space.title}
                  className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <span
                className={`text-xs font-medium whitespace-nowrap transition-colors ${
                  active ? 'text-[#D8B882]' : 'text-white/70 group-hover:text-white'
                }`}
              >
                {space.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* LARGE SIDE-BY-SIDE PREVIEW + WRITTEN DETAILS */}
      <div className="js-reveal-up glass-panel mt-8 grid grid-cols-1 overflow-hidden rounded-3xl shadow-[0_28px_80px_rgba(0,0,0,0.65)] lg:grid-cols-12">
        {/* Left: Large Architectural Photo + Fullscreen View Button */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0F1A] lg:col-span-7 lg:aspect-auto lg:min-h-[440px]">
          <img
            key={activeSpace.id}
            src={activeSpace.image}
            alt={activeSpace.title}
            className="h-full w-full object-cover transition-all duration-500"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/80 via-transparent to-black/25" />

          <span className="absolute top-5 left-5 rounded-full border border-[#C8A46B]/45 bg-[#0A0F1A]/85 px-4 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#D8B882] uppercase backdrop-blur-md">
            {activeSpace.category}
          </span>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="absolute right-5 bottom-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#C8A46B] px-5 py-2.5 text-xs font-semibold text-[#0A0F1A] shadow-[0_8px_28px_rgba(200,164,107,0.35)] transition-all hover:bg-[#D8B882]"
          >
            <Expand className="h-3.5 w-3.5" />
            <span>Fullscreen View</span>
          </button>
        </div>

        {/* Right: Structured Editorial Details */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A46B] uppercase">
              {activeSpace.style}
            </span>
            <h3 className="font-serif-luxury mt-2 text-3xl font-medium text-white">
              {activeSpace.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              {activeSpace.description}
            </p>

            <div className="mt-6 space-y-3.5 border-y border-white/10 py-5 text-xs">
              <div className="flex items-start gap-3">
                <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A46B]" />
                <div>
                  <span className="block text-[10px] tracking-[0.16em] text-white/45 uppercase">
                    Dimensions (cm / ft)
                  </span>
                  <span className="mt-0.5 block font-semibold text-white">
                    {activeSpace.dimensionsCm} ·{' '}
                    <span className="text-[#D8B882]">{activeSpace.dimensionsFt}</span>
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A46B]" />
                <div>
                  <span className="block text-[10px] tracking-[0.16em] text-white/45 uppercase">
                    Materials Used
                  </span>
                  <span className="mt-0.5 block text-white/85">{activeSpace.materials}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Sun className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A46B]" />
                <div>
                  <span className="block text-[10px] tracking-[0.16em] text-white/45 uppercase">
                    Lighting Design
                  </span>
                  <span className="mt-0.5 block text-white/85">{activeSpace.lightingDesign}</span>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onExploreMatchingHomes}
            className="group mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#C8A46B] py-3.5 text-xs font-semibold text-[#0A0F1A] shadow-[0_6px_24px_rgba(200,164,107,0.3)] transition-all hover:bg-[#D8B882]"
          >
            <span>Explore Matching Homes</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>

      {/* RELATED RESIDENCES AND SPACES INSPIRED BY YOUR SELECTION */}
      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-semibold tracking-[0.2em] text-[#C8A46B] uppercase">
            Related Residences &amp; Spaces Inspired by “{activeSpace.title}”
          </h4>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
          {relatedProperties.map((property) => (
            <article
              key={`${activeSpace.id}-${property.id}`}
              onClick={() => onSelectProperty(property)}
              className="glass-card-subtle group flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A46B]/40"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F1729]">
                <img
                  src={property.image}
                  alt={property.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#0A0F1A]/80 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-white backdrop-blur-md">
                  {property.status}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h5 className="font-serif-luxury text-xl font-medium text-white group-hover:text-[#D8B882]">
                    {property.title}
                  </h5>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-white/60">
                    <MapPin className="h-3.5 w-3.5 text-[#C8A46B]" />
                    <span>{property.location}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-xs text-white/80">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <BedDouble className="h-3.5 w-3.5 text-[#C8A46B]" />
                      {property.beds}
                    </span>
                    <span className="flex items-center gap-1">
                      <Bath className="h-3.5 w-3.5 text-[#C8A46B]" />
                      {property.baths}
                    </span>
                    <span className="flex items-center gap-1">
                      <Maximize2 className="h-3 w-3 text-[#C8A46B]" />
                      {property.sqftDisplay} Sq Ft
                    </span>
                  </div>
                  <span className="font-semibold text-[#D8B882]">{property.priceDisplay}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <LightboxModal
        slides={lightboxSlides}
        initialIndex={selectedIndex}
        title={activeSpace.title}
        isOpen={lightboxOpen}
        onIndexChange={(idx) => setSelectedIndex(idx)}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
