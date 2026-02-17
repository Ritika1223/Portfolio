import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'
import CursorGlow from './components/CursorGlow'
import ParticlesBackground from './components/ParticlesBackground'

export default function App() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/data/portfolio.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load portfolio data')
        return res.json()
      })
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center theme-text" style={{ background: 'var(--theme-bg)' }}>
        <motion.div
          className="w-12 h-12 rounded-full border-2 border-t-transparent"
          style={{ borderColor: 'var(--theme-text)' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center theme-text px-4" style={{ background: 'var(--theme-bg)' }}>
        <p className="text-center theme-text-muted">
          Failed to load portfolio. Ensure <code className="px-1 rounded" style={{ background: 'var(--theme-card-bg)' }}>public/data/portfolio.json</code> exists.
        </p>
      </div>
    )
  }

  const site = data.site || {}
  const footerText = site.footerText ?? 'Full Stack Developer Portfolio'

  return (
    <div className="theme-text min-h-screen flex flex-col mt-10">
      <ParticlesBackground />
      <CursorGlow />
      <Navbar data={site} />
      <main className="relative z-10 flex-1">
        <Hero data={data.hero} />
        <About data={data.about} sectionTitle={site.sectionTitles?.about} />
        <Skills data={data.skills} sectionTitle={site.sectionTitles?.skills ?? data.skills?.sectionTitle} />
        <Projects data={data.projects} />
        <Experience data={data.experience} />
        <Contact data={data.contact} />
      </main>
      <footer
        className="theme-text-muted py-8 px-4 text-center text-sm border-t"
        style={{ borderColor: 'var(--theme-card-border)' }}
      >
        © {new Date().getFullYear()} — {footerText}
      </footer>
    </div>
  )
}
