import React from 'react'
import Marquee from './Marquee'

export default function Skills() {
  const tech = ['React', 'Vite', 'TailwindCSS', 'JavaScript', 'TypeScript', 'Node Js', 'PostgreSQL', 'MySQL','MongoDB','Express Js', 'HTML5', 'CSS3']

  const groups = [
    { title: 'Frontend', items: ['React', 'React Router', 'Tailwind', 'Redux Toolkit', 'Vite'] },
    { title: 'Backend', items: ['Node.js', 'Express', 'PostgreSQL','Python', 'FastApi' , 'REST'] },
    // { title: 'Tools & Testing', items: ['Vitest', 'Testing Library', 'ESLint', 'Prettier', 'Playwright'] },
  ]

  return (
    <section id="skills" className="section-y">
      <div className="container-x">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">Skills</h2>

        <div className="mt-6 card p-4">
          <Marquee items={tech} />
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {groups.map((g) => (
            <div key={g.title} className="card p-5">
              <h3 className="font-semibold">{g.title}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {g.items.map(i => <span key={i} className="badge">{i}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
