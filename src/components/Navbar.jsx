import React, { useEffect, useRef, useState } from 'react'
import useTheme from '../hooks/useTheme'
import useActiveSection from '../hooks/useActiveSection'

const links = [
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const { theme, setTheme } = useTheme()
  const [progress, setProgress] = useState(0)
  const [indicatorStyle, setIndicatorStyle] = useState({})
  const navRef = useRef(null)
  const ids = links.map(l => l.href.slice(1))
  const active = useActiveSection(ids)

  // Scroll progress
  useEffect(() => {
    const onScroll = () => {
      const t = window.scrollY
      const h = document.body.scrollHeight - window.innerHeight
      setProgress(h > 0 ? (t / h) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Sliding indicator on hover/focus
  const moveIndicator = (el) => {
    if (!el || !navRef.current) return
    const r1 = navRef.current.getBoundingClientRect()
    const r2 = el.getBoundingClientRect()
    const left = r2.left - r1.left
    setIndicatorStyle({ transform: `translateX(${left}px)`, width: `${r2.width}px`, opacity: 1 })
  }
  const hideIndicator = () => setIndicatorStyle((s) => ({ ...s, opacity: 0 }))

  return (
    <header className="sticky top-0 z-50">
      {/* progress bar */}
      <div className="h-0.5 bg-gradient-to-r from-[rgb(var(--accent))] to-[rgb(var(--accent-2))]" style={{ width: `${progress}%` }} />
      {/* glass bar */}
      <div
        className="border-b backdrop-blur supports-[backdrop-filter]:bg-[rgb(var(--bg))]/70 bg-[rgb(var(--bg))]/90"
        style={{
          borderColor: `rgb(var(--border))`,
          boxShadow: 'inset 0 1px 0 rgba(255 255 255 / .03)',
          backgroundImage: 'linear-gradient(to right, rgba(34,211,238,.15), rgba(14,165,233,.15))',
          backgroundSize: '100% 2px, auto',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'top',
        }}
      >
        <nav className="container-x flex h-16 items-center justify-between">
          {/* Logo chip */}
          <a href="#" className="flex items-center gap-3 group">
            <span className="grid place-items-center h-9 w-9 rounded-xl text-white text-sm font-semibold
              bg-gradient-to-br from-[rgb(var(--accent))] to-[rgb(var(--accent-2))] shadow">
              K
            </span>
            <span className="font-semibold tracking-tight h">Kirubaharan</span>
          </a>

          {/* Nav pill with indicator */}
          <div className="relative hidden md:block" ref={navRef}>
            <div
              className="absolute -bottom-2 h-8 rounded-full bg-[rgb(var(--surface))] border pointer-events-none transition-all duration-300 ease-out"
              style={{ ...indicatorStyle, borderColor: `rgb(var(--border))`, opacity: 0 }}
              aria-hidden="true"
            />
            <ul className="flex items-center gap-1 p-1 rounded-full border bg-[rgb(var(--surface))]"
                style={{ borderColor: `rgb(var(--border))` }}>
              {links.map((l) => {
                const isActive = active === l.href.slice(1)
                return (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onMouseEnter={(e) => moveIndicator(e.currentTarget)}
                      onFocus={(e) => moveIndicator(e.currentTarget)}
                      onMouseLeave={hideIndicator}
                      onBlur={hideIndicator}
                      className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors
                        ${isActive ? 'text-[rgb(var(--text))]' : 'text-[rgb(var(--text))]/70 hover:text-[rgb(var(--text))]'}`}
                    >
                      {l.label}
                    </a>
                  </li>
                )
              })}
              <li className="pl-1">
                <button
                  onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  className="px-3 py-2 rounded-full text-sm border bg-[rgb(var(--surface))] hover:opacity-100"
                  style={{ borderColor: `rgb(var(--border))` }}
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? '☀️' : '🌙'}
                </button>
              </li>
            </ul>
          </div>

          {/* Mobile: just a theme toggle for now */}
          <div className="md:hidden">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="px-3 py-2 rounded-lg border"
              style={{ borderColor: `rgb(var(--border))` }}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
