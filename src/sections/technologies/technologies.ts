import { runAmbient } from '../../motion/ambient-loop.ts';

const TURNS_PER_SECOND = 1;
const BOOT_DELAY_TURNS = 3;

export function initTechnologies(): void {
  const list = document.querySelector<HTMLElement>('.technologies');
  if (!list) return;
  const items = [...list.children];

  runAmbient(list, {
    fps: TURNS_PER_SECOND,
    draw: (tick) => {
      const turn = tick - BOOT_DELAY_TURNS;
      items.forEach((item, index) => {
        item.toggleAttribute('data-active', turn >= 0 && turn % items.length === index);
      });
    },
  });
}
