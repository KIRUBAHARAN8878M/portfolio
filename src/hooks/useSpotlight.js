import { useEffect } from 'react'

export default function useSpotlight() {
  useEffect(() => {
    const el = document.getElementById('spotlight')
    if (!el) return
    const onMove = (e) => {
      el.style.setProperty('--mx', e.clientX + 'px')
      el.style.setProperty('--my', e.clientY + 'px')
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])
}
