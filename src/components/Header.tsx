import { useState } from 'react'
import { BRAND, NAV } from '../constants/site'
import { useActiveSection } from '../hooks/useActiveSection'
import ThemeToggle from './ThemeToggle'

const SECTION_IDS = NAV.map((n) => n.id)

export default function Header() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  return (
    <header className="site-header">
      <div className="container header-row">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>{BRAND}</a>
        <div className="header-right">
          <nav id="site-nav" aria-label="Main" className={`nav ${open ? 'is-open' : ''}`}>
            <ul>
              {NAV.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} aria-current={active === n.id ? 'true' : undefined} onClick={() => setOpen(false)}>
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((o) => !o)}>
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  )
}
