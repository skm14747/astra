'use client';

import { useEffect, useState } from 'react';
import Script from 'next/script';
import { getConsent, subscribeConsent } from '@/lib/consent';

const ADSENSE_SRC =
  'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4058029196087745';

/**
 * Injects the AdSense library only after the user allows cookies/ads.
 * Decline or no choice yet → no script.
 */
export default function AdSenseLoader() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(getConsent() === 'granted');
    return subscribeConsent((value) => {
      setAllowed(value === 'granted');
    });
  }, []);

  if (!allowed) return null;

  return (
    <Script
      async
      src={ADSENSE_SRC}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
