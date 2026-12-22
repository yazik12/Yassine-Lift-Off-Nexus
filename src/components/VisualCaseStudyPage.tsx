import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { CASE_STUDIES } from '../data/advisoryData';
import { getAdjacentCaseStudies } from '../utils/planningLogic';
import { navigateTo } from '../utils/router';
import type { CaseStudy, CaseStudyVisualAsset } from '../types/advisory';

interface VisualCaseStudyPageProps {
  study: CaseStudy;
}

function surfaceClass(surface?: CaseStudyVisualAsset['surface']): string {
  switch (surface) {
    case 'white':
      return 'bg-white';
    case 'blush':
      return 'bg-[#F3E6E1]';
    default:
      return 'bg-[#F3E6E1]/60';
  }
}

export function VisualCaseStudyPage({ study }: VisualCaseStudyPageProps) {
  const layout = study.visualLayout;
  const { next } = getAdjacentCaseStudies(study.slug, CASE_STUDIES);
  const [expandedAsset, setExpandedAsset] = useState<CaseStudyVisualAsset | null>(null);

  useEffect(() => {
    if (!expandedAsset) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpandedAsset(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expandedAsset]);

  if (!layout) return null;

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    navigateTo(target);
  };

  return (
    <main className="bg-[#FAF3F1]">
      {/* 1. Full-Width Hero Banner */}
      <section className="border-b border-[#E6D5CE] bg-[#FAF3F1] pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <a
            href="/work"
            onClick={(e) => handleNav(e, '/work')}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#595350] transition-colors hover:text-[#231F1E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Ventures</span>
          </a>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#595350]">
                <span className="tabular-nums text-[#8F533B]">Venture {study.number}</span>
                <span aria-hidden="true">·</span>
                <span className="uppercase tracking-[0.12em] text-[#231F1E]">
                  {study.industry}
                </span>
                <span aria-hidden="true">·</span>
                <span>{study.horizon}</span>
              </div>

              <h1 className="mt-4 font-serif text-[clamp(2.35rem,4.4vw,3.75rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#231F1E]">
                {study.name}
              </h1>
              <p className="mt-3 font-serif text-lg leading-snug text-[#595350] sm:text-xl">
                {study.executiveHeadline}
              </p>
            </div>

            <div className="lg:col-span-5 lg:pb-1">
              <p className="text-[15px] leading-[1.7] text-[#595350]">
                {study.summary}
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                {study.engagementModel}
              </p>
            </div>
          </div>

          {/* Lead Full-Width Visual from Source PDF */}
          <figure className="mt-10 overflow-hidden border border-[#E6D5CE] bg-white">
            <button
              type="button"
              onClick={() => setExpandedAsset(layout.heroImage)}
              aria-label={`Expand visual: ${layout.heroImage.label}`}
              className={`group relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66244] ${surfaceClass(layout.heroImage.surface)}`}
            >
              {layout.heroImage.backdropSrc && (
                <img
                  src={layout.heroImage.backdropSrc}
                  alt=""
                  aria-hidden="true"
                  width={1100}
                  height={668}
                  fetchPriority="high"
                  decoding="async"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                />
              )}
              {layout.heroImage.src.endsWith('.mp4') ? (
                <video
                  src={layout.heroImage.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={`relative z-10 mx-auto max-h-[540px] ${
                    layout.heroImage.backdropSrc
                      ? 'w-auto max-w-full py-5 sm:py-7'
                      : layout.heroImage.fit === 'contain'
                        ? 'w-full object-contain p-4 sm:p-8'
                        : 'w-full object-cover'
                  } ${layout.heroImage.objectPosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.015]`}
                />
              ) : (
                <img
                  src={layout.heroImage.src}
                  alt={layout.heroImage.alt}
                  width={256}
                  height={527}
                  fetchPriority="high"
                  decoding="async"
                  className={`relative z-10 mx-auto max-h-[540px] ${
                    layout.heroImage.backdropSrc
                      ? 'w-auto max-w-full py-5 sm:py-7'
                      : layout.heroImage.fit === 'contain'
                        ? 'w-full object-contain p-4 sm:p-8'
                        : 'w-full object-cover'
                  } ${layout.heroImage.objectPosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.015]`}
                />
              )}
              <span className="absolute right-4 bottom-4 z-20 inline-flex items-center gap-1.5 border border-[#E6D5CE] bg-white/92 px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#231F1E] backdrop-blur-sm transition-colors group-hover:bg-[#1F1B1A] group-hover:text-white">
                <Expand className="h-3 w-3" aria-hidden="true" />
                <span>Inspect</span>
              </span>
            </button>
            <figcaption className="flex flex-col gap-1 border-t border-[#E6D5CE] bg-white px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                {layout.heroImage.label}
              </span>
              <span className="text-xs leading-relaxed text-[#595350]">
                {layout.heroImage.caption}
              </span>
            </figcaption>
          </figure>

          {/* Key Snapshot Metrics Bar */}
          <dl className="mt-6 grid grid-cols-2 gap-px border border-[#E6D5CE] bg-[#E6D5CE] sm:grid-cols-4">
            {study.snapshot.map((metric) => (
              <div key={metric.label} className="bg-white p-5">
                <dt className="text-xs text-[#595350]">{metric.label}</dt>
                <dd className="mt-1.5 font-mono text-lg font-medium tabular-nums text-[#231F1E]">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Real Enterprise Client Brands Strip */}
          {layout.brandsStrip && (
            <div className="mt-6 border border-[#E6D5CE] bg-white px-6 py-6 sm:px-10">
              <p className="text-center font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
                {layout.brandsStrip.heading}
              </p>
              <img
                src={layout.brandsStrip.src}
                alt={layout.brandsStrip.alt}
                loading="lazy"
                decoding="async"
                className="mx-auto mt-5 max-h-28 w-full max-w-4xl object-contain"
              />
            </div>
          )}
        </div>
      </section>

      {/* 2. Visual Context & Challenge Split */}
      <section className="border-b border-[#E6D5CE] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="space-y-5 lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
                Context &amp; Problem Framing
              </p>
              <h2 className="font-serif text-[clamp(1.7rem,2.6vw,2.2rem)] font-medium leading-[1.15] tracking-tight text-[#231F1E]">
                {study.behindClosedDoors.heading}
              </h2>

              <div className="space-y-4">
                {study.behindClosedDoors.narrative.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[15px] leading-[1.75] text-[#595350]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="border-t border-[#E6D5CE] pt-5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                  {study.disconnectedInputsLabel ?? 'Commercial Friction Identified'}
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

            <figure className="overflow-hidden border border-[#E6D5CE] bg-[#FAF3F1] lg:col-span-7">
              <button
                type="button"
                onClick={() => setExpandedAsset(layout.contextVisual)}
                aria-label={`Expand visual: ${layout.contextVisual.label}`}
                className="group relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66244]"
              >
                <img
                  src={layout.contextVisual.src}
                  alt={layout.contextVisual.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
                <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 border border-[#E6D5CE] bg-white/92 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#231F1E] backdrop-blur-sm transition-colors group-hover:bg-[#1F1B1A] group-hover:text-white">
                  <Expand className="h-3 w-3" aria-hidden="true" />
                  <span>Inspect</span>
                </span>
              </button>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. Visual Gallery Strip (2-Column Editorial Grid) */}
      <section className="border-b border-[#E6D5CE] bg-[#FAF3F1] py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E6D5CE] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
                {layout.galleryEyebrow}
              </p>
              <h2 className="mt-2 font-serif text-[clamp(1.7rem,2.7vw,2.35rem)] font-medium leading-[1.14] tracking-tight text-[#231F1E]">
                {layout.galleryHeading}
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-[#595350]">
              Curated production assets, interactive retail proofs, and cross-department delivery imagery from the project archive.
            </p>
          </div>

          {/* Row 1: Even 2-Column Editorial Showcase */}
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {layout.galleryRowOne.map((asset) => (
              <figure
                key={asset.src}
                className="flex flex-col overflow-hidden border border-[#E6D5CE] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setExpandedAsset(asset)}
                  aria-label={`Expand visual: ${asset.label}`}
                  className={`group relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66244] ${surfaceClass(asset.surface)}`}
                >
                  {asset.src.endsWith('.mp4') ? (
                    <video
                      src={asset.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className={`aspect-[16/10] w-full ${
                        asset.fit === 'contain' ? 'object-contain p-3' : 'object-cover'
                      } ${asset.objectPosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
                    />
                  ) : (
                    <img
                      src={asset.src}
                      alt={asset.alt}
                      loading="lazy"
                      decoding="async"
                      className={`aspect-[16/10] w-full ${
                        asset.fit === 'contain' ? 'object-contain p-3' : 'object-cover'
                      } ${asset.objectPosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
                    />
                  )}
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 border border-[#E6D5CE] bg-white/92 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#231F1E] backdrop-blur-sm transition-colors group-hover:bg-[#1F1B1A] group-hover:text-white">
                    <Expand className="h-3 w-3" aria-hidden="true" />
                    <span>View</span>
                  </span>
                </button>
                <figcaption className="flex flex-1 flex-col justify-between border-t border-[#E6D5CE] bg-white px-5 py-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                    {asset.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#231F1E]">
                    {asset.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Row 2: Asymmetric Editorial Split (5 / 7) matching image proportions */}
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {layout.galleryRowTwo.map((asset, index) => (
              <figure
                key={asset.src}
                className={`flex flex-col overflow-hidden border border-[#E6D5CE] bg-white ${
                  index === 0 ? 'lg:col-span-5' : 'lg:col-span-7'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedAsset(asset)}
                  aria-label={`Expand visual: ${asset.label}`}
                  className={`group relative block w-full overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A66244] ${surfaceClass(asset.surface)}`}
                >
                  <img
                    src={asset.src}
                    alt={asset.alt}
                    loading="lazy"
                    decoding="async"
                    className={`h-72 w-full sm:h-80 lg:h-[340px] ${
                      asset.fit === 'contain' ? 'object-contain p-3' : 'object-cover'
                    } ${asset.objectPosition ?? 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 border border-[#E6D5CE] bg-white/92 px-2.5 py-1 font-mono text-[10px] tracking-[0.06em] text-[#231F1E] backdrop-blur-sm transition-colors group-hover:bg-[#1F1B1A] group-hover:text-white">
                    <Expand className="h-3 w-3" aria-hidden="true" />
                    <span>View</span>
                  </span>
                </button>
                <figcaption className="flex flex-1 flex-col justify-between border-t border-[#E6D5CE] bg-white px-5 py-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                    {asset.label}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#231F1E]">
                    {asset.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Go-To-Market & Commercial Showcase */}
      <section className="border-b border-[#E6D5CE] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl space-y-14 px-6 lg:px-8">
          {/* Featured Architectural Showcase Banner */}
          <figure className="overflow-hidden border border-[#E6D5CE] bg-[#FAF3F1]">
            <img
              src={layout.showcaseBanner.src}
              alt={layout.showcaseBanner.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[21/9] w-full object-cover object-center"
            />
            <figcaption className="flex flex-col gap-1 border-t border-[#E6D5CE] bg-[#FAF3F1] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                {layout.showcaseBanner.label}
              </span>
              <span className="text-xs leading-relaxed text-[#595350]">
                {layout.showcaseBanner.caption}
              </span>
            </figcaption>
          </figure>

          {/* 02. Market Research & Strategic Direction */}
          <article className="grid grid-cols-1 gap-8 border-b border-[#E6D5CE] pb-14 lg:grid-cols-12">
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
                        {study.tableHeaders?.[0] ?? 'Prior Buying Gap'}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {study.tableHeaders?.[1] ?? 'Strategic Commercial Shift'}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {study.tableHeaders?.[2] ?? 'Buyer & Revenue Logic'}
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

          {/* 03. Go-To-Market & Sales Architecture */}
          <article className="grid grid-cols-1 gap-8 lg:grid-cols-12">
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

      {/* Featured Commercial Showcase Video (when configured) */}
      {layout.featuredVideo && (
        <section className="border-b border-[#E6D5CE] bg-[#FAF3F1] py-16 lg:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E6D5CE] pb-6 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
                  {layout.featuredVideo.label}
                </p>
                <h2 className="mt-2 font-serif text-[clamp(1.7rem,2.7vw,2.35rem)] font-medium leading-[1.14] tracking-tight text-[#231F1E]">
                  {layout.featuredVideo.heading}
                </h2>
              </div>
            </div>

            <figure className="mt-8 overflow-hidden border border-[#E6D5CE] bg-white">
              <div className="aspect-video w-full bg-[#1F1B1A]">
                <iframe
                  src={layout.featuredVideo.embedUrl}
                  title={layout.featuredVideo.title}
                  loading="eager"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>
              <figcaption className="flex flex-col gap-2 border-t border-[#E6D5CE] bg-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                  {layout.featuredVideo.title}
                </span>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="text-xs leading-relaxed text-[#595350]">
                    {layout.featuredVideo.caption}
                  </span>
                  <a
                    href={layout.featuredVideo.embedUrl.replace('/embed/', '/watch?v=').split('?rel=0')[0]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.08em] text-[#8F533B] underline decoration-[#E6D5CE] underline-offset-4 transition-colors hover:text-[#231F1E]"
                  >
                    Watch on YouTube ↗
                  </a>
                </div>
              </figcaption>
            </figure>
          </div>
        </section>
      )}

      {/* 5. Commercial Outcome Snapshot Band */}
      <section className="border-b border-[#342D2B] bg-[#1F1B1A] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D59170]">
                {study.verifiedOutcomesLabel ?? 'Reported Commercial Impact'}
              </p>
              <h2 className="mt-3 font-serif text-[clamp(1.75rem,2.7vw,2.4rem)] font-medium leading-[1.15] text-white">
                {study.compoundingOutcome.heading}
              </h2>
              <div className="mt-4 space-y-3">
                {study.compoundingOutcome.narrative.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-[1.75] text-[#D8CCC7]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 gap-px border border-[#342D2B] bg-[#342D2B] sm:grid-cols-3">
                {layout.impactMetrics.map((item) => (
                  <div key={item.label} className="bg-[#231F1E] p-6 sm:p-7">
                    <p className="font-mono text-[clamp(2rem,3vw,2.75rem)] font-medium leading-none tabular-nums text-[#D59170]">
                      {item.figure}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#E6D5CE]">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
              <ul className="mt-6 space-y-2 text-xs leading-relaxed text-[#BFB3AE]">
                {study.compoundingOutcome.verifiedOutcomes.map((outcome, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono tabular-nums text-[#D59170]">0{idx + 1}</span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Next Venture & Private Inquiry CTA */}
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

      {/* Clean Lightbox Preview Modal */}
      {expandedAsset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={expandedAsset.label}
          onClick={() => setExpandedAsset(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1B1A]/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl border border-[#342D2B] bg-white"
          >
            <button
              type="button"
              onClick={() => setExpandedAsset(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-20 inline-flex h-9 w-9 items-center justify-center border border-[#E6D5CE] bg-white text-[#231F1E] transition-colors hover:bg-[#1F1B1A] hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className={`relative max-h-[78vh] overflow-auto ${surfaceClass(expandedAsset.surface)}`}>
              {expandedAsset.backdropSrc && (
                <img
                  src={expandedAsset.backdropSrc}
                  alt=""
                  aria-hidden="true"
                  decoding="async"
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                />
              )}
              {expandedAsset.src.endsWith('.mp4') ? (
                <video
                  src={expandedAsset.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className={`relative z-10 mx-auto max-h-[76vh] object-contain ${
                    expandedAsset.backdropSrc ? 'w-auto max-w-full py-4' : 'w-full'
                  }`}
                />
              ) : (
                <img
                  src={expandedAsset.src}
                  alt={expandedAsset.alt}
                  decoding="async"
                  className={`relative z-10 mx-auto max-h-[76vh] object-contain ${
                    expandedAsset.backdropSrc ? 'w-auto max-w-full py-4' : 'w-full'
                  }`}
                />
              )}
            </div>
            <div className="border-t border-[#E6D5CE] bg-white px-5 py-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#8F533B]">
                {expandedAsset.label}
              </p>
              <p className="mt-1 text-sm text-[#231F1E]">{expandedAsset.caption}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
