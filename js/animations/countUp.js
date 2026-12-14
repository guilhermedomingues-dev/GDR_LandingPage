import { gsap, $$ } from './core.js';

const fmt = (n) => Math.round(n).toLocaleString('pt-BR');

/**
 * Números que contam (data-from -> data-count) ao entrar na tela.
 * Ex.: <span data-count="48000">48.000</span>  |  <span data-count="0" data-from="4">0</span>
 * O HTML já traz o valor final: sem JS ou com movimento reduzido, ele aparece direto.
 */
export function countUp(root = document) {
  const els = $$('[data-count]', root);
  els.forEach((el) => {
    const to = parseFloat(el.dataset.count);
    const from = parseFloat(el.dataset.from || '0');
    if (Number.isNaN(to)) return;
    const obj = { v: from };
    el.textContent = fmt(from);
    gsap.to(obj, {
      v: to, duration: 1.8, ease: 'power2.out',
      onUpdate: () => { el.textContent = fmt(obj.v); },
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    });
  });
  // limpeza: garante o valor final se o contexto for revertido
  return () => els.forEach((el) => { el.textContent = fmt(parseFloat(el.dataset.count)); });
}

/** Estatísticas que "acendem": opacidade baixa -> cheia, com brilho por trás. */
export function lightUp(root = document) {
  $$('[data-stat]', root).forEach((el, i) => {
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true }, delay: i * 0.08 })
      .fromTo(el, { opacity: 0.15, y: 24 }, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }, 0)
      .fromTo(el, { '--glow': 0 }, { '--glow': 1, duration: 1.6, ease: 'power2.out' }, 0.2);
  });
}
