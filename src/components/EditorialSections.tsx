import {
  ArrowRight,
  Bath,
  BedDouble,
  BookOpen,
  Check,
  Dumbbell,
  MapPin,
  Maximize2,
  ShieldCheck,
  Sparkles,
  Star,
  Trees,
  Users,
  Waves,
} from 'lucide-react';
import { CatalogCategory, Property } from '../data/properties';

interface EditorialSectionsProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  onSelectCategory: (category: CatalogCategory) => void;
  onOpenConsultation: (topic?: string) => void;
}

const INTERIOR_CRAFT_ROWS = [
  {
    eyebrow: 'CULINARY ARCHITECTURE',
    title: 'Monolithic Italian & Nero Marquina Kitchens',
    description:
      'Every culinary salon pairs book-matched stone waterfall islands with handleless smoked walnut cabinetry, integrated Gaggenau induction suites, and hidden 3000K linear cove illumination opening directly to twilight terraces.',
    specs: 'Island Span: 420 cm · Ceiling: 390 cm · Stone: Nero Marquina',
    image: '/images/designer-kitchen.jpg',
    propertyId: 'oceanfront-villa',
  },
  {
    eyebrow: 'VOLUME & PROPORTION',
    title: 'Double-Height Living Lounges & Travertine Hearths',
    description:
      'Engineered to balance monumental scale with intimate acoustic warmth, our great rooms pair 420 cm–460 cm soaring ceilings with sculptural champagne-brass lighting, slatted walnut walls, and floating glass staircases.',
    specs: 'Great Room: 920 cm × 680 cm · Glazing: Low-Iron Acoustic',
    image: '/images/double-living.jpg',
    propertyId: 'hillside-estate-card',
  },
  {
    eyebrow: 'PRIVATE SANCTUARIES',
    title: 'Five-Star Master Suites & Infinity Spa Terraces',
    description:
      'Primary sleeping wings command horizon views behind motorized blackout drapery, anchored by travertine fireplaces, private sunrise balconies, and resort-grade spa bath terraces.',
    specs: 'Master Suite: 710 cm × 530 cm · Spa Terrace: Zero-Edge Saltwater',
    image: '/images/master-suite.jpg',
    propertyId: 'desert-modern',
  },
];

const AMENITIES = [
  {
    icon: Waves,
    title: 'Infinity Swimming Pools',
    desc: 'Heated zero-edge saltwater lap pools and sunken twilight fire lounges.',
  },
  {
    icon: Dumbbell,
    title: 'Fitness Centres',
    desc: 'Private Technogym studios, cold plunges, and infrared recovery suites.',
  },
  {
    icon: Sparkles,
    title: 'Wellness and Spa',
    desc: 'Honed travertine soaking sanctuaries, Finnish cedar saunas, and steam rooms.',
  },
  {
    icon: Users,
    title: "Residents' Lounges",
    desc: 'Private wine cellars, Dolby screening salons, and sommelier tasting rooms.',
  },
  {
    icon: Trees,
    title: 'Landscaped Gardens',
    desc: 'Sculpted cypress parterres, desert boulders, and botanical courtyard palms.',
  },
  {
    icon: ShieldCheck,
    title: '24/7 Smart Security',
    desc: 'Biometric gate access, perimeter thermal optics, and Savant automation.',
  },
];

const PRIME_DESTINATIONS = [
  {
    title: 'Beverly Hills & Bel Air',
    subtitle: 'Private Promontory Estates & Trophy Compounds',
    image: '/images/cantilever-front.jpg',
    category: 'Estates' as CatalogCategory,
  },
  {
    title: 'Malibu & Coastal Enclaves',
    subtitle: 'Cantilevered Oceanfront Villas & Cliffside Horizons',
    image: '/images/oceanfront-villa.jpg',
    category: 'Waterfront' as CatalogCategory,
  },
];

