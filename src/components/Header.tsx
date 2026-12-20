import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { content, isTodo } from '../data/content'
import { useClock } from '../hooks/useClock'
import type { Theme } from '../hooks/useTheme'

export default function Header({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const clock = useClock()
  const [imgOk, setImgOk] = useState(true)
  return (
    <header className="site-header column" id="top">
      <div className="header-id">
        {imgOk ? (
          <img className="avatar" src="./images/avatar-sm.webp" alt="Sanjana Singh" onError={() => setImgOk(false)} />
        ) : (
          <span className="avatar-fallback" aria-hidden="true">SS</span>
        )}
        <div>
          <div className="header-name">{content.person.name}</div>
          <div className="clock">{clock} · {content.person.city}</div>
        </div>
      </div>
      <div className="header-actions">
        <button className="icon-btn" onClick={onToggle} aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'} title="Light / dark">
          {theme === 'light' ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
      <span className="todo-hidden">{isTodo(content.person.linkedin)}</span>
    </header>
  )
}
