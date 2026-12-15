export type NavView = 'home' | 'properties' | 'buy' | 'sell' | 'about' | 'resources';

export type ListingStatus = 'FOR SALE' | 'FOR RENT' | 'SOLD / PURCHASED' | 'RESERVED / PURCHASED';

export type PropertyType = 'Villa' | 'Penthouse' | 'Estate' | 'Retreat' | 'Modern';

export type CatalogCategory =
  | 'All'
  | 'Villas'
  | 'Penthouses'
  | 'Waterfront'
  | 'Estates'
  | 'Apartments'
  | 'New Developments'
  | 'Commercial'
  | 'Communities'
  | 'Custom Homes';

export interface GallerySlide {
  url: string;
  label: string;
  shortLabel: string;
}

export interface DimensionPair {
  cm: string;
  ft: string;
}

export interface RoomDimensionsDetailed {
  totalHome: DimensionPair;
  livingRoom: DimensionPair;
  designerKitchen: DimensionPair;
  masterBedroom: DimensionPair;
  luxuryWashroom: DimensionPair;
  ceilingHeight: DimensionPair;
}

export interface Property {
  id: string;
  title: string;
  location: string;
  status: ListingStatus;
  type: PropertyType;
  propertyTypeLabel: string;
  categories: Exclude<CatalogCategory, 'All'>[];
  price: number;
  priceDisplay: string;
  beds: number;
  baths: number;
  sqft: number;
  sqftDisplay: string;
  sqYardsDisplay: string;
  image: string;
  gallery: GallerySlide[];
  dimensions: RoomDimensionsDetailed;
  materials: string[];
  tagline: string;
  description: string;
  neighborhood: string;
  highlights: string[];
  yearBuilt: number;
  lotSize: string;
  soldSummary?: string;
}

export interface MaterialSwatch {
  id: string;
  name: string;
  origin: string;
  durability: string;
  finishNote: string;
  swatchGradient: string;
  accentBorder: string;
}

export interface CuratedSpace {
  id: string;
  title: string;
  category: string;
  image: string;
  style: string;
  dimensionsCm: string;
  dimensionsFt: string;
  materials: string;
  lightingDesign: string;
  description: string;
  relatedPropertyIds: string[];
}

export interface VaultEstate {
  id: string;
  codename: string;
  region: string;
  architecturalClass: string;
  sqftDisplay: string;
  sqYardsDisplay: string;
  beds: number;
  baths: number;
  lockedPriceHint: string;
  unlockedPrice: string;
  floorPlanNotes: string;
  dimensionsSummary: string;
  image: string;
  propertyId: string;
}

export interface DevelopmentStage {
  id: string;
  step: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  image: string;
  description: string;
  milestones: string[];
  timeline: string;
  deliverable: string;
}

export interface DesignCollection {
  id: string;
  code: string;
  title: string;
  styleType: string;
  tagline: string;
  philosophy: string;
  insideSummary: string[];
  dimensionsCm: {
    livingRoom: string;
    designerKitchen: string;
    masterBedroom: string;
    luxuryWashroom: string;
    ceilingHeight: string;
  };
  sqftDisplay: string;
  sqYardsDisplay: string;
  idealPlotSize: string;
  materials: string[];
  estimatedCost: string;
  gallery: GallerySlide[];
}

export const MATERIAL_SWATCHES: MaterialSwatch[] = [
  {
    id: 'statuario',
    name: 'Italian Statuario Marble',
    origin: 'Carrara Quarries, Tuscany, Italy',
    durability: 'Honed Mohs 4 · Nano-sealed stain & thermal shield',
    finishNote: 'Book-matched monolithic slabs with velvety matte honed micro-texture.',
    swatchGradient: 'linear-gradient(135deg, #e5e7eb 0%, #9ca3af 48%, #f9fafb 100%)',
    accentBorder: '#d1d5db',
  },
  {
    id: 'teakwood',
    name: 'Smoked Burmese Teakwood',
    origin: 'FSC-Certified Reclaimed Heritage Timber',
    durability: 'High natural silica oil · Zero-warp marine-grade stability',
    finishNote: 'Kiln-smoked architectural planks finished in warm organic beeswax.',
    swatchGradient: 'linear-gradient(135deg, #5c3a21 0%, #3a2212 55%, #784b2a 100%)',
    accentBorder: '#a16b3b',
  },
  {
    id: 'brass',
    name: 'Brushed Champagne Brass',
    origin: 'Swiss Architectural Foundry',
    durability: 'PVD micro-coated · Corrosion & salt-air impervious',
    finishNote: 'Hand-directional satin hairline sheen matching 3000K architectural warmth.',
    swatchGradient: 'linear-gradient(135deg, #e4c792 0%, #c8a46b 50%, #8f6f3b 100%)',
    accentBorder: '#C8A46B',
  },
  {
    id: 'acoustic-glass',
    name: 'Triple-Glazed Acoustic Glass',
    origin: 'German Low-Iron Curtain Wall System',
    durability: 'STC 48 Acoustic Rating · UV-99% & hurricane impact certified',
    finishNote: 'Ultra-clear crystal edge transmission with zero greenish cast at twilight.',
    swatchGradient: 'linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #38bdf8 100%)',
    accentBorder: '#64748b',
  },
];

function buildGallery(exteriorUrl: string): GallerySlide[] {
  return [
    { url: exteriorUrl, label: '01 / Exterior View', shortLabel: 'Exterior View' },
    { url: '/images/double-living.jpg', label: '02 / Grand Living Room', shortLabel: 'Living Room' },
    { url: '/images/master-suite.jpg', label: '03 / Master Bedroom', shortLabel: 'Master Bedroom' },
    { url: '/images/designer-kitchen.jpg', label: '04 / Designer Kitchen', shortLabel: 'Designer Kitchen' },
    { url: '/images/pool-terrace.jpg', label: '05 / Luxury Washroom', shortLabel: 'Washroom & Spa' },
    { url: '/images/tropical-courtyard.jpg', label: '06 / Garden & Pool', shortLabel: 'Garden & Pool' },
  ];
}

