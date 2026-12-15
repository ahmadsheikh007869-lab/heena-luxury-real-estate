import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bath,
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Download,
  Expand,
  Layers,
  MapPin,
  Maximize2,
  Moon,
  Phone,
  Ruler,
  Sun,
  Sunset,
  X,
} from 'lucide-react';
import {
  MATERIAL_SWATCHES,
  Property,
  ROOM_CUSTOMIZATIONS,
} from '../data/properties';
import { LightboxModal } from './LightboxModal';

type InquiryType = 'Buy Property' | 'Custom Build' | 'Schedule a Visit';
type SunLightMode = 'morning' | 'golden' | 'evening';

interface PropertyDetailModalProps {
  property: Property | null;
  allProperties: Property[];
  onSelectProperty: (property: Property) => void;
  onReserveProperty: (propertyId: string) => void;
  onClose: () => void;
}

const INQUIRY_TABS: { label: InquiryType; helper: string }[] = [
  { label: 'Buy Property', helper: 'Purchase or reserve this residence immediately' },
  { label: 'Custom Build', helper: 'Commission a similar custom-built villa' },
  { label: 'Schedule a Visit', helper: 'Book an in-person or live video tour' },
];

const SUN_PATH_OPTIONS: {
  id: SunLightMode;
  label: string;
  angle: number;
  icon: typeof Sun;
  summary: string;
}[] = [
  {
    id: 'morning',
    label: 'Morning East Light',
    angle: 95,
    icon: Sun,
    summary:
      'Crisp 4500K coastal sunlight pours across the Master Bedroom terrace and Designer Kitchen breakfast island from 6:45 AM.',
  },
  {
    id: 'golden',
    label: 'Golden Hour Sunset',
    angle: 265,
    icon: Sunset,
    summary:
      'Warm amber sunset rays sweep directly across the zero-edge infinity pool and double-height glass living salon at 6:15 PM.',
  },
  {
    id: 'evening',
    label: 'Evening Architectural Illumination',
    angle: 330,
    icon: Moon,
    summary:
      'Calibrated 3000K recessed soffit strips, backlit travertine hearths, and underwater pool optics frame the twilight silhouette.',
  },
];

