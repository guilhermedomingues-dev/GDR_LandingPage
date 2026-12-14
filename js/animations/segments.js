import { gsap, ScrollTrigger, $, $$ } from './core.js';
import { scrollToY } from './smooth.js';

/**
 * Segmentos: contador "01 / 04" + setas, em dois modos.
 * - padrão (mobile/movimento reduzido): carrossel nativo com swipe (scroll-snap)
 * - pinado (desktop): a seção fica fixa e o scroll vertical move os cards na horizontal
 */
export function initSegments(section) {
  if (!section) return { pin: () => () => {} };
  const viewport = $('[data-seg-viewport]', section);
  const track = $('[data-seg-track]', section);
  const cards = [...track.children];
  const counter = $('[data-seg-counter] b', section);
  const prev = $('[data-seg-prev]', section);
  const next = $('[data-seg-next]', section);
  const n = cards.length;
  let current = 0;
  let pinST = null;

  const setCurrent = (i) => {
    current = Math.max(0, Math.min(n - 1, i));
    counter.textContent = String(current + 1).padStart(2, '0');
    prev.disabled = current === 0;
    next.disabled = current === n - 1;
  };

  const goTo = (i) => {
    i = Math.max(0, Math.min(n - 1, i));
    if (pinST) {
      scrollToY(pinST.start + (pinST.end - pinST.start) * (i / (n - 1)) + 1);
    } else {
      const edge = cards[0].offsetLeft;
      viewport.scrollTo({ left: cards[i].offsetLeft - edge, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
    setCurrent(i);
  };

  prev.addEventListener('click', () => goTo(current - 1));
  next.addEventListener('click', () => goTo(current + 1));

  let t;
  viewport.addEventListener('scroll', () => {
    if (pinST) return;
    clearTimeout(t);
    t = setTimeout(() => {
      const edge = cards[0].offsetLeft;
      let best = 0, bestD = Infinity;
      cards.forEach((c, j) => { const d = Math.abs(c.offsetLeft - edge - viewport.scrollLeft); if (d < bestD) { bestD = d; best = j; } });
      setCurrent(best);
    }, 80);
  }, { passive: true });

  setCurrent(0);

  /** Liga o modo pinado. Retorna a função que desliga. */
  const pin = () => {
    section.classList.add('is-pinned');
    viewport.scrollLeft = 0;
    const pinEl = $('.segmentos__pin', section);
    const dist = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
    const tween = gsap.to(track, {
      x: () => -dist(),
      ease: 'none',
      scrollTrigger: {
        id: 'segmentos',
        trigger: pinEl,
        start: 'top top',
        end: () => `+=${dist() * 1.6}`,
        pin: true,
        scrub: 0.8,
        invalidateOnRefresh: true,
        onUpdate: (self) => setCurrent(Math.round(self.progress * (n - 1))),
      },
    });
    pinST = tween.scrollTrigger;
    return () => {
      pinST = null;
      section.classList.remove('is-pinned');
      setCurrent(0);
    };
  };

  return { pin };
}