export const HERO_ESTATE: Property = {
  id: 'hillside-estate',
  title: 'THE HILLSIDE ESTATE',
  location: 'Beverly Hills, CA',
  status: 'FOR SALE',
  type: 'Estate',
  propertyTypeLabel: 'Architectural Estate',
  categories: ['Estates', 'Villas', 'New Developments', 'Custom Homes'],
  price: 14500000,
  priceDisplay: '$14,500,000',
  beds: 5,
  baths: 6,
  sqft: 7200,
  sqftDisplay: '7,200',
  sqYardsDisplay: '800',
  image: '/images/cantilever-front.jpg',
  gallery: buildGallery('/images/cantilever-front.jpg'),
  dimensions: {
    totalHome: { cm: '3,650 cm × 2,200 cm', ft: '120 ft × 72 ft' },
    livingRoom: { cm: '920 cm × 680 cm', ft: '30.2 ft × 22.3 ft' },
    designerKitchen: { cm: '580 cm × 440 cm', ft: '19.0 ft × 14.4 ft' },
    masterBedroom: { cm: '710 cm × 530 cm', ft: '23.3 ft × 17.4 ft' },
    luxuryWashroom: { cm: '420 cm × 310 cm', ft: '13.8 ft × 10.2 ft' },
    ceilingHeight: { cm: '410 cm', ft: '13.5 ft' },
  },
  materials: [
    'Board-Formed Concrete',
    'Honed Roman Travertine',
    'Italian Statuario Marble',
    'Smoked Burmese Teakwood',
  ],
  tagline: 'Cantilevered architectural masterpiece overlooking the Pacific horizon and city lights.',
  description:
    'Poised on a private gated promontory above Beverly Hills, The Hillside Estate blends monolithic limestone, warm walnut, and 14-foot motorized glass walls into an effortless indoor-outdoor sanctuary.',
  neighborhood:
    'Minutes from Trousdale Estates, Rodeo Drive dining, private aviation at Van Nuys, and the Beverly Hills Hotel.',
  highlights: [
    'Zero-edge infinity reflection pool with illuminated floating limestone walkway',
    'Floor-to-ceiling Fleetwood motorized pocketing glass walls across all levels',
    'Monolithic marble chef kitchen with integrated Gaggenau & Sub-Zero suite',
    'Private 800-bottle temperature-controlled wine gallery & Dolby Atmos cinema',
  ],
  yearBuilt: 2025,
  lotSize: '0.94 Acres',
};

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'oceanfront-villa',
    title: 'Oceanfront Villa',
    location: 'Malibu, CA',
    status: 'FOR SALE',
    type: 'Villa',
    propertyTypeLabel: 'Modern Villa',
    categories: ['Villas', 'Waterfront', 'Custom Homes'],
    price: 8950000,
    priceDisplay: '$8,950,000',
    beds: 4,
    baths: 4.5,
    sqft: 5100,
    sqftDisplay: '5,100',
    sqYardsDisplay: '567',
    image: '/images/oceanfront-villa.jpg',
    gallery: buildGallery('/images/oceanfront-villa.jpg'),
    dimensions: {
      totalHome: { cm: '3,100 cm × 1,850 cm', ft: '101.7 ft × 60.7 ft' },
      livingRoom: { cm: '850 cm × 620 cm', ft: '27.9 ft × 20.3 ft' },
      designerKitchen: { cm: '540 cm × 420 cm', ft: '17.7 ft × 13.8 ft' },
      masterBedroom: { cm: '680 cm × 510 cm', ft: '22.3 ft × 16.7 ft' },
      luxuryWashroom: { cm: '390 cm × 280 cm', ft: '12.8 ft × 9.2 ft' },
      ceilingHeight: { cm: '365 cm', ft: '12.0 ft' },
    },
    materials: [
      'Marine-Grade Architectural Bronze',
      'Honed Silver Travertine',
      'White Oak Millwork',
      'Triple-Glazed Acoustic Glass',
    ],
    tagline: 'Private coastal sanctuary cantilevered directly above the Malibu shoreline.',
    description:
      'Sculpted from board-formed architectural concrete, honed travertine, and marine-grade bronze, this Malibu oceanfront residence delivers uninterrupted surf-line views from every room.',
    neighborhood:
      'Positioned along a gated enclave near Point Dume with direct private stair access to sandy cove beaches.',
    highlights: [
      '85 feet of private beachfront frontage with direct sand cove access',
      'Honed limestone fireplace salon opening to cantilevered oceanfront dining deck',
      'Chef-grade Gaggenau kitchen with sculptural marble waterfall island',
      'Primary ocean suite with private cedar soaking terrace and dual dressing rooms',
    ],
    yearBuilt: 2024,
    lotSize: '0.62 Acres',
  },
  {
    id: 'skyline-penthouse',
    title: 'Skyline Penthouse',
    location: 'New York, NY',
    status: 'FOR SALE',
    type: 'Penthouse',
    propertyTypeLabel: 'Sky Penthouse',
    categories: ['Penthouses', 'Apartments', 'Commercial'],
    price: 4250000,
    priceDisplay: '$4,250,000',
    beds: 3,
    baths: 3.5,
    sqft: 3400,
    sqftDisplay: '3,400',
    sqYardsDisplay: '378',
    image: '/images/skyline-penthouse.jpg',
    gallery: buildGallery('/images/skyline-penthouse.jpg'),
    dimensions: {
      totalHome: { cm: '2,600 cm × 1,520 cm', ft: '85.3 ft × 49.9 ft' },
      livingRoom: { cm: '790 cm × 580 cm', ft: '25.9 ft × 19.0 ft' },
      designerKitchen: { cm: '490 cm × 390 cm', ft: '16.1 ft × 12.8 ft' },
      masterBedroom: { cm: '620 cm × 480 cm', ft: '20.3 ft × 15.7 ft' },
      luxuryWashroom: { cm: '370 cm × 275 cm', ft: '12.1 ft × 9.0 ft' },
      ceilingHeight: { cm: '380 cm', ft: '12.5 ft' },
    },
    materials: [
      'Triple-Glazed Acoustic Glass',
      'Smoked European Oak',
      'Nero Marquina Stone',
      'Brushed Champagne Brass',
    ],
    tagline: 'Full-floor sky residence framing unobstructed 360-degree Manhattan dusk vistas.',
    description:
      'Commanding the crown of a boutique Tribeca-adjacent glass tower, this full-floor penthouse pairs 12.5-foot acoustic curtain walls with museum-grade gallery lighting and a wraparound sky loggia.',
    neighborhood:
      'Steps from Hudson River Park, Michelin-starred Tribeca dining, private art galleries, and West Side heliport.',
    highlights: [
      'Private keyed elevator landing & 12.5-foot acoustic glass curtain walls',
      'Wraparound landscaped sky loggia with outdoor linear gas fireplace',
      'Custom walnut & marble chef kitchen with integrated wine tower',
      '24/7 white-glove concierge, private subterranean valet & residents club',
    ],
    yearBuilt: 2023,
    lotSize: 'Full-Floor Sky Residence',
  },
  {
    id: 'lakeside-retreat',
    title: 'Lakeside Retreat',
    location: 'Lake Tahoe, CA',
    status: 'FOR RENT',
    type: 'Retreat',
    propertyTypeLabel: 'Waterfront Retreat',
    categories: ['Waterfront', 'Estates', 'Communities'],
    price: 25000,
    priceDisplay: '$25,000 / mo',
    beds: 4,
    baths: 3,
    sqft: 3000,
    sqftDisplay: '3,000',
    sqYardsDisplay: '333',
    image: '/images/lakeside-retreat.jpg',
    gallery: buildGallery('/images/lakeside-retreat.jpg'),
    dimensions: {
      totalHome: { cm: '2,450 cm × 1,400 cm', ft: '80.4 ft × 45.9 ft' },
      livingRoom: { cm: '760 cm × 560 cm', ft: '24.9 ft × 18.4 ft' },
      designerKitchen: { cm: '480 cm × 380 cm', ft: '15.7 ft × 12.5 ft' },
      masterBedroom: { cm: '600 cm × 460 cm', ft: '19.7 ft × 15.1 ft' },
      luxuryWashroom: { cm: '350 cm × 260 cm', ft: '11.5 ft × 8.5 ft' },
      ceilingHeight: { cm: '355 cm', ft: '11.6 ft' },
    },
    materials: [
      'Western Red Cedar',
      'Stacked Sierra Granite',
      'Radiant Honed Limestone',
      'Blackened Structural Steel',
    ],
    tagline: 'Warm cedar and architectural steel sanctuary set on crystal alpine waters.',
    description:
      'Surrounded by towering Jeffrey pines along Tahoe’s coveted West Shore, this modern alpine residence pairs radiant limestone floors with cedar-framed glass opening onto a private deep-water shoreline deck.',
    neighborhood:
      'Nestled on Lake Tahoe’s serene West Shore, 15 minutes from alpine ski lifts and Truckee private aviation.',
    highlights: [
      'Private deep-water buoy & cedar shoreline lounge deck',
      'Hydronic radiant limestone floors & custom Finnish cedar sauna',
      'Open-concept stone hearth lounge with panoramic lakefront glazing',
      'Turnkey furnished architectural lease with concierge boat mooring',
    ],
    yearBuilt: 2024,
    lotSize: '0.78 Acres',
  },
  {
    id: 'desert-modern',
    title: 'Desert Modern',
    location: 'Scottsdale, AZ',
    status: 'FOR SALE',
    type: 'Modern',
    propertyTypeLabel: 'Desert Modern Villa',
    categories: ['Villas', 'Estates', 'Communities', 'Custom Homes'],
    price: 6750000,
    priceDisplay: '$6,750,000',
    beds: 5,
    baths: 5.5,
    sqft: 6200,
    sqftDisplay: '6,200',
    sqYardsDisplay: '689',
    image: '/images/desert-modern.jpg',
    gallery: buildGallery('/images/desert-modern.jpg'),
    dimensions: {
      totalHome: { cm: '3,400 cm × 2,050 cm', ft: '111.5 ft × 67.3 ft' },
      livingRoom: { cm: '890 cm × 640 cm', ft: '29.2 ft × 21.0 ft' },
      designerKitchen: { cm: '560 cm × 430 cm', ft: '18.4 ft × 14.1 ft' },
      masterBedroom: { cm: '690 cm × 520 cm', ft: '22.6 ft × 17.1 ft' },
      luxuryWashroom: { cm: '410 cm × 295 cm', ft: '13.5 ft × 9.7 ft' },
      ceilingHeight: { cm: '390 cm', ft: '12.8 ft' },
    },
    materials: [
      'Board-Formed Concrete',
      'Rammed Desert Earth',
      'Weathered Corten Steel',
      'Smoked Burmese Teakwood',
    ],
    tagline: 'Board-formed concrete and glass pavilion framed by ancient Sonoran saguaros.',
    description:
      'Designed to dissolve seamlessly into the Scottsdale desert floor, this single-level modernist estate wraps around a tranquil courtyard reflection pool and sunken fire lounge.',
    neighborhood:
      'Located inside Silverleaf’s private guard-gated canyon enclave near championship golf and Scottsdale Private Jet Center.',
    highlights: [
      '75-foot desert lap pool with sunken travertine fire lounge',
      'Detached two-bedroom architectural guest casita with private patio',
      'Climate-controlled 6-car collector gallery with museum lighting',
      'Zero-threshold pocketing glass walls connecting salon to desert veranda',
    ],
    yearBuilt: 2025,
    lotSize: '2.15 Acres',
  },
  {
    id: 'hillside-estate-card',
    title: 'Beverly Hills Cantilever',
    location: 'Beverly Hills, CA',
    status: 'FOR SALE',
    type: 'Estate',
    propertyTypeLabel: 'Architectural Estate',
    categories: ['Estates', 'Villas', 'New Developments', 'Custom Homes'],
    price: 14500000,
    priceDisplay: '$14,500,000',
    beds: 5,
    baths: 6,
    sqft: 7200,
    sqftDisplay: '7,200',
    sqYardsDisplay: '800',
    image: '/images/cantilever-front.jpg',
    gallery: buildGallery('/images/cantilever-front.jpg'),
    dimensions: HERO_ESTATE.dimensions,
    materials: HERO_ESTATE.materials,
    tagline: 'Signature gated promontory estate with panoramic sunset and coastline views.',
    description: HERO_ESTATE.description,
    neighborhood: HERO_ESTATE.neighborhood,
    highlights: HERO_ESTATE.highlights,
    yearBuilt: 2025,
    lotSize: '0.94 Acres',
  },
  {
    id: 'harborfront-manor',
    title: 'Harborfront Manor',
    location: 'Newport Beach, CA',
    status: 'FOR SALE',
    type: 'Estate',
    propertyTypeLabel: 'Waterfront Estate',
    categories: ['Waterfront', 'Estates', 'New Developments'],
    price: 16200000,
    priceDisplay: '$16,200,000',
    beds: 6,
    baths: 7,
    sqft: 8400,
    sqftDisplay: '8,400',
    sqYardsDisplay: '933',
    image: '/images/harborfront-manor.jpg',
    gallery: buildGallery('/images/harborfront-manor.jpg'),
    dimensions: {
      totalHome: { cm: '3,900 cm × 2,400 cm', ft: '128.0 ft × 78.7 ft' },
      livingRoom: { cm: '980 cm × 710 cm', ft: '32.2 ft × 23.3 ft' },
      designerKitchen: { cm: '610 cm × 460 cm', ft: '20.0 ft × 15.1 ft' },
      masterBedroom: { cm: '740 cm × 560 cm', ft: '24.3 ft × 18.4 ft' },
      luxuryWashroom: { cm: '440 cm × 320 cm', ft: '14.4 ft × 10.5 ft' },
      ceilingHeight: { cm: '425 cm', ft: '13.9 ft' },
    },
    materials: [
      'European Jura Limestone',
      'Marine-Grade Bronze',
      'Fluted American Walnut',
      'Italian Statuario Marble',
    ],
    tagline: 'Limestone bayfront compound with private 100-foot deep-water yacht slip.',
    description:
      'Set on a coveted double bayfront parcel in Newport Harbor, Harborfront Manor unites crisp European limestone masonry with double-height bronze-framed glazing and direct deep-water mooring.',
    neighborhood:
      'Exclusive Lido Isle & Balboa Peninsula yachting corridor, minutes from Fashion Island and John Wayne private FBO.',
    highlights: [
      'Private 100-foot deep-water concrete yacht dock with shore power',
      'Double-height great room with sculptural brass chandelier & harbor loggia',
      'Subterranean 5-car gallery, gym, and waterfront wellness spa',
      'Catering prep kitchen plus walnut & marble show kitchen',
    ],
    yearBuilt: 2025,
    lotSize: '0.52 Acres Bayfront',
  },
  {
    id: 'tropical-courtyard-villa',
    title: 'Tropical Courtyard Estate',
    location: 'Miami Beach, FL',
    status: 'SOLD / PURCHASED',
    type: 'Villa',
    propertyTypeLabel: 'Tropical Modern Villa',
    categories: ['Villas', 'Waterfront', 'Communities'],
    price: 11800000,
    priceDisplay: '$11,800,000',
    beds: 6,
    baths: 7,
    sqft: 6850,
    sqftDisplay: '6,850',
    sqYardsDisplay: '761',
    image: '/images/tropical-courtyard.jpg',
    gallery: buildGallery('/images/tropical-courtyard.jpg'),
    dimensions: {
      totalHome: { cm: '3,550 cm × 2,150 cm', ft: '116.5 ft × 70.5 ft' },
      livingRoom: { cm: '900 cm × 650 cm', ft: '29.5 ft × 21.3 ft' },
      designerKitchen: { cm: '570 cm × 440 cm', ft: '18.7 ft × 14.4 ft' },
      masterBedroom: { cm: '700 cm × 525 cm', ft: '23.0 ft × 17.2 ft' },
      luxuryWashroom: { cm: '415 cm × 305 cm', ft: '13.6 ft × 10.0 ft' },
      ceilingHeight: { cm: '395 cm', ft: '13.0 ft' },
    },
    materials: [
      'Coral Key Limestone',
      'Smoked Burmese Teakwood',
      'Triple-Glazed Acoustic Glass',
      'Brushed Champagne Brass',
    ],
    tagline: 'Private tropical wellness compound with sunken fire lounge and resort courtyard pool.',
    description:
      'Enclosed within lush botanical palms and sculpted limestone privacy walls on Sunset Islands, this tropical modernist villa centers on an architectural turquoise pool and sunken fire lounge.',
    neighborhood:
      'Gated Sunset Islands community in Miami Beach, moments from Sunset Harbour dining and private marinas.',
    highlights: [
      'Resort-style courtyard pool with sunken limestone fire pit lounge',
      'Open-air teak-clad entertaining loggia & summer chef pavilion',
      'Hurricane-rated architectural glass & honed coral limestone facade',
      'Private boat slip access and detached wellness & sauna suite',
    ],
    yearBuilt: 2024,
    lotSize: '0.68 Acres',
    soldSummary: 'Acquired off-market by a European private family office in 18 days.',
  },
  {
    id: 'neoclassical-marble-manor',
    title: 'Neo-Classical Marble Manor',
    location: 'Holmby Hills, CA',
    status: 'FOR SALE',
    type: 'Estate',
    propertyTypeLabel: 'Neo-Classical Manor',
    categories: ['Estates', 'New Developments', 'Commercial'],
    price: 22500000,
    priceDisplay: '$22,500,000',
    beds: 7,
    baths: 9,
    sqft: 10800,
    sqftDisplay: '10,800',
    sqYardsDisplay: '1,200',
    image: '/images/neoclassical-manor.jpg',
    gallery: buildGallery('/images/neoclassical-manor.jpg'),
    dimensions: {
      totalHome: { cm: '4,500 cm × 2,750 cm', ft: '147.6 ft × 90.2 ft' },
      livingRoom: { cm: '1,120 cm × 780 cm', ft: '36.7 ft × 25.6 ft' },
      designerKitchen: { cm: '640 cm × 490 cm', ft: '21.0 ft × 16.1 ft' },
      masterBedroom: { cm: '820 cm × 600 cm', ft: '26.9 ft × 19.7 ft' },
      luxuryWashroom: { cm: '480 cm × 340 cm', ft: '15.7 ft × 11.2 ft' },
      ceilingHeight: { cm: '460 cm', ft: '15.1 ft' },
    },
    materials: [
      'Hand-Carved French Limestone',
      'Italian Statuario Marble',
      'Cast Bronze Portico Framing',
      'Chevron Versailles Oak',
    ],
    tagline: 'Monumental limestone & marble manor framing formal cypress parterre gardens.',
    description:
      'Inspired by timeless European proportions reimagined for contemporary living, Neo-Classical Marble Manor spans over 10,800 square feet behind wrought-iron motor gates.',
    neighborhood:
      'Prestigious Holmby Hills Platinum Triangle, minutes from Los Angeles Country Club and private estates.',
    highlights: [
      'Double-height limestone portico with warm 3000K architectural uplighting',
      'Grand reception hall with dual sculptural staircases & gallery wings',
      'Private wellness pavilion, indoor plunge pool, and manicured gardens',
      'Separate staff quarters, catering scullery, and 8-car subterranean court',
    ],
    yearBuilt: 2025,
    lotSize: '1.45 Acres',
  },
  {
    id: 'cliffside-horizon',
    title: 'Cliffside Horizon',
    location: 'Big Sur, CA',
    status: 'SOLD / PURCHASED',
    type: 'Modern',
    propertyTypeLabel: 'Coastal Modern Estate',
    categories: ['Waterfront', 'Estates', 'Custom Homes'],
    price: 9400000,
    priceDisplay: '$9,400,000',
    beds: 4,
    baths: 4,
    sqft: 4600,
    sqftDisplay: '4,600',
    sqYardsDisplay: '511',
    image: '/images/cliffside-horizon.jpg',
    gallery: buildGallery('/images/cliffside-horizon.jpg'),
    dimensions: {
      totalHome: { cm: '2,950 cm × 1,750 cm', ft: '96.8 ft × 57.4 ft' },
      livingRoom: { cm: '830 cm × 600 cm', ft: '27.2 ft × 19.7 ft' },
      designerKitchen: { cm: '520 cm × 410 cm', ft: '17.1 ft × 13.5 ft' },
      masterBedroom: { cm: '660 cm × 495 cm', ft: '21.7 ft × 16.2 ft' },
      luxuryWashroom: { cm: '385 cm × 275 cm', ft: '12.6 ft × 9.0 ft' },
      ceilingHeight: { cm: '370 cm', ft: '12.1 ft' },
    },
    materials: [
      'Blackened Structural Steel',
      'Reclaimed Old-Growth Cedar',
      'Split-Face Coastal Granite',
      'Triple-Glazed Acoustic Glass',
    ],
    tagline: 'Sculptural glass and blackened steel residence suspended above coastal headlands.',
    description:
      'Cantilevered dramatically over the rugged Big Sur coastline, Cliffside Horizon achieves an extraordinary harmony between blackened structural steel, warm reclaimed cedar, and raw granite bluffs.',
    neighborhood:
      'Private coastal headland reserve south of Carmel-by-the-Sea, near Post Ranch Inn and Monterey Regional Airport.',
    highlights: [
      '270-degree uninterrupted Pacific Ocean & coastal headland views',
      'Off-grid solar microgrid, battery storage & spring water filtration',
      'Private architectural studio & cliffside infinity reflection deck',
      'Floor-to-ceiling low-iron glass engineered for marine clarity',
    ],
    yearBuilt: 2025,
    lotSize: '3.80 Acres',
    soldSummary: 'Closed at 98.5% of asking price via HEENA Private Placement.',
  },
];

