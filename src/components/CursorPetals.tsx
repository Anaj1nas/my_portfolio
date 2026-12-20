import { useEffect, useRef } from 'react'

export default function CursorPetals() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = canvas.current
    if (!c) return
    const ctx = c.getContext('2d')!
    const parts: { x: number; y: number; vx: number; vy: number; a: number; color: string }[] = []
    const colors = ['#e7a6b8', '#d9c4ee', '#f2c2ad', '#bfd8c3']
    const resize = () => {
      const dpr = Math.min(2, devicePixelRatio || 1)
      c.width = innerWidth * dpr
      c.height = innerHeight * dpr
    }
    resize()
    let last = 0
    const onMove = (e: PointerEvent) => {
      const now = performance.now()
      if (now - last < 70) return
      last = now
      parts.push({ x: e.clientX, y: e.clientY, vx: (Math.random() - 0.5) * 1.2, vy: -0.4 - Math.random(), a: 1, color: colors[Math.floor(Math.random() * colors.length)] })
      if (parts.length > 70) parts.shift()
    }
    let raf = 0
    const draw = () => {
      ctx.clearRect(0, 0, c.width, c.height)
      parts.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.a -= 0.012
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(performance.now() / 900)
        ctx.globalAlpha = Math.max(0, p.a)
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.ellipse(0, 0, 4, 2, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })
      for (let i = parts.length - 1; i >= 0; i--) if (parts[i].a <= 0) parts.splice(i, 1)
      raf = requestAnimationFrame(draw)
    }
    draw()
    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', onMove)
      removeEventListener('resize', resize)
    }
  }, [])
  return <canvas ref={canvas} aria-hidden="true" style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: 60 }} />
}
