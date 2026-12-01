'use client'

import { useEffect, useState } from 'react'

const photos = Array.from({ length: 30 }, (_, i) => `/images/wedding_${String(i + 1).padStart(2, '0')}.webp`)
const cleanPhotos = [0,1,2,3,4,5,6,7,8,14,15,16,17,18,19,20,21,22,23,26,27,28]
const heroSlides = [1, 15, 26]
const galleryPhotos = [0,1,2,3,4,5,6,7,8,14,15,16,17,18,19,20,21,26,27,28]
const films = [
  { title: 'A DAY IN MOTION', meta: 'Wedding film / 01', src: 'https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_135641.mp4', poster: photos[1] },
  { title: 'THE QUIET BEFORE', meta: 'Wedding film / 02', src: 'https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140017.mp4', poster: photos[5] },
  { title: 'AFTER THE VOWS', meta: 'Wedding film / 03', src: 'https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140203.mp4', poster: photos[6] },
]

export default function Home() {
  const [menu, setMenu] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const [heroSlide, setHeroSlide] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => setHeroSlide((value) => (value + 1) % heroSlides.length), 5000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightbox])

  useEffect(() => {
    if (lightbox === null || typeof lightbox !== 'number') return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLightbox(null)
      if (event.key === 'ArrowRight') setLightbox((value) => (value + 1) % photos.length)
      if (event.key === 'ArrowLeft') setLightbox((value) => (value - 1 + photos.length) % photos.length)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightbox])

  useEffect(() => {
    let cleanup = () => {}
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    let cancelled = false
    const loadMotion = async () => {
      try {
        const [{ gsap }, { ScrollTrigger }, { Lenis }] = await Promise.all([
          import('gsap'),
          import('gsap/ScrollTrigger'),
          import('lenis'),
        ])
        if (cancelled) return
        gsap.registerPlugin(ScrollTrigger)
        const lenis = new Lenis({ smoothWheel: true, lerp: 0.08 })
        let rafId
        const raf = (time) => { lenis.raf(time * 1000); rafId = requestAnimationFrame(raf) }
        rafId = requestAnimationFrame(raf)

        const ctx = gsap.context(() => {
          gsap.utils.toArray('[data-motion-heading]').forEach((heading) => {
            gsap.fromTo(heading, { y: 36, opacity: 0 }, {
              y: 0, opacity: 1, duration: .8, ease: 'power3.out',
              scrollTrigger: { trigger: heading, start: 'top 88%', once: true }
            })
          })

          gsap.utils.toArray('.masonry-item').forEach((item, index) => {
            gsap.fromTo(item, { y: 28, opacity: .45 }, {
              y: 0, opacity: 1, duration: .75, delay: (index % 3) * .06, ease: 'power3.out',
              scrollTrigger: { trigger: item, start: 'top 92%', once: true }
            })
          })

          gsap.utils.toArray('.gallery-rule').forEach((line) => {
            gsap.fromTo(line, { scaleY: 0, transformOrigin: 'top' }, {
              scaleY: 1, duration: 1.2, ease: 'power2.out',
              scrollTrigger: { trigger: line, start: 'top 85%', once: true }
            })
          })
        })

        cleanup = () => { ctx.revert(); lenis.destroy(); cancelAnimationFrame(rafId) }
      } catch (error) {
        console.error('Motion setup failed:', error)
      }
    }
    loadMotion()
    return () => { cancelled = true; cleanup() }
  }, [])

  return (
    <main className="ukp-new">
      <header className="site-header">
        <nav className="header-side header-left">
          <a href="#gallery">WORK</a>
          <a href="#films">FILMS</a>
        </nav>
        <a className="ukp-logo" href="#top" aria-label="Uttara Karnataka Photography">
          <span>UKP</span><small>UTTARA KARNATAKA</small>
        </a>
        <nav className="header-side header-right">
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT</a>
          <a className="accent-button" href="#availability">CHECK AVAILABILITY</a>
        </nav>
        <button className="mobile-menu" onClick={() => setMenu(!menu)} aria-label="Toggle menu"><span/><span/></button>
      </header>

      {menu && <div className="mobile-nav"><a href="#gallery" onClick={() => setMenu(false)}>WORK</a><a href="#about" onClick={() => setMenu(false)}>ABOUT</a><a href="#contact" onClick={() => setMenu(false)}>CONTACT</a><a className="accent-button" href="#availability" onClick={() => setMenu(false)}>CHECK AVAILABILITY</a></div>}

      <section className="ukp-hero" id="top">
        <div className="hero-slides" aria-label="Wedding photography highlights">
          {heroSlides.map((photoIndex, index) => (
            <div className={`hero-slide ${heroSlide === index ? 'is-active' : ''}`} key={photoIndex}>
              <img src={photos[photoIndex]} alt="Wedding photography by Uttara Karnataka Photography" />
            </div>
          ))}
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-kicker">WEDDING PHOTOGRAPHY / UTTARA KARNATAKA</p>
          <h1><span>WEDDING PHOTOGRAPHER</span><em>in Uttara Karnataka</em></h1>
          <p className="hero-sub">Honest photographs, cinematic films and the people you never want to forget.</p>
          <div className="hero-actions"><a className="accent-button" href="#availability">CHECK AVAILABILITY</a><a className="ghost-button" href="#gallery">VIEW STORIES</a></div>
        </div>
        <div className="hero-indicators" aria-label="Hero slides">
          {heroSlides.map((_, index) => <button key={index} className={heroSlide === index ? 'active' : ''} onClick={() => setHeroSlide(index)} aria-label={`Go to slide ${index + 1}`}><span /></button>)}
        </div>
        <div className="hero-meta"><span>WEDDINGS / PORTRAITS / FILMS</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="ukp-intro" id="about">
        <div className="intro-collage">
          <figure className="intro-photo intro-photo-a"><img src={photos[0]} alt="Wedding portrait" /></figure>
          <figure className="intro-photo intro-photo-b"><img src={photos[7]} alt="Wedding couple" /></figure>
        </div>
        <div className="intro-copy">
          <p className="eyebrow">01 / THE APPROACH</p>
          <div className="heading-mask"><h2 data-motion-heading>Every wedding is a story.<br /><em>We photograph yours.</em></h2></div>
          <p className="intro-body">We work quietly, observe closely and make photographs that feel like you — the grand gestures, the small glances and everything in between.</p>
          <div className="stats">
            <div><strong>{'{YEARS}+'}</strong><span>YEARS OF WORK</span></div>
            <div><strong>{'{WEDDINGS}+'}</strong><span>WEDDINGS PHOTOGRAPHED</span></div>
            <div><strong>30</strong><span>FRAMES IN THE ARCHIVE</span></div>
          </div>
        </div>
      </section>

      <section className="ukp-gallery" id="gallery">
        <div className="gallery-title">
          <div><p className="eyebrow">02 / THE ARCHIVE</p><div className="heading-mask"><h2 data-motion-heading>Moments we've <em>captured.</em></h2></div></div>
          <p className="gallery-description">A selection of real celebrations, portraits and quiet in-between moments from the UKP archive.</p>
        </div>
        <div className="gallery-wrap">
          <div className="gallery-rule" />
          <div className="masonry-grid">
            {galleryPhotos.slice(0,15).map((photoIndex, index) => (
              <button className={`masonry-item masonry-${index % 3}`} key={photoIndex} onClick={() => setLightbox(photoIndex)}>
                <img src={photos[photoIndex]} alt={`Wedding photograph ${index + 1}`} loading={index < 4 ? 'eager' : 'lazy'} />
                <span>{String(index + 1).padStart(2,'0')} — {index % 3 === 0 ? 'Wedding' : index % 3 === 1 ? 'Portrait' : 'The in-between'}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="portfolio-links">
          <a href="#contact">Wedding portfolio <span>→</span></a>
          <a href="#contact">Pre-wedding portfolio <span>→</span></a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">More on Instagram <span>↗</span></a>
        </div>
      </section>

      <a className="whatsapp-float" href="https://wa.me/" target="_blank" rel="noreferrer" aria-label="WhatsApp">WA</a>

      <section className="interlude" id="in-between">
        <div className="interlude-image"><img src={photos[20]} alt="Wedding detail" /></div>
        <div className="interlude-copy"><span>04 / THE IN-BETWEEN</span><h2>The photographs<br />you didn't know<br /><i>you needed.</i></h2><p>Between the rituals and portraits are hundreds of tiny stories. That's where we like to be.</p></div>
      </section>

      <section className="films" id="films" data-section="films">
        <div className="films-head"><span className="section-index">05 / MOVING STORIES</span><h2>Keep it<br /><i>moving.</i></h2><p>Because some memories sound like laughter<br />and move exactly like this.</p></div>
        <div className="film-stack">
          {films.map((film, i) => (
            <button className="film-card" key={film.src} onClick={() => setLightbox({ film })}>
              <div className="film-media">
  <img
    src={film.poster}
    alt=""
    onError={(e) => {
      console.error('Film poster failed to load:', film.poster)
      e.currentTarget.style.display = 'none'
      e.currentTarget.nextElementSibling?.classList.add('is-visible')
    }}
  />
  <div className="film-fallback" aria-hidden="true">PHOTOGRAPH UNAVAILABLE</div>
</div>
              <div className="film-info"><span>0{i + 1}</span><div><h3>{film.title}</h3><p>{film.meta}</p></div><b>PLAY ↗</b></div>
            </button>
          ))}
        </div>
      </section>

      <section className="process" id="process">
        <div className="section-index">06 / THE PROCESS</div>
        <div className="process-body-group">
          <div className="process-intro"><span>NO FORMULAS. JUST A GOOD WAY OF WORKING.</span><h2>From the first<br /><i>hello</i> to the<br />final frame.</h2></div>
          <div className="process-list">
            <div><span>01</span><h3>GET IN TOUCH</h3><p>Tell us your date, place and what matters to you. We’ll take it from there.</p></div>
            <div><span>02</span><h3>MAKE A PLAN</h3><p>We talk through the day, the people and the moments you never want to miss.</p></div>
            <div><span>03</span><h3>LIVE THE DAY</h3><p>You enjoy it. We stay close enough to notice everything worth keeping.</p></div>
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <div className="section-index">06 / WHAT WE DO</div>
        <div className="service-list-group">
          <div><span>01</span><h3>WEDDINGS</h3><p>Full-day coverage built around the rhythm of your celebration.</p><a href="#contact">VIEW EXPERIENCE →</a></div>
          <div><span>02</span><h3>PRE-WEDDINGS</h3><p>Unhurried photographs somewhere that feels like the two of you.</p><a href="#contact">START A CONVERSATION →</a></div>
          <div><span>03</span><h3>FILMS</h3><p>Cinematic moving images that bring voices, music and atmosphere back.</p><a href="#films">WATCH FILMS →</a></div>
        </div>
      </section>

      <section className="availability" id="availability">
  <div className="availability-heading"><span>07 / AVAILABILITY</span><h2>Your date<br /><i>matters.</i></h2><div className="availability-photo"><img src={photos[26]} alt="Wedding moment" /></div></div>
  <div className="availability-copy"><p>Dates are limited so every story gets the attention it deserves.</p><a href="#contact">CHECK YOUR DATE →</a></div>
</section>

      <section className="closing" id="closing">
        <div className="closing-image"><img src={photos[26]} alt="Couple portrait" /></div>
        <div className="closing-copy"><span>07 / YOUR STORY</span><h2>Your day.<br />Your people.<br /><i>Your photographs.</i></h2><p>Available for weddings and intimate celebrations across Karnataka and destination locations.</p><a href="#contact">CHECK YOUR DATE ↗</a></div>
      </section>

      <footer className="footer" id="contact">
        <div className="footer-top"><span>UTTARA KARNATAKA PHOTOGRAPHY</span><span>EST. 2015 / KARNATAKA, INDIA</span></div>
        <div className="footer-main"><div><p className="big">Let's make<br /><i>something real.</i></p><div className="contact-meta"><a className="contact-email" href="mailto:hello@uttarakarnatakaphotography.com">hello@uttarakarnatakaphotography.com →</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM →</a><span>AVAILABLE FOR 2027 DATES</span></div></div><form onSubmit={e => e.preventDefault()}><input placeholder="YOUR NAME" required /><input placeholder="EMAIL" type="email" required /><input placeholder="WEDDING DATE" type="date" /><input placeholder="LOCATION" /><textarea placeholder="TELL US A LITTLE ABOUT YOUR DAY" /><button>SEND ENQUIRY →</button></form></div>
        <div className="footer-bottom"><span>© 2026 UKP</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM →</a><span>BACK TO TOP ↑</span></div>
      </footer>

      {lightbox !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setLightbox(null)}>
          <button className="close" onClick={() => setLightbox(null)} aria-label="Close viewer">CLOSE ×</button>
          {typeof lightbox === 'object' ? (
            <video className="lightbox-media" src={lightbox.film.src} poster={lightbox.film.poster} controls autoPlay playsInline onClick={e => e.stopPropagation()} />
          ) : (
            <>
              <button className="viewer-arrow viewer-prev" onClick={e => { e.stopPropagation(); setLightbox((lightbox - 1 + photos.length) % photos.length) }} aria-label="Previous photograph">←</button>
              <figure className="viewer-frame" onClick={e => e.stopPropagation()}>
                <img className="lightbox-media" src={photos[lightbox]} alt="" />
                <figcaption><span>{String(lightbox + 1).padStart(2, '0')}</span><span>{String(lightbox + 1).padStart(2, '0')} / {photos.length}</span></figcaption>
              </figure>
              <button className="viewer-arrow viewer-next" onClick={e => { e.stopPropagation(); setLightbox((lightbox + 1) % photos.length) }} aria-label="Next photograph">→</button>
            </>
          )}
        </div>
      )}
    </main>
  )
}
