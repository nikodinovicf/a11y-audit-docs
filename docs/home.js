// Scroll choreography for the landing page. Without JS, or with reduced motion, everything is simply shown.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll('[data-reveal], [data-iris]');
  const band = document.querySelector('.band');
  let focusOpen = false;

  if (still || !('IntersectionObserver' in window)) {
    targets.forEach(el => el.classList.add('in'));
    return;
  }

  // Count a ledger figure up from 0 to its real value; the final text is already in the HTML.
  const count = el => {
    const end = Number(el.dataset.count);
    const t0 = performance.now();
    const fmt = n => n.toLocaleString('en-US');
    const tick = now => {
      const p = Math.min((now - t0) / 1100, 1);
      el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - p, 4))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('in');
      e.target.querySelectorAll('[data-count]').forEach(count);
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -18% 0px' });
  targets.forEach(el => io.observe(el));

  // Keyboard focus must never land on something still hidden or clipped by an animation.
  addEventListener('focusin', e => {
    const host = e.target.closest('[data-reveal], [data-iris]');
    if (host) host.classList.add('in');
    if (band && band.contains(e.target)) { focusOpen = true; band.style.setProperty('--open', '1'); }
  });

  // Exhibit F opens like a shutter while it scrolls into view.
  let queued = false;
  const shutter = () => {
    queued = false;
    if (focusOpen) return;
    const r = band.getBoundingClientRect();
    const vh = innerHeight;
    const p = (vh - r.top) / (vh * 0.6); // 0 when its top meets the bottom edge, 1 at 40 % from the top
    band.style.setProperty('--open', Math.max(0, Math.min(1, p)).toFixed(3));
  };
  if (band) {
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(shutter); } }, { passive: true });
    addEventListener('resize', shutter);
    shutter();
  }
})();
