import { initCursorTrail } from './cursor-trail';
import { initTypewriters } from './typewriter';
import { initScrollReveal } from './scroll-reveal';
import { initNavBlur } from './nav-blur';
import { initTerminalTrigger } from './terminal-trigger';

function boot() {
  initNavBlur();
  initScrollReveal();
  initTypewriters();
  initCursorTrail();
  initTerminalTrigger();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
