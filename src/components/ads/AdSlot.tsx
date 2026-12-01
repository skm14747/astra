'use client';

import { useEffect, useRef, useState } from 'react';
import { getConsent, subscribeConsent } from '@/lib/consent';

type AdFormat = 'auto' | 'rectangle' | 'horizontal' | 'vertical';

interface AdSlotProps {
  /** AdSense ad slot ID (from your AdSense dashboard) */
  slot?: string;
  format?: AdFormat;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle: Record<string, unknown>[];
  }
}

function tryPushAd(pushed: { current: boolean }): boolean {
  if (pushed.current) return true;
  try {
    (window.adsbygoogle = window.adsbygoogle || []).push({});
    pushed.current = true;
    return true;
  } catch {
    return false;
  }
}

/**
 * Google AdSense display ad unit.
 * Renders only when cookie/ads consent is granted; otherwise null (no empty ins).
 */
export default function AdSlot({ slot = '', format = 'auto', className = '' }: AdSlotProps) {
  const adRef = useRef<HTMLModElement>(null);
  const pushed = useRef(false);
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    setAllowed(getConsent() === 'granted');
    return subscribeConsent((value) => {
      setAllowed(value === 'granted');
    });
  }, []);

  useEffect(() => {
    if (!allowed) {
      pushed.current = false;
      return;
    }

    if (tryPushAd(pushed)) return;

    // Script may still be loading after a fresh Allow — retry once shortly after.
    const t = window.setTimeout(() => {
      tryPushAd(pushed);
    }, 400);
    return () => window.clearTimeout(t);
  }, [allowed]);

  if (!allowed) return null;

  return (
    <div className={`ad-container w-full flex justify-center my-6 ${className}`}>
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client="ca-pub-4058029196087745"
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive="true"
        ref={adRef}
      />
    </div>
  );
}
