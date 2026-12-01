'use client';

import { useEffect, useState } from 'react';
import LocaleLink from './LocaleLink';
import { getConsent, setConsent, subscribeConsent, type ConsentValue } from '@/lib/consent';

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getConsent() === null);
    return subscribeConsent((value) => {
      setVisible(value === null);
    });
  }, []);

  if (!visible) return null;

  function choose(value: ConsentValue) {
    setConsent(value);
    setVisible(false);
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-[200] border-t border-zinc-800 bg-astra-bg/95 backdrop-blur-sm px-3 py-2 shadow-lg sm:px-4 sm:py-3">
      <div className="mx-auto flex max-w-4xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <p className="max-w-2xl text-[11px] leading-snug text-zinc-400 sm:text-xs sm:leading-relaxed">
          Cookies for essentials, analytics, and ads (AdSense). Birth data stays in your browser.{' '}
          <LocaleLink
            href="/privacy"
            className="inline-flex min-h-6 items-center px-1 text-violet-400 hover:text-violet-300 underline-offset-2 hover:underline"
          >
            Privacy Policy
          </LocaleLink>
        </p>
        <div className="flex flex-shrink-0 gap-2">
          <button
            type="button"
            onClick={() => choose('granted')}
            className="min-h-11 rounded-lg bg-violet-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-violet-500 sm:min-h-0"
          >
            Allow
          </button>
          <button
            type="button"
            onClick={() => choose('denied')}
            className="min-h-11 rounded-lg border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-400 transition-colors hover:border-violet-500 hover:text-zinc-300 sm:min-h-0"
          >
            Decline
          </button>
        </div>
      </div>
    </div>
  );
}
