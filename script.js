const photos=[...document.querySelectorAll('.photo')];
const scatter=document.querySelector('.scatter');
const hero=document.querySelector('.archive-hero');
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));

/* ---------------- Archive interaction ---------------- */
let pointer={x:0,y:0,active:false};
let raf=0;
let baseCenters=[];

function cachePhotoCenters(){
  const rect=scatter.getBoundingClientRect();
  baseCenters=photos.map(photo=>{
    const r=photo.getBoundingClientRect();
    return {x:r.left+r.width/2-rect.left,y:r.top+r.height/2-rect.top};
  });
}
function renderArchive(){
  raf=0;
  if(!pointer.active || matchMedia('(pointer: coarse)').matches) return;
  const rect=scatter.getBoundingClientRect();
  if(baseCenters.length!==photos.length) cachePhotoCenters();
  photos.forEach((photo,i)=>{
    const {x:cx,y:cy}=baseCenters[i];
    const dx=cx-pointer.x,dy=cy-pointer.y;
    const distance=Math.hypot(dx,dy);
    const radius=Math.min(rect.width,rect.height)*.34;
    const influence=clamp(1-distance/radius,0,1);
    if(!influence){
      photo.style.setProperty('--field-x','0px');
      photo.style.setProperty('--field-y','0px');
      photo.style.setProperty('--field-z','0px');
      photo.style.setProperty('--field-scale','1');
      return;
    }
    const length=Math.max(distance,1);
    const push=influence*influence*42;
    photo.style.setProperty('--field-x',`${dx/length*push}px`);
    photo.style.setProperty('--field-y',`${dy/length*push}px`);
    photo.style.setProperty('--field-z',`${influence*110}px`);
    photo.style.setProperty('--field-scale',`${1+influence*.1}`);
  });
}
function scheduleArchive(){if(!raf) raf=requestAnimationFrame(renderArchive);}
scatter?.addEventListener('pointermove',e=>{
  const r=scatter.getBoundingClientRect();
  pointer={x:e.clientX-r.left,y:e.clientY-r.top,active:true};
  scheduleArchive();
});
scatter?.addEventListener('pointerleave',()=>{
  pointer.active=false;
  photos.forEach(p=>{
    p.style.setProperty('--field-x','0px');
    p.style.setProperty('--field-y','0px');
    p.style.setProperty('--field-z','0px');
    p.style.setProperty('--field-scale','1');
  });
});
window.addEventListener('resize',()=>{baseCenters=[];scheduleArchive();});
window.addEventListener('load',()=>{
  setTimeout(()=>{hero?.classList.add('archive-ready');cachePhotoCenters();},120);
});

/* ---------------- One lightbox for the whole archive ---------------- */
const lb=document.querySelector('.lightbox');
const lbImg=lb?.querySelector('img');
const lbCount=lb?.querySelector('.lb-count');
const lbTitle=lb?.querySelector('.lb-title');
const lbClose=lb?.querySelector('.close');
const lbPrev=lb?.querySelector('.lb-prev');
const lbNext=lb?.querySelector('.lb-next');
const gallerySources=Array.from({length:30},(_,i)=>`/images/wedding_${String(i+1).padStart(2,'0')}.webp`);
let currentIndex=0,lastFocused=null,touchStartX=0;

function openLightbox(index,title='WEDDINGS'){
  currentIndex=(index+gallerySources.length)%gallerySources.length;
  lbImg.src=gallerySources[currentIndex];
  lbImg.alt=`Wedding photograph ${currentIndex+1}`;
  lbCount.textContent=`${String(currentIndex+1).padStart(2,'0')} / 30`;
  lbTitle.textContent=title;
  lb.classList.add('open');
  lb.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  lastFocused=document.activeElement;
  lbClose?.focus();
}
function closeLightbox(){
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
  lastFocused?.focus?.();
}
function bindGalleryImage(img){
  const match=img.src.match(/wedding_(\d+)\.webp/);
  if(!match) return;
  const index=Number(match[1])-1;
  img.closest('figure')?.setAttribute('tabindex','0');
  img.closest('figure')?.setAttribute('role','button');
  img.closest('figure')?.setAttribute('aria-label','Open photograph');
  const target=img.closest('figure')||img;
  target.addEventListener('click',()=>openLightbox(index));
  target.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ') {e.preventDefault();openLightbox(index);}});
}
photos.forEach((photo,i)=>photo.addEventListener('click',()=>openLightbox(i)));
document.querySelectorAll('.story-grid img,.story-bottom img,.grid img,.fashion-stack img').forEach(bindGalleryImage);

lbClose?.addEventListener('click',closeLightbox);
lbPrev?.addEventListener('click',()=>openLightbox(currentIndex-1,lbTitle.textContent));
lbNext?.addEventListener('click',()=>openLightbox(currentIndex+1,lbTitle.textContent));
lb?.addEventListener('click',e=>{if(e.target===lb) closeLightbox();});
lb?.addEventListener('touchstart',e=>{touchStartX=e.changedTouches[0].clientX},{passive:true});
lb?.addEventListener('touchend',e=>{
  const dx=e.changedTouches[0].clientX-touchStartX;
  if(Math.abs(dx)>45) openLightbox(currentIndex+(dx<0?1:-1),lbTitle.textContent);
},{passive:true});

