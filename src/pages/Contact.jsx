import { useReveal } from '../hooks/useReveal'
import { useSEO } from '../hooks/useSEO'
import WeldSeam from '../components/WeldSeam'
import styles from './Contact.module.css'

export default function Contact() {
  const revealRef = useReveal()

  useSEO({
    title: 'Contact Dr. Farm Fabricators — Kariobangi, Nairobi',
    description: 'Get in touch with Dr. Farm Fabricators & Engineering Works. Call +254 101 910 146 or WhatsApp us. Workshop on Kamunde Road, Kariobangi, Nairobi. Mon–Sat 7am–6pm.',
    path: '/contact',
    schema: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact Dr. Farm Fabricators & Engineering Works',
      url: 'https://drfarmfabricators.co.ke/contact',
      description: 'Contact page for Dr. Farm Fabricators & Engineering Works, Kariobangi, Nairobi.',
    },
  })

  function handleSubmit(e) {
    e.preventDefault()
    const name  = e.target['c-name'].value
    const phone = e.target['c-phone'].value
    const type  = e.target['c-type'].value
    const msg   = e.target['c-msg'].value
    const text  = encodeURIComponent(
      `Hi Dr. Farm Fabricators, I'm ${name} (${phone}). I'd like a quote for: ${type}.\nDetails: ${msg}`
    )
    window.open(`https://wa.me/254101910146?text=${text}`, '_blank')
  }

  return (
    <div ref={revealRef}>
      <div className="page-banner">
        <div>
          <div className="eyebrow">Get in touch</div>
          <h1>Contact Us</h1>
          <p>Tell us what you need. We'll come back with a machine spec and a quote.</p>
        </div>
      </div>

      <WeldSeam />

      <section>
        <div className={styles.grid}>
          {/* Form */}
          <div className="reveal">
            <div className="eyebrow" style={{ marginBottom: 24 }}>Send us a message</div>
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className="field">
                <label>Full Name</label>
                <input name="c-name" type="text" placeholder="e.g. Samuel Mwangi" required />
              </div>
              <div className="field">
                <label>Phone Number</label>
                <input name="c-phone" type="tel" placeholder="e.g. 0712 345 678" required />
              </div>
              <div className="field">
                <label>Machine Type</label>
                <select name="c-type">
                  <option>Posho Mill / Maize Miller</option>
                  <option>Feed Mixer</option>
                  <option>Crusher (Hammer Mill / Roller)</option>
                  <option>Silage Chopper</option>
                  <option>Maize Sheller</option>
                  <option>Groundnut Roaster</option>
                  <option>Sugarcane Crusher</option>
                  <option>Custom Agro Machine</option>
                  <option>Machine Repair &amp; Maintenance</option>
                </select>
              </div>
              <div className="field">
                <label>Details</label>
                <textarea name="c-msg" rows="5" placeholder="Crop type, required output (kg/hr), power source, delivery location..." />
              </div>
              <button type="submit" className="btn" style={{ width: '100%', justifyContent: 'center' }}>
                Send via WhatsApp
              </button>
              <p className="modal-note">
                Submitting opens WhatsApp with your details pre-filled. No data is stored on this page.
              </p>
            </form>
          </div>

          {/* Info */}
          <div className={`${styles.info} reveal`}>
            <div className={styles.infoCard}>
              <div className="eyebrow" style={{ marginBottom: 16 }}>Workshop Location</div>
              <p>Kamunde Road, off Bishop Otunga Road<br />Near Kariobangi Roundabout<br />Nairobi, Kenya</p>
            </div>
            <div className={styles.infoCard}>
              <div className="eyebrow" style={{ marginBottom: 16 }}>Phone &amp; Email</div>
              <p>+254 101 910 146<br />drfarmfabricatorsandengineers@gmail.com</p>
            </div>
            <div className={styles.infoCard}>
              <div className="eyebrow" style={{ marginBottom: 16 }}>Working Hours</div>
              <p>Monday – Saturday<br />7:00 AM – 6:00 PM</p>
            </div>
            <div className={styles.infoCard}>
              <div className="eyebrow" style={{ marginBottom: 16 }}>Our Motto</div>
              <p className={styles.motto}>Quality Through Integrity</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
