export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { fetchCategoryQuestions } from '@/lib/quiz-assembler';
import { SOURCE_LOCALE, isLocale } from '@/config/locales';

// All questions of one category, for the generator's "pick your own" dialog.
// Nothing here that the public category page doesn't already show.
export async function GET(request: NextRequest) {
  const categoryId = Number(request.nextUrl.searchParams.get('categoryId'));
  const localeParam = request.nextUrl.searchParams.get('locale');
  if (!Number.isInteger(categoryId) || categoryId <= 0) {
    return NextResponse.json({ error: 'categoryId' }, { status: 400 });
  }
  const questions = await fetchCategoryQuestions(
    categoryId,
    isLocale(localeParam) ? localeParam : SOURCE_LOCALE
  );
  return NextResponse.json(questions);
}
