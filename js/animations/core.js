/**
 * Núcleo das animações: GSAP, ScrollTrigger, media queries e curvas padrão.
 * GSAP/ScrollTrigger/Lenis vêm de /vendor (scripts com defer, carregados antes dos módulos).
 */
export const gsap = window.gsap;
export const ScrollTrigger = window.ScrollTrigger;

export const MQ = {
  desktop: '(min-width: 900px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 899.98px) and (prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
};

/** Curva e duração padrão das entradas ("fade + subida suave"). */
export const ENTER = { y: 40, duration: 0.9, ease: 'power3.out', stagger: 0.08 };

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
