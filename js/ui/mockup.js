/**
 * O dashboard do mockup é desenhado em 1200×750 px (480 de largura no celular, ver css/mockup.css).
 * Aqui ele é escalado para caber na tela do notebook em qualquer largura.
 */
export function initMockupScale() {
  document.querySelectorAll('.device').forEach(addPhone);
  document.querySelectorAll('[data-scale-box]').forEach((box) => {
    const app = box.querySelector('.app');
    if (!app) return;
    const fit = () => app.style.setProperty('--scale', String(box.clientWidth / app.offsetWidth));
    new ResizeObserver(fit).observe(box);
    fit();
  });
}

/**
 * Celular ao lado do notebook: usa uma cópia das mesmas telas, com o layout .app--phone.
 * Assim os dados ficam num lugar só (o HTML do notebook) e as duas telas trocam juntas.
 */
function addPhone(device) {
  const app = device.querySelector('.app');
  if (!app) return;
  const copy = app.cloneNode(true);
  copy.classList.add('app--phone');
  copy.querySelectorAll('.app__side, .app__top').forEach((el) => el.remove());
  const phone = document.createElement('div');
  phone.className = 'phone';
  phone.setAttribute('aria-hidden', 'true');
  phone.dataset.phone = '';
  phone.innerHTML = '<div class="phone__screen" data-scale-box></div>';
  phone.firstElementChild.append(copy);
  device.append(phone);
}
