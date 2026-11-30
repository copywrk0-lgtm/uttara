const photos = [...document.querySelectorAll('.photo')];
const scatter = document.querySelector('.scatter');
const hero = document.querySelector('.archive-hero');

// --- Interactive archive ---------------------------------------------------
// The archive behaves like a loose table of prints: the cursor creates a
// soft gravitational field rather than a rigid grid movement.
let pointer = { x: 0, y: 0, active: false };
let raf = null;

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

function updateArchive() {
  raf = null;
  if (!pointer.active || window.matchMedia('(pointer: coarse)').matches) return;

  const rect = scatter.getBoundingClientRect();
  const px = pointer.x;
  const py = pointer.y;

  photos.forEach((photo) => {
    const r = photo.getBoundingClientRect();
    const cx = r.left + r.width / 2 - rect.left;
    const cy = r.top + r.height / 2 - rect.top;
    const dx = cx - px;
    const dy = cy - py;
    const distance = Math.hypot(dx, dy);
    const radius = Math.min(rect.width, rect.height) * 0.32;
    const influence = clamp(1 - distance / radius, 0, 1);

    if (!influence) {
      photo.style.setProperty('--field-x', '0px');
      photo.style.setProperty('--field-y', '0px');
      photo.style.setProperty('--field-z', '0px');
      photo.style.setProperty('--field-scale', '1');
      return;
    }

    // Nearby prints make room for the cursor; the closest print comes forward.
    const length = Math.max(distance, 1);
    const awayX = dx / length;
    const awayY = dy / length;
    const push = influence * influence * 34;
    const toward = influence * 7;

    photo.style.setProperty('--field-x', `${awayX * push + (px - cx) / length * toward}px`);
    photo.style.setProperty('--field-y', `${awayY * push + (py - cy) / length * toward}px`);
    photo.style.setProperty('--field-z', `${influence * 90}px`);
    photo.style.setProperty('--field-scale', `${1 + influence * 0.07}`);
  });
}

scatter.addEventListener('pointermove', (event) => {
  const rect = scatter.getBoundingClientRect();
  pointer.x = event.clientX - rect.left;
  pointer.y = event.clientY - rect.top;
  pointer.active = true;
  if (!raf) raf = requestAnimationFrame(updateArchive);
});

scatter.addEventListener('pointerleave', () => {
  pointer.active = false;
  photos.forEach((photo) => {
    photo.style.setProperty('--field-x', '0px');
    photo.style.setProperty('--field-y', '0px');
    photo.style.setProperty('--field-z', '0px');
    photo.style.setProperty('--field-scale', '1');
  });
});

// On touch devices, keep the archive composed rather than trying to emulate a mouse.
photos.forEach((photo, index) => {
  photo.addEventListener('click', () => {
    openLightbox(`/images/wedding_${String(index + 1).padStart(2, '0')}.webp`, index + 1);
  });
});

// --- Lightbox ---------------------------------------------------------------
const lb = document.querySelector('.lightbox');
const lbImg = lb.querySelector('img');
const lbCount = lb.querySelector('.lb-count');

function openLightbox(src, n) {
  lbImg.src = src;
  lbCount.textContent = `${String(n).padStart(2, '0')} / 30`;
  lb.classList.add('open');
  lb.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

lb.querySelector('.close').addEventListener('click', closeLightbox);
lb.addEventListener('click', (event) => {
  if (event.target === lb) closeLightbox();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeLightbox();
});

// --- Film cards ------------------------------------------------------------
const films = [...document.querySelectorAll('.film')];

films.forEach((film) => {
  const video = film.querySelector('.film-video');

  const markReady = () => {
    film.classList.remove('is-loading');
    film.classList.add('is-ready');
  };

  const markLoading = () => {
    film.classList.add('is-loading');
    film.classList.remove('is-ready');
  };

  markLoading();

  if (video) {
    video.addEventListener('loadeddata', markReady, { once: true });
    video.addEventListener('canplay', markReady, { once: true });
    video.addEventListener('error', markReady, { once: true });

    if (video.readyState >= 2) markReady();

    // Desktop: films come alive on hover, but never show browser play chrome.
    film.addEventListener('pointerenter', () => {
      if (window.matchMedia('(pointer: fine)').matches) {
        video.play().catch(() => {});
      }
    });

    film.addEventListener('pointerleave', () => {
      if (window.matchMedia('(pointer: fine)').matches) {
        video.pause();
      }
    });

    // Touch devices don't have hover, so play when the card becomes visible.
    if (window.matchMedia('(pointer: coarse)').matches) {
      const filmObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) video.play().catch(() => {});
          else video.pause();
        });
      }, { threshold: 0.25 });
      filmObserver.observe(film);
    }
  }

  film.addEventListener('click', () => {
    film.classList.add('selected');
    const title = film.querySelector('.film-title')?.textContent || 'Film';
    window.setTimeout(() => film.classList.remove('selected'), 550);
    openFilmViewer(film.dataset.video, title);
  });
});

