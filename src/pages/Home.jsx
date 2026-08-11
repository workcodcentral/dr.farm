import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useModal } from '../context/ModalContext'
import { useReveal } from '../hooks/useReveal'
import { useSEO } from '../hooks/useSEO'
import { testimonials } from '../data'
import Marquee from '../components/Marquee'
import WeldSeam from '../components/WeldSeam'
import styles from './Home.module.css'
import heroBg from '../assets/hero.png'
import aboutImg from '../assets/about.webp'

function gearPath(cx, cy, teeth, outerR, innerR, holeR) {
  const step = (Math.PI * 2) / teeth
  let d = ''
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step, a1 = a0 + step * 0.28, a2 = a0 + step * 0.5, a3 = a0 + step * 0.78
    const pt = (r, a) => `${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`
    d += (i === 0 ? 'M' : 'L') + `${pt(innerR,a0)} L${pt(outerR,a1)} L${pt(outerR,a2)} L${pt(innerR,a3)} `
  }
  d += `Z M ${(cx - holeR).toFixed(2)},${cy} A ${holeR},${holeR} 0 1,0 ${(cx + holeR).toFixed(2)},${cy} A ${holeR},${holeR} 0 1,0 ${(cx - holeR).toFixed(2)},${cy} Z`
  return d
}

function Testimonials() {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % testimonials.length), 5500)
    return () => clearInterval(t)
  }, [])
  return (
    <div className={styles.testWrap}>
      {testimonials.map((t, i) => (
        <div key={i} className={`${styles.slide} ${i === idx ? styles.active : ''}`}>
          <p>{t.quote}</p>
          <div className={styles.who}>{t.who} — <b>{t.biz}</b></div>
        </div>
      ))}
      <div className={styles.dots}>
        {testimonials.map((_, i) => (
          <button key={i} className={`dot-btn ${styles.dot} ${i === idx ? styles.dotActive : ''}`} onClick={() => setIdx(i)} />
        ))}
      </div>
    </div>
  )
}

