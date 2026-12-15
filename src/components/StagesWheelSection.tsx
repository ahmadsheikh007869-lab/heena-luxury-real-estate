import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Clock, Pause, Play } from 'lucide-react';
import { DEVELOPMENT_STAGES } from '../data/properties';

interface StagesWheelSectionProps {
  onConsultStage: (stageTitle: string) => void;
}

export function StagesWheelSection({ onConsultStage }: StagesWheelSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [angle, setAngle] = useState(0);

  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  useEffect(() => {
    const animate = (timestamp: number) => {
      if (lastTimeRef.current !== null && !isPaused && !isHovered) {
        const dt = (timestamp - lastTimeRef.current) / 1000;
        setAngle((prev) => (prev + dt * 7.5) % 360);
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

  const activeStage = DEVELOPMENT_STAGES[selectedIndex];
  const total = DEVELOPMENT_STAGES.length;

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev + 1) % total);
  };

  return (
    <section
      id="stages"
      className="mx-auto max-w-[1380px] scroll-mt-24 px-5 py-28 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Header */}
      <div className="js-reveal-up max-w-3xl">
        <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase">
          ARCHITECTURAL METHODOLOGY
        </p>
        <h2 className="font-serif-luxury mt-3 text-3xl leading-[1.12] font-medium tracking-tight text-white sm:text-4xl lg:text-[46px]">
          REAL ESTATE VALUE IS CREATED IN STAGES
        </h2>
        <p className="mt-3 text-base text-white/65 sm:text-lg">
          From location and land to planning, development and market.
        </p>
      </div>

      {/* Split Layout: Left Rotating Circular Wheel | Right Detail Showcase */}
      <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-12">
        {/* LEFT SIDE: Orbital Slow-Motion Rotating Wheel */}
        <div className="js-reveal-left flex flex-col items-center lg:col-span-5">
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative flex h-[340px] w-[340px] items-center justify-center sm:h-[420px] sm:w-[420px]"
          >
            {/* Outer Orbital Rings */}
            <div className="pointer-events-none absolute inset-6 rounded-full border border-[#C8A46B]/20" />
            <div className="pointer-events-none absolute inset-16 rounded-full border border-dashed border-white/10" />

            {/* Center Emblem */}
            <div className="glass-panel z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full text-center shadow-[0_0_50px_rgba(200,164,107,0.18)] sm:h-32 sm:w-32">
              <span className="text-[9px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
                Stage {activeStage.step}
              </span>
              <span className="font-serif-luxury mt-1 text-base font-medium text-white sm:text-lg">
                HEENA
              </span>
              <span className="mt-0.5 text-[9px] tracking-[0.18em] text-white/50 uppercase">
                {isPaused || isHovered ? 'Paused' : 'In Motion'}
              </span>
            </div>

            {/* 4 Rotating Upright Cards */}
            {DEVELOPMENT_STAGES.map((stage, idx) => {
              const baseAngle = (idx * 360) / total - 90;
              const currentRad = ((baseAngle + angle) * Math.PI) / 180;
              const radius = typeof window !== 'undefined' && window.innerWidth < 640 ? 116 : 148;
              const x = Math.cos(currentRad) * radius;
              const y = Math.sin(currentRad) * radius;
              const isSelected = idx === selectedIndex;

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                  }}
                  className={`group absolute z-20 flex w-[118px] cursor-pointer flex-col overflow-hidden rounded-2xl border p-1.5 text-left transition-colors duration-300 sm:w-[138px] ${
                    isSelected
                      ? 'border-[#C8A46B] bg-[#131C30]/95 shadow-[0_0_28px_rgba(200,164,107,0.45)]'
                      : 'border-white/15 bg-[#0D1424]/90 hover:border-[#C8A46B]/60'
                  }`}
                >
                  <div className="relative h-16 w-full overflow-hidden rounded-xl sm:h-20">
                    <img
                      src={stage.image}
                      alt={stage.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-1.5 left-1.5 rounded-full bg-[#0A0F1A]/85 px-2 py-0.5 text-[9px] font-semibold text-[#D8B882]">
                      {stage.step}
                    </span>
                  </div>
                  <span
                    className={`mt-1.5 line-clamp-1 px-1 text-[10px] font-semibold tracking-wide sm:text-[11px] ${
                      isSelected ? 'text-[#D8B882]' : 'text-white/85'
                    }`}
                  >
                    {stage.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Gold Controls Below Wheel */}
          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous stage"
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
              <span>{isPaused ? 'Rotate' : 'Pause'}</span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next stage"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C8A46B]/40 bg-[#C8A46B]/10 px-4 py-2 text-xs font-semibold text-[#D8B882] transition-all hover:bg-[#C8A46B] hover:text-[#0A0F1A]"
            >
              <span>Next</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: Side-by-Side Stage Detail Showcase Panel */}
        <div className="js-reveal-right lg:col-span-7">
          <div className="glass-panel overflow-hidden rounded-3xl shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0F1729]">
              <img
                key={activeStage.id}
                src={activeStage.image}
                alt={activeStage.title}
                className="h-full w-full object-cover transition-opacity duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121928] via-transparent to-black/25" />
              <div className="absolute top-5 left-5 flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-[#C8A46B]/50 bg-[#0A0F1A]/85 px-4 py-1.5 text-[10px] font-semibold tracking-[0.22em] text-[#D8B882] uppercase backdrop-blur-md">
                  {activeStage.title}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0A0F1A]/80 px-3.5 py-1.5 text-[11px] font-medium text-white/85 backdrop-blur-md">
                  <Clock className="h-3.5 w-3.5 text-[#C8A46B]" />
                  {activeStage.timeline}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <span className="text-[11px] font-semibold tracking-[0.22em] text-[#C8A46B] uppercase">
                {activeStage.subtitle}
              </span>
              <h3 className="font-serif-luxury mt-2 text-2xl font-medium text-white sm:text-3xl">
                {activeStage.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                {activeStage.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 border-y border-white/10 py-5 sm:grid-cols-2">
                <div>
                  <span className="text-[10px] font-semibold tracking-[0.2em] text-white/45 uppercase">
                    Key Quality Milestones
                  </span>
                  <ul className="mt-2.5 space-y-2">
                    {activeStage.milestones.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-white/80">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C8A46B]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0A0F1A]/65 p-4">
                  <div>
                    <span className="text-[10px] font-semibold tracking-[0.2em] text-white/45 uppercase">
                      Phase Deliverable
                    </span>
                    <p className="mt-1.5 text-sm font-semibold text-white">
                      {activeStage.deliverable}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onConsultStage(`Stage Consultation: ${activeStage.title}`)}
                    className="group mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C8A46B] px-5 py-2.5 text-xs font-semibold text-[#0A0F1A] transition-all hover:bg-[#D8B882]"
                  >
                    <span>Consult On This Stage</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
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
