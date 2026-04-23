export function initNavBlur(
  navSelector = '#site-nav',
  sentinelSelector = '#hero',
): void {
  const nav = document.querySelector<HTMLElement>(navSelector);
  const sentinel = document.querySelector<HTMLElement>(sentinelSelector);
  if (!nav || !sentinel) return;

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        nav.classList.remove('blurred');
      } else {
        nav.classList.add('blurred');
      }
    }
  }, { threshold: 0 });

  observer.observe(sentinel);
}
