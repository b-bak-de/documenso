import { PDFDocument, StandardFonts, setCharacterSpacing } from '@cantoo/pdf-lib';
import { describe, expect, it } from 'vitest';

import { extractPlaceholdersFromPDF } from './auto-place-fields';

const FONT_SIZE = 12;

const createPdf = async (texts: { text: string; x: number; y: number; characterSpacing?: number }[]) => {
  const pdf = await PDFDocument.create();
  const page = pdf.addPage([595, 842]);
  const font = await pdf.embedFont(StandardFonts.Helvetica);

  for (const { text, x, y, characterSpacing = 0 } of texts) {
    page.pushOperators(setCharacterSpacing(characterSpacing));
    page.drawText(text, { x, y, size: FONT_SIZE, font });
  }

  return Buffer.from(await pdf.save());
};

describe('extractPlaceholdersFromPDF', () => {
  it('finds a placeholder next to other text', async () => {
    const pdf = await createPdf([
      { text: 'Unterschrift', x: 60, y: 400 },
      { text: '{{signature, r1}}', x: 300, y: 400 },
      { text: '{{date, r2}}', x: 450, y: 400 },
    ]);

    const placeholders = await extractPlaceholdersFromPDF(pdf);

    expect(placeholders.map(({ placeholder, x }) => [placeholder, Math.round(x)])).toEqual([
      ['{{signature, r1}}', 300],
      ['{{date, r2}}', 450],
    ]);
  });

  // The characters overlap, like in text which is squeezed into a narrow table cell.
  it.each([-1, -2, -2.5])('finds a placeholder with a character spacing of %s', async (characterSpacing) => {
    const pdf = await createPdf([
      { text: 'Inhaltliche Themen', x: 60, y: 400 },
      { text: '{{signature,r1}}', x: 470, y: 400, characterSpacing },
    ]);

    const placeholders = await extractPlaceholdersFromPDF(pdf);

    expect(placeholders).toHaveLength(1);
    expect(placeholders[0].placeholder).toBe('{{signature,r1}}');
    expect(placeholders[0].fieldAndMeta.type).toBe('SIGNATURE');

    // Must not include the text to the left of it.
    expect(placeholders[0].x).toBeCloseTo(470, 0);
    expect(placeholders[0].width).toBeLessThan(100);
  });

  it('does not return a placeholder twice', async () => {
    const pdf = await createPdf([{ text: '{{signature, r1}} {{signature, r1}}', x: 60, y: 400 }]);

    expect(await extractPlaceholdersFromPDF(pdf)).toHaveLength(2);
  });
});
