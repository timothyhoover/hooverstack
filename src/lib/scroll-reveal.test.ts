import { describe, it, expect, beforeEach, vi } from 'vitest';
import { initScrollReveal } from './scroll-reveal';

type ObserverCallback = (entries: IntersectionObserverEntry[]) => void;

class MockIntersectionObserver {
  static lastInstance: MockIntersectionObserver | null = null;
  callback: ObserverCallback;
  observed: Element[] = [];
  unobserved: Element[] = [];

  constructor(cb: ObserverCallback) {
    this.callback = cb;
    MockIntersectionObserver.lastInstance = this;
  }
  observe(el: Element) { this.observed.push(el); }
  unobserve(el: Element) { this.unobserved.push(el); }
  disconnect() {}
}

describe('initScrollReveal', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
  });

  it('observes all elements matching the selector', () => {
    const a = document.createElement('div'); a.dataset.reveal = '';
    const b = document.createElement('div'); b.dataset.reveal = '';
    const c = document.createElement('div'); // no data-reveal
    document.body.append(a, b, c);

    initScrollReveal();
    const inst = MockIntersectionObserver.lastInstance!;
    expect(inst.observed).toHaveLength(2);
    expect(inst.observed).toContain(a);
    expect(inst.observed).toContain(b);
  });

  it('adds the "revealed" class and unobserves on intersection', () => {
    const el = document.createElement('div'); el.dataset.reveal = '';
    document.body.append(el);

    initScrollReveal();
    const inst = MockIntersectionObserver.lastInstance!;
    inst.callback([{ isIntersecting: true, target: el } as unknown as IntersectionObserverEntry]);

    expect(el.classList.contains('revealed')).toBe(true);
    expect(inst.unobserved).toContain(el);
  });

  it('does nothing for non-intersecting entries', () => {
    const el = document.createElement('div'); el.dataset.reveal = '';
    document.body.append(el);

    initScrollReveal();
    const inst = MockIntersectionObserver.lastInstance!;
    inst.callback([{ isIntersecting: false, target: el } as unknown as IntersectionObserverEntry]);

    expect(el.classList.contains('revealed')).toBe(false);
    expect(inst.unobserved).not.toContain(el);
  });
});
