/* Ajustes das páginas de profissão (/advocacia/, /arquitetura/), vindos da avaliação de layout (29/11/2026). Só carrega nelas ("js: ajustes-profissao"). */
(() => {
  // Link "Pular para o conteúdo": o primeiro item que o Tab alcança.
  const main = document.querySelector('main');
  if (main && !document.querySelector('.skip')) {
    if (!main.id) main.id = 'conteudo';
    main.tabIndex = -1;
    const a = document.createElement('a'); a.className = 'skip'; a.href = '#' + main.id; a.textContent = 'Pular para o conteúdo';
    document.body.prepend(a);
  }

  // Times no celular: mostra 2 tarefas por time (uma linha) e um botão para ver as outras.
  document.querySelectorAll('.b6 .bxs').forEach(g => {
    const n = g.querySelectorAll('.bx').length; if (n <= 2) return;
    g.classList.add('lim');
    const b = document.createElement('button'); b.type = 'button'; b.className = 'bx-mais'; b.setAttribute('aria-expanded', 'false');
    const txt = () => { const aberto = !g.classList.contains('lim'); b.textContent = aberto ? 'Mostrar menos' : `Ver as ${n} tarefas do time`; b.setAttribute('aria-expanded', aberto); };
    b.addEventListener('click', () => { g.classList.toggle('lim'); txt(); }); txt();
    g.after(b);
  });

  // Balão do Noah: some quando o diagnóstico (#contato) está na tela, a não ser que a conversa esteja aberta.
  const contato = document.getElementById('contato');
  if (contato) new IntersectionObserver(es => es.forEach(x => {
    const vc = document.querySelector('.vc'); if (!vc) return;
    const aberto = vc.querySelector('.vc-launch')?.getAttribute('aria-expanded') === 'true';
    vc.classList.toggle('vc-perto', x.isIntersecting && !aberto);
  }), { threshold: 0.15 }).observe(contato);
})();
