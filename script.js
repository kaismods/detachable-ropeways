{
  // The chair on the rope rides up as you scroll down the page
  const chair = document.getElementById('chair');
  const ride = () => {
    const way = document.documentElement.scrollHeight - innerHeight;
    const part = way > 0 ? Math.min(1, Math.max(0, scrollY / way)) : 0;
    chair.style.transform = 'translateX(' + (12 + part * (document.documentElement.clientWidth - 68)) + 'px)';
  };
  addEventListener('scroll', ride, { passive: true });
  addEventListener('resize', ride);
  ride();

  // Lift list: show the chosen lift on the left
  const by = id => document.getElementById(id);
  const list = by('list');
  list.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    list.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', o === b));
    const d = b.dataset;
    by('pic').src = 'img/' + d.i + '.jpg';
    by('pic').alt = d.n;
    by('nam').textContent = d.n;
    by('tex').textContent = d.t;
    by('sea').textContent = d.s;
    by('spe').textContent = d.v;
    by('pri').textContent = d.p;
    by('unl').textContent = d.u;
  });
}
