import { useState } from 'react';
import { CheckCircle2, PlusCircle } from 'lucide-react';
import { Property, PropertyType } from '../data/properties';
import { PropertyCard } from './PropertyCard';

interface SellViewProps {
  properties: Property[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectProperty: (property: Property) => void;
  onAddListing: (newProperty: Property) => void;
}

const DEFAULT_IMAGE_BY_TYPE: Record<PropertyType, string> = {
  Villa: '/images/oceanfront-villa.jpg',
  Penthouse: '/images/skyline-penthouse.jpg',
  Estate: '/images/cantilever-front.jpg',
  Retreat: '/images/lakeside-retreat.jpg',
  Modern: '/images/desert-modern.jpg',
};

export function SellView({
  properties,
  savedIds,
  onToggleSave,
  onSelectProperty,
  onAddListing,
}: SellViewProps) {
  const [title, setTitle] = useState('');
  const [propertyType, setPropertyType] = useState<PropertyType>('Villa');
  const [location, setLocation] = useState('');
  const [lengthWidthFt, setLengthWidthFt] = useState('110 ft × 65 ft');
  const [lengthWidthCm, setLengthWidthCm] = useState('3,350 cm × 1,980 cm');
  const [totalSqft, setTotalSqft] = useState('6400');
  const [askingPrice, setAskingPrice] = useState('9850000');
  const [contactDetails, setContactDetails] = useState('');
  const [submittedTitle, setSubmittedTitle] = useState<string | null>(null);

  const activeForSale = properties.filter((p) => p.status === 'FOR SALE');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !location.trim() || !contactDetails.trim()) return;

    const numericPrice = Math.max(500000, Number(askingPrice) || 5000000);
    const numericSqft = Math.max(1000, Number(totalSqft) || 5000);
    const sqYards = Math.round(numericSqft / 9);
    const imageUrl = DEFAULT_IMAGE_BY_TYPE[propertyType];

    const created: Property = {
      id: `seller-${Date.now()}`,
      title: title.trim(),
      location: location.trim(),
      status: 'FOR SALE',
      type: propertyType,
      propertyTypeLabel: `Owner Listed ${propertyType}`,
      categories: [
        propertyType === 'Penthouse' ? 'Penthouses' : propertyType === 'Estate' ? 'Estates' : 'Villas',
      ],
      price: numericPrice,
      priceDisplay: `$${numericPrice.toLocaleString()}`,
      beds: 5,
      baths: 5.5,
      sqft: numericSqft,
      sqftDisplay: numericSqft.toLocaleString(),
      sqYardsDisplay: sqYards.toLocaleString(),
      image: imageUrl,
      gallery: [
        { url: imageUrl, label: '01 / Exterior View', shortLabel: 'Exterior View' },
        { url: '/images/double-living.jpg', label: '02 / Grand Living Room', shortLabel: 'Living Room' },
        { url: '/images/master-suite.jpg', label: '03 / Master Bedroom', shortLabel: 'Master Bedroom' },
        { url: '/images/designer-kitchen.jpg', label: '04 / Designer Kitchen', shortLabel: 'Designer Kitchen' },
        { url: '/images/pool-terrace.jpg', label: '05 / Luxury Washroom', shortLabel: 'Washroom & Spa' },
        { url: '/images/tropical-courtyard.jpg', label: '06 / Garden & Pool', shortLabel: 'Garden & Pool' },
      ],
      dimensions: {
        totalHome: { cm: lengthWidthCm, ft: lengthWidthFt },
        livingRoom: { cm: '860 cm × 620 cm', ft: '28.2 ft × 20.3 ft' },
        designerKitchen: { cm: '550 cm × 420 cm', ft: '18.0 ft × 13.8 ft' },
        masterBedroom: { cm: '680 cm × 510 cm', ft: '22.3 ft × 16.7 ft' },
        luxuryWashroom: { cm: '400 cm × 290 cm', ft: '13.1 ft × 9.5 ft' },
        ceilingHeight: { cm: '380 cm', ft: '12.5 ft' },
      },
      materials: [
        'Honed Architectural Limestone',
        'Smoked Burmese Teakwood',
        'Brushed Champagne Brass',
        'Triple-Glazed Acoustic Glass',
      ],
      tagline: `Private owner-represented ${propertyType.toLowerCase()} in ${location.trim()}.`,
      description: `Newly listed private architectural residence spanning ${numericSqft.toLocaleString()} Sq Ft (${lengthWidthFt} / ${lengthWidthCm}) in ${location.trim()}. Represented through HEENA Private Client Placement (${contactDetails.trim()}).`,
      neighborhood: `Prime residential enclave in ${location.trim()}.`,
      highlights: [
        `Total footprint: ${lengthWidthFt} (${lengthWidthCm})`,
        `${numericSqft.toLocaleString()} Sq Ft (${sqYards.toLocaleString()} Sq Yd / Gaj)`,
        'Available for private vetted buyer showings via HEENA Concierge',
      ],
      yearBuilt: 2025,
      lotSize: `${lengthWidthFt}`,
    };

