import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { CASE_STUDIES } from '../data/advisoryData';
import { getAdjacentCaseStudies } from '../utils/planningLogic';
import { navigateTo } from '../utils/router';
import type { CaseStudy } from '../types/advisory';

interface GreenZoneCaseStudyPageProps {
  study: CaseStudy;
}

interface ExpandableVisual {
  src: string;
  alt: string;
  label: string;
  caption: string;
}

const STRATEGIC_PILLARS = [
  {
    index: '01',
    title: 'Human Factor & Driver Friction',
    detail:
      'Replacing live-traffic confusion for local commuters and tourists with calm, glanceable visual discipline.',
  },
  {
    index: '02',
    title: 'Traffic Law & Emissions Rules',
    detail:
      'Translating Madrid Central low-pollution mandates and Spain’s July 2018 four-tier system into automated rules.',
  },
  {
    index: '03',
    title: 'Friendly Visual Guidance',
    detail:
      'Delivering unified zone-aware routing across mobile phones and in-car tablets without physical stickers.',
  },
];

const KEY_TAKEAWAY_CARDS = [
  {
    figure: '12 Weeks',
    title: 'End-to-End Mandate',
    detail:
      'Completed from regulatory research and concept architecture through validated mobile and in-car execution.',
  },
  {
    figure: '70%',
    title: 'Android Market Share',
    detail:
      'Spain’s dominant mobile platform prioritized to maximize real-world commuter and tourist adoption.',
  },
  {
    figure: '4-Tier',
    title: 'Automated Classification',
    detail:
      'Supports Spain’s official July 2018 emissions categories with badge-free instant vehicle lookup.',
  },
];

const EMISSIONS_CATEGORIES = [
  { code: '0', label: 'Zero Emissions', note: 'Full Madrid Central access' },
  { code: 'ECO', label: 'Low Emissions', note: 'Hybrid & clean-fuel priority' },
  { code: 'C', label: 'Euro 4/6 Standard', note: 'Zone-guided entry rules' },
  { code: 'B', label: 'Euro 3/4 Standard', note: 'Restricted-access routing' },
];

