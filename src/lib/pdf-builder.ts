import jsPDF from 'jspdf';
import {
  countLabel,
  formatQuizDate,
  getOutputStrings,
  labelColon,
  withColon,
} from './output-strings';
import { renderPdf } from './pdf-fonts';
import { drawQrPdf, qrTargetUrl, QR_SOURCES, type QrSource } from './qr';
import type { AssembledQuiz } from '@/types/quiz';

// Small "make your own quiz" QR block, bottom-left above the footer line.
// Kept black on white and >= 16 mm so a phone reads it from a table.
const QR_MM = 17;
function drawQrInvite(
  doc: jsPDF,
  font: string,
  locale: string,
  src: QrSource,
  cta: string,
  x: number,
  bottom: number
): void {
  const top = bottom - QR_MM;
  drawQrPdf(doc, qrTargetUrl(locale, src), x, top, QR_MM);
  doc.setTextColor(60, 60, 60);
  doc.setFont(font, 'bold');
  doc.setFontSize(9);
  doc.text(cta, x + QR_MM + 3, top + QR_MM / 2 - 1);
  doc.setFont('courier', 'normal');
  doc.setFontSize(8.5);
  doc.text('pubquizplanner.com', x + QR_MM + 3, top + QR_MM / 2 + 3.5);
  doc.setTextColor(0, 0, 0);
}

