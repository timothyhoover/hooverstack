export type CursorTrailOptions = {
  touch: boolean;
  reducedMotion: boolean;
};

const DOT_COUNT = 8;
const COLORS: Array<[number, number, number]> = [
  [255, 61, 138],   // magenta
  [255, 61, 138],
  [240, 86, 170],
  [210, 120, 200],
  [170, 160, 230],
  [130, 200, 240],
  [100, 225, 250],
  [94, 242, 255],   // cyan
];

export function initCursorTrail(
  options?: Partial<CursorTrailOptions>,
): () => void {
  const opts: CursorTrailOptions = {
    touch: options?.touch ?? matchMedia('(hover: none)').matches,
    reducedMotion:
      options?.reducedMotion ??
      matchMedia('(prefers-reduced-motion: reduce)').matches,
  };

  if (opts.touch || opts.reducedMotion) {
    return () => {};
  }

  const dots: Array<{ el: HTMLDivElement; x: number; y: number }> = [];
  for (let i = 0; i < DOT_COUNT; i++) {
    const el = document.createElement('div');
    el.className = 'cursor-dot';
    const progress = i / (DOT_COUNT - 1);
    const size = 7 - progress * 4;
    const opacity = 0.9 - progress * 0.6;
    const [r, g, b] = COLORS[i];
    el.setAttribute(
      'style',
      [
        'position: fixed',
        'top: 0',
        'left: 0',
        'pointer-events: none',
        'z-index: 9999',
        'border-radius: 50%',
        'will-change: transform',
        'transform: translate(-50%, -50%)',
        `width: ${size}px`,
        `height: ${size}px`,
        `background: rgba(${r}, ${g}, ${b}, ${opacity.toFixed(2)})`,
      ].join('; '),
    );
    document.body.appendChild(el);
    dots.push({ el, x: window.innerWidth / 2, y: window.innerHeight / 2 });
  }

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  const onMouseMove = (e: MouseEvent) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  };
  document.addEventListener('mousemove', onMouseMove);

  let rafId = 0;
  const tick = () => {
    dots[0].x += (mouseX - dots[0].x) * 0.28;
    dots[0].y += (mouseY - dots[0].y) * 0.28;
    for (let i = 1; i < DOT_COUNT; i++) {
      const ease = Math.max(0.04, 0.22 - i * 0.02);
      dots[i].x += (dots[i - 1].x - dots[i].x) * ease;
      dots[i].y += (dots[i - 1].y - dots[i].y) * ease;
    }
    for (const d of dots) {
      const size = parseFloat(d.el.style.width);
      d.el.style.transform = `translate(${d.x - size / 2}px, ${d.y - size / 2}px)`;
    }
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(rafId);
    document.removeEventListener('mousemove', onMouseMove);
    for (const d of dots) d.el.remove();
  };
}
