import { describe, it, expect, beforeEach, vi } from 'vitest';
import { initNavBlur } from './nav-blur';

describe('initNavBlur', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('does nothing if no nav or sentinel is present', () => {
    expect(() => initNavBlur()).not.toThrow();
  });

  it('adds blurred class when sentinel leaves the viewport', () => {
    const nav = document.createElement('nav');
    nav.id = 'site-nav';
    const sentinel = document.createElement('div');
    sentinel.id = 'hero';
    document.body.append(nav, sentinel);

    const observeMock = vi.fn();
    let capturedCallback:
      | ((entries: IntersectionObserverEntry[]) => void)
      | undefined;
    class FakeIO {
      constructor(cb: (entries: IntersectionObserverEntry[]) => void) {
        capturedCallback = cb;
      }
      observe = observeMock;
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal('IntersectionObserver', FakeIO);

    initNavBlur();
    expect(observeMock).toHaveBeenCalledWith(sentinel);

    capturedCallback?.([{ isIntersecting: false, target: sentinel } as unknown as IntersectionObserverEntry]);
    expect(nav.classList.contains('blurred')).toBe(true);

    capturedCallback?.([{ isIntersecting: true, target: sentinel } as unknown as IntersectionObserverEntry]);
    expect(nav.classList.contains('blurred')).toBe(false);
  });
});
