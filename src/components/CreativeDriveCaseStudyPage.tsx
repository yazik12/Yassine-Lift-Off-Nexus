import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { CASE_STUDIES } from '../data/advisoryData';
import { getAdjacentCaseStudies } from '../utils/planningLogic';
import { navigateTo } from '../utils/router';
import type { CaseStudy } from '../types/advisory';

interface CreativeDriveCaseStudyPageProps {
  study: CaseStudy;
}

interface ExpandableVisual {
  src: string;
  alt: string;
  label: string;
  caption: string;
}

const BEFORE_AFTER_ROWS = [
  {
    aspect: 'Vendor Structure',
    before: 'Multiple disconnected production vendors',
    after: 'Single consolidated commercial platform',
  },
  {
    aspect: 'Property Presentation',
    before: 'Fragmented photos, listings & floor notes',
    after: 'Unified tour + 12+ CGI scenes per unit',
  },
  {
    aspect: 'Remote Buyer Readiness',
    before: 'Slow cross-border evaluation friction',
    after: 'Instant interior customization & 3D plan',
  },
];

const IMPACT_CARDS = [
  {
    figure: '+26%',
    title: 'Desktop Conversion Lift',
    detail:
      'Reported increase in conversion rate among desktop buyers using the consolidated platform.',
  },
  {
    figure: '+45%',
    title: 'Global Buyer Engagement',
    detail:
      'Increase in session length and engagement across prospective buyers from different continents.',
  },
  {
    figure: '12+ CGI',
    title: 'Scenes Per Property',
    detail:
      'Realistic customizable interior views paired directly with interactive 3D floor plans.',
  },
];

