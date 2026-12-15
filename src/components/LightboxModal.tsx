import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GallerySlide } from '../data/properties';

interface LightboxModalProps {
  slides: GallerySlide[];
  initialIndex: number;
  title: string;
  isOpen: boolean;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

export function LightboxModal({
  slides,
  initialIndex,
  title,
  isOpen,
  onIndexChange,
  onClose,
}: LightboxModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowRight') {
        onIndexChange((initialIndex + 1) % slides.length);
      } else if (e.key === 'ArrowLeft') {
        onIndexChange((initialIndex - 1 + slides.length) % slides.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, initialIndex, slides.length, onIndexChange, onClose]);

  if (!isOpen || !slides.length) return null;

  const current = slides[initialIndex] ?? slides[0];

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex flex-col justify-between bg-[#04070E]/96 p-4 backdrop-blur-2xl sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} Fullscreen Lightbox`}
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="mx-auto flex w-full max-w-[1440px] items-center justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <span className="text-[10px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
            {current.label} · {String(initialIndex + 1).padStart(2, '0')} /{' '}
            {String(slides.length).padStart(2, '0')}
          </span>
          <h3 className="font-serif-luxury mt-1 text-xl font-medium text-white sm:text-2xl">
            {title}
          </h3>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close fullscreen view"
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-[#C8A46B] hover:text-[#D8B882]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Centered Image */}
      <div
        className="relative mx-auto flex max-h-[76vh] w-full max-w-[1440px] flex-1 items-center justify-center py-4"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={current.url}
          alt={`${title} — ${current.label}`}
          className="max-h-full max-w-full rounded-2xl border border-white/10 object-contain shadow-[0_32px_96px_rgba(0,0,0,0.9)]"
        />

        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => onIndexChange((initialIndex - 1 + slides.length) % slides.length)}
              aria-label="Previous fullscreen image"
              className="absolute top-1/2 left-2 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0A0F1A]/80 text-white backdrop-blur-md transition-all hover:border-[#C8A46B] hover:bg-[#C8A46B] hover:text-[#0A0F1A] sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => onIndexChange((initialIndex + 1) % slides.length)}
              aria-label="Next fullscreen image"
              className="absolute top-1/2 right-2 flex h-12 w-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#0A0F1A]/80 text-white backdrop-blur-md transition-all hover:border-[#C8A46B] hover:bg-[#C8A46B] hover:text-[#0A0F1A] sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Bottom Thumbnail Strip */}
      <div
        className="mx-auto flex max-w-full items-center gap-2.5 overflow-x-auto pb-1"
        onClick={(e) => e.stopPropagation()}
      >
        {slides.map((slide, idx) => (
          <button
            key={`${slide.label}-${idx}`}
            type="button"
            onClick={() => onIndexChange(idx)}
            className={`h-14 w-24 shrink-0 cursor-pointer overflow-hidden rounded-lg border transition-all ${
              idx === initialIndex
                ? 'border-[#C8A46B] ring-1 ring-[#C8A46B]/60'
                : 'border-white/15 opacity-55 hover:opacity-100'
            }`}
          >
            <img src={slide.url} alt={slide.label} className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>,
    document.body
  );
}
