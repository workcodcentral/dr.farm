import { useState } from 'react'
import styles from './WhatsAppWidget.module.css'

const WA_NUMBER = '254101910146'
const WA_MESSAGE = encodeURIComponent("Hi Dr. Farm Fabricators, I'd like to enquire about one of your machines.")

export default function WhatsAppWidget() {
  const [open, setOpen] = useState(false)

  return (
    <div className={styles.root}>
      {/* Popup bubble */}
      <div className={`${styles.popup} ${open ? styles.popupOpen : ''}`}>
        <div className={styles.popupHead}>
          <div className={styles.avatar}>
            <svg viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="20" fill="#25D366"/>
              <path d="M20 8C13.37 8 8 13.37 8 20c0 2.12.55 4.1 1.52 5.82L8 32l6.35-1.49A11.94 11.94 0 0 0 20 32c6.63 0 12-5.37 12-12S26.63 8 20 8zm6.07 16.43c-.26.73-1.52 1.4-2.08 1.48-.53.07-1.2.1-1.94-.12-.45-.14-1.02-.33-1.75-.65-3.08-1.33-5.09-4.44-5.24-4.65-.15-.21-1.23-1.63-1.23-3.1 0-1.48.77-2.2 1.05-2.5.26-.28.57-.35.76-.35h.55c.18 0 .42-.07.66.5.26.6.87 2.13.95 2.28.08.15.13.33.03.53-.1.2-.15.32-.3.5-.14.18-.3.4-.43.54-.14.14-.29.3-.12.58.17.28.74 1.22 1.59 1.97 1.09.97 2.01 1.27 2.3 1.41.28.14.45.12.61-.07.17-.2.7-.82.89-1.1.18-.28.37-.23.62-.14.26.1 1.63.77 1.91.91.28.14.47.2.54.32.07.12.07.7-.19 1.46z" fill="#fff"/>
            </svg>
          </div>
          <div>
            <div className={styles.popupName}>Dr. Farm Fabricators</div>
            <div className={styles.popupStatus}>
              <span className={styles.dot} />Typically replies within the hour
            </div>
          </div>
          <button className={styles.popupClose} onClick={() => setOpen(false)} aria-label="Close">✕</button>
        </div>
        <div className={styles.popupBody}>
          <div className={styles.bubble}>
            👋 Hi there! How can we help? Tell us what machine you need and we'll get back to you fast.
          </div>
        </div>
        <a
          href={`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`}
          target="_blank"
          rel="noreferrer"
          className={styles.popupCta}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.127.558 4.122 1.532 5.853L.057 23.535a.5.5 0 0 0 .608.63l5.919-1.55A11.95 11.95 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.021-1.379l-.36-.213-3.724.976.993-3.624-.234-.373A9.818 9.818 0 1 1 12 21.818z"/>
          </svg>
          Start a WhatsApp Chat
        </a>
      </div>

      {/* FAB button */}
      <button
        className={styles.fab}
        onClick={() => setOpen(o => !o)}
        aria-label="Chat on WhatsApp"
      >
        {open ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" width="24" height="24">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        ) : (
          <svg viewBox="0 0 32 32" fill="currentColor" width="28" height="28">
            <path d="M16 2C8.268 2 2 8.268 2 16c0 2.49.651 4.83 1.79 6.858L2 30l7.374-1.762A13.94 13.94 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm7.073 19.393c-.31.87-1.817 1.665-2.487 1.77-.637.098-1.44.14-2.322-.146-.534-.17-1.22-.397-2.093-.777-3.68-1.586-6.079-5.296-6.258-5.542-.18-.246-1.466-1.948-1.466-3.71 0-1.764.922-2.629 1.249-2.987.314-.343.682-.429.91-.429h.655c.215 0 .505-.082.79.6.31.716 1.04 2.545 1.131 2.73.091.183.152.397.03.635-.12.237-.18.385-.356.593-.178.208-.374.465-.536.625-.178.16-.363.332-.155.651.206.316.883 1.45 1.896 2.348 1.3 1.155 2.397 1.512 2.737 1.683.34.165.537.138.733-.083.202-.237.832-.975 1.054-1.31.22-.334.44-.278.737-.166.31.116 1.945.916 2.277 1.082.334.165.555.247.639.384.083.138.083.833-.227 1.749z"/>
          </svg>
        )}
        {!open && <span className={styles.pulse} />}
      </button>
    </div>
  )
}