export function CreativeDriveCaseStudyPage({ study }: CreativeDriveCaseStudyPageProps) {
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
          {/* Swap file: Lead architectural loft interior photograph representing CreativeDrive x Loft commercial staging */}
          <img
            src={study.imageUrl ?? '/assets/aistudio/venture_creativedrive_1797698578913_27f24ddb.webp'}
            alt={study.imageAlt}
            width={1200}
            height={896}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#1F1B1A]/92 via-[#1F1B1A]/58 to-[#1F1B1A]/32"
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
                {study.engagementModel} · Flagship Mandate: Loft ($2.2B Valuation)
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

        {/* Real Multinational Brand Ecosystem Strip from Source PDF */}
        <div className="border-t border-[#E6D5CE] bg-[#FAF3F1] px-6 py-6 sm:px-10">
          <div className="mx-auto max-w-6xl">
            <p className="text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
              {study.referenceBrandsLabel ?? 'Brands Aligned to This Content Standard'} · Source PDF
            </p>
            {/* Swap file: Global client logo strip (Overstock, Portobello, Tok&Stok, Big Lots!, Mobly, Trademark Global, Leroy Merlin) extracted from source PDF */}
            <img
              src="/assets/aistudio/client-brands-strip2_dfdb5e62.webp"
              alt="Client logos aligned to CreativeDrive's commercial content standard: Overstock, Portobello, Tok and Stok, Big Lots, Mobly, Trademark Global, and Leroy Merlin"
              loading="lazy"
              decoding="async"
              className="mx-auto mt-5 max-h-24 w-full max-w-4xl object-contain mix-blend-multiply"
            />
          </div>
        </div>
      </section>

      {/* 2. TWO-COLUMN SPLIT (Image Left / Text Right) — 01. The Business Challenge */}
      <section className="border-b border-[#E6D5CE] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left Column: Real Commercial Studio Photo + Before/After Comparison Card */}
            <div className="space-y-6 lg:col-span-6">
              <figure className="overflow-hidden border border-[#E6D5CE] bg-[#FAF3F1]">
                <button
                  type="button"
                  onClick={() =>
                    setExpanded({
                      src: '/assets/aistudio/CreativeDrive_Loft_Cover_7bf3482d.webp',
                      alt: 'CreativeDrive studio production triptych showing cinema camera rigs, digital staging workstation with floorplan grid, and physical set construction',
                      label: 'CreativeDrive Production Studio Network · Source PDF',
                      caption:
                        'Global physical capture, digital staging, and set-construction infrastructure powering the $500M pre-integration content network.',
                    })
                  }
                  aria-label="Expand visual: CreativeDrive Production Studio Network"
                  className="group relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66244]"
                >
                  {/* Swap file: Commercial production studio cameras, digital floorplan workstation, and set buildout from source PDF */}
                  <img
                    src="/assets/aistudio/CreativeDrive_Loft_Cover_7bf3482d.webp"
                    alt="CreativeDrive studio production triptych showing cinema camera rigs, digital staging workstation with floorplan grid, and physical set construction"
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
                    $500M Studio Network · Pre-Integration Scale
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#595350]">
                    Physical camera rigs, digital staging, and set production feeding scalable commercial assets for global retail and real estate leaders.
                  </p>
                </figcaption>
              </figure>

              {/* Styled React/Tailwind Before & After Commercial Shift Card */}
              <div className="border border-[#E6D5CE] bg-[#FAF3F1] p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
                  Before &amp; After · Commercial Architecture Shift
                </p>
                <div className="mt-4 divide-y divide-[#E6D5CE] border border-[#E6D5CE] bg-white">
                  {BEFORE_AFTER_ROWS.map((row) => (
                    <div
                      key={row.aspect}
                      className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-12 sm:items-center sm:gap-4"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#8F533B] sm:col-span-3">
                        {row.aspect}
                      </p>
                      <div className="sm:col-span-4">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#595350]">
                          Before
                        </span>
                        <p className="mt-0.5 text-xs leading-snug text-[#595350]">
                          {row.before}
                        </p>
                      </div>
                      <div className="sm:col-span-5 sm:border-l sm:border-[#E6D5CE] sm:pl-4">
                        <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#8F533B]">
                          After
                        </span>
                        <p className="mt-0.5 text-xs font-medium leading-snug text-[#231F1E]">
                          {row.after}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: 01. The Business Challenge Copy */}
            <div className="space-y-5 lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
                Multinational Scale &amp; Flagship Client Context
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
                  {study.disconnectedInputsLabel ?? 'Commercial Friction Identified'}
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
                Archive Visuals · Source PDF
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.7rem,2.7vw,2.35rem)] font-medium leading-[1.14] tracking-tight text-[#231F1E]">
                Global Delivery Ecosystem &amp; Buyer Customization
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[#595350]">
              Aligning multinational studio operations with a streamlined, self-guided remote property buying experience.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Gallery Card 1: Customized Interior Staging (Cover Layer) */}
            <figure className="flex flex-col overflow-hidden border border-[#E6D5CE] bg-white">
              <button
                type="button"
                onClick={() =>
                  setExpanded({
                    src: '/assets/aistudio/Loft_Solution_1.mp4',
                    alt: 'Animated laptop demonstration of Loft Customized Furniture interface showing interactive bedroom staging and Solicit customization flow',
                    label: 'Loft Customized Interior Staging · Cover Layer Demo',
                    caption:
                      'Move-in-ready furniture visualization helping remote buyers validate budget, layout, and finishes before committing.',
                  })
                }
                aria-label="Expand visual: Loft Customized Interior Staging"
                className="group relative block w-full overflow-hidden bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66244]"
              >
                {/* Swap file: Animated Loft Customized Furniture laptop showcase replacing static Cover Layer capture */}
                <video
                  src="/assets/aistudio/Loft_Solution_1.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="aspect-[16/10] w-full object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 border border-[#E6D5CE] bg-white/92 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#231F1E] backdrop-blur-sm transition-colors group-hover:bg-[#1F1B1A] group-hover:text-white">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  <span>View</span>
                </span>
              </button>
              <figcaption className="border-t border-[#E6D5CE] bg-white px-5 py-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                  01 · Customized Buyer Journey (Cover Layer)
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#231F1E]">
                  Empowering remote real estate buyers to visualize ready-to-move-in interiors and request customization directly online.
                </p>
              </figcaption>
            </figure>

            {/* Gallery Card 2: Multinational Inter-Departmental Alignment */}
            <figure className="flex flex-col overflow-hidden border border-[#E6D5CE] bg-white">
              <button
                type="button"
                onClick={() =>
                  setExpanded({
                    src: '/assets/aistudio/CreadDrive_Loft_behind_the_scene_-_large_size_1_0d52c8ee.webp',
                    alt: 'CreativeDrive studio town hall bringing leadership, photography, 3D production, and engineering teams together under one roof',
                    label: 'CreativeDrive Cross-Departmental Alignment · Source PDF',
                    caption:
                      'Coordinating photography, art direction, 3D production, software engineering, and commercial leadership across one unified pipeline.',
                  })
                }
                aria-label="Expand visual: CreativeDrive Cross-Departmental Alignment"
                className="group relative block w-full overflow-hidden bg-[#1F1B1A] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66244]"
              >
                {/* Swap file: CreativeDrive studio town-hall presentation photograph extracted from source PDF */}
                <img
                  src="/assets/aistudio/CreadDrive_Loft_behind_the_scene_-_large_size_1_0d52c8ee.webp"
                  alt="CreativeDrive studio town hall bringing leadership, photography, 3D production, and engineering teams together under one roof"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 border border-[#E6D5CE] bg-white/92 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#231F1E] backdrop-blur-sm transition-colors group-hover:bg-[#1F1B1A] group-hover:text-white">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  <span>View</span>
                </span>
              </button>
              <figcaption className="border-t border-[#E6D5CE] bg-white px-5 py-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                  02 · Inter-Departmental Scale
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#231F1E]">
                  Uniting executive leadership, 3D production, art direction, and engineering around scalable multi-category content delivery.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 4. FEATURED SOLUTION SHOWCASE */}
      <section className="border-b border-[#E6D5CE] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-6 lg:px-8">
          {/* Centerpiece Full-Width Showcase: View On Plan */}
          <figure className="overflow-hidden border border-[#E6D5CE] bg-[#FAF3F1]">
            <button
              type="button"
              onClick={() =>
                setExpanded({
                  src: '/assets/aistudio/Loft_Solution_2.mp4',
                  alt: 'Animated laptop demonstration of Loft View On Plan interactive 3D architectural floorplan for a 367 square meter apartment',
                  label: 'Centerpiece Solution · View On Plan (12+ CGI Scenes)',
                  caption:
                    'Interactive 3D floor-plan navigation turning fragmented listings into one cohesive, buyer-ready sales showcase.',
                })
              }
              aria-label="Expand visual: View On Plan Centerpiece Solution"
              className="group relative block w-full overflow-hidden bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66244]"
            >
              {/* Swap file: Animated Loft View On Plan interactive 3D floorplan laptop video */}
              <video
                src="/assets/aistudio/Loft_Solution_2.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="mx-auto max-h-[540px] w-full object-contain p-4 sm:p-8 transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              />
              <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 border border-[#E6D5CE] bg-white/92 px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#231F1E] backdrop-blur-sm transition-colors group-hover:bg-[#1F1B1A] group-hover:text-white">
                <Expand className="h-3 w-3" aria-hidden="true" />
                <span>Inspect</span>
              </span>
            </button>
            <figcaption className="flex flex-col gap-1 border-t border-[#E6D5CE] bg-[#FAF3F1] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                Centerpiece Solution · View On Plan
              </span>
              <span className="text-xs leading-relaxed text-[#595350]">
                Delivering 12+ realistic CGI scenes per property inside one structured 3D tour, photos, video, and floor-plan interface.
              </span>
            </figcaption>
          </figure>

          {/* 3 Crisp Commercial-Impact Visual Cards */}
          <div className="grid grid-cols-1 gap-px border border-[#E6D5CE] bg-[#E6D5CE] md:grid-cols-3">
            {IMPACT_CARDS.map((card) => (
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

          {/* 02. Market Research & Strategic Direction (Full Narrative Preserved) */}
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
                        {study.tableHeaders?.[0] ?? 'Previous Bottleneck'}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {study.tableHeaders?.[1] ?? 'Unified Commercial Solution'}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {study.tableHeaders?.[2] ?? 'Measured Result'}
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

          {/* 03. Go-To-Market & Sales Architecture (Full Narrative Preserved) */}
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

      {/* 04. Commercial Impact & Revenue (Dark Executive Band) */}
      <section className="border-b border-[#342D2B] bg-[#1F1B1A] py-16 text-white lg:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D59170]">
              {study.verifiedOutcomesLabel ?? 'Reported Commercial Outcomes'}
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
              {expanded.src.endsWith('.mp4') ? (
                <video
                  src={expanded.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="mx-auto max-h-[76vh] w-full object-contain"
                />
              ) : (
                <img
                  src={expanded.src}
                  alt={expanded.alt}
                  decoding="async"
                  className="mx-auto max-h-[76vh] w-full object-contain"
                />
              )}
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
