/**
 * Navbar: vira barra local fixa (blur) quando o hero sai da tela,
 * escurece sobre seções .theme-night e controla o menu mobile.
 */
export function initNav() {
  const nav = document.querySelector('[data-nav]');
  const hero = document.querySelector('[data-hero]');
  if (!nav) return;

  const navH = () => nav.offsetHeight || 64;

  // 1) transparente -> barra com blur
  if (hero) {
    new IntersectionObserver(([e]) => {
      nav.classList.toggle('is-scrolled', !e.isIntersecting);
    }, { rootMargin: `-${navH()}px 0px 0px 0px` }).observe(hero);
  }

  // 2) escurece quando uma seção escura passa por baixo da barra
  const darks = new Set();
  let io;
  const watchDarks = () => {
    io?.disconnect();
    darks.clear();
    const h = navH();
    io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? darks.add(e.target) : darks.delete(e.target)));
      nav.classList.toggle('is-dark', darks.size > 0);
    }, { rootMargin: `0px 0px -${Math.max(window.innerHeight - h / 2, 0)}px 0px` });
    document.querySelectorAll('.theme-night').forEach((s) => io.observe(s));
  };
  watchDarks();
  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(watchDarks, 200); });

  // 3) menu mobile
  const toggle = nav.querySelector('.nav__toggle');
  const menu = nav.querySelector('.nav__links');
  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    toggle.querySelector('use').setAttribute('href', open ? '#i-plus' : '#i-menu');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };
  toggle?.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
  menu?.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  document.addEventListener('click', (e) => { if (!nav.contains(e.target)) setOpen(false); });
}
