import { Bath, BedDouble, Heart, MapPin, Maximize2 } from 'lucide-react';
import { Property } from '../data/properties';

interface PropertyCardProps {
  property: Property;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelect: (property: Property) => void;
}

export function PropertyCard({
  property,
  isSaved,
  onToggleSave,
  onSelect,
}: PropertyCardProps) {
  return (
    <article
      onClick={() => onSelect(property)}
      className="glass-card-subtle group flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A46B]/35 hover:shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
    >
      {/* Image Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0F1729]">
        <img
          src={property.image}
          alt={`${property.title} in ${property.location}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C121E]/70 via-transparent to-black/25" />

        {/* Top-left Status Badge */}
        <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#0A0F1A]/75 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-white/95 backdrop-blur-md">
          {property.status}
        </span>

        {/* Top-right Interactive Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSave(property.id);
          }}
          aria-label={isSaved ? `Remove ${property.title} from saved` : `Save ${property.title}`}
          className={`absolute top-3 right-3 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 ${
            isSaved
              ? 'border-[#C8A46B] bg-[#C8A46B] text-[#0A0F1A]'
              : 'border-white/20 bg-[#0A0F1A]/55 text-white/85 hover:border-[#C8A46B]/60 hover:text-[#D8B882]'
          }`}
        >
          <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[17px] font-semibold tracking-tight text-white transition-colors group-hover:text-[#D8B882]">
          {property.title}
        </h3>

        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-white/60">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C8A46B]" />
          <span>{property.location}</span>
        </div>

        {/* Spec Row */}
        <div className="mt-5 grid grid-cols-3 gap-2 border-b border-white/10 pb-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-white/90">
              <BedDouble className="h-3.5 w-3.5 text-white/50" />
              <span>{property.beds}</span>
            </div>
            <span className="mt-0.5 block text-[11px] text-white/45">Beds</span>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-white/90">
              <Bath className="h-3.5 w-3.5 text-white/50" />
              <span>{property.baths}</span>
            </div>
            <span className="mt-0.5 block text-[11px] text-white/45">Baths</span>
          </div>

          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-white/90">
              <Maximize2 className="h-3 w-3 text-white/50" />
              <span>{property.sqftDisplay}</span>
            </div>
            <span className="mt-0.5 block text-[11px] text-white/45">Sq Ft</span>
          </div>
        </div>

        {/* Price */}
        <div className="mt-4 flex items-center justify-between">
          <p className="text-[17px] font-semibold tracking-tight text-white">
            {property.priceDisplay}
          </p>
          <span className="text-[11px] font-medium tracking-wider text-[#C8A46B] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            Details →
          </span>
        </div>
      </div>
    </article>
  );
}
