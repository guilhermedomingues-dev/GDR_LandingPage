import { gsap, $$ } from './core.js';

/**
 * Mídia que surge do preto: a imagem aparece com fade sobre fundo escuro
 * e um leve scale-down (1.08 -> 1).
 *   data-media        -> uma vez, ao entrar na tela
 *   data-media-scrub  -> além disso, o zoom acompanha o scroll
 */
export function mediaFromBlack(root = document) {
  $$('[data-media]', root).forEach((el) => {
    const img = el.querySelector('img');
    if (!img) return;
    gsap.fromTo(img, { opacity: 0 }, {
      opacity: 1, duration: 1.6, ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 80%', once: true },
    });
    if (el.hasAttribute('data-media-scrub')) {
      gsap.fromTo(img, { scale: 1.12 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom bottom', scrub: true },
      });
    } else {
      gsap.fromTo(img, { scale: 1.08 }, {
        scale: 1, duration: 1.8, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      });
    }
  });
}
