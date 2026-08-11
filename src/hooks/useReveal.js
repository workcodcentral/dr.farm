import { useEffect, useRef } from 'react'

export function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            entry.target.classList.add('draw') // for weld seams
          }
        })
      },
      { threshold: 0.15 }
    )

    const targets = el.querySelectorAll('.reveal, .weld-seam')
    targets.forEach((t) => io.observe(t))
    // also observe el itself if it has the class
    if (el.classList.contains('reveal') || el.classList.contains('weld-seam')) {
      io.observe(el)
    }

    return () => io.disconnect()
  }, [])

  return ref
}
