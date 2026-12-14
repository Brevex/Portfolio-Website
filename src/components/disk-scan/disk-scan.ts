import { runAmbient } from '../../motion/ambient-loop.ts';
import { variableReader } from '../../motion/css-variables.ts';
import { gridCells } from '../../motion/grid.ts';
import { setScanState } from '../reticle/scan-state.ts';
import { scatterPhoto, type Block, type DiskColumn } from './disk-blocks.ts';
import { BLOCK_PIXELS, inkAt, PHOTO_COLUMNS, PHOTO_ROWS, type Ink } from './photo.ts';

type Phase = 'unread' | 'head' | 'read';

type Tones = Readonly<Record<Phase, Readonly<Record<Block['kind'], string>>>>;

type Inks = Readonly<Record<Ink, string>>;

interface Square {
  readonly x: number;
  readonly y: number;
  readonly side: number;
}

const DISK_ROWS = 16;
const GAP_FRACTION = 1 / 6;
const COLUMNS_PER_SECOND = 12;
const HOLD_FRAMES = 48;

const BLOCK_CELLS = gridCells(BLOCK_PIXELS, BLOCK_PIXELS);

function readTones(figure: HTMLElement): Tones {
  const read = variableReader(figure);
  const free = read('--disk-free');
  const freeRead = read('--disk-free-read');
  const head = read('--disk-head');
  return {
    unread: { used: read('--disk-used'), free, photo: free },
    head: { used: head, free: head, photo: head },
    read: { used: read('--disk-used-read'), free: freeRead, photo: freeRead },
  };
}

function readInks(figure: HTMLElement): Inks {
  const read = variableReader(figure);
  return {
    night: read('--photo-night'),
    dusk: read('--photo-dusk'),
    sun: read('--photo-sun'),
    mountain: read('--photo-mountain'),
    snow: read('--photo-snow'),
    ground: read('--photo-ground'),
  };
}

export function initDiskScan(): void {
  const figure = document.querySelector<HTMLElement>('.disk-scan');
  const diskCanvas = figure?.querySelector<HTMLCanvasElement>('.disk-scan__disk');
  const photoCanvas = figure?.querySelector<HTMLCanvasElement>('.disk-scan__photo');
  const disk = diskCanvas?.getContext('2d');
  const photo = photoCanvas?.getContext('2d');
  if (!figure || !diskCanvas || !photoCanvas || !disk || !photo) return;

  const tones = readTones(figure);
  const inks = readInks(figure);
  photoCanvas.width = PHOTO_COLUMNS * BLOCK_PIXELS;
  photoCanvas.height = PHOTO_ROWS * BLOCK_PIXELS;
  figure.hidden = false;

  let blockSize = 0;
  let diskColumns: readonly DiskColumn[] = [];
  let head = 0;

  const recover = (index: number, { x, y, side }: Square): void => {
    const left = (index % PHOTO_COLUMNS) * BLOCK_PIXELS;
    const top = Math.floor(index / PHOTO_COLUMNS) * BLOCK_PIXELS;
    const dot = side / BLOCK_PIXELS;

    BLOCK_CELLS.forEach((cell) => {
      const pixel = { x: left + cell.x, y: top + cell.y };
      const ink = inks[inkAt(pixel)];
      photo.fillStyle = ink;
      photo.fillRect(pixel.x, pixel.y, 1, 1);
      disk.fillStyle = ink;
      disk.fillRect(x + cell.x * dot, y + cell.y * dot, dot, dot);
    });
  };

  const drawColumn = (column: number, phase: Phase): void => {
    const side = blockSize - Math.max(1, Math.round(blockSize * GAP_FRACTION));

    diskColumns[column]?.forEach((block, row) => {
      const square = { x: column * blockSize, y: row * blockSize, side };
      disk.fillStyle = tones[phase][block.kind];
      disk.fillRect(square.x, square.y, side, side);
      if (phase === 'read' && block.kind === 'photo') recover(block.index, square);
    });
  };

  const drawDisk = (phase: Phase): void => {
    diskColumns.forEach((_, column) => drawColumn(column, phase));
  };

  const restart = (columns: number): void => {
    head = 0;
    diskColumns = scatterPhoto(PHOTO_COLUMNS * PHOTO_ROWS, { columns, rows: DISK_ROWS });
    setScanState(figure, 'running');
    disk.clearRect(0, 0, diskCanvas.width, diskCanvas.height);
    photo.clearRect(0, 0, photoCanvas.width, photoCanvas.height);
    drawDisk('unread');
    drawColumn(head, 'head');
  };

  const advance = (): void => {
    const column = head;
    head += 1;
    drawColumn(column, 'read');
    drawColumn(head, 'head');
    if (column === diskColumns.length) setScanState(figure, 'locked');
    if (column > diskColumns.length + HOLD_FRAMES) restart(diskColumns.length);
  };

  const drawStill = (): void => {
    head = diskColumns.length + 1;
    drawDisk('read');
    setScanState(figure, 'locked');
  };

  const fit = (): void => {
    const { clientWidth, clientHeight } = diskCanvas;
    blockSize = Math.max(1, Math.round((clientHeight * devicePixelRatio) / DISK_ROWS));
    const columns = Math.floor((clientWidth * devicePixelRatio) / blockSize);
    diskCanvas.width = columns * blockSize;
    diskCanvas.height = DISK_ROWS * blockSize;
    restart(columns);
  };

  fit();
  const refresh = runAmbient(figure, { fps: COLUMNS_PER_SECOND, draw: advance, drawStill });

  let fittedWidth = diskCanvas.clientWidth;
  new ResizeObserver(() => {
    if (diskCanvas.clientWidth === fittedWidth) return;
    fittedWidth = diskCanvas.clientWidth;
    fit();
    refresh();
  }).observe(diskCanvas);
}
