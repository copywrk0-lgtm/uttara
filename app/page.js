'use client'

import { useEffect, useState } from 'react'

const photos = Array.from({ length: 30 }, (_, i) => `/images/wedding_${String(i + 1).padStart(2, '0')}.webp`)

const galleryChapters = [
  {
    title: 'Weddings',
    note: 'CEREMONY / PEOPLE / THE DETAILS',
    items: [
      [0, '01 — The quiet before'], [1, '02 — Together'], [3, '03 — Getting ready'], [3, '04 — A shared glance'],
      [4, '05 — Mehendi'], [5, '06 — The bride'], [6, '07 — Bridal details'], [7, '08 — The two of you'], [8, '09 — After the ceremony']
    ]
  },
  {
    title: 'Portraits',
    note: 'PEOPLE / PLACE / PRESENCE',
    items: [
      [14, '15 — Portrait / I'], [15, '16 — Portrait / II'], [16, '17 — Portrait / III'], [17, '18 — Portrait / IV'],
      [18, '19 — Portrait / V'], [19, '20 — Portrait / VI'], [20, '21 — Portrait / VII'], [21, '22 — Portrait / VIII'],
      [22, '23 — Portrait / IX'], [23, '24 — Portrait / X']
    ]
  },
  {
    title: 'Pre-wedding',
    note: 'SLOW DAYS / OPEN AIR / TWO PEOPLE',
    items: [
      [26, '27 — Out in the open'], [27, '28 — An afternoon together'], [28, '29 — In the light']
    ]
  }
]

const films = [
  { title: 'A DAY IN MOTION', meta: 'Wedding film / 01', src: 'https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_135641.mp4', poster: photos[13] },
  { title: 'THE QUIET BEFORE', meta: 'Wedding film / 02', src: 'https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140017.mp4', poster: photos[1] },
  { title: 'AFTER THE VOWS', meta: 'Wedding film / 03', src: 'https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140203.mp4', poster: photos[2] },
]

