interface Ambient {
  readonly fps: number;
  readonly draw: (tick: number) => void;
  readonly drawStill?: () => void;
}

const MS_PER_SECOND = 1000;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

export function runAmbient(element: Element, { fps, draw, drawStill }: Ambient): () => void {
  let isVisible = false;
  let timer: number | undefined;
  let tick = 0;

  const refresh = (): void => {
    clearInterval(timer);
    if (reducedMotion.matches) {
      drawStill?.();
      return;
    }
    if (isVisible) timer = window.setInterval(() => draw(tick++), MS_PER_SECOND / fps);
  };

  const observer = new IntersectionObserver((entries) => {
    isVisible = entries.at(-1)?.isIntersecting ?? false;
    refresh();
  });

  observer.observe(element);
  reducedMotion.addEventListener('change', refresh);
  return refresh;
}
