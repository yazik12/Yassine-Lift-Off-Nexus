import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  BRAND_NAME,
  CASE_STUDIES,
  EXECUTION_MODULES,
  PERSONAL_NAME,
} from '../data/advisoryData';
import { LEGAL_DOCUMENTS } from '../data/legalData';
import { navigateTo, usePathname } from '../utils/router';

export function Footer() {
  const currentPath = usePathname();
  const [executionOpen, setExecutionOpen] = useState(false);
  const dropdownWrapperRef = useRef<HTMLLIElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);
  const lastHoverOpenAtRef = useRef<number>(0);

  const clearPendingClose = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openExecutionMenu = () => {
    clearPendingClose();
    if (!executionOpen) {
      lastHoverOpenAtRef.current = Date.now();
    }
    setExecutionOpen(true);
  };

  const scheduleCloseExecutionMenu = () => {
    clearPendingClose();
    closeTimeoutRef.current = window.setTimeout(() => {
      setExecutionOpen(false);
    }, 120);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExecutionOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownWrapperRef.current &&
        !dropdownWrapperRef.current.contains(event.target as Node)
      ) {
        setExecutionOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      clearPendingClose();
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setExecutionOpen(false);
  }, [currentPath]);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, target: string) => {
    e.preventDefault();
    setExecutionOpen(false);
    navigateTo(target);
  };

  const handleExecutionToggle = () => {
    if (Date.now() - lastHoverOpenAtRef.current < 350) {
      return;
    }
    setExecutionOpen((prev) => !prev);
  };

  return (
    <footer className="border-t border-[#342D2B] bg-[#1F1B1A] text-[#FAF3F1]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#342D2B] pb-12 md:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="md:col-span-3">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D59170]"
            >
              <span className="font-serif text-xl font-semibold text-white">
                {PERSONAL_NAME}
              </span>
              <span aria-hidden="true" className="text-[#D59170]">
                |
              </span>
              <span className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#BFB3AE]">
                {BRAND_NAME}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#BFB3AE]">
              {PERSONAL_NAME} | {BRAND_NAME} — Independent Strategy &amp; Commercial
              Direction.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <nav aria-label="Footer Navigation" className="md:col-span-2">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D59170]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DED3CE]">
              <li>
                <a
                  href="/#about"
                  onClick={(e) => handleNav(e, '#about')}
                  className="transition-colors hover:text-white"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="/#value"
                  onClick={(e) => handleNav(e, '#value')}
                  className="transition-colors hover:text-white"
                >
                  Core Value
                </a>
              </li>
              <li
                ref={dropdownWrapperRef}
                className="relative"
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse') openExecutionMenu();
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === 'mouse') scheduleCloseExecutionMenu();
                }}
              >
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={executionOpen}
                  onClick={handleExecutionToggle}
                  className={`inline-flex items-center gap-1.5 text-left transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D59170] ${
                    executionOpen || currentPath.startsWith('/execution/')
                      ? 'text-white'
                      : ''
                  }`}
                >
                  <span>Execution Arm</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-[#D59170] transition-transform duration-150 ${
                      executionOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {executionOpen && (
                  <div
                    role="menu"
                    aria-label="Optional Add-On Deployed By My Team"
                    className="mt-3 w-full md:mt-0 md:absolute md:bottom-full md:left-0 md:z-50 md:w-[460px] md:pb-3"
                  >
                    <div className="border border-[#35302E] bg-[#1F1B1A] text-[#FAF3F1] shadow-[0_28px_64px_-12px_rgba(0,0,0,0.75)] ring-1 ring-white/10">
                      <div className="border-b border-[#342D2B] px-5 py-3.5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D59170]">
                          Optional Add-On · Deployed By My Team
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#D9CFCB]">
                          Strategy always leads. If you also need the technical build
                          handled, my team deploys these optional modules.
                        </p>
                      </div>

                      <div className="max-h-[min(68vh,560px)] overflow-y-auto divide-y divide-[#342D2B]">
                        {EXECUTION_MODULES.map((mod) => {
                          const isCurrentModule = currentPath === mod.route;
                          return (
                            <a
                              key={mod.slug}
                              role="menuitem"
                              href={mod.route}
                              onClick={(e) => handleNav(e, mod.route)}
                              className={`group flex items-start justify-between gap-4 px-5 py-3 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#D59170] ${
                                isCurrentModule ? 'bg-[#2B2523]' : 'hover:bg-[#272220]'
                              }`}
                            >
                              <div className="flex items-start gap-3.5">
                                <span className="mt-0.5 font-mono text-xs tabular-nums text-[#D59170]">
                                  {mod.number}
                                </span>
                                <div>
                                  <p className="text-sm font-medium text-white transition-colors group-hover:text-[#F0C7B4]">
                                    {mod.title}
                                  </p>
                                  <p className="mt-1 text-xs leading-relaxed text-[#BFB3AE]">
                                    {mod.shortDropdownSubtitle}
                                  </p>
                                </div>
                              </div>
                              <ArrowUpRight
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#A89A94] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D59170]"
                                aria-hidden="true"
                              />
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </li>
              <li>
                <a
                  href="/work"
                  onClick={(e) => handleNav(e, '/work')}
                  className="transition-colors hover:text-white"
                >
                  Ventures
                </a>
              </li>
              <li>
                <a
                  href="/apply"
                  onClick={(e) => handleNav(e, '/apply')}
                  className="transition-colors hover:text-white"
                >
                  Connect
                </a>
              </li>
              <li>
                <a
                  href="/apply"
                  onClick={(e) => handleNav(e, '/apply')}
                  className="transition-colors hover:text-white"
                >
                  Private Inquiry
                </a>
              </li>
            </ul>
          </nav>

          {/* Column 3: Selected Ventures */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D59170]">
              Selected Ventures
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DED3CE]">
              {CASE_STUDIES.filter((study) => study.kind === 'b2b').map((study) => (
                <li key={study.slug}>
                  <a
                    href={study.route}
                    onClick={(e) => handleNav(e, study.route)}
                    className="inline-flex items-baseline gap-2 transition-colors hover:text-white"
                  >
                    <span className="font-mono text-xs tabular-nums text-[#D59170]">
                      {study.number}.
                    </span>
                    <span>{study.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Divisions (Footer-only distinction) */}
          <div className="md:col-span-2">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D59170]">
              Divisions
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DED3CE]">
              <li>
                <a
                  href="/apply"
                  onClick={(e) => handleNav(e, '/apply')}
                  className="transition-colors hover:text-white"
                >
                  B2B Executive Advisory
                </a>
              </li>
              <li>
                <a
                  href="/work/lift-off-finance-app"
                  onClick={(e) => handleNav(e, '/work/lift-off-finance-app')}
                  className="transition-colors hover:text-white"
                >
                  B2C Financial Planning
                </a>
              </li>
            </ul>
          </div>
          {/* Column 5: Legal */}
          <div className="md:col-span-2">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D59170]">
              Legal
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DED3CE]">
              {LEGAL_DOCUMENTS.map((doc) => (
                <li key={doc.slug}>
                  <a
                    href={doc.route}
                    onClick={(e) => handleNav(e, doc.route)}
                    className={`transition-colors hover:text-white ${
                      currentPath === doc.route ? 'text-white' : ''
                    }`}
                  >
                    {doc.shortLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#A89A94] sm:flex-row sm:items-center">
          <p>© {BRAND_NAME} · {PERSONAL_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
