import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { chapters } from '../data/chapters'

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)

// Drawn from the top of the viewport down so the vine grows in the same
// direction the page scrolls, with the butterfly riding its leading tip.
// On narrow screens the x coordinates are pulled toward the left gutter so the
// butterfly stays clear of the reading column.
const flowerSpots = [
  { x: 108, y: 120 },
  { x: 152, y: 260 },
  { x: 116, y: 420 },
  { x: 95, y: 580 },
]

function Stars() {
  const stars = Array.from({ length: 46 }, (_, i) => ({
    left: `${(i * 37) % 100}%`,
    top: `${(i * 53) % 90}%`,
    delay: `${(i % 7) * 0.4}s`,
  }))
  return (
    <div className="stars" id="sky-stars" aria-hidden="true">
      {stars.map((s, i) => (
        <span className="star" key={i} style={{ left: s.left, top: s.top, animationDelay: s.delay }} />
      ))}
    </div>
  )
}

function Dna() {
  return (
    <svg viewBox="0 0 100 140" role="img" aria-label="DNA doodle. Hover to watch a cell divide.">
      <path d="M20 5 C80 35,20 65,80 95 C40 115,80 130,50 138" stroke="var(--accent)" strokeWidth="2" fill="none" />
      <path d="M80 5 C20 35,80 65,20 95 C60 115,20 130,50 138" stroke="var(--rose)" strokeWidth="2" fill="none" />
      {[18, 40, 62, 84, 106].map((y, i) => (
        <line key={y} x1={i % 2 ? 30 : 70} y1={y} x2={i % 2 ? 70 : 30} y2={y + 8} stroke="var(--sage)" strokeWidth="1.5" />
      ))}
      <circle className="cell" cx="50" cy="70" r="10" fill="var(--peach)" opacity=".7" />
    </svg>
  )
}

function Drone() {
  return (
    <svg viewBox="0 0 120 80" role="img" aria-label="Drone tracing a path-planning route">
      <rect x="40" y="30" width="40" height="20" rx="6" fill="var(--lavender)" stroke="var(--accent)" />
      <circle cx="32" cy="26" r="12" fill="none" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="88" cy="26" r="12" fill="none" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="32" cy="54" r="12" fill="none" stroke="var(--accent)" strokeWidth="2" />
      <circle cx="88" cy="54" r="12" fill="none" stroke="var(--accent)" strokeWidth="2" />
      <path d="M60 50 Q90 68 112 46" fill="none" stroke="var(--peach)" strokeWidth="2" strokeDasharray="4 4" />
    </svg>
  )
}

function Bulb() {
  return (
    <svg viewBox="0 0 80 110" role="img" aria-label="Lightbulb with idea sparks. Click to spark.">
      <path d="M26 62 C14 52,16 30,30 20 C38 14,42 14,50 20 C64 30,66 52,54 62 L50 70 L30 70 Z" fill="var(--peach)" stroke="var(--accent)" strokeWidth="2" />
      <rect x="31" y="72" width="18" height="8" rx="2" fill="var(--lavender)" />
      <rect x="33" y="82" width="14" height="6" rx="2" fill="var(--lavender)" />
      <path d="M40 4 L40 12 M12 20 L18 26 M68 20 L62 26 M10 48 L18 48 M70 48 L62 48" stroke="var(--accent)" strokeWidth="1.6" />
    </svg>
  )
}

function Nodes() {
  const layers = [[20], [18, 38, 58], [10, 30, 50, 70]]
  return (
    <svg viewBox="0 0 90 90" role="img" aria-label="Neural network. Hover nodes to pulse.">
      {layers.slice(0, -1).map((layer, li) =>
        layer.map((y1) =>
          layers[li + 1].map((y2) => (
            <line key={`${li}-${y1}-${y2}`} x1={12 + li * 32} y1={y1} x2={44 + li * 32} y2={y2} stroke="var(--lavender)" strokeWidth="1" />
          )),
        ),
      )}
      {layers.flatMap((layer, li) =>
        layer.map((y) => <circle key={`${li}-${y}`} className="node" cx={12 + li * 32} cy={y} r="4" fill="var(--rose)" />),
      )}
    </svg>
  )
}

