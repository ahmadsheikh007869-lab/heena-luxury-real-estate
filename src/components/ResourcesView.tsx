import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Calculator, CheckCircle2, TrendingUp } from 'lucide-react';

interface ResourcesViewProps {
  onOpenConsultation: (topic?: string) => void;
}

const GUIDES = [
  {
    tag: 'ACQUISITION GUIDE',
    title: 'Coastal & Hillside Due Diligence Checklist',
    summary:
      'Geotechnical core reports, coastal setback verifications, and off-grid solar microgrid inspections before closing.',
    points: [
      'Verify LiDAR boundary & bluff stability certification',
      'Inspect STC acoustic rating on floor-to-ceiling glazing',
      'Audit Savant smart-home & radiant thermal commissioning',
    ],
  },
  {
    tag: 'ARCHITECTURE BRIEF',
    title: 'Material Longevity: Limestone, Teak & Brass',
    summary:
      'How PVD champagne brass, honed Italian travertine, and marine-grade bronze preserve structural elegance in coastal climates.',
    points: [
      'Specify nano-sealed honed marble in wet spa suites',
      'Use kiln-smoked teak for zero-warp exterior soffits',
      'Calibrate 3000K recessed lighting for twilight harmony',
    ],
  },
];

export function ResourcesView({ onOpenConsultation }: ResourcesViewProps) {
  const [propertyPrice, setPropertyPrice] = useState(14500000);
  const [downPaymentPct, setDownPaymentPct] = useState(30);
  const [interestRate, setInterestRate] = useState(5.75);
  const [tenureYears, setTenureYears] = useState(20);
  const [annualAppreciation, setAnnualAppreciation] = useState(6.5);

  const metrics = useMemo(() => {
    const downPayment = (propertyPrice * downPaymentPct) / 100;
    const loanAmount = Math.max(0, propertyPrice - downPayment);
    const monthlyRate = interestRate / 100 / 12;
    const totalMonths = tenureYears * 12;

    let monthlyEmi = 0;
    if (loanAmount > 0 && monthlyRate > 0 && totalMonths > 0) {
      const factor = Math.pow(1 + monthlyRate, totalMonths);
      monthlyEmi = (loanAmount * monthlyRate * factor) / (factor - 1);
    } else if (loanAmount > 0 && totalMonths > 0) {
      monthlyEmi = loanAmount / totalMonths;
    }

    const totalInterest = Math.max(0, monthlyEmi * totalMonths - loanAmount);
    const projectedFiveYearValue =
      propertyPrice * Math.pow(1 + annualAppreciation / 100, 5);
    const fiveYearAppreciationGain = projectedFiveYearValue - propertyPrice;
    const fiveYearRoiPct =
      downPayment > 0 ? (fiveYearAppreciationGain / downPayment) * 100 : 0;

    return {
      downPayment,
      loanAmount,
      monthlyEmi,
      totalInterest,
      projectedFiveYearValue,
      fiveYearAppreciationGain,
      fiveYearRoiPct,
    };
  }, [propertyPrice, downPaymentPct, interestRate, tenureYears, annualAppreciation]);

  return (
    <div className="bg-gradient-to-b from-[#0A0F1A] via-[#0F1729] to-[#0A0F1A] pt-32 pb-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="js-reveal-up border-b border-white/10 pb-10">
          <p className="text-[11px] font-semibold tracking-[0.26em] text-[#C8A46B] uppercase">
            CLIENT INTELLIGENCE &amp; TOOLS
          </p>
          <h1 className="font-serif-luxury mt-3 text-4xl font-medium text-white sm:text-5xl">
            Acquisition Guides &amp; Financial Modeling
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
            Evaluate financing structures, model 5-year appreciation equity, and review HEENA’s
            private architectural due-diligence checklists.
          </p>
        </div>

        {/* Interactive Champagne Gold EMI & 5-Year ROI Calculator */}
        <section className="js-reveal-up mt-14">
          <div className="glass-panel grid grid-cols-1 gap-10 rounded-3xl p-6 shadow-[0_28px_80px_rgba(0,0,0,0.65)] sm:p-10 lg:grid-cols-12">
            {/* Left: Interactive Sliders */}
            <div className="space-y-6 lg:col-span-7">
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#C8A46B] uppercase">
                <Calculator className="h-4 w-4" />
                <span>Interactive EMI &amp; 5-Year ROI Calculator</span>
              </div>
              <h2 className="font-serif-luxury text-2xl font-medium text-white sm:text-3xl">
                Private Wealth &amp; Acquisition Modeler
              </h2>

              <div className="space-y-5 pt-2">
                <div>
                  <div className="flex justify-between text-xs">
                    <span className="text-white/75">Property Acquisition Price</span>
                    <span className="font-semibold text-[#D8B882]">
                      ${propertyPrice.toLocaleString()}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={2000000}
                    max={30000000}
                    step={250000}
                    value={propertyPrice}
                    onChange={(e) => setPropertyPrice(Number(e.target.value))}
                    className="mt-2 h-1.5 w-full cursor-pointer accent-[#C8A46B]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-white/75">Down Payment</span>
                      <span className="font-semibold text-[#D8B882]">{downPaymentPct}%</span>
                    </div>
                    <input
                      type="range"
                      min={15}
                      max={70}
                      step={5}
                      value={downPaymentPct}
                      onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                      className="mt-2 h-1.5 w-full cursor-pointer accent-[#C8A46B]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-white/75">Private Bank Rate</span>
                      <span className="font-semibold text-[#D8B882]">{interestRate}%</span>
                    </div>
                    <input
                      type="range"
                      min={3.5}
                      max={8.5}
                      step={0.25}
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="mt-2 h-1.5 w-full cursor-pointer accent-[#C8A46B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-white/75">Loan Tenure</span>
                      <span className="font-semibold text-[#D8B882]">{tenureYears} Years</span>
                    </div>
                    <input
                      type="range"
                      min={5}
                      max={30}
                      step={5}
                      value={tenureYears}
                      onChange={(e) => setTenureYears(Number(e.target.value))}
                      className="mt-2 h-1.5 w-full cursor-pointer accent-[#C8A46B]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs">
                      <span className="text-white/75">Est. Annual Appreciation</span>
                      <span className="font-semibold text-[#D8B882]">{annualAppreciation}%</span>
                    </div>
                    <input
                      type="range"
                      min={2}
                      max={12}
                      step={0.5}
                      value={annualAppreciation}
                      onChange={(e) => setAnnualAppreciation(Number(e.target.value))}
                      className="mt-2 h-1.5 w-full cursor-pointer accent-[#C8A46B]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Computed Champagne Gold Results Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#C8A46B]/30 bg-[#0A0F1A]/90 p-6 lg:col-span-5">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] text-[#C8A46B] uppercase">
                  <TrendingUp className="h-3.5 w-3.5" />
                  <span>Projected Acquisition Metrics</span>
                </span>

                <div className="mt-5 border-b border-white/10 pb-5">
                  <span className="text-xs text-white/60">Estimated Monthly EMI</span>
                  <p className="font-serif-luxury mt-1 text-4xl font-medium text-[#D8B882]">
                    ${Math.round(metrics.monthlyEmi).toLocaleString()}
                    <span className="text-sm font-normal text-white/55"> / mo</span>
                  </p>
                </div>

                <div className="mt-5 space-y-3 text-xs">
                  <div className="flex justify-between">
                    <span className="text-white/60">Initial Down Payment</span>
                    <span className="font-semibold text-white">
                      ${Math.round(metrics.downPayment).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Financed Principal</span>
                    <span className="font-semibold text-white">
                      ${Math.round(metrics.loanAmount).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">5-Year Projected Property Value</span>
                    <span className="font-semibold text-[#D8B882]">
                      ${Math.round(metrics.projectedFiveYearValue).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-white/10 pt-3">
                    <span className="text-white/75">5-Year Appreciation Equity Gain</span>
                    <span className="font-semibold text-[#D8B882]">
                      +${Math.round(metrics.fiveYearAppreciationGain).toLocaleString()} (
                      {metrics.fiveYearRoiPct.toFixed(0)}% on Down Payment)
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenConsultation(
                    `Financing & ROI Advisory ($${propertyPrice.toLocaleString()})`
                  )
                }
                className="group mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#C8A46B] py-3 text-xs font-semibold text-[#0A0F1A] transition-colors hover:bg-[#D8B882]"
              >
                <span>Request Private Banking Introductions</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </section>

        {/* Buyer Guides & Investment Checklists */}
        <section className="mt-20">
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-[#C8A46B] uppercase">
            <BookOpen className="h-4 w-4" />
            <span>BUYER GUIDES &amp; CHECKLISTS</span>
          </div>
          <h2 className="font-serif-luxury mt-2 text-3xl font-medium text-white">
            Essential Dossiers for Discerning Buyers
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {GUIDES.map((guide) => (
              <div key={guide.title} className="glass-card-subtle rounded-2xl p-6 sm:p-8">
                <span className="text-[10px] font-semibold tracking-[0.2em] text-[#C8A46B] uppercase">
                  {guide.tag}
                </span>
                <h3 className="font-serif-luxury mt-2 text-2xl font-medium text-white">
                  {guide.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/70">{guide.summary}</p>
                <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
                  {guide.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-xs text-white/80">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8A46B]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
