import { useEffect, useState } from 'react'
import styles from './Preloader.module.css'

export default function Preloader() {
  const [pct, setPct]       = useState(0)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let current = 0
    const timer = setInterval(() => {
      current += Math.floor(Math.random() * 18) + 8
      if (current >= 100) {
        current = 100
        clearInterval(timer)
        setTimeout(() => setHidden(true), 350)
      }
      setPct(current)
    }, 140)
    return () => clearInterval(timer)
  }, [])

  if (hidden) return null

  return (
    <div className={`${styles.preloader} ${pct === 100 ? styles.hide : ''}`}>
      <div className={styles.mark}>DR<span>.</span>FARM</div>
      <div className={styles.bar} />
      <div className={styles.pct}>
        {pct === 100 ? 'WORKSHOP READY — 100%' : `LOADING WORKSHOP — ${pct}%`}
      </div>
    </div>
  )
}