export function PropertyDetailModal({
  property,
  allProperties,
  onSelectProperty,
  onReserveProperty,
  onClose,
}: PropertyDetailModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [showFloorPlan, setShowFloorPlan] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const [selectedSwatchId, setSelectedSwatchId] = useState(MATERIAL_SWATCHES[0].id);
  const [sunMode, setSunMode] = useState<SunLightMode>('golden');

  const [inquiryTab, setInquiryTab] = useState<InquiryType>('Buy Property');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredNote, setPreferredNote] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [brochureDownloaded, setBrochureDownloaded] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const swipeStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!property) return;
    setActiveSlide(0);
    setShowFloorPlan(false);
    setLightboxOpen(false);
    setInquiryTab('Buy Property');
    setSubmitted(false);
    setBrochureDownloaded(false);
    setPreferredNote(
      `Inquiry regarding ${property.title} (${property.location}) — ${property.priceDisplay}`
    );
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [property]);

  useEffect(() => {
    if (!property) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxOpen) return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && !showFloorPlan) {
        setActiveSlide((prev) => (prev + 1) % property.gallery.length);
      } else if (e.key === 'ArrowLeft' && !showFloorPlan) {
        setActiveSlide(
          (prev) => (prev - 1 + property.gallery.length) % property.gallery.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [property, lightboxOpen, showFloorPlan, onClose]);

  const similarProperties = useMemo(() => {
    if (!property) return [];
    const others = allProperties.filter((p) => p.id !== property.id);
    const sameCategory = others.filter((p) =>
      p.categories.some((c) => property.categories.includes(c))
    );
    const fallback = others.filter((p) => !sameCategory.includes(p));
    return [...sameCategory, ...fallback].slice(0, 4);
  }, [property, allProperties]);

  if (!property) return null;

  const slides = property.gallery;
  const currentSlide = slides[activeSlide] ?? slides[0];
  const activeSwatch =
    MATERIAL_SWATCHES.find((s) => s.id === selectedSwatchId) ?? MATERIAL_SWATCHES[0];
  const activeSun = SUN_PATH_OPTIONS.find((s) => s.id === sunMode) ?? SUN_PATH_OPTIONS[1];

  const goPrev = () => {
    setShowFloorPlan(false);
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setShowFloorPlan(false);
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    swipeStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (swipeStartX.current === null) return;
    const delta = e.clientX - swipeStartX.current;
    swipeStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim()) return;
    setSubmitted(true);
    if (inquiryTab === 'Buy Property') {
      onReserveProperty(property.id);
    }
  };

  const handleDownloadBrochure = () => {
    const content = [
      `HEENA LUXURY ESTATES — ARCHITECTURAL DOSSIER`,
      `==========================================`,
      `Residence: ${property.title}`,
      `Location: ${property.location}`,
      `Offering Price: ${property.priceDisplay}`,
      `Property Type: ${property.propertyTypeLabel}`,
      `Total Built-Up Area: ${property.sqftDisplay} Sq Ft (${property.sqYardsDisplay} Sq Yd / Gaj)`,
      `Total Footprint: ${property.dimensions.totalHome.cm} (${property.dimensions.totalHome.ft})`,
      `Room Dimensions (Length x Width):`,
      `  - Living Room: ${property.dimensions.livingRoom.cm} (${property.dimensions.livingRoom.ft})`,
      `  - Designer Kitchen: ${property.dimensions.designerKitchen.cm} (${property.dimensions.designerKitchen.ft})`,
      `  - Master Bedroom: ${property.dimensions.masterBedroom.cm} (${property.dimensions.masterBedroom.ft})`,
      `  - Luxury Washroom: ${property.dimensions.luxuryWashroom.cm} (${property.dimensions.luxuryWashroom.ft})`,
      `  - Ceiling Height: ${property.dimensions.ceilingHeight.cm} (${property.dimensions.ceilingHeight.ft})`,
      ``,
      `Architectural Overview:`,
      property.description,
      ``,
      `Highlights:`,
      ...property.highlights.map((h) => `  * ${h}`),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `HEENA-${property.id}-dossier.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setBrochureDownloaded(true);
  };

  return (
    <div
      ref={scrollContainerRef}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#060912]/96 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="split-property-title"
    >
      {/* Top Sticky Showroom Header */}
      <div className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0F1A]/90 px-5 py-3.5 backdrop-blur-xl sm:px-8">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[#C8A46B]/40 bg-[#C8A46B]/10 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#D8B882] uppercase">
              HEENA SHOWROOM
            </span>
            <span className="hidden text-xs font-medium text-white/75 sm:inline">
              {property.title} · {property.location}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadBrochure}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-[#C8A46B] hover:text-[#D8B882] sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5 text-[#C8A46B]" />
              <span>{brochureDownloaded ? 'Dossier Downloaded' : 'Download Brochure'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close property showroom"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-[#C8A46B] hover:text-[#D8B882]"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </div>

      {/* TOP SPLIT SECTION (60% Left Slider + Floor Plan | 40% Right Specs, Materials, Compass, Inquiry) */}
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-8">
        <div className="glass-panel flex flex-col overflow-hidden rounded-3xl shadow-[0_32px_90px_rgba(0,0,0,0.7)] lg:flex-row">
          {/* LEFT PANEL (60%) */}
          <div className="flex flex-col justify-between bg-[#060A13] lg:w-[60%]">
            {/* Room Filter Pills & Floor Plan Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#090E1B] px-4 py-3 sm:px-6">
              <div className="flex flex-wrap items-center gap-1.5">
                {slides.map((slide, idx) => {
                  const active = !showFloorPlan && idx === activeSlide;
                  return (
                    <button
                      key={`${property.id}-pill-${idx}`}
                      type="button"
                      onClick={() => {
                        setShowFloorPlan(false);
                        setActiveSlide(idx);
                      }}
                      className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition-all ${
                        active
                          ? 'bg-[#C8A46B] text-[#0A0F1A]'
                          : 'border border-white/10 bg-white/[0.03] text-white/70 hover:border-[#C8A46B]/40 hover:text-white'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')} · {slide.shortLabel}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setShowFloorPlan((prev) => !prev)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-all ${
                    showFloorPlan
                      ? 'bg-[#C8A46B] text-[#0A0F1A]'
                      : 'border border-[#C8A46B]/40 bg-[#C8A46B]/10 text-[#D8B882] hover:bg-[#C8A46B]/20'
                  }`}
                >
                  Interactive Floor Plan
                </button>
              </div>
            </div>

            {/* Main Media Viewport */}
            {showFloorPlan ? (
              <div className="relative flex min-h-[380px] flex-1 flex-col justify-between bg-[#071021] p-6 sm:min-h-[500px] sm:p-10">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
                      ARCHITECTURAL BLUEPRINT · SCALE 1:100
                    </span>
                    <h3 className="font-serif-luxury mt-1 text-2xl text-white">
                      {property.title} — Primary Floor Plan
                    </h3>
                  </div>
                  <span className="rounded-full border border-[#C8A46B]/35 bg-[#C8A46B]/10 px-3 py-1 text-[11px] text-[#D8B882]">
                    {property.dimensions.totalHome.cm}
                  </span>
                </div>

                {/* Crisp Interactive Dark-Blueprint SVG */}
                <div className="my-6 rounded-2xl border border-[#C8A46B]/25 bg-[#050B16] p-4 sm:p-6">
                  <svg
                    viewBox="0 0 800 420"
                    className="h-auto w-full"
                    role="img"
                    aria-label={`Architectural floor plan of ${property.title}`}
                  >
                    <defs>
                      <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
                        <path
                          d="M 24 0 L 0 0 0 24"
                          fill="none"
                          stroke="rgba(200,164,107,0.08)"
                          strokeWidth="1"
                        />
                      </pattern>
                    </defs>
                    <rect width="800" height="420" fill="url(#grid)" rx="12" />

                    {/* Outer Envelope */}
                    <rect
                      x="30"
                      y="30"
                      width="740"
                      height="360"
                      fill="rgba(15,23,41,0.65)"
                      stroke="#C8A46B"
                      strokeWidth="2"
                    />

                    {/* Grand Living Room */}
                    <rect
                      x="45"
                      y="45"
                      width="320"
                      height="210"
                      fill="rgba(200,164,107,0.06)"
                      stroke="rgba(255,255,255,0.35)"
                      strokeWidth="1.5"
                    />
                    <text x="65" y="80" fill="#D8B882" fontSize="13" fontWeight="600">
                      02 · GRAND LIVING ROOM
                    </text>
                    <text x="65" y="102" fill="rgba(255,255,255,0.75)" fontSize="11">
                      {property.dimensions.livingRoom.cm} ({property.dimensions.livingRoom.ft})
                    </text>

                    {/* Designer Kitchen */}
                    <rect
                      x="375"
                      y="45"
                      width="200"
                      height="155"
                      fill="rgba(200,164,107,0.04)"
                      stroke="rgba(255,255,255,0.35)"
                      strokeWidth="1.5"
                    />
                    <text x="392" y="80" fill="#D8B882" fontSize="12" fontWeight="600">
                      04 · DESIGNER KITCHEN
                    </text>
                    <text x="392" y="102" fill="rgba(255,255,255,0.75)" fontSize="11">
                      {property.dimensions.designerKitchen.cm}
                    </text>

                    {/* Master Suite */}
                    <rect
                      x="585"
                      y="45"
                      width="170"
                      height="210"
                      fill="rgba(200,164,107,0.07)"
                      stroke="rgba(255,255,255,0.35)"
                      strokeWidth="1.5"
                    />
                    <text x="600" y="80" fill="#D8B882" fontSize="12" fontWeight="600">
                      03 · MASTER SUITE
                    </text>
                    <text x="600" y="102" fill="rgba(255,255,255,0.75)" fontSize="11">
                      {property.dimensions.masterBedroom.cm}
                    </text>

                    {/* Luxury Spa Washroom */}
                    <rect
                      x="375"
                      y="210"
                      width="200"
                      height="100"
                      fill="rgba(200,164,107,0.05)"
                      stroke="rgba(255,255,255,0.35)"
                      strokeWidth="1.5"
                    />
                    <text x="392" y="242" fill="#D8B882" fontSize="12" fontWeight="600">
                      05 · LUXURY WASHROOM
                    </text>
                    <text x="392" y="264" fill="rgba(255,255,255,0.75)" fontSize="11">
                      {property.dimensions.luxuryWashroom.cm}
                    </text>

                    {/* Garden & Pool Terrace */}
                    <rect
                      x="45"
                      y="265"
                      width="320"
                      height="110"
                      fill="rgba(56,189,248,0.08)"
                      stroke="#38bdf8"
                      strokeDasharray="6 4"
                      strokeWidth="1.5"
                    />
                    <text x="65" y="302" fill="#93c5fd" fontSize="12" fontWeight="600">
                      06 · INFINITY POOL &amp; TERRACE DECK
                    </text>
                    <text x="65" y="324" fill="rgba(255,255,255,0.65)" fontSize="11">
                      Ceiling Height: {property.dimensions.ceilingHeight.cm} ({property.dimensions.ceilingHeight.ft})
                    </text>
                  </svg>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/60">
                  <span>
                    Total Footprint: {property.dimensions.totalHome.cm} ({property.dimensions.totalHome.ft})
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowFloorPlan(false)}
                    className="cursor-pointer font-semibold text-[#D8B882] underline underline-offset-4"
                  >
                    Return to Room Photography
                  </button>
                </div>
              </div>
            ) : (
              <div
                className="relative aspect-[16/10] flex-1 overflow-hidden select-none lg:min-h-[480px]"
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
              >
                <div
                  className="flex h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ transform: `translateX(-${activeSlide * 100}%)` }}
                >
                  {slides.map((slide, index) => (
                    <div
                      key={`${property.id}-slide-${index}`}
                      className="relative h-full w-full shrink-0"
                    >
                      <img
                        src={slide.url}
                        alt={`${property.title} — ${slide.label}`}
                        draggable={false}
                        className="h-full w-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A13]/85 via-transparent to-[#060A13]/40" />
                    </div>
                  ))}
                </div>

                {/* Room Label + Counter */}
                <div className="pointer-events-none absolute top-4 left-4 z-20 flex items-center gap-2 sm:top-6 sm:left-6">
                  <span className="rounded-full border border-[#C8A46B]/45 bg-[#0A0F1A]/85 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#D8B882] uppercase backdrop-blur-md">
                    {currentSlide.label}
                  </span>
                  <span className="rounded-full border border-white/15 bg-[#0A0F1A]/75 px-3 py-1.5 text-[11px] font-medium text-white/80 backdrop-blur-md">
                    {String(activeSlide + 1).padStart(2, '0')} /{' '}
                    {String(slides.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Fullscreen Expand Button */}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Open fullscreen lightbox"
                  className="absolute right-4 bottom-4 z-20 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C8A46B]/50 bg-[#0A0F1A]/85 px-4 py-2 text-xs font-semibold text-[#D8B882] backdrop-blur-md transition-all hover:bg-[#C8A46B] hover:text-[#0A0F1A] sm:right-6 sm:bottom-6"
                >
                  <Expand className="h-3.5 w-3.5" />
                  <span>Fullscreen</span>
                </button>

                {/* Prev / Next Arrows */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous room photo"
                  className="absolute top-1/2 left-4 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0A0F1A]/75 text-white backdrop-blur-md transition-all hover:border-[#C8A46B] hover:bg-[#C8A46B] hover:text-[#0A0F1A]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next room photo"
                  className="absolute top-1/2 right-4 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0A0F1A]/75 text-white backdrop-blur-md transition-all hover:border-[#C8A46B] hover:bg-[#C8A46B] hover:text-[#0A0F1A]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}

            {/* Clickable Bottom Thumbnails */}
            <div className="border-t border-white/10 bg-[#070B14] px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-3 overflow-x-auto pb-0.5">
                {slides.map((slide, idx) => {
                  const isActive = !showFloorPlan && idx === activeSlide;
                  return (
                    <button
                      key={`${property.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => {
                        setShowFloorPlan(false);
                        setActiveSlide(idx);
                      }}
                      className={`group flex shrink-0 cursor-pointer flex-col overflow-hidden rounded-xl border transition-all ${
                        isActive
                          ? 'border-[#C8A46B] ring-1 ring-[#C8A46B]/60'
                          : 'border-white/10 opacity-65 hover:border-white/30 hover:opacity-100'
                      }`}
                    >
                      <div className="h-14 w-24 overflow-hidden bg-[#0F1729]">
                        <img
                          src={slide.url}
                          alt={slide.label}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span
                        className={`px-2 py-1 text-center text-[10px] font-medium ${
                          isActive ? 'bg-[#C8A46B]/15 text-[#D8B882]' : 'bg-[#0A0F1A] text-white/70'
                        }`}
                      >
                        {slide.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT PANEL (40%): Specs, Length x Width Table, Material Swatches, Sun Compass & 3-Tab Inquiry */}
          <div className="border-t border-white/10 bg-gradient-to-b from-[#0D1424] to-[#0A0F1A] p-6 sm:p-8 lg:w-[40%] lg:border-t-0 lg:border-l">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-[#C8A46B]/40 bg-[#C8A46B]/12 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#D8B882] uppercase">
                {property.propertyTypeLabel}
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-white/80 uppercase">
                {property.status}
              </span>
            </div>

            <h2
              id="split-property-title"
              className="font-serif-luxury mt-4 text-3xl leading-tight font-medium text-white"
            >
              {property.title}
            </h2>

            <div className="mt-1.5 flex items-center gap-1.5 text-sm text-white/70">
              <MapPin className="h-4 w-4 text-[#C8A46B]" />
              <span>{property.location}</span>
            </div>

            <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="block text-[10px] font-semibold tracking-[0.2em] text-white/45 uppercase">
                  Offering Price (USD)
                </span>
                <p className="mt-1 text-3xl font-semibold text-[#D8B882]">
                  {property.priceDisplay}
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-white/80">
                <span className="flex items-center gap-1">
                  <BedDouble className="h-4 w-4 text-[#C8A46B]" />
                  {property.beds} Beds
                </span>
                <span className="flex items-center gap-1">
                  <Bath className="h-4 w-4 text-[#C8A46B]" />
                  {property.baths} Baths
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-[#C8A46B]" />
                  {property.yearBuilt}
                </span>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-white/75">{property.description}</p>

            {/* Dimensions — Length x Width Table (cm & ft) */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-[#0A0F1A]/85 p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#C8A46B] uppercase">
                  <Ruler className="h-3.5 w-3.5" />
                  <span>Dimensions — Length × Width</span>
                </span>
                <span className="text-[10px] font-medium text-white/50">cm &amp; ft</span>
              </div>

              <div className="mt-3 divide-y divide-white/8 text-xs">
                {[
                  { name: 'Total Home / Plot', pair: property.dimensions.totalHome },
                  { name: 'Living Room', pair: property.dimensions.livingRoom },
                  { name: 'Designer Kitchen', pair: property.dimensions.designerKitchen },
                  { name: 'Master Bedroom', pair: property.dimensions.masterBedroom },
                  { name: 'Luxury Washroom', pair: property.dimensions.luxuryWashroom },
                  { name: 'Ceiling Height', pair: property.dimensions.ceilingHeight },
                ].map((row) => (
                  <div key={row.name} className="flex items-center justify-between py-2">
                    <span className="text-white/65">{row.name}</span>
                    <div className="text-right">
                      <span className="font-semibold text-white">{row.pair.cm}</span>
                      <span className="ml-2 text-[11px] text-[#C8A46B]">({row.pair.ft})</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                <span className="flex items-center gap-1 text-white/60">
                  <Maximize2 className="h-3.5 w-3.5 text-[#C8A46B]" />
                  Total Area
                </span>
                <span className="font-semibold text-white">
                  {property.sqftDisplay} Sq Ft{' '}
                  <span className="text-[#D8B882]">({property.sqYardsDisplay} Sq Yd / Gaj)</span>
                </span>
              </div>
            </div>

            {/* Feature B — Interactive Material & Finish Swatch Inspector */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-[#0A0F1A]/80 p-4 sm:p-5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#C8A46B] uppercase">
                <Layers className="h-3.5 w-3.5" />
                <span>Material &amp; Finish Swatch Inspector</span>
              </div>

              <div className="mt-3 grid grid-cols-4 gap-2.5">
                {MATERIAL_SWATCHES.map((swatch) => {
                  const active = swatch.id === selectedSwatchId;
                  return (
                    <button
                      key={swatch.id}
                      type="button"
                      onClick={() => setSelectedSwatchId(swatch.id)}
                      onMouseEnter={() => setSelectedSwatchId(swatch.id)}
                      aria-label={swatch.name}
                      className={`group flex cursor-pointer flex-col items-center gap-1.5 rounded-xl border p-2 transition-all ${
                        active
                          ? 'border-[#C8A46B] bg-[#C8A46B]/10'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/30'
                      }`}
                    >
                      <span
                        className="h-8 w-8 rounded-full border border-white/25 shadow-inner"
                        style={{ background: swatch.swatchGradient }}
                      />
                      <span className="line-clamp-1 text-[10px] font-medium text-white/80">
                        {swatch.name.split(' ')[1]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-3.5 rounded-xl border border-white/8 bg-white/[0.02] p-3 text-xs">
                <p className="font-semibold text-[#D8B882]">{activeSwatch.name}</p>
                <p className="mt-1 text-[11px] text-white/60">
                  <span className="text-white/80">Origin:</span> {activeSwatch.origin}
                </p>
                <p className="mt-0.5 text-[11px] text-white/60">
                  <span className="text-white/80">Durability:</span> {activeSwatch.durability}
                </p>
                <p className="mt-1 text-[11px] text-white/75">{activeSwatch.finishNote}</p>
              </div>
            </div>

            {/* Feature C — Sun-Path & Natural Light Orientation Compass */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-[#0A0F1A]/80 p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#C8A46B] uppercase">
                  <Compass className="h-3.5 w-3.5" />
                  <span>Sun-Path &amp; Light Orientation</span>
                </span>
                <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#C8A46B]/40 bg-[#0F1729]">
                  <span
                    className="h-3.5 w-0.5 origin-bottom rounded-full bg-[#C8A46B] transition-transform duration-500"
                    style={{ transform: `rotate(${activeSun.angle}deg) translateY(-2px)` }}
                  />
                </div>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {SUN_PATH_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = opt.id === sunMode;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSunMode(opt.id)}
                      className={`flex cursor-pointer flex-col items-center gap-1 rounded-xl border px-2 py-2 text-center text-[10px] font-semibold transition-all ${
                        active
                          ? 'border-[#C8A46B] bg-[#C8A46B]/15 text-[#D8B882]'
                          : 'border-white/10 bg-white/[0.02] text-white/65 hover:border-white/25'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span className="line-clamp-1">{opt.label.split(' ')[0]}</span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-white/70">
                <span className="font-semibold text-white">{activeSun.label}:</span>{' '}
                {activeSun.summary}
              </p>
            </div>

            {/* Highlights */}
            <div className="mt-6">
              <h3 className="text-[11px] font-semibold tracking-[0.2em] text-[#C8A46B] uppercase">
                Architectural Highlights
              </h3>
              <ul className="mt-2.5 space-y-2">
                {property.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-white/80">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A46B]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 3-Tab Contact & Inquiry Box */}
            <div className="mt-7 rounded-2xl border border-[#C8A46B]/30 bg-[#0A0F1A]/95 p-5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A46B] uppercase">
                  Contact &amp; Inquiry
                </span>
                <button
                  type="button"
                  onClick={handleDownloadBrochure}
                  className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-[#D8B882] hover:underline sm:hidden"
                >
                  <Download className="h-3 w-3" />
                  <span>Brochure</span>
                </button>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {INQUIRY_TABS.map((tab) => {
                  const active = inquiryTab === tab.label;
                  return (
                    <button
                      key={tab.label}
                      type="button"
                      onClick={() => {
                        setInquiryTab(tab.label);
                        setSubmitted(false);
                      }}
                      className={`cursor-pointer rounded-full px-2 py-2 text-[11px] font-semibold transition-all ${
                        active
                          ? 'bg-[#C8A46B] text-[#0A0F1A]'
                          : 'border border-white/12 bg-white/[0.04] text-white/75 hover:border-[#C8A46B]/50'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <p className="mt-2 text-[11px] text-white/60">
                {INQUIRY_TABS.find((t) => t.label === inquiryTab)?.helper}
              </p>

              {submitted ? (
                <div className="mt-4 rounded-xl border border-[#C8A46B]/30 bg-[#C8A46B]/10 p-4 text-center">
                  <CheckCircle2 className="mx-auto h-7 w-7 text-[#C8A46B]" />
                  <p className="font-serif-luxury mt-2 text-lg text-white">
                    {inquiryTab === 'Buy Property'
                      ? 'Property Reserved in Portfolio'
                      : 'Request Confirmed'}
                  </p>
                  <p className="mt-1 text-xs text-white/75">
                    Thank you, {fullName}. A senior HEENA advisor will contact {phone} shortly.
                    {inquiryTab === 'Buy Property' &&
                      ' This estate now reflects RESERVED / PURCHASED in the Buy view.'}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-4 space-y-3">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full rounded-xl border border-white/12 bg-[#11192B] px-3.5 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#C8A46B] focus:outline-none"
                  />

                  <div className="relative">
                    <Phone className="pointer-events-none absolute top-3 left-3.5 h-3.5 w-3.5 text-white/40" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone / WhatsApp Number"
                      className="w-full rounded-xl border border-white/12 bg-[#11192B] py-2.5 pr-3.5 pl-9 text-xs text-white placeholder-white/40 focus:border-[#C8A46B] focus:outline-none"
                    />
                  </div>

                  <textarea
                    rows={2}
                    value={preferredNote}
                    onChange={(e) => setPreferredNote(e.target.value)}
                    placeholder="Preferred Date / Note"
                    className="w-full resize-none rounded-xl border border-white/12 bg-[#11192B] px-3.5 py-2.5 text-xs text-white placeholder-white/40 focus:border-[#C8A46B] focus:outline-none"
                  />

                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-full bg-[#C8A46B] py-3 text-xs font-semibold text-[#0A0F1A] shadow-[0_6px_24px_rgba(200,164,107,0.3)] transition-all hover:bg-[#D8B882]"
                  >
                    Submit Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* AMAZON-STYLE LOWER RELATED DISCOVERY INSIDE THE SHOWROOM */}
        <div className="mt-14 space-y-14 pb-12">
          {/* Row 1: Similar Luxury Residences You May Also Like */}
          <div>
            <div className="flex items-end justify-between">
              <div>
                <span className="text-[10px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
                  CURATED RECOMMENDATIONS
                </span>
                <h3 className="font-serif-luxury mt-1.5 text-2xl font-medium text-white sm:text-3xl">
                  Similar Luxury Residences You May Also Like
                </h3>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {similarProperties.map((item) => (
                <article
                  key={`similar-${item.id}`}
                  onClick={() => onSelectProperty(item)}
                  className="glass-card-subtle group flex cursor-pointer flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A46B]/45"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#0F1729]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#0A0F1A]/80 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                      {item.status}
                    </span>
                  </div>
                  <div className="p-4">
                    <h4 className="font-serif-luxury text-lg font-medium text-white group-hover:text-[#D8B882]">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-xs text-white/60">{item.location}</p>
                    <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                      <span className="text-white/75">{item.sqftDisplay} Sq Ft</span>
                      <span className="font-semibold text-[#D8B882]">{item.priceDisplay}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Row 2: Matching Architectural Interiors and Customizations */}
          <div>
            <span className="text-[10px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
              BESPOKE ARCHITECTURAL PACKAGES
            </span>
            <h3 className="font-serif-luxury mt-1.5 text-2xl font-medium text-white sm:text-3xl">
              Matching Architectural Interiors &amp; Customizations
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {ROOM_CUSTOMIZATIONS.map((room) => (
                <div
                  key={room.title}
                  className="glass-card-subtle overflow-hidden rounded-2xl"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#0F1729]">
                    <img
                      src={room.image}
                      alt={room.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] font-semibold tracking-[0.16em] text-[#C8A46B] uppercase">
                      {room.spec}
                    </span>
                    <h4 className="font-serif-luxury mt-1.5 text-xl font-medium text-white">
                      {room.title}
                    </h4>
                    <p className="mt-2 text-xs leading-relaxed text-white/65">{room.detail}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setInquiryTab('Custom Build');
                        setPreferredNote(
                          `Include "${room.title}" (${room.spec}) customization package for ${property.title}.`
                        );
                        scrollContainerRef.current?.scrollTo({ top: 320, behavior: 'smooth' });
                      }}
                      className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#D8B882] hover:underline"
                    >
                      <span>Add to Custom Build Inquiry</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <LightboxModal
        slides={slides}
        initialIndex={activeSlide}
        title={property.title}
        isOpen={lightboxOpen}
        onIndexChange={(idx) => setActiveSlide(idx)}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}
