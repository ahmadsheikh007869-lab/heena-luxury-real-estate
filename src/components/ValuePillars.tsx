import { ArrowRight, BarChart3, Gem, Home, KeyRound } from 'lucide-react';

interface ValuePillarsProps {
  onSelectPillar: (topic: string) => void;
}

const PILLARS = [
  {
    icon: Gem,
    title: 'Expert Guidance',
    description: 'Local expertise and market insights you can trust.',
    topic: 'Market Advisory & Valuation',
  },
  {
    icon: Home,
    title: 'Curated Listings',
    description: 'Handpicked properties that match your lifestyle.',
    topic: 'Off-Market & Curated Access',
  },
  {
    icon: KeyRound,
    title: 'Seamless Experience',
    description: "From search to signature, we're with you.",
    topic: 'White-Glove Transaction Concierge',
  },
  {
    icon: BarChart3,
    title: 'Smart Investment',
    description: 'Build wealth with strategic real estate decisions.',
    topic: 'Portfolio & Acquisition Strategy',
  },
];

export function ValuePillars({ onSelectPillar }: ValuePillarsProps) {
  return (
    <section
      id="pillars"
      className="mx-auto max-w-[1380px] scroll-mt-24 px-5 pt-6 pb-20 sm:px-8 lg:px-12"
    >
      <div className="js-reveal-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          return (
            <button
              key={pillar.title}
              type="button"
              onClick={() => onSelectPillar(pillar.topic)}
              className="js-reveal-card glass-card-subtle group flex cursor-pointer flex-col justify-between rounded-2xl p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A46B]/35 hover:shadow-[0_20px_50px_rgba(0,0,0,0.45)] sm:p-7"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C8A46B]/25 bg-[#C8A46B]/10 text-[#C8A46B] transition-colors group-hover:border-[#C8A46B]/50 group-hover:bg-[#C8A46B]/20">
                  <Icon className="h-5 w-5 stroke-[1.5]" />
                </div>

                <h3 className="mt-5 text-base font-semibold tracking-tight text-white">
                  {pillar.title}
                </h3>

                <p className="mt-2 text-[13px] leading-relaxed text-white/60">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-7">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/75 transition-all duration-300 group-hover:border-[#C8A46B] group-hover:bg-[#C8A46B] group-hover:text-[#0A0F1A]">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
