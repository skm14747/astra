import { NextResponse, type NextRequest } from 'next/server';
import { SITE_LOCALES, type SiteLocale } from '@/lib/i18n/locales';
import { isKnownDynamicSlug } from '@/lib/seo/route-slugs';
import { isEnglishOnlyPath } from '@/lib/seo/english-only';

export const LOCALES = SITE_LOCALES;
export const DEFAULT_LOCALE = 'en' satisfies SiteLocale;
const LOCALE_COOKIE = 'astra-locale';
const NON_DEFAULT_LOCALES = SITE_LOCALES.filter((l): l is Exclude<SiteLocale, 'en'> => l !== 'en');

/**
 * Middleware handles locale-prefixed URLs for crawler indexability:
 *
 *   /hi/vedic/kundli → app/[lang]=hi, sets locale=hi cookie
 *   /vedic/kundli    → rewrite to internal /en/vedic/kundli (English has no public prefix)
 *   /en/vedic/kundli → redirect to /vedic/kundli (canonical English has no prefix)
 */
function localeCookieOpts(request: NextRequest) {
  const secure =
    request.nextUrl.protocol === 'https:' ||
    process.env.NODE_ENV === 'production';
  return {
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
    sameSite: 'lax' as const,
    secure,
  };
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const host = request.headers.get('host') || '';

  // www → apex (requires valid www cert at the edge; still correct once SAN is fixed)
  if (host.startsWith('www.')) {
    const url = request.nextUrl.clone();
    url.hostname = host.slice(4).split(':')[0];
    url.protocol = 'https:';
    return NextResponse.redirect(url, 301);
  }

  // Skip static assets, API routes, Next internals
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/favicon') ||
    pathname.includes('.') // static files like .png, .ico, .txt, .xml
  ) {
    return NextResponse.next();
  }

  // Check if path starts with a locale prefix
  const segments = pathname.split('/');
  const maybeLocale = segments[1];

  // /en/* → redirect to /* (English is the default, no prefix needed)
  if (maybeLocale === 'en') {
    const rest = segments.slice(2).join('/');
    const url = request.nextUrl.clone();
    url.pathname = rest ? `/${rest}` : '/';
    return NextResponse.redirect(url, 301);
  }

  const isLocalePrefixed = (NON_DEFAULT_LOCALES as readonly string[]).includes(maybeLocale);
  const publicPath = isLocalePrefixed ? `/${segments.slice(2).join('/')}` : pathname;
  if (!isKnownDynamicSlug(publicPath)) {
    const url = request.nextUrl.clone();
    url.pathname = '/en/__not-found__/';
    return NextResponse.rewrite(url);
  }

  if (isLocalePrefixed && isEnglishOnlyPath(maybeLocale, publicPath)) {
    const url = request.nextUrl.clone();
    url.pathname = publicPath;
    return NextResponse.redirect(url, 308);
  }

  // /hi/*, /ne/*, … match the app/[lang] root segment directly.
  if (isLocalePrefixed) {
    const response = NextResponse.next();
    response.cookies.set(LOCALE_COOKIE, maybeLocale, localeCookieOpts(request));
    return response;
  }

  // No locale prefix → English, served internally from /en/*.
  const url = request.nextUrl.clone();
  url.pathname = pathname === '/' ? '/en' : `/en${pathname}`;
  const response = NextResponse.rewrite(url);
  // Only set cookie if not already set (don't override user's choice from settings)
  if (!request.cookies.get(LOCALE_COOKIE)) {
    response.cookies.set(LOCALE_COOKIE, 'en', localeCookieOpts(request));
  }
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|txt|xml|json|woff|woff2|ttf|css|js)$).*)'],
};
