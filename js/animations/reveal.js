import { gsap, ENTER, $$ } from './core.js';

/**
 * Fade + subida suave ao entrar na tela, uma vez só.
 *   data-reveal         -> anima os filhos diretos, com stagger
 *   data-reveal="self"  -> anima o próprio elemento
 */
export function reveal(root = document) {
  $$('[data-reveal]', root).forEach((el) => {
    const targets = el.dataset.reveal === 'self' ? [el] : [...el.children];
    gsap.fromTo(targets,
      { y: ENTER.y, opacity: 0 },
      {
        y: 0, opacity: 1,
        duration: ENTER.duration, ease: ENTER.ease, stagger: ENTER.stagger,
        clearProps: 'transform', // devolve o transform ao CSS (hover dos cards)
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
  });
}
