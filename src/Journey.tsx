import { useEffect, useRef, useState } from 'react'
import './journey.css'

const chapters = [
  { title: 'The van arrives.', detail: 'A Vii Xpress van pulls in and parks, ready for loading.' },
  { title: 'The back doors open.', detail: 'The loading space is ready for your shipment.' },
  { title: 'The package goes aboard.', detail: 'A forklift carries the secured pallet into the van.' },
  { title: 'The forklift backs away.', detail: 'The package is in. The forklift reverses and the van is secured.' },
  { title: 'The van sets off.', detail: 'With the doors closed, the van drives off to make its delivery.' },
]

const progressBetween = (value: number, start: number, end: number) =>
  Math.max(0, Math.min(1, (value - start) / (end - start)))

const easeProgress = (value: number) => value * value * (3 - 2 * value)

function DeliveryScene() {
  return (
    <svg className="journey-scene-art" viewBox="0 0 1000 480" role="img" aria-label="A Vii Xpress van arrives, opens its rear doors, receives a pallet from a forklift, closes its doors, and drives away">
      <defs>
        <linearGradient id="vanBody" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#f8f8f6" />
          <stop offset="1" stopColor="#e4e0e9" />
        </linearGradient>
        <linearGradient id="road" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#493b50" />
          <stop offset="1" stopColor="#302834" />
        </linearGradient>
      </defs>
      <circle className="journey-sun" cx="746" cy="130" r="75" />
      <path className="journey-hill" d="M0 310 Q170 210 337 300 T690 279 T1000 273 V430 H0Z" />
      <path className="journey-ground" d="M0 352H1000V480H0Z" />
      <path className="journey-road" d="M0 392H1000V480H0Z" />
      <path className="journey-road-line" d="M0 438H1000" />

      <g className="journey-forklift">
        <path d="M142 326h90l23 25v38H125v-40z" fill="#775a94" />
        <path d="M151 326v-42h45v42" fill="#775a94" />
        <path d="M157 289h33v30h-33z" fill="#5a4d64" />
        <path d="M220 339h30v45h-30z" fill="#5f467a" />
        <path d="M125 385h130" stroke="#302834" strokeWidth="8" />
        <circle cx="153" cy="389" r="17" fill="#211c24" /><circle cx="226" cy="389" r="17" fill="#211c24" />
        <circle cx="153" cy="389" r="7" fill="#c8bdcf" /><circle cx="226" cy="389" r="7" fill="#c8bdcf" />
        <path d="M252 277v108M244 277h8M252 366h42" fill="none" stroke="#211c24" strokeWidth="7" strokeLinecap="round" />
        <path d="M252 366h113" fill="none" stroke="#211c24" strokeWidth="6" strokeLinecap="round" />
        <path d="M252 268v-9M252 259h11" stroke="#211c24" strokeWidth="5" strokeLinecap="round" />
        <circle cx="208" cy="310" r="3" fill="#f8f8f6" />
        <g className="journey-forklift-payload">
          <path d="M260 322h100v18H260z" fill="#a4774d" />
          <path d="M270 319v24m25-24v24m25-24v24m25-24v24" stroke="#72583c" strokeWidth="3" />
          <path d="M270 263h80v59h-80z" fill="#bd8053" stroke="#8e5e3d" strokeWidth="1.5" />
          <path d="m270 263 23-15h80l-23 15z" fill="#d39a6b" stroke="#8e5e3d" strokeWidth="1.5" />
          <path d="M350 263h23v59h-23z" fill="#a96847" stroke="#8e5e3d" strokeWidth="1.5" />
          <path d="M282 255h80" stroke="#a96847" strokeWidth="1.5" />
          <path d="M270 268h80" stroke="#8e5e3d" strokeWidth="1.5" />
          <path d="m302 263 23-15h16l-23 15z" fill="#f4dcae" />
          <path d="M302 263v59" stroke="#f4dcae" strokeWidth="16" />
        </g>
      </g>

      <g className="journey-van">
        <ellipse cx="450" cy="378" rx="286" ry="20" fill="#211c24" opacity=".19" />
        <path d="M157 175q0-13 13-13h438q15 0 24 13l45 74v103H157z" fill="url(#vanBody)" />
        <path d="M632 176q5-13 20-13h106q17 0 24 17l26 71v101H632z" fill="#eeebf1" />
        <path d="M660 178h91l25 65H650z" fill="#766a80" />
        <path d="M667 184h34v52h-51zM709 184h36l20 52h-56z" fill="#d2c8dc" />
        <path d="M158 175h12v177h-12z" fill="#c9c3cf" />
        <path d="M159 239h434" stroke="#d4cfd8" strokeWidth="3" />
        <path d="M620 250v96" stroke="#d4cfd8" strokeWidth="3" />
        <path d="M785 285h12v24h-12z" fill="#522d7d" />
        <path d="M157 352h621v20H157z" fill="#776b80" />
        <circle cx="275" cy="369" r="38" fill="#211c24" /><circle cx="275" cy="369" r="17" fill="#c3bbc9" />
        <circle cx="697" cy="369" r="38" fill="#211c24" /><circle cx="697" cy="369" r="17" fill="#c3bbc9" />
        <path d="M260 369h30M682 369h30" stroke="#766a80" strokeWidth="4" />
        <image href="/viixpress-logo.png" x="310" y="247" width="180" height="62" preserveAspectRatio="xMidYMid meet" />
        <path d="M805 298h8" stroke="#363b32" strokeWidth="4" strokeLinecap="round" />

        <g className="journey-cargo">
          <path d="M150 322h103v17H150z" fill="#a4774d" />
          <path d="M160 317v26m23-26v26m23-26v26m23-26v26" stroke="#72583c" strokeWidth="3" />
          <path d="M162 259h82v63h-82z" fill="#bd8053" stroke="#8e5e3d" strokeWidth="1.5" />
          <path d="m162 259 25-16h82l-25 16z" fill="#d39a6b" stroke="#8e5e3d" strokeWidth="1.5" />
          <path d="M244 259h25v63h-25z" fill="#a96847" stroke="#8e5e3d" strokeWidth="1.5" />
          <path d="M175 251h82" stroke="#a96847" strokeWidth="1.5" />
          <path d="M162 264h82" stroke="#8e5e3d" strokeWidth="1.5" />
          <path d="m199 259 25-16h16l-25 16z" fill="#f4dcae" />
          <path d="M199 259v63" stroke="#f4dcae" strokeWidth="16" />
          <path d="M182 343h60" stroke="#f0e8d6" strokeWidth="2" strokeDasharray="5 5" />
        </g>

        <g className="journey-doors">
          <path className="journey-door journey-door-left" d="M157 177h34v172h-34z" fill="#d9d9cc" stroke="#b6b8aa" strokeWidth="3" />
          <path className="journey-door journey-door-right" d="M191 177h35v172h-35z" fill="#c6c8ba" stroke="#aeb0a2" strokeWidth="3" />
          <path d="M165 209h18v2h-18zm0 9h18v2h-18zm0 9h18v2h-18zm0 9h18v2h-18z" fill="#a1a394" />
        </g>
      </g>
      <text x="50" y="455" className="scene-caption">Vii Xpress · Timely and intact</text>
      <text x="835" y="455" textAnchor="end" className="scene-caption">DELIVERY THROUGHOUT THE UK</text>
    </svg>
  )
}

