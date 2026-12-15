import { ArrowRight, RotateCcw } from 'lucide-react';
import { Property } from '../data/properties';
import { PropertyCard } from './PropertyCard';

interface FeaturedPropertiesProps {
  properties: Property[];
  totalAvailable: number;
  currentPage: number;
  totalPages: number;
  hasActiveFilters: boolean;
  savedIds: string[];
  onPageChange: (page: number) => void;
  onOpenCatalog: () => void;
  onResetFilters: () => void;
  onToggleSave: (id: string) => void;
  onSelectProperty: (property: Property) => void;
}

export function FeaturedProperties({
  properties,
  totalAvailable,
  currentPage,
  totalPages,
  hasActiveFilters,
  savedIds,
  onPageChange,
  onOpenCatalog,
  onResetFilters,
  onToggleSave,
  onSelectProperty,
}: FeaturedPropertiesProps) {
  return (
    <section
      id="properties"
      className="mx-auto max-w-[1380px] scroll-mt-24 px-5 pt-16 pb-12 sm:px-8 lg:px-12"
    >
      {/* Header Row */}
      <div className="js-reveal-up flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
            FEATURED PROPERTIES
          </p>
          <h2 className="font-serif-luxury mt-3 text-3xl leading-[1.15] font-medium tracking-tight text-white sm:text-4xl lg:text-[42px]">
            Exceptional homes.
            <br />
            Extraordinary lifestyles.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white/75 transition-colors hover:border-[#C8A46B]/50 hover:text-[#D8B882]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Filters ({totalAvailable})</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenCatalog}
            className="group inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-white/85 transition-colors hover:text-[#D8B882]"
          >
            <span>View all properties</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* 4-Column Property Cards Grid */}
      {properties.length > 0 ? (
        <div className="js-reveal-grid mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {properties.map((property) => (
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
      ) : (
        <div className="glass-card-subtle mt-10 flex flex-col items-center justify-center rounded-2xl px-6 py-16 text-center">
          <p className="font-serif-luxury text-2xl text-white">
            No residences match this exact criteria.
          </p>
          <p className="mt-2 max-w-md text-sm text-white/60">
            Broaden your location, property type, or price range to explore our complete private collection.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#C8A46B] px-6 py-2.5 text-sm font-semibold text-[#0A0F1A] transition-colors hover:bg-[#D8B882]"
          >
            <span>Show All Residences</span>
          </button>
        </div>
      )}

      {/* Interactive Carousel Indicator Dots */}
      {totalPages > 1 && (
        <div
          className="mt-9 flex items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Property Carousel Pages"
        >
          {Array.from({ length: totalPages }).map((_, idx) => {
            const active = idx === currentPage;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`View property set ${idx + 1}`}
                onClick={() => onPageChange(idx)}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  active
                    ? 'w-8 bg-[#C8A46B]'
                    : 'w-2 bg-white/20 hover:bg-white/45'
                }`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
