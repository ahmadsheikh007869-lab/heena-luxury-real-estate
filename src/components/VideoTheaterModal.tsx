import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface VideoTheaterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookTour: () => void;
}

export function VideoTheaterModal({
  isOpen,
  onClose,
  onBookTour,
}: VideoTheaterModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isOpen) {
      video.currentTime = 0;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050810]/90 p-4 backdrop-blur-lg sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="The Hillside Estate Architectural Walkthrough"
      onClick={onClose}
    >
      <div
        className="glass-panel relative w-full max-w-5xl overflow-hidden rounded-2xl shadow-[0_32px_96px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.22em] text-[#C8A46B] uppercase">
              CINEMATIC WALKTHROUGH
            </span>
            <h3 className="font-serif-luxury text-xl font-medium text-white">
              The Hillside Estate — Beverly Hills, CA
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookTour();
              }}
              className="hidden cursor-pointer rounded-full bg-[#C8A46B] px-5 py-2 text-xs font-semibold text-[#0A0F1A] transition-colors hover:bg-[#D8B882] sm:inline-flex"
            >
              Schedule Private Viewing
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close video theater"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:border-[#C8A46B]/60 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <video
            ref={videoRef}
            src="/assets/VN20261215_190745.mp4"
            poster="/assets/hero-villa.jpg"
            controls
            autoPlay
            playsInline
            className="h-full w-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