document.addEventListener('keydown',e=>{
  if(!lb?.classList.contains('open')) return;
  if(e.key==='Escape') closeLightbox();
  if(e.key==='ArrowLeft') openLightbox(currentIndex-1,lbTitle.textContent);
  if(e.key==='ArrowRight') openLightbox(currentIndex+1,lbTitle.textContent);
  if(e.key==='Tab'){
    const focusables=[lbClose,lbPrev,lbNext].filter(Boolean);
    if(focusables.length && (e.shiftKey && document.activeElement===focusables[0] || !e.shiftKey && document.activeElement===focusables[focusables.length-1])){
      e.preventDefault();focusables[e.shiftKey?focusables.length-1:0].focus();
    }
  }
});

/* ---------------- Original film cards ---------------- */
const filmLightbox=document.querySelector('.film-lightbox');
const filmLightboxVideo=filmLightbox?.querySelector('video');
const filmLightboxTitle=filmLightbox?.querySelector('.film-lightbox-title');
const filmClose=filmLightbox?.querySelector('.film-close');

function openFilm(film){
  const src=film.dataset.video;
  if(!src||!filmLightboxVideo)return;
  filmLightboxVideo.src=src;
  filmLightboxTitle.textContent=film.dataset.film||'FILM';
  filmLightbox.classList.add('open');
  filmLightbox.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  filmLightboxVideo.play().catch(()=>{});
}
function closeFilm(){
  if(!filmLightbox)return;
  filmLightboxVideo?.pause();
  if(filmLightboxVideo)filmLightboxVideo.removeAttribute('src');
  filmLightboxVideo?.load();
  filmLightbox.classList.remove('open');
  filmLightbox.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}

document.querySelectorAll('.film').forEach(film=>{
  const video=film.querySelector('.film-video');
  if(!video)return;
  const enter=()=>{
    video.muted=true;
    film.classList.add('is-playing');
    const p=video.play();
    p?.catch?.(()=>film.classList.remove('is-playing'));
  };
  const leave=()=>{
    video.pause();
    video.currentTime=0;
    film.classList.remove('is-playing');
  };
  film.addEventListener('mouseenter',enter);
  film.addEventListener('mouseleave',leave);
  film.addEventListener('touchstart',()=>{
    if(film.classList.contains('is-playing')) leave();
    else enter();
  },{passive:true});
  film.addEventListener('click',()=>openFilm(film));
  video.addEventListener('playing',()=>film.classList.add('is-ready'));
  video.addEventListener('waiting',()=>film.classList.add('is-loading'));
  video.addEventListener('canplay',()=>film.classList.remove('is-loading'));
});
filmClose?.addEventListener('click',closeFilm);
filmLightbox?.addEventListener('click',e=>{if(e.target===filmLightbox)closeFilm();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&filmLightbox?.classList.contains('open'))closeFilm();});

/* ---------------- Enquiry form ---------------- */
const enquiryForm=document.querySelector('#enquiry-form');
enquiryForm?.addEventListener('submit',async e=>{
  e.preventDefault();
  const button=enquiryForm.querySelector('button');
  const note=enquiryForm.querySelector('.sent-note');
  if(button) button.disabled=true;
  if(note) note.textContent='SENDING…';

  const data=new FormData(enquiryForm);
  const payload={
    name:String(data.get('name')||'').trim(),
    email:String(data.get('email')||'').trim(),
    date:String(data.get('date')||'').trim(),
    event:String(data.get('event')||'').trim(),
    location:String(data.get('location')||'').trim(),
    message:String(data.get('message')||'').trim()
  };

  try{
    const response=await fetch('/api/enquiry',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify(payload)
    });
    if(!response.ok) throw new Error('Submission failed');
    enquiryForm.reset();
    if(note) note.textContent='Thanks — your enquiry has been sent.';
    enquiryForm.classList.add('is-sent');
  }catch{
    if(note) note.textContent='Could not send right now. Please try again.';
  }finally{
    if(button) button.disabled=false;
  }
});

/* ---------------- Scroll reveals ---------------- */
const revealEls=[...document.querySelectorAll('.intro,.editorial-story,.moving,.archive-grid,.fashion-story,.about,.contact')];
const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting) entry.target.classList.add('in');
}),{threshold:.08});
revealEls.forEach(el=>io.observe(el));


/* ---------------- Wedding Riwaz camera-screen entrance ---------------- */
(() => {
  const preloader=document.querySelector('.camera-preloader-v2');
  if(!preloader)return;
  const critical=['/images/wedding_01.webp','/images/wedding_03.webp','/images/wedding_14.webp','/images/wedding_15.webp'];
  const loadImage=src=>new Promise(resolve=>{
    const img=new Image();
    img.onload=resolve;
    img.onerror=resolve;
    img.src=src;
  });
  let cancelled=false;
  const started=performance.now();
  Promise.all(critical.map(loadImage)).then(()=>{
    const elapsed=performance.now()-started;
    const wait=Math.max(0,1200-elapsed);
    window.setTimeout(()=>{
      if(cancelled)return;
      preloader.classList.add('flash');
      window.setTimeout(()=>{
        if(cancelled)return;
        preloader.classList.add('is-done');
      },480);
      window.setTimeout(()=>preloader.remove(),1250);
    },wait);
  });
  window.addEventListener('pagehide',()=>{cancelled=true},{once:true});
})();
