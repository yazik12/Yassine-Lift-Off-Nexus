import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { EXECUTION_MODULES } from '../data/advisoryData';
import { getAdjacentExecutionModules } from '../utils/planningLogic';
import { navigateTo } from '../utils/router';
import type { ExecutionModule } from '../types/advisory';

interface ExecutionArmPageProps {
  moduleItem: ExecutionModule;
}

export function ExecutionArmPage({ moduleItem }: ExecutionArmPageProps) {
  const { next } = getAdjacentExecutionModules(moduleItem.slug, EXECUTION_MODULES);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    navigateTo(target);
  };

  return (
    <main className="bg-[#FAF3F1]">
      {/* 1 & 2. Breadcrumb + Tier Index + H1 + Outcome + Executive Posture + Architectural Visual */}
      <section className="border-b border-[#E6D5CE] bg-[#FAF3F1] pt-10 pb-14 lg:pt-14 lg:pb-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#595350] transition-colors hover:text-[#231F1E]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to Overview</span>
            </a>

            <div className="flex items-center gap-1 border border-[#E6D5CE] bg-white p-1">
              {EXECUTION_MODULES.map((item) => {
                const isActive = item.slug === moduleItem.slug;
                return (
                  <a
                    key={item.slug}
                    href={item.route}
                    onClick={(e) => handleNav(e, item.route)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`px-2.5 py-1 font-mono text-xs tabular-nums transition-colors ${
                      isActive
                        ? 'bg-[#A66244] text-white'
                        : 'text-[#595350] hover:text-[#231F1E]'
                    }`}
                  >
                    {item.number}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="tabular-nums text-[#8F533B]">
              Module {moduleItem.number} of 0{EXECUTION_MODULES.length}
            </span>
            <span aria-hidden="true" className="text-[#A89A94]">
              ·
            </span>
            <span className="uppercase tracking-[0.14em] text-[#595350]">
              Optional Execution Arm · Deployed By My Team
            </span>
          </div>

          <h1 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#231F1E]">
            {moduleItem.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-[1.7] text-[#595350] sm:text-lg">
            {moduleItem.outcomeStatement}
          </p>

          {/* Crisp Executive Boundary Strip */}
          <div className="mt-7 border-l-2 border-[#D59170] bg-white px-5 py-4 text-sm leading-relaxed text-[#231F1E]">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
              Direction First · Not Tactical Freelancing —{' '}
            </span>
            <span>{moduleItem.executivePositioningNote}</span>
          </div>

          <div className="mt-8 overflow-hidden border border-[#E6D5CE] bg-[#F3E6E1]">
            <img
              src={moduleItem.imageUrl}
              alt={moduleItem.imageAlt}
              width={1200}
              height={896}
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. The Costly Myth (Charcoal Editorial Band) */}
      <section className="border-b border-[#342D2B] bg-[#1F1B1A] py-16 text-[#FAF3F1] lg:py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#D59170]">
                The Costly Myth
              </p>
              <h2 className="mt-3 font-serif text-2xl font-medium leading-snug text-white sm:text-3xl">
                {moduleItem.costlyMyth.headline}
              </h2>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-[#342D2B] lg:pl-10">
              <p className="max-w-prose text-base leading-[1.8] text-[#D9CFCB]">
                {moduleItem.costlyMyth.detail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. What Gets Built (Team-Delivered Pillars) */}
      <section className="border-b border-[#E6D5CE] bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="border-b border-[#E6D5CE] pb-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8F533B]">
              Team-Delivered Scope
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-[#231F1E]">
              What Our Execution Arm Builds
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-px border border-[#E6D5CE] bg-[#E6D5CE] md:grid-cols-3">
            {moduleItem.scopeCovers.map((bullet, idx) => (
              <article key={bullet} className="flex flex-col justify-between bg-[#FAF3F1] p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tabular-nums text-[#8F533B]">
                    0{idx + 1}
                  </span>
                  <Check className="h-4 w-4 text-[#231F1E]" aria-hidden="true" />
                </div>
                <p className="mt-6 text-base font-medium leading-relaxed text-[#231F1E]">
                  {bullet}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5 & 6. Modular Partnership Bundling Matrix + CTA */}
      <section className="bg-[#FAF3F1] py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="border border-[#E6D5CE] bg-white p-8 lg:p-10">
            <div className="flex flex-col justify-between gap-6 border-b border-[#E6D5CE] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8F533B]">
                  Executive Partnership · Optional Execution Add-On
                </p>
                <h2 className="mt-2 font-serif text-2xl font-medium tracking-tight text-[#231F1E] sm:text-3xl">
                  1 to {EXECUTION_MODULES.length} Team-Deployed Modules
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#595350] sm:text-base">
                  {moduleItem.modularPairingNote}
                </p>
              </div>

              <a
                href="/apply"
                onClick={(e) => handleNav(e, '/apply')}
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 bg-[#A66244] px-6 py-3 text-sm font-medium tracking-wide text-white transition-colors duration-150 hover:bg-[#8F5237] sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
              >
                <span>Discuss Your Scope →</span>
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {EXECUTION_MODULES.map((item) => {
                const isSelected = item.slug === moduleItem.slug;
                return (
                  <a
                    key={item.slug}
                    href={item.route}
                    onClick={(e) => handleNav(e, item.route)}
                    className={`group flex flex-col justify-between border p-5 transition-colors duration-150 ${
                      isSelected
                        ? 'border-[#231F1E] bg-[#1F1B1A] text-white'
                        : 'border-[#E6D5CE] bg-[#FAF3F1] text-[#231F1E] hover:border-[#231F1E]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-[#D59170]' : 'text-[#8F533B]'
                        }`}
                      >
                        {item.number}
                      </span>
                      {isSelected ? (
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#D59170]">
                          Active
                        </span>
                      ) : (
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-[#595350] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#231F1E]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="mt-4 font-serif text-lg font-medium leading-snug">
                      {item.title}
                    </p>
                  </a>
                );
              })}
            </div>
          </div>

          {next && (
            <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E6D5CE] pt-8 sm:flex-row sm:items-center">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#8F533B]">
                  Next Execution Module · {next.number}
                </p>
                <a
                  href={next.route}
                  onClick={(e) => handleNav(e, next.route)}
                  className="mt-1.5 inline-flex items-center gap-2 font-serif text-2xl font-medium text-[#231F1E] transition-colors hover:text-[#8F533B]"
                >
                  <span>{next.title}</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
              <p className="text-xs text-[#595350]">{next.shortDropdownSubtitle}</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
