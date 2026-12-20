import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { content, isTodo } from '../data/content'
import { useReducedMotion } from '../hooks/useReducedMotion'

gsap.registerPlugin(ScrollTrigger)

const screens = [
  {
    title: 'Welcome / Login',
    caption: 'A quiet door into the app. “♥ Yaadein ♥ — Your Family. Your Memories. Your Companion.”',
    body: (
      <>
        <h3>♥ Yaadein ♥</h3>
        <p>Your Family. Your Memories. Your Companion. 🌷</p>
        <div className="screen-grid">
          <div className="screen-card"><strong>Welcome Back!</strong><span>Login · Username · Password</span></div>
          <div className="screen-card"><strong>Join Yaadein ♥</strong><span>Create Account · Confirm Password</span></div>
        </div>
      </>
    ),
  },
  {
    title: 'Home',
    caption: 'The landing page after login: a calm place to begin the day.',
    body: (
      <>
        <h3>Home 🌷</h3>
        <p>Yaadein • Family Memory Space</p>
        <div className="screen-grid">
          <div className="screen-card"><strong>Family Photos</strong><span>Add, view and search your people</span></div>
          <div className="screen-card"><strong>Family Photo Quiz</strong><span>Who is this?</span></div>
          <div className="screen-card"><strong>Memory Match</strong><span>Find the matching pairs</span></div>
          <div className="screen-card"><strong>Family Dashboard</strong><span>Progress, streaks, gentle nudges</span></div>
        </div>
      </>
    ),
  },
  {
    title: 'Family Photos',
    caption: 'Real family photos, organised by name and relationship. Never random strangers.',
    body: (
      <>
        <h3>Family Photos 📷</h3>
        <p>A little shelf of the people who matter.</p>
        <div className="screen-grid">
          {['Add Family Member', 'Search Photos', 'Name & Relationship', 'View Gallery'].map((x) => (
            <div className="screen-card" key={x}><strong>{x}</strong><span>family photo · illustrated demo</span></div>
          ))}
        </div>
      </>
    ),
  },
  {
    title: 'Family Photo Quiz',
    caption: '“Who is this?” with big friendly buttons. The feedback never scolds — it says “Let’s try again.”',
    body: (
      <>
        <h3>Family Photo Quiz 🎯</h3>
        <p>Who is this?</p>
        <div className="quiz-options" style={{ display: 'grid', gap: '.4rem', marginTop: '.8rem' }}>
          {['Dadi', 'Masi', 'Chachi'].map((n) => <div className="screen-card" key={n}><strong>{n}</strong></div>)}
        </div>
      </>
    ),
  },
  {
    title: 'Memory Match',
    caption: 'Flip the cards, remember the faces, and find every matching pair.',
    body: (
      <>
        <h3>Memory Match 🃏♥</h3>
        <p>Pairs found · Attempts · Remaining · Time</p>
        <div className="screen-grid">
          {['🌷', '💜', '🌷', '💜', '🌷', '💜', '🌷', '💜'].map((x, i) => <div className="screen-card" key={i} style={{ textAlign: 'center', fontSize: '24px' }}>{x}</div>)}
        </div>
      </>
    ),
  },
  {
    title: 'Family Dashboard',
    caption: 'Progress, streaks and the faces that need a little more practice.',
    body: (
      <>
        <h3>Family Dashboard 📊💛</h3>
        <div className="screen-grid">
          {['Family Members', 'Available Photos', 'Relationships', 'Best Quiz Streak', 'Game Activity', 'Recent Practice'].map((x) => (
            <div className="screen-card" key={x}><strong>{x}</strong><span>at a glance</span></div>
          ))}
        </div>
      </>
    ),
  },
  {
    title: 'Walking Reminder',
    caption: 'A bonus page: one small walk, every day.',
    body: (
      <>
        <h3>Walking Reminder 🚶💛</h3>
        <p>Set a simple daily reminder for a healthy walking break. 🌷</p>
        <div className="screen-grid">
          <div className="screen-card"><strong>Choose Time</strong><span>07:00 AM</span></div>
          <div className="screen-card"><strong>Duration</strong><span>20 minutes</span></div>
        </div>
      </>
    ),
  },
]

const avatars = [
  { name: 'Dadi', glyph: '👵', color: '#e7a6b8' },
  { name: 'Masi', glyph: '👩', color: '#d9c4ee' },
  { name: 'Chachi', glyph: '👩‍🦰', color: '#f2c2ad' },
  { name: 'Baba', glyph: '👴', color: '#bfd8c3' },
  { name: 'Mummy', glyph: '👩‍🦱', color: '#e7a6b8' },
  { name: 'Papa', glyph: '👨', color: '#d9c4ee' },
]

