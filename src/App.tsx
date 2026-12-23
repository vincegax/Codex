import { useEffect, useState, type FormEvent } from 'react'
import DeliveryJourney from './Journey'

type BookingDetails = {
  name: string
  email: string
  phone: string
  from: string
  to: string
  parcel: string
  pickup: string
  notes: string
}

const services = [
  { number: '01', title: 'Door to door', copy: 'A seamless pickup and dropoff service, built around your schedule.' },
  { number: '02', title: 'Business freight', copy: 'Dependable movement for stock, supplies, and everything in between.' },
  { number: '03', title: 'Express delivery', copy: 'When every hour matters, we keep your delivery moving.' },
]

function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 20 20" fill="none"><path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || layers.length === 0) return

    let frame = 0
    const moveLayers = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const scrollY = window.scrollY
        layers.forEach((layer) => {
          const speed = Number(layer.dataset.parallax ?? 0.1)
          layer.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`
        })
      })
    }

    moveLayers()
    window.addEventListener('scroll', moveLayers, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', moveLayers)
    }
  }, [])

  const handleBooking = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const details = Object.fromEntries(formData.entries()) as Record<keyof BookingDetails, string>
    const body = [
      'Hello Vii Xpress,',
      '',
      'I would like to request a delivery booking / quote.',
      '',
      `Name: ${details.name}`,
      `Email: ${details.email}`,
      `Phone: ${details.phone}`,
      `Pickup location: ${details.from}`,
      `Destination: ${details.to}`,
      `Shipment type: ${details.parcel}`,
      `Preferred pickup date: ${details.pickup || 'Flexible'}`,
      `Additional details: ${details.notes || 'None'}`,
    ].join('\n')
    const subject = `Delivery booking request — ${details.from} to ${details.to}`
    window.location.href = `mailto:sales@viixpress.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Vii Xpress home" onClick={closeMenu}>
          <img className="brand-logo" src="/viixpress-logo.png" alt="" />
        </a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#services" onClick={closeMenu}>What we do</a>
          <a href="#story" onClick={closeMenu}>Our promise</a>
          <a href="#coverage" onClick={closeMenu}>Coverage</a>
          <a className="nav-book" href="#book" onClick={closeMenu}>Book a delivery <ArrowIcon /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> WORKING TOGETHER</p>
              <h1>Good things<br />are <em>going places.</em></h1>
              <p className="hero-lede">Dedicated courier and B2B logistics across the UK. From the first mile to the last, we get your goods there on time and in one piece.</p>
              <div className="hero-actions">
                <a className="button button-dark" href="#book">Book a delivery <ArrowIcon /></a>
                <a className="text-link" href="#services">Discover Vii Xpress <span>↓</span></a>
              </div>
              <div className="hero-proof"><span className="proof-icon">✳</span><p><strong>Care in every mile.</strong><br />That’s the Vii Xpress promise.</p></div>
            </div>

            <div className="hero-art" aria-label="Illustration of a parcel ready for delivery" role="img">
              <div className="art-sun" data-parallax="0.055" />
              <div className="art-orbit orbit-one" data-parallax="-0.035" />
              <div className="art-orbit orbit-two" data-parallax="0.025" />
              <div className="art-label label-one" data-parallax="0.07"><span>ON THE MOVE</span><i>↗</i></div>
              <div className="art-label label-two" data-parallax="-0.05"><i>✳</i><span>HANDLED WITH CARE</span></div>
              <div className="parcel-shadow" data-parallax="0.09" />
              <div className="parcel" data-parallax="0.1">
                <div className="parcel-top" />
                <div className="parcel-front"><span className="tape" /><span className="parcel-stamp">Vii<br />Xpress</span><span className="parcel-route">THIS WAY<br /><b>↑ ↑</b></span></div>
                <div className="parcel-side"><span className="side-line" /><span className="side-line short" /></div>
              </div>
              <div className="art-ground" />
              <p className="art-caption">A little care goes a long way.</p>
              <span className="art-index">01 — EVERYWHERE</span>
            </div>
          </div>
          <div className="hero-bottom"><span>IN MOTION SINCE DAY ONE</span><span className="scroll-note">SCROLL TO EXPLORE <b>↓</b></span><span>DELIVERY THROUGHOUT THE UK <i>✳</i></span></div>
        </section>

        <DeliveryJourney />

        <section className="intro-strip" id="story">
          <div className="intro-mark">✳</div>
          <p>We believe a delivery is more than a box moving from A to B. <strong>It’s a promise, kept.</strong></p>
          <span className="intro-aside">TIMELY AND INTACT<br />ALWAYS.</span>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-heading">
            <div><p className="eyebrow"><span className="eyebrow-line" /> WHAT WE DO</p><h2>Moving you<br /><em>forward.</em></h2></div>
            <p className="section-lede">Every shipment has somewhere important to be. We make sure it gets there — safely, smoothly, and without the runaround.</p>
          </div>
          <div className="service-grid">
            {services.map((service) => <article className="service-card" key={service.number}>
              <div className="service-card-top"><span>{service.number}</span><span className="service-arrow"><ArrowIcon /></span></div>
              <div className="service-icon" aria-hidden="true">{service.number === '01' ? '↗' : service.number === '02' ? '▧' : '✳'}</div>
              <h3>{service.title}</h3><p>{service.copy}</p>
            </article>)}
          </div>
        </section>

        <section className="coverage" id="coverage">
          <div className="coverage-art" aria-hidden="true">
            <div className="map-ring ring-a" /><div className="map-ring ring-b" /><div className="map-ring ring-c" />
            <div className="map-route route-a" /><div className="map-route route-b" />
            <span className="map-pin pin-a">✳</span><span className="map-pin pin-b">✳</span><span className="map-pin pin-c">✳</span>
            <span className="map-caption cap-a">NORTH</span><span className="map-caption cap-b">SOUTH</span><span className="map-caption cap-c">EVERYWHERE</span>
            <div className="coverage-stamp"><span>Vii</span><b>NATIONWIDE<br />NETWORK</b></div>
          </div>
          <div className="coverage-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> BIG DISTANCES. PERSONAL SERVICE.</p>
            <h2>Near or far,<br /><em>we’re there.</em></h2>
            <p>From busy city streets to destinations across the UK, our dedicated courier network keeps deliveries moving. We provide delivery throughout the UK and B2B logistics with personal service at every step.</p>
            <a className="button button-cream" href="#book">Plan your delivery <ArrowIcon /></a>
          </div>
          <span className="coverage-coordinate">01° 17′ N &nbsp; 103° 51′ E</span>
        </section>

        <section className="promise section-pad">
          <div className="promise-heading"><p className="eyebrow"><span className="eyebrow-line" /> THE VII DIFFERENCE</p><h2>Small details.<br /><em>Big difference.</em></h2></div>
          <div className="promise-list">
            <article><span>01</span><div><h3>On time means on time.</h3><p>We respect your deadlines and keep you informed from pickup to delivery.</p></div><b>↗</b></article>
            <article><span>02</span><div><h3>Handled like our own.</h3><p>Every parcel gets the care and attention it deserves, all the way through.</p></div><b>↗</b></article>
            <article><span>03</span><div><h3>People, not tracking numbers.</h3><p>Real support from a team that’s here to help you get things moving.</p></div><b>↗</b></article>
          </div>
        </section>

        <section className="booking section-pad" id="book">
          <div className="booking-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> LET’S GET IT MOVING</p>
            <h2>Ready when<br /><em>you are.</em></h2>
            <p>Tell us a little about your delivery. Our team will help with the rest.</p>
            <div className="booking-contact"><span className="contact-icon">✉</span><div><small>PREFER EMAIL?</small><a href="mailto:sales@viixpress.com">sales@viixpress.com</a></div></div>
            <div className="booking-note"><span>✳</span> Delivery throughout the UK. Personal attention.</div>
          </div>
          <div className="booking-form-wrap">
            {sent && <div className="form-notice" role="status">Your email app should open with your booking request ready to send. If it didn’t, email us at <a href="mailto:sales@viixpress.com">sales@viixpress.com</a>.</div>}
            <form className="booking-form" onSubmit={handleBooking}>
              <div className="form-heading"><span>01 / BOOKING DETAILS</span><span>ALL FIELDS MARKED * REQUIRED</span></div>
              <div className="form-row">
                <label>Your name *<input name="name" autoComplete="name" placeholder="Name" required /></label>
                <label>Email address *<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
              </div>
              <div className="form-row">
                <label>Phone number *<input name="phone" type="tel" autoComplete="tel" placeholder="+1 (555) 000-0000" required /></label>
                <label>Shipment type<select name="parcel" defaultValue="Parcel"><option>Parcel</option><option>Business freight</option><option>Documents</option><option>Other</option></select></label>
              </div>
              <div className="form-row">
                <label>Pickup location *<input name="from" placeholder="City or postal code" required /></label>
                <label>Delivery destination *<input name="to" placeholder="City or postal code" required /></label>
              </div>
              <div className="form-row form-row-last">
                <label>Preferred pickup date<input name="pickup" type="date" /></label>
                <label>Anything else? <span className="optional">OPTIONAL</span><input name="notes" placeholder="Size, timing, special handling…" /></label>
              </div>
              <div className="form-submit-row"><p>We’ll follow up to confirm your details and timing.</p><button className="button button-dark" type="submit">Request a quote <ArrowIcon /></button></div>
              <p className="form-privacy">By submitting, your email app opens with these details addressed to our sales team. Nothing is sent until you press send.</p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top"><a className="brand footer-brand" href="#home" aria-label="Vii Xpress home"><img className="brand-logo" src="/viixpress-logo.png" alt="" /></a><p>Good things<br />are <em>going places.</em></p><a className="footer-email" href="mailto:sales@viixpress.com">sales@viixpress.com <ArrowIcon /></a></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} VII XPRESS. ALL RIGHTS RESERVED.</span><a href="#home">BACK TO TOP ↑</a><span>TIMELY AND INTACT <i>✳</i></span></div>
      </footer>
    </>
  )
}

export default App
