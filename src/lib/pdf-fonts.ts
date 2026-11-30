import jsPDF, { type jsPDFOptions } from 'jspdf';
import { DEJAVU_SANS_NORMAL, DEJAVU_SANS_BOLD } from './pdf-fonts-data';

// Locales whose UI strings themselves need characters outside WinAnsi, so
// their PDFs always use the embedded Unicode font. Currently only Polish.
const UNICODE_LOCALES = new Set(['pl']);

// Non-Latin-1 characters that jsPDF maps into WinAnsi code points 0x80–0x9F
// for its built-in fonts (€ ‚ ƒ „ … † ‡ ˆ ‰ Š ‹ Œ Ž ' ' " " • – — ˜ ™ š › œ ž Ÿ).
const WINANSI_EXTRA = new Set([
  0x20ac, 0x201a, 0x0192, 0x201e, 0x2026, 0x2020, 0x2021, 0x02c6, 0x2030, 0x0160, 0x2039,
  0x0152, 0x017d, 0x2018, 0x2019, 0x201c, 0x201d, 0x2022, 0x2013, 0x2014, 0x02dc, 0x2122,
  0x0161, 0x203a, 0x0153, 0x017e, 0x0178,
]);

// True if jsPDF's built-in Helvetica can't encode the text. A single such
// character makes jsPDF emit the whole string as UTF-16, which a WinAnsi font
// renders as garbage ("Ł" turns "Runde 1: …" into "R u n d e …").
export function needsUnicodeFont(text: string | string[]): boolean {
  const s = Array.isArray(text) ? text.join('\n') : text;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c > 0xff && !WINANSI_EXTRA.has(c)) return true;
  }
  return false;
}

// Registers the embedded DejaVu Sans subset (see pdf-fonts-data.ts for its
// coverage) and returns the family name for doc.setFont().
function registerUnicodeFont(doc: jsPDF): string {
  doc.addFileToVFS('DejaVuSans.ttf', DEJAVU_SANS_NORMAL);
  doc.addFont('DejaVuSans.ttf', 'DejaVuSans', 'normal');
  // The subset has no oblique face; reuse the upright for 'italic' so setFont
  // calls don't fail (fun facts etc. are simply upright in this font).
  doc.addFont('DejaVuSans.ttf', 'DejaVuSans', 'italic');
  doc.addFileToVFS('DejaVuSans-Bold.ttf', DEJAVU_SANS_BOLD);
  doc.addFont('DejaVuSans-Bold.ttf', 'DejaVuSans', 'bold');
  return 'DejaVuSans';
}

/**
 * Builds a PDF with one font family for the whole document: the built-in
 * Helvetica when every string fits WinAnsi (de/nl/sv/fr/es/pt output stays
 * unchanged), otherwise the embedded Unicode font.
 *
 * `draw` receives the doc and the family name to use with doc.setFont(); it
 * must draw everything through doc.text() and have no side effects besides
 * drawing, because it may run twice: the first pass uses Helvetica and records
 * whether any drawn text needs Unicode, and only then is the document redrawn
 * with DejaVu. Fixed ASCII strings drawn in 'courier' are unaffected.
 */
export function renderPdf(
  locale: string | undefined,
  options: jsPDFOptions,
  draw: (doc: jsPDF, font: string) => void
): jsPDF {
  if (!locale || !UNICODE_LOCALES.has(locale)) {
    const doc = new jsPDF(options);
    const text = doc.text.bind(doc);
    let unicode = false;
    doc.text = ((t: string | string[], ...rest: unknown[]) => {
      if (!unicode && needsUnicodeFont(t)) unicode = true;
      return (text as (...a: unknown[]) => jsPDF)(t, ...rest);
    }) as jsPDF['text'];
    draw(doc, 'helvetica');
    doc.text = text;
    if (!unicode) return doc;
  }
  const doc = new jsPDF(options);
  draw(doc, registerUnicodeFont(doc));
  return doc;
}
