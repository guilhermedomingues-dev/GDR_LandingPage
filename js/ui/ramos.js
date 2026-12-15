import { scrollToY } from '../animations/smooth.js';

/**
 * Seletor de ramo: mostra o bloco [data-ramo] escolhido (tour + galeria) e esconde os outros.
 * - clique/toque: troca e leva até o app escolhido
 * - setas do teclado: só troca, para a pessoa poder passar por todas as opções
 * onChange(bloco) é chamado depois da troca, para recalcular animações e galeria.
 */
export function initRamos(seletor, onChange = () => {}) {
  if (!seletor) return;
  const blocos = [...document.querySelectorAll('[data-ramo]')];
  let atual = blocos.find((b) => !b.hidden);
  let setas = false;

  const mostrar = (nome) => {
    const novo = blocos.find((b) => b.dataset.ramo === nome);
    if (!novo || novo === atual) return;
    blocos.forEach((b) => { b.hidden = b !== novo; });
    atual = novo;
    onChange(novo);
  };

  seletor.addEventListener('keydown', (e) => { setas = e.key.startsWith('Arrow'); });
  seletor.addEventListener('keyup', () => { setas = false; });
  seletor.addEventListener('click', (e) => {
    if (!e.target.matches('input[type="radio"]')) return;
    mostrar(e.target.value);
    if (!setas) scrollToY(atual.getBoundingClientRect().top + window.scrollY + 1);
  });

  // O navegador pode lembrar a escolha ao recarregar a página
  const marcado = seletor.querySelector('input:checked');
  if (marcado) mostrar(marcado.value);
}
