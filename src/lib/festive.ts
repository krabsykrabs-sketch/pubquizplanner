// The seasonal "festive layer" on top of the brand: fairy lights, a hat on
// the logo, pine-green Christmas slides. Everything seasonal asks this file
// whether it is on, so the whole layer switches itself off after Christmas
// without a deploy (and back on next November). The teaser alone then goes on
// with New Year's Eve and the year in review (seasonalPromoSlugs below).

/** The seasonal category this layer promotes. */
export const FESTIVE_SLUG = 'weihnachten';

/** 1 Nov – 26 Dec: office parties, last school lessons, family evenings. */
export function isFestiveSeason(now: Date = new Date()): boolean {
  const m = now.getMonth(); // 0-based: 10 = Nov, 11 = Dec
  return m === 10 || (m === 11 && now.getDate() <= 26);
}

// ---- Seasonal teaser -----------------------------------------------------
// After Christmas the decoration switches off, but SeasonalTeaser keeps going
// with the New Year's Eve category until 1 Jan, and with the year-in-review quiz
// from 20 Dec to 15 Jan. Nothing else changes.

/** The New Year's Eve category the teaser promotes after Christmas. */
export const NEW_YEAR_SLUG = 'silvester';

/** 27 Dec – 1 Jan: New Year's Eve parties and the day after. */
export function isNewYearSeason(now: Date = new Date()): boolean {
  const m = now.getMonth();
  const d = now.getDate();
  return (m === 11 && d >= 27) || (m === 0 && d === 1);
}

/** The year-in-review quiz. One category per year: update both for the next. */
export const YEAR_REVIEW_SLUG = 'jahresrueckblick-2026';
const YEAR_REVIEW_YEAR = 2026;

/** 20 Dec of that year – 15 Jan of the next. */
export function isYearReviewSeason(now: Date = new Date()): boolean {
  return (
    now >= new Date(YEAR_REVIEW_YEAR, 11, 20) && now < new Date(YEAR_REVIEW_YEAR + 1, 0, 16)
  );
}

/** The categories SeasonalTeaser promotes right now, most important first. */
export function seasonalPromoSlugs(now: Date = new Date()): string[] {
  const slugs: string[] = [];
  if (isFestiveSeason(now)) slugs.push(FESTIVE_SLUG);
  if (isNewYearSeason(now)) slugs.push(NEW_YEAR_SLUG);
  if (isYearReviewSeason(now)) slugs.push(YEAR_REVIEW_SLUG);
  return slugs;
}

// ---- Fairy lights -------------------------------------------------------
// One repeating 350 x 30 tile: a drooping wire with five bulbs. Split into
// three layers (wire, even bulbs, odd bulbs) so the two bulb layers can
// twinkle out of phase. Used as CSS background images on the site
// (FestiveLights) and inside the generated slide deck.

const BULBS_ON_PAPER = ['#FFCF4A', '#F26B2A', '#D43F7C', '#1F8F6B', '#3559D6'];
const BULBS_ON_DARK = ['#FFCF4A', '#F88A4D', '#FF8FB8', '#FFFFFF', '#7FD6B4'];

const uri = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
const tile = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="350" height="30" viewBox="0 0 350 30">${body}</svg>`;

export interface LightLayers {
  wire: string;
  bulbsA: string;
  bulbsB: string;
}

export function fairyLights(onDark = false): LightLayers {
  const ink = onDark ? '#FBF6EA' : '#1A2238';
  const colors = onDark ? BULBS_ON_DARK : BULBS_ON_PAPER;
  const bulb = (i: number) => {
    const x = 35 + i * 70;
    return (
      `<rect x="${x - 2.5}" y="9" width="5" height="5" rx="1" fill="${ink}"/>` +
      `<ellipse cx="${x}" cy="20.5" rx="5.5" ry="7.5" fill="${colors[i]}" stroke="${ink}" stroke-width="1.4"/>`
    );
  };
  return {
    wire: uri(
      tile(
        `<path d="M0 3 Q35 16 70 3 T140 3 T210 3 T280 3 T350 3" fill="none" stroke="${ink}" stroke-width="1.6"/>`
      )
    ),
    bulbsA: uri(tile([0, 2, 4].map(bulb).join(''))),
    bulbsB: uri(tile([1, 3].map(bulb).join(''))),
  };
}
