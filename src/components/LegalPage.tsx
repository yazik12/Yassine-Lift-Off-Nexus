import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LEGAL_DOCUMENTS, LEGAL_ENTITY_LINE } from '../data/legalData';
import { getAdjacentLegalDocuments } from '../utils/planningLogic';
import { navigateTo } from '../utils/router';
import type { LegalDocument } from '../types/advisory';

interface LegalPageProps {
  document: LegalDocument;
}

export function LegalPage({ document: doc }: LegalPageProps) {
  const { next } = getAdjacentLegalDocuments(doc.slug, LEGAL_DOCUMENTS);
  const isContract = doc.slug === 'standard-contract';

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    navigateTo(target);
  };

  return (
    <main className="bg-[#FAF3F1]">
      {/* Hero / Document Header */}
      <section className="border-b border-[#E6D5CE] bg-[#FAF3F1] pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#595350] transition-colors hover:text-[#231F1E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#231F1E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Overview</span>
            </a>

            <nav
              aria-label="Legal Documents"
              className="flex flex-wrap items-center gap-1 border border-[#E6D5CE] bg-white p-1"
            >
              {LEGAL_DOCUMENTS.map((item) => {
                const isActive = item.slug === doc.slug;
                return (
                  <a
                    key={item.slug}
                    href={item.route}
                    onClick={(e) => handleNav(e, item.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D59170] ${
                      isActive
                        ? 'bg-[#A66244] text-white'
                        : 'text-[#595350] hover:text-[#231F1E]'
                    }`}
                  >
                    <span className="tabular-nums">{item.number}</span>
                    <span className="hidden sm:inline"> · {item.shortLabel}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="tabular-nums uppercase tracking-[0.18em] text-[#8F533B]">
              {doc.eyebrow}
            </span>
            <span aria-hidden="true" className="hidden text-[#A89A94] sm:inline">
              ·
            </span>
            <span className="uppercase tracking-[0.12em] text-[#595350]">
              Last Updated: {doc.lastUpdated}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#231F1E]">
            {doc.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-[1.7] text-[#595350] sm:text-lg">
            {doc.subline}
          </p>

          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[#595350]">
            {LEGAL_ENTITY_LINE}
          </p>
        </div>
      </section>

      {/* Numbered Legal Clauses */}
      <section className="border-b border-[#E6D5CE] bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="divide-y divide-[#E6D5CE] border-y border-[#E6D5CE]">
            {doc.sections.map((section) => (
              <article
                key={section.number}
                className="grid grid-cols-1 gap-6 py-9 lg:grid-cols-12 lg:gap-10 lg:py-11"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs tabular-nums tracking-[0.16em] text-[#8F533B]">
                    {section.number}
                  </p>
                  <h2 className="mt-2 font-serif text-xl font-medium leading-snug text-[#231F1E] sm:text-2xl">
                    {section.heading}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#595350]">
                    {section.summary}
                  </p>
                </div>

                <div className="space-y-4 lg:col-span-8 lg:border-l lg:border-[#E6D5CE] lg:pl-10">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="max-w-prose text-base leading-[1.75] text-[#35302E]"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-2.5 pt-1">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#35302E] sm:text-base"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1 w-1 shrink-0 bg-[#D59170]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Subtle Legal Counsel / Framework Notice */}
          <div className="mt-10 border-l-2 border-[#D59170] bg-[#FAF3F1] px-5 py-4 text-sm leading-relaxed text-[#595350]">
            {doc.disclaimerNote}
          </div>

          {/* Optional CTA for Standard Partnership Agreement */}
          {isContract && doc.cta && (
            <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-[#342D2B] bg-[#1F1B1A] p-8 text-[#FAF3F1] sm:flex-row sm:items-center lg:p-10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D59170]">
                  Selective Partnerships · Written Terms Upfront
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-white sm:text-3xl">
                  Aligned on Boundaries &amp; Respect?
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#D9CFCB]">
                  Submit a brief inquiry to discuss strategic direction before any
                  agreement is drafted or countersigned.
                </p>
              </div>

              <a
                href={doc.cta.route}
                onClick={(e) => handleNav(e, doc.cta!.route)}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center bg-[#FAF3F1] px-6 py-3 text-sm font-medium tracking-wide text-[#231F1E] transition-colors duration-150 hover:bg-[#F0C7B4] sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D59170]"
              >
                {doc.cta.label}
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Bottom Legal Navigation */}
      <section className="bg-[#FAF3F1] py-12 lg:py-14">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            {next && (
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
                  Next Legal Document · {next.number}
                </p>
                <a
                  href={next.route}
                  onClick={(e) => handleNav(e, next.route)}
                  className="mt-1.5 inline-flex items-center gap-2 font-serif text-2xl font-medium text-[#231F1E] transition-colors hover:text-[#8F533B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#231F1E]"
                >
                  <span>{next.title}</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            )}

            <a
              href="/apply"
              onClick={(e) => handleNav(e, '/apply')}
              className="text-xs font-medium uppercase tracking-[0.14em] text-[#595350] underline decoration-[#E6D5CE] underline-offset-8 transition-colors hover:text-[#231F1E] hover:decoration-[#D59170] whitespace-nowrap"
            >
              Private Inquiry
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
