(() => {
  document.documentElement.classList.add('js');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Footer revision year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Live cursor coordinates in the title bar
  const cx = document.getElementById('cx');
  const cy = document.getElementById('cy');
  if (cx && cy && window.matchMedia('(pointer: fine)').matches) {
    const pad = n => String(Math.max(0, Math.round(n))).padStart(4, '0');
    let raf = 0;
    window.addEventListener('pointermove', e => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        cx.textContent = pad(e.pageX);
        cy.textContent = pad(e.pageY);
        raf = 0;
      });
    }, { passive: true });
  }

  // Highlight the current section in the nav
  const links = [...document.querySelectorAll('.titlebar__nav a')];
  const byId = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const sections = [...byId.keys()].map(id => document.getElementById(id)).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(a => a.classList.remove('is-active'));
        byId.get(entry.target.id)?.classList.add('is-active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => io.observe(s));
  }

  // Reveal blocks as they scroll in
  if (!reduced && 'IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.section__head, .profile, .part, .timeline > li, .skills, .pub, .contact');
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    targets.forEach(t => { t.classList.add('reveal'); io.observe(t); });
  }

  // Opening a project from a link (e.g. /#lamina) expands it
  const openFromHash = () => {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') el.open = true;
  };
  openFromHash();
  window.addEventListener('hashchange', openFromHash);

  // Print / save CV
  document.querySelectorAll('[data-print]').forEach(b => b.addEventListener('click', () => window.print()));
})();
