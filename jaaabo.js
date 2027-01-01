(() => {
  const button = document.querySelector('#menuToggle');
  const menu = document.querySelector('#navlinks');
  function toggle(open) {
    menu.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Закрыть ×' : 'Меню ☰';
  }
  button.hidden = false;
  menu.classList.add('interactive');
  button.addEventListener('click', () => toggle(!menu.classList.contains('open')));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) {
      toggle(false);
      button.focus();
    }
  });
  document.addEventListener('focusin', e => {
    if (!e.target.closest('.nav') && menu.classList.contains('open')) toggle(false);
  });
  document.addEventListener('click', e => {
    if (!button.contains(e.target) && menu.classList.contains('open')) toggle(false);
    const link = e.target.closest('a[href]');
    if (!link || typeof window.ym !== 'function') return;
    const goal = {'t.me':'telegram_click','max.ru':'max_click'}[link.hostname] ||
      (link.hash === '#calculator' && 'calculator_open');
    if (goal) window.ym(114655793, 'reachGoal', goal);
  });
  matchMedia('(max-width: 760px)').addEventListener('change', () => toggle(false));
  document.querySelector('#year').textContent = new Date().getFullYear();
})();
