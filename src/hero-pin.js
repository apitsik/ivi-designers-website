export function initHeroPin(hero) {
  if (!hero || !window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;
  let pinned = null;
  const update = () => {
    const next = window.scrollY > 0.5;
    if (next === pinned) return;
    pinned = next;
    hero.classList.toggle('is-pinned', next);
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}
