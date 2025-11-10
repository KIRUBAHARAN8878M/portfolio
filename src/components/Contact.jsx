import React from 'react'

const MAIL_TO = 'kirubaharan8878m@gmail.com'

export default function Contact() {
  function submit(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') || '')
    const email = String(data.get('email') || '')
    const message = String(data.get('message') || '')

    const subject = `Portfolio Inquiry - ${name}`
    const body = `From: ${name} <${email}>\n\n${message}`

    window.location.href =
      `mailto:${MAIL_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    e.currentTarget.reset()
  }

  return (
    <section id="contact" className="section-y">
      <div className="container-x">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-center">Contact Me</h2>
        <p className="mt-2 text-[rgb(var(--muted))] text-center">Have a question or a project in mind?</p>

        <form onSubmit={submit} className="card mt-6 p-6 grid gap-4 max-w-xl mx-auto">
          <label className="grid gap-1">
            <span className="text-sm text-[rgb(var(--muted))]">Name</span>
            <input
              name="name"
              type="text"
              placeholder="Enter your name"
              required
              className="rounded-xl border px-3 py-2 bg-[rgb(var(--surface))]"
              style={{ borderColor: `rgb(var(--border))` }}
            />
          </label>

          <label className="grid gap-1">
            <span className="text-sm text-[rgb(var(--muted))]">Email</span>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              required
              className="rounded-xl border px-3 py-2 bg-[rgb(var(--surface))]"
              style={{ borderColor: `rgb(var(--border))` }}
            />
          </label>

          <label className="grid gap-1">
            <span className="text-sm text-[rgb(var(--muted))]">Your message</span>
            <textarea
              name="message"
              rows={4}
              placeholder="Write your message…"
              required
              className="rounded-xl border px-3 py-2 bg-[rgb(var(--surface))]"
              style={{ borderColor: `rgb(var(--border))` }}
            />
          </label>

          <div className="text-center">
            <button className="btn btn-primary" type="submit">Send</button>
          </div>
        </form>
      </div>
    </section>
  )
}
