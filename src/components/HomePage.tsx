import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  BIOGRAPHY_IMAGE_URL,
  BRAND_NAME,
  CASE_STUDIES,
  CORE_VALUE_TILES,
  DEFAULT_HERO_PORTRAIT_URL,
  PERSONAL_NAME,
} from '../data/advisoryData';
import { navigateTo } from '../utils/router';
import { CoreValueVisual } from './CoreValueVisual';

interface HomePageProps {
  /** Easy prop to swap Yassine's editorial portrait directly */
  portraitSrc?: string;
}

export function HomePage({ portraitSrc = DEFAULT_HERO_PORTRAIT_URL }: HomePageProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [bioImgFailed, setBioImgFailed] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    navigateTo(target);
  };

  const featuredB2BVentures = CASE_STUDIES.filter((study) => study.kind === 'b2b');

  return (
    <main>
      {/* 1. HERO — 50% Typography / 50% Editorial Portrait */}
      <section className="border-b border-[#E6D5CE] bg-[#FAF3F1] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left 50% Typography */}
            <div className="flex flex-col justify-between py-2 lg:col-span-6 lg:py-8">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#8F533B]">
                  {PERSONAL_NAME} · {BRAND_NAME}
                </p>

                <h1 className="mt-6 font-serif text-[clamp(2.5rem,4.6vw,4.15rem)] font-medium leading-[1.04] tracking-[-0.03em] text-[#231F1E]">
                  You Are the Artist.
                  <br />
                  I Run the Direction.
                </h1>

                <div className="mt-6 max-w-lg text-base leading-[1.68] sm:text-lg">
                  <p className="text-[#231F1E]/85">
                    I lead the commercial strategy, sales policy, and key partnerships—zero
                    emotion, clear decisions, and the right execution at the right time.
                  </p>
                  <p className="mt-4 text-[#595350]">
                    Including myself, everyone has a vision. Most just burn through adrenaline,
                    scattered tasks, and late-night stress calling it &ldquo;the journey.&rdquo;
                    Money makers don&apos;t try to carry what they haven&apos;t built
                    before—they bring in someone who has, and turn the vision into a plan
                    that actually pays.
                  </p>
                </div>
              </div>

              <div className="mt-10 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center">
                <a
                  href="/work"
                  onClick={(e) => handleNav(e, '/work')}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#A66244] px-6 py-3 text-sm font-medium tracking-wide text-white transition-colors duration-150 hover:bg-[#8F5237] sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
                >
                  <span>View Selected Ventures</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#about"
                  onClick={(e) => handleNav(e, '#about')}
                  className="inline-flex min-h-[46px] items-center justify-center border border-[#E6D5CE] bg-white px-6 py-3 text-sm font-medium text-[#231F1E] transition-colors duration-150 hover:border-[#231F1E] sm:whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
                >
                  Read My Story
                </a>
              </div>
            </div>

            {/* Right 50% Hero Portrait */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[380px] overflow-hidden border border-[#E6D5CE] bg-[#F3E6E1] lg:min-h-[540px]">
                {!portraitFailed ? (
                  <img
                    src="/assets/aistudio/professional_photo_4_2f039308.webp"
                    alt={`${PERSONAL_NAME}, Executive Strategist at ${BRAND_NAME}`}
                    width={1125}
                    height={1500}
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="aspect-[3/4] h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[3/4] h-full w-full flex-col items-center justify-center bg-[#F3E6E1] p-8 text-center">
                    <span className="font-serif text-3xl text-[#231F1E]">
                      {PERSONAL_NAME}
                    </span>
                    <span className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-[#595350]">
                      Editorial Portrait
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT / BIOGRAPHY — Dark Charcoal Contrast Band */}
      <section
        id="about"
        className="border-b border-[#342D2B] bg-[#1F1B1A] py-20 text-[#FAF3F1] lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-[#342D2B] bg-[#292321]">
                {!bioImgFailed ? (
                  <img
                    src={BIOGRAPHY_IMAGE_URL}
                    alt="Quiet executive workspace at dusk with strategy notebook"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setBioImgFailed(true)}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] w-full items-center justify-center bg-[#292321] font-mono text-xs uppercase tracking-[0.14em] text-[#D59170]">
                    Executive Study
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#D59170]">
                Biography
              </p>
              <h2 className="mt-4 font-serif text-3xl font-medium tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
                Built From the Ground Up.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-[1.75] text-[#D9CFCB] sm:text-lg">
                I walked every layer of the ladder—from ground-level execution to team
                leadership, across small ventures and large organizations. Most businesses
                run on guesswork; I build a real, practical business plan so every move is
                mapped out—where to cut, where to double down, and how the whole model holds
                together. You stay focused on your craft; I bring the strategy, standards,
                and deal-closing focus.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE VALUE — Visual 3-Column Grid */}
      <section id="value" className="border-b border-[#E6D5CE] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E6D5CE] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8F533B]">
                Core Value
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#231F1E] sm:text-4xl">
                What Working With Me Gives You
              </h2>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {CORE_VALUE_TILES.map((tile) => (
              <article
                key={tile.id}
                className="flex flex-col border border-[#E6D5CE] bg-[#FAF3F1]"
              >
                <CoreValueVisual id={tile.id} />
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-medium tracking-tight text-[#231F1E]">
                    {tile.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#595350]">
                    {tile.line}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SELECTED VENTURES PREVIEW — Image-Led Gallery Only */}
      <section
        id="ventures"
        className="border-b border-[#E6D5CE] bg-[#FAF3F1] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8F533B]">
                Selected Ventures
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-[#231F1E] sm:text-4xl">
                Businesses Built &amp; Directed
              </h2>
            </div>

            <a
              href="/work"
              onClick={(e) => handleNav(e, '/work')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#231F1E] underline decoration-[#D59170] underline-offset-8 transition-colors hover:text-[#8F533B] whitespace-nowrap"
            >
              <span>Explore Full Portfolio →</span>
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredB2BVentures.map((study) => (
              <a
                key={study.slug}
                href={study.route}
                onClick={(e) => handleNav(e, study.route)}
                className="group block border border-[#E6D5CE] bg-white transition-colors duration-150 hover:border-[#231F1E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#231F1E]"
              >
                <div className="aspect-[4/3] overflow-hidden border-b border-[#E6D5CE] bg-[#F3E6E1]">
                  {study.imageUrl ? (
                    <img
                      src={study.imageUrl}
                      alt={study.imageAlt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : null}
                </div>

                <div className="flex items-center justify-between gap-4 px-6 py-5">
                  <div>
                    <h3 className="font-serif text-2xl font-medium tracking-tight text-[#231F1E]">
                      {study.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-[#595350]">
                      {study.industry}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#231F1E] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* STANDALONE PRINCIPAL BIOGRAPHY SECTION */}
      <section
        id="principal-biography"
        className="border-b border-[#E6D5CE] bg-[#FAF3F1] px-6 py-24 md:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left 50%: Editorial Biography & Milestone Strip */}
            <div className="lg:col-span-6">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#8F533B]">
                THE PRINCIPAL · YASSINE
              </p>

              <h2 className="mt-4 font-serif text-3xl font-medium tracking-[-0.02em] text-[#231F1E] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
                Built in the Real World. Directed With Foresight.
              </h2>

              <div className="mt-6 space-y-4 text-base leading-[1.72] text-[#595350]">
                <p>
                  Formal education gave me the foundation. The real education happened
                  across every craft on the ground—leading teams and handling inspections
                  inside civil engineering, selling door-to-door across both high-ticket and
                  low-ticket offers, shaping product and market research decisions, and
                  steering companies through both wins and losses. Coming up in a major city
                  taught me how real ecosystems move—building resilience, judgment, and the
                  instinct to read people and numbers quickly.
                </p>
                <p>
                  Inside multinational environments like Accenture and CreativeDrive—and
                  alongside globally recognized consumer brands selling physical products at
                  scale—I saw how the world’s strongest companies actually win. They do not
                  chase quick money or passive-income illusions. They shape buyer belief ten
                  years ahead, so the products they launch a decade later already have a
                  waiting market.
                </p>
                <p>
                  I have built, lost, partnered in, and still direct ventures of my own
                  alongside the businesses I lead. Ambition put me in rooms with serious
                  builders and multimillionaires, confirming one truth: life is a game of
                  numbers, principles, and clear direction. I partner strictly at the
                  executive level. I am here to bring lived leadership, sharp planning, and real
                  commercial vision to ventures built to change lives and outlast the noise.
                </p>
              </div>

              <dl className="mt-10 space-y-5 border-t border-[#E6D5CE] pt-8">
                <div>
                  <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#8F533B]">
                    GLOBAL SCALE
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#231F1E]">
                    Accenture · CreativeDrive · Well-Known Multinational Product Brands
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#8F533B]">
                    LIVED LEADERSHIP
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#231F1E]">
                    Civil Engineering Teams &amp; Inspections · High &amp; Low-Ticket
                    Door-to-Door Sales · Market Research
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#8F533B]">
                    LONG-TERM LENS
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#231F1E]">
                    16-Year Market Ecosystems Over Short-Term Hype
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right 50%: Vertical Editorial Portrait */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden border border-[#E6D5CE] bg-[#F3E6E1]">
                {!portraitFailed ? (
                  <img
                    src="/assets/aistudio/photo_professional_5_0b135ca7.webp"
                    alt={`${PERSONAL_NAME}, Principal at ${BRAND_NAME}`}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-[4/5] w-full flex-col items-center justify-center bg-[#F3E6E1] p-8 text-center">
                    <span className="font-serif text-3xl text-[#231F1E]">
                      {PERSONAL_NAME}
                    </span>
                    <span className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-[#595350]">
                      Principal Portrait
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. MINIMAL CLOSING INVITATION */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-[#231F1E] sm:text-5xl">
            An Open Door Only Works Both Ways.
          </h2>
          <p className="mt-4 text-base text-[#595350]">
            Independent firm. Selective partnerships built on full trust.
          </p>
          <div className="mt-8">
            <a
              href="/apply"
              onClick={(e) => handleNav(e, '/apply')}
              className="inline-flex min-h-[46px] items-center justify-center bg-[#A66244] px-7 py-3 text-sm font-medium tracking-wide text-white transition-colors duration-150 hover:bg-[#8F5237] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
            >
              Private Inquiry →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
