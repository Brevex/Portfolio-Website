const SOLID_AFTER_PX = 16;
const READING_LINE_FRACTION = 0.4;
const SCROLL_START_MS = 200;

function initScrolledState(header: HTMLElement): void {
  const update = (): void => {
    header.dataset.state = window.scrollY > SOLID_AFTER_PX ? 'scrolled' : 'top';
  };

  window.addEventListener('scroll', update, { passive: true });
  update();
}

function isOnScreen(element: Element): boolean {
  const { top, bottom } = element.getBoundingClientRect();
  return top < window.innerHeight && bottom > 0;
}

function elementAt(hash: string): HTMLElement | null {
  return document.getElementById(hash.slice(1));
}

function initCurrentSection(header: HTMLElement): void {
  const stops = [...header.querySelectorAll<HTMLAnchorElement>('.nav-link')].flatMap((link) => {
    const section = elementAt(link.hash);
    return section ? [{ link, section }] : [];
  });
  const anchors = header.querySelectorAll<HTMLAnchorElement>('[href^="#"]');
  const languages = header.querySelectorAll<HTMLAnchorElement>('[hreflang]');
  const supportsScrollEnd = 'onscrollend' in window;
  let destination: HTMLElement | null = null;

  const show = (current: HTMLElement | undefined): void => {
    stops.forEach(({ link, section }) => {
      const isCurrent = section === current;
      if (isCurrent) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
      section.toggleAttribute('data-current', isCurrent);
    });
    languages.forEach((link) => {
      link.hash = current?.id ?? '';
    });
  };

  const update = (): void => {
    if (destination) return;
    const { innerHeight, scrollY } = window;
    const remaining = document.documentElement.scrollHeight - innerHeight - scrollY;
    const line = Math.max(innerHeight * READING_LINE_FRACTION, innerHeight - remaining);
    show(stops.findLast(({ section }) => section.getBoundingClientRect().top <= line)?.section);
  };

  const goTo = (hash: string): void => {
    destination = elementAt(hash);
    if (!destination) return;
    show(destination);

    const start = window.scrollY;
    setTimeout(() => {
      if (window.scrollY === start) destination = null;
    }, SCROLL_START_MS);
  };

  const arrive = (): void => {
    const arrival = destination;
    destination = null;
    if (arrival && !isOnScreen(arrival)) update();
  };

  if (supportsScrollEnd) {
    goTo(window.location.hash);
    anchors.forEach((link) => link.addEventListener('click', () => goTo(link.hash)));
    window.addEventListener('scrollend', arrive);
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

export function initSiteHeader(): void {
  const header = document.querySelector<HTMLElement>('.site-header');
  if (!header) return;

  initScrolledState(header);
  initCurrentSection(header);
}
