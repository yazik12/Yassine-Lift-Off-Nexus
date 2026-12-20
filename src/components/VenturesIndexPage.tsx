import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/advisoryData';
import { navigateTo } from '../utils/router';

export function VenturesIndexPage() {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    navigateTo(target);
  };

  return (
    <main className="bg-[#FAF3F1] py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleNav(e, '/')}
          className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#595350] transition-colors hover:text-[#231F1E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Home</span>
        </a>

        <div className="mt-8 border-b border-[#E6D5CE] pb-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8F533B]">
            Selected Portfolio · 01–05
          </p>
          <h1 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.025em] text-[#231F1E]">
            Ventures Built &amp; Directed
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#595350]">
            Select any venture below to inspect the planning diagnosis, internal
            structure, and commercial outcome.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-6">
          {CASE_STUDIES.map((study, index) => {
            const spanClass = index < 4 ? 'lg:col-span-3' : 'lg:col-span-6';
            return (
              <a
                key={study.slug}
                href={study.route}
                onClick={(e) => handleNav(e, study.route)}
                className={`${spanClass} group block border border-[#E6D5CE] bg-white transition-colors duration-150 hover:border-[#231F1E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#231F1E]`}
              >
                {study.imageUrl ? (
                  <div className="aspect-[4/3] overflow-hidden border-b border-[#E6D5CE] bg-[#F3E6E1]">
                    <img
                      src={study.imageUrl}
                      alt={study.imageAlt}
                      width={1200}
                      height={896}
                      fetchPriority={index === 0 ? 'high' : undefined}
                      loading={index > 1 ? 'lazy' : undefined}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-px border-b border-[#E6D5CE] bg-[#E6D5CE] sm:grid-cols-4">
                    {[
                      { num: '01', title: 'Annual Budget', sub: '12-Month Capital Plan' },
                      { num: '02', title: 'Monthly Budget', sub: 'Operating Ceilings' },
                      { num: '03', title: 'Paycheck Split', sub: 'Per-Deposit Rules' },
                      { num: '04', title: 'Tax Planning', sub: 'Quarterly Reserves' },
                    ].map((tile) => (
                      <div key={tile.num} className="bg-[#1F1B1A] p-6 text-white">
                        <span className="font-mono text-xs tabular-nums text-[#D59170]">
                          {tile.num}
                        </span>
                        <p className="mt-3 font-serif text-xl font-medium">
                          {tile.title}
                        </p>
                        <p className="mt-1 text-xs text-[#BFB3AE]">{tile.sub}</p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between gap-4 px-6 py-5">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#595350]">
                      <span className="tabular-nums text-[#8F533B]">{study.number}</span>
                      <span aria-hidden="true">/</span>
                      <span>{study.industry}</span>
                    </div>
                    <h2 className="mt-1.5 font-serif text-2xl font-medium tracking-tight text-[#231F1E]">
                      {study.name}
                    </h2>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#231F1E] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </main>
  );
}
