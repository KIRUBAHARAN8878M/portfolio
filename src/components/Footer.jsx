import React from 'react'
export default function Footer() {
  return (
    <footer className="container-x py-10 text-sm text-[rgb(var(--muted))]">
      © {new Date().getFullYear()} Kirubaharan • Built with React + Tailwind + Vite
    </footer>
  )
}
