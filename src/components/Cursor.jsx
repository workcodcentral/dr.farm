import { useEffect, useRef } from 'react'
import styles from './Cursor.module.css'

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const pos     = useRef({ mx: 0, my: 0, rx: 0, ry: 0 })
  const rafRef  = useRef(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    function onMove(e) {
      pos.current.mx = e.clientX
      pos.current.my = e.clientY
      dot.style.left = e.clientX + 'px'
      dot.style.top  = e.clientY + 'px'
      if (Math.random() > 0.85) spawnSpark(e.clientX, e.clientY)
    }

    function tick() {
      const p = pos.current
      p.rx += (p.mx - p.rx) * 0.18
      p.ry += (p.my - p.ry) * 0.18
      ring.style.left = p.rx + 'px'
      ring.style.top  = p.ry + 'px'
      rafRef.current = requestAnimationFrame(tick)
    }

    function spawnSpark(x, y) {
      const s = document.createElement('div')
      s.className = styles.spark
      s.style.left       = x + 'px'
      s.style.top        = y + 'px'
      s.style.background = Math.random() > 0.5 ? 'var(--spark)' : 'var(--ember)'
      document.body.appendChild(s)
      const ang = Math.random() * Math.PI * 2
      const dist = 14 + Math.random() * 22
      s.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${Math.cos(ang)*dist}px,${Math.sin(ang)*dist}px) scale(0)`, opacity: 0 },
      ], { duration: 500 + Math.random() * 300, easing: 'cubic-bezier(.2,.8,.2,1)' })
        .onfinish = () => s.remove()
    }

    function addHover(e) {
      if (e.target.closest('a, button, .service-card, .catalogue-card, .dot-btn'))
        ring.classList.add(styles.hover)
    }
    function removeHover(e) {
      if (e.target.closest('a, button, .service-card, .catalogue-card, .dot-btn'))
        ring.classList.remove(styles.hover)
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover',  addHover)
    document.addEventListener('mouseout',   removeHover)
    rafRef.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover',  addHover)
      document.removeEventListener('mouseout',   removeHover)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      <div ref={dotRef}  className={styles.dot}  />
      <div ref={ringRef} className={styles.ring} />
    </>
  )
}
