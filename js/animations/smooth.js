import { gsap, ScrollTrigger } from './core.js';

/**
 * Smooth scroll com Lenis, sincronizado com o ScrollTrigger.
 * Também faz os links âncora (#secao) rolarem suavemente.
 * Retorna uma função de limpeza.
 */
export function initSmooth() {
  if (!window.Lenis) return () => {};

  const lenis = new window.Lenis({ lerp: 0.1, wheelMultiplier: 1, touchMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  const navH = () => document.querySelector('[data-nav]')?.offsetHeight || 64;
  const onClick = (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains('skip')) return;
    const id = a.getAttribute('href');
    const el = id.length > 1 && document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    lenis.scrollTo(el, { offset: id === '#topo' ? 0 : -navH(), duration: 1.4 });
    history.replaceState(null, '', id);
  };
  document.addEventListener('click', onClick);

  window.__lenis = lenis;
  return () => {
    document.removeEventListener('click', onClick);
    gsap.ticker.remove(tick);
    lenis.destroy();
    window.__lenis = null;
  };
}

/** Rola até uma posição em px, com Lenis quando existir. */
export function scrollToY(y) {
  if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.2 });
  else window.scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
