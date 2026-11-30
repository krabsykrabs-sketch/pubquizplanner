// One definition of "how many questions we have", shared by the home page and
// the /fragen index so they never disagree: the sum over the categories that
// are visible in the locale (>= MIN_QUESTIONS_PER_CATEGORY approved questions,
// translated for non-source locales). Questions in categories still below the
// threshold are not browsable, so they are not counted.

/**
 * Rounded figure for "over N questions" copy: a multiple of `step`, strictly
 * below `total`, so "Über 1.200" never claims more than exists — and never
 * says "over 1.250" when there are exactly 1,250.
 */
export function overCount(total: number, step = 50): number {
  if (total <= 0) return 0;
  return Math.floor((total - 1) / step) * step;
}
