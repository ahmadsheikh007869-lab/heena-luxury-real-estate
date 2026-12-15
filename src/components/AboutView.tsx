import { ArrowRight, Award, Building2, Check, MapPin, ShieldCheck, Star, Users } from 'lucide-react';

interface AboutViewProps {
  onOpenConsultation: (topic?: string) => void;
}

const STANDARDS = [
  {
    title: 'Structural Steel & Seismic Precision',
    detail: 'Post-tensioned architectural cantilevers engineered beyond coastal seismic codes.',
  },
  {
    title: 'Museum-Grade Stone & Timber',
    detail: 'Direct quarry selection of Italian Statuario, travertine, and FSC smoked teak.',
  },
  {
    title: 'Calibrated 3000K Architectural Light',
    detail: 'Custom night-scene lighting choreography paired with German low-iron acoustic glazing.',
  },
];

const LEADERSHIP = [
  {
    name: 'Heena Kapoor',
    role: 'Founder & Managing Principal',
    bio: '15+ years leading trophy residential architecture and discreet family-office placements.',
  },
  {
    name: 'Julian Vance, AIA',
    role: 'Director of Architectural Design',
    bio: 'Oversees bespoke villa proportions, structural cantilevers, and material specification.',
  },
  {
    name: 'Claire Montgomery',
    role: 'Head of Private Acquisitions',
    bio: 'Advises international collectors across Beverly Hills, Malibu, Manhattan, and Miami.',
  },
];

const OFFICES = [
  { city: 'Beverly Hills', address: '420 N Camden Dr, Penthouse Suite, CA 90210' },
  { city: 'Manhattan', address: '712 Fifth Ave, 38th Floor, NY 10019' },
  { city: 'Malibu', address: '23410 Civic Center Way, CA 90265' },
  { city: 'Miami Beach', address: '1691 Michigan Ave, Suite 500, FL 33139' },
];

export function AboutView({ onOpenConsultation }: AboutViewProps) {
  return (
    <div className="bg-gradient-to-b from-[#0A0F1A] via-[#0F1729] to-[#0A0F1A] pt-32 pb-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Philosophy Hero Split */}
        <div className="js-reveal-up grid grid-cols-1 items-center gap-12 border-b border-white/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase">
              ABOUT HEENA LUXURY ESTATES
            </p>
            <h1 className="font-serif-luxury mt-3 text-4xl leading-tight font-medium text-white sm:text-5xl">
              Architectural Provenance. Enduring Craft.
            </h1>
            <p className="mt-5 text-sm leading-relaxed text-white/75 sm:text-base">
              Founded as an architectural advisory and private brokerage, HEENA unites bespoke
              design, master construction oversight, and confidential market placement—shaping
              residences conceived to endure across generations.
            </p>

            <button
              type="button"
              onClick={() => onOpenConsultation('Private Leadership Briefing')}
              className="group mt-8 inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#C8A46B] py-3 pl-6 pr-3 text-xs font-semibold text-[#0A0F1A] transition-all hover:bg-[#D8B882]"
            >
              <span>Connect With Our Principals</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/12 shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
              <img
                src="/images/neoclassical-manor.jpg"
                alt="HEENA Luxury Estates Architectural Manor"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Track Record Stats */}
        <div className="js-reveal-up glass-panel mt-14 grid grid-cols-2 gap-6 rounded-2xl p-6 sm:p-8 lg:grid-cols-4">
          {[
            { icon: Users, value: '10,000+', label: 'Clients Advised' },
            { icon: Building2, value: '5,000+', label: 'Properties Placed' },
            { icon: Award, value: '15+', label: 'Years of Excellence' },
            { icon: Star, value: '4.9/5', label: 'Client Satisfaction' },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#C8A46B]/30 bg-[#C8A46B]/10 text-[#C8A46B]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-serif-luxury text-3xl font-medium text-white">
                    {stat.value}
                  </p>
                  <p className="text-xs text-white/60">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Construction Quality Standards */}
        <section className="mt-20">
          <span className="text-[11px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
            CONSTRUCTION STANDARDS
          </span>
          <h2 className="font-serif-luxury mt-2 text-3xl font-medium text-white">
            Zero-Compromise Engineering &amp; Finish Discipline
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {STANDARDS.map((item) => (
              <div key={item.title} className="glass-card-subtle rounded-2xl p-6">
                <ShieldCheck className="h-6 w-6 text-[#C8A46B]" />
                <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-white/65">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Leadership Team */}
        <section className="mt-20">
          <span className="text-[11px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
            LEADERSHIP
          </span>
          <h2 className="font-serif-luxury mt-2 text-3xl font-medium text-white">
            Principals &amp; Architectural Directors
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {LEADERSHIP.map((leader) => (
              <div key={leader.name} className="glass-card-subtle rounded-2xl p-6">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-[#C8A46B] uppercase">
                  <Check className="h-3 w-3" />
                  <span>HEENA Principal</span>
                </span>
                <h3 className="font-serif-luxury mt-2 text-2xl font-medium text-white">
                  {leader.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#D8B882]">{leader.role}</p>
                <p className="mt-3 text-xs leading-relaxed text-white/65">{leader.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Private Offices */}
        <section className="mt-20">
          <span className="text-[11px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
            GLOBAL PRESENCE
          </span>
          <h2 className="font-serif-luxury mt-2 text-3xl font-medium text-white">
            Private Client Offices
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OFFICES.map((office) => (
              <div key={office.city} className="glass-card-subtle rounded-2xl p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <MapPin className="h-4 w-4 text-[#C8A46B]" />
                  <span>{office.city}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-white/60">{office.address}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
