'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

const photos = Array.from({ length: 30 }, (_, i) => `/images/wedding_${String(i + 1).padStart(2, '0')}.webp`)
const cleanPhotos = [0,1,2,3,4,5,6,7,8,14,15,16,17,18,19,20,21,22,23,26,27,28]
const heroSlides = [14, 1, 15]
const galleryPhotos = [14,1,15,3,16,5,6,7,17,18,19,20,21,22]
const films = [
  { title: 'A DAY IN MOTION', meta: 'Wedding film / 01', src: 'https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_135641.mp4', poster: '/films/lotus.jpg' },
  { title: 'THE QUIET BEFORE', meta: 'Wedding film / 02', src: 'https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140017.mp4', poster: '/films/ambika.jpg' },
  { title: 'AFTER THE VOWS', meta: 'Wedding film / 03', src: 'https://tuxuemcqmhlcziqf.public.blob.vercel-storage.com/VN20261130_140203.mp4', poster: '/films/tabby.jpg' },
]

export default function Home() {
  const [menu, setMenu] = useState(false)
  const [lightbox, setLightbox] = useState(null)
  const [heroSlide, setHeroSlide] = useState(0)
  const heroRef = useRef(null)
  const [coverageActive, setCoverageActive] = useState(0)
  const [formState, setFormState] = useState('idle')

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduceMotion.matches) return

    const preload = heroSlides.slice(1).map((photoIndex) => {
      const image = new window.Image()
      image.decoding = 'async'
      image.src = photos[photoIndex]
      return image
    })

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        setHeroSlide((value) => (value + 1) % heroSlides.length)
      }
    }, 5000)

    const onVisibilityChange = () => {
      if (document.hidden) return
      setHeroSlide((value) => value % heroSlides.length)
    }

    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      preload.forEach((image) => { image.src = '' })
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.add('js')
    return () => document.documentElement.classList.remove('js')
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    document.documentElement.classList.add('motion-ready')

    const revealItems = Array.from(document.querySelectorAll('[data-motion-reveal]'))
    const headings = Array.from(document.querySelectorAll('[data-motion-heading]'))
    const lines = Array.from(document.querySelectorAll('[data-motion-lines]'))
    const cards = Array.from(document.querySelectorAll('.remember-card'))

    const observer = new IntersectionObserver((entries) => {
      const visibleCards = entries
        .filter((entry) => entry.target.classList.contains('remember-card') && entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

      if (visibleCards) {
        const index = cards.indexOf(visibleCards.target)
        if (index >= 0) setCoverageActive(index)
      }

      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        if (!entry.target.classList.contains('remember-card')) observer.unobserve(entry.target)
      })
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' })

    revealItems.forEach((item) => observer.observe(item))
    headings.forEach((heading) => observer.observe(heading))
    lines.forEach((line) => observer.observe(line))
    cards.forEach((card) => observer.observe(card))

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('motion-ready')
    }
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.innerWidth < 900) return

    const photos = Array.from(document.querySelectorAll('.remember-image img[data-parallax]'))
    if (!photos.length) return

    let frame = 0
    const update = () => {
      frame = 0
      photos.forEach((image) => {
        const rect = image.parentElement.getBoundingClientRect()
        const progress = (window.innerHeight / 2 - (rect.top + rect.height / 2)) / Math.max(window.innerHeight, rect.height)
        const offset = Math.max(-20, Math.min(20, progress * 40))
        image.style.setProperty('--parallax-y', `${offset.toFixed(2)}px`)
      })
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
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



  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'LocalBusiness',
            name: 'UK Photography',
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Maski',
              addressRegion: 'Karnataka',
              postalCode: '584124',
              addressCountry: 'India'
            },
            hasMap: 'https://www.google.com/maps/search/?api=1&query=XM44%2B6GR%20Maski%20Karnataka%20584124'
          })
        }}
      />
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

      <section className="ukp-hero" id="top" ref={heroRef}>
        <div className="hero-slides" aria-label="Wedding photography highlights">
          {heroSlides.map((photoIndex, index) => (
            <div className={`hero-slide ${heroSlide === index ? 'is-active' : ''}`} key={photoIndex}>
              <Image src={photos[photoIndex]} alt="Wedding photography by Uttara Karnataka Photography" width={2400} height={1600} priority sizes="100vw" />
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
          <figure className="intro-photo intro-photo-a" data-motion-reveal="photo"><Image src={photos[0]} alt="Wedding portrait" width={1200} height={1500} sizes="(max-width: 800px) 80vw, 38vw" loading="lazy" /></figure>
          <figure className="intro-photo intro-photo-b" data-motion-reveal="photo"><Image src={photos[7]} alt="Wedding couple" width={1200} height={1500} sizes="(max-width: 800px) 80vw, 38vw" loading="lazy" /></figure>
        </div>
        <div className="intro-copy">
          <p className="eyebrow">01 / THE APPROACH</p>
          <div className="heading-mask"><h2 data-motion-heading>Every wedding is a story.<br /><em>We photograph yours.</em></h2></div>
          <p className="intro-body">We work quietly, observe closely and make photographs that feel like you — the grand gestures, the small glances and everything in between.</p>
        </div>
      </section>

      <section className="ukp-gallery" id="gallery">
        <div className="gallery-title">
          <div><p className="eyebrow">02 / THE ARCHIVE</p><div className="heading-mask"><h2 className="gallery-display-heading" data-motion-heading>Moments we've <em>captured.</em></h2></div></div>
          <p className="gallery-description">A selection of real celebrations, portraits and quiet in-between moments from the UKP archive.</p>
        </div>
        <div className="gallery-wrap">
          <div className="gallery-rule" />
          <div className="masonry-grid">
            {galleryPhotos.slice(0,15).map((photoIndex, index) => (
              <button className={`masonry-item masonry-${index % 3}`} data-motion-reveal="photo" key={photoIndex} onClick={() => setLightbox(photoIndex)}>
                <Image src={photos[photoIndex]} alt={`Wedding photograph ${index + 1}`} width={1600} height={1200} sizes="(max-width: 800px) 100vw, 33vw" loading="lazy" />
                <span>{String(index + 1).padStart(2,'0')} — {index % 3 === 0 ? 'Wedding' : index % 3 === 1 ? 'Portrait' : 'The in-between'}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="portfolio-links">
          <a href="#gallery">Wedding portfolio <span>→</span></a>
          <a href="#contact">Pre-wedding portfolio <span>→</span></a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">More on Instagram <span>↗</span></a>
        </div>
      </section>

      <a className="whatsapp-float" href="https://wa.me/" target="_blank" rel="noreferrer" aria-label="WhatsApp">
  <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M27.5 4.6A14.4 14.4 0 0 0 4.8 21.9L3 28.7l7-1.8a14.4 14.4 0 0 0 17.5-22.3ZM16 27a11.9 11.9 0 0 1-6.1-1.7l-.4-.2-4.1 1.1 1.1-4-.3-.4A11.9 11.9 0 1 1 16 27Zm6.5-8.9c-.4-.2-2.4-1.2-2.8-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.2 1.5-.2.3-.5.3-.9.1-2.4-1.2-4-2.2-5.6-5-.4-.7.4-.7 1.1-2.3.1-.3 0-.6-.1-.8-.1-.2-.9-2.1-1.2-2.9-.3-.8-.6-.7-.9-.7h-.8c-.3 0-.7.1-1 .5-.3.4-1.3 1.3-1.3 3.2s1.3 3.7 1.5 4c.2.3 2.5 3.9 6 5.4 2.2 1 3 1.1 4.1.9.7-.1 2.4-1 2.8-1.9.4-.9.4-1.7.3-1.9-.1-.2-.3-.3-.7-.5Z"/></svg>
</a>

      <section className="interlude" id="in-between">
        <div className="interlude-image" data-motion-reveal="photo"><Image src={photos[20]} alt="Wedding detail" width={1800} height={1200} sizes="100vw" loading="lazy" /></div>
        <div className="interlude-copy"><span>THE IN-BETWEEN</span><h2>The photographs<br />you didn't know<br /><i>you needed.</i></h2><p>Between the rituals and portraits are hundreds of tiny stories. That's where we like to be.</p></div>
      </section>

      <section className="films" id="films" data-section="films">
        <div className="films-head"><span className="section-index">04 / MOVING STORIES</span><h2 data-motion-heading>Keep it<br /><i>moving.</i></h2><p>Because some memories sound like laughter<br />and move exactly like this.</p></div>
        <div className="film-stack">
          {films.map((film, i) => (
            <button className="film-card" key={film.src} onClick={() => setLightbox({ film })}>
              <div className="film-media" data-motion-reveal="photo">
  <Image
    src={film.poster}
    alt=""
    width={1920}
    height={1080}
    sizes="(max-width: 800px) 100vw, 66vw"
    loading="eager"
    quality={90}
  />
</div>
              <div className="film-info"><span>0{i + 1}</span><div><h3>{film.title}</h3><p>{film.meta}</p></div><b>PLAY ↗</b></div>
            </button>
          ))}
        </div>
      </section>

      <section className="process" id="process">
        <div className="section-index">05 / THE PROCESS</div>
        <div className="process-body-group">
          <div className="process-intro"><span>NO FORMULAS. JUST A GOOD WAY OF WORKING.</span><h2 data-motion-heading>From the first<br /><i>hello</i> to the<br />final frame.</h2></div>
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
          <div><span>01</span><h3 data-motion-heading>WEDDINGS</h3><p>Full-day coverage built around the rhythm of your celebration.</p><a href="#contact-form">VIEW EXPERIENCE →</a></div>
          <div><span>02</span><h3 data-motion-heading>PRE-WEDDINGS</h3><p>Unhurried photographs somewhere that feels like the two of you.</p><a href="#contact-form">START A CONVERSATION →</a></div>
          <div><span>03</span><h3 data-motion-heading>FILMS</h3><p>Cinematic moving images that bring voices, music and atmosphere back.</p><a href="#films">WATCH FILMS →</a></div>
        </div>
      </section>

      <section className="availability" id="availability">
  <div className="availability-copy">
    <span>07 / AVAILABILITY</span>
    <h2 data-motion-heading>Your date<br /><i>matters.</i></h2>
    <p>Dates are limited so every story gets the attention it deserves.</p>
    <a href="#contact-form">CHECK YOUR DATE →</a>
  </div>
  <div className="availability-photo">
    <Image src={photos[26]} alt="Wedding moment" width={1200} height={900} sizes="(max-width: 800px) 100vw, 50vw" loading="lazy" />
  </div>
</section>

      <section className="packages remember-section" id="packages">
        <div className="section-index">08 / COVERAGE</div>
        <div className="remember-layout">
          <div className="remember-sticky">
            <p className="eyebrow">COVERAGE, YOUR WAY</p>
            <div className="heading-mask"><h2 data-motion-heading>Choose the way<br /><i className="coverage-lines" data-motion-lines><span>you want</span><span>to remember.</span></i></h2></div>
            <p>Every celebration is different. We build coverage around your day, your people and the moments that matter.</p>
            <a className="remember-cta" href="#availability">CHECK AVAILABILITY →</a>
            <div className="remember-counter" aria-live="polite"><span>{String(coverageActive + 1).padStart(2, '0')}</span> / 03</div>
          </div>
          <div className="remember-cards">
            <article className={`remember-card ${coverageActive === 0 ? 'is-active' : ''}`}>
              <div className="remember-image" data-motion-reveal="photo"><Image data-parallax src={photos[14]} alt="Wedding celebration" width={1400} height={1050} sizes="(max-width: 900px) 100vw, 48vw" loading="lazy" /></div>
              <div className="remember-card-copy" data-motion-reveal="coverage-copy"><span>01 / ESSENTIAL</span><h3>Wedding coverage</h3><p>Thoughtful photography for the parts of the day you want held onto.</p><a href="#availability">CHECK AVAILABILITY →</a></div>
            </article>
            <article className={`remember-card ${coverageActive === 1 ? 'is-active' : ''}`}>
              <div className="remember-image"><Image data-parallax src={photos[15]} alt="Wedding portrait" width={1400} height={1050} sizes="(max-width: 900px) 100vw, 48vw" loading="lazy" /></div>
              <div className="remember-card-copy"><span>02 / FULL STORY</span><h3>Wedding + film</h3><p>Still photographs paired with a cinematic record of voices, movement and atmosphere.</p><a href="#availability">CHECK AVAILABILITY →</a></div>
            </article>
            <article className={`remember-card ${coverageActive === 2 ? 'is-active' : ''}`}>
              <div className="remember-image"><Image data-parallax src={photos[16]} alt="Wedding detail" width={1400} height={1050} sizes="(max-width: 900px) 100vw, 48vw" loading="lazy" /></div>
              <div className="remember-card-copy"><span>03 / DESTINATION</span><h3>Made for the journey</h3><p>Coverage for celebrations across Karnataka and destination locations.</p><a href="#availability">CHECK AVAILABILITY →</a></div>
            </article>
          </div>
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="section-index">09 / FAQ</div>
        <div className="faq-grid">
          <div><p className="eyebrow">GOOD TO KNOW</p><h2 data-motion-heading>Before we<br /><i>get started.</i></h2></div>
          <div className="faq-list">
            <details><summary>Where do you cover?</summary><p>We photograph weddings across Karnataka and can travel for destination celebrations.</p></details>
            <details><summary>How far in advance should we book?</summary><p>Popular dates can fill early, so reaching out as soon as you have your date is the safest move.</p></details>
            <details><summary>What's included?</summary><p>Your final collection is shaped around the coverage you choose. We'll walk you through the options before you book.</p></details>
            <details><summary>Do you shoot candid or traditional?</summary><p>Both. We stay observant and unobtrusive while making sure the important rituals and family photographs are covered.</p></details>
            <details><summary>When will we receive our photographs?</summary><p>Delivery timing depends on the collection and season. We'll confirm the expected timeline when you book.</p></details>
            <details><summary>Do you travel?</summary><p>Yes. Tell us where you're getting married and we'll work out the travel details with you.</p></details>
          </div>
        </div>
      </section>

      <section className="studio-section" id="studio">
        <div className="section-index">10 / VISIT</div>
        <div className="studio-grid">
          <div className="studio-photo" data-motion-reveal="photo">
            <Image
              src="/images/studio-maski.jpg"
              alt="UK Photography studio in Maski"
              width={1077}
              height={1460}
              sizes="(max-width: 900px) 100vw, 420px"
              loading="lazy"
              unoptimized
            />
          </div>
          <div className="studio-copy">
            <p className="eyebrow">COME BY WHEN YOU'RE READY</p>
            <div className="heading-mask">
              <h2 data-motion-heading>Visit our studio<br /><i>in Maski.</i></h2>
            </div>
            <p>Drop in to look through albums and plan your day in person. Please message us before you visit.</p>
            <address>
              <strong>UK Photography</strong>
              <span>XM44+6GR, Maski</span>
              <span>Karnataka 584124, India</span>
            </address>
            <div className="studio-links">
              <a href="https://www.google.com/maps/search/?api=1&query=XM44%2B6GR%20Maski%20Karnataka%20584124" target="_blank" rel="noreferrer">GET DIRECTIONS ↗</a>
              <a href="tel:+918660883238">CALL THE STUDIO ↗</a>
              <a href="#contact-form">CONTACT PAGE →</a>
            </div>
          </div>
        </div>
      </section>

      <section className="closing" id="closing">
        <div className="closing-image" data-motion-reveal="photo"><Image src={photos[26]} alt="Couple portrait" width={1800} height={1200} sizes="100vw" loading="lazy" /></div>
        <div className="closing-copy"><span>YOUR STORY</span><h2 data-motion-heading>Let's tell<br /><i>your story.</i></h2><p>Available for weddings and intimate celebrations across Karnataka and destination locations.</p><a className="accent-button" href="#contact">CHECK YOUR DATE ↗</a></div>
      </section>

      <section className="contact-section" id="contact-form">
        <div className="section-index">ENQUIRE</div>
        <div className="contact-grid">
          <div className="contact-copy">
            <p className="eyebrow">LET'S TALK ABOUT YOUR DAY</p>
            <h2 data-motion-heading>Tell us<br /><i>everything.</i></h2>
            <p>Share your date, location and a little about what you're planning. We'll get back to you with availability and the next steps.</p>
            
          </div>
          <form className="enquiry-form" onSubmit={async (e) => {
              e.preventDefault()
              setFormState('sending')
              try {
                const form = new FormData(e.currentTarget)
                const payload = Object.fromEntries(form.entries())
                const response = await fetch('/api/enquiry', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify(payload),
                })
                if (!response.ok) throw new Error('Enquiry failed')
                e.currentTarget.reset()
                setFormState('sent')
              } catch (error) {
                console.error('Enquiry submission failed:', error)
                setFormState('error')
              }
            }}>
            <label>YOUR NAME<input name="name" type="text" required /></label>
            <label>EMAIL<input name="email" type="email" required /></label>
            <label>WEDDING DATE<input name="date" type="text" inputMode="numeric" placeholder="dd/mm/yyyy" pattern="\\d{2}/\\d{2}/\\d{4}" maxLength="10" autoComplete="off" /></label>
            <label>LOCATION<input name="location" type="text" /></label>
            <label className="full">MESSAGE<textarea name="message" rows="5" /></label>
            <button className="accent-button" type="submit" disabled={formState === 'sending'}>{formState === 'sending' ? 'SENDING…' : 'SEND ENQUIRY →'}</button>
            {formState === 'sent' && <p className="form-status success" role="status">Thanks — your enquiry has been sent.</p>}
            {formState === 'error' && <p className="form-status error" role="alert">We couldn't send that just now. Please email us directly.</p>}
          </form>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="footer-top"><span>UTTARA KARNATAKA PHOTOGRAPHY</span><span>KARNATAKA, INDIA</span></div>
        <div className="footer-main">
          <div className="footer-brand"><p className="big">Let's make<br /><i>something real.</i></p></div>
          <div><span className="footer-label">EXPLORE</span><a href="#gallery">WORK →</a><a href="#films">FILMS →</a><a href="#about">ABOUT →</a></div>
          <div><span className="footer-label">STUDIO</span><a href="https://www.google.com/maps/search/?api=1&query=XM44%2B6GR%20Maski%20Karnataka%20584124" target="_blank" rel="noreferrer">XM44+6GR, MASKI, KARNATAKA 584124, INDIA ↗</a><span>WEDDINGS / PORTRAITS / FILMS</span></div>
          <div><span className="footer-label">SOCIAL</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a href="#contact">ENQUIRE ↗</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 UKP</span><span>UTTARA KARNATAKA</span><a href="#top">BACK TO TOP ↑</a></div>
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
                <Image className="lightbox-media" src={photos[lightbox]} alt="" width={2400} height={1600} sizes="100vw" />
                <figcaption><span>{String(lightbox + 1).padStart(2, '0')}</span><span>{String(lightbox + 1).padStart(2, '0')} / {photos.length}</span></figcaption>
              </figure>
              <button className="viewer-arrow viewer-next" onClick={e => { e.stopPropagation(); setLightbox((lightbox + 1) % photos.length) }} aria-label="Next photograph">→</button>
            </>
          )}
        </div>
      )}
    </main>
    </>
  )
}
