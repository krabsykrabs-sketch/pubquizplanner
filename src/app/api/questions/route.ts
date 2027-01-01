import { NextRequest, NextResponse } from 'next/server';
import { countShown, fetchQuestionsForRound } from '@/lib/quiz-assembler';
import { shouldTrackRequest } from '@/lib/track-guard';
import { logEvent } from '@/lib/events';
import { SOURCE_LOCALE } from '@/config/locales';

const MAX_COUNT = 20;
const MAX_EXCLUDED = 1000;

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { categoryId, count, excludeIds, locale } = body;

  const questions = await fetchQuestionsForRound(
    categoryId,
    Math.min(Math.max(Math.floor(Number(count)) || 10, 1), MAX_COUNT),
    Array.isArray(excludeIds) ? excludeIds.slice(0, MAX_EXCLUDED) : [],
    locale || SOURCE_LOCALE
  );

  // The first round of a preview has no exclusions yet — count that as one
  // quiz generation (later rounds of the same preview carry excludeIds).
  // Bots and the admin's own visits don't count, as everywhere else.
  const tracked = shouldTrackRequest(request);
  if (tracked && !excludeIds?.length) {
    await logEvent('quiz_generated', {
      sessionId: request.headers.get('x-quiz-session'),
    });
  }

  if (tracked) {
    await countShown(questions.map((q) => q.id));
  }

  return NextResponse.json(questions);
}
