export interface Cell {
  readonly x: number;
  readonly y: number;
}

export function gridCells(columns: number, rows: number): readonly Cell[] {
  return Array.from({ length: columns * rows }, (_, index) => ({
    x: index % columns,
    y: Math.floor(index / columns),
  }));
}
