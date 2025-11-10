import React from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import Experience from './components/Experience.jsx'
import Skills from './components/Skills.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import useSpotlight from './hooks/useSpotlight'

export default function App() {
  useSpotlight()

  return (
    <>
      {/* background layers */}
      <div className="app-bg"></div>
      <div className="app-noise"></div>
      <div id="spotlight" className="spotlight"></div>

      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
