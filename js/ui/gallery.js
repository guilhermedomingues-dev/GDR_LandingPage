/**
 * Galeria de destaques: avança sozinha, indicador em pílula que "enche"
 * durante o slide atual e botão de play/pause.
 * Usa scroll-snap nativo, então o swipe no celular funciona sem código extra.
 * O tempo de cada slide é a variável CSS --slide (padrão 6s).
 */
export function initGallery(root) {
  if (!root) return;
  const track = root.querySelector('[data-gallery-track]');
  const items = [...track.children];
  const dots = [...root.querySelectorAll('[data-gallery-dots] button')];
  const playBtn = root.querySelector('[data-gallery-play]');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  let idx = -1;
  let playing = !reduce;
  let inView = false;
  let programmatic = false;
  let progTimer;

  const syncPaused = () => root.classList.toggle('is-paused', !(playing && inView));

  const setActive = (i) => {
    if (i === idx) return;
    idx = i;
    items.forEach((it, j) => it.classList.toggle('is-active', j === i));
    dots.forEach((d) => { d.classList.remove('is-active'); d.removeAttribute('aria-current'); });
    void root.offsetWidth; // reinicia a animação da pílula
    dots[i].classList.add('is-active');
    dots[i].setAttribute('aria-current', 'true');
  };

  const goTo = (i) => {
    const it = items[i];
    programmatic = true;
    clearTimeout(progTimer);
    progTimer = setTimeout(() => (programmatic = false), 900);
    track.scrollTo({ left: it.offsetLeft - (track.clientWidth - it.clientWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    setActive(i);
  };

  // Quando a pílula termina de encher, vai para o próximo
  root.addEventListener('animationend', (e) => {
    if (e.animationName === 'galleryfill' && playing && inView) goTo((idx + 1) % items.length);
  });

  // O dedo manda: um swipe logo depois do avanço automático também conta
  track.addEventListener('touchstart', () => { programmatic = false; }, { passive: true });

  // Swipe/arrasto: descobre o slide mais perto do centro
  let st;
  track.addEventListener('scroll', () => {
    if (programmatic) return;
    clearTimeout(st);
    st = setTimeout(() => {
      const c = track.scrollLeft + track.clientWidth / 2;
      let best = 0, bestD = Infinity;
      items.forEach((it, j) => {
        const d = Math.abs(it.offsetLeft + it.clientWidth / 2 - c);
        if (d < bestD) { bestD = d; best = j; }
      });
      setActive(best);
    }, 80);
  }, { passive: true });

  dots.forEach((d, j) => d.addEventListener('click', () => goTo(j)));

  playBtn.addEventListener('click', () => {
    playing = !playing;
    playBtn.setAttribute('aria-label', playing ? 'Pausar destaques' : 'Reproduzir destaques');
    syncPaused();
  });
  if (!playing) playBtn.setAttribute('aria-label', 'Reproduzir destaques');

  // Só roda quando está visível
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; syncPaused(); }, { threshold: 0.35 }).observe(root);

  syncPaused();
  setActive(0);
  // centraliza o primeiro slide sem animação (de novo quando a galeria deixa de estar escondida)
  const reset = () => requestAnimationFrame(() => {
    const it = items[0];
    track.scrollLeft = it.offsetLeft - (track.clientWidth - it.clientWidth) / 2;
    setActive(0);
  });
  reset();
  return { reset };
}
