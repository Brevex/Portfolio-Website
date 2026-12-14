type ScanState = 'running' | 'locked';

export function setScanState(element: HTMLElement, state: ScanState): void {
  element.dataset.scan = state;
}
