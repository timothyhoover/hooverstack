export type TypewriteOptions = {
  speed?: number;        // ms per character
  delay?: number;        // ms before typing starts
  reducedMotion?: boolean;
};

export function typewrite(el: HTMLElement, options: TypewriteOptions = {}): void {
  const { speed = 38, delay = 0 } = options;
  const reducedMotion =
    options.reducedMotion ?? matchMedia('(prefers-reduced-motion: reduce)').matches;

  const full = (el.textContent ?? '').trim();

  if (reducedMotion) {
    el.textContent = full;
    return;
  }

  el.textContent = '';

  const cursor = document.createElement('span');
  cursor.className = 'type-cursor';
  cursor.textContent = '|';
  el.appendChild(cursor);

  let i = 0;
  const typeNext = () => {
    el.insertBefore(document.createTextNode(full[i]), cursor);
    i++;
    if (i < full.length) {
      setTimeout(typeNext, speed);
    } else {
      setTimeout(() => cursor.remove(), 1200);
    }
  };
  setTimeout(typeNext, delay + speed);
}

export function initTypewriters(selector = '[data-typewriter]'): void {
  const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        typewrite(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.5 });
  for (const el of els) observer.observe(el);
}
