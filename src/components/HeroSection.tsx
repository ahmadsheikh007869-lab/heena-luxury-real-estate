import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Bath, BedDouble, MapPin, Maximize2, Play } from 'lucide-react';
import { HERO_ESTATE, Property } from '../data/properties';

gsap.registerPlugin(ScrollTrigger);

let cachedWalkthroughBlobUrl: string | null = null;
let walkthroughLoadPromise: Promise<string> | null = null;

function loadWalkthroughVideoUrl(): Promise<string> {
  if (cachedWalkthroughBlobUrl) {
    return Promise.resolve(cachedWalkthroughBlobUrl);
  }
  if (!walkthroughLoadPromise) {
    walkthroughLoadPromise = fetch('/assets/walkthrough-scrub.mp4')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to preload walkthrough video');
        return res.blob();
      })
      .then((blob) => {
        cachedWalkthroughBlobUrl = URL.createObjectURL(blob);
        return cachedWalkthroughBlobUrl;
      })
      .catch(() => '/assets/walkthrough-scrub.mp4');
  }
  return walkthroughLoadPromise;
}

interface HeroSectionProps {
  isHeroReserved?: boolean;
  onExploreProperties: () => void;
  onWatchVideo: () => void;
  onViewProperty: (property: Property) => void;
}