const INSIGHTS = [
  {
    tag: 'ARCHITECTURE',
    title: 'Why 3000K Architectural Lighting Defines Twilight Luxury',
    excerpt:
      'How calibrated warm cove illumination transforms monolithic concrete and travertine after dusk.',
    image: '/images/pool-terrace.jpg',
  },
  {
    tag: 'ENGINEERING',
    title: 'Cantilevering Glass Above Coastal Headlands & Ridges',
    excerpt:
      'Structural steel tolerances and marine-grade low-iron glazing built for uninterrupted ocean vistas.',
    image: '/images/cliffside-horizon.jpg',
  },
  {
    tag: 'INVESTMENT',
    title: 'Preserving Multi-Generational Value in Trophy Estates',
    excerpt:
      'Land scarcity, timeless material selection, and off-market positioning across prime global markets.',
    image: '/images/neoclassical-manor.jpg',
  },
];

export function EditorialSections({
  properties,
  onSelectProperty,
  onSelectCategory,
  onOpenConsultation,
}: EditorialSectionsProps) {
  const signatureManor = properties.find((p) => p.id === 'neoclassical-marble-manor');
  const signatureHarbor = properties.find((p) => p.id === 'harborfront-manor');
  const signatureGallery = [signatureManor, signatureHarbor].filter(
    (p): p is Property => Boolean(p)
  );

  const openById = (id: string) => {
    const found = properties.find((p) => p.id === id) ?? properties[0];
    onSelectProperty(found);
  };

  return (
    <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
      {/* SECTION D — Alternating Zig-Zag Editorial Showcases & About HEENA */}
      <section id="about" className="scroll-mt-24 py-24 lg:py-32">
        <div className="space-y-24 lg:space-y-32">
          {/* Row 1: Contemporary Villas with Timeless Character */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="js-reveal-left lg:col-span-7">
              <div
                onClick={() => onSelectCategory('Villas')}
                className="group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#0F1729] shadow-[0_28px_72px_rgba(0,0,0,0.65)]"
              >
                <img
                  src="/images/tropical-courtyard.jpg"
                  alt="Contemporary Villa with courtyard pool at twilight"
                  loading="lazy"
                  className="js-parallax-img absolute -top-[10%] left-0 h-[120%] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/65 via-transparent to-black/20" />
              </div>
            </div>

            <div className="js-reveal-right lg:col-span-5">
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
                VILLA CONCEPTS
              </span>
              <h3 className="font-serif-luxury mt-3 text-3xl leading-[1.15] font-medium text-white sm:text-4xl">
                Contemporary Villas with Timeless Character
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                Spacious, private, and meticulously proportioned villas that unite monumental
                stone, warm timber soffits, and seamless indoor-outdoor courtyard pools.
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory('Villas')}
                className="group mt-7 inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#C8A46B] py-2.5 pl-6 pr-3 text-xs font-semibold text-[#0A0F1A] transition-all hover:bg-[#D8B882]"
              >
                <span>Explore Villa Concepts</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>

          {/* Row 2: Refined Apartment Living */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="js-reveal-left lg:order-1 lg:col-span-5">
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
                SKY RESIDENCES
              </span>
              <h3 className="font-serif-luxury mt-3 text-3xl leading-[1.15] font-medium text-white sm:text-4xl">
                Refined Apartment Living
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                Full-floor urban penthouses with acoustic glass curtain walls, private keyed
                elevators, and panoramic skyline dusk vistas above the city’s cultural core.
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory('Penthouses')}
                className="group mt-7 inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#C8A46B] py-2.5 pl-6 pr-3 text-xs font-semibold text-[#0A0F1A] transition-all hover:bg-[#D8B882]"
              >
                <span>Explore Apartments</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>

            <div className="js-reveal-right lg:order-2 lg:col-span-7">
              <div
                onClick={() => onSelectCategory('Penthouses')}
                className="group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#0F1729] shadow-[0_28px_72px_rgba(0,0,0,0.65)]"
              >
                <img
                  src="/images/skyline-penthouse.jpg"
                  alt="Refined Manhattan sky penthouse living room"
                  loading="lazy"
                  className="js-parallax-img absolute -top-[10%] left-0 h-[120%] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/65 via-transparent to-black/20" />
              </div>
            </div>
          </div>

          {/* Row 3: About HEENA — More Than Real Estate, We Build Lifestyles */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="js-reveal-left lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/10 bg-[#0F1729] shadow-[0_28px_72px_rgba(0,0,0,0.65)]">
                <img
                  src="/images/harborfront-manor.jpg"
                  alt="HEENA Luxury Estates Waterfront Compound"
                  loading="lazy"
                  className="js-parallax-img absolute -top-[10%] left-0 h-[120%] w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/65 via-transparent to-black/20" />
              </div>
            </div>

            <div className="js-reveal-right lg:col-span-6">
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
                ABOUT HEENA
              </span>
              <h3 className="font-serif-luxury mt-3 text-3xl leading-[1.15] font-medium text-white sm:text-4xl">
                More Than Real Estate — We Build Lifestyles
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                With a devotion to architectural provenance and bespoke client stewardship, HEENA
                guides discerning collectors through site acquisition, custom villa architecture,
                and turnkey estate placement.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div>
                  <p className="font-serif-luxury text-2xl font-medium text-[#D8B882] sm:text-3xl">
                    15+
                  </p>
                  <p className="mt-1 text-xs text-white/60">Years</p>
                </div>
                <div className="border-x border-white/10 pl-4">
                  <p className="font-serif-luxury text-2xl font-medium text-[#D8B882] sm:text-3xl">
                    50+
                  </p>
                  <p className="mt-1 text-xs text-white/60">Expert Architects</p>
                </div>
                <div className="pl-2">
                  <p className="font-serif-luxury text-2xl font-medium text-[#D8B882] sm:text-3xl">
                    10+
                  </p>
                  <p className="mt-1 text-xs text-white/60">Prime Cities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTERIOR CRAFTSMANSHIP AND BESPOKE SPACES (3-Row Alternating Wide Showcase) */}
      <section id="craftsmanship" className="border-t border-white/8 py-28 lg:py-32">
        <div className="js-reveal-up max-w-3xl">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase">
            BESPOKE INTERIORS
          </p>
          <h2 className="font-serif-luxury mt-3 text-3xl leading-[1.12] font-medium text-white sm:text-4xl lg:text-[44px]">
            INTERIOR CRAFTSMANSHIP AND BESPOKE SPACES
          </h2>
        </div>

        <div className="mt-14 space-y-24 lg:mt-20 lg:space-y-28">
          {INTERIOR_CRAFT_ROWS.map((row, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <div
                key={row.title}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                <div
                  className={`${
                    reversed ? 'lg:order-2 js-reveal-right' : 'lg:order-1 js-reveal-left'
                  } lg:col-span-7`}
                >
                  <div
                    onClick={() => openById(row.propertyId)}
                    className="group relative aspect-[16/9] cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#0F1729] shadow-[0_28px_72px_rgba(0,0,0,0.65)]"
                  >
                    <img
                      src={row.image}
                      alt={row.title}
                      loading="lazy"
                      className="js-parallax-img absolute -top-[10%] left-0 h-[120%] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/65 via-transparent to-black/20" />
                  </div>
                </div>

                <div
                  className={`${
                    reversed ? 'lg:order-1 js-reveal-left' : 'lg:order-2 js-reveal-right'
                  } lg:col-span-5`}
                >
                  <span className="text-[11px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
                    {row.eyebrow}
                  </span>
                  <h3 className="font-serif-luxury mt-3 text-3xl leading-[1.15] font-medium text-white">
                    {row.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-[15px]">
                    {row.description}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-4 py-2 text-xs text-[#D8B882]">
                    <Check className="h-3.5 w-3.5" />
                    <span>{row.specs}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SIGNATURE ESTATES PANORAMIC GALLERY */}
      <section id="panoramic-gallery" className="border-t border-white/8 py-28 lg:py-32">
        <div className="js-reveal-up max-w-3xl">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase">
            TROPHY ARCHITECTURE
          </p>
          <h2 className="font-serif-luxury mt-3 text-3xl leading-[1.12] font-medium text-white sm:text-4xl lg:text-[44px]">
            SIGNATURE ESTATES PANORAMIC GALLERY
          </h2>
        </div>

        <div className="mt-14 space-y-24 lg:space-y-28">
          {signatureGallery.map((property) => (
            <article key={property.id} className="js-reveal-up">
              <div
                onClick={() => onSelectProperty(property)}
                className="group relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#0F1729] shadow-[0_32px_90px_rgba(0,0,0,0.7)] lg:aspect-[21/9]"
              >
                <img
                  src={property.image}
                  alt={`${property.title} — ${property.location}`}
                  loading="lazy"
                  className="js-parallax-img absolute -top-[10%] left-0 h-[120%] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/75 via-transparent to-[#0A0F1A]/25" />

                <div className="absolute top-5 left-5 sm:top-7 sm:left-7">
                  <span className="rounded-full border border-[#C8A46B]/45 bg-[#0A0F1A]/85 px-4 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#D8B882] uppercase backdrop-blur-md">
                    {property.propertyTypeLabel} · {property.location}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <h3 className="font-serif-luxury text-3xl font-medium text-white sm:text-4xl">
                    {property.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-1.5 text-sm text-white/70">
                    <MapPin className="h-4 w-4 text-[#C8A46B]" />
                    <span>{property.location}</span>
                  </div>
                  <p className="mt-3 text-sm text-white/65">{property.tagline}</p>
                </div>

                <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:gap-8">
                  <div className="flex flex-wrap items-center gap-5 text-xs text-white/80">
                    <span className="flex items-center gap-1.5">
                      <BedDouble className="h-4 w-4 text-[#C8A46B]" />
                      {property.beds} Beds
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Bath className="h-4 w-4 text-[#C8A46B]" />
                      {property.baths} Baths
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Maximize2 className="h-3.5 w-3.5 text-[#C8A46B]" />
                      {property.sqftDisplay} Sq Ft ({property.sqYardsDisplay} Gaj)
                    </span>
                    <span className="text-base font-semibold text-[#D8B882]">
                      {property.priceDisplay}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProperty(property)}
                    className="group inline-flex shrink-0 cursor-pointer items-center gap-3 rounded-full bg-[#C8A46B] py-2.5 pl-6 pr-2.5 text-xs font-semibold text-[#0A0F1A] shadow-[0_8px_28px_rgba(200,164,107,0.28)] transition-all hover:bg-[#D8B882]"
                  >
                    <span>Inspect Exterior and Interior</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0A0F1A]/15 transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION E — Lifestyle Amenities, Prime Destinations & Insights */}
      <section className="border-t border-white/8 py-28 lg:py-32">
        {/* 6 Lifestyle Amenities */}
        <div className="js-reveal-up text-center">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase">
            LIFESTYLE AMENITIES
          </p>
          <h2 className="font-serif-luxury mt-3 text-3xl font-medium text-white sm:text-4xl">
            A Lifestyle Beyond Home
          </h2>
        </div>

        <div className="js-reveal-grid mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AMENITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="js-reveal-card glass-card-subtle rounded-2xl p-6 transition-all duration-300 hover:border-[#C8A46B]/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C8A46B]/30 bg-[#C8A46B]/10 text-[#C8A46B]">
                  <Icon className="h-5 w-5 stroke-[1.5]" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-white/60">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* 2 Prime Destination Spotlight Cards */}
        <div className="mt-24">
          <div className="js-reveal-up">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase">
              PRIME DESTINATIONS
            </p>
            <h2 className="font-serif-luxury mt-2 text-3xl font-medium text-white sm:text-4xl">
              Iconic Enclaves, Distinct Lifestyles
            </h2>
          </div>

          <div className="js-reveal-grid mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {PRIME_DESTINATIONS.map((dest) => (
              <div
                key={dest.title}
                onClick={() => onSelectCategory(dest.category)}
                className="js-reveal-card group relative aspect-[16/10] cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-[#0F1729] shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
              >
                <img
                  src={dest.image}
                  alt={dest.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/90 via-[#0A0F1A]/25 to-transparent" />
                <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-serif-luxury text-2xl font-medium text-white sm:text-3xl">
                      {dest.title}
                    </h3>
                    <p className="mt-1 text-xs text-white/75">{dest.subtitle}</p>
                  </div>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#0A0F1A]/75 text-white transition-all group-hover:border-[#C8A46B] group-hover:bg-[#C8A46B] group-hover:text-[#0A0F1A]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3 Editorial Insights & Guides */}
        <div className="mt-24">
          <div className="js-reveal-up flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase">
                INSIGHTS &amp; GUIDES
              </p>
              <h2 className="font-serif-luxury mt-2 text-3xl font-medium text-white sm:text-4xl">
                Real Estate Perspectives
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenConsultation('Architectural Market Briefing')}
              className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#D8B882] hover:underline"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Request Private Market Dossier</span>
            </button>
          </div>

          <div className="js-reveal-grid mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {INSIGHTS.map((article) => (
              <article
                key={article.title}
                onClick={() => onOpenConsultation(`Insight Inquiry: ${article.title}`)}
                className="js-reveal-card glass-card-subtle group flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A46B]/40"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#0F1729]">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-[#C8A46B] uppercase">
                      {article.tag}
                    </span>
                    <h3 className="font-serif-luxury mt-2 text-xl font-medium text-white group-hover:text-[#D8B882]">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/60">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#C8A46B]">
                    <span>Read Briefing</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION F — Client Testimonial & Champagne Gold Consultation CTA Banner */}
      <section className="border-t border-white/8 py-24 lg:py-28">
        {/* 5-Star Client Testimonial Card */}
        <div className="js-reveal-up glass-panel mx-auto max-w-4xl rounded-3xl p-8 text-center shadow-[0_24px_70px_rgba(0,0,0,0.55)] sm:p-12">
          <div className="flex items-center justify-center gap-1.5 text-[#C8A46B]">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-current" />
            ))}
          </div>
          <blockquote className="font-serif-luxury mt-6 text-2xl leading-snug font-normal text-white sm:text-3xl">
            “HEENA transformed our coastal acquisition into an effortless architectural journey.
            Every millimeter of stone, lighting, and negotiation exceeded our highest expectations.”
          </blockquote>
          <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-[#D8B882] uppercase">
            Elena &amp; Marcus Vance — Beverly Hills &amp; Malibu Collectors
          </p>
        </div>

        {/* Champagne Gold Gradient Consultation Banner */}
        <div className="js-reveal-up mt-14 overflow-hidden rounded-3xl bg-gradient-to-r from-[#B89256] via-[#C8A46B] to-[#DFC18C] p-8 text-[#0A0F1A] shadow-[0_28px_80px_rgba(200,164,107,0.28)] sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-[10px] font-bold tracking-[0.24em] text-[#0A0F1A]/75 uppercase">
                END-TO-END PRIVATE ADVISORY
              </span>
              <h2 className="font-serif-luxury mt-2 text-3xl font-semibold text-[#0A0F1A] sm:text-4xl">
                Ready to Find Your Perfect Property?
              </h2>
              <p className="mt-2 text-sm text-[#0A0F1A]/80">
                Receive curated off-market dossiers, custom architectural build estimates, and
                private viewing access — tailored discreetly to you.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenConsultation('Free Private Consultation')}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-3 rounded-full bg-[#0A0F1A] py-3.5 pl-7 pr-4 text-xs font-semibold tracking-wide text-white shadow-xl transition-all hover:bg-[#131C30]"
            >
              <span>Book a Free Consultation</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C8A46B] text-[#0A0F1A] transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
