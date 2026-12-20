import { useEffect, useMemo, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import { content, isTodo } from '../data/content'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { CopyEmailButton } from './Intro'

function parseVideoId(url: string) {
  if (isTodo(url)) return null
  try {
    const u = new URL(url)
    if (u.hostname.includes('youtu.be')) return u.pathname.slice(1)
    return u.searchParams.get('v')
  } catch {
    return null
  }
}

export default function Finale() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  const videoId = useMemo(() => parseVideoId(content.music.url), [])
  const [playing, setPlaying] = usePlaying()
  const player = useRef<{ playVideo: () => void; pauseVideo: () => void; destroy: () => void } | null>(null)

  useEffect(() => {
    const c = canvas.current
    if (!c) return
    const ctx = c.getContext('2d')
    if (!ctx) return
    const img = new Image()
    img.src = window.innerWidth < 700 ? './images/finale-scene-sm.webp' : './images/finale-scene.webp'
    let raf = 0
    let visible = true
    const ripples: { x: number; y: number; r: number }[] = []

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      c.width = c.clientWidth * dpr
      c.height = c.clientHeight * dpr
    }
    resize()

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0.01 })
    io.observe(c)

    const draw = () => {
      if (!visible) { raf = requestAnimationFrame(draw); return }
      const w = c.width
      const h = c.height
      ctx.clearRect(0, 0, w, h)
      if (img.complete && img.naturalWidth) {
        const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight)
        const iw = img.naturalWidth * scale
        const ih = img.naturalHeight * scale
        ctx.drawImage(img, (w - iw) / 2, (h - ih) / 2, iw, ih)
      } else {
        const g = ctx.createLinearGradient(0, 0, 0, h)
        g.addColorStop(0, '#f2c2ad')
        g.addColorStop(1, '#7b4b82')
        ctx.fillStyle = g
        ctx.fillRect(0, 0, w, h)
      }
      if (playing && Math.random() < 0.05) ripples.push({ x: Math.random() * w, y: h * (0.5 + Math.random() * 0.4), r: 0 })
      ripples.forEach((r) => {
        r.r += 2
        ctx.beginPath()
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(255,248,239,${Math.max(0, 0.25 - r.r / 900)})`
        ctx.lineWidth = 1.5
        ctx.stroke()
      })
      for (let i = ripples.length - 1; i >= 0; i--) if (ripples[i].r > 260) ripples.splice(i, 1)
      if (!reduced) raf = requestAnimationFrame(draw)
    }
    draw()
    const addRipple = (e: PointerEvent) => {
      const rect = c.getBoundingClientRect()
      ripples.push({ x: (e.clientX - rect.left) * (c.width / rect.width), y: (e.clientY - rect.top) * (c.height / rect.height), r: 0 })
    }
    c.addEventListener('pointerdown', addRipple)
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      c.removeEventListener('pointerdown', addRipple)
      window.removeEventListener('resize', resize)
    }
  }, [reduced, playing])

  useEffect(() => {
    if (!videoId) return
    let cancelled = false
    const previousReady = window.onYouTubeIframeAPIReady
    // The IFrame API needs a real host in the document. Keep it visually hidden
    // so the finale stays a pond, the one-song player and the sign-off only.
    const host = document.createElement('div')
    host.setAttribute('aria-hidden', 'true')
    Object.assign(host.style, {
      position: 'fixed',
      left: '-9999px',
      top: '0',
      width: '1px',
      height: '1px',
      opacity: '0',
      pointerEvents: 'none',
    })
    document.body.appendChild(host)

    const createPlayer = () => {
      if (cancelled || player.current || !window.YT?.Player) return
      player.current = new window.YT.Player(host, {
        videoId,
        playerVars: { playsinline: 1, controls: 0, modestbranding: 1, origin: window.location.origin },
        events: {
          onStateChange: (e: { data: number }) => setPlaying(e.data === 1),
        },
      })
    }

    window.onYouTubeIframeAPIReady = () => {
      previousReady?.()
      createPlayer()
    }

    if (window.YT?.Player) {
      createPlayer()
    } else if (!document.querySelector('script[data-youtube-iframe-api]')) {
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      tag.dataset.youtubeIframeApi = 'true'
      document.head.appendChild(tag)
    }

    return () => {
      cancelled = true
      window.onYouTubeIframeAPIReady = previousReady
      player.current?.destroy()
      player.current = null
      host.remove()
    }
  }, [videoId, setPlaying])

  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        player.current?.pauseVideo()
        setPlaying(false)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [setPlaying])

  const toggleMusic = () => {
    if (!player.current) return
    if (playing) player.current.pauseVideo()
    else player.current.playVideo()
  }

  return (
    <section className="finale" id="finale" aria-label="Finale">
      <canvas className="pond-canvas" ref={canvas} aria-label="A pink lotus lake at sunset under rippling water" />
      <div className="music-frame">
        <div className="song-title">{content.music.title}</div>
        <div className="song-artist">{content.music.artist}</div>
        <div className="music-controls">
          <button onClick={toggleMusic} disabled={!videoId} aria-label={videoId ? (playing ? 'Pause music' : 'Play music') : 'Music coming soon'}>
            {playing ? <Pause size={13} /> : <Play size={13} />}
          </button>
          <span className={`eq${playing ? ' on' : ''}`} aria-hidden="true"><i /><i /><i /></span>
          <span style={{ fontSize: 10, color: 'var(--accent)' }}>{playing ? 'playing' : 'press play'}</span>
        </div>
        {!videoId && <div className="song-note">song coming soon · paste the YouTube link in content.ts</div>}
      </div>
      <div className="finale-signoff">
        <blockquote>Still growing, still learning, still curious.</blockquote>
        <p style={{ fontSize: 12, margin: '.7rem 0 0' }}>Built for the elders who forget, and the families who remember.</p>
        <div className="finale-links">
          {!isTodo(content.person.github) && <a className="pill" href={content.person.github} target="_blank" rel="noreferrer">github</a>}
          <CopyEmailButton light />
        </div>
      </div>
      <p className="pond-caption">Still growing, still learning, still curious.</p>
    </section>
  )
}

function usePlaying() {
  const [playing, setPlaying] = useState(false)
  return [playing, setPlaying] as const
}

declare global {
  interface Window {
    YT: {
      Player: new (el: HTMLElement, opts: Record<string, unknown>) => { playVideo: () => void; pauseVideo: () => void; destroy: () => void }
    }
    onYouTubeIframeAPIReady: () => void
  }
}
