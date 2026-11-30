export default function Home() {
  const markup = `
<div class="camera-preloader-v2" aria-hidden="true">
  <div class="cp-frame">
    <div class="cp-corner tl"></div><div class="cp-corner tr"></div>
    <div class="cp-corner bl"></div><div class="cp-corner br"></div>
    <div class="cp-top"><span>UK / 001</span><span>ISO 200</span><span>EST. 2015</span></div>
    <div class="cp-center">
      <div class="cp-focus"><span class="a"></span><span class="b"></span><span class="c"></span><span class="d"></span></div>
      <div class="cp-meter"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    </div>
    <div class="cp-title">HOLD STILL<small>FRAMING A STORY</small></div>
    <div class="cp-bottom"><span>1/125</span><span>F1.4</span><span>READY</span></div>
    <div class="cp-flash"></div>
  </div>
</div>
<div class="noise"></div>

<div class="reference-site">
<header class="ref-nav">
  <a class="ref-logo" href="#top">UK<small>PHOTO</small></a>
  <nav><a href="#archive">WEDDINGS</a><a href="#stories">PORTRAITS</a><a href="#films">FILMS</a></nav>
  <a class="ref-enquire" href="#contact">ENQUIRE ↗</a>
</header>

<main id="top">
<section class="ref-hero archive-hero" id="archive">
  <div class="ref-hero-copy hero-copy">
    <span>01 / THE ARCHIVE</span>
    <h1>Weddings</h1>
    <p>Stories gathered in light, movement and memory.</p>
  </div>

  <div class="ref-prints scatter" aria-label="Interactive wedding archive">
    <button class="photo ref-print rp-1" data-index="1"><img src="/images/wedding_01.webp" alt="Wedding photograph 01"><b>01</b></button>
    <button class="photo ref-print rp-2" data-index="2"><img src="/images/wedding_02.webp" alt="Wedding photograph 02"><b>02</b></button>
    <button class="photo ref-print rp-3" data-index="3"><img src="/images/wedding_03.webp" alt="Wedding photograph 03"><b>03</b></button>
    <button class="photo ref-print rp-4" data-index="4"><img src="/images/wedding_04.webp" alt="Wedding photograph 04"><b>04</b></button>
    <button class="photo ref-print rp-5" data-index="5"><img src="/images/wedding_05.webp" alt="Wedding photograph 05"><b>05</b></button>
    <button class="photo ref-print rp-6" data-index="6"><img src="/images/wedding_06.webp" alt="Wedding photograph 06"><b>06</b></button>
    <button class="photo ref-print rp-7" data-index="7"><img src="/images/wedding_07.webp" alt="Wedding photograph 07"><b>07</b></button>
    <button class="photo ref-print rp-8" data-index="8"><img src="/images/wedding_08.webp" alt="Wedding photograph 08"><b>08</b></button>
    <button class="photo ref-print rp-9" data-index="9"><img src="/images/wedding_09.webp" alt="Wedding photograph 09"><b>09</b></button>
  </div>

  <div class="ref-bottom hero-foot"><span>MOVE THROUGH THE ARCHIVE</span><span>↓</span><span>30 FRAMES</span></div>
</section>

<div class="moving-strip" aria-hidden="true">
  <div class="moving-strip-track">
    <span>WEDDINGS</span><b>✦</b><span>PORTRAITS</span><b>✦</b><span>PRE-WEDDINGS</span><b>✦</b><span>FILMS</span><b>✦</b><span>PHOTOGRAPHS</span><b>✦</b><span>STORIES</span><b>✦</b>
    <span>WEDDINGS</span><b>✦</b><span>PORTRAITS</span><b>✦</b><span>PRE-WEDDINGS</span><b>✦</b><span>FILMS</span><b>✦</b><span>PHOTOGRAPHS</span><b>✦</b><span>STORIES</span><b>✦</b>
  </div>
</div>

<section class="ref-intro intro" id="stories">
  <div class="ref-intro-image"><img src="/images/wedding_14.webp" alt="Bride portrait"></div>
  <div class="ref-intro-copy">
    <span>02 / THE IDEA</span>
    <h2>Not just how it <i>looked.</i><br>How it <i>felt.</i></h2>
    <p>We photograph the in-between — the hands, glances, rituals and quiet seconds that make a wedding yours.</p>
  </div>
</section>

<section class="ref-films moving" id="films">
  <div class="ref-films-head">
    <span>03 / MOVING MEMORIES</span>
    <div><h2>Films, <i>in motion.</i></h2></div>
    <p>Three moments, kept moving.<br>Hover to play · click to open.</p>
  </div>
  <div class="film-cards film-stage">
    <button class="film film-card fc-1" data-video="https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_135641.mp4" data-film="THE CEREMONY">
      <video class="film-video" src="https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_135641.mp4" muted loop playsinline preload="metadata"></video>
      <span class="film-no">01</span><strong>THE CEREMONY</strong><em>HOVER TO PLAY</em><span class="film-shade"></span>
    </button>
    <button class="film film-card fc-2" data-video="https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140017.mp4" data-film="THE BRIDE">
      <video class="film-video" src="https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140017.mp4" muted loop playsinline preload="metadata"></video>
      <span class="film-no">02</span><strong>THE BRIDE</strong><em>HOVER TO PLAY</em><span class="film-shade"></span>
    </button>
    <button class="film film-card fc-3" data-video="https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140203.mp4" data-film="AFTER DARK">
      <video class="film-video" src="https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140203.mp4" muted loop playsinline preload="metadata"></video>
      <span class="film-no">03</span><strong>AFTER DARK</strong><em>HOVER TO PLAY</em><span class="film-shade"></span>
    </button>
  </div>
</section>

<section class="ref-collage archive-grid" id="work">
  <div class="ref-collage-head">
    <span>04 / SELECTED WORK</span>
    <div><h2>Made of <i>moments.</i></h2></div>
  </div>
  <div class="collage-grid">
    <figure class="cg-1"><img src="/images/wedding_10.webp" alt="Wedding photograph"><figcaption>THE QUIET BEFORE</figcaption></figure>
    <figure class="cg-2"><img src="/images/wedding_11.webp" alt="Wedding photograph"><figcaption>DETAIL / 02</figcaption></figure>
    <figure class="cg-3"><img src="/images/wedding_12.webp" alt="Wedding photograph"><figcaption>THE TWO OF US</figcaption></figure>
    <figure class="cg-4"><img src="/images/wedding_13.webp" alt="Wedding photograph"><figcaption>RITUAL</figcaption></figure>
    <figure class="cg-5"><img src="/images/wedding_15.webp" alt="Wedding photograph"><figcaption>AFTER THE VOWS</figcaption></figure>
    <figure class="cg-6"><img src="/images/wedding_16.webp" alt="Wedding photograph"><figcaption>IN BETWEEN</figcaption></figure>
    <figure class="cg-7"><img src="/images/wedding_17.webp" alt="Wedding photograph"><figcaption>PORTRAIT / 01</figcaption></figure>
    <figure class="cg-8"><img src="/images/wedding_18.webp" alt="Wedding photograph"><figcaption>THE CELEBRATION</figcaption></figure>
    <figure class="cg-9"><img src="/images/wedding_19.webp" alt="Wedding photograph"><figcaption>STAY A LITTLE LONGER</figcaption></figure>
  </div>
</section>

<section class="ref-statement about">
  <span>05 / THE PHOTOGRAPHER</span>
  <div>
    <h2>For the moments<br>you'll remember<br><i>without trying.</i></h2>
    <p>Uttara Karnataka Photography documents weddings and portraits with a quiet, cinematic eye. Based in Karnataka · Available for stories across India.</p>
  </div>
</section>

<section class="ref-contact contact" id="contact">
  <div class="ref-contact-head">
    <span>06 / LET'S MAKE SOMETHING</span>
    <div>
      <h2>Tell us about<br><i>your day.</i></h2>
      <p>Share a few details and we'll get back to you with availability and next steps.</p>
    </div>
  </div>
  <form class="ref-form enquiry-form" id="enquiry-form">
    <label>YOUR NAME<input name="name" type="text" autocomplete="name" placeholder="Your name" required></label>
    <label>EMAIL<input name="email" type="email" autocomplete="email" placeholder="you@email.com" required></label>
    <label>EVENT DATE<input name="date" type="date"></label>
    <label>STORY TYPE<select name="event"><option>Wedding</option><option>Portraits</option><option>Engagement</option><option>Pre-wedding</option><option>Other</option></select></label>
    <label class="form-wide">LOCATION<input name="location" type="text" placeholder="Where is your story happening?"></label>
    <label class="form-wide">TELL US A LITTLE<textarea name="message" rows="4" placeholder="Tell us about the day, the people, and what you're looking for..."></textarea></label>
    <button type="submit">SEND ENQUIRY <span>↗</span></button>
    <p class="sent-note">We usually reply within 1–2 working days.</p>
  </form>
</section>
<footer class="ref-footer"><span>UK PHOTO</span><span>INSTAGRAM · WHATSAPP</span><span>© 2026</span></footer>
</main>
</div>

<section class="film-lightbox" aria-hidden="true">
  <button class="film-close" aria-label="Close film">×</button>
  <div class="film-viewer"><video controls playsinline></video><div class="film-lightbox-title">FILM</div></div>
</section>
<div class="lightbox" aria-hidden="true"><button class="close">×</button><img src="" alt=""><div class="lb-meta"><span class="lb-count">01 / 30</span><span class="lb-title">WEDDINGS</span></div></div>
`;
  return <div dangerouslySetInnerHTML={{ __html: markup }} />;
}
