(() => {
  const p = document.querySelector('.camera-preloader-v2');
  if (!p) return;
  const timer = window.setTimeout(() => {
    p.classList.add('flash');
    window.setTimeout(() => p.classList.add('is-done'), 480);
    window.setTimeout(() => p.remove(), 1250);
  }, 2150);
  window.addEventListener('pagehide', () => window.clearTimeout(timer), { once: true });
})();