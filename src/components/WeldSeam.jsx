import { useEffect, useRef } from 'react'

export default function WeldSeam({ flip = false }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) el.classList.add('draw')
    }, { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const d = flip
    ? 'M0,32 C150,54 250,10 400,32 C550,54 650,10 800,32 C900,44 950,18 1000,32'
    : 'M0,32 C150,10 250,54 400,32 C550,10 650,54 800,32 C900,18 950,44 1000,32'

  return (
    <div className="weld-seam" ref={ref}>
      <svg preserveAspectRatio="none" viewBox="0 0 1000 64">
        <path d={d} />
      </svg>
    </div>
  )
}
