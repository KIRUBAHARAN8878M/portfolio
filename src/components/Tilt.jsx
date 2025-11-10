import React, { useRef } from 'react'

export default function Tilt({ children, max = 12, glare = true, className = '' }) {
  const ref = useRef(null)

  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    const rx = (py - 0.5) * -max
    const ry = (px - 0.5) * max
    el.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`
    if (glare) {
      el.style.setProperty('--glx', `${px * 100}%`)
      el.style.setProperty('--gly', `${py * 100}%`)
    }
  }

  const onLeave = () => {
    const el = ref.current
    if (!el) return
    el.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg)`
    if (glare) {
      el.style.setProperty('--glx', `50%`)
      el.style.setProperty('--gly', `50%`)
    }
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`transition-transform duration-200 will-change-transform ${className}`}
      style={{ position: 'relative', '--glx': '50%', '--gly': '50%' }}
    >
      {/* animated gradient border */}
      <div className="absolute inset-0 rounded-2xl p-[1px]
           [mask:linear-gradient(#000,#000)_content-box,linear-gradient(#000,#000)] [mask-composite:exclude]
           bg-[conic-gradient(from_180deg,rgba(34,211,238,.7),rgba(14,165,233,.7),transparent_60%)]
           animate-spin-slow"></div>

      <div className="relative rounded-2xl bg-[rgb(var(--surface))] border"
           style={{ borderColor: `rgb(var(--border))` }}>
        {/* glare */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"
             style={{
               background: `radial-gradient(300px 300px at var(--glx) var(--gly), rgba(255,255,255,.10), transparent 60%)`
             }} />
        {children}
      </div>
    </div>
  )
}
