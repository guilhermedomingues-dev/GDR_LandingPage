/**
 * GDR · Landing page
 * Liga as interações (sempre) e as animações (só com movimento liberado).
 * Tudo que é animado é criado dentro de gsap.matchMedia(): ao mudar de
 * breakpoint ou de preferência de movimento, os ScrollTriggers são desfeitos
 * e recriados sem vazar.
 */
import { gsap, ScrollTrigger, MQ, $, $$ } from './animations/core.js';
import { initSmooth } from './animations/smooth.js';
import { reveal } from './animations/reveal.js';
import { scrubText } from './animations/scrubText.js';
import { countUp, lightUp } from './animations/countUp.js';
import { mediaFromBlack } from './animations/media.js';
import { hero } from './animations/hero.js';
import { tourScreens, tourParallax } from './animations/tour.js';
import { initSegments } from './animations/segments.js';
import { footerReveal } from './animations/footer.js';
import { initNav } from './ui/nav.js';
import { initAccordion } from './ui/accordion.js';
import { initGallery } from './ui/gallery.js';
import { initRamos } from './ui/ramos.js';
import { initMockupScale } from './ui/mockup.js';

const html = document.documentElement;

// Interações que não dependem de animação
initNav();
initAccordion();
initMockupScale();
const galerias = new Map($$('[data-gallery]').map((el) => [el, initGallery(el)]));
initRamos($('[data-ramo-seletor]'), (bloco) => {
  galerias.get($('[data-gallery]', bloco))?.reset();
  window.__lenis?.resize();
  ScrollTrigger?.refresh();
});

if (!gsap || !ScrollTrigger) {
  // Sem GSAP: mostra tudo estático
  html.classList.remove('anim');
} else {
  gsap.registerPlugin(ScrollTrigger);
  const segments = initSegments($('[data-segments]'));

  // A troca de telas do mockup vale em qualquer modo
  $$('[data-tour]').forEach(tourScreens);

  gsap.matchMedia().add(MQ, (ctx) => {
    const { desktop, pinnable, stacked, reduce } = ctx.conditions;

    if (reduce) {
      html.classList.remove('anim');
      return;
    }
    html.classList.add('anim');

    const stopSmooth = initSmooth();

    // Ordem de cima para baixo: pins antes dos gatilhos que ficam abaixo deles
    hero($('[data-hero]'), { desktop });
    scrubText();
    $$('[data-tour]').forEach((el) => tourParallax(el, { desktop, stacked }));
    const unpin = pinnable ? segments.pin() : null;
    reveal();
    mediaFromBlack();
    lightUp();
    const resetCounts = countUp();
    footerReveal($('[data-footer]'));

    return () => {
      stopSmooth();
      unpin?.();
      resetCounts?.();
    };
  });

  // Recalcula posições quando fontes e imagens terminam de carregar
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

window.__gdrPronto = true;
