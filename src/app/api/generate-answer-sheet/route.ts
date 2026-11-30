import { NextRequest, NextResponse } from 'next/server';
import { buildAnswerSheet } from '@/lib/pdf-builder';
import { logEvent } from '@/lib/events';
import { shouldTrackRequest } from '@/lib/track-guard';
import { getQuizMode } from '@/lib/quiz-modes';
import { getOutputStrings } from '@/lib/output-strings';
import type { AssembledQuiz } from '@/types/quiz';

export async function POST(request: NextRequest) {
  const quiz: AssembledQuiz = await request.json();
  // Some modes (e.g. "Schnelles Quiz") answer inline and offer no answer sheet.
  if (!getQuizMode(quiz.config?.mode).outputs.answerSheet) {
    return NextResponse.json(
      { error: 'Answer sheet is not available for this quiz mode.' },
      { status: 400 }
    );
  }
  if (shouldTrackRequest(request)) {
    await logEvent('download_answer_sheet', {
      sessionId: request.headers.get('x-quiz-session'),
      meta: { rounds: quiz.rounds.length },
    });
  }
  const pdfBuffer = buildAnswerSheet(quiz);
  const uint8 = new Uint8Array(pdfBuffer);

  return new NextResponse(uint8, {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="${getOutputStrings(quiz.config?.locale).fileNames.answerSheet}.pdf"`,
    },
  });
}
