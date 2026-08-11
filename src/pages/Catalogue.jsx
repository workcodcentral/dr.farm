import { useState } from 'react'
import { useModal } from '../context/ModalContext'
import { useReveal } from '../hooks/useReveal'
import { useSEO } from '../hooks/useSEO'
import { catalogue } from '../data'
import WeldSeam from '../components/WeldSeam'
import styles from './Catalogue.module.css'

function ProductModal({ product, onClose }) {
  const { openQuote } = useModal()
  if (!product) return null
  return (
    <div className={styles.overlay} onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className={styles.modalBox}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <div className="eyebrow">{product.tag}</div>
        <h3>{product.title}</h3>
        <div className={styles.imgWrap}>
          <img src={`/${encodeURIComponent(product.img)}`} alt={`${product.title} — ${product.use}`}
            loading="lazy"
            onError={(e) => { e.target.style.display = 'none' }} />
        </div>
        <div className={styles.specs}>
          <div><span>Power</span><b>{product.power}</b></div>
          <div><span>Best For</span><b>{product.use}</b></div>
          <div><span>Output</span><b>{product.output}</b></div>
          <div><span>Warranty</span><b>{product.warranty}</b></div>
        </div>
        <button className="btn" style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => { onClose(); openQuote(`I'm interested in the ${product.title}.`) }}>
          Enquire About This Machine
        </button>
      </div>
    </div>
  )
}

export default function Catalogue() {
  const [selected, setSelected] = useState(null)
  const revealRef = useReveal()

  useSEO({
    title: 'Machinery Catalogue — Dr. Farm Fabricators Nairobi',
    description: 'Browse our machinery catalogue — posho mills, feed mixers, silage choppers, sugarcane crushers, peanut machines and custom fabrications built in Kariobangi, Nairobi.',
    path: '/catalogue',
  })

  return (
    <div ref={revealRef}>
      <div className="page-banner">
        <div>
          <div className="eyebrow">Our Machines</div>
          <h1>Machinery Catalogue</h1>
          <p>Every machine designed and built to your capacity, power source and crop. Click any machine for full specs.</p>
        </div>
      </div>

      <WeldSeam />

      <section>
        <div className={styles.grid}>
          {catalogue.map((p, i) => (
            <article
              key={i}
              className={`${styles.card} reveal`}
              style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
              onClick={() => setSelected(p)}
              role="button"
              tabIndex={0}
              aria-label={`View specs for ${p.title}`}
              onKeyDown={(e) => e.key === 'Enter' && setSelected(p)}
            >
              <div className={styles.photo}>
                <img src={`/${encodeURIComponent(p.img)}`} alt={`${p.title} — ${p.use}`}
                  loading="lazy"
                  onError={(e) => { e.target.closest(`.${styles.photo}`).classList.add(styles.fallback); e.target.remove() }} />
              </div>
              <div className={styles.meta}>
                <div className={styles.tag}>{p.tag}</div>
                <h3>{p.title}</h3>
                <div className={styles.powerRow}>{p.power}</div>
                <div className={styles.ctaRow}>
                  <span className={styles.enquire}>View Specs →</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </div>
  )
}
