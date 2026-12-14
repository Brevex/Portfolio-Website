import { setScanState } from '../../components/reticle/scan-state.ts';
import { runAmbient } from '../../motion/ambient-loop.ts';
import { variableReader } from '../../motion/css-variables.ts';
import { gridCells } from '../../motion/grid.ts';
import { advanceFlaws, columnPicker, layFlaws, type Flaw, type FlawYarn } from './flaws.ts';

type FabricColors = Readonly<Record<'dark' | 'light' | FlawYarn, string>>;

const COLUMNS = 96;
const ROWS = 73;
const ROWS_PER_SECOND = 10;

const TWILL_REPEAT = 4;
const BAND_ROWS = 3;
const BAND_SPACING_ROWS = 7 * TWILL_REPEAT;

const ENTRY_ROW = -12;
const LOCK_FROM_ROW = 2;
const LOCK_TO_ROW = 18;
const STILL_ROW = 9;

function readColors(canvas: HTMLCanvasElement): FabricColors {
  const read = variableReader(canvas);
  return {
    dark: read('--fabric-dark'),
    light: read('--fabric-light'),
    loose: read('--fabric-loose'),
    hole: read('--fabric-hole'),
  };
}

function weaveTwill({ dark, light }: FabricColors): HTMLCanvasElement | null {
  const twill = document.createElement('canvas');
  const context = twill.getContext('2d');
  if (!context) return null;

  twill.width = COLUMNS;
  twill.height = ROWS + BAND_SPACING_ROWS;
  gridCells(twill.width, twill.height).forEach(({ x, y }) => {
    const isBand = y % BAND_SPACING_ROWS < BAND_ROWS;
    const isRaised = (x + y) % TWILL_REPEAT < TWILL_REPEAT / 2;
    context.fillStyle = isRaised && !isBand ? light : dark;
    context.fillRect(x, y, 1, 1);
  });
  return twill;
}

export function initFabricScan(): void {
  const monitor = document.querySelector<HTMLElement>('.hero__monitor');
  const canvas = monitor?.querySelector<HTMLCanvasElement>('.hero__fabric');
  const target = monitor?.querySelector<HTMLElement>('.hero__target');
  const screen = canvas?.getContext('2d');
  if (!monitor || !canvas || !target || !screen) return;

  const colors = readColors(canvas);
  const twill = weaveTwill(colors);
  if (!twill) return;

  canvas.width = COLUMNS;
  canvas.height = ROWS;
  const pickColumn = columnPicker(COLUMNS);
  let flaws = layFlaws(ENTRY_ROW, pickColumn);

  const aimAt = ({ x, y, width, height }: Flaw): void => {
    Object.entries({ x, y, width, height }).forEach(([name, value]) => {
      target.style.setProperty(`--flaw-${name}`, String(value));
    });
  };

  const draw = (tick: number): void => {
    screen.drawImage(twill, 0, (tick % BAND_SPACING_ROWS) - BAND_SPACING_ROWS);
    flaws.forEach((flaw) => {
      flaw.stitches.forEach(({ x, y, yarn }) => {
        screen.fillStyle = colors[yarn];
        screen.fillRect(flaw.x + x, flaw.y + y, 1, 1);
      });
    });

    const locked = flaws.find(({ y }) => y >= LOCK_FROM_ROW && y <= LOCK_TO_ROW);
    if (locked) aimAt(locked);
    setScanState(monitor, locked ? 'locked' : 'running');
  };

  runAmbient(monitor, {
    fps: ROWS_PER_SECOND,
    draw: (tick) => {
      flaws = advanceFlaws(flaws, pickColumn);
      draw(tick);
    },
    drawStill: () => {
      flaws = layFlaws(STILL_ROW, pickColumn);
      draw(0);
    },
  });
}
