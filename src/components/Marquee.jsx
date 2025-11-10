import React, { useEffect, useRef } from 'react'

export default function Marquee({ items = [] }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let x = 0
    let raf
    const step = () => {
      x -= 1
      if (x <= -el.scrollWidth / 2) x = 0
      el.style.transform = `translateX(${x}px)`
      raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [items])

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[rgb(var(--bg))] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[rgb(var(--bg))] to-transparent" />
      <div className="flex gap-3 will-change-transform" ref={ref} style={{ width: 'max-content' }}>
        {[...items, ...items].map((t, i) => (
          <span key={i} className="badge whitespace-nowrap">{t}</span>
        ))}
      </div>
    </div>
  )
}
