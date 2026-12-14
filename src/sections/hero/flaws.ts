import { randomBetween } from '../../motion/random.ts';

export type FlawYarn = 'hole' | 'loose';

interface Stitch {
  readonly x: number;
  readonly y: number;
  readonly yarn: FlawYarn;
}

interface FlawPattern {
  readonly width: number;
  readonly height: number;
  readonly stitches: readonly Stitch[];
}

export interface Flaw extends FlawPattern {
  readonly x: number;
  readonly y: number;
}

type ColumnPicker = (flawWidth: number) => number;

const EXIT_ROW = 43;
const FLAW_SPACING_ROWS = 38;

const LANES = 4;
const LANE_JITTER_COLUMNS = 2;
const MARGIN_COLUMNS = 6;

const YARN_BY_MARK: ReadonlyMap<string, FlawYarn> = new Map([
  ['o', 'hole'],
  ['-', 'loose'],
]);

const DRAWINGS = {
  tear: [
    '.........oooooooo.........',
    '....oooooooooooooooooo....',
    '..o--------ooo---------o..',
    '.oooooooooooooooooooooooo.',
    'o-----------------o------o',
    '.oooooooooooooooooooooooo.',
    '..o----oo--------------o..',
    '....oooooooooooooooooo....',
    '........oooooooooo........',
  ],
  hole: [
    '....-oooo-....',
    '..-oooooooo-..',
    '.oooooooooooo.',
    '-oooooooooooo-',
    'oooooooooooooo',
    '-oooooooooooo-',
    '.oooooooooooo.',
    '..-oooooooo-..',
    '....-oooo-....',
  ],
  snag: [
    '..........--........',
    '.........-..-.......',
    '.........-..-.......',
    '..........--........',
    'oooooooooo-ooooooooo',
    '--------------------',
    'ooooooooo-oooooooooo',
    '........-...........',
    '.......--...........',
  ],
} as const satisfies Record<string, readonly string[]>;

const PATTERNS = Object.values(DRAWINGS).map(toPattern);
const BELT_ROWS = PATTERNS.length * FLAW_SPACING_ROWS;

function toPattern(drawing: readonly string[]): FlawPattern {
  return {
    width: Math.max(...drawing.map((row) => row.length)),
    height: drawing.length,
    stitches: drawing.flatMap(toStitches),
  };
}

function toStitches(row: string, y: number): readonly Stitch[] {
  return [...row].flatMap((mark, x) => {
    const yarn = YARN_BY_MARK.get(mark);
    return yarn ? [{ x, y, yarn }] : [];
  });
}

export function columnPicker(fabricColumns: number): ColumnPicker {
  let lane = LANES - 1;

  return (flawWidth) => {
    lane = (lane + 1 + randomBetween(0, LANES - 2)) % LANES;
    const room = fabricColumns - 2 * MARGIN_COLUMNS - flawWidth;
    const laneStart = Math.round((lane * room) / (LANES - 1));
    const offset = laneStart + randomBetween(-LANE_JITTER_COLUMNS, LANE_JITTER_COLUMNS);
    return MARGIN_COLUMNS + Math.min(Math.max(offset, 0), room);
  };
}

export function layFlaws(firstRow: number, pickColumn: ColumnPicker): readonly Flaw[] {
  return PATTERNS.map((pattern, index) => ({
    ...pattern,
    x: pickColumn(pattern.width),
    y: firstRow - index * FLAW_SPACING_ROWS,
  }));
}

export function advanceFlaws(flaws: readonly Flaw[], pickColumn: ColumnPicker): readonly Flaw[] {
  return flaws.map((flaw) =>
    flaw.y < EXIT_ROW
      ? { ...flaw, y: flaw.y + 1 }
      : { ...flaw, x: pickColumn(flaw.width), y: flaw.y + 1 - BELT_ROWS },
  );
}
