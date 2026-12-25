import { NextRequest, NextResponse } from 'next/server';
import { setAdminCookie, setNoTrackCookie } from '@/lib/admin-auth';

// Failed attempts per client, in memory (one app container; a restart just
// starts fresh). Ten wrong passwords lock that client out for 15 minutes.
const MAX_FAILURES = 10;
const WINDOW_MS = 15 * 60 * 1000;
const failures = new Map<string, { count: number; until: number }>();

function clientKey(request: NextRequest): string {
  // The last entry is the one our own reverse proxy added; earlier ones can be
  // made up by the client.
  return request.headers.get('x-forwarded-for')?.split(',').pop()?.trim() || 'unknown';
}

export async function POST(request: NextRequest) {
  const key = clientKey(request);
  const now = Date.now();
  let entry = failures.get(key);
  if (entry && entry.until < now) {
    failures.delete(key);
    entry = undefined;
  }
  if (entry && entry.count >= MAX_FAILURES) {
    return NextResponse.json({ error: 'Too many attempts' }, { status: 429 });
  }

  const { password } = await request.json();
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminPassword || password !== adminPassword) {
    if (failures.size > 10000) failures.clear();
    failures.set(key, { count: (entry?.count ?? 0) + 1, until: now + WINDOW_MS });
    return NextResponse.json({ error: 'Invalid password' }, { status: 401 });
  }

  failures.delete(key);

  // Admin's own browser: auth for 24h, analytics opt-out for a year.
  const response = NextResponse.json({ success: true });
  return setNoTrackCookie(setAdminCookie(response));
}