export default function Home() {
  const { openQuote } = useModal()
  const sceneRef  = useRef(null)
  const revealRef = useReveal()

  useSEO({
    title: 'Dr. Farm Fabricators & Engineering Works — Nairobi',
    description: 'Posho mills, feed mixers, silage choppers, sugarcane crushers and custom agro-processing machines designed and built in Kariobangi, Nairobi. Quality Through Integrity.',
    path: '/',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Home — Dr. Farm Fabricators & Engineering Works',
      url: 'https://drfarmfabricators.co.ke/',
      description: 'Agro-processing machine design and engineering in Kariobangi, Nairobi.',
    },
  })

  // gear paths
  const bigPath   = gearPath(120, 120, 14, 116, 98,  34)
  const smallPath = gearPath(65,  65,  9,  62,  52,  18)

  // 3D tilt on scene
  useEffect(() => {
    const wrap = sceneRef.current
    if (!wrap) return
    const scene = wrap.querySelector(`.${styles.scene}`)
    const onMove = (e) => {
      const r  = wrap.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width  - 0.5
      const py = (e.clientY - r.top)  / r.height - 0.5
      scene.style.transform = `rotateX(${8 - py * 16}deg) rotateY(${-14 + px * 22}deg)`
    }
    const onLeave = () => { scene.style.transform = 'rotateX(8deg) rotateY(-14deg)' }
    wrap.addEventListener('mousemove', onMove)
    wrap.addEventListener('mouseleave', onLeave)
    return () => { wrap.removeEventListener('mousemove', onMove); wrap.removeEventListener('mouseleave', onLeave) }
  }, [])

  return (
    <div ref={revealRef}>
      {/* ── HERO ── */}
      <section
        className={styles.hero}
        style={{ backgroundImage: `url(${heroBg})` }}
        aria-label="Dr. Farm Fabricators workshop hero — engineer working on agro-processing machinery with sparks flying in the background"
      >
        <div className={styles.heroOverlay} />
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <div className="eyebrow">Kariobangi · Nairobi · Quality Through Integrity</div>
            <h1>
              <span className={styles.line}><span>ENGINEERED</span></span>
              <span className={styles.line}><span className={styles.accent}>MACHINES,</span></span>
              <span className={styles.line}><span>BUILT TO LAST.</span></span>
            </h1>
            <p className={styles.lead}>
              Dr. Farm Fabricators &amp; Engineering Works designs and engineers high-performance
              agro-processing machines — posho mills, maize millers, feed mixers, crushers, silage
              choppers, maize shellers, groundnut roasters and sugarcane crushers — built right here
              in Kariobangi, Nairobi.
            </p>
            <div className={styles.actions}>
              <button className="btn" onClick={() => openQuote()}>Request a Quote</button>
              <Link to="/catalogue" className="btn btn-ghost">View Catalogue</Link>
            </div>
            <div className={styles.stats}>
              <div className={styles.stat}><b>14+</b><span>Years Engineering</span></div>
              <div className={styles.stat}><b>500+</b><span>Machines Delivered</span></div>
              <div className={styles.stat}><b>47+</b><span>Counties Served</span></div>
            </div>
          </div>

          {/* 3D Scene */}
          <div className={styles.sceneWrap} ref={sceneRef}>
            <div className={styles.scene}>
              <div className={`${styles.plate} ${styles.plateA}`} />
              <div className={`${styles.plate} ${styles.plateB}`} />
              <div className={styles.gearHolder}>
                <div className={`${styles.gear} ${styles.gearBig}`}>
                  <svg viewBox="0 0 240 240"><path d={bigPath} fillRule="evenodd" /></svg>
                </div>
                <div className={`${styles.gear} ${styles.gearSmall}`}>
                  <svg viewBox="0 0 130 130"><path d={smallPath} fillRule="evenodd" /></svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.scrollCue}>
          <span>Scroll</span><div className={styles.bar} />
        </div>
      </section>

      <Marquee />
      <WeldSeam />

      {/* ── ABOUT PREVIEW ── */}
      <section className={styles.about} id="about">
        <div className={styles.aboutGrid}>
          <div className={`${styles.aboutVisual} reveal`}>
          <img
              src={aboutImg}
              alt="Dr. Farm Fabricators and Engineering Works workshop in Kariobangi, Nairobi — craftsmen designing and building agro-processing machines including posho mills, feed mixers, silage choppers and sugarcane crushers"
              loading="lazy"
              width="640"
              height="480"
            />
          </div>
          <div className={`${styles.aboutCopy} reveal`}>
            <div className="eyebrow">About the workshop</div>
            <h2 className={styles.aboutH2}>From Raw Steel<br />to Running Machine.</h2>
            <p>Dr. Farm Fabricators &amp; Engineering Works is a machine design and engineering business based in Kariobangi, Nairobi — on Kamunde Road near Bishop Otunga Road, close to the roundabout. We design, fabricate and commission agro-processing machines that power farms, mills and businesses across Kenya.</p>
            <p>Our motto is <em className={styles.motto}>Quality Through Integrity</em>. Every machine that leaves our workshop — posho mill, silage chopper, sugarcane crusher or feed mixer — is built to specification, tested before dispatch, and backed by our workshop warranty.</p>
            <div className={styles.statRow}>
              <div><b>14+</b><span>Years in Operation</span></div>
              <div><b>500+</b><span>Machines Delivered</span></div>
              <div><b>47</b><span>Counties Served</span></div>
              <div><b>20+</b><span>Machine Types Made</span></div>
            </div>
          </div>
        </div>
      </section>

      <WeldSeam flip />

      {/* ── TESTIMONIALS ── */}
      <section className={styles.testimonials} id="testimonials">
        <div className="section-head reveal">
          <h2>From the Farm Gate</h2>
        </div>
        <Testimonials />
      </section>

      {/* ── QUOTE CTA ── */}
      <section className={styles.quoteCta}>
        <div className="reveal">
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Start a project</div>
          <h2 className={styles.ctaH2}>Have a Machine<br />in <em className={styles.em}>Mind?</em></h2>
          <p className={styles.ctaP}>Tell us what you need to process — crop, capacity, power source — and we'll come back with a machine spec and a quote.</p>
          <button className="btn" onClick={() => openQuote()}>Request a Quote</button>
        </div>
      </section>
    </div>
  )
}