export function HeroSection({
  isHeroReserved = false,
  onExploreProperties,
  onWatchVideo,
  onViewProperty,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [videoSrc, setVideoSrc] = useState<string | undefined>(
    () => cachedWalkthroughBlobUrl ?? undefined
  );
  const [scrollPercent, setScrollPercent] = useState<number>(0);
  const [isTourActive, setIsTourActive] = useState<boolean>(false);

  // Preload scrub-optimized all-keyframe video once into memory as a Blob URL for zero-stutter 60fps scrubbing
  useEffect(() => {
    let mounted = true;
    loadWalkthroughVideoUrl().then((url) => {
      if (mounted) {
        setVideoSrc(url);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // GSAP ScrollTrigger pinning + smooth 60fps photo-to-video crossfade & full-duration scrub
  useEffect(() => {
    const pinEl = pinRef.current;
    const photoEl = photoRef.current;
    const videoEl = videoRef.current;
    const barEl = progressBarRef.current;
    if (!pinEl || !photoEl || !videoEl) return;

    let targetTime = 0;
    let smoothedTime = 0;
    let currentProgress = 0;
    let lastReportedPct = -1;

    const ctx = gsap.context(() => {
      const trigger = ScrollTrigger.create({
        trigger: pinEl,
        start: 'top top',
        end: () => `+=${Math.round(window.innerHeight * 3.5)}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: true,
        onUpdate: (self) => {
          currentProgress = self.progress;

          // Smooth crossfade from static villa exterior photo (0 -> 0.10) into walkthrough video
          const fadeProgress = gsap.utils.clamp(0, 1, currentProgress / 0.1);
          photoEl.style.opacity = String(1 - fadeProgress);
          videoEl.style.opacity = String(fadeProgress);

          // Map full scroll progress [0..1] across entire walkthrough video duration
          if (videoEl.duration && Number.isFinite(videoEl.duration)) {
            targetTime = currentProgress * Math.max(0, videoEl.duration - 0.04);
          }

          if (barEl) {
            barEl.style.transform = `scaleX(${currentProgress})`;
          }

          const pct = Math.round(currentProgress * 100);
          if (pct !== lastReportedPct) {
            lastReportedPct = pct;
            setScrollPercent(pct);
            setIsTourActive(pct > 1 && pct < 99);
          }
        },
      });

      // 60fps ticker interpolation for ultra-smooth trackpad & wheel scrubbing
      const syncVideoFrame = () => {
        if (!videoEl.duration || videoEl.readyState < 1) return;
        smoothedTime += (targetTime - smoothedTime) * 0.28;
        if (!videoEl.seeking && Math.abs(videoEl.currentTime - smoothedTime) > 0.008) {
          videoEl.currentTime = smoothedTime;
        }
      };

      gsap.ticker.add(syncVideoFrame);

      const handleMetadata = () => {
        videoEl.pause();
        if (currentProgress > 0 && videoEl.duration) {
          targetTime = currentProgress * Math.max(0, videoEl.duration - 0.04);
          smoothedTime = targetTime;
          videoEl.currentTime = targetTime;
        }
        trigger.refresh();
      };

      videoEl.addEventListener('loadedmetadata', handleMetadata);

      return () => {
        gsap.ticker.remove(syncVideoFrame);
        videoEl.removeEventListener('loadedmetadata', handleMetadata);
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#0A0F1A]"
    >
      {/* Strictly Contained 100vh Pinned Hero Stage */}
      <div
        ref={pinRef}
        className="relative h-screen min-h-[680px] w-full overflow-hidden bg-[#0A0F1A]"
      >
        {/* Confined Background Media Layer — Never Bleeds Outside Hero */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            ref={photoRef}
            src="/assets/hero-villa.jpg"
            onError={(e) => {
              e.currentTarget.src = '/assets/Luxury_mansion_at_night_14b9a6e2.png';
            }}
            alt="The Hillside Estate twilight architectural exterior"
            className="absolute inset-0 h-full w-full scale-[1.03] object-cover object-center will-change-[opacity]"
            style={{ opacity: 1 }}
          />

          <video
            ref={videoRef}
            src={videoSrc}
            muted
            playsInline
            preload="auto"
            disablePictureInPicture
            aria-hidden="true"
            className="absolute inset-0 h-full w-full scale-[1.03] object-cover object-center will-change-[opacity]"
            style={{ opacity: 0 }}
          />

          {/* Cinematic Dark Gradient Overlays for Crisp Editorial Typography */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0F1A]/85 via-[#0A0F1A]/42 to-[#0A0F1A]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A] via-transparent to-[#0A0F1A]/65" />
        </div>

        {/* 2-Column Foreground Grid */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1380px] flex-col justify-center px-5 pt-24 pb-16 sm:px-8 lg:px-12">
          <div className="max-w-2xl lg:translate-y-4">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase sm:text-xs">
              FIND MORE THAN A HOME.
            </p>

            <h1 className="font-serif-luxury mt-4 text-5xl leading-[1.03] font-medium tracking-[-0.015em] text-white sm:text-6xl xl:text-[74px]">
              Find your
              <br />
              <span className="text-[#D8B882]">place</span>
              <br />
              to thrive.
            </h1>

            <p className="mt-6 max-w-md text-base leading-relaxed font-light text-white/75 sm:text-[17px]">
              Curated properties. Expert guidance.
              <br />
              Extraordinary living.
            </p>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onExploreProperties}
                className="group inline-flex cursor-pointer items-center gap-3.5 rounded-full bg-[#C8A46B] py-2.5 pl-6 pr-2.5 text-sm font-semibold text-[#0A0F1A] shadow-[0_8px_32px_rgba(200,164,107,0.32)] transition-all duration-300 hover:bg-[#D8B882] hover:shadow-[0_10px_36px_rgba(216,184,130,0.45)]"
              >
                <span>Explore Properties</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#0A0F1A]/20 bg-[#0A0F1A]/10 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={onWatchVideo}
                className="group inline-flex cursor-pointer items-center gap-3.5 text-sm font-medium text-white/90 transition-colors hover:text-[#D8B882]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#0A0F1A]/65 backdrop-blur-md transition-all duration-300 group-hover:border-[#C8A46B]/60 group-hover:bg-[#C8A46B]/15">
                  <Play className="ml-0.5 h-4 w-4 fill-current text-[#C8A46B]" />
                </span>
                <span>Watch Video</span>
              </button>
            </div>
          </div>

          {/* Mobile/Tablet Flow Card (hidden on lg where bottom-right pinned card covers watermark) */}
          <div className="mt-8 w-full max-w-[390px] lg:hidden">
            <div className="rounded-2xl border border-white/15 bg-[#0C1220]/85 p-5 shadow-[0_28px_70px_rgba(0,0,0,0.65)] backdrop-blur-2xl">
              <span className="text-[10px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
                {isHeroReserved ? 'RESERVED / PURCHASED' : 'EXCLUSIVE LISTING'}
              </span>
              <h2 className="font-serif-luxury mt-1.5 text-xl font-medium tracking-[0.04em] text-white">
                {HERO_ESTATE.title}
              </h2>
              <div className="mt-1.5 flex items-center gap-1.5 text-xs text-white/70">
                <MapPin className="h-3.5 w-3.5 text-[#C8A46B]" />
                <span>{HERO_ESTATE.location}</span>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5">
                <p className="text-lg font-semibold text-white">{HERO_ESTATE.priceDisplay}</p>
                <button
                  type="button"
                  onClick={() => onViewProperty(HERO_ESTATE)}
                  className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#D8B882]"
                >
                  <span>View Property</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Floating Frosted-Glass Card anchored at bottom-16 right-8 to cover corner watermark & balance horizontal axis */}
        <div className="hidden lg:block lg:absolute lg:bottom-16 lg:right-8 lg:z-30 lg:w-[390px]">
          <div className="rounded-2xl border border-white/15 bg-[rgba(12,18,32,0.86)] p-6 shadow-[0_28px_80px_rgba(0,0,0,0.75)] backdrop-blur-2xl">
            <span className="text-[10px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
              {isHeroReserved ? 'RESERVED / PURCHASED' : 'EXCLUSIVE LISTING'}
            </span>

            <h2 className="font-serif-luxury mt-2 text-[25px] font-medium tracking-[0.04em] text-white">
              {HERO_ESTATE.title}
            </h2>

            <div className="mt-1.5 flex items-center gap-1.5 text-xs text-white/75">
              <MapPin className="h-3.5 w-3.5 text-[#C8A46B]" />
              <span>{HERO_ESTATE.location}</span>
            </div>

            {/* 3 Spec Columns */}
            <div className="mt-5 grid grid-cols-3 gap-3 border-y border-white/10 py-3.5">
              <div>
                <div className="flex items-center gap-1.5 text-sm font-medium text-white">
                  <BedDouble className="h-4 w-4 text-white/60" />
                  <span>{HERO_ESTATE.beds}</span>
                </div>
                <span className="mt-1 block text-[11px] text-white/55">Beds</span>
              </div>

              <div className="border-x border-white/10 pl-3">
                <div className="flex items-center gap-1.5 text-sm font-medium text-white">
                  <Bath className="h-4 w-4 text-white/60" />
                  <span>{HERO_ESTATE.baths}</span>
                </div>
                <span className="mt-1 block text-[11px] text-white/55">Baths</span>
              </div>

              <div className="pl-2">
                <div className="flex items-center gap-1.5 text-sm font-medium text-white">
                  <Maximize2 className="h-3.5 w-3.5 text-white/60" />
                  <span>{HERO_ESTATE.sqftDisplay}</span>
                </div>
                <span className="mt-1 block text-[11px] text-white/55">Sq Ft</span>
              </div>
            </div>

            {/* Price */}
            <div className="mt-4">
              <p className="text-2xl font-semibold tracking-tight text-white">
                {HERO_ESTATE.priceDisplay}
              </p>
            </div>

            {/* Bottom Row: View Property + Circular Arrow Button */}
            <button
              type="button"
              onClick={() => onViewProperty(HERO_ESTATE)}
              className="group mt-4 flex w-full cursor-pointer items-center justify-between pt-1 text-left transition-colors"
            >
              <span className="text-xs font-medium tracking-wide text-white/85 transition-colors group-hover:text-[#D8B882]">
                View Property
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/[0.05] text-white/85 transition-all duration-300 group-hover:border-[#C8A46B] group-hover:bg-[#C8A46B] group-hover:text-[#0A0F1A]">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Scroll-Tour Progress Bar (kept clear of bottom-right card) */}
        <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 px-5 pb-4 sm:px-8 lg:px-12">
          <div className="flex max-w-[1380px] flex-col lg:max-w-[calc(100%-440px)]">
            <div className="flex items-center justify-between text-[10px] font-medium tracking-[0.22em] text-white/55 uppercase">
              <span>
                {isTourActive
                  ? `Architectural Walkthrough · ${scrollPercent}%`
                  : scrollPercent >= 99
                    ? 'Walkthrough Complete'
                    : 'Scroll to Tour Estate'}
              </span>
              <span className="hidden text-[#C8A46B]/90 sm:inline">
                {isTourActive ? 'Scroll-Synced Cinema' : '01 / Beverly Hills'}
              </span>
            </div>
            <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left bg-gradient-to-r from-[#C8A46B] to-[#D8B882]"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