export const VIP_VAULT_ESTATES: VaultEstate[] = [
  {
    id: 'vault-promontory',
    codename: 'VAULT 01 · TROUSDALE PROMONTORY',
    region: 'Beverly Hills, CA',
    architecturalClass: 'Cantilevered Glass & Travertine Compound',
    sqftDisplay: '9,600 Sq Ft',
    sqYardsDisplay: '1,067 Sq Yd',
    beds: 6,
    baths: 8,
    lockedPriceHint: '$2X,XXX,000 · Private Valuation',
    unlockedPrice: '$26,800,000',
    floorPlanNotes:
      'Dual subterranean collector gallery (10 cars), cantilevered 90-ft infinity pool, separate wellness pavilion & 360° rooftop sky deck.',
    dimensionsSummary: 'Plot: 4,200 cm × 2,900 cm (138 ft × 95 ft) · Ceilings: 440 cm (14.4 ft)',
    image: '/images/cantilever-front.jpg',
    propertyId: 'hillside-estate-card',
  },
  {
    id: 'vault-harbor',
    codename: 'VAULT 02 · LIDO DEEP-WATER COMPOUND',
    region: 'Newport Beach, CA',
    architecturalClass: 'Limestone Bayfront Estate + Superyacht Slip',
    sqftDisplay: '8,400 Sq Ft',
    sqYardsDisplay: '933 Sq Yd',
    beds: 6,
    baths: 7,
    lockedPriceHint: '$1X,XXX,000 · Off-Market Dossier',
    unlockedPrice: '$18,900,000',
    floorPlanNotes:
      '100-ft deep-water concrete yacht dock, double-height harbor great room, wine tasting salon & bayfront spa deck.',
    dimensionsSummary: 'Plot: 3,900 cm × 2,400 cm (128 ft × 79 ft) · Ceilings: 425 cm (13.9 ft)',
    image: '/images/harborfront-manor.jpg',
    propertyId: 'harborfront-manor',
  },
  {
    id: 'vault-triplex',
    codename: 'VAULT 03 · TRIBECA CROWN PENTHOUSE',
    region: 'Manhattan, New York',
    architecturalClass: 'Full-Floor Acoustic Glass Sky Residence',
    sqftDisplay: '5,200 Sq Ft',
    sqYardsDisplay: '578 Sq Yd',
    beds: 4,
    baths: 4.5,
    lockedPriceHint: '$1X,XXX,000 · Pocket Listing',
    unlockedPrice: '$14,400,000',
    floorPlanNotes:
      'Direct private elevator core, 360° wraparound skyline terrace, private butler pantry & acoustic library.',
    dimensionsSummary: 'Floorplate: 2,850 cm × 1,700 cm (93.5 ft × 55.8 ft) · Ceilings: 400 cm (13.1 ft)',
    image: '/images/skyline-penthouse.jpg',
    propertyId: 'skyline-penthouse',
  },
];