export default function GardenScene({ onChapter }: { onChapter: (i: number) => void }) {
  const root = useRef<HTMLDivElement>(null)
  const flyer = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [viewport, setViewport] = useState(() => ({ width: window.innerWidth, height: window.innerHeight }))
  const pathScale = viewport.width < 1100 ? Math.max(0.25, viewport.width / 1440) : 1
  const scaleX = (value: number) => Math.round(value * pathScale)
  const startY = viewport.width < 1100 ? 20 : 32
  const vinePath = `M ${scaleX(138)} ${startY} C ${scaleX(170)} 105, ${scaleX(105)} 175, ${scaleX(132)} 260 C ${scaleX(85)} 355, ${scaleX(175)} 445, ${scaleX(130)} 540 C ${scaleX(80)} 640, ${scaleX(150)} 720, ${scaleX(108)} 820`

  useEffect(() => {
    const onResize = () => setViewport({ width: window.innerWidth, height: window.innerHeight })
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (reduced || !root.current || !flyer.current) return
    const el = root.current
    const path = el.querySelector<SVGPathElement>('.vine-path')!
    const subs = el.querySelectorAll<SVGPathElement>('.vine-sub')
    const flowers = el.querySelectorAll<SVGGElement>('.vine-flower')
    const butterfly = flyer.current.querySelector<HTMLDivElement>('.butterfly')!
    const sky = el.querySelector<HTMLDivElement>('.sky-wash')!
    const len = path.getTotalLength()
    // 'max' is recalculated after the pinned device tour grows the page.
    const journeyEnd = 'max'
    gsap.set(path, { strokeDasharray: len, strokeDashoffset: len })
    subs.forEach((p) => {
      const l = p.getTotalLength()
      gsap.set(p, { strokeDasharray: l, strokeDashoffset: l })
      gsap.to(p, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: journeyEnd, scrub: 0.6, invalidateOnRefresh: true },
      })
    })

    const setProp = (name: string, on: boolean) => el.querySelector(`.garden-prop.${name}`)?.classList.toggle('visible', on)
    const propFor = (p: number) => {
      setProp('dna', p > 0.08 && p < 0.3)
      setProp('drone', p > 0.38 && p < 0.52)
      setProp('bulb', p > 0.36 && p < 0.52)
      setProp('nodes', p > 0.52 && p < 0.68)
      setProp('horizon', p > 0.85)
    }
    const updateScene = (p: number) => {
      gsap.set(path, { strokeDashoffset: len * (1 - p) })
      const hue = p < 0.2 ? 0 : p < 0.4 ? 1 : p < 0.6 ? 2 : p < 0.78 ? 3 : 4
      sky.style.setProperty('--sky-1', ['#f9d9c5', '#f6e0c8', '#d9e5f5', '#f3c99f', '#3a2444'][hue])
      sky.style.setProperty('--sky-2', ['#e8c8dc', '#d9e5f5', '#b9cfeb', '#e8a6a0', '#2a1833'][hue])
      sky.style.setProperty('--sky-3', ['#cdd5ee', '#c5d8e8', '#a9c4e0', '#b87a74', '#1d1224'][hue])
      el.style.setProperty('--star-opacity', p > 0.62 ? String(Math.min(1, (p - 0.62) * 5)) : '0')
      flowers.forEach((f, i) => f.classList.toggle('show', p > 0.1 + i * 0.18))
      propFor(p)
      const idx = Math.min(chapters.length - 1, Math.floor(p * chapters.length))
      onChapter(idx)
    }

    // MotionPathPlugin drives the butterfly directly along the SVG vine.
    // The same ScrollTrigger scrubs both the path and the scene, so the
    // butterfly always sits at the growing tip instead of jumping ahead.
    const flight = gsap.to(butterfly, {
      ease: 'none',
      motionPath: {
        path,
        align: path,
        alignOrigin: [0.5, 0.5],
        autoRotate: false,
      },
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: journeyEnd,
        scrub: 0.5,
        invalidateOnRefresh: true,
        onUpdate: (self) => updateScene(self.progress),
      },
    })
    butterfly.dataset.motionPath = 'ready'
    el.querySelectorAll('.garden-prop.static').forEach((n) => n.classList.remove('static'))

    // The Yaadein tour creates a pinned ScrollTrigger in a sibling component,
    // which grows the page after this effect first measures it. Refresh whenever
    // the body height changes so the journey always uses the final page height.
    let refreshRaf = 0
    let measuredHeight = 0
    const scheduleRefresh = () => {
      cancelAnimationFrame(refreshRaf)
      refreshRaf = requestAnimationFrame(() => {
        if (document.body.scrollHeight === measuredHeight) return
        measuredHeight = document.body.scrollHeight
        ScrollTrigger.refresh()
      })
    }
    const bodyObserver = new ResizeObserver(scheduleRefresh)
    bodyObserver.observe(document.body)
    scheduleRefresh()
    updateScene(0)

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const drone = el.querySelector('.garden-prop.drone') as HTMLElement | null
      if (drone && drone.classList.contains('visible')) {
        gsap.to(drone, { x: (e.clientX - window.innerWidth / 2) * 0.06, duration: 1.2, ease: 'power2.out' })
      }
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      bodyObserver.disconnect()
      cancelAnimationFrame(refreshRaf)
      flight.scrollTrigger?.kill()
      flight.kill()
      subs.forEach((p) => {
        const tween = gsap.getTweensOf(p)[0]
        tween?.scrollTrigger?.kill()
        tween?.kill()
      })
      window.removeEventListener('pointermove', onMove)
    }
  }, [reduced, onChapter, viewport, vinePath])

  useEffect(() => {
    if (!root.current || !flyer.current) return
    const p = root.current
    const toggle = (sel: string, cls: string) => p.querySelector(sel)?.classList.toggle(cls)
    const sprout = () => toggle('.garden-prop.seed', 'sprouted')
    const cell = () => toggle('.garden-prop.dna', 'dividing')
    const bulb = () => toggle('.garden-prop.bulb', 'sparked')
    p.querySelector('.garden-prop.seed')?.addEventListener('click', sprout)
    p.querySelector('.garden-prop.dna')?.addEventListener('mouseenter', cell)
    p.querySelector('.garden-prop.dna')?.addEventListener('mouseleave', cell)
    p.querySelector('.garden-prop.bulb')?.addEventListener('click', bulb)
    return () => {
      p.querySelector('.garden-prop.seed')?.removeEventListener('click', sprout)
      p.querySelector('.garden-prop.dna')?.removeEventListener('mouseenter', cell)
      p.querySelector('.garden-prop.dna')?.removeEventListener('mouseleave', cell)
      p.querySelector('.garden-prop.bulb')?.removeEventListener('click', bulb)
    }
  }, [])

  useEffect(() => {
    if (!reduced || !root.current || !flyer.current) return
    const p = root.current
    p.querySelectorAll('.vine-flower').forEach((f) => f.classList.add('show'))
    p.querySelectorAll('.garden-prop').forEach((n) => n.classList.add('visible', 'static'))
    p.style.setProperty('--star-opacity', '0.4')
    const butterfly = flyer.current.querySelector<HTMLDivElement>('.butterfly')!
    const start = p.querySelector<SVGPathElement>('.vine-path')!.getPointAtLength(0)
    butterfly.style.left = `${start.x}px`
    butterfly.style.top = `${start.y}px`
    butterfly.dataset.motionPath = 'reduced-static'
  }, [reduced])

  return (
    <>
      <div className="garden-layer" ref={root} aria-hidden="true">
        <div className="sky-wash">
          <div className="cloud c1" />
          <div className="cloud c2" />
        </div>
        <Stars />
        <svg className="vine-svg" viewBox={`0 0 ${viewport.width} ${viewport.height}`} preserveAspectRatio="none">
          <path className="vine-path" d={vinePath} />
          <path className="vine-sub" d={`M ${scaleX(110)} 900 C ${scaleX(30)} 840, ${scaleX(170)} 800, ${scaleX(95)} 720`} />
          <path className="vine-sub" d={`M ${scaleX(125)} 520 C ${scaleX(40)} 470, ${scaleX(180)} 430, ${scaleX(105)} 360`} />
          <path className="vine-sub" d={`M ${scaleX(118)} 260 C ${scaleX(45)} 220, ${scaleX(160)} 180, ${scaleX(110)} 120`} />
          {[860, 740, 610, 500, 390, 280, 180].map((y, i) => {
            const cx = scaleX(i % 2 ? 158 : 70)
            return (
              <ellipse key={y} className="vine-leaf" cx={cx} cy={y} rx="18" ry="8" transform={`rotate(${i % 2 ? -25 : 25} ${cx} ${y})`} />
            )
          })}
          {flowerSpots.map((spot, i) => (
            <g className="vine-flower" key={i} transform={`translate(${scaleX(spot.x)} ${spot.y})`}>
              <circle r="7" fill="var(--lavender)" />
              <circle cx="9" r="6" fill="var(--rose)" />
              <circle cx="-9" r="6" fill="var(--peach)" />
              <circle cy="-9" r="6" fill="var(--sage)" />
              <circle cx="0" cy="0" r="3.5" fill="var(--paper)" />
            </g>
          ))}
        </svg>
        <div className="garden-prop seed" title="A little seed — click me">
          <svg viewBox="0 0 40 40"><ellipse cx="20" cy="27" rx="8" ry="5" fill="var(--peach)" /><path className="sprout" d="M20 24 Q20 12 30 8 M20 20 Q15 10 8 10" fill="none" stroke="var(--sage)" strokeWidth="2.5" strokeLinecap="round" /></svg>
        </div>
        <div className="garden-prop dna"><Dna /></div>
        <div className="garden-prop drone"><Drone /></div>
        <div className="garden-prop bulb"><Bulb /></div>
        <div className="garden-prop nodes"><Nodes /></div>
        <div className="garden-prop horizon">
          <svg viewBox="0 0 1200 240" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
            <path d="M0 120 Q300 70 600 120 T1200 120 L1200 240 L0 240 Z" fill="color-mix(in srgb, var(--sage) 45%, transparent)" />
            <path d="M0 145 Q300 95 600 145 T1200 145" fill="none" stroke="var(--lavender)" strokeWidth="2" opacity=".6" />
          </svg>
        </div>
      </div>
      <div className="butterfly-layer" ref={flyer} aria-hidden="true">
        <div className="butterfly" data-motion-path="init" style={{ left: `${scaleX(138)}px`, top: `${startY}px` }}>
          <svg viewBox="0 0 30 30">
            <path className="wing-left" d="M15 15 C4 1, 1 12, 14 18 Z" fill="var(--lavender)" stroke="var(--accent)" strokeWidth=".7" />
            <path className="wing-right" d="M15 15 C26 1, 29 12, 16 18 Z" fill="var(--rose)" stroke="var(--accent)" strokeWidth=".7" />
            <path className="wing-vein" d="M14 16 L6 9 M16 16 L24 9" />
            <rect x="14" y="10" width="2" height="11" rx="1" fill="var(--accent)" />
          </svg>
        </div>
      </div>
    </>
  )
}
