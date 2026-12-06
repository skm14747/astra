'use client';

import { usePathname } from 'next/navigation';

/**
 * Browser-visible pathname. English pages are served from the internal `/en/...`
 * route via a middleware rewrite, so the server-side `usePathname()` sees `/en/x`
 * while the browser sees `/x`; stripping the prefix keeps hydration consistent.
 */
export function usePublicPathname(): string {
  const pathname = usePathname() ?? '/';
  if (pathname === '/en') return '/';
  return pathname.startsWith('/en/') ? pathname.slice(3) : pathname;
}