export default function Home() {
  const [menu, setMenu] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const [progress, setProgress] = useState(0)
  const [activeSection, setActiveSection] = useState('WORK')

  useEffect(() => {
    document.body.style.overflow = lightbox !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightbox])

  useEffect(() => {
    if (lightbox === null) return
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setLightbox(null)
      if (typeof lightbox === 'number') {
        if (event.key === 'ArrowRight') setLightbox((lightbox + 1) % photos.length)
        if (event.key === 'ArrowLeft') setLightbox((lightbox - 1 + photos.length) % photos.length)
      }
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

        const lenis = new Lenis({ smoothWheel: true, lerp: 0.085 })
        let rafId
        const raf = (time) => { lenis.raf(time * 1000); rafId = requestAnimationFrame(raf) }
        rafId = requestAnimationFrame(raf)

        const ctx = gsap.context(() => {
          gsap.fromTo('.hero h1', { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1.15, stagger: 0.1, ease: 'power4.out', delay: 0.1 })
          const heroPhotos = gsap.utils.toArray('.hero-photo')
          gsap.fromTo(heroPhotos, { y: -28, opacity: 0 }, { y: 0, opacity: 1, duration: 1.15, stagger: 0.14, ease: 'power3.out', delay: 0.15 })

          heroPhotos.forEach((photo, index) => {
            const depth = [8, 14, 20][index]
            photo.addEventListener('pointermove', (event) => {
              const rect = photo.getBoundingClientRect()
              const nx = ((event.clientX - rect.left) / rect.width - 0.5) * depth
              const ny = ((event.clientY - rect.top) / rect.height - 0.5) * depth
              gsap.to(photo, { x: nx, y: ny, duration: 0.6, overwrite: true })
            })
          })

          gsap.utils.toArray('.gallery-item').forEach((item, index) => {
            const img = item.querySelector('img')
            gsap.fromTo(item, { clipPath: 'inset(100% 0 0 0)' }, {
              clipPath: 'inset(0% 0 0 0)', duration: 1.1, ease: 'power3.inOut',
              scrollTrigger: { trigger: item, start: 'top 88%', once: true }
            })
            gsap.fromTo(img, { scale: 1.15 }, {
              scale: 1, duration: 1.35, ease: 'power3.out',
              scrollTrigger: { trigger: item, start: 'top 88%', once: true }
            })
            gsap.to(img, {
              y: index % 4 === 0 ? -40 : index % 4 === 1 ? 24 : index % 4 === 2 ? -18 : 32,
              scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: 1.5 }
            })
          })

          const ticker = document.querySelector('.ticker div')
          if (ticker) {
            const tween = gsap.to(ticker, { xPercent: -35, duration: 42, ease: 'none', repeat: -1 })
            ticker.addEventListener('mouseenter', () => tween.timeScale(0))
            ticker.addEventListener('mouseleave', () => tween.timeScale(1))
          }
        })
        cleanup = () => { ctx.revert(); lenis.destroy(); cancelAnimationFrame(rafId) }
      } catch (error) {
        console.error('Motion setup failed:', error)
      }
    }
    loadMotion()
    return () => { cancelled = true; cleanup() }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max ? window.scrollY / max : 0)
      const ids = ['work','films','about','contact']
      const current = ids.find(id => {
        const el = document.getElementById(id)
        return el && el.getBoundingClientRect().top < window.innerHeight * 0.45
      })
      if (current) setActiveSection(current === 'work' ? 'WORK' : current.toUpperCase())
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <main>
      <div className="progress" style={{ transform: `scaleX(${progress})` }} />
      <div className="cursor-dot" />
      <div className="loader">
        <span>UKP / 001</span>
        <div className="loader-name">UTTARA<br /><i>KARNATAKA</i></div>
        <span>PHOTOGRAPHY / FILMS</span>
      </div>

      <header className="nav">
        <a className="brand" href="#top">UKP<span>UTTARA KARNATAKA</span></a>
        <div className="nav-current">{activeSection}</div><div className={`nav-links ${menu ? 'open' : ''}`}>
          <a href="#work" onClick={() => setMenu(false)}>WORK</a>
          <a href="#films" onClick={() => setMenu(false)}>FILMS</a>
          <a href="#about" onClick={() => setMenu(false)}>ABOUT</a>
          <a href="#contact" onClick={() => setMenu(false)}>CONTACT</a>
        </div>
        <a className="nav-cta" href="#contact">CHECK AVAILABILITY →</a>
        <button className="menu-btn" onClick={() => setMenu(!menu)} aria-label="Menu"><span/><span/></button>
      </header>

      <section className="hero" id="top">
        <div className="hero-top"><span>WEDDING / PORTRAIT / FILM</span><span>KARNATAKA — INDIA</span></div>
        <div className="hero-title">
          <p className="eyebrow">01 / THE BEGINNING</p>
          <h1>Stories<br /><em>worth</em><br />remembering.</h1>
          <p className="hero-note">Photography for the loud celebrations,<br />the quiet glances and everything between.</p>
        </div>
        <div className="hero-orbit">
          <button className="hero-photo hero-photo-a" onClick={() => setLightbox(0)}><img src={photos[0]} alt="Wedding moment" /></button>
          <button className="hero-photo hero-photo-b" onClick={() => setLightbox(7)}><img src={photos[7]} alt="Wedding moment" /></button>
          <button className="hero-photo hero-photo-c" onClick={() => setLightbox(13)}><img src={photos[13]} alt="Wedding moment" /></button>
          <span className="orbit-copy">A collection of<br />real moments.</span>
        </div>
        <div className="hero-bottom"><span>SCROLL TO ENTER</span><span>↓</span><span>30 FRAMES / 03 FILMS</span></div>
      </section>

      <div className="ticker"><div>WEDDINGS ✦ PRE-WEDDINGS ✦ PORTRAITS ✦ FILMS ✦ STORIES ✦ WEDDINGS ✦ PRE-WEDDINGS ✦ PORTRAITS ✦ FILMS ✦ STORIES ✦</div></div>

      <section className="manifesto" id="about">
        <div className="section-index">02 / THE APPROACH</div>
        <div className="manifesto-copy">
          <p className="kicker">NOT JUST A RECORD OF THE DAY.</p>
          <h2 data-reveal="text">We want you to <i>feel</i> it again.</h2>
          <div className="manifesto-grid">
            <p>Years from now, the important photographs won't be the ones where everyone looked at the camera. They'll be the hand on your shoulder, your mother's face, the friend laughing too hard.</p>
            <p>We work quietly and intuitively — letting the day unfold instead of forcing it into a template. The result is honest, cinematic and unmistakably yours.</p>
          </div>
        </div>
      </section>

      <section className="gallery" id="work" data-section="gallery">
        <div className="gallery-head">
          <div><span className="section-index">03 / THE GALLERY</span><h2>Collected<br /><i>moments.</i></h2></div>
          <p>Thirty frames from the archive.<br />Open any photograph to enter.</p>
        </div>
        <div className="gallery-chapters">
          {galleryChapters.map((chapter, chapterIndex) => (
            <section className="gallery-chapter" key={chapter.title}>
              <div className="chapter-label">
                <span>{String(chapterIndex + 1).padStart(2, '0')}</span>
                <div><strong>{chapter.title}</strong><small>{chapter.note}</small></div>
              </div>
              <div className={`chapter-grid chapter-grid-${chapter.title.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
                {chapter.items.map(([photoIndex, caption], i) => (
                  <button
                    className={`gallery-item gallery-item-${i % 4}`}
                    key={photos[photoIndex]}
                    onClick={() => setLightbox(photoIndex)}
                  >
                    <img
                      data-parallax
                      src={photos[photoIndex]}
                      alt={caption.replace(/^\d+ — /, '')}
                      loading="lazy"
                      onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = photos[0] }}
                    />
                    <span>{caption}</span>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <section className="interlude" id="in-between">
        <div className="interlude-image"><img src={photos[20]} alt="Wedding detail" /></div>
        <div className="interlude-copy" data-reveal="heading"><span>04 / THE IN-BETWEEN</span><h2>The photographs<br />you didn't know<br /><i>you needed.</i></h2><p>Between the rituals and portraits are hundreds of tiny stories. That's where we like to be.</p></div>
      </section>

      <section className="films" id="films" data-section="films">
        <div className="films-head"><span className="section-index">05 / MOVING STORIES</span><h2>Keep it<br /><i>moving.</i></h2><p>Because some memories sound like laughter<br />and move exactly like this.</p></div>
        <div className="film-stack" data-reveal-group>
          {films.map((film, i) => (
            <button data-reveal="card" className="film-card" key={film.src} onClick={() => setLightbox({ film })}>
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
        <div className="process-body" data-reveal-group>
          <div className="process-intro"><span>NO FORMULAS. JUST A GOOD WAY OF WORKING.</span><h2>From the first<br /><i>hello</i> to the<br />final frame.</h2></div>
          <div className="process-list">
            <div data-reveal="row"><span>01</span><h3>GET IN TOUCH</h3><p>Tell us your date, place and what matters to you. We’ll take it from there.</p></div>
            <div data-reveal="row"><span>02</span><h3>MAKE A PLAN</h3><p>We talk through the day, the people and the moments you never want to miss.</p></div>
            <div data-reveal="row"><span>03</span><h3>LIVE THE DAY</h3><p>You enjoy it. We stay close enough to notice everything worth keeping.</p></div>
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <div className="section-index">06 / WHAT WE DO</div>
        <div className="service-list" data-reveal-group>
          <div data-reveal="row"><span>01</span><h3>WEDDINGS</h3><p>Full-day coverage built around the rhythm of your celebration.</p><a href="#contact">VIEW EXPERIENCE →</a></div>
          <div data-reveal="row"><span>02</span><h3>PRE-WEDDINGS</h3><p>Unhurried photographs somewhere that feels like the two of you.</p><a href="#contact">START A CONVERSATION →</a></div>
          <div data-reveal="row"><span>03</span><h3>FILMS</h3><p>Cinematic moving images that bring voices, music and atmosphere back.</p><a href="#films">WATCH FILMS →</a></div>
        </div>
      </section>

      <section className="availability" id="availability">
  <div className="availability-heading"><span>07 / AVAILABILITY</span><h2>Your date<br /><i>matters.</i></h2><div className="availability-photo"><img src={photos[26]} alt="Wedding moment" /></div></div>
  <div className="availability-copy"><p>Dates are limited so every story gets the attention it deserves.</p><a href="#contact">CHECK YOUR DATE →</a></div>
</section>

      <section className="closing" id="closing">
        <div className="closing-image"><img src={photos[26]} alt="Couple portrait" /></div>
        <div className="closing-copy" data-reveal="heading"><span>07 / YOUR STORY</span><h2>Your day.<br />Your people.<br /><i>Your photographs.</i></h2><p>Available for weddings and intimate celebrations across Karnataka and destination locations.</p><a href="#contact">CHECK YOUR DATE ↗</a></div>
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
