import { useEffect, useState } from 'react';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { BRAND_NAME, PERSONAL_NAME } from '../data/advisoryData';
import { navigateTo } from '../utils/router';

export function ApplyPage() {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    navigateTo(target);
  };

  useEffect(() => {
    function axVisit(src: string) {
      try {
        const to = new URL(src, location.href);
        if (!/^https?:$/.test(location.protocol) || !/^https?:$/.test(to.protocol)) return src;
        new URLSearchParams(location.search).forEach(function (value, key) {
          if (
            value &&
            /^(fbclid|gclid|gbraid|wbraid|ttclid|li_fat_id|msclkid|epik|ScCid|twclid|ad_id|hsa_ad|utm_[A-Za-z0-9_]{1,40})$/.test(
              key
            )
          )
            to.searchParams.set(key, value.slice(0, 500));
        });
        const page = location.origin + location.pathname + location.search;
        to.searchParams.set(
          'ax_page',
          page.length > 2000 ? location.origin + location.pathname : page
        );
        if (document.referrer) to.searchParams.set('ax_ref', document.referrer.slice(0, 2000));
        return to.toString();
      } catch {
        return src;
      }
    }
    const frames = document.querySelectorAll('iframe[data-ax-visit]');
    for (let i = 0; i < frames.length; i++) {
      const frame = frames[i] as HTMLIFrameElement;
      const src = frame.getAttribute('src');
      if (!src || frame.getAttribute('data-ax-visit') === 'sent') continue;
      frame.setAttribute('data-ax-visit', 'sent');
      frame.setAttribute('src', axVisit(src));
    }
  }, []);

  return (
    <main className="bg-[#FAF3F1] py-14 lg:py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <a
          href="/"
          onClick={(e) => handleNav(e, '/')}
          className="inline-flex items-center gap-2 text-xs font-medium tracking-wide text-[#595350] transition-colors hover:text-[#231F1E]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to {PERSONAL_NAME} · {BRAND_NAME}</span>
        </a>

        <section
          aria-label="Private Executive Inquiry"
          className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8F533B]">
              Direct Inquiry
            </p>
            <h1 className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-[#231F1E]">
              Private Inquiry
            </h1>
            <p className="mt-4 text-sm leading-[1.7] text-[#595350]">
              Every note is reviewed directly by {PERSONAL_NAME}. Independent firm,
              selective partnerships built on full trust.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative min-h-[840px] border border-[#E6D5CE] bg-white p-4 sm:p-6 lg:p-8">
              {!isLoaded && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/90 backdrop-blur-xs">
                  <Loader2 className="h-6 w-6 animate-spin text-[#8F533B]" aria-hidden="true" />
                  <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-[#595350]">
                    Loading Secure Inquiry Form…
                  </p>
                </div>
              )}
              <iframe
                src="https://app.automatenexuscrm.com/form/0a6450d6-5132-49c5-9392-f1613ec01fb0"
                width="100%"
                height="840px"
                loading="eager"
                style={{ border: 'none', borderRadius: '4px', display: 'block', width: '100%', minHeight: '840px' }}
                title="Business Clients Request for service"
                onLoad={() => setIsLoaded(true)}
                data-ax-visit
              />
            </div>
            <p className="mt-3 text-center font-mono text-[11px] tracking-[0.06em] text-[#595350]">
              Trouble viewing the embedded form?{' '}
              <a
                href="https://app.automatenexuscrm.com/form/0a6450d6-5132-49c5-9392-f1613ec01fb0"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8F533B] underline decoration-[#E6D5CE] underline-offset-4 transition-colors hover:text-[#231F1E]"
              >
                Open inquiry form directly ↗
              </a>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