export function GreenZoneCaseStudyPage({ study }: GreenZoneCaseStudyPageProps) {
  const { next } = getAdjacentCaseStudies(study.slug, CASE_STUDIES);
  const [expanded, setExpanded] = useState<ExpandableVisual | null>(null);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpanded(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    navigateTo(target);
  };

  return (
    <main className="bg-[#FAF3F1]">
      {/* 1. FULL-WIDTH VISUAL HERO */}
      <section className="relative overflow-hidden border-b border-[#E6D5CE] bg-[#1F1B1A]">
        <div className="relative min-h-[460px] w-full sm:min-h-[520px] lg:min-h-[560px]">
          {/* Swap file: Hero photograph of Puerta de Alcalá and live Madrid Central traffic extracted from source PDF */}
          <img
            src="/assets/aistudio/hero-madrid-puerta-alcala_bc258d96.webp"
            alt="Puerta de Alcalá landmark in central Madrid surrounded by active taxis, buses, and urban commuter traffic"
            width={2200}
            height={912}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1F1B1A]/92 via-[#1F1B1A]/58 to-[#1F1B1A]/35"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex min-h-[460px] max-w-6xl flex-col justify-between px-6 py-10 sm:min-h-[520px] lg:min-h-[560px] lg:px-8 lg:py-14">
            <a
              href="/work"
              onClick={(e) => handleNav(e, '/work')}
              className="inline-flex w-fit items-center gap-2 text-xs font-medium tracking-wide text-[#F3E6E1] transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to All Ventures</span>
            </a>

            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#F3E6E1]">
                <span className="tabular-nums text-[#F0C7B4]">Venture {study.number}</span>
                <span aria-hidden="true">·</span>
                <span className="uppercase tracking-[0.14em] text-white">
                  {study.industry}
                </span>
                <span aria-hidden="true">·</span>
                <span>{study.horizon}</span>
              </div>

              <h1 className="mt-4 font-serif text-[clamp(2.3rem,4.8vw,3.9rem)] font-medium leading-[1.06] tracking-[-0.025em] text-white">
                {study.name}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-[1.65] text-[#F3E6E1] sm:text-lg">
                {study.summary}
              </p>

              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F0C7B4]">
                {study.engagementModel}
              </p>
            </div>
          </div>
        </div>

        {/* Key Snapshot Strip */}
        <div className="border-t border-[#342D2B] bg-white">
          <dl className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-y divide-[#E6D5CE] sm:grid-cols-4 sm:divide-y-0">
            {study.snapshot.map((metric) => (
              <div key={metric.label} className="px-6 py-5 lg:px-8">
                <dt className="text-xs text-[#595350]">{metric.label}</dt>
                <dd className="mt-1.5 font-mono text-lg font-medium tabular-nums text-[#231F1E]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 2. TWO-COLUMN SPLIT (Image Left / Text Right) — 01. The Business Challenge */}
      <section className="border-b border-[#E6D5CE] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Column: Madrid Urban Mobility Context Image + Strategic Convergence Block */}
            <div className="space-y-6 lg:col-span-6">
              <figure className="overflow-hidden border border-[#E6D5CE] bg-[#FAF3F1]">
                <button
                  type="button"
                  onClick={() =>
                    setExpanded({
                      src: '/assets/aistudio/madrid-park-air-quality_10ac6218.webp',
                      alt: 'Madrid boulevard alongside El Retiro Park showing pedestrians, cyclists, and urban traffic sharing low-pollution corridors',
                      label: 'Madrid Urban Air Quality Context · Source PDF',
                      caption:
                        'Balancing municipal air-quality goals with daily commuter, cyclist, and visitor mobility around Madrid Central.',
                    })
                  }
                  aria-label="Expand visual: Madrid Urban Air Quality Context"
                  className="group relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66244]"
                >
                  {/* Swap file: Real Madrid street, cyclists, and El Retiro Park air-quality context photo from source PDF */}
                  <img
                    src="/assets/aistudio/madrid-park-air-quality_10ac6218.webp"
                    alt="Madrid boulevard alongside El Retiro Park showing pedestrians, cyclists, and urban traffic sharing low-pollution corridors"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/9] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                  <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 border border-[#E6D5CE] bg-white/92 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#231F1E] backdrop-blur-sm transition-colors group-hover:bg-[#1F1B1A] group-hover:text-white">
                    <Expand className="h-3 w-3" aria-hidden="true" />
                    <span>Inspect</span>
                  </span>
                </button>
                <figcaption className="border-t border-[#E6D5CE] bg-[#FAF3F1] px-5 py-3.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                    Madrid Central · Live Mobility Context
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#595350]">
                    Shared streets around El Retiro Park demand real-time clarity so drivers comply without stalling urban flow.
                  </p>
                </figcaption>
              </figure>

              {/* Styled React/Tailwind Strategic Convergence Diagram (replaces raw PDF flowchart) */}
              <div className="border border-[#E6D5CE] bg-[#FAF3F1] p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
                  Strategic Convergence Model · Source PDF
                </p>
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {STRATEGIC_PILLARS.map((item) => (
                    <div
                      key={item.index}
                      className="border border-[#E6D5CE] bg-white p-4"
                    >
                      <span className="font-mono text-xs tabular-nums text-[#8F533B]">
                        {item.index}
                      </span>
                      <h2 className="mt-2 font-serif text-[15px] font-medium leading-snug text-[#231F1E]">
                        {item.title}
                      </h2>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#595350]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: 01. The Business Challenge Copy */}
            <div className="space-y-5 lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
                Regulatory Context &amp; Adoption Friction
              </p>
              <h2 className="font-serif text-[clamp(1.75rem,2.7vw,2.35rem)] font-medium leading-[1.14] tracking-tight text-[#231F1E]">
                {study.behindClosedDoors.heading}
              </h2>

              <div className="space-y-4">
                {study.behindClosedDoors.narrative.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[15px] leading-[1.78] text-[#595350]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="border border-[#E6D5CE] bg-[#FAF3F1] p-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                  {study.disconnectedInputsLabel ?? 'Market & Adoption Barriers'}
                </h3>
                <ul className="mt-4 space-y-3.5 text-sm text-[#231F1E]">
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

              {/* Clean 4-Tier Regulation Card (derived strictly from PDF facts) */}
              <div className="border border-[#E6D5CE] bg-white p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                  Spain Environmental Classification · Introduced July 2018
                </p>
                <div className="mt-4 grid grid-cols-2 gap-px border border-[#E6D5CE] bg-[#E6D5CE] sm:grid-cols-4">
                  {EMISSIONS_CATEGORIES.map((tier) => (
                    <div key={tier.code} className="bg-[#FAF3F1] p-3.5">
                      <p className="font-mono text-base font-medium text-[#231F1E]">
                        {tier.code}
                      </p>
                      <p className="mt-1 text-xs font-medium text-[#231F1E]">
                        {tier.label}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-[#595350]">
                        {tier.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISUAL GALLERY GRID (2 Large Image Cards + 1-Line Business Captions) */}
      <section className="border-b border-[#E6D5CE] bg-[#FAF3F1] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E6D5CE] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
                Mobility Architecture · Source PDF
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.7rem,2.7vw,2.35rem)] font-medium leading-[1.14] tracking-tight text-[#231F1E]">
                Automated Compliance &amp; Real-World Driver Experience
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[#595350]">
              Eliminating physical sticker bottlenecks while connecting drivers directly to compliant Madrid Central destinations.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Gallery Card 1: Badge-Free Vehicle Classification */}
            <figure className="flex flex-col overflow-hidden border border-[#E6D5CE] bg-white">
              <button
                type="button"
                onClick={() =>
                  setExpanded({
                    src: '/assets/greenzone/vehicle-classification-app.webp',
                    alt: 'Badge-free vehicle classification module showing automatic emissions categorization for sedan, motorcycle, and bus vehicles',
                    label: 'Badge-Free Vehicle Classification · Source PDF',
                    caption:
                      'Instant vehicle lookup eliminating physical windshield stickers across cars, motorcycles, and commercial fleets.',
                  })
                }
                aria-label="Expand visual: Badge-Free Vehicle Classification"
                className="group relative block w-full overflow-hidden bg-[#F3E6E1]/50 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66244]"
              >
                {/* Swap file: Vehicle classification mobile screens showing B, 0, and C categories from source PDF */}
                <img
                  src="/assets/greenzone/vehicle-classification-app.webp"
                  alt="Badge-free vehicle classification module showing automatic emissions categorization for sedan, motorcycle, and bus vehicles"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/11] w-full object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 border border-[#E6D5CE] bg-white/92 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#231F1E] backdrop-blur-sm transition-colors group-hover:bg-[#1F1B1A] group-hover:text-white">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  <span>View</span>
                </span>
              </button>
              <figcaption className="border-t border-[#E6D5CE] bg-white px-5 py-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                  01 · Badge-Free Compliance
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#231F1E]">
                  Automatic categorization across Spain’s four-tier emissions standard removes windshield-badge friction for locals and visitors.
                </p>
              </figcaption>
            </figure>

            {/* Gallery Card 2: Madrid Central Green Zone Directory */}
            <figure className="flex flex-col overflow-hidden border border-[#E6D5CE] bg-white">
              <button
                type="button"
                onClick={() =>
                  setExpanded({
                    src: '/assets/greenzone/green-zone-directory-mobile.webp',
                    alt: 'Mobile Green Zone directory overlaying the Madrid Central low-pollution perimeter with destination listings including El Retiro Park and Western Park',
                    label: 'Green Zone Destination Directory · Source PDF',
                    caption:
                      'Uniting restricted-zone boundaries with curated Madrid Central landmarks such as El Retiro Park and Western Park.',
                  })
                }
                aria-label="Expand visual: Green Zone Destination Directory"
                className="group relative block w-full overflow-hidden bg-[#F3E6E1]/50 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66244]"
              >
                {/* Swap file: Mobile Green Zone boundary map and park directory screen from source PDF */}
                <img
                  src="/assets/greenzone/green-zone-directory-mobile.webp"
                  alt="Mobile Green Zone directory overlaying the Madrid Central low-pollution perimeter with destination listings including El Retiro Park and Western Park"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/11] w-full object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 border border-[#E6D5CE] bg-white/92 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#231F1E] backdrop-blur-sm transition-colors group-hover:bg-[#1F1B1A] group-hover:text-white">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  <span>View</span>
                </span>
              </button>
              <figcaption className="border-t border-[#E6D5CE] bg-white px-5 py-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                  02 · Destination &amp; Zone Discovery
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#231F1E]">
                  Overlays restricted Madrid Central perimeters with high-intent city destinations including El Retiro Park and Western Park.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 4. FEATURED SOLUTION SHOWCASE */}
      <section className="border-b border-[#E6D5CE] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Large Featured In-Car Tablet Visual */}
            <figure className="overflow-hidden border border-[#E6D5CE] bg-[#FAF3F1] lg:col-span-8">
              <button
                type="button"
                onClick={() =>
                  setExpanded({
                    src: '/assets/aistudio/Tablet_car_cd89b323.webp',
                    alt: 'Vehicle dashboard tablet running Green Zone Traffic Madrid live low-pollution routing near Atocha',
                    label: 'In-Car Tablet Navigation Solution · Source PDF',
                    caption:
                      'Live turn-by-turn routing built directly into vehicle dashboards, guiding drivers cleanly around Madrid Central restricted zones.',
                  })
                }
                aria-label="Expand visual: In-Car Tablet Navigation Solution"
                className="group relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66244]"
              >
                {/* Swap file: Vehicle interior dashboard tablet showing live Madrid Atocha routing from source PDF */}
                <img
                  src="/assets/aistudio/Tablet_car_cd89b323.webp"
                  alt="Vehicle dashboard tablet running Green Zone Traffic Madrid live low-pollution routing near Atocha"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 border border-[#E6D5CE] bg-white/92 px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#231F1E] backdrop-blur-sm transition-colors group-hover:bg-[#1F1B1A] group-hover:text-white">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  <span>Inspect</span>
                </span>
              </button>
              <figcaption className="border-t border-[#E6D5CE] bg-[#FAF3F1] px-5 py-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                  Featured Solution · In-Car Tablet Platform
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#595350]">
                  Unifying route guidance, vehicle eligibility, and restricted-zone alerts across native in-vehicle dashboards.
                </p>
              </figcaption>
            </figure>

            {/* Companion Mobile Destination Routing Visual */}
            <figure className="flex flex-col overflow-hidden border border-[#E6D5CE] bg-[#FAF3F1] lg:col-span-4">
              <button
                type="button"
                onClick={() =>
                  setExpanded({
                    src: '/assets/greenzone/destination-routing-mobile.webp',
                    alt: 'Smartphone navigation screen displaying Madrid destination search centered on Puerta de Alcalá',
                    label: 'Mobile Destination Routing · Source PDF',
                    caption:
                      'Engineered for Android-first adoption across Spain (70% market share) with fast destination setup and clear route boundaries.',
                  })
                }
                aria-label="Expand visual: Mobile Destination Routing"
                className="group relative block flex-1 overflow-hidden bg-[#F3E6E1]/40 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66244]"
              >
                {/* Swap file: Mobile destination search and live Madrid map screen from source PDF */}
                <img
                  src="/assets/greenzone/destination-routing-mobile.webp"
                  alt="Smartphone navigation screen displaying Madrid destination search centered on Puerta de Alcalá"
                  loading="lazy"
                  decoding="async"
                  className="h-full min-h-[280px] w-full object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 border border-[#E6D5CE] bg-white/92 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#231F1E] backdrop-blur-sm transition-colors group-hover:bg-[#1F1B1A] group-hover:text-white">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  <span>View</span>
                </span>
              </button>
              <figcaption className="border-t border-[#E6D5CE] bg-[#FAF3F1] px-5 py-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                  Companion Mobile Flow
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#595350]">
                  Android-first route entry anchored to Puerta de Alcalá and central Madrid corridors.
                </p>
              </figcaption>
            </figure>
          </div>

          {/* 3 Crisp Key-Takeaway Visual Strip Cards */}
          <div className="grid grid-cols-1 gap-px border border-[#E6D5CE] bg-[#E6D5CE] md:grid-cols-3">
            {KEY_TAKEAWAY_CARDS.map((card) => (
              <div key={card.title} className="bg-[#FAF3F1] p-7">
                <p className="font-mono text-[clamp(2rem,3vw,2.6rem)] font-medium leading-none tabular-nums text-[#8F533B]">
                  {card.figure}
                </p>
                <h2 className="mt-3 font-serif text-xl font-medium text-[#231F1E]">
                  {card.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#595350]">
                  {card.detail}
                </p>
              </div>
            ))}
          </div>

          {/* 02. Market Research & Strategic Direction (Preserves Full Written Copy) */}
          <article className="grid grid-cols-1 gap-8 border-t border-[#E6D5CE] pt-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-[#231F1E]">
                {study.planningDiagnosis.heading}
              </h2>
              <div className="mt-4 space-y-3">
                {study.planningDiagnosis.narrative.map((paragraph, index) => (
                  <p key={index} className="text-sm leading-[1.7] text-[#595350]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="overflow-x-auto border border-[#E6D5CE]">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="border-b border-[#E6D5CE] bg-[#FAF3F1] font-mono text-[11px] uppercase tracking-[0.1em] text-[#595350]">
                    <tr>
                      <th className="px-4 py-3 font-medium">
                        {study.tableHeaders?.[0] ?? 'Regulatory Friction'}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {study.tableHeaders?.[1] ?? 'Mobility Architecture Shift'}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {study.tableHeaders?.[2] ?? 'Operational & Public Outcome'}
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

          {/* 03. Go-To-Market & Mobility Architecture (Preserves Full Written Copy) */}
          <article className="grid grid-cols-1 gap-8 border-t border-[#E6D5CE] pt-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-2xl font-medium tracking-tight text-[#231F1E]">
                {study.ecosystemAndSalesPolicy.heading}
              </h2>
              <div className="mt-4 space-y-3">
                {study.ecosystemAndSalesPolicy.narrative.map((paragraph, index) => (
                  <p key={index} className="text-sm leading-[1.7] text-[#595350]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div className="lg:col-span-8">
              <ul className="divide-y divide-[#E6D5CE] border border-[#E6D5CE] bg-[#FAF3F1]">
                {study.ecosystemAndSalesPolicy.structuralPillars.map((pillar, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-4 px-6 py-5 text-[15px] text-[#231F1E]"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#8F533B]">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      {/* 04. Commercial Impact & Value Logic (Dark Executive Band) */}
      <section className="border-b border-[#342D2B] bg-[#1F1B1A] py-16 text-white lg:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D59170]">
              {study.verifiedOutcomesLabel ?? 'Validated Solution Outcomes'}
            </p>
            <h2 className="mt-3 font-serif text-[clamp(1.75rem,2.7vw,2.4rem)] font-medium leading-[1.15] text-white">
              {study.compoundingOutcome.heading}
            </h2>
            <div className="mt-4 space-y-3">
              {study.compoundingOutcome.narrative.map((paragraph, index) => (
                <p key={index} className="text-sm leading-[1.75] text-[#D8CCC7]">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-[#342D2B] border border-[#342D2B] bg-[#231F1E]">
              {study.compoundingOutcome.verifiedOutcomes.map((outcome, idx) => (
                <li key={idx} className="flex items-start gap-4 px-6 py-5 text-sm text-[#F3E6E1]">
                  <span className="font-mono text-xs tabular-nums text-[#D59170]">
                    0{idx + 1}
                  </span>
                  <span className="leading-relaxed">{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. BOTTOM NAVIGATION: Next Venture + Private Inquiry CTA (/apply) */}
      <section className="bg-[#FAF3F1] py-16">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 sm:flex-row sm:items-center lg:px-8">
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

      {/* Clean Lightbox Modal */}
      {expanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={expanded.label}
          onClick={() => setExpanded(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1B1A]/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl border border-[#342D2B] bg-white"
          >
            <button
              type="button"
              onClick={() => setExpanded(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center border border-[#E6D5CE] bg-white text-[#231F1E] transition-colors hover:bg-[#1F1B1A] hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="max-h-[78vh] overflow-auto bg-[#F3E6E1]/40">
              <img
                src={expanded.src}
                alt={expanded.alt}
                decoding="async"
                className="mx-auto max-h-[76vh] w-full object-contain"
              />
            </div>
            <div className="border-t border-[#E6D5CE] bg-white px-5 py-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                {expanded.label}
              </p>
              <p className="mt-1 text-sm text-[#231F1E]">{expanded.caption}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
