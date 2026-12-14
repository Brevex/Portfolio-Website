import { randomBetween } from '../../motion/random.ts';

type BackgroundKind = keyof typeof BACKGROUND_RUNS;

export type Block = { readonly kind: BackgroundKind } | { readonly kind: 'photo'; readonly index: number };

export type DiskColumn = readonly Block[];

interface DiskSize {
  readonly columns: number;
  readonly rows: number;
}

const BACKGROUND_RUNS = {
  free: { min: 1, max: 7, next: 'used' },
  used: { min: 3, max: 18, next: 'free' },
} as const;

const FRAGMENT_SIZE = { min: 5, max: 14 } as const;

function fillBackground(length: number, kind: BackgroundKind = 'free'): readonly Block[] {
  if (length <= 0) return [];
  const { min, max, next } = BACKGROUND_RUNS[kind];
  const run = Math.min(randomBetween(min, max), length);
  return [...Array.from({ length: run }, () => ({ kind })), ...fillBackground(length - run, next)];
}

function splitIntoFragments(photo: readonly Block[]): readonly (readonly Block[])[] {
  if (!photo.length) return [];
  const size = randomBetween(FRAGMENT_SIZE.min, FRAGMENT_SIZE.max);
  return [photo.slice(0, size), ...splitIntoFragments(photo.slice(size))];
}

export function scatterPhoto(photoBlocks: number, { columns, rows }: DiskSize): readonly DiskColumn[] {
  const photo = Array.from({ length: photoBlocks }, (_, index): Block => ({ kind: 'photo', index }));
  const blocks = splitIntoFragments(photo).reduce(
    (disk, fragment) => disk.toSpliced(randomBetween(0, disk.length), 0, ...fragment),
    fillBackground(columns * rows - photoBlocks),
  );

  return Array.from({ length: columns }, (_, column) => blocks.filter((_, index) => index % columns === column));
}
