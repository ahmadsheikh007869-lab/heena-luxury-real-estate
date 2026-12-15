import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  Pause,
  Play,
  Ruler,
} from 'lucide-react';
import { DESIGN_COLLECTIONS, DesignCollection } from '../data/properties';

interface DesignWheelSectionProps {
  onCustomizeDesign: (design: DesignCollection) => void;
}

export function DesignWheelSection({ onCustomizeDesign }: DesignWheelSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [angle, setAngle] = useState(0);

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const animate = (timestamp: number) => {
      if (lastTimeRef.current !== null && !isPaused && !isHovered) {
        const dt = (timestamp - lastTimeRef.current) / 1000;
        setAngle((prev) => (prev + dt * 5.5) % 360);
      }
      lastTimeRef.current = timestamp;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      lastTimeRef.current = null;
    };
  }, [isPaused, isHovered]);

  const activeDesign = DESIGN_COLLECTIONS[selectedIndex];
  const slides = activeDesign.gallery;
  const currentSlide = slides[activeSlide] ?? slides[0];
  const total = DESIGN_COLLECTIONS.length;

  const selectDesign = (idx: number) => {
    setSelectedIndex(idx);
    setActiveSlide(0);
  };

  return (
    <section
      id="design-collections"
      className="border-y border-white/8 bg-[#080D18] py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="js-reveal-up max-w-4xl">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase">
            CURATED BESPOKE PORTFOLIOS
          </p>
          <h2 className="font-serif-luxury mt-3 text-3xl leading-[1.12] font-medium tracking-tight text-white sm:text-4xl lg:text-[44px]">
            ARCHITECTURAL DESIGN COLLECTIONS — EXPLORE EVERY STYLE INSIDE AND OUT
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
            Select any signature architectural style from the orbital wheel to inspect its
            exterior silhouette, interior rooms, centimeter dimensions, and bespoke finish schedule.
          </p>
        </div>

        {/* Interactive Split: Left Rotating 6-Card Wheel | Right Side-by-Side Switcher + Written Details */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
          {/* LEFT SIDE: Slow-Motion Rotating 6-Style Orbital Wheel */}
          <div className="js-reveal-left flex flex-col items-center lg:sticky lg:top-28 lg:col-span-5">
            <div
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="relative flex h-[350px] w-[350px] items-center justify-center sm:h-[440px] sm:w-[440px]"
            >
              <div className="pointer-events-none absolute inset-5 rounded-full border border-[#C8A46B]/20" />
              <div className="pointer-events-none absolute inset-16 rounded-full border border-dashed border-white/10" />

              {/* Center Hub */}
              <div className="glass-panel z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full p-2 text-center shadow-[0_0_50px_rgba(200,164,107,0.16)] sm:h-32 sm:w-32">
                <span className="text-[9px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
                  Style {activeDesign.code}
                </span>
                <span className="font-serif-luxury mt-1 line-clamp-2 text-xs leading-tight font-medium text-white sm:text-sm">
                  {activeDesign.title}
                </span>
              </div>

              {/* 6 Rotating Upright Design Cards */}
              {DESIGN_COLLECTIONS.map((design, idx) => {
                const baseAngle = (idx * 360) / total - 90;
                const rad = ((baseAngle + angle) * Math.PI) / 180;
                const radius = typeof window !== 'undefined' && window.innerWidth < 640 ? 122 : 158;
                const x = Math.cos(rad) * radius;
                const y = Math.sin(rad) * radius;
                const isSelected = idx === selectedIndex;

                return (
                  <button
                    key={design.id}
                    type="button"
                    onClick={() => selectDesign(idx)}
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                    className={`group absolute z-20 flex w-[108px] cursor-pointer flex-col overflow-hidden rounded-2xl border p-1.5 text-left transition-colors duration-300 sm:w-[126px] ${
                      isSelected
                        ? 'border-[#C8A46B] bg-[#141E33]/95 shadow-[0_0_28px_rgba(200,164,107,0.45)]'
                        : 'border-white/15 bg-[#0D1424]/90 hover:border-[#C8A46B]/60'
                    }`}
                  >
                    <div className="relative h-14 w-full overflow-hidden rounded-xl sm:h-16">
                      <img
                        src={design.gallery[0].url}
                        alt={design.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-1 left-1 rounded-full bg-[#0A0F1A]/85 px-1.5 py-0.5 text-[9px] font-semibold text-[#D8B882]">
                        {design.code}
                      </span>
                    </div>
                    <span
                      className={`mt-1.5 line-clamp-2 px-1 text-[10px] leading-tight font-semibold ${
                        isSelected ? 'text-[#D8B882]' : 'text-white/85'
                      }`}
                    >
                      {design.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Gold Controls */}
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => selectDesign((selectedIndex - 1 + total) % total)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C8A46B]/40 bg-[#C8A46B]/10 px-4 py-2 text-xs font-semibold text-[#D8B882] transition-all hover:bg-[#C8A46B] hover:text-[#0A0F1A]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#C8A46B] px-5 py-2 text-xs font-semibold text-[#0A0F1A] shadow-[0_4px_20px_rgba(200,164,107,0.3)] transition-all hover:bg-[#D8B882]"
              >
                {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
                <span>{isPaused ? 'Play' : 'Pause'}</span>
              </button>

              <button
                type="button"
                onClick={() => selectDesign((selectedIndex + 1) % total)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C8A46B]/40 bg-[#C8A46B]/10 px-4 py-2 text-xs font-semibold text-[#D8B882] transition-all hover:bg-[#C8A46B] hover:text-[#0A0F1A]"
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* RIGHT SIDE: Side-by-Side Interactive Image Switcher + Complete Written Details */}
          <div className="js-reveal-right lg:col-span-7">
            <div className="glass-panel overflow-hidden rounded-3xl shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
              {/* Visual Image Switcher Panel */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A0F1A]">
                <img
                  key={`${activeDesign.id}-${activeSlide}`}
                  src={currentSlide.url}
                  alt={`${activeDesign.title} — ${currentSlide.label}`}
                  className="h-full w-full object-cover transition-all duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121928] via-transparent to-black/30" />

                <div className="absolute top-4 left-4 flex items-center gap-2 sm:top-5 sm:left-5">
                  <span className="rounded-full border border-[#C8A46B]/50 bg-[#0A0F1A]/85 px-3.5 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#D8B882] uppercase backdrop-blur-md">
                    {currentSlide.label}
                  </span>
                  <span className="rounded-full border border-white/15 bg-[#0A0F1A]/80 px-3 py-1 text-[10px] font-medium text-white/80 backdrop-blur-md">
                    {String(activeSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                  </span>
                </div>

                {/* Prev / Next Arrows */}
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)}
                  aria-label="Previous design photo"
                  className="absolute top-1/2 left-4 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0A0F1A]/75 text-white backdrop-blur-md transition-all hover:border-[#C8A46B] hover:bg-[#C8A46B] hover:text-[#0A0F1A]"
                >
                  <ChevronLeft className="h-4.5 w-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                  aria-label="Next design photo"
                  className="absolute top-1/2 right-4 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0A0F1A]/75 text-white backdrop-blur-md transition-all hover:border-[#C8A46B] hover:bg-[#C8A46B] hover:text-[#0A0F1A]"
                >
                  <ChevronRight className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Room Tabs + Thumbnails */}
              <div className="border-b border-white/10 bg-[#0A0F1A]/85 px-4 py-3 sm:px-6">
                <div className="flex flex-wrap gap-1.5">
                  {slides.map((slide, idx) => {
                    const active = idx === activeSlide;
                    return (
                      <button
                        key={`${activeDesign.id}-tab-${idx}`}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-medium transition-all ${
                          active
                            ? 'bg-[#C8A46B] text-[#0A0F1A]'
                            : 'border border-white/10 bg-white/[0.03] text-white/70 hover:border-[#C8A46B]/40 hover:text-white'
                        }`}
                      >
                        {slide.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Complete Written Details Panel */}
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A46B] uppercase">
                      {activeDesign.styleType}
                    </span>
                    <h3 className="font-serif-luxury mt-1.5 text-2xl font-medium text-white sm:text-3xl">
                      {activeDesign.title}
                    </h3>
                  </div>
                  <div className="text-left sm:text-right">
                    <span className="block text-[10px] tracking-[0.18em] text-white/45 uppercase">
                      Estimated Custom / Turnkey
                    </span>
                    <p className="mt-0.5 text-lg font-semibold text-[#D8B882]">
                      {activeDesign.estimatedCost}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-white/75">
                  {activeDesign.philosophy}
                </p>

                {/* What Is Inside This Residence */}
                <div className="mt-6">
                  <h4 className="text-[11px] font-semibold tracking-[0.2em] text-[#C8A46B] uppercase">
                    What Is Inside This Residence
                  </h4>
                  <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {activeDesign.insideSummary.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-white/80">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A46B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Exact Dimensions in CM & Sq Ft / Sq Yards */}
                <div className="mt-6 rounded-2xl border border-white/10 bg-[#0A0F1A]/75 p-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#C8A46B] uppercase">
                      <Ruler className="h-3.5 w-3.5" />
                      <span>Interior Dimensions (cm) &amp; Area</span>
                    </span>
                    <span className="text-xs font-medium text-white/75">
                      {activeDesign.sqftDisplay} · {activeDesign.sqYardsDisplay}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-5">
                    <div>
                      <span className="block text-[10px] text-white/45">Living Room</span>
                      <span className="mt-0.5 block font-semibold text-white">
                        {activeDesign.dimensionsCm.livingRoom}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-white/45">Kitchen</span>
                      <span className="mt-0.5 block font-semibold text-white">
                        {activeDesign.dimensionsCm.designerKitchen}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-white/45">Master Suite</span>
                      <span className="mt-0.5 block font-semibold text-white">
                        {activeDesign.dimensionsCm.masterBedroom}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-white/45">Washroom</span>
                      <span className="mt-0.5 block font-semibold text-white">
                        {activeDesign.dimensionsCm.luxuryWashroom}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-white/45">Ceiling</span>
                      <span className="mt-0.5 block font-semibold text-[#D8B882]">
                        {activeDesign.dimensionsCm.ceilingHeight}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Materials, Ideal Plot Size & Customize CTA */}
                <div className="mt-6 flex flex-col justify-between gap-5 border-t border-white/10 pt-5 sm:flex-row sm:items-end">
                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-white/50 uppercase">
                      <Layers className="h-3 w-3 text-[#C8A46B]" />
                      <span>Ideal Plot: {activeDesign.idealPlotSize}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {activeDesign.materials.map((m) => (
                        <span
                          key={m}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[11px] text-white/75"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onCustomizeDesign(activeDesign)}
                    className="group inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full bg-[#C8A46B] py-3 pl-6 pr-3 text-xs font-semibold text-[#0A0F1A] shadow-[0_8px_28px_rgba(200,164,107,0.3)] transition-all hover:bg-[#D8B882]"
                  >
                    <span>Inquire / Customize This Design</span>
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0A0F1A]/15 transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