    onAddListing(created);
    setSubmittedTitle(created.title);
    setTitle('');
    setLocation('');
    setContactDetails('');
  };

  return (
    <div className="bg-gradient-to-b from-[#0A0F1A] via-[#0F1729] to-[#0A0F1A] pt-32 pb-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="js-reveal-up border-b border-white/10 pb-10">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase">
            SELLER REPRESENTATION PORTAL
          </p>
          <h1 className="font-serif-luxury mt-3 text-4xl font-medium text-white sm:text-5xl">
            List Your Residence With HEENA
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
            Submit your property dossier directly into our active luxury showcase or browse
            current For-Sale architectural residences positioned across global markets.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Left: List Your Property For Sale Form */}
          <div className="js-reveal-left lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6 shadow-[0_24px_70px_rgba(0,0,0,0.65)] sm:p-8">
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#C8A46B] uppercase">
                <PlusCircle className="h-4 w-4" />
                <span>List Your Property For Sale</span>
              </div>
              <h2 className="font-serif-luxury mt-2 text-2xl font-medium text-white">
                Seller Submission Portal
              </h2>

              {submittedTitle && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#C8A46B]/40 bg-[#C8A46B]/12 p-3.5 text-xs text-white">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A46B]" />
                  <span>
                    <strong className="text-[#D8B882]">{submittedTitle}</strong> has been added
                    live to the Active For-Sale Listings showcase.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-white/75">
                    Property Title
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Crestview Limestone Villa"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0A0F1A]/80 px-4 py-2.5 text-sm text-white placeholder-white/35 focus:border-[#C8A46B] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-white/75">
                      Property Type
                    </label>
                    <select
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value as PropertyType)}
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0A0F1A]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#C8A46B] focus:outline-none"
                    >
                      <option value="Villa">Villa</option>
                      <option value="Penthouse">Penthouse</option>
                      <option value="Estate">Estate</option>
                      <option value="Retreat">Retreat</option>
                      <option value="Modern">Modern</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white/75">
                      Location
                    </label>
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Bel Air, CA"
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0A0F1A]/80 px-3.5 py-2.5 text-sm text-white placeholder-white/35 focus:border-[#C8A46B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-white/75">
                      Length × Width (ft)
                    </label>
                    <input
                      type="text"
                      required
                      value={lengthWidthFt}
                      onChange={(e) => setLengthWidthFt(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0A0F1A]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#C8A46B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white/75">
                      Length × Width (cm)
                    </label>
                    <input
                      type="text"
                      required
                      value={lengthWidthCm}
                      onChange={(e) => setLengthWidthCm(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0A0F1A]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#C8A46B] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-white/75">
                      Total Area (Sq Ft)
                    </label>
                    <input
                      type="number"
                      min={500}
                      required
                      value={totalSqft}
                      onChange={(e) => setTotalSqft(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0A0F1A]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#C8A46B] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white/75">
                      Asking Price (USD)
                    </label>
                    <input
                      type="number"
                      min={100000}
                      step={50000}
                      required
                      value={askingPrice}
                      onChange={(e) => setAskingPrice(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0A0F1A]/80 px-3.5 py-2.5 text-sm text-white focus:border-[#C8A46B] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/75">
                    Owner Contact Details (Name &amp; Phone / Email)
                  </label>
                  <input
                    type="text"
                    required
                    value={contactDetails}
                    onChange={(e) => setContactDetails(e.target.value)}
                    placeholder="e.g. Sophia Laurent · +1 (310) 555-0148"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0A0F1A]/80 px-3.5 py-2.5 text-sm text-white placeholder-white/35 focus:border-[#C8A46B] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full cursor-pointer rounded-full bg-[#C8A46B] py-3.5 text-sm font-semibold text-[#0A0F1A] shadow-[0_8px_28px_rgba(200,164,107,0.3)] transition-all hover:bg-[#D8B882]"
                >
                  Publish to Active For-Sale Showcase
                </button>
              </form>
            </div>
          </div>

          {/* Right: Active For-Sale Listings */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-luxury text-2xl font-medium text-white sm:text-3xl">
                Active For-Sale Listings ({activeForSale.length})
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {activeForSale.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  isSaved={savedIds.includes(property.id)}
                  onToggleSave={onToggleSave}
                  onSelect={onSelectProperty}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
