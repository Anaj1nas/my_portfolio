import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

type Props = { src: string; alt: string; caption: string; onClose: () => void }

export default function Lightbox({ src, alt, caption, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    const node = ref.current
    const focusables = node?.querySelectorAll<HTMLElement>('button, a[href]')
    focusables?.[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && focusables?.length) {
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus()
    }
  }, [onClose])

  return (
    <div className="lightbox" role="dialog" aria-modal="true" aria-label={caption} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="lightbox-inner" ref={ref}>
        <img src={src} alt={alt} />
        <div className="lightbox-caption">
          <p>{caption}</p>
          <button className="icon-btn" onClick={onClose} aria-label="Close certificate">
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}
