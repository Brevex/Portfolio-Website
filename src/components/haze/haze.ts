import { runAmbient } from '../../motion/ambient-loop.ts';
import { variableReader } from '../../motion/css-variables.ts';
import { gridCells, type Cell } from '../../motion/grid.ts';

interface Wave {
  readonly x: number;
  readonly y: number;
  readonly speed: number;
}

const FRAMES_PER_SECOND = 8;

const WAVES = [
  { x: 0.021, y: 0, speed: 0.2 },
  { x: 0, y: 0.034, speed: -0.13 },
  { x: 0.017, y: 0.017, speed: 0.1 },
  { x: 0.013, y: -0.026, speed: -0.17 },
] as const satisfies readonly Wave[];

const WAVE_HEIGHT = 0.175;
const MEAN_TONE = 0.13;
const LIT_ABOVE = 0.3;

const TILE = 4;
const BAYER_ORDER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5] as const;
const BAYER_THRESHOLDS = BAYER_ORDER.map((order, index) => ({
  x: index % TILE,
  y: Math.floor(index / TILE),
  threshold: (order + 0.5) / BAYER_ORDER.length,
}));

function toneAt({ x, y }: Cell, time: number): number {
  const waves = WAVES.reduce((sum, wave) => sum + Math.sin(x * wave.x + y * wave.y + time * wave.speed), 0);
  return waves * WAVE_HEIGHT + MEAN_TONE;
}

export function initHaze(): void {
  const canvas = document.querySelector<HTMLCanvasElement>('.haze');
  const context = canvas?.getContext('2d');
  if (!canvas || !context) return;

  const read = variableReader(canvas);
  const colors = { dim: read('--haze-dim'), lit: read('--haze-lit') };
  const dotSize = parseFloat(read('--haze-dot'));

  let tiles: readonly Cell[] = [];
  let lastTick = 0;

  const draw = (tick: number): void => {
    const time = tick / FRAMES_PER_SECOND;
    lastTick = tick;
    context.clearRect(0, 0, canvas.width, canvas.height);

    tiles.forEach((tile) => {
      const tone = toneAt(tile, time);
      BAYER_THRESHOLDS.forEach(({ x, y, threshold }) => {
        if (tone < threshold) return;
        context.fillStyle = tone > threshold + LIT_ABOVE ? colors.lit : colors.dim;
        context.fillRect(tile.x + x, tile.y + y, 1, 1);
      });
    });
  };

  const fit = (): void => {
    canvas.width = Math.ceil(canvas.clientWidth / dotSize);
    canvas.height = Math.ceil(canvas.clientHeight / dotSize);
    tiles = gridCells(Math.ceil(canvas.width / TILE), Math.ceil(canvas.height / TILE)).map(({ x, y }) => ({
      x: x * TILE,
      y: y * TILE,
    }));
    draw(lastTick);
  };

  new ResizeObserver(fit).observe(canvas);
  runAmbient(canvas, { fps: FRAMES_PER_SECOND, draw });
}
