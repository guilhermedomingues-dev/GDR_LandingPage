import { gsap, $ } from './core.js';

/** Wordmark "GDR" gigante que se revela de baixo para cima no fim da página. */
export function footerReveal(footer) {
  const word = $('[data-wordmark]', footer);
  if (!word) return;
  gsap.fromTo(word, { yPercent: 100 }, {
    yPercent: 0, ease: 'none',
    scrollTrigger: { trigger: word.parentElement, start: 'top bottom', end: 'bottom bottom', scrub: true },
  });
}
