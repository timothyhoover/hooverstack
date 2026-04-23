import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { initCursorTrail } from './cursor-trail';

describe('initCursorTrail', () => {
  let cleanup: (() => void) | undefined;

  beforeEach(() => {
    document.body.innerHTML = '';
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup?.();
    vi.useRealTimers();
  });

  it('appends 8 dot elements to the body', () => {
    cleanup = initCursorTrail({ touch: false, reducedMotion: false });
    const dots = document.querySelectorAll('.cursor-dot');
    expect(dots).toHaveLength(8);
  });

  it('no-ops on touch devices', () => {
    cleanup = initCursorTrail({ touch: true, reducedMotion: false });
    expect(document.querySelectorAll('.cursor-dot')).toHaveLength(0);
  });

  it('no-ops when reduced-motion is preferred', () => {
    cleanup = initCursorTrail({ touch: false, reducedMotion: true });
    expect(document.querySelectorAll('.cursor-dot')).toHaveLength(0);
  });

  it('cleanup removes all dots', () => {
    cleanup = initCursorTrail({ touch: false, reducedMotion: false });
    expect(document.querySelectorAll('.cursor-dot')).toHaveLength(8);
    cleanup();
    expect(document.querySelectorAll('.cursor-dot')).toHaveLength(0);
  });
});
