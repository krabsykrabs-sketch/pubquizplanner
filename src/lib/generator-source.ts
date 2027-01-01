'use client';

import type { GeneratorSource } from '@/lib/generator-events';

// Remembers which link led into the generator. Links carry data-gen-src; one
// document-level listener (in TrackPageview) notes the clicked value in
// sessionStorage and the generator reads it once. Kept out of the URL so
// crawlers don't see a separate generator address per link.
const KEY = 'pqp_gen_src';

export function rememberGeneratorSource(e: MouseEvent): void {
  // New-tab clicks open a separate visit and must not label this one.
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const el = (e.target as Element | null)?.closest?.('[data-gen-src]');
  const src = el?.getAttribute('data-gen-src');
  if (!src) return;
  try {
    sessionStorage.setItem(KEY, src);
  } catch {
    // storage unavailable: counted as 'direct'
  }
}

export function takeGeneratorSource(): GeneratorSource {
  try {
    const src = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return (src as GeneratorSource) ?? 'direct';
  } catch {
    return 'direct';
  }
}
