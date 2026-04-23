import { initCursorTrail } from './cursor-trail';
import { initTypewriters } from './typewriter';
import { initScrollReveal } from './scroll-reveal';
import { initNavBlur } from './nav-blur';

function boot() {
  initNavBlur();
  initScrollReveal();
  initTypewriters();
  initCursorTrail();
  // initTerminalTrigger added in Task 25
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