export const CURATED_SPACES: CuratedSpace[] = [
  {
    id: 'space-facade',
    title: 'Exterior Facade',
    category: 'Architectural Envelope',
    image: '/images/cantilever-front.jpg',
    style: 'Cantilevered Steel & Honed Limestone',
    dimensionsCm: '3,650 cm × 2,200 cm',
    dimensionsFt: '120 ft × 72 ft',
    materials: 'Board-formed concrete, Jura limestone, marine-grade bronze',
    lightingDesign: '3000K recessed soffit strips & architectural landscape uplighting',
    description:
      'Balanced horizontal overhangs project above zero-edge reflection pools, giving the twilight facade an effortless floating silhouette.',
    relatedPropertyIds: ['hillside-estate-card', 'oceanfront-villa', 'harborfront-manor'],
  },
  {
    id: 'space-lounge',
    title: 'Double-Height Lounge',
    category: 'Volume & Living Salon',
    image: '/images/double-living.jpg',
    style: 'Monumental Travertine & Walnut Salon',
    dimensionsCm: '920 cm × 680 cm (410 cm Ceiling)',
    dimensionsFt: '30.2 ft × 22.3 ft (13.5 ft Ceiling)',
    materials: 'Book-matched Roman travertine, fluted walnut, brushed champagne brass',
    lightingDesign: 'Sculptural ribbon chandelier + concealed ceiling cove illumination',
    description:
      'Soaring double-height proportions anchored by a floor-to-ceiling travertine hearth and floating glass-balustrade staircase.',
    relatedPropertyIds: ['hillside-estate-card', 'neoclassical-marble-manor', 'harborfront-manor'],
  },
  {
    id: 'space-kitchen',
    title: 'Marble Kitchen',
    category: 'Culinary Architecture',
    image: '/images/designer-kitchen.jpg',
    style: 'Monolithic Nero Marquina Culinary Studio',
    dimensionsCm: '580 cm × 440 cm',
    dimensionsFt: '19.0 ft × 14.4 ft',
    materials: 'Nero Marquina waterfall marble, smoked walnut cabinetry, Gaggenau 400 series',
    lightingDesign: 'Warm 3000K under-cabinet linear glow + museum pin-spot ceiling optics',
    description:
      'A sculptural mitered marble waterfall island anchors the chef salon, opening through pocketing glass doors onto the twilight terrace.',
    relatedPropertyIds: ['oceanfront-villa', 'desert-modern', 'skyline-penthouse'],
  },
  {
    id: 'space-master',
    title: 'Master Sanctuary',
    category: 'Primary Sleeping Wing',
    image: '/images/master-suite.jpg',
    style: 'Horizon Glass & Travertine Suite',
    dimensionsCm: '710 cm × 530 cm',
    dimensionsFt: '23.3 ft × 17.4 ft',
    materials: 'Smoked Burmese teakwood coffers, honed travertine hearth, Belgian linen',
    lightingDesign: 'Dual-zone indirect ceiling cove wash + bedside travertine sconces',
    description:
      'Positioned to command uninterrupted ocean and skyline dusk horizons behind floor-to-ceiling low-iron acoustic glazing.',
    relatedPropertyIds: ['oceanfront-villa', 'cliffside-horizon', 'hillside-estate-card'],
  },
  {
    id: 'space-washroom',
    title: 'Spa Washroom',
    category: 'Wellness & Bath Suite',
    image: '/images/pool-terrace.jpg',
    style: 'Indoor-Outdoor Resort Spa Sanctuary',
    dimensionsCm: '420 cm × 310 cm',
    dimensionsFt: '13.8 ft × 10.2 ft',
    materials: 'Carved monolithic limestone, brushed champagne brass, frameless acoustic glass',
    lightingDesign: 'Backlit onyx wall wash & circadian chromotherapy rain shower optics',
    description:
      'Seamless transition between private limestone spa bath, dual steam sanctuary, and lush botanical courtyard terrace.',
    relatedPropertyIds: ['tropical-courtyard-villa', 'lakeside-retreat', 'desert-modern'],
  },
  {
    id: 'space-courtyard',
    title: 'Courtyard Garden',
    category: 'Botanical Hardscape',
    image: '/images/tropical-courtyard.jpg',
    style: 'Resort Palm & Limestone Courtyard',
    dimensionsCm: '2,400 cm × 1,600 cm',
    dimensionsFt: '78.7 ft × 52.5 ft',
    materials: 'Coral key limestone pavers, sunken fire lounge, mature palms',
    lightingDesign: 'Submerged turquoise pool LEDs & warm architectural palm uplights',
    description:
      'Protected microclimate courtyard centered around a sunken fire pit conversation lounge and serene water reflections.',
    relatedPropertyIds: ['tropical-courtyard-villa', 'desert-modern', 'oceanfront-villa'],
  },
  {
    id: 'space-pool',
    title: 'Infinity Pool',
    category: 'Aquatic Terrace',
    image: '/images/oceanfront-villa.jpg',
    style: 'Cantilevered Zero-Edge Saltwater Horizon',
    dimensionsCm: '2,280 cm × 550 cm',
    dimensionsFt: '74.8 ft × 18.0 ft',
    materials: 'Dark basalt pool plaster, cantilevered travertine coping, glass balustrades',
    lightingDesign: 'Underwater warm-white fiber optics & floating step strip illumination',
    description:
      'A 75-foot zero-edge saltwater lap pool engineered to mirror the twilight sky and blend optically into the ocean horizon.',
    relatedPropertyIds: ['oceanfront-villa', 'cliffside-horizon', 'hillside-estate-card'],
  },
  {
    id: 'space-study',
    title: 'Private Study',
    category: 'Executive Library & Skyline',
    image: '/images/skyline-penthouse.jpg',
    style: 'Smoked Oak & Acoustic Skyline Study',
    dimensionsCm: '540 cm × 420 cm',
    dimensionsFt: '17.7 ft × 13.8 ft',
    materials: 'Smoked oak panelling, saddle leather inlays, brushed brass shelving',
    lightingDesign: 'Integrated brass shelf illumination & glare-free architectural spots',
    description:
      'Quiet executive sanctuary framed by acoustic curtain walls overlooking city twilight vistas with bespoke millwork storage.',
    relatedPropertyIds: ['skyline-penthouse', 'neoclassical-marble-manor', 'harborfront-manor'],
  },
];

