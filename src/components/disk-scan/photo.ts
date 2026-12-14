import type { Cell } from '../../motion/grid.ts';

export type Ink = 'night' | 'dusk' | 'sun' | 'mountain' | 'snow' | 'ground';

type Layer = readonly [ink: Ink, covers: (pixel: Cell) => boolean];

interface Peak {
  readonly x: number;
  readonly y: number;
  readonly slope: number;
  readonly snowLine: number;
}

interface Mountain {
  readonly ridge: number;
  readonly snowLine: number;
}

export const PHOTO_COLUMNS = 16;
export const PHOTO_ROWS = 12;
export const BLOCK_PIXELS = 2;

const GROUND = { y: 19, swell: 1.5, stretch: 4 } as const;
const SUN = { x: 25, y: 5, radius: 2.5 } as const;
const DUSK_FROM_Y = 8;

const PEAKS = [
  { x: 10, y: 6, slope: 0.9, snowLine: 9 },
  { x: 21, y: 10, slope: 0.8, snowLine: 12 },
] as const satisfies readonly Peak[];

const LAYERS_FRONT_TO_BACK = [
  ['ground', ({ x, y }) => y >= groundAt(x)],
  ['snow', ({ x, y }) => y >= mountainAt(x).ridge && y <= mountainAt(x).snowLine],
  ['mountain', ({ x, y }) => y >= mountainAt(x).ridge],
  ['sun', ({ x, y }) => Math.hypot(x - SUN.x, y - SUN.y) <= SUN.radius],
  ['dusk', ({ x, y }) => y >= DUSK_FROM_Y && isEven(x + y)],
] as const satisfies readonly Layer[];

function isEven(value: number): boolean {
  return !(value % 2);
}

function groundAt(x: number): number {
  return GROUND.y - Math.round(GROUND.swell * Math.sin(x / GROUND.stretch));
}

function mountainAt(x: number): Mountain {
  return PEAKS.map((peak) => ({
    ridge: peak.y + Math.abs(x - peak.x) * peak.slope,
    snowLine: isEven(x) ? peak.snowLine : peak.snowLine + 1,
  })).reduce((highest, mountain) => (highest.ridge < mountain.ridge ? highest : mountain));
}

export function inkAt(pixel: Cell): Ink {
  return LAYERS_FRONT_TO_BACK.find(([, covers]) => covers(pixel))?.[0] ?? 'night';
}
