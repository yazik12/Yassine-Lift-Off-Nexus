import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { CASE_STUDIES, FINANCE_APP_MODULES } from '../data/advisoryData';
import {
  calculateFinancePlan,
  formatCurrency,
  getAdjacentCaseStudies,
} from '../utils/planningLogic';
import { navigateTo } from '../utils/router';
import { VisualCaseStudyPage } from './VisualCaseStudyPage';
import { GreenZoneCaseStudyPage } from './GreenZoneCaseStudyPage';
import { CreativeDriveCaseStudyPage } from './CreativeDriveCaseStudyPage';
import { AuraDentalCaseStudyPage } from './AuraDentalCaseStudyPage';
import type { CaseStudy, FinanceModuleKey, PaycheckFrequency } from '../types/advisory';

interface CaseStudyPageProps {
  study: CaseStudy;
}

export function CaseStudyPage({ study }: CaseStudyPageProps) {
  if (study.slug === 'aura-dental-collective') {
    return <AuraDentalCaseStudyPage study={study} />;
  }

  if (study.slug === 'creativedrive') {
    return <CreativeDriveCaseStudyPage study={study} />;
  }

  if (study.slug === 'green-zone-traffic-madrid') {
    return <GreenZoneCaseStudyPage study={study} />;
  }

  if (study.visualLayout) {
    return <VisualCaseStudyPage study={study} />;
  }

  const { next } = getAdjacentCaseStudies(study.slug, CASE_STUDIES);

  // Interactive preview state when viewing the Personal Finance Planning App case study
  const [activeModule, setActiveModule] = useState<FinanceModuleKey>('annual');
  const [annualGrossIncome, setAnnualGrossIncome] = useState<number>(180000);
  const [effectiveTaxRatePct, setEffectiveTaxRatePct] = useState<number>(24);
  const [fixedObligationsPct, setFixedObligationsPct] = useState<number>(42);
  const [wealthReservePct, setWealthReservePct] = useState<number>(28);
  const [paycheckFrequency, setPaycheckFrequency] =
    useState<PaycheckFrequency>('semimonthly');

  const plan = useMemo(
    () =>
      calculateFinancePlan({
        annualGrossIncome,
        effectiveTaxRatePct,
        fixedObligationsPct,
        wealthReservePct,
        paycheckFrequency,
      }),
    [
      annualGrossIncome,
      effectiveTaxRatePct,
      fixedObligationsPct,
      wealthReservePct,
      paycheckFrequency,
    ]
  );

  const selectedModuleMeta =
    FINANCE_APP_MODULES.find((m) => m.key === activeModule) ?? FINANCE_APP_MODULES[0];

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    navigateTo(target);
  };

  return (
    <main className="bg-[#FAF3F1]">
      {/* Breadcrumb & Header Band */}
      <section className="border-b border-[#E6D5CE] bg-[#FAF3F1] pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <a
            href="/work"
            onClick={(e) => handleNav(e, '/work')}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#595350] transition-colors hover:text-[#231F1E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Ventures</span>
          </a>

          <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs text-[#595350]">
            <span className="tabular-nums text-[#8F533B]">Venture {study.number}</span>
            <span aria-hidden="true">·</span>
            <span className="uppercase tracking-[0.12em] text-[#231F1E]">
              {study.industry}
            </span>
            <span aria-hidden="true">·</span>
            <span>{study.horizon}</span>
            <span aria-hidden="true">·</span>
            <span>{study.engagementModel}</span>
          </div>

          <h1 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#231F1E]">
            {study.name}: {study.executiveHeadline}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-[1.7] text-[#595350] sm:text-lg">
            {study.summary}
          </p>

          {study.imageUrl && (
            <div className="mt-8 overflow-hidden border border-[#E6D5CE] bg-[#F3E6E1]">
              <img
                src={study.imageUrl}
                alt={study.imageAlt}
                width={1200}
                height={896}
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          {/* Key Snapshot Bar */}
          <dl className="mt-8 grid grid-cols-2 gap-px border border-[#E6D5CE] bg-[#E6D5CE] sm:grid-cols-4">
            {study.snapshot.map((metric) => (
              <div key={metric.label} className="bg-white p-5">
                <dt className="text-xs text-[#595350]">{metric.label}</dt>
                <dd className="mt-1.5 font-mono text-lg font-medium tabular-nums text-[#231F1E]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          {study.referenceBrands && study.referenceBrands.length > 0 && (
            <div className="mt-6 flex flex-col gap-2 border-b border-[#E6D5CE] pb-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <p className="shrink-0 font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
                {study.referenceBrandsLabel ?? 'Referenced Organizations'}
              </p>
              <p className="text-xs leading-relaxed text-[#595350] sm:text-right">
                {study.referenceBrands.map((brand, idx) => (
                  <span key={brand}>
                    <span className="font-medium text-[#231F1E]">{brand}</span>
                    {idx < study.referenceBrands!.length - 1 && (
                      <span className="mx-2 text-[#C8B2A9]" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Planning Engine for the Personal Finance App Venture ONLY */}
      {study.kind === 'b2c_app' && (
        <section className="border-b border-[#E6D5CE] bg-white py-14">
          <div className="mx-auto max-w-5xl px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-[#E6D5CE] pb-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8F533B]">
                  Live Interactive Architecture
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-[#231F1E]">
                  Four Integrated Planning Views
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Finance Planning Views"
                className="flex flex-wrap gap-1 border border-[#E6D5CE] bg-[#FAF3F1] p-1"
              >
                {FINANCE_APP_MODULES.map((mod) => {
                  const isSelected = activeModule === mod.key;
                  return (
                    <button
                      key={mod.key}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveModule(mod.key)}
                      className={`min-h-[38px] px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                        isSelected
                          ? 'bg-[#A66244] text-white'
                          : 'text-[#595350] hover:text-[#231F1E]'
                      }`}
                    >
                      {mod.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="border border-[#E6D5CE] bg-[#FAF3F1] p-6 lg:col-span-5">
                <h3 className="font-serif text-lg font-medium text-[#231F1E]">
                  Input Parameters
                </h3>
                <div className="mt-5 space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label htmlFor="gross-income" className="font-medium text-[#231F1E]">
                        Annual Gross Income
                      </label>
                      <span className="font-mono font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.annualGrossIncome)}
                      </span>
                    </div>
                    <input
                      id="gross-income"
                      type="range"
                      min={40000}
                      max={600000}
                      step={5000}
                      value={annualGrossIncome}
                      onChange={(e) => setAnnualGrossIncome(Number(e.target.value))}
                      className="mt-2 w-full accent-[#A66244]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label htmlFor="tax-rate" className="font-medium text-[#231F1E]">
                        Effective Tax Reserve (%)
                      </label>
                      <span className="font-mono font-medium tabular-nums text-[#231F1E]">
                        {effectiveTaxRatePct}%
                      </span>
                    </div>
                    <input
                      id="tax-rate"
                      type="range"
                      min={10}
                      max={45}
                      step={1}
                      value={effectiveTaxRatePct}
                      onChange={(e) => setEffectiveTaxRatePct(Number(e.target.value))}
                      className="mt-2 w-full accent-[#A66244]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label htmlFor="fixed-pct" className="font-medium text-[#231F1E]">
                        Fixed Obligations (% of Net)
                      </label>
                      <span className="font-mono font-medium tabular-nums text-[#231F1E]">
                        {fixedObligationsPct}%
                      </span>
                    </div>
                    <input
                      id="fixed-pct"
                      type="range"
                      min={20}
                      max={70}
                      step={1}
                      value={fixedObligationsPct}
                      onChange={(e) => {
                        const nextFixed = Number(e.target.value);
                        setFixedObligationsPct(nextFixed);
                        if (nextFixed + wealthReservePct > 95) {
                          setWealthReservePct(Math.max(0, 95 - nextFixed));
                        }
                      }}
                      className="mt-2 w-full accent-[#A66244]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <label htmlFor="wealth-pct" className="font-medium text-[#231F1E]">
                        Wealth Reserve (% of Net)
                      </label>
                      <span className="font-mono font-medium tabular-nums text-[#231F1E]">
                        {wealthReservePct}%
                      </span>
                    </div>
                    <input
                      id="wealth-pct"
                      type="range"
                      min={5}
                      max={Math.max(5, 95 - fixedObligationsPct)}
                      step={1}
                      value={wealthReservePct}
                      onChange={(e) => setWealthReservePct(Number(e.target.value))}
                      className="mt-2 w-full accent-[#A66244]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="paycheck-frequency"
                      className="block text-xs font-medium text-[#231F1E]"
                    >
                      Paycheck Cadence
                    </label>
                    <select
                      id="paycheck-frequency"
                      value={paycheckFrequency}
                      onChange={(e) =>
                        setPaycheckFrequency(e.target.value as PaycheckFrequency)
                      }
                      className="mt-1.5 w-full border border-[#E6D5CE] bg-white px-3 py-2 text-sm text-[#231F1E]"
                    >
                      <option value="biweekly">Bi-Weekly (26 Paychecks / Year)</option>
                      <option value="semimonthly">Semi-Monthly (24 Paychecks / Year)</option>
                      <option value="monthly">Monthly (12 Paychecks / Year)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="border border-[#E6D5CE] bg-white p-6 lg:col-span-7">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E6D5CE] pb-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
                      {selectedModuleMeta.subtitle}
                    </span>
                    <h3 className="mt-1 font-serif text-xl font-medium text-[#231F1E]">
                      {selectedModuleMeta.label} Ledger
                    </h3>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#595350]">
                    Discretionary: {plan.discretionaryPct}%
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[#595350]">
                  {selectedModuleMeta.description}
                </p>

                {activeModule === 'annual' && (
                  <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="border border-[#E6D5CE] bg-[#FAF3F1] p-4">
                      <dt className="text-xs text-[#595350]">Annual Tax Reserve</dt>
                      <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.annualTaxReserve)}
                      </dd>
                    </div>
                    <div className="border border-[#E6D5CE] bg-[#FAF3F1] p-4">
                      <dt className="text-xs text-[#595350]">Annual Net Spendable</dt>
                      <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.annualNetSpendable)}
                      </dd>
                    </div>
                    <div className="border border-[#E6D5CE] p-4">
                      <dt className="text-xs text-[#595350]">Fixed Obligations</dt>
                      <dd className="mt-1 font-mono text-base font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.annualFixedObligations)}
                      </dd>
                    </div>
                    <div className="border border-[#E6D5CE] p-4">
                      <dt className="text-xs text-[#595350]">
                        Wealth Reserve &amp; Discretionary
                      </dt>
                      <dd className="mt-1 font-mono text-base font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.annualWealthReserve)} /{' '}
                        {formatCurrency(plan.annualDiscretionary)}
                      </dd>
                    </div>
                  </dl>
                )}

                {activeModule === 'monthly' && (
                  <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="border border-[#E6D5CE] bg-[#FAF3F1] p-4">
                      <dt className="text-xs text-[#595350]">Monthly Net Cashflow</dt>
                      <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.monthlyNet)}
                      </dd>
                    </div>
                    <div className="border border-[#E6D5CE] bg-[#FAF3F1] p-4">
                      <dt className="text-xs text-[#595350]">Monthly Tax Escrow</dt>
                      <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.monthlyTaxReserve)}
                      </dd>
                    </div>
                    <div className="border border-[#E6D5CE] p-4">
                      <dt className="text-xs text-[#595350]">Monthly Fixed Ceiling</dt>
                      <dd className="mt-1 font-mono text-base font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.monthlyFixed)}
                      </dd>
                    </div>
                    <div className="border border-[#E6D5CE] p-4">
                      <dt className="text-xs text-[#595350]">
                        Monthly Wealth / Discretionary
                      </dt>
                      <dd className="mt-1 font-mono text-base font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.monthlyWealth)} /{' '}
                        {formatCurrency(plan.monthlyDiscretionary)}
                      </dd>
                    </div>
                  </dl>
                )}

                {activeModule === 'paycheck' && (
                  <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="border border-[#E6D5CE] bg-[#FAF3F1] p-4">
                      <dt className="text-xs text-[#595350]">
                        Per Paycheck Gross ({plan.paychecksPerYear}/yr)
                      </dt>
                      <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.perPaycheckGross)}
                      </dd>
                    </div>
                    <div className="border border-[#E6D5CE] bg-[#FAF3F1] p-4">
                      <dt className="text-xs text-[#595350]">Per Paycheck Tax Sweep</dt>
                      <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.perPaycheckTaxReserve)}
                      </dd>
                    </div>
                    <div className="border border-[#E6D5CE] p-4">
                      <dt className="text-xs text-[#595350]">Fixed Bills Transfer</dt>
                      <dd className="mt-1 font-mono text-base font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.perPaycheckFixed)}
                      </dd>
                    </div>
                    <div className="border border-[#E6D5CE] p-4">
                      <dt className="text-xs text-[#595350]">
                        Wealth / Spendable
                      </dt>
                      <dd className="mt-1 font-mono text-base font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.perPaycheckWealth)} /{' '}
                        {formatCurrency(plan.perPaycheckDiscretionary)}
                      </dd>
                    </div>
                  </dl>
                )}

                {activeModule === 'tax' && (
                  <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="border border-[#231F1E] bg-[#1F1B1A] p-4 text-white">
                      <dt className="text-xs text-[#BFB3AE]">
                        Quarterly Estimated Tax
                      </dt>
                      <dd className="mt-1 font-mono text-xl font-medium tabular-nums text-[#D59170]">
                        {formatCurrency(plan.quarterlyTaxEstimate)}
                      </dd>
                    </div>
                    <div className="border border-[#E6D5CE] bg-[#FAF3F1] p-4">
                      <dt className="text-xs text-[#595350]">Annual Tax Reserve</dt>
                      <dd className="mt-1 font-mono text-lg font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.annualTaxReserve)}
                      </dd>
                    </div>
                    <div className="border border-[#E6D5CE] p-4">
                      <dt className="text-xs text-[#595350]">Monthly Reserve Sweep</dt>
                      <dd className="mt-1 font-mono text-base font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.monthlyTaxReserve)}
                      </dd>
                    </div>
                    <div className="border border-[#E6D5CE] p-4">
                      <dt className="text-xs text-[#595350]">Per-Deposit Tax Isolation</dt>
                      <dd className="mt-1 font-mono text-base font-medium tabular-nums text-[#231F1E]">
                        {formatCurrency(plan.perPaycheckTaxReserve)}
                      </dd>
                    </div>
                  </dl>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Case Memorandum Body */}
      <section className="border-b border-[#E6D5CE] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-5xl space-y-16 px-6 lg:px-8">
          {/* 01. Behind Closed Doors */}
          <article className="grid grid-cols-1 gap-8 border-b border-[#E6D5CE] pb-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-[#231F1E]">
                {study.behindClosedDoors.heading}
              </h2>
            </div>
            <div className="space-y-4 lg:col-span-8">
              {study.behindClosedDoors.narrative.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-prose text-[15px] leading-[1.75] text-[#595350]"
                >
                  {paragraph}
                </p>
              ))}

              <div className="mt-6 border border-[#E6D5CE] bg-[#FAF3F1] p-6">
                <h3 className="font-mono text-xs uppercase tracking-[0.12em] text-[#8F533B]">
                  {study.disconnectedInputsLabel ?? 'Disconnected Inputs Identified'}
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-[#231F1E]">
                  {study.behindClosedDoors.disconnectedInputs.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="font-mono text-xs tabular-nums text-[#8F533B]">
                        0{idx + 1}
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          {/* 02. Planning & Financial Diagnosis */}
          <article className="grid grid-cols-1 gap-8 border-b border-[#E6D5CE] pb-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-[#231F1E]">
                {study.planningDiagnosis.heading}
              </h2>
            </div>
            <div className="space-y-6 lg:col-span-8">
              {study.planningDiagnosis.narrative.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-prose text-[15px] leading-[1.75] text-[#595350]"
                >
                  {paragraph}
                </p>
              ))}

              <div className="overflow-x-auto border border-[#E6D5CE]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="border-b border-[#E6D5CE] bg-[#FAF3F1] font-mono text-[11px] uppercase tracking-[0.1em] text-[#595350]">
                    <tr>
                      <th className="px-4 py-3 font-medium">
                        {study.tableHeaders?.[0] ?? 'Prior Input'}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {study.tableHeaders?.[1] ?? 'Restructured Input'}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {study.tableHeaders?.[2] ?? 'Commercial Output'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6D5CE] bg-white">
                    {study.planningDiagnosis.inputToOutputShift.map((row, idx) => (
                      <tr key={idx}>
                        <td className="px-4 py-4 align-top text-[#595350]">
                          {row.priorInput}
                        </td>
                        <td className="px-4 py-4 align-top font-medium text-[#231F1E]">
                          {row.restructuredInput}
                        </td>
                        <td className="px-4 py-4 align-top font-medium text-[#231F1E]">
                          {row.commercialOutput}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </article>

          {/* 03. Ecosystem & Sales Policy */}
          <article className="grid grid-cols-1 gap-8 border-b border-[#E6D5CE] pb-14 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-[#231F1E]">
                {study.ecosystemAndSalesPolicy.heading}
              </h2>
            </div>
            <div className="space-y-4 lg:col-span-8">
              {study.ecosystemAndSalesPolicy.narrative.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-prose text-[15px] leading-[1.75] text-[#595350]"
                >
                  {paragraph}
                </p>
              ))}

              <ul className="mt-6 divide-y divide-[#E6D5CE] border border-[#E6D5CE] bg-[#FAF3F1]">
                {study.ecosystemAndSalesPolicy.structuralPillars.map((pillar, idx) => (
                  <li key={idx} className="flex items-start gap-3 px-5 py-4 text-sm text-[#231F1E]">
                    <span className="font-mono text-xs tabular-nums text-[#8F533B]">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* 04. Compounding Commercial Outcome */}
          <article className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-[#231F1E]">
                {study.compoundingOutcome.heading}
              </h2>
            </div>
            <div className="space-y-4 lg:col-span-8">
              {study.compoundingOutcome.narrative.map((paragraph, index) => (
                <p
                  key={index}
                  className="max-w-prose text-[15px] leading-[1.75] text-[#595350]"
                >
                  {paragraph}
                </p>
              ))}

              <div className="mt-6 bg-[#1F1B1A] p-6 text-white">
                <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-[#D59170]">
                  {study.verifiedOutcomesLabel ?? 'Verified Commercial Outcome'}
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {study.compoundingOutcome.verifiedOutcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="font-mono text-xs tabular-nums text-[#D59170]">
                        0{idx + 1}
                      </span>
                      <span className="leading-relaxed">{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          {/* Secondary Optional Execution Buildout (B2B Case Studies Only) */}
          {study.optionalExecutionBuildout && !study.hideOptionalExecution && (
            <article className="border-t border-[#E6D5CE] pt-12">
              <div className="border border-[#E6D5CE] bg-[#FAF3F1] p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
                  Secondary Tier · Deployed Only After Strategic Planification
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-[#231F1E]">
                  Optional Execution Buildout
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#595350]">
                  Once strategy, pricing, and internal workflows were approved, technical
                  commercial infrastructure was optionally deployed inside the plan:
                </p>
                <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {study.optionalExecutionBuildout.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#231F1E]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#8F533B]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* Next Venture & Private Inquiry CTA */}
      <section className="bg-[#FAF3F1] py-16">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 px-6 sm:flex-row sm:items-center lg:px-8">
          {next && (
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
                Next Venture · {next.number}
              </p>
              <a
                href={next.route}
                onClick={(e) => handleNav(e, next.route)}
                className="mt-2 inline-flex items-center gap-2 font-serif text-2xl font-medium text-[#231F1E] transition-colors hover:text-[#8F533B]"
              >
                <span>{next.name}</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <p className="mt-1 text-xs text-[#595350]">{next.industry}</p>
            </div>
          )}

          <a
            href="/apply"
            onClick={(e) => handleNav(e, '/apply')}
            className="inline-flex min-h-[44px] items-center justify-center bg-[#A66244] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8F5237] whitespace-nowrap"
          >
            Private Inquiry →
          </a>
        </div>
      </section>
    </main>
  );
}
