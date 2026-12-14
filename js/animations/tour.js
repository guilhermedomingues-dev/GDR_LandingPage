import { gsap, ScrollTrigger, $, $$ } from './core.js';

/**
 * Seção "O sistema": o mockup fica fixo (position: sticky) enquanto os
 * blocos de texto passam. Cada bloco ativo troca a tela do mockup (crossfade via CSS).
 * Funciona também com movimento reduzido (só a troca, sem deslocamento).
 */
export function tourScreens(section) {
  if (!section) return;
  const steps = $$('.step[data-step]', section);
  const screens = $$('[data-screen]', section);
  const navItems = $$('[data-nav-screen]', section);

  const show = (step) => {
    const name = step === 'intro' ? 'rebanho' : step;
    screens.forEach((s) => s.classList.toggle('is-active', s.dataset.screen === name));
    navItems.forEach((n) => n.classList.toggle('is-active', n.dataset.navScreen === name));
    steps.forEach((s) => s.classList.toggle('is-active', s.dataset.step === step));
  };

  steps.forEach((step) => {
    ScrollTrigger.create({
      trigger: step,
      start: 'top 55%',
      end: 'bottom 55%',
      onToggle: (self) => self.isActive && show(step.dataset.step),
    });
  });
}

/**
 * Tipografia gigante atrás do produto, em camadas:
 * o notebook sobe mais rápido e as letras deslizam em velocidades diferentes.
 */
export function tourParallax(section, { desktop = true } = {}) {
  if (!section) return;
  const device = $('[data-tour-device]', section);
  const [row1, row2] = $$('[data-giant-row]', section);

  // Entrada: do momento em que a seção aparece até o fim do bloco de introdução
  gsap.timeline({
    scrollTrigger: { trigger: section, start: 'top bottom', end: () => `top+=${window.innerHeight * 0.6} top`, scrub: true },
  })
    .fromTo(device, { yPercent: desktop ? 45 : 30, scale: 0.86 }, { yPercent: 0, scale: 1, ease: 'none' }, 0)
    .fromTo(row1, { xPercent: desktop ? 14 : 8 }, { xPercent: 0, ease: 'none' }, 0)
    .fromTo(row2, { xPercent: desktop ? -12 : -6 }, { xPercent: 0, ease: 'none' }, 0);

  // Durante o tour as letras continuam derivando, devagar e em sentidos opostos
  gsap.timeline({ scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true } })
    .to(row1, { xPercent: desktop ? -16 : -10, ease: 'none' }, 0)
    .to(row2, { xPercent: desktop ? 12 : 8, ease: 'none' }, 0);
}
