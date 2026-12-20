import { useEffect, useState } from 'react';

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

export function navigateTo(target: string): void {
  if (typeof window === 'undefined') return;

  if (target.startsWith('#')) {
    const currentPath = normalizePathname(window.location.pathname);
    if (currentPath !== '/') {
      window.history.pushState({}, '', `/${target}`);
      window.dispatchEvent(new PopStateEvent('popstate'));
      setTimeout(() => {
        const el = document.getElementById(target.slice(1));
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
      return;
    }
    const el = document.getElementById(target.slice(1));
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState({}, '', `/${target}`);
    }
    return;
  }

  const [pathPart, hashPart] = target.split('#');
  const nextPath = normalizePathname(pathPart || '/');
  const currentPath = normalizePathname(window.location.pathname);

  if (nextPath !== currentPath) {
    window.history.pushState({}, '', hashPart ? `${nextPath}#${hashPart}` : nextPath);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }

  if (hashPart) {
    setTimeout(() => {
      const el = document.getElementById(hashPart);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

export function usePathname(): string {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/'
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return pathname;
}
