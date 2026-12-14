export function initSiteFooter(): void {
  const years = document.querySelector<HTMLElement>('.site-footer__years');
  if (!years) return;

  const since = Number(years.textContent);
  const current = new Date().getFullYear();
  if (current > since) years.textContent = `${since}–${current}`;
}