export const ROOM_CUSTOMIZATIONS = [
  {
    title: 'Book-Matched Statuario Kitchen Suite',
    spec: '580 cm × 440 cm (19 ft × 14.4 ft)',
    detail: 'Monolithic waterfall island, Gaggenau 400 series, and concealed scullery.',
    image: '/images/designer-kitchen.jpg',
  },
  {
    title: 'Double-Height Travertine Great Room',
    spec: '920 cm × 680 cm · 410 cm Ceiling',
    detail: 'Fluted walnut acoustic walls, sculptural brass chandelier, and motorized glass.',
    image: '/images/double-living.jpg',
  },
  {
    title: 'Horizon Master & Wellness Wing',
    spec: '710 cm × 530 cm + 420 cm Spa Bath',
    detail: 'Linear travertine fireplace, private sunrise deck, and chromotherapy spa suite.',
    image: '/images/master-suite.jpg',
  },
];

export const DEVELOPMENT_STAGES: DevelopmentStage[] = [
  {
    id: 'stage-land',
    step: '01',
    title: '01. Location and Land',
    shortTitle: 'Location & Land',
    subtitle: 'Site Acquisition, Topography & Solar Orientation',
    image: '/images/cliffside-horizon.jpg',
    description:
      'Every iconic estate begins with an irreplaceable parcel. Our land specialists analyze coastal bluff setbacks, panoramic sightline corridors, microclimate wind patterns, and soil geotechnics long before a single line is drawn.',
    milestones: [
      'Off-market trophy land sourcing in prime Beverly Hills, Malibu & coastal enclaves',
      'LiDAR topographic mapping, geotechnical core testing & solar-arc studies',
      'Entitlement feasibility, zoning clearance & coastal commission strategy',
    ],
    timeline: 'Months 1 – 3',
    deliverable: 'Secured Prime Parcel & Feasibility Dossier',
  },
  {
    id: 'stage-planning',
    step: '02',
    title: '02. Architectural Planning',
    shortTitle: 'Architectural Planning',
    subtitle: 'Spatial Choreography, Structural Engineering & 3000K Lighting',
    image: '/images/double-living.jpg',
    description:
      'Master architects translate site topography into dramatic cantilevers, double-height living galleries, and zero-threshold glass walls—pairing structural steel tolerances with bespoke interior lighting choreography.',
    milestones: [
      'Full 3D BIM spatial modeling & daylighting / 3000K night-scene simulations',
      'Custom room proportioning in exact centimeter tolerances across every suite',
      'Material curation: Italian travertine, Nero Marquina marble & American walnut',
    ],
    timeline: 'Months 4 – 8',
    deliverable: 'Permit-Ready Architectural & Interior Blueprints',
  },
  {
    id: 'stage-development',
    step: '03',
    title: '03. Precision Development',
    shortTitle: 'Precision Development',
    subtitle: 'Structural Execution, Millwork & Smart Systems Integration',
    image: '/images/designer-kitchen.jpg',
    description:
      'Artisan stone masons, steel fabricators, and Savant automation engineers execute every joint to museum tolerances—from cantilevered pool edges to flush shadow-gap walnut cabinetry.',
    milestones: [
      'Post-tensioned cantilevers, acoustic curtain glazing & subterranean galleries',
      'Book-matched marble slab fabrication & bespoke European kitchen installation',
      'Dedicated weekly quality audits & transparent milestone escrow reporting',
    ],
    timeline: 'Months 9 – 22',
    deliverable: 'Turnkey Architectural Residence & Commissioning',
  },
  {
    id: 'stage-market',
    step: '04',
    title: '04. Luxury Market and Handover',
    shortTitle: 'Luxury Market & Handover',
    subtitle: 'Private Placement, White-Glove Handover & Asset Stewardship',
    image: '/images/cantilever-front.jpg',
    description:
      'Whether welcoming private owners or positioning a completed residence for global collectors, HEENA orchestrates discreet private viewings, bespoke staging, and white-glove estate stewardship.',
    milestones: [
      'Curated museum-grade furnishing, art advisory & twilight cinematography',
      'Direct private placement to vetted ultra-high-net-worth family offices',
      'Ongoing estate concierge, climate telemetry & architectural warranty care',
    ],
    timeline: 'Months 23 – 24',
    deliverable: 'Private Keys Handover & Estate Stewardship',
  },
];

