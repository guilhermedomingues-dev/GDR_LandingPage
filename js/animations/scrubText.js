import { gsap, $$ } from './core.js';

/** Quebra o texto em <span class="w"> por palavra, preservando <em> e outras tags. */
export function splitWords(el) {
  if (el.dataset.split) return el.querySelectorAll('.w');
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(' '); return; }
          const s = document.createElement('span');
          s.className = 'w';
          s.textContent = part;
          frag.append(s);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === Node.ELEMENT_NODE) {
        walk(n);
      }
    });
  };
  walk(el);
  el.dataset.split = '1';
  return el.querySelectorAll('.w');
}

/**
 * Parágrafo que "acende" com o scroll: cada palavra sai do cinza
 * para a sua cor final (texto normal ou destaque <em>), em scrub.
 */
export function scrubText(root = document, { dim = '#8A938B' } = {}) {
  $$('[data-scrub-text]', root).forEach((el) => {
    const words = splitWords(el);
    gsap.from(words, {
      color: dim,
      ease: 'none',
      stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 50%', scrub: 0.6 },
    });
  });
}
