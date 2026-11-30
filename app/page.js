export default function Home() {
  const markup = `
<div class="site-preloader" aria-hidden="true">
  <div class="preloader-inner">
    <span class="preloader-brand">UK <i>PHOTO</i></span>
    <span class="preloader-line"><span></span></span>
    <span class="preloader-status">LOADING THE ARCHIVE</span>
  </div>
</div>
<div class="noise"></div>
<header class="nav"><a class="brand" href="#top">UK<span>PHOTO</span></a><div class="nav-center">WEDDINGS · PORTRAITS · FILMS</div><a class="nav-link" href="#contact">ENQUIRE <span>↗</span></a></header>
<main id="top">
<section class="archive-hero" id="archive">
  <div class="hero-copy"><p class="eyebrow">01 / THE ARCHIVE</p><h1>Weddings</h1><p class="hero-note">Stories gathered in light, movement and memory.</p></div>
  <div class="scatter" aria-label="Interactive wedding archive">
    <button class="photo p1" data-index="1"><img src="/images/wedding_01.webp" alt="Wedding portrait"></button>
    <button class="photo p2" data-index="2"><img src="/images/wedding_02.webp" alt="Wedding portrait"></button>
    <button class="photo p3" data-index="3"><img src="/images/wedding_03.webp" alt="Wedding portrait"></button>
    <button class="photo p4" data-index="4"><img src="/images/wedding_04.webp" alt="Wedding portrait"></button>
    <button class="photo p5" data-index="5"><img src="/images/wedding_05.webp" alt="Wedding portrait"></button>
    <button class="photo p6" data-index="6"><img src="/images/wedding_06.webp" alt="Wedding portrait"></button>
    <button class="photo p7" data-index="7"><img src="/images/wedding_07.webp" alt="Wedding portrait"></button>
    <button class="photo p8" data-index="8"><img src="/images/wedding_08.webp" alt="Wedding portrait"></button>
  </div>
  <div class="hero-foot"><span>MOVE THROUGH THE ARCHIVE</span><span class="scroll-mark">↓</span><span>30 FRAMES</span></div>
</section>

<section class="intro" id="stories"><div class="intro-label">02 / STORIES</div><div class="intro-text"><p>Not every photograph needs a caption. Some only need a moment.</p><p class="muted">We photograph the in-between — the hands, glances, rituals and quiet seconds that make a wedding yours.</p></div></section>

<section class="editorial-story">
  <div class="story-meta"><span>01</span><span>AMBIKA / A PORTRAIT</span><span>2026</span></div>
  <div class="story-grid">
    <figure class="story-large"><img src="/images/wedding_01.webp" alt="Bride portrait"></figure>
    <div class="story-side"><p class="quote">“Elegance stitched into every detail.”</p><figure><img src="/images/wedding_02.webp" alt="Bridal detail"></figure></div>
  </div>
  <div class="story-bottom"><figure><img src="/images/wedding_03.webp" alt="Bride portrait"></figure><div><span class="tiny">A DAY, HELD STILL</span><p>From the first glance to the final frame, every story is built from little things.</p></div></div>
</section>

<section class="moving" id="films">
  <div class="moving-head"><div><p class="eyebrow">03 / MOVING MEMORIES</p><h2>Films, <em>in motion.</em></h2></div><p class="moving-note">Three moments, kept moving.<br>Muted previews · sound on in the film viewer.</p></div>
  <div class="film-stage">
    <button class="film f1" data-video="https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_135641.mp4" data-film="THE CEREMONY">
      <video class="film-video" src="https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_135641.mp4" muted loop playsinline autoplay preload="metadata" disablepictureinpicture controlslist="nodownload noplaybackrate nofullscreen noremoteplayback"></video>
      <span class="film-shade"></span><span class="film-loader" aria-hidden="true"><span class="film-loader-ring"></span><span>LOADING FILM</span></span><span class="film-no">01</span><span class="film-title">THE CEREMONY</span>
    </button>
    <button class="film f2" data-video="https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140017.mp4" data-film="THE BRIDE">
      <video class="film-video" src="https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140017.mp4" muted loop playsinline autoplay preload="metadata"></video>
      <span class="film-shade"></span><span class="film-loader" aria-hidden="true"><span class="film-loader-ring"></span><span>LOADING FILM</span></span><span class="film-no">02</span><span class="film-title">THE BRIDE</span>
    </button>
    <button class="film f3" data-video="https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140203.mp4" data-film="AFTER DARK">
      <video class="film-video" src="https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140203.mp4" muted loop playsinline autoplay preload="metadata"></video>
      <span class="film-shade"></span><span class="film-loader" aria-hidden="true"><span class="film-loader-ring"></span><span>LOADING FILM</span></span><span class="film-no">03</span><span class="film-title">AFTER DARK</span>
    </button>
  </div>
  <div class="film-progress"><span></span></div>
</section>
<section class="film-lightbox" aria-hidden="true">
  <button class="film-close" aria-label="Close film">×</button>
  <div class="film-viewer"><video controls playsinline></video><div class="film-lightbox-title">FILM</div></div>
</section>

<section class="archive-grid" id="work"><div class="grid-head"><p class="eyebrow">04 / SELECTED WORK</p><p>30 photographs · 04 stories</p></div><div class="grid">
  <figure><img src="/images/wedding_12.webp" alt="Wedding photograph"></figure><figure class="tall"><img src="/images/wedding_13.webp" alt="Wedding photograph"></figure><figure><img src="/images/wedding_14.webp" alt="Wedding photograph"></figure><figure class="wide"><img src="/images/wedding_15.webp" alt="Wedding photograph"></figure><figure><img src="/images/wedding_16.webp" alt="Wedding photograph"></figure><figure class="tall"><img src="/images/wedding_17.webp" alt="Wedding photograph"></figure><figure><img src="/images/wedding_18.webp" alt="Wedding photograph"></figure><figure class="wide"><img src="/images/wedding_19.webp" alt="Wedding photograph"></figure><figure><img src="/images/wedding_20.webp" alt="Wedding photograph"></figure><figure class="tall"><img src="/images/wedding_21.webp" alt="Wedding photograph"></figure><figure><img src="/images/wedding_22.webp" alt="Wedding photograph"></figure><figure><img src="/images/wedding_23.webp" alt="Wedding photograph"></figure>
</div></section>

<section class="fashion-story"><div class="fashion-copy"><p class="eyebrow">05 / OTHER STORIES</p><h2>Colour.<br>Culture.<br><em>Character.</em></h2><p>A visual study beyond the wedding day — portraits, textiles, places and people.</p></div><div class="fashion-stack"><img src="/images/wedding_04.webp" alt="Portrait"><img src="/images/wedding_05.webp" alt="Portrait"><img src="/images/wedding_06.webp" alt="Portrait"></div></section>

<section class="about"><p class="eyebrow">06 / THE PHOTOGRAPHER</p><div class="about-main"><h2>For the moments<br>you'll remember<br><em>without trying.</em></h2><div><p>Uttara Karnataka Photography documents weddings and portraits with a quiet, cinematic eye.</p><p class="muted">Based in Karnataka · Available for stories across India.</p></div></div></section>

<section class="contact" id="contact"><div class="contact-top"><p class="eyebrow">07 / LET'S MAKE SOMETHING</p><span>AVAILABLE FOR 2026 / 27</span></div><a class="contact-link" href="mailto:hello@uttarakarnatakaphotography.com">hello@uttarakarnatakaphotography.com <span>↗</span></a><div class="contact-bottom"><span>INSTAGRAM</span><span>WHATSAPP</span><span>© 2026 UK PHOTO</span></div></section>
</main>
<div class="lightbox" aria-hidden="true"><button class="close">×</button><img src="" alt=""><div class="lb-meta"><span class="lb-count">01 / 30</span><span>WEDDINGS</span></div></div>
`;
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
