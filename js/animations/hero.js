import { gsap, $, $$ } from './core.js';

/**
 * Hero: entrada ao carregar + scrub no scroll.
 * - imagem: zoom out 1.15 -> 1
 * - título: sobe e some
 * - card de vidro: parallax mais lento
 */
export function hero(root, { desktop = true } = {}) {
  if (!root) return;
  const media = $('[data-hero-media]', root);
  const img = $('img', media);
  const copy = $('[data-hero-copy]', root);
  const card = $('[data-hero-card]', root);
  const ins = $$('[data-hero-in]', root);

  // Entrada (a imagem surge do preto)
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .fromTo(img, { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 2.2, ease: 'power2.out' }, 0)
    .fromTo(ins, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, stagger: 0.1 }, 0.35)
    .fromTo(card, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2 }, 0.75);

  // Scroll (scrub)
  const st = { trigger: root, start: 'top top', end: 'bottom top', scrub: true };
  gsap.fromTo(media, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: st });
  gsap.to(copy, { yPercent: desktop ? -28 : -14, opacity: 0, ease: 'none', scrollTrigger: { ...st, end: 'bottom 35%' } });
  gsap.to(card, { yPercent: desktop ? 70 : 30, ease: 'none', scrollTrigger: st });
}
