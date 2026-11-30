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

// --- Film placeholders -----------------------------------------------------
const films = [...document.querySelectorAll('.film')];
films.forEach((film) => {
  film.addEventListener('click', () => {
    film.classList.add('selected');
    const title = film.querySelector('.film-title')?.textContent || 'Film';
    window.setTimeout(() => film.classList.remove('selected'), 550);
    console.info(`${title}: video placeholder ready for replacement.`);
  });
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

// Give the opening archive its own arrival beat before interaction begins.
window.addEventListener('load', () => {
  window.setTimeout(() => hero.classList.add('archive-ready'), 120);
});

/* --- Archive lightbox navigation --------------------------------------- */
const allGalleryImages = Array.from(document.querySelectorAll('.grid img')).map(img => img.src);
let currentLightboxIndex = 0;
function openGalleryImage(index){
  currentLightboxIndex = (index + allGalleryImages.length) % allGalleryImages.length;
  lbImg.src = allGalleryImages[currentLightboxIndex];
  lbCount.textContent = `${String(currentLightboxIndex + 1).padStart(2,'0')} / ${String(allGalleryImages.length).padStart(2,'0')}`;
  lb.querySelector('.lb-title').textContent = 'SELECTED WORK';
  lb.classList.add('open');
  lb.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}
document.querySelectorAll('.grid figure').forEach((figure,index)=>{
  figure.addEventListener('click',()=>openGalleryImage(index));
});
document.querySelector('.lb-prev').addEventListener('click',()=>openGalleryImage(currentLightboxIndex-1));
document.querySelector('.lb-next').addEventListener('click',()=>openGalleryImage(currentLightboxIndex+1));
document.addEventListener('keydown',(event)=>{
  if(!lb.classList.contains('open')) return;
  if(event.key==='ArrowLeft') openGalleryImage(currentLightboxIndex-1);
  if(event.key==='ArrowRight') openGalleryImage(currentLightboxIndex+1);
});
