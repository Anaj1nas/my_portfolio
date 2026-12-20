import { useState } from 'react'
import type { Certificate } from './types'
import Intro from './Intro'
import GardenScene from './GardenScene'
import { chapters } from '../data/chapters'
import Lightbox from './Lightbox'
import { CommunityRows, EducationRows, ProjectRows, CertificateRows, SignOff, SkillsRows } from './Rows'
import YaadeinShowcase from './YaadeinShowcase'
import Finale from './Finale'
import { useTheme } from '../hooks/useTheme'
import { useReducedMotion } from '../hooks/useReducedMotion'
import CursorPetals from './CursorPetals'

export type { Certificate }

export default function ReadingColumn() {
  const { theme, toggle } = useTheme()
  const reduced = useReducedMotion()
  const [chapter, setChapter] = useState(0)
  const [lightbox, setLightbox] = useState<Certificate | null>(null)
  const [, setShowcaseActive] = useState(false)

  const openShowcase = () => {
    document.getElementById('yaadein-showcase')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
  }

  const playGarden = async () => {
    if (reduced) return
    const start = window.scrollY
    const end = document.body.scrollHeight - window.innerHeight
    const duration = 14000
    const t0 = performance.now()
    let stopped = false
    const stop = () => { stopped = true }
    window.addEventListener('wheel', stop, { once: true, passive: true })
    window.addEventListener('keydown', stop, { once: true })
    window.addEventListener('touchstart', stop, { once: true, passive: true })
    const step = (now: number) => {
      if (stopped) return
      const p = Math.min(1, (now - t0) / duration)
      window.scrollTo(0, start + (end - start) * (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }

  return (
    <>
      <GardenScene onChapter={setChapter} />
      <CursorPetals />
      <nav className="rail" aria-label="Life stages">
        {chapters.map((c, i) => (
          <button
            key={c.id}
            className={i === chapter ? 'active' : ''}
            onClick={() => document.getElementById(i <= 2 ? 'intro' : i === 6 ? 'yaadein-showcase' : i >= 8 ? 'finale' : i === 5 ? 'certificates' : 'projects')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })}
            aria-current={i === chapter ? 'step' : undefined}
            title={`${c.label} · ${c.year}`}
          >
            <span>{c.label}</span>
          </button>
        ))}
      </nav>
      <div className="app-shell">
        <HeaderLazy theme={theme} toggle={toggle} />
        <Intro />
        <button className="watch-btn column" style={{ display: 'flex', marginLeft: 'auto', marginRight: 'auto' }} onClick={playGarden} disabled={reduced}>
          <span aria-hidden="true">✿</span> Watch my garden grow
        </button>
        {reduced && <p className="motion-note">Reduced motion is on — the garden is shown as a still illustration.</p>}
        <EducationRows />
        <ProjectRows onOpen={openShowcase} />
        <CertificateRows onOpen={setLightbox} />
        <CommunityRows />
        <SkillsRows />
        <SignOff />
        <YaadeinShowcase onActive={setShowcaseActive} />
        <Finale />
        <footer className="footer column">Ac 2026 Sanjana Singh</footer>
      </div>
      {lightbox && (
        <Lightbox
          src={lightbox.file}
          alt={lightbox.alt}
          caption={`${lightbox.title} · ${lightbox.when}${lightbox.note ? ` · ${lightbox.note}` : ''}`}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  )
}

// lazy import avoided here to keep the toggle synchronous
import Header from './Header'
function HeaderLazy({ theme, toggle }: { theme: 'light' | 'dark'; toggle: () => void }) {
  return <Header theme={theme} onToggle={toggle} />
}
