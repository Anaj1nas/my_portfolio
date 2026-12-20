import { useState } from 'react'
import { Check, Copy, GitBranch, Download } from 'lucide-react'
import { content, isTodo } from '../data/content'

export function CopyEmailButton({ light = false }: { light?: boolean }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(content.person.email)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = content.person.email
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }
  return (
    <button className="pill" onClick={copy} aria-label="Copy email address" style={light ? { background: 'rgba(255,248,239,.85)', color: '#28152f' } : undefined}>
      {copied ? <Check size={13} /> : <Copy size={13} />}
      <span className={`copy-slot${copied ? ' pop' : ''}`}>{copied ? 'copied!' : 'copy email'}</span>
    </button>
  )
}

export default function Intro() {
  const showGithub = !isTodo(content.person.github)
  const showResume = !isTodo(content.resume)
  return (
    <section className="section column" id="intro" aria-labelledby="intro-heading">
      <h1 id="intro-heading" className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0,0,0,0)' }}>
        {content.person.name}, {content.education.degree} student and builder of Yaadein
      </h1>
      <p>
        Hello, I'm a <span className="marker">BCA student</span> from Bhilai who started in{' '}
        <span className="marker rose">Biology</span> and fell for code. I build small, kind tools, like{' '}
        <span className="marker lav">Yaadein</span>, a memory companion that helps elders remember their own families.
      </p>
      <p>
        My most recent semester was {content.education.recentSemester}. This site is a little garden of everything I've learned since the switch — roots, scrapes, and all.
      </p>
      <div className="link-row">
        {showGithub && (
          <a className="pill icon-only" href={content.person.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" title="GitHub">
            <GitBranch size={15} />
          </a>
        )}
        <CopyEmailButton />
        {showResume && (
          <a className="pill" href={content.resume} target="_blank" rel="noreferrer" download="Sanjana-Singh-Resume.pdf">
            <Download size={13} /> resume
          </a>
        )}
        <span className="todo-hidden">{isTodo(content.person.linkedin)}</span>
      </div>
    </section>
  )
}
