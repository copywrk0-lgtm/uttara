(() => {
  const p = document.querySelector('.camera-preloader-v2');
  if (!p) return;
  const bar = p.querySelector('.cp-progress span');
  const pct = p.querySelector('.cp-percent');
  const images = [...document.querySelectorAll('.ref-prints img')];
  const start = performance.now();
  const minTime = 1450;
  let loaded = images.filter(i => i.complete && i.naturalWidth).length;
  const total = Math.max(images.length, 1);
  let done = false;
  const set = n => {
    n = Math.max(0, Math.min(100, Math.round(n)));
    if (bar) bar.style.width = n + '%';
    if (pct) pct.textContent = n + '%';
  };
  const finish = () => {
    if (done) return;
    done = true;
    set(100);
    const wait = Math.max(0, minTime - (performance.now() - start));
    setTimeout(() => {
      p.classList.add('flash');
      setTimeout(() => p.classList.add('is-done'), 480);
      setTimeout(() => p.remove(), 1250);
    }, wait);
  };
  set((loaded / total) * 100);
  images.forEach(img => {
    if (img.complete && img.naturalWidth) return;
    const mark = () => {
      loaded++;
      set((loaded / total) * 100);
      if (loaded >= total) finish();
    };
    img.addEventListener('load', mark, {once:true});
    img.addEventListener('error', mark, {once:true});
  });
  if (loaded >= total) finish();
  setTimeout(finish, 3200);
})();