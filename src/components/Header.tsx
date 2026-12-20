import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { BRAND_NAME, EXECUTION_MODULES, PERSONAL_NAME } from '../data/advisoryData';
import { navigateTo } from '../utils/router';

interface HeaderProps {
  currentPath: string;
}

const PRIMARY_LINKS_BEFORE = [
  { label: 'About', target: '#principal-biography', matchPath: null },
  { label: 'Core Value', target: '#value', matchPath: null },
];

const PRIMARY_LINKS_AFTER = [
  { label: 'Ventures', target: '/work', matchPath: '/work' },
  { label: 'Connect', target: '/apply', matchPath: '/apply' },
];

export function Header({ currentPath }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [executionOpen, setExecutionOpen] = useState(false);
  const [mobileExecutionOpen, setMobileExecutionOpen] = useState(false);
  const dropdownWrapperRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const isExecutionRoute = currentPath.startsWith('/execution/');

  const clearPendingClose = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openExecutionMenu = () => {
    clearPendingClose();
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
        setMobileMenuOpen(false);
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
    setMobileMenuOpen(false);
  }, [currentPath]);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    target: string
  ) => {
    e.preventDefault();
    setExecutionOpen(false);
    setMobileMenuOpen(false);
    navigateTo(target);
  };

  const renderLink = (item: { label: string; target: string; matchPath: string | null }) => {
    const isActive =
      item.matchPath !== null &&
      (currentPath === item.matchPath ||
        (item.matchPath === '/work' && currentPath.startsWith('/work')));

    return (
      <a
        key={item.label}
        href={item.target.startsWith('#') ? `/${item.target}` : item.target}
        onClick={(e) => handleLinkClick(e, item.target)}
        className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#231F1E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#231F1E] ${
          isActive
            ? 'text-[#231F1E] underline decoration-[#D59170] underline-offset-8'
            : 'hover:underline hover:decoration-[#E6D5CE] hover:underline-offset-8'
        }`}
      >
        {item.label}
      </a>
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#E6D5CE] bg-[#FAF3F1]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-8">
        {/* Zone 1: Yassine | LIFT OFF NEXUS */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#231F1E]"
        >
          <span className="font-serif text-xl font-semibold tracking-tight text-[#231F1E]">
            {PERSONAL_NAME}
          </span>
          <span aria-hidden="true" className="font-light text-[#D59170]">
            |
          </span>
          <span className="font-sans text-xs font-medium uppercase tracking-[0.16em] text-[#595350]">
            {BRAND_NAME}
          </span>
        </a>

        {/* Zone 2: Primary Center Navigation Links + Execution Arm Hover Dropdown */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#595350]"
        >
          {PRIMARY_LINKS_BEFORE.map(renderLink)}

          {/* Execution Arm Interactive Dropdown */}
          <div
            ref={dropdownWrapperRef}
            className="relative"
            onMouseEnter={openExecutionMenu}
            onMouseLeave={scheduleCloseExecutionMenu}
          >
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={executionOpen}
              onClick={() => setExecutionOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#231F1E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#231F1E] ${
                isExecutionRoute || executionOpen
                  ? 'text-[#231F1E] underline decoration-[#D59170] underline-offset-8'
                  : 'hover:underline hover:decoration-[#E6D5CE] hover:underline-offset-8'
              }`}
            >
              <span>Execution Arm</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-[#8F533B] transition-transform duration-150 ${
                  executionOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {executionOpen && (
              <div
                role="menu"
                aria-label="Optional Add-On Deployed By My Team"
                className="absolute right-0 top-full z-50 w-[460px] pt-4"
              >
                <div className="border border-[#35302E] bg-[#1F1B1A] text-[#FAF3F1] shadow-[0_28px_64px_-12px_rgba(17,18,20,0.5)] ring-1 ring-white/10">
                  <div className="border-b border-[#342D2B] px-5 py-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D59170]">
                      Optional Add-On · Deployed By My Team
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#D9CFCB]">
                      Strategy always leads. If you also need the technical build handled, my
                      team deploys these optional modules.
                    </p>
                  </div>

                  <div className="divide-y divide-[#342D2B]">
                    {EXECUTION_MODULES.map((mod) => {
                      const isCurrentModule = currentPath === mod.route;
                      return (
                        <a
                          key={mod.slug}
                          role="menuitem"
                          href={mod.route}
                          onClick={(e) => handleLinkClick(e, mod.route)}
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
          </div>

          {PRIMARY_LINKS_AFTER.map(renderLink)}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/apply"
            onClick={(e) => handleLinkClick(e, '/apply')}
            className="hidden sm:inline-flex items-center justify-center bg-[#A66244] px-4 py-2 text-xs font-medium tracking-wide text-white transition-colors duration-150 hover:bg-[#8F5237] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
          >
            Private Inquiry
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#E6D5CE] bg-white text-[#231F1E] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1E]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-[#E6D5CE] bg-[#FAF3F1] px-6 py-5 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {PRIMARY_LINKS_BEFORE.map((item) => (
              <a
                key={item.label}
                href={item.target.startsWith('#') ? `/${item.target}` : item.target}
                onClick={(e) => handleLinkClick(e, item.target)}
                className="border-b border-[#E6D5CE]/80 py-2.5 text-sm font-medium text-[#231F1E] transition-colors hover:text-[#8F533B]"
              >
                {item.label}
              </a>
            ))}

            {/* Mobile Execution Arm Accordion */}
            <div className="border-b border-[#E6D5CE]/80 pb-2">
              <button
                type="button"
                aria-expanded={mobileExecutionOpen}
                onClick={() => setMobileExecutionOpen((prev) => !prev)}
                className="flex w-full items-center justify-between py-2.5 text-left text-sm font-medium text-[#231F1E] transition-colors hover:text-[#8F533B]"
              >
                <span>Execution Arm</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#8F533B] transition-transform duration-150 ${
                    mobileExecutionOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileExecutionOpen && (
                <div className="mt-2 border border-[#342D2B] bg-[#1F1B1A] text-[#FAF3F1]">
                  <div className="border-b border-[#342D2B] px-4 py-3">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D59170]">
                      Optional Add-On · Deployed By My Team
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#D9CFCB]">
                      Strategy always leads. If you also need the technical build handled, my
                      team deploys these optional modules.
                    </p>
                  </div>
                  <div className="divide-y divide-[#342D2B]">
                    {EXECUTION_MODULES.map((mod) => (
                      <a
                        key={mod.slug}
                        href={mod.route}
                        onClick={(e) => handleLinkClick(e, mod.route)}
                        className="flex items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-[#292321]"
                      >
                        <span className="mt-0.5 font-mono text-xs tabular-nums text-[#D59170]">
                          {mod.number}
                        </span>
                        <div>
                          <p className="text-sm font-medium text-white">{mod.title}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#BFB3AE]">
                            {mod.shortDropdownSubtitle}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {PRIMARY_LINKS_AFTER.map((item) => (
              <a
                key={item.label}
                href={item.target.startsWith('#') ? `/${item.target}` : item.target}
                onClick={(e) => handleLinkClick(e, item.target)}
                className="border-b border-[#E6D5CE]/80 py-2.5 text-sm font-medium text-[#231F1E] transition-colors hover:text-[#8F533B]"
              >
                {item.label}
              </a>
            ))}

            <a
              href="/apply"
              onClick={(e) => handleLinkClick(e, '/apply')}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center bg-[#A66244] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#8F5237]"
            >
              Private Inquiry
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
