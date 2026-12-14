/**
 * Acordeão do FAQ sobre <details>/<summary> (acessível por padrão),
 * com altura animada via Web Animations API.
 */
const EASE = 'cubic-bezier(.22, 1, .36, 1)';

export function initAccordion(selector = 'details.acc') {
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll(selector).forEach((det) => {
    const summary = det.querySelector('summary');
    const body = det.querySelector('.acc__body');
    let anim = null;

    summary.addEventListener('click', (e) => {
      if (reduce()) return; // comportamento nativo, sem animação
      e.preventDefault();
      anim?.cancel();

      if (det.open) {
        const h = body.offsetHeight;
        det.classList.add('is-closing');
        anim = body.animate([{ height: `${h}px`, opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 420, easing: EASE });
        anim.onfinish = () => { det.open = false; det.classList.remove('is-closing'); anim = null; };
      } else {
        det.open = true;
        const h = body.offsetHeight;
        anim = body.animate([{ height: '0px', opacity: 0 }, { height: `${h}px`, opacity: 1 }], { duration: 520, easing: EASE });
        anim.onfinish = () => { anim = null; };
      }
    });
  });
}
