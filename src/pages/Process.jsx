import { useReveal } from '../hooks/useReveal'
import { useSEO } from '../hooks/useSEO'
import { processSteps } from '../data'
import WeldSeam from '../components/WeldSeam'
import styles from './Process.module.css'

export default function Process() {
  const revealRef = useReveal()

  useSEO({
    title: 'How We Work — Dr. Farm Fabricators Engineering Process',
    description: 'From brief to commissioned machine in 5 steps — consultation, engineering design, fabrication, assembly and testing, delivery and commissioning. Kariobangi, Nairobi.',
    path: '/process',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'How Dr. Farm Fabricators Builds Your Machine',
      description: 'Five stages from your first call to a commissioned, running agro-processing machine.',
      step: processSteps.map(([num, name, text]) => ({
        '@type': 'HowToStep',
        position: parseInt(num),
        name,
        text,
      })),
    },
  })

  return (
    <div ref={revealRef}>
      <div className="page-banner">
        <div>
          <div className="eyebrow">From brief to machine</div>
          <h1>How a Job Runs</h1>
          <p>Five stages, from your first call to a commissioned, running machine.</p>
        </div>
      </div>

      <WeldSeam />

      <section>
        <div className={styles.list}>
          {processSteps.map(([num, title, desc]) => (
            <div key={num} className={`${styles.item} reveal`}>
              <div className={styles.num}>{num}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
              <div className={styles.line} />
            </div>
          ))}
        </div>
      </section>

      <WeldSeam flip />

      <section className={styles.cta}>
        <div className="reveal" style={{ textAlign: 'center' }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Ready to start?</div>
          <h2 className={styles.ctaH2}>Let's Build Your<br /><em className={styles.em}>Machine.</em></h2>
          <p className={styles.ctaP}>Our team is ready to take your brief and turn it into a working machine — on time, on spec, and on budget.</p>
          <a href="/contact" className="btn">Get in Touch</a>
        </div>
      </section>
    </div>
  )
}
