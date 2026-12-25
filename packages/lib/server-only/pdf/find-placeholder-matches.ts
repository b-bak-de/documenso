import type { PDFPage } from '@libpdf/core';

type ExtractedChar = ReturnType<PDFPage['extractText']>['lines'][number]['spans'][number]['chars'][number];

const PLACEHOLDER_REGEX = /\{\{([^}]+)\}\}/g;

/**
 * Characters within this vertical distance, in points, are on the same line.
 */
const BASELINE_TOLERANCE = 2;

/**
 * Characters further apart than this fraction of the font size have a space between them.
 */
const SPACE_THRESHOLD = 0.3;

export type PlaceholderBoundingBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type PlaceholderMatch = {
  text: string;
  bbox: PlaceholderBoundingBox;
};

/**
 * Find every `{{...}}` placeholder on a page.
 *
 * LibPDF splits a line wherever glyphs overlap, which happens when text is squeezed into a
 * narrow space, for example a table cell. A placeholder in such text is then either not found,
 * or found across two lines with a bounding box which includes unrelated text. Reading the
 * characters by their position on the page finds those placeholders, with the correct box.
 */
export const findPlaceholderMatches = (page: PDFPage): PlaceholderMatch[] => {
  const libraryMatches = page.findText(PLACEHOLDER_REGEX);

  const matches: PlaceholderMatch[] = libraryMatches
    .filter((match) => !match.text.includes('\n'))
    .map(({ text, bbox }) => ({ text, bbox }));

  const addWhenNotOverlapping = (candidate: PlaceholderMatch) => {
    if (!matches.some((match) => isOverlapping(match.bbox, candidate.bbox))) {
      matches.push(candidate);
    }
  };

  findMatchesByPosition(page).forEach(addWhenNotOverlapping);

  // Placeholders which are wrapped over multiple lines. The library maps one additional
  // character for every line break, so those have to be dropped from the end.
  libraryMatches
    .filter((match) => match.text.includes('\n'))
    .forEach((match) => {
      const lineBreakCount = match.text.split('\n').length - 1;
      const charBoxes = match.charBoxes.slice(0, match.text.length - lineBreakCount);

      addWhenNotOverlapping({ text: match.text, bbox: mergeBoundingBoxes(charBoxes) });
    });

  // Top to bottom, then left to right.
  return matches.sort((a, b) => b.bbox.y + b.bbox.height - (a.bbox.y + a.bbox.height) || a.bbox.x - b.bbox.x);
};

const findMatchesByPosition = (page: PDFPage): PlaceholderMatch[] => {
  const chars = page
    .extractText()
    .lines.flatMap((line) => line.spans.flatMap((span) => span.chars))
    // Whitespace is derived from the distance between characters instead, since the library
    // adds spaces of its own based on the lines it has split.
    .filter((char) => char.char.trim() !== '');

  return groupCharsByBaseline(chars).flatMap((lineChars) => {
    const orderedChars = [...lineChars].sort((a, b) => a.bbox.x - b.bbox.x);

    let text = '';

    // The character each position in the text belongs to, null for spaces.
    const textChars: (ExtractedChar | null)[] = [];

    orderedChars.forEach((char, index) => {
      const previousChar = orderedChars[index - 1];

      if (previousChar) {
        const gap = char.bbox.x - (previousChar.bbox.x + previousChar.bbox.width);

        if (gap > ((previousChar.fontSize + char.fontSize) / 2) * SPACE_THRESHOLD) {
          text += ' ';
          textChars.push(null);
        }
      }

      text += char.char;
      textChars.push(...Array.from({ length: char.char.length }, () => char));
    });

    return Array.from(text.matchAll(PLACEHOLDER_REGEX)).map((match) => ({
      text: match[0],
      bbox: mergeBoundingBoxes(
        textChars.slice(match.index, match.index + match[0].length).flatMap((char) => (char ? [char.bbox] : [])),
      ),
    }));
  });
};

const groupCharsByBaseline = (chars: ExtractedChar[]): ExtractedChar[][] => {
  const groups: { baseline: number; chars: ExtractedChar[] }[] = [];

  for (const char of chars) {
    const group = groups.find(({ baseline }) => Math.abs(char.baseline - baseline) <= BASELINE_TOLERANCE);

    if (group) {
      group.chars.push(char);
    } else {
      groups.push({ baseline: char.baseline, chars: [char] });
    }
  }

  return groups.map((group) => group.chars);
};

const mergeBoundingBoxes = (boxes: PlaceholderBoundingBox[]): PlaceholderBoundingBox => {
  const x = Math.min(...boxes.map((box) => box.x));
  const y = Math.min(...boxes.map((box) => box.y));

  return {
    x,
    y,
    width: Math.max(...boxes.map((box) => box.x + box.width)) - x,
    height: Math.max(...boxes.map((box) => box.y + box.height)) - y,
  };
};

const isOverlapping = (a: PlaceholderBoundingBox, b: PlaceholderBoundingBox) => {
  return a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
};
