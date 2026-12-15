import { ChevronDown, Search } from 'lucide-react';
import { LOCATIONS, PRICE_RANGES, PROPERTY_TYPES } from '../data/properties';

export interface SearchFilters {
  location: string;
  propertyType: string;
  priceRange: string;
}

interface SearchFilterBarProps {
  filters: SearchFilters;
  onChange: (next: SearchFilters) => void;
  onSearch: () => void;
}

export function SearchFilterBar({ filters, onChange, onSearch }: SearchFilterBarProps) {
  return (
    <section
      aria-label="Property Search Filters"
      className="js-reveal-up relative z-30 mx-auto -mt-2 max-w-[1380px] px-5 pt-10 sm:px-8 lg:px-12"
    >
      <div className="glass-panel flex flex-col items-stretch justify-between gap-4 rounded-2xl p-3.5 shadow-[0_24px_64px_rgba(0,0,0,0.65)] lg:flex-row lg:items-center lg:gap-0 lg:rounded-full lg:py-3 lg:pl-5 lg:pr-3">
        {/* Filter Dropdowns */}
        <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-0">
          {/* Location */}
          <div className="flex items-center gap-3.5 px-2 lg:border-r lg:border-white/10 lg:pr-6">
            <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 sm:flex">
              <Search className="h-4 w-4" />
            </div>
            <div className="relative flex-1">
              <label
                htmlFor="filter-location"
                className="block text-[10px] font-semibold tracking-[0.18em] text-[#C8A46B] uppercase"
              >
                Location
              </label>
              <div className="relative mt-0.5 flex items-center">
                <select
                  id="filter-location"
                  value={filters.location}
                  onChange={(e) => onChange({ ...filters, location: e.target.value })}
                  className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-sm font-medium text-white focus:outline-none"
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-0 h-4 w-4 text-white/50" />
              </div>
            </div>
          </div>

          {/* Property Type */}
          <div className="px-2 lg:border-r lg:border-white/10 lg:px-8">
            <label
              htmlFor="filter-type"
              className="block text-[10px] font-semibold tracking-[0.18em] text-[#C8A46B] uppercase"
            >
              Property Type
            </label>
            <div className="relative mt-0.5 flex items-center">
              <select
                id="filter-type"
                value={filters.propertyType}
                onChange={(e) => onChange({ ...filters, propertyType: e.target.value })}
                className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-sm font-medium text-white focus:outline-none"
              >
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-0 h-4 w-4 text-white/50" />
            </div>
          </div>

          {/* Price Range */}
          <div className="px-2 lg:px-8">
            <label
              htmlFor="filter-price"
              className="block text-[10px] font-semibold tracking-[0.18em] text-[#C8A46B] uppercase"
            >
              Price Range
            </label>
            <div className="relative mt-0.5 flex items-center">
              <select
                id="filter-price"
                value={filters.priceRange}
                onChange={(e) => onChange({ ...filters, priceRange: e.target.value })}
                className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-sm font-medium text-white focus:outline-none"
              >
                {PRICE_RANGES.map((range) => (
                  <option key={range} value={range}>
                    {range}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-0 h-4 w-4 text-white/50" />
            </div>
          </div>
        </div>

        {/* Search Button */}
        <button
          type="button"
          onClick={onSearch}
          className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#C8A46B] px-7 py-3.5 text-sm font-semibold text-[#0A0F1A] shadow-[0_6px_24px_rgba(200,164,107,0.28)] transition-all duration-300 hover:bg-[#D8B882] hover:shadow-[0_8px_32px_rgba(216,184,130,0.42)] lg:ml-4"
        >
          <span>Search Properties</span>
          <Search className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
