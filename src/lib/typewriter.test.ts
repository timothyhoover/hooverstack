import { describe, it, expect, beforeEach, vi } from 'vitest';
import { typewrite } from './typewriter';

describe('typewrite', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    vi.useFakeTimers();
  });

  it('types out text one character at a time', () => {
    const el = document.createElement('p');
    el.textContent = 'Hi';
    document.body.appendChild(el);

    typewrite(el, { speed: 10, delay: 0, reducedMotion: false });
    expect(el.textContent).toBe('|');

    vi.advanceTimersByTime(10);
    expect(el.textContent).toBe('H|');

    vi.advanceTimersByTime(10);
    expect(el.textContent).toBe('Hi|');
  });

  it('removes cursor after 1200ms once typing completes', () => {
    const el = document.createElement('p');
    el.textContent = 'ok';
    document.body.appendChild(el);

    typewrite(el, { speed: 5, delay: 0, reducedMotion: false });
    vi.advanceTimersByTime(10);
    expect(el.textContent).toBe('ok|');

    vi.advanceTimersByTime(1200);
    expect(el.textContent).toBe('ok');
  });

  it('shows text immediately when reducedMotion is true', () => {
    const el = document.createElement('p');
    el.textContent = 'Full text';
    document.body.appendChild(el);

    typewrite(el, { reducedMotion: true });
    expect(el.textContent).toBe('Full text');
  });

  it('respects the initial delay before typing starts', () => {
    const el = document.createElement('p');
    el.textContent = 'X';
    document.body.appendChild(el);

    typewrite(el, { speed: 10, delay: 500, reducedMotion: false });
    expect(el.textContent).toBe('|');

    vi.advanceTimersByTime(499);
    expect(el.textContent).toBe('|');

    vi.advanceTimersByTime(1);
    expect(el.textContent).toBe('|');

    vi.advanceTimersByTime(10);
    expect(el.textContent).toBe('X|');
  });
});
