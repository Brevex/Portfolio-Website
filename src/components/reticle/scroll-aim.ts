const AIM_FROM_TOP_PERCENT = 45;
const AIM_LINE_MARGIN = `-${AIM_FROM_TOP_PERCENT}% 0px -${100 - AIM_FROM_TOP_PERCENT}% 0px`;

function enableActiveStateInSafari(): void {
  document.addEventListener('touchstart', () => {}, { passive: true });
}

export function initScrollAim(): void {
  if (!window.matchMedia('(hover: none)').matches) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => target.toggleAttribute('data-aimed', isIntersecting));
    },
    { rootMargin: AIM_LINE_MARGIN },
  );
  document.querySelectorAll('.timeline-item').forEach((item) => observer.observe(item));

  enableActiveStateInSafari();
}
