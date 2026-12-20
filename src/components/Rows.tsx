import { ChevronRight, GitBranch } from 'lucide-react'
import { content, isTodo } from '../data/content'
import { CopyEmailButton } from './Intro'
import type { Certificate } from './ReadingColumn'

export function EducationRows() {
  return (
    <section className="section column" id="education" aria-labelledby="education-heading">
      <p className="eyebrow" id="education-heading">Education</p>
      <div className="row-list">
        <div className="row">
          <span className="row-year">2024-27</span>
          <div>
            <div className="row-title">{content.education.degree} · {content.education.year}</div>
            <div className="row-sub">{content.education.college}</div>
            <div className="row-note">{content.education.graduation}</div>
          </div>
          <span className="row-meta">{content.education.recentSemester}</span>
        </div>
        <div className="row">
          <span className="row-year">before</span>
          <div>
            <div className="row-title">A biology start</div>
            <div className="row-sub">{content.education.background}</div>
            <div className="row-note">{isTodo(content.education.started) ? 'Start year: TODO (confirm)' : content.education.started}</div>
          </div>
          <span className="row-meta">roots</span>
        </div>
      </div>
    </section>
  )
}

export function ProjectRows({ onOpen }: { onOpen: () => void }) {
  return (
    <section className="section column" id="projects" aria-labelledby="projects-heading">
      <p className="eyebrow" id="projects-heading">Projects</p>
      <div className="row-list">
        <a className="row clickable" href="#yaadein-showcase" onClick={(e) => { e.preventDefault(); onOpen() }}>
          <span className="row-year">Oct 2026</span>
          <div>
            <div className="row-title">{content.project.name}</div>
            <div className="row-sub">{content.project.tagline}</div>
            <div className="row-note">{content.project.role} · {content.project.event}</div>
          </div>
          <span className="row-meta"><ChevronRight size={14} /></span>
        </a>
      </div>
    </section>
  )
}

export function CertificateRows({ onOpen }: { onOpen: (c: Certificate) => void }) {
  return (
    <section className="section column" id="certificates" aria-labelledby="certificates-heading">
      <p className="eyebrow" id="certificates-heading">Certificates</p>
      <div className="row-list">
        {content.certificates.map((c) => (
          <button className="row clickable" key={c.title} style={{ width: '100%', textAlign: 'left', background: 'none', border: 0, borderBottom: '1px solid var(--line)', color: 'inherit', font: 'inherit' }} onClick={() => onOpen(c as Certificate)}>
            <span className="row-year">{c.when}</span>
            <span>
              <span className="row-title" style={{ display: 'block' }}>{c.title}</span>
              <span className="row-sub" style={{ display: 'block' }}>{c.by}</span>
              {c.note && <span className="row-note" style={{ display: 'block' }}>{c.note}</span>}
            </span>
            <span className="row-meta"><ChevronRight size={14} /></span>
          </button>
        ))}
      </div>
    </section>
  )
}

export function CommunityRows() {
  return (
    <section className="section column" id="community" aria-labelledby="community-heading">
      <p className="eyebrow" id="community-heading">Beyond the classroom</p>
      <div className="row-list">
        {content.community.map((item, i) => (
          <div className="row" key={item}>
            <span className="row-year">{i === 0 ? 'NSS' : 'Stage'}</span>
            <div>
              <div className="row-title">{item.split(':')[0]}</div>
              <div className="row-sub">{item.split(':').slice(1).join(':').trim()}</div>
            </div>
            <span className="row-meta">♥</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export function SkillsRows() {
  const groups = [
    ['Using now', content.skills.usingNow],
    ['Learning', content.skills.usingNow.filter((s) => s.includes('learning'))],
    ['Studied in coursework', content.skills.coursework],
    ['Applied AI', content.skills.ai],
    ['Strengths', content.skills.strengths],
  ] as const
  return (
    <section className="section column" id="skills" aria-labelledby="skills-heading">
      <p className="eyebrow" id="skills-heading">Skills</p>
      {groups.map(([label, items]) => (
        <div key={label}>
          <span className="chip-label">{label}</span>
          <div className="chips">{items.map((item) => <span className="chip" key={item}>{item}</span>)}</div>
        </div>
      ))}
    </section>
  )
}

export function SignOff() {
  return (
    <section className="section column" id="signoff" aria-label="Sign-off">
      <p className="eyebrow">A note from me</p>
      <p className="signoff">Built for the elders who forget, and the families who remember.</p>
      <div className="link-row">
        {!isTodo(content.person.github) && <a className="pill" href={content.person.github} target="_blank" rel="noreferrer"><GitBranch size={13} /> github</a>}
        <CopyEmailButton />
      </div>
    </section>
  )
}
