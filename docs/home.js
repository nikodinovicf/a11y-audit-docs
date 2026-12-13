// Display settings and the highlight sweep. Without JS the page is complete; only the settings are missing.
(() => {
  const root = document.documentElement;
  const KEY = 'a11y-display';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };

  // Display settings: a disclosure button and three radio groups, saved in this browser.
  const btn = document.querySelector('.disp-btn');
  const panel = document.getElementById('display');
  if (btn && panel) {
    btn.hidden = false;
    const form = panel.querySelector('form');
    const prefs = read();
    for (const name of ['text', 'theme', 'motion']) {
      const value = prefs[name] || '';
      const input = form.querySelector(`input[name="${name}"][value="${value}"]`);
      if (input) input.checked = true;
    }
    const toggle = open => {
      btn.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
    };
    btn.addEventListener('click', () => toggle(panel.hidden));
    panel.addEventListener('keydown', e => {
      if (e.key === 'Escape') { toggle(false); btn.focus(); }
    });
    form.addEventListener('change', e => {
      const { name, value } = e.target;
      const next = read();
      if (value) { next[name] = value; root.dataset[name] = value; }
      else { delete next[name]; delete root.dataset[name]; }
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (err) { /* private mode: settings last for this page only */ }
    });
  }

  // Highlights under headings sweep in once they are on screen. Text is never hidden.
  const marks = document.querySelectorAll('.hl');
  if (!('IntersectionObserver' in window)) { marks.forEach(m => m.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -15% 0px' });
  marks.forEach(m => io.observe(m));
})();