const caseData: Record<string, { text?: string; items?: string[] }> = {
  Problem: { text: 'Many elders slowly lose touch with the faces in their own family albums. Random memory drills feel cold and clinical. A family member needs a gentle way to help, not a test that says “wrong”.' },
  Solution: { text: content.project.what },
  'Key Features': { items: content.project.features },
  Workflow: { items: ['A family member adds photos and names.', 'The elder practices with the photo quiz and matching cards.', 'Gentle feedback keeps the mood warm.', 'The family dashboard shows progress and faces needing practice.'] },
  'Tech Stack': { items: content.project.tech },
  Impact: { text: content.project.result },
  'Impact & Feasibility': { text: `${content.project.result} Built with a small Python and Streamlit stack, the idea is easy to extend for a family setting.` },
}

export default function YaadeinShowcase({ onActive }: { onActive: (active: boolean) => void }) {
  const section = useRef<HTMLElement>(null)
  const device = useRef<HTMLDivElement>(null)
  const [screen, setScreen] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced || !section.current) return
    const st = ScrollTrigger.create({
      trigger: section.current,
      start: 'top top',
      end: '+=3000',
      pin: true,
      scrub: true,
      onUpdate: (self) => {
        setScreen(Math.min(screens.length - 1, Math.floor(self.progress * screens.length)))
        if (device.current) {
          const tilt = (self.progress - 0.5) * 6
          device.current.style.transform = `perspective(900px) rotateY(${tilt}deg)`
        }
      },
    })
    return () => st.kill()
  }, [reduced])

  useEffect(() => {
    onActive(true)
    return () => onActive(false)
  }, [onActive])

  return (
    <section className="showcase" id="yaadein-showcase" ref={section} aria-labelledby="showcase-heading">
      <div className="column">
        <div className="showcase-hero">
          <img src="./images/yaadein-logo.webp" alt="Yaadein logo: a circular watercolour badge of a grandmother holding a family photo" />
          <h2 id="showcase-heading">Yaadein</h2>
          <p className="tag">Relive · Remember · Stay Close</p>
          <p style={{ color: 'var(--muted)', fontSize: 12 }}>{content.project.role} · {content.project.event}</p>
          <span className="badge">Team Lead</span>
          <span className="badge">HackBIOS 3.0</span>
          <span className="badge">Certificate of Appreciation</span>
        </div>

        <p className="eyebrow">A pinned device tour</p>
        <div
          className="device-wrap"
          ref={device}
          onPointerMove={(e) => {
            if (reduced || !device.current) return
            const r = device.current.getBoundingClientRect()
            const x = ((e.clientX - r.left) / r.width - 0.5) * 8
            const y = ((e.clientY - r.top) / r.height - 0.5) * -6
            device.current.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${y}deg)`
          }}
          onPointerLeave={() => { if (device.current && !reduced) device.current.style.transform = 'perspective(900px) rotateY(0deg)' }}
        >
          <div className="device-screen">{screens[screen].body}</div>
        </div>
        <p className="device-caption" aria-live="polite">{screens[screen].caption}</p>
        <div className="device-nav" aria-label="Choose screen">
          {screens.map((s, i) => (
            <button key={s.title} className={i === screen ? 'active' : ''} aria-label={`Show ${s.title}`} onClick={() => setScreen(i)} />
          ))}
        </div>
      </div>

      <Playground />

      <div className="column">
        <p className="eyebrow">Case study</p>
        <CaseStudy />
        <p className="disclaimer">{content.project.disclaimer}</p>
        <div className="link-row" style={{ justifyContent: 'center' }}>
          {!isTodo(content.project.links.repo) && <a className="pill" href={content.project.links.repo} target="_blank" rel="noreferrer">view repo</a>}
          <span className="todo-hidden">{isTodo(content.project.links.demo)}</span>
        </div>
      </div>
    </section>
  )
}

function Playground() {
  const [tab, setTab] = useState<'match' | 'quiz'>('match')
  const [deck, setDeck] = useState(() => shuffle([...avatars, ...avatars]).map((a, i) => ({ ...a, id: `${a.name}-${i}`, matched: false })))
  const [open, setOpen] = useState<string[]>([])
  const [attempts, setAttempts] = useState(0)
  const [matchMsg, setMatchMsg] = useState('')
  const [quiz, setQuiz] = useState(() => ({
    target: avatars[Math.floor(Math.random() * avatars.length)],
    options: shuffle(avatars).slice(0, 3),
    answered: false,
    correct: false,
  }))
  const [streak, setStreak] = useState(0)

  const reset = () => {
    setDeck(shuffle([...avatars, ...avatars]).map((a, i) => ({ ...a, id: `${a.name}-${i}`, matched: false })))
    setOpen([])
    setAttempts(0)
    setMatchMsg('')
    setStreak(0)
    nextQuiz()
  }
  const nextQuiz = () => {
    const target = avatars[Math.floor(Math.random() * avatars.length)]
    const others = shuffle(avatars.filter((a) => a.name !== target.name)).slice(0, 2)
    setQuiz({ target, options: shuffle([target, ...others]), answered: false, correct: false })
  }
  const flip = (id: string) => {
    if (open.length === 2 || open.includes(id)) return
    const next = [...open, id]
    setOpen(next)
    if (next.length === 2) {
      setAttempts((a) => a + 1)
      const [a, b] = next.map((n) => deck.find((c) => c.id === n)!)
      if (a?.name === b?.name) {
        window.setTimeout(() => {
          setDeck((d) => d.map((c) => (c.name === a.name ? { ...c, matched: true } : c)))
          setOpen([])
          setMatchMsg('🌷 Beautifully matched!')
          setStreak((s) => s + 1)
        }, 550)
      } else {
        window.setTimeout(() => {
          setOpen([])
          setMatchMsg("Not quite, let's try again ♥")
          setStreak(0)
        }, 900)
      }
    }
  }
  const complete = deck.every((c) => c.matched)

  return (
    <div className="column">
      <p className="eyebrow">Try it yourself</p>
      <div className="playground">
        <div className="browser-bar"><i /><i /><i /><span>yaadein · gentle practice</span></div>
        <div className="playground-body">
          <div className="tabs">
            <button className={tab === 'match' ? 'active' : ''} onClick={() => setTab('match')}>Memory Match</button>
            <button className={tab === 'quiz' ? 'active' : ''} onClick={() => setTab('quiz')}>Who is this?</button>
            <button onClick={reset}>Reset</button>
          </div>
          <div className="game-meta">
            <span>attempts: {attempts}</span>
            <span>streak: {streak} ♥</span>
          </div>
          {tab === 'match' ? (
            <>
              <div className="match-grid">
                {deck.map((c) => {
                  const shown = open.includes(c.id) || c.matched
                  return (
                    <button
                      className={`match-card${shown ? ' flipped' : ''}${c.matched ? ' matched' : ''}`}
                      key={c.id}
                      onClick={() => flip(c.id)}
                      aria-label={shown ? c.name : 'Hidden card'}
                      style={{ color: c.color }}
                    >
                      {shown ? <span className="avatar-illustration" role="img" aria-label={`Illustrated avatar for ${c.name}`}>{c.glyph}</span> : <span aria-hidden="true">💜</span>}
                    </button>
                  )
                })}
              </div>
              <p className="feedback" aria-live="polite">{complete ? 'Every pair found. Lovely work. 🌷' : matchMsg}</p>
            </>
          ) : (
            <div className="quiz-area">
              <div className="avatar-illustration" style={{ height: 110, fontSize: 54, background: quiz.target.color, borderRadius: 14 }} role="img" aria-label={`Illustrated avatar for ${quiz.target.name}`}>
                {quiz.target.glyph}
              </div>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: 18 }}>Who is this?</p>
              <div className="quiz-options">
                {quiz.options.map((o) => (
                  <button key={o.name} onClick={() => {
                    if (quiz.answered) return
                    const correct = o.name === quiz.target.name
                    setQuiz({ ...quiz, answered: true, correct })
                    setStreak(correct ? streak + 1 : 0)
                  }}>{o.name}</button>
                ))}
              </div>
              <p className="feedback" aria-live="polite">
                {!quiz.answered ? 'Take your time.' : quiz.correct ? 'Yes! A memory held close. 💜' : "Not quite, let's try again dY'o ♥"}
              </p>
              {quiz.answered && <button className="pill" onClick={nextQuiz}>Next question</button>}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function CaseStudy() {
  const [tab, setTab] = useState('Problem')
  const data = caseData[tab]
  return (
    <div className="playground" style={{ marginTop: '1rem' }}>
      <div className="case-tabs" role="tablist" aria-label="Case study sections">
        {Object.keys(caseData).map((k) => (
          <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'active' : ''} onClick={() => setTab(k)}>{k}</button>
        ))}
      </div>
      <div className="playground-body case-panel" role="tabpanel">
        {data.text && <p>{data.text}</p>}
        {data.items && <ul>{data.items.map((x) => <li key={x}>{x}</li>)}</ul>}
      </div>
    </div>
  )
}

function shuffle<T>(arr: T[]) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
