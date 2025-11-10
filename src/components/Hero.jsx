import React from 'react'

const LINKS = {
  mail: 'https://mail.google.com/mail/u/0/?hl=en-GB&tf=cm&fs=1&to=kirubaharan8878m@gmail.com',
  github: 'https://github.com/KIRUBAHARAN8878M',
  linkedin: 'https://www.linkedin.com/in/kirubaharan-m-116b36234',
  // Direct-download version of your Drive file:
  resumeDownload: 'https://drive.google.com/file/d/15ByywZzkTJhxPZl98u1EI4dNwVsCs0HD/view?usp=sharing',
  // Optional: view link if you want a separate "View" action somewhere
  resumeView: 'https://drive.google.com/file/d/1jLGdMKprtJA5tVJ-XYxGeHizyu_SzUfT/view',
}

export default function Hero() {
  return (
    <section className="section-y relative overflow-hidden">
      {/* angled divider */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 -skew-y-1
                    bg-[rgb(var(--surface))] border-t"
        style={{ borderColor: `rgb(var(--border))` }}
      />

      <div className="container-x grid gap-10 md:grid-cols-[1.2fr,0.8fr] items-center">
        <div>
          <p className="text-sm text-[rgb(var(--muted))]">React / Frontend Engineer</p>
          <h1 className="mt-3 text-5xl md:text-7xl font-bold tracking-tight leading-[1.05]">
            Hi, I’m{' '}
            <span
              className="text-transparent bg-clip-text bg-gradient-to-r
                           from-[rgb(var(--accent))] to-[rgb(var(--accent-2))]"
            >
              Kirubaharan
            </span>
            <span
              className="block text-transparent bg-clip-text
                            [text-stroke:1px_rgba(14,165,233,.6)]
                            dark:[text-stroke:1px_rgba(34,211,238,.6)]"
            >
              I build delightful UIs.
            </span>
          </h1>
          <p className="mt-5 text-[rgb(var(--muted))] leading-7 max-w-prose">
            Focused on performance, accessibility, and motion. Let’s make something people love.
          </p>

          {/* primary CTAs */}
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">Explore work →</a>
            <a href="#contact" className="btn btn-secondary">Get in touch</a>
          </div>

          {/* social / actions */}
          <div className="mt-5 flex flex-wrap items-center gap-3" id="social-cont">
            {/* Mail */}
            <a
              href={LINKS.mail}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost inline-flex items-center gap-2"
              aria-label="Email Kirubaharan"
              title="Email"
            >
              <i className="fa-regular fa-envelope" />
              <span className="sr-only md:not-sr-only">Email</span>
            </a>

            {/* GitHub */}
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost inline-flex items-center gap-2"
              aria-label="GitHub"
              title="GitHub"
            >
              <i className="fa-brands fa-github" />
              <span className="sr-only md:not-sr-only">GitHub</span>
            </a>

            {/* LinkedIn */}
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost inline-flex items-center gap-2"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <i className="fa-brands fa-linkedin" />
              <span className="sr-only md:not-sr-only">LinkedIn</span>
            </a>

            {/* Resume (download) */}
            <a
              href={LINKS.resumeDownload}
              download
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost inline-flex items-center gap-2"
              aria-label="Download Résumé"
              title="Download Résumé"
            >
              <i className="fas fa-download" />
              <span className="sr-only md:not-sr-only">Résumé</span>
            </a>
          </div>
        </div>

        {/* abstract glass module */}
        <div className="card p-6 md:p-8 relative overflow-hidden">
          <div
            className="absolute -top-12 -right-12 h-40 w-40 rounded-full
                        bg-gradient-to-br from-[rgb(var(--accent))] to-[rgb(var(--accent-2))] opacity-30 blur-2xl"
          />
          <h3 className="text-lg font-semibold">Currently</h3>
          <ul className="mt-3 space-y-2 text-sm text-[rgb(var(--muted))]">
            <li>🎯 Shipping React + Tailwind systems</li>
            <li>⚡ Exploring micro-interactions & 3D tilt </li>
            <li>🧪 Testing with Jest + RTL</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