export function buildAnswerSheet(quiz: AssembledQuiz): Buffer {
  const locale = quiz.config.locale;
  const s = getOutputStrings(locale);
  const pdf = renderPdf(locale, { unit: 'mm', format: 'a4' }, (doc, FONT) => {
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const contentWidth = pageWidth - margin * 2;
    let y = margin;

    // Title
    doc.setFont(FONT, 'bold');
    doc.setFontSize(22);
    doc.text(quiz.config.title, pageWidth / 2, y, { align: 'center' });
    y += 10;

    if (quiz.config.date || quiz.config.venue) {
      doc.setFont(FONT, 'normal');
      doc.setFontSize(12);
      const info = [quiz.config.date && formatQuizDate(quiz.config.date, locale), quiz.config.venue]
        .filter(Boolean)
        .join(' · ');
      doc.text(info, pageWidth / 2, y, { align: 'center' });
      y += 10;
    }

    // Team name field
    y += 5;
    doc.setFont(FONT, 'bold');
    doc.setFontSize(14);
    const teamLabel = withColon(locale, s.teamName);
    doc.text(teamLabel, margin, y);
    doc.setLineWidth(0.5);
    // Write-in line starts after the label (longer in e.g. fr/pl than "Teamname:").
    const teamLineStart = margin + Math.max(30, doc.getTextWidth(teamLabel) + 3);
    doc.line(teamLineStart, y, margin + contentWidth, y);
    y += 15;

    // Rounds
    quiz.rounds.forEach((round, roundIndex) => {
      // Check if we need a new page
      const estimatedHeight = 15 + round.questions.length * 10 + 15;
      if (y + estimatedHeight > doc.internal.pageSize.getHeight() - margin) {
        doc.addPage();
        y = margin;
      }

      // Round header
      doc.setFont(FONT, 'bold');
      doc.setFontSize(14);
      doc.text(
        `${s.round} ${roundIndex + 1}${labelColon(locale)} ${round.config.categoryName}`,
        margin,
        y
      );
      y += 3;
      doc.setLineWidth(0.3);
      doc.line(margin, y, margin + contentWidth, y);
      y += 8;

      // Answer lines — numbers in mono for the brand's "scoreboard" feel
      // (courier is jsPDF-built-in, so this stays embedded-font-free).
      doc.setFontSize(11);
      round.questions.forEach((q, i) => {
        if (y > doc.internal.pageSize.getHeight() - margin - 10) {
          doc.addPage();
          y = margin;
        }
        doc.setFont('courier', 'bold');
        doc.text(`${i + 1}.`, margin, y);
        doc.setFont(FONT, 'normal');
        doc.setLineWidth(0.2);
        let lineEnd = margin + contentWidth - 30;
        // Mark estimation questions so teams know to write a number. Right-
        // aligned to the margin; the answer line stops short of it, since the
        // label is wider than the 30 mm gap in some locales.
        if (q.question_type === 'estimation') {
          doc.setFont(FONT, 'italic');
          doc.setFontSize(8);
          doc.setTextColor(130, 130, 130);
          const label = `(${s.estimationLabel})`;
          doc.text(label, margin + contentWidth, y, { align: 'right' });
          lineEnd = Math.min(lineEnd, margin + contentWidth - doc.getTextWidth(label) - 2);
          doc.setTextColor(0, 0, 0);
          doc.setFont(FONT, 'normal');
          doc.setFontSize(11);
        }
        doc.line(margin + 8, y, lineEnd, y);
        y += 9;
      });

      // Points box
      y += 2;
      doc.setFont(FONT, 'bold');
      doc.setFontSize(11);
      // Label right-aligned against the score box so longer labels grow leftwards.
      const boxX = margin + contentWidth - 23;
      doc.text(withColon(locale, s.points), boxX - 2, y, { align: 'right' });
      doc.rect(boxX, y - 5, 23, 8);
      y += 12;
    });

    // Total score (+ room below it for the QR invite)
    if (y + 25 + QR_MM + 8 > doc.internal.pageSize.getHeight() - margin) {
      doc.addPage();
      y = margin;
    }
    y += 5;
    doc.setLineWidth(0.5);
    doc.line(margin, y, margin + contentWidth, y);
    y += 10;
    doc.setFont(FONT, 'bold');
    doc.setFontSize(16);
    doc.text(withColon(locale, s.totalScore), margin, y);
    doc.rect(margin + contentWidth - 35, y - 7, 35, 12);

    drawQrInvite(
      doc, FONT, locale || 'de', QR_SOURCES.answerSheet, s.qrCta,
      margin, doc.internal.pageSize.getHeight() - 15
    );

    // Footer
    doc.setFont(FONT, 'normal');
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(
      s.madeWith,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
  });

  const arrayBuffer = pdf.output('arraybuffer');
  return Buffer.from(arrayBuffer);
}

export interface QuestionSheetItem {
  text_de: string;
  answer_de: string;
  fun_fact_de: string | null;
}

// Clean printable "questions with answers" sheet for a public category page
// (the "Quizfragen mit Lösungen zum Ausdrucken" download). Unlike the cheat
// sheet this has no rounds/points scaffolding — just a titled, numbered list
// of question · answer · fun fact.
export function buildQuestionSheet(opts: {
  title: string;
  subtitle: string;
  items: QuestionSheetItem[];
  locale: string;
}): Buffer {
  const { title, subtitle, items, locale } = opts;
  const s = getOutputStrings(locale);
  const pdf = renderPdf(locale, { unit: 'mm', format: 'a4' }, (doc, FONT) => {
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 15;
    const contentWidth = pageWidth - margin * 2;
    let y = margin;

    const ensureSpace = (needed: number) => {
      if (y + needed > pageHeight - margin) {
        doc.addPage();
        y = margin;
      }
    };

    // Header
    doc.setFont(FONT, 'bold');
    doc.setFontSize(18);
    doc.text(title, margin, y);
    y += 7;
    doc.setFont(FONT, 'normal');
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(subtitle, margin, y);
    doc.setTextColor(0, 0, 0);
    y += 9;

    items.forEach((q, i) => {
      // Wrap question + answer at 10.5pt, fun fact at 8.5pt (set size before split
      // so line widths are measured against the size they'll render at).
      doc.setFontSize(10.5);
      const questionLines = doc.splitTextToSize(`${i + 1}. ${q.text_de}`, contentWidth);
      const answerLines = doc.splitTextToSize(
        `${withColon(locale, s.answer)} ${q.answer_de}`,
        contentWidth - 3
      );
      doc.setFontSize(8.5);
      const funFactLines = q.fun_fact_de
        ? doc.splitTextToSize(`${withColon(locale, s.funFact)} ${q.fun_fact_de}`, contentWidth - 3)
        : [];

      const blockHeight =
        questionLines.length * 4.5 + answerLines.length * 4.5 + funFactLines.length * 3.8 + 5;
      ensureSpace(blockHeight);

      // Question
      doc.setFont(FONT, 'normal');
      doc.setFontSize(10.5);
      doc.text(questionLines, margin, y);
      y += questionLines.length * 4.5;

      // Answer (bold)
      doc.setFont(FONT, 'bold');
      doc.setFontSize(10.5);
      doc.text(answerLines, margin + 3, y);
      y += answerLines.length * 4.5;

      // Fun fact (italic, muted)
      if (funFactLines.length > 0) {
        doc.setFont(FONT, 'italic');
        doc.setFontSize(8.5);
        doc.setTextColor(90, 90, 90);
        doc.text(funFactLines, margin + 3, y);
        doc.setTextColor(0, 0, 0);
        y += funFactLines.length * 3.8;
      }

      y += 3;
    });

    // "Make your own quiz" QR after the last question
    ensureSpace(QR_MM + 6);
    drawQrInvite(doc, FONT, locale, QR_SOURCES.categoryPdf, s.qrCta, margin, y + 3 + QR_MM);

    // Footer on every page
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFont(FONT, 'normal');
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(`${s.madeWith} · ${s.questionsLicense}`, pageWidth / 2, pageHeight - 8, {
        align: 'center',
      });
      doc.text(`${s.page} ${i}/${pageCount}`, pageWidth - margin, pageHeight - 8, {
        align: 'right',
      });
      doc.setTextColor(0, 0, 0);
    }
  });

  const arrayBuffer = pdf.output('arraybuffer');
  return Buffer.from(arrayBuffer);
}

