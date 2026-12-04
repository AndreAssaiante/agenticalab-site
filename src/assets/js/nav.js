// Menu "Para quem é": fecha ao clicar fora, ao rolar a página ou ao apertar Esc.
(() => {
  const dd = document.querySelector('.nav-dd');
  if (!dd) return;
  document.addEventListener('click', e => { if (dd.open && !dd.contains(e.target)) dd.open = false; });
  addEventListener('scroll', () => { if (dd.open) dd.open = false; }, { passive: true });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && dd.open) { dd.open = false; dd.querySelector('summary').focus(); } });
})();
