'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { getSessionId } from '@/lib/session-id';
import { rememberGeneratorSource } from '@/lib/generator-source';

// Visitor country, resolved once per session from geojs.io (which reads the
// request IP at its edge and returns only a country code). We never see or
// store the IP; only the two-letter code is cached in sessionStorage and sent
// with the pageview. Sentinel '-' marks "resolved, unknown" so we don't retry.
async function resolveCountry(): Promise<void> {
  try {
    if (sessionStorage.getItem('pqp_country')) return;
    const res = await fetch('https://get.geojs.io/v1/ip/country.json');
    const data = await res.json();
    const code =
      typeof data?.country === 'string' && /^[A-Za-z]{2}$/.test(data.country)
        ? data.country.toUpperCase()
        : '-';
    sessionStorage.setItem('pqp_country', code);
  } catch {
    try {
      sessionStorage.setItem('pqp_country', '-');
    } catch {
      // sessionStorage unavailable — country stays server-side (Accept-Language)
    }
  }
}

function cachedCountry(): string | null {
  try {
    const c = sessionStorage.getItem('pqp_country');
    return c && c !== '-' ? c : null;
  } catch {
    return null;
  }
}

// Head start for the first pageview, so it is stored before its country arrives.
const COUNTRY_DELAY_MS = 400;

function isOptedOut(): boolean {
  return (
    /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/.test(window.location.hostname) ||
    document.cookie.split('; ').includes('pqp_notrack=1')
  );
}

function send(data: Record<string, string | null>): void {
  const payload = JSON.stringify(data);
  try {
    if (!navigator.sendBeacon?.('/api/track', new Blob([payload], { type: 'application/json' }))) {
      fetch('/api/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // tracking must never break the page
  }
}

export default function TrackPageview() {
  const pathname = usePathname();
  const prevPath = useRef<string | null>(null);

  useEffect(() => {
    document.addEventListener('click', rememberGeneratorSource, true);
    return () => document.removeEventListener('click', rememberGeneratorSource, true);
  }, []);

  useEffect(() => {
    if (!pathname || pathname === prevPath.current) return;

    // First view of the session carries the external referrer; internal
    // navigations carry the previous path (starts with '/').
    const referrer = prevPath.current ?? document.referrer ?? null;
    prevPath.current = pathname;

    // Never track from dev environments or from the admin's own browser
    // (opt-out cookie set on admin login). Saves the request entirely.
    if (isOptedOut()) return;

    // The view goes out at once — waiting would lose people who leave quickly.
    // A visit's first one has no country yet, so that follows on its own.
    // Without it the server only had the browser language, which counted Dutch
    // and German visitors with an English browser as UK/US (until 2026-12-31).
    const sessionId = getSessionId();
    const country = cachedCountry();
    send({ path: pathname, referrer, sessionId, country });
    if (country || !sessionId) return;
    Promise.all([
      resolveCountry(),
      new Promise((resolve) => setTimeout(resolve, COUNTRY_DELAY_MS)),
    ]).then(() => {
      const resolved = cachedCountry();
      if (resolved) send({ type: 'country', sessionId, country: resolved });
    });
  }, [pathname]);

  return null;
}