export function buildCheatSheet(
  quiz: AssembledQuiz,
  categoryNames: Record<number, string>
): Buffer {
  const locale = quiz.config.locale;
  const s = getOutputStrings(locale);
  const pdf = renderPdf(locale, { unit: 'mm', format: 'a4' }, (doc, FONT) => {
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 15;
    const contentWidth = pageWidth - margin * 2;
    let y = margin;

    const ensureSpace = (needed: number) => {
      if (y + needed > pageHeight - margin) {
        doc.addPage();
        y = margin;
      }
    };

    // Header
    doc.setFont(FONT, 'bold');
    doc.setFontSize(18);
    doc.text(quiz.config.title, margin, y);
    y += 7;
    doc.setFont(FONT, 'normal');
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    const info = [
      s.cheatSheetSubtitle,
      quiz.config.date && formatQuizDate(quiz.config.date, locale),
      quiz.config.venue,
    ]
      .filter(Boolean)
      .join(' · ');
    doc.text(info, margin, y);
    doc.setTextColor(0, 0, 0);
    y += 8;

    quiz.rounds.forEach((round, roundIndex) => {
      // Round header
      ensureSpace(20);
      y += 4;
      doc.setFillColor(235, 235, 235);
      doc.rect(margin, y - 5, contentWidth, 8, 'F');
      doc.setFont(FONT, 'bold');
      doc.setFontSize(12);
      doc.text(
        `${s.round} ${roundIndex + 1}${labelColon(locale)} ${round.config.categoryName} (${countLabel(locale, round.questions.length, 'question')})`,
        margin + 2,
        y
      );
      y += 8;

      round.questions.forEach((q, qIndex) => {
        const categoryName = categoryNames[q.category_id] || round.config.categoryName;
        const meta = categoryName;
        const isEstimation = q.question_type === 'estimation';

        doc.setFontSize(10.5);
        const questionLines = doc.splitTextToSize(
          `${qIndex + 1}. ${q.text_de}`,
          contentWidth
        );
        const answerLines = doc.splitTextToSize(
          `${withColon(locale, s.answer)} ${q.answer_de}`,
          contentWidth - 55
        );
        doc.setFontSize(8.5);
        const funFactLines = q.fun_fact_de
          ? doc.splitTextToSize(`${withColon(locale, s.funFact)} ${q.fun_fact_de}`, contentWidth - 5)
          : [];

        const blockHeight =
          questionLines.length * 4.5 +
          answerLines.length * 4.5 +
          (isEstimation ? 4.5 : 0) +
          funFactLines.length * 3.8 +
          5;
        ensureSpace(blockHeight);

        // Question
        doc.setFont(FONT, 'normal');
        doc.setFontSize(10.5);
        doc.text(questionLines, margin, y);
        y += questionLines.length * 4.5;

        // Answer (bold) with per-question meta right-aligned
        doc.setFont(FONT, 'bold');
        doc.text(answerLines, margin + 3, y);
        doc.setFont(FONT, 'normal');
        doc.setFontSize(8);
        doc.setTextColor(120, 120, 120);
        doc.text(meta, margin + contentWidth, y, { align: 'right' });
        doc.setTextColor(0, 0, 0);
        y += answerLines.length * 4.5;

        // Estimation scoring note for the host
        if (isEstimation) {
          doc.setFont(FONT, 'italic');
          doc.setFontSize(8.5);
          doc.setTextColor(150, 120, 40);
          doc.text(s.estimationHint, margin + 3, y);
          doc.setTextColor(0, 0, 0);
          y += 4.5;
        }

        // Fun fact
        if (funFactLines.length > 0) {
          doc.setFont(FONT, 'italic');
          doc.setFontSize(8.5);
          doc.setTextColor(90, 90, 90);
          doc.text(funFactLines, margin + 3, y);
          doc.setTextColor(0, 0, 0);
          y += funFactLines.length * 3.8;
        }

        y += 3;
      });
    });

    // Footer on every page
    const pageCount = doc.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFont(FONT, 'normal');
      doc.setFontSize(8);
      doc.setTextColor(150, 150, 150);
      doc.text(`${s.madeWith} · ${s.questionsLicense}`, pageWidth / 2, pageHeight - 8, {
        align: 'center',
      });
      doc.text(`${s.page} ${i}/${pageCount}`, pageWidth - margin, pageHeight - 8, {
        align: 'right',
      });
      doc.setTextColor(0, 0, 0);
    }
  });

  const arrayBuffer = pdf.output('arraybuffer');
  return Buffer.from(arrayBuffer);
}
