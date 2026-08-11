import { useEffect, useRef } from 'react'
import { useModal } from '../context/ModalContext'
import styles from './QuoteModal.module.css'

export default function QuoteModal() {
  const { quoteOpen, prefill, closeQuote } = useModal()
  const msgRef = useRef(null)

  useEffect(() => {
    if (quoteOpen && msgRef.current) msgRef.current.value = prefill
  }, [quoteOpen, prefill])

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') closeQuote() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [closeQuote])

  function handleSubmit(e) {
    e.preventDefault()
    const name  = e.target['q-name'].value
    const phone = e.target['q-phone'].value
    const type  = e.target['q-type'].value
    const msg   = e.target['q-msg'].value
    const text  = encodeURIComponent(
      `Hi Dr. Farm Fabricators, I'm ${name} (${phone}). I'd like a quote for: ${type}.\nDetails: ${msg}`
    )
    window.open(`https://wa.me/254101910146?text=${text}`, '_blank')
  }

  return (
    <div
      className={`${styles.overlay} ${quoteOpen ? styles.open : ''}`}
      onClick={(e) => { if (e.target === e.currentTarget) closeQuote() }}
    >
      <div className={styles.box}>
        <button className={styles.close} onClick={closeQuote}>✕</button>
        <div className="eyebrow">Request a quote</div>
        <h3>Tell Us What<br />You Need to Process.</h3>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>Full Name</label>
            <input name="q-name" type="text" placeholder="e.g. Samuel Mwangi" required />
          </div>
          <div className="field">
            <label>Phone Number</label>
            <input name="q-phone" type="tel" placeholder="e.g. 0712 345 678" required />
          </div>
          <div className="field">
            <label>Machine Type</label>
            <select name="q-type">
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
            <label>Machine Details</label>
            <textarea name="q-msg" ref={msgRef} placeholder="Crop type, required output (kg/hr), power source, location..." />
          </div>
          <button type="submit" className="btn" style={{ width: '100%', justifyContent: 'center' }}>
            Send via WhatsApp
          </button>
          <p className="modal-note">
            Submitting opens WhatsApp with your details pre-filled so our team can respond directly — no data is stored on this page.
          </p>
        </form>
      </div>
    </div>
  )
}
