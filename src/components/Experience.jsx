import React from 'react'
import { experience } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="section-y">
      <div className="container-x">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Experience</h2>
        <div className="mt-6 space-y-4">
          {experience.map((e) => (
            <article key={e.company + e.role} className="card p-5">
              <header className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg font-semibold">{e.role} · {e.company}</h3>
                <span className="text-sm text-[rgb(var(--muted))]">{e.start} — {e.end}</span>
              </header>
              <ul className="mt-3 list-disc pl-5 space-y-1">
                {e.highlights.map((h, i) => <li key={i}>{h}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
