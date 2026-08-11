import { useState } from 'react'
import { useModal } from '../context/ModalContext'
import { useReveal } from '../hooks/useReveal'
import { useSEO } from '../hooks/useSEO'
import { services, serviceIcons } from '../data'
import WeldSeam from '../components/WeldSeam'
import styles from './Services.module.css'

function ServiceModal({ service, onClose }) {
  const { openQuote } = useModal()
  if (!service) return null
  return (
    <div className={styles.overlay} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className={styles.modalBox}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <div className="eyebrow">Service</div>
        <h3>{service.title}</h3>
        <div className={styles.modalBody}>{service.detail}</div>
        <div className={styles.modalSpecs}>
          {service.specs.map(([k, v]) => (
            <div key={k}><span>{k}</span><b>{v}</b></div>
          ))}
        </div>
        <button className="btn" style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => { onClose(); openQuote(`I'm interested in: ${service.title}`) }}>
          Request This Machine
        </button>
      </div>
    </div>
  )
}

export default function Services() {
  const [selected, setSelected] = useState(null)
  const revealRef = useReveal()

  useSEO({
    title: 'Agro-Processing Machines — Dr. Farm Fabricators Nairobi',
    description: 'Posho mills, feed mixers, silage choppers, sugarcane crushers, maize shellers, groundnut roasters and custom machines. Nine machine lines built in Kariobangi, Nairobi.',
    path: '/services',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Agro-Processing Machines by Dr. Farm Fabricators',
      url: 'https://drfarmfabricators.co.ke/services',
      itemListElement: services.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: s.title,
        description: s.short,
      })),
    },
  })

  return (
    <div ref={revealRef}>
      <div className="page-banner">
        <div>
          <div className="eyebrow">What we engineer</div>
          <h1>Our Machines</h1>
          <p>Nine machine lines, one workshop. Every machine is designed and built to your capacity, power source and crop.</p>
        </div>
      </div>

      <WeldSeam />

      <section>
        <div className={`section-head reveal`}>
          <h2>What We Engineer</h2>
          <p>Nine machine lines, one workshop. Every machine designed and built to your spec.</p>
        </div>
        <div className={styles.grid}>
          {services.map((s, i) => (
            <article
              key={i}
              className={`${styles.card} reveal`}
              style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
              onClick={() => setSelected(s)}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${s.title}`}
              onKeyDown={(e) => e.key === 'Enter' && setSelected(s)}
            >
              <div className={styles.num}>{i + 1 < 10 ? `0${i + 1}` : i + 1}</div>
              <div className={styles.icon} aria-hidden="true">
                <svg viewBox="0 0 48 48" dangerouslySetInnerHTML={{ __html: serviceIcons[s.icon] }} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.short}</p>
              <div className={styles.view}>View Details →</div>
            </article>
          ))}
        </div>
      </section>

      <ServiceModal service={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