// --- Film viewer -----------------------------------------------------------
const filmLightbox = document.querySelector('.film-lightbox');
const filmViewer = filmLightbox?.querySelector('video');
const filmViewerTitle = filmLightbox?.querySelector('.film-lightbox-title');

function openFilmViewer(src, title) {
  if (!filmLightbox || !filmViewer) return;
  filmViewer.src = src;
  filmViewerTitle.textContent = title;
  filmLightbox.classList.add('open');
  filmLightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  filmViewer.play().catch(() => {});
}

function closeFilmViewer() {
  if (!filmLightbox || !filmViewer) return;
  filmViewer.pause();
  filmViewer.removeAttribute('src');
  filmViewer.load();
  filmLightbox.classList.remove('open');
  filmLightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

filmLightbox?.querySelector('.film-close')?.addEventListener('click', closeFilmViewer);
filmLightbox?.addEventListener('click', (event) => {
  if (event.target === filmLightbox) closeFilmViewer();
});

// --- Section reveals --------------------------------------------------------

const revealEls = [
  ...document.querySelectorAll('.intro,.editorial-story,.moving,.archive-grid,.fashion-story,.about,.contact')
];

const io = new IntersectionObserver(
  (entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('in');
  }),
  { threshold: 0.08 }
);
revealEls.forEach((element) => io.observe(element));

// --- Page preloader --------------------------------------------------------
const preloader = document.querySelector('.site-preloader');
const preloaderLine = preloader?.querySelector('.preloader-line span');
const preloaderPercent = preloader?.querySelector('.preloader-percent');

async function finishPageLoad() {
  const heroImages = [...document.querySelectorAll('.archive-hero img')];
  const loaderImage = preloader?.querySelector('.preloader-frame img');
  const images = [...heroImages, ...(loaderImage ? [loaderImage] : [])];
  let loaded = 0;
  const total = Math.max(images.length, 1);

  const markProgress = () => {
    loaded++;
    const pct = Math.min(100, Math.round((loaded / total) * 100));
    if (preloaderLine) preloaderLine.style.width = pct + '%';
    if (preloaderPercent) preloaderPercent.textContent = pct + '%';
  };

  await Promise.allSettled(images.map((img) => {
    if (img.complete) {
      markProgress();
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      const done = () => { markProgress(); resolve(); };
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
  }));

  if (preloaderLine) preloaderLine.style.width = '100%';
  if (preloaderPercent) preloaderPercent.textContent = '100%';
  hero?.classList.add('archive-ready');

  // Camera-style finish: lock the frame, fire a quick flash, then reveal the site.
  await new Promise((resolve) => setTimeout(resolve, 260));
  preloader?.classList.add('flash');
  await new Promise((resolve) => setTimeout(resolve, 500));

  requestAnimationFrame(() => {
    document.body.classList.add('preloader-done');
  });
}

const enquiryForm = document.querySelector('#enquiry-form');
enquiryForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(enquiryForm);
  const subject = encodeURIComponent('Wedding / Photography Enquiry');
  const body = encodeURIComponent(
    `Name: ${data.get('name')}
Email: ${data.get('email')}
Event date: ${data.get('date') || 'Not specified'}
Story type: ${data.get('type')}
Message: ${data.get('message') || 'No message'}`
  );
  window.location.href = `mailto:hello@uttarakarnatakaphotography.com?subject=${subject}&body=${body}`;
});

if (document.readyState === 'complete') {
  finishPageLoad();
} else {
  window.addEventListener('load', finishPageLoad, { once: true });
}
