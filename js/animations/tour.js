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
    const name = step === 'intro' ? screens[0].dataset.screen : step;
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
export function tourParallax(section, { desktop = true, stacked = false } = {}) {
  if (!section) return;
  const device = $('[data-tour-device]', section);
  const [row1, row2] = $$('[data-giant-row]', section);

  // Entrada: do momento em que a seção aparece até encaixar no topo (o notebook já chega inteiro na tela)
  gsap.timeline({
    scrollTrigger: { trigger: section, start: 'top bottom', end: 'top top', scrub: true },
  })
    .fromTo(device, { yPercent: desktop ? 45 : 30, scale: 0.86 }, { yPercent: 0, scale: 1, ease: 'none' }, 0)
    .fromTo(row1, { xPercent: desktop ? 14 : 8 }, { xPercent: 0, ease: 'none' }, 0)
    .fromTo(row2, { xPercent: desktop ? -12 : -6 }, { xPercent: 0, ease: 'none' }, 0);

  // Empilhado: cada texto some ao subir, antes de passar por cima do notebook
  if (stacked) {
    $$('.step', section).forEach((step) => {
      gsap.fromTo($('.step__box', step), { opacity: 1 }, {
        opacity: 0, ease: 'none',
        scrollTrigger: { trigger: step, start: 'bottom bottom', end: () => `+=${window.innerHeight * 0.16}`, scrub: true },
      });
    });
  }

  // Durante o tour as letras continuam derivando, devagar e em sentidos opostos
  gsap.timeline({ scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true } })
    .to(row1, { xPercent: desktop ? -16 : -10, ease: 'none' }, 0)
    .to(row2, { xPercent: desktop ? 12 : 8, ease: 'none' }, 0);
}
