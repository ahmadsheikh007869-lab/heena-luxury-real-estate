import { useEffect, useState } from 'react';
import { CheckCircle2, Phone, X } from 'lucide-react';

export type ConsultMode = 'Buy Property' | 'Custom Build' | 'Schedule a Visit';

interface ConsultationModalProps {
  isOpen: boolean;
  initialTopic?: string;
  initialMode?: ConsultMode;
  onClose: () => void;
}

const MODES: { label: ConsultMode; helper: string }[] = [
  { label: 'Buy Property', helper: 'Purchase an existing residence' },
  { label: 'Custom Build', helper: 'Commission a bespoke architectural villa' },
  { label: 'Schedule a Visit', helper: 'Book an in-person or live video tour' },
];

export function ConsultationModal({
  isOpen,
  initialTopic = 'Private Buyer Consultation',
  initialMode = 'Schedule a Visit',
  onClose,
}: ConsultationModalProps) {
  const [mode, setMode] = useState<ConsultMode>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(initialTopic);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setTopic(initialTopic);
    setMode(initialMode);
    setSubmitted(false);
  }, [initialTopic, initialMode, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060911]/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      onClick={onClose}
    >
      <div
        className="glass-panel relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl p-6 shadow-[0_32px_80px_rgba(0,0,0,0.75)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition-colors hover:border-[#C8A46B]/60 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C8A46B]/40 bg-[#C8A46B]/15 text-[#C8A46B]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3
              id="consultation-modal-title"
              className="font-serif-luxury mt-5 text-3xl font-medium text-white"
            >
              Consultation Confirmed
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              Thank you, <span className="font-medium text-white">{name}</span>. A senior
              HEENA Luxury Estates private advisor will reach out on{' '}
              <span className="text-[#D8B882]">{phone}</span> regarding{' '}
              <span className="font-medium text-white">{mode}</span> ({topic}).
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-8 inline-flex cursor-pointer items-center justify-center rounded-full bg-[#C8A46B] px-7 py-3 text-sm font-semibold text-[#0A0F1A] transition-colors hover:bg-[#D8B882]"
            >
              Return to Portfolio
            </button>
          </div>
        ) : (
          <>
            <span className="text-[10px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
              HEENA PRIVATE CLIENT ADVISORY
            </span>
            <h3
              id="consultation-modal-title"
              className="font-serif-luxury mt-2 text-3xl font-medium text-white"
            >
              Book a Consultation
            </h3>
            <p className="mt-1.5 text-xs text-white/65">
              {topic} — select your preferred engagement path below.
            </p>

            {/* 3 Selectable Pill Tabs */}
            <div className="mt-5 grid grid-cols-3 gap-2">
              {MODES.map((item) => {
                const active = mode === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setMode(item.label)}
                    className={`cursor-pointer rounded-full px-2.5 py-2 text-[11px] font-semibold transition-all ${
                      active
                        ? 'bg-[#C8A46B] text-[#0A0F1A] shadow-[0_4px_16px_rgba(200,164,107,0.3)]'
                        : 'border border-white/12 bg-white/[0.04] text-white/75 hover:border-[#C8A46B]/50 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-[11px] text-[#D8B882]/85">
              {MODES.find((m) => m.label === mode)?.helper}
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="consult-name"
                  className="block text-xs font-medium text-white/75"
                >
                  Full Name
                </label>
                <input
                  id="consult-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alexander Sterling"
                  className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0A0F1A]/75 px-4 py-3 text-sm text-white placeholder-white/35 focus:border-[#C8A46B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="consult-phone"
                    className="block text-xs font-medium text-white/75"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <div className="relative mt-1.5">
                    <Phone className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-white/40" />
                    <input
                      id="consult-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (310) 555-0194"
                      className="w-full rounded-xl border border-white/12 bg-[#0A0F1A]/75 py-3 pr-4 pl-10 text-sm text-white placeholder-white/35 focus:border-[#C8A46B] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="consult-email"
                    className="block text-xs font-medium text-white/75"
                  >
                    Email Address (Optional)
                  </label>
                  <input
                    id="consult-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@sterlingcapital.com"
                    className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0A0F1A]/75 px-4 py-3 text-sm text-white placeholder-white/35 focus:border-[#C8A46B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="consult-notes"
                  className="block text-xs font-medium text-white/75"
                >
                  Preferred Date / Note
                </label>
                <textarea
                  id="consult-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share preferred viewing dates, plot dimensions, or customization goals..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-white/12 bg-[#0A0F1A]/75 px-4 py-3 text-sm text-white placeholder-white/35 focus:border-[#C8A46B] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="mt-2 w-full cursor-pointer rounded-full bg-[#C8A46B] py-3.5 text-sm font-semibold text-[#0A0F1A] shadow-[0_8px_28px_rgba(200,164,107,0.3)] transition-all hover:bg-[#D8B882]"
              >
                Submit Request
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