export const DESIGN_COLLECTIONS: DesignCollection[] = [
  {
    id: 'design-cantilever',
    code: '01',
    title: 'Modern Cantilever Villa',
    styleType: 'Suspended Steel & Board-Formed Concrete',
    tagline: 'Dramatic horizon-skimming volumes engineered for hillside and oceanfront promontories.',
    philosophy:
      'The Modern Cantilever Villa pairs raw monolithic board-formed concrete anchors with weightless structural steel overhangs, creating shaded outdoor verandas and uninterrupted 270-degree views.',
    insideSummary: [
      'Double-height 410 cm great room anchored by a honed travertine hearth & sculptural chandelier',
      'Monolithic Nero Marquina waterfall kitchen opening flush onto a zero-edge pool terrace',
      'Primary ocean-facing master suite with private study, dual dressing salons & spa bath',
      'Subterranean 6-car collector gallery, private cinema & climate-controlled wine wall',
    ],
    dimensionsCm: {
      livingRoom: '920 cm × 680 cm',
      designerKitchen: '580 cm × 440 cm',
      masterBedroom: '710 cm × 530 cm',
      luxuryWashroom: '420 cm × 310 cm',
      ceilingHeight: '410 cm',
    },
    sqftDisplay: '7,200 Sq Ft',
    sqYardsDisplay: '800 Sq Yd (Gaj)',
    idealPlotSize: '0.75 – 1.25 Acres (Hillside or Coastal Ridge)',
    materials: ['Board-Formed Concrete', 'Blackened Steel', 'Nero Marquina Marble', 'American Walnut'],
    estimatedCost: '$12.5M – $16.0M Turnkey',
    gallery: buildGallery('/images/cantilever-front.jpg'),
  },
  {
    id: 'design-tropical',
    code: '02',
    title: 'Tropical Pool Courtyard Estate',
    styleType: 'Resort Courtyard Modernism',
    tagline: 'Inward-facing botanical sanctuary wrapping open glass pavilions around glowing water.',
    philosophy:
      'Conceived around a tranquil micro-climate courtyard, interconnected teak and limestone pavilions blur the boundary between interior salons, sunken fire lounges, and lush palm canopies.',
    insideSummary: [
      'Breezeway-connected living pavilion with 395 cm teak-lined ceilings and acoustic glass',
      'Show kitchen + concealed catering scullery facing poolside dining loggia',
      'Detached primary wellness wing with garden soaking sanctuary and outdoor rain shower',
      'Private guest casita overlooking the turquoise lap pool and sunken fire pit',
    ],
    dimensionsCm: {
      livingRoom: '900 cm × 650 cm',
      designerKitchen: '570 cm × 440 cm',
      masterBedroom: '700 cm × 525 cm',
      luxuryWashroom: '415 cm × 305 cm',
      ceilingHeight: '395 cm',
    },
    sqftDisplay: '6,850 Sq Ft',
    sqYardsDisplay: '761 Sq Yd (Gaj)',
    idealPlotSize: '0.60 – 1.00 Acres (Flat Coastal or Island Lot)',
    materials: ['Coral Key Limestone', 'Burmese Teak', 'Low-Iron Glass', 'Champagne Titanium'],
    estimatedCost: '$10.8M – $13.5M Turnkey',
    gallery: buildGallery('/images/tropical-courtyard.jpg'),
  },
  {
    id: 'design-penthouse',
    code: '03',
    title: 'Glass Sky Penthouse',
    styleType: 'High-Altitude Urban Pavilion',
    tagline: '360-degree acoustic glass curtain walls framing twinkling metropolitan skylines.',
    philosophy:
      'Maximizing vertical drama and museum-grade light control above the city, the Glass Sky Penthouse balances dark smoked oak millwork with luminous stone islands and cantilevered sky loggias.',
    insideSummary: [
      'Private keyed elevator foyer opening into a 380 cm ceiling skyline gallery salon',
      'Custom walnut & marble bar kitchen designed for intimate cocktail evenings',
      'Corner master bedroom suspended above city lights with acoustic hush glazing',
      'Spa-grade limestone primary bath with chromotherapy rain shower and heated floors',
    ],
    dimensionsCm: {
      livingRoom: '790 cm × 580 cm',
      designerKitchen: '490 cm × 390 cm',
      masterBedroom: '620 cm × 480 cm',
      luxuryWashroom: '370 cm × 275 cm',
      ceilingHeight: '380 cm',
    },
    sqftDisplay: '3,400 Sq Ft',
    sqYardsDisplay: '378 Sq Yd (Gaj)',
    idealPlotSize: 'Full-Floor Tower Crown / Private Sky Terrace',
    materials: ['Triple Acoustic Glass', 'Smoked European Oak', 'Nero Marquina', 'Champagne Brass'],
    estimatedCost: '$4.2M – $8.5M Turnkey',
    gallery: buildGallery('/images/skyline-penthouse.jpg'),
  },
  {
    id: 'design-manor',
    code: '04',
    title: 'Neo-Classical Marble Manor',
    styleType: 'Modernized European Limestone Manor',
    tagline: 'Monumental symmetry, towering glass porticoes, and formal twilight gardens.',
    philosophy:
      'Honoring classical architectural cadence while eliminating visual clutter, crisp limestone colonnades frame double-height steel-framed glazing and warm 3000K museum interiors.',
    insideSummary: [
      'Grand 460 cm reception hall with floating glass-and-oak dual staircases',
      'Formal dining gallery, bespoke library, and dual-island marble chef kitchen',
      'Palatial master wing with private parlor, fireplace, and twin marble dressing rooms',
      'Private garden courtyard leading to heated lap pool and wellness spa house',
    ],
    dimensionsCm: {
      livingRoom: '1,120 cm × 780 cm',
      designerKitchen: '640 cm × 490 cm',
      masterBedroom: '820 cm × 600 cm',
      luxuryWashroom: '480 cm × 340 cm',
      ceilingHeight: '460 cm',
    },
    sqftDisplay: '10,800 Sq Ft',
    sqYardsDisplay: '1,200 Sq Yd (Gaj)',
    idealPlotSize: '1.20 – 2.50 Acres (Gated Estate Compound)',
    materials: ['French Limestone', 'Statuario Marble', 'Cast Bronze', 'Versailles Chevron Oak'],
    estimatedCost: '$18.5M – $24.0M Turnkey',
    gallery: buildGallery('/images/neoclassical-manor.jpg'),
  },
  {
    id: 'design-desert',
    code: '05',
    title: 'Desert Minimalist Sanctuary',
    styleType: 'Horizontal Sonoran Modernism',
    tagline: 'Low-slung earth-toned concrete planes harmonized with desert boulders and twilight skies.',
    philosophy:
      'Deep cantilevered roof overhangs shield floor-to-ceiling low-iron glass from desert sun while inviting dramatic starlit vistas across zero-edge reflection pools.',
    insideSummary: [
      'Single-level 390 cm salon opening seamlessly to a 75-foot desert reflection pool',
      'Rift-cut walnut culinary studio with integrated climate-controlled wine room',
      'Master retreat positioned for private mountain sunrise views and outdoor shower',
      'Detached guest casita and 6-car collector gallery under desert stonework',
    ],
    dimensionsCm: {
      livingRoom: '890 cm × 640 cm',
      designerKitchen: '560 cm × 430 cm',
      masterBedroom: '690 cm × 520 cm',
      luxuryWashroom: '410 cm × 295 cm',
      ceilingHeight: '390 cm',
    },
    sqftDisplay: '6,200 Sq Ft',
    sqYardsDisplay: '689 Sq Yd (Gaj)',
    idealPlotSize: '1.50 – 3.00 Acres (Desert Canyon or Mesa)',
    materials: ['Board-Formed Concrete', 'Rammed Earth', 'Corten Steel', 'Honed Travertine'],
    estimatedCost: '$6.5M – $9.2M Turnkey',
    gallery: buildGallery('/images/desert-modern.jpg'),
  },
  {
    id: 'design-waterfront',
    code: '06',
    title: 'Waterfront Contemporary Residence',
    styleType: 'Maritime Limestone & Yachting Compound',
    tagline: 'Double-height harborfront glass engineered for private yachting and coastal living.',
    philosophy:
      'Every room orbits the water’s edge—combining marine-grade bronze glazing, deep-water yacht mooring, and sunlit stone loggias illuminated in warm 3000K gold at dusk.',
    insideSummary: [
      '425 cm double-height waterfront salon framing private harbor & yacht slip',
      'Dual chef and catering kitchens calibrated for large bayfront entertaining',
      'Top-floor ocean master suite with panoramic cantilevered glass balcony',
      'Waterside wellness spa, steam suite, and infinity plunge terrace',
    ],
    dimensionsCm: {
      livingRoom: '980 cm × 710 cm',
      designerKitchen: '610 cm × 460 cm',
      masterBedroom: '740 cm × 560 cm',
      luxuryWashroom: '440 cm × 320 cm',
      ceilingHeight: '425 cm',
    },
    sqftDisplay: '8,400 Sq Ft',
    sqYardsDisplay: '933 Sq Yd (Gaj)',
    idealPlotSize: '0.50 – 1.00 Acres (Deep-Water Bayfront)',
    materials: ['Jura Limestone', 'Marine Bronze', 'Fluted Walnut', 'Calacatta Marble'],
    estimatedCost: '$14.0M – $18.5M Turnkey',
    gallery: buildGallery('/images/harborfront-manor.jpg'),
  },
];

export const LOCATIONS = [
  'Any Location',
  'Beverly Hills, CA',
  'Malibu, CA',
  'New York, NY',
  'Lake Tahoe, CA',
  'Scottsdale, AZ',
  'Newport Beach, CA',
  'Miami Beach, FL',
  'Holmby Hills, CA',
  'Big Sur, CA',
] as const;

export const PROPERTY_TYPES = [
  'Any Type',
  'Villa',
  'Penthouse',
  'Estate',
  'Retreat',
  'Modern',
] as const;

export const PRICE_RANGES = [
  '$500k - $10M+',
  'Under $5M',
  '$5M - $10M',
  '$10M+',
  'Luxury Lease',
] as const;

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  'All',
  'Villas',
  'Penthouses',
  'Waterfront',
  'Estates',
  'Apartments',
  'New Developments',
  'Commercial',
  'Communities',
  'Custom Homes',
];