function DeliveryJourney() {
  const sectionRef = useRef<HTMLElement>(null)
  const [chapter, setChapter] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateProgress = () => {
      if (reducedMotion.matches) {
        section.style.setProperty('--journey-progress', '1')
        section.style.setProperty('--journey-door-left', '0deg')
        section.style.setProperty('--journey-door-right', '0deg')
        section.style.setProperty('--journey-cargo-x', '0px')
        section.style.setProperty('--journey-van-x', '0px')
        section.style.setProperty('--journey-cargo-opacity', '1')
        section.style.setProperty('--journey-forklift-x', '-730px')
        section.style.setProperty('--journey-forklift-opacity', '0')
        section.style.setProperty('--journey-forklift-payload-opacity', '0')
        setChapter(3)
        return
      }

      const bounds = section.getBoundingClientRect()
      const distance = Math.max(1, bounds.height - window.innerHeight)
      const progress = Math.max(0, Math.min(1, -bounds.top / distance))
      const vanProgress = easeProgress(progressBetween(progress, 0, 0.22))
      const vanDeparture = easeProgress(progressBetween(progress, 0.92, 1))
      const doorOpen = progress < 0.22
        ? 0
        : progress < 0.34
          ? easeProgress(progressBetween(progress, 0.22, 0.34))
          : progress < 0.85
            ? 1
            : 1 - easeProgress(progressBetween(progress, 0.85, 0.9))
      const forkliftApproach = easeProgress(progressBetween(progress, 0.34, 0.67))
      const forkliftRetreat = easeProgress(progressBetween(progress, 0.67, 0.84))
      const transferProgress = easeProgress(progressBetween(progress, 0.62, 0.67))
      const forkliftOpacity = easeProgress(progressBetween(progress, 0.32, 0.36))
        * (1 - easeProgress(progressBetween(progress, 0.82, 0.87)))
      const forkliftX = progress < 0.67
        ? -730 + forkliftApproach * 640
        : -90 - forkliftRetreat * 640

      section.style.setProperty('--journey-progress', String(progress))
      section.style.setProperty('--journey-van-x', `${-850 + vanProgress * 850 + vanDeparture * 1000}px`)
      section.style.setProperty('--journey-door-left', `${-72 * doorOpen}deg`)
      section.style.setProperty('--journey-door-right', `${72 * doorOpen}deg`)
      section.style.setProperty('--journey-cargo-x', '0px')
      section.style.setProperty('--journey-cargo-opacity', String(transferProgress))
      section.style.setProperty('--journey-forklift-x', `${forkliftX}px`)
      section.style.setProperty('--journey-forklift-opacity', String(forkliftOpacity))
      section.style.setProperty('--journey-forklift-payload-opacity', String(1 - transferProgress))

      const activeChapter = progress < 0.22 ? 0 : progress < 0.34 ? 1 : progress < 0.67 ? 2 : progress < 0.92 ? 3 : 4
      setChapter((current) => current === activeChapter ? current : activeChapter)
    }

    let frame = 0
    const requestUpdate = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(updateProgress)
    }

    updateProgress()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)
    reducedMotion.addEventListener('change', requestUpdate)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      reducedMotion.removeEventListener('change', requestUpdate)
    }
  }, [])

  return (
    <section className="delivery-journey" ref={sectionRef} aria-labelledby="journey-title">
      <div className="journey-sticky">
        <div className="journey-heading">
          <p className="eyebrow"><span className="eyebrow-line" /> A DELIVERY, EVERY STEP</p>
          <h2 id="journey-title">From our hands<br />to <em>your door.</em></h2>
        </div>
        <div className="journey-card" aria-live="polite" aria-atomic="true">
          <span className="journey-step">0{chapter + 1} / 0{chapters.length}</span>
          <h3>{chapters[chapter].title}</h3>
          <p>{chapters[chapter].detail}</p>
          <div className="journey-progress-dots" aria-hidden="true">
            {chapters.map((item, index) => <span className={index <= chapter ? 'is-active' : ''} key={item.title} />)}
          </div>
        </div>
        <div className="journey-company">
          <img className="journey-brand-logo" src="/viixpress-logo.png" alt="Vii Xpress, timely and intact" />
          <a href="#book">Plan your delivery <span aria-hidden="true">↗</span></a>
        </div>
        <div className="journey-art" aria-hidden="true"><DeliveryScene /></div>
        <span className="journey-scroll-cue">KEEP SCROLLING <span aria-hidden="true">↓</span></span>
      </div>
    </section>
  )
}

export default DeliveryJourney
