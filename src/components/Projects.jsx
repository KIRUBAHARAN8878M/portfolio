import React from 'react'
import { projects } from '../data/projects'
import Tilt from './Tilt'

export default function Projects() {
  return (
    <section id="projects" className="section-y">
      <div className="container-x">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Featured Projects</h2>
        <p className="mt-2 text-[rgb(var(--muted))]">A few things I’ve been working on.</p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((p) => (
            <Tilt key={p.title} className="group">
              <article className="p-5 rounded-2xl">
                <header className="flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <span className="badge">{p.year}</span>
                </header>
                <p className="mt-2 text-sm text-[rgb(var(--muted))]">{p.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tech.map(t => <span key={t} className="badge">{t}</span>)}
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {p.demo && <a className="btn btn-primary" href={p.demo} target="_blank" rel="noreferrer">Live demo</a>}
                  {p.repo && <a className="btn btn-secondary" href={p.repo} target="_blank" rel="noreferrer">Source</a>}
                </div>
              </article>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  )
}
