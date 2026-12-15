/**
 * O dashboard do mockup é desenhado em 1200×750 px (480 de largura no celular, ver css/mockup.css).
 * Aqui ele é escalado para caber na tela do notebook em qualquer largura.
 */
export function initMockupScale() {
  document.querySelectorAll('[data-scale-box]').forEach((box) => {
    const app = box.querySelector('.app');
    if (!app) return;
    const fit = () => app.style.setProperty('--scale', String(box.clientWidth / app.offsetWidth));
    new ResizeObserver(fit).observe(box);
    fit();
  });
}
